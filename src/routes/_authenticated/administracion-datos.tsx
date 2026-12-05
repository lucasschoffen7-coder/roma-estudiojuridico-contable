import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { FileSpreadsheet, Search, Trash2, Upload, ShieldCheck } from "lucide-react";
import { OwnerOnly, Card, headFor } from "@/components/OwnerOnly";
import { Button } from "@/components/ui/button";
import { parseWorkbook, IMPORT_TYPES, type ImportRow } from "@/lib/admin-import";
import { parseCustomSections, type CustomExcelSheet } from "@/lib/excel-custom";
import { importCustomExcelRows, listCustomExcelSections, listCustomExcelRows } from "@/lib/excel-custom.functions";
import { ADMIN_TABLES, getAdminImportReferences, importAdminExcelRows, listAdminRecords, deleteAdminRecord } from "@/lib/admin-tools.functions";

export const Route = createFileRoute("/_authenticated/administracion-datos")({
  head: () => headFor("Administrar datos", "Importación de Excel y corrección de registros para propietarios."),
  component: () => <OwnerOnly><Admin /></OwnerOnly>,
});

function Admin() {
  const [tab, setTab] = useState<"import" | "delete" | "custom">("import");
  return <div className="space-y-5">
    <h1 className="text-2xl font-extrabold">Administrar datos</h1>
    <p className="text-sm text-muted-foreground">Sección exclusiva de propietarios. Las operaciones quedan registradas en Auditoría.</p>
    <div className="flex flex-wrap gap-2">
      <Button variant={tab === "import" ? "default" : "outline"} onClick={() => setTab("import")}><FileSpreadsheet className="mr-2 h-4 w-4" />Importar Excel</Button>
      <Button variant={tab === "delete" ? "default" : "outline"} onClick={() => setTab("delete")}><Trash2 className="mr-2 h-4 w-4" />Eliminar datos</Button>
      <Button variant={tab === "custom" ? "default" : "outline"} onClick={() => setTab("custom")}><FileSpreadsheet className="mr-2 h-4 w-4" />Secciones del Excel</Button>
    </div>
    {tab === "import" ? <ImportExcel /> : tab === "delete" ? <RemoveRecords /> : <CustomExcelSections />}
  </div>;
}

