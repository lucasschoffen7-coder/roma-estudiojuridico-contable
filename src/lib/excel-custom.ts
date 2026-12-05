import { read, utils } from "xlsx";
import { detectKind, mapHeaders } from "./admin-import";

export type CustomExcelRow = { rowKey: string; values: Record<string, string> };
export type CustomExcelSheet = {
  slug: string;
  title: string;
  columns: string[];
  rows: CustomExcelRow[];
};

const MAX_FILE_SIZE = 6_000_000;
const MAX_SHEETS = 30;
const MAX_ROWS = 2500;
const MAX_COLUMNS = 60;
const MAX_VALUE_CHARS = 1000;

function normalize(input: string) {
  return input.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 90);
}
function formatCell(value: unknown): string {
  if (value == null) return "";
  if (value instanceof Date) return `${value.getFullYear()}-${String(value.getMonth() + 1).padStart(2,"0")}-${String(value.getDate()).padStart(2,"0")}`;
  return String(value).trim().slice(0, MAX_VALUE_CHARS);
}
/** Las hojas que el importador principal no conoce se guardan como secciones personalizadas.
 * No crea tablas SQL arbitrarias ni incorpora estos datos a cálculos financieros automáticos.
 */
export async function parseCustomSections(file: File): Promise<CustomExcelSheet[]> {
  if (!/\.xlsx$/i.test(file.name)) throw new Error("Elegí un archivo Excel .xlsx.");
  if (file.size > MAX_FILE_SIZE) throw new Error("Máximo 6 MB por archivo Excel.");
  const bytes = await file.arrayBuffer();
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
  const fingerprint = Array.from(hash).map(v => v.toString(16).padStart(2,"0")).join("");
  const book = read(bytes, { type: "array", cellDates: true });
  if (book.SheetNames.length > MAX_SHEETS) throw new Error("Máximo 30 hojas por archivo.");
  const results: CustomExcelSheet[] = [];
  let count = 0;
  for (const sheetName of book.SheetNames) {
    const sheet = book.Sheets[sheetName];
    if (!sheet) continue;
    const rows = utils.sheet_to_json<Record<string,unknown>>(sheet, { raw:true, defval:"" });
    if (!rows.length) continue;
    const sourceHeaders = Object.keys(rows[0] ?? {}).filter(c=>!!c.trim() && !/^__EMPTY/i.test(c));
    if (!sourceHeaders.length) continue;
    const kind = detectKind(sourceHeaders, sheetName);
    if (kind) {
      // Reconocer columnas nuevas dentro de una hoja estándar sin modificar sus tablas de negocio.
      const markers = Object.fromEntries(sourceHeaders.map((h,i)=>[h,`__COL_${i}__`]));
      const mappedMarkers = new Set(Object.values(mapHeaders(kind,markers)));
      if (sourceHeaders.every((_,i)=>mappedMarkers.has(`__COL_${i}__`))) continue;
    }
    if (sourceHeaders.length > MAX_COLUMNS) throw new Error(`La hoja ${sheetName} tiene más de 60 columnas.`);
    const columns = sourceHeaders.map(c => c.trim().slice(0, 100));
    if (new Set(columns).size !== columns.length) throw new Error(`La hoja ${sheetName} tiene columnas repetidas.`);
    const customRows: CustomExcelRow[] = [];
    for (let index=0;index<rows.length;index++) {
      const source = rows[index]!;
      const values = Object.fromEntries(sourceHeaders.map((h,i)=>[columns[i]!,formatCell(source[h])])) as Record<string,string>;
      if (!Object.values(values).some(Boolean)) continue;
      customRows.push({rowKey:`${fingerprint}:${book.SheetNames.indexOf(sheetName)}:${index+2}`,values});
      count++;
      if (count>MAX_ROWS) throw new Error("Máximo 2500 filas nuevas por archivo.");
    }
    if (customRows.length) results.push({
      slug:(kind?`complementos-${normalize(sheetName)}`:normalize(sheetName)).slice(0,90)||`hoja-${book.SheetNames.indexOf(sheetName)+1}`,
      title:(kind?`Complementos - ${sheetName}`:sheetName).slice(0,90),
      columns, rows:customRows,
    });
  }
  return results;
}