function ImportExcel() {
  const loadRefs = useServerFn(getAdminImportReferences);
  const importRows = useServerFn(importAdminExcelRows);
  const saveCustomRows = useServerFn(importCustomExcelRows);
  const qc = useQueryClient();
  const [lots, setLots] = useState<{ id: string; name: string }[]>([]);
  const [defaultLot, setDefaultLot] = useState("");
  const [rows, setRows] = useState<ImportRow[]>([]);
  const [customSheets, setCustomSheets] = useState<CustomExcelSheet[]>([]);
  const [ignored, setIgnored] = useState<string[]>([]);
  const [filename, setFilename] = useState("");
  const [messages, setMessages] = useState<{ sheet: string; row: number; status: string; message: string }[]>([]);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState("");
  useEffect(() => { void loadRefs().then((r) => setLots(r.lots)).catch(() => setError("No se pudieron cargar los lotes.")); }, [loadRefs]);

  async function readFile(file: File | undefined) {
    setError(""); setRows([]); setCustomSheets([]); setMessages([]); setProgress(0);
    if (!file) return;
    try {
      const [result, extras] = await Promise.all([parseWorkbook(file), parseCustomSections(file)]);
      setFilename(file.name); setRows(result.rows); setIgnored(result.ignored); setCustomSheets(extras);
      if (!result.rows.length && !extras.length) setError("No se encontraron filas para importar.");
    } catch (e) { setError(e instanceof Error ? e.message : "No se pudo abrir el Excel."); }
  }
  async function run() {
    const customCount = customSheets.reduce((n,s) => n + s.rows.length,0);
    if ((!rows.length && !customCount) || !confirm(`¿Confirmás importar ${rows.length} filas del sistema y ${customCount} filas en ${customSheets.length} secciones adicionales de ${filename}? Los datos de secciones adicionales no alterarán cálculos financieros ni existencias.`)) return;
    setRunning(true); setError(""); setMessages([]); setProgress(0);
    const outcomes: { sheet: string; row: number; status: string; message: string }[] = [];
    try {
      for (let index = 0; index < rows.length; index += 30) {
        const result = await importRows({ data: { rows: rows.slice(index, index + 30), defaultLot } });
        outcomes.push(...result.map((r) => ({ sheet: r.sheet, row: r.rowNumber, status: r.status, message: r.message })));
        setMessages([...outcomes]);
        setProgress(Math.min(rows.length, index + 30));
      }
      for (const sheet of customSheets) {
        for (let index = 0; index < sheet.rows.length; index += 30) {
          const chunk = sheet.rows.slice(index,index+30);
          const saved = await saveCustomRows({ data: { slug:sheet.slug,title:sheet.title,columns:sheet.columns,sourceFile:filename,rows:chunk }});
          const inserted = new Set(saved.saved);
          outcomes.push(...chunk.map((r,i) => ({sheet:sheet.title,row:index+i+2,status:inserted.has(r.rowKey)?"ok":"duplicate",message:inserted.has(r.rowKey)?"Guardado en sección personalizada.":"Ya importado."})));
          setMessages([...outcomes]);
        }
      }
      await qc.invalidateQueries();
    } catch (e) { setError(`Importación parcial. ${e instanceof Error ? e.message : "Error"}. Los registros ya guardados no se revierten automáticamente.`); }
    finally { setRunning(false); }
  }
  const totalErrors = messages.filter((m) => m.status === "error").length;
  const totalOk = messages.filter((m) => m.status === "ok").length;
  const totalDupes = messages.filter((m) => m.status === "duplicate").length;
  return <div className="space-y-4">
    <Card title="1. Seleccionar un archivo Excel (.xlsx)">
      <div className="space-y-3">
        <p className="text-sm text-muted-foreground">Importa las hojas conocidas y crea automáticamente secciones personalizadas para hojas nuevas, después de tu confirmación. Los datos adicionales se guardan sin afectar los cálculos financieros ni el stock.</p>
        <input type="file" accept=".xlsx" aria-label="Elegir Excel" onChange={(e) => void readFile(e.target.files?.[0])} className="field-input w-full" disabled={running} />
        <label className="block space-y-1 text-sm font-semibold">Lote predeterminado (si no figura en el Excel)
          <select value={defaultLot} onChange={(e) => setDefaultLot(e.target.value)} className="field-input w-full">
            <option value="">Elegir cuando sea necesario</option>
            {lots.map((l) => <option key={l.id} value={l.id}>{l.name}</option>)}
          </select>
        </label>
      </div>
    </Card>
    {(!!rows.length || customSheets.length>0) && <Card title={`2. Vista previa — ${rows.length} filas conocidas y ${customSheets.reduce((n,s)=>n+s.rows.length,0)} filas en secciones nuevas`}>
      <div className="space-y-3">
        <div className="flex flex-wrap gap-2">{Object.entries(IMPORT_TYPES).map(([kind, label]) => {
          const n = rows.filter((r) => r.kind === kind).length;
          return n ? <span key={kind} className="rounded-full bg-muted px-3 py-1 text-xs">{label}: {n}</span> : null;
        })}</div>
        {customSheets.map(s=><div className="rounded-lg border p-2 text-sm" key={s.slug}><b>Nueva sección: {s.title}</b> — {s.rows.length} filas, {s.columns.length} columnas. <span className="text-muted-foreground">{s.columns.slice(0,8).join(" · ")}</span></div>)}
        {!!ignored.length && !customSheets.length && <p className="text-sm text-amber-700">Hojas no reconocidas: {ignored.join(", ")}</p>}
        <p className="text-sm text-muted-foreground">Compras o ventas de animales deben registrarse desde el módulo propio. Para evitar duplicados, un mismo archivo importado de nuevo conserva los identificadores de sus filas.</p>
        <div className="overflow-auto rounded-lg border"><table className="w-full text-left text-xs"><thead className="bg-muted"><tr><th className="p-2">Hoja / fila</th><th className="p-2">Tipo</th><th className="p-2">Datos</th></tr></thead><tbody>{rows.slice(0, 10).map((r) => <tr className="border-t" key={r.id}><td className="p-2">{r.sheet} · {r.rowNumber}</td><td className="p-2">{IMPORT_TYPES[r.kind]}</td><td className="p-2 break-words">{Object.entries(r.values).slice(0, 4).map(([k, v]) => `${k}: ${v}`).join(" · ")}</td></tr>)}</tbody></table></div>
        {rows.length > 10 && <p className="text-xs text-muted-foreground">Mostrando 10 de {rows.length} filas.</p>}
        <Button disabled={running} onClick={() => void run()}><Upload className="mr-2 h-4 w-4" />{running ? "Importando…" : "Confirmar importación y crear secciones"}</Button>
        {running && <progress className="w-full" value={progress} max={rows.length} />}
      </div>
    </Card>}
    {messages.length > 0 && <Card title="Resultado de la importación">
      <p className="mb-2 text-sm font-semibold">Guardados: {totalOk} · Repetidos: {totalDupes} · Errores: {totalErrors}</p>
      <div className="max-h-80 overflow-auto text-xs">{messages.filter((m) => m.status !== "ok").slice(0, 100).map((m, i) => <p className="border-b py-1" key={i}>{m.sheet}, fila {m.row}: {m.message}</p>)}</div>
    </Card>}
    {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-destructive">{error}</p>}
  </div>;
}

function CustomExcelSections() {
  const fetchSections = useServerFn(listCustomExcelSections);
  const fetchRows = useServerFn(listCustomExcelRows);
  type Section = {id:string;slug:string;title:string;columns:string[]};
  const [sections,setSections] = useState<Section[]>([]);
  const [selected,setSelected] = useState<Section|null>(null);
  const [records,setRecords] = useState<{id:string;values:Record<string,string>;sourceFile:string}[]>([]);
  const [page,setPage] = useState(0);
  const [error,setError] = useState("");
  const [busy,setBusy] = useState(false);
  useEffect(()=>{void fetchSections().then(setSections).catch(e=>setError(e instanceof Error?e.message:"No se pudieron cargar secciones."));},[fetchSections]);
  async function openSection(s: Section, newPage=0) {
    setBusy(true);setError("");setSelected(s);setPage(newPage);
    try {setRecords(await fetchRows({data:{sectionId:s.id,page:newPage}}));}
    catch(e) {setError(e instanceof Error?e.message:"No se pudo abrir la sección.");}
    finally {setBusy(false);}
  }
  return <Card title="Secciones creadas desde Excel">
    <p className="mb-3 text-sm text-muted-foreground">Las hojas no reconocidas del Excel se convierten en secciones con sus columnas originales. Solo los dueños pueden verlas. No generan cálculos contables automáticos.</p>
    {!sections.length && <p className="text-sm">Todavía no hay secciones personalizadas. Subí un Excel con una hoja nueva desde «Importar Excel».</p>}
    <div className="flex flex-wrap gap-2">{sections.map(s=><Button key={s.id} variant={selected?.id===s.id?"default":"outline"} onClick={()=>void openSection(s)}>{s.title}</Button>)}</div>
    {selected && <div className="mt-3 space-y-3">
      <p className="font-semibold">{selected.title} · página {page+1}</p>
      <div className="overflow-x-auto rounded-lg border"><table className="w-full text-left text-xs"><thead><tr>{selected.columns.map(c=><th className="whitespace-nowrap bg-muted p-2" key={c}>{c}</th>)}</tr></thead><tbody>{records.map(r=><tr key={r.id} className="border-t">{selected.columns.map(c=><td className="max-w-xs whitespace-pre-wrap p-2" key={c}>{r.values[c]??""}</td>)}</tr>)}</tbody></table></div>
      <div className="flex gap-2"><Button disabled={busy||page===0} variant="outline" onClick={()=>void openSection(selected,page-1)}>Anterior</Button><Button disabled={busy||records.length<100} variant="outline" onClick={()=>void openSection(selected,page+1)}>Siguiente</Button></div>
    </div>}
    {error&&<p role="alert" className="mt-3 text-destructive">{error}</p>}
  </Card>;
}

const TABLE_OPTIONS = Object.entries(ADMIN_TABLES) as [keyof typeof ADMIN_TABLES, (typeof ADMIN_TABLES)[keyof typeof ADMIN_TABLES]][];
type AdminRow = { id: string; table: string; date: string; concept: string; detail: string; canDelete: boolean };
function RemoveRecords() {
  const list = useServerFn(listAdminRecords), erase = useServerFn(deleteAdminRecord);
  const qc = useQueryClient();
  const [table, setTable] = useState<keyof typeof ADMIN_TABLES>("weigh_logs");
  const [from, setFrom] = useState(""); const [to, setTo] = useState(""); const [term, setTerm] = useState("");
  const [rows, setRows] = useState<AdminRow[]>([]); const [busy, setBusy] = useState(false);
  const [selected, setSelected] = useState<AdminRow | null>(null); const [reason, setReason] = useState("");
  const [error, setError] = useState(""); const [notice, setNotice] = useState("");
  async function search() {
    setBusy(true); setError(""); setNotice(""); setSelected(null);
    try { setRows(await list({ data: { table, from, to, term } })); }
    catch (e) { setError(e instanceof Error ? e.message : "Error al buscar."); }
    finally { setBusy(false); }
  }
  async function remove() {
    if (!selected || !selected.canDelete || reason.trim().length < 5) { setError("Escribí un motivo de 5 caracteres o más."); return; }
    if (!confirm(`¿Eliminar ${selected.concept} del ${selected.date}? Esta acción afectará los informes relacionados.`)) return;
    setBusy(true); setError("");
    try {
      await erase({ data: { table: selected.table as Exclude<keyof typeof ADMIN_TABLES, "sales">, id: selected.id, reason: reason.trim() } });
      setRows(rows.filter((r) => r.id !== selected.id)); setNotice("Registro eliminado y operación registrada en Auditoría."); setSelected(null); setReason("");
      await qc.invalidateQueries();
    } catch (e) { setError(e instanceof Error ? e.message : "No se pudo eliminar."); }
    finally { setBusy(false); }
  }
  return <div className="space-y-4">
    <Card title="Buscar y eliminar registros">
      <p className="mb-3 text-sm text-muted-foreground">Solo dueños. Buscá por fechas y concepto; revisá bien el registro antes de eliminarlo.</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="space-y-1 text-sm font-semibold">Tipo de registro<select className="field-input w-full" value={table} onChange={(e) => setTable(e.target.value as keyof typeof ADMIN_TABLES)}>{TABLE_OPTIONS.map(([key, config]) => <option value={key} key={key}>{config.label}</option>)}</select></label>
        <label className="space-y-1 text-sm font-semibold">Buscar concepto / detalle<input className="field-input w-full" placeholder="Ej.: maíz, diésel, 250" value={term} onChange={(e) => setTerm(e.target.value)} /></label>
        <label className="space-y-1 text-sm font-semibold">Desde<input type="date" className="field-input w-full" value={from} onChange={(e) => setFrom(e.target.value)} /></label>
        <label className="space-y-1 text-sm font-semibold">Hasta<input type="date" className="field-input w-full" value={to} onChange={(e) => setTo(e.target.value)} /></label>
      </div>
      <Button className="mt-3" disabled={busy} onClick={() => void search()}><Search className="mr-2 h-4 w-4" />Buscar datos</Button>
      <p className="mt-2 text-xs text-muted-foreground">Se consultan como máximo 200 registros por búsqueda. Filtrá por fecha para encontrar registros antiguos.</p>
    </Card>
    {rows.length > 0 && <Card title={`Registros encontrados: ${rows.length}`}>
      <div className="divide-y">{rows.map((r) => <div key={r.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
        <div className="min-w-0 flex-1"><p className="break-words font-semibold">{r.concept}</p><p className="text-xs text-muted-foreground">{r.date.slice(0, 16)} {r.detail ? `· ${r.detail}` : ""}</p></div>
        {r.canDelete ? <Button size="sm" variant="destructive" onClick={() => { setSelected(r); setReason(""); setError(""); }}><Trash2 className="mr-1 h-4 w-4" />Eliminar</Button> : <span className="text-xs text-amber-700">Requiere revisión específica</span>}
      </div>)}</div>
    </Card>}
    {selected && <Card title="Confirmar eliminación">
      <p className="mb-2 text-sm">Registro: <b>{selected.concept}</b> · {selected.date.slice(0, 10)}</p>
      <label className="block text-sm font-semibold">Motivo de eliminación<input className="field-input mt-1 w-full" value={reason} maxLength={300} onChange={(e) => setReason(e.target.value)} placeholder="Ej.: Pesaje registrado por error" /></label>
      <div className="mt-3 flex gap-2"><Button variant="destructive" disabled={busy || reason.trim().length < 5} onClick={() => void remove()}>Confirmar eliminación</Button><Button variant="outline" onClick={() => setSelected(null)}>Cancelar</Button></div>
    </Card>}
    <div className="rounded-xl border bg-muted/30 p-4 text-sm">
      <p className="mb-1 flex items-center gap-2 font-bold"><ShieldCheck className="h-4 w-4" />Limpiar datos de prueba sin borrar datos reales</p>
      <p>Primero descargá el respaldo desde «Descargar Excel». Después buscá los registros de prueba por tipo y fecha y eliminá solamente los que reconozcas. Los registros no tienen una marca confiable que permita borrarlos todos automáticamente. Las ventas y compras vinculadas a animales se corrigen desde sus flujos específicos.</p>
    </div>
    {notice && <p role="status" className="rounded-lg bg-primary/10 p-3">{notice}</p>}
    {error && <p role="alert" className="rounded-lg bg-destructive/10 p-3 text-destructive">{error}</p>}
  </div>;
}
