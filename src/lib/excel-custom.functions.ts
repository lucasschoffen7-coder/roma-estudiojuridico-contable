import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const row = z.object({
  rowKey: z.string().min(3).max(180),
  values: z.record(z.string().max(1000)),
});
const payload = z.object({
  slug: z.string().regex(/^[a-z0-9-]{1,90}$/),
  title: z.string().trim().min(1).max(90),
  columns: z.array(z.string().trim().min(1).max(100)).min(1).max(60),
  sourceFile: z.string().max(150),
  rows: z.array(row).min(1).max(30),
});

/** Verifica el rol en el servidor; RLS hace la segunda comprobación en PostgreSQL. */
export const importCustomExcelRows = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((v) => payload.parse(v))
  .handler(async ({ context, data }) => {
    const { error: ownerError } = await context.supabase.rpc("finance_require_owner");
    if (ownerError) throw new Error("Solo los propietarios pueden crear secciones de Excel.");
    const db = context.supabase as unknown as SupabaseClient;
    const existing = await db.from("excel_custom_sections").select("id,columns").eq("slug",data.slug).maybeSingle();
    if (existing.error) throw new Error(`No se pudo consultar la sección: ${existing.error.message}`);
    let sectionId: string;
    if (existing.data) {
      sectionId = String(existing.data.id);
      const oldCols: string[] = Array.isArray(existing.data.columns) ? existing.data.columns.map(String) : [];
      const union = [...new Set([...oldCols,...data.columns])];
      if (union.length > 60) throw new Error("La sección tendría más de 60 columnas. Dividí el Excel.");
      if (union.length !== oldCols.length) {
        const update = await db.from("excel_custom_sections").update({columns:union}).eq("id",sectionId);
        if (update.error) throw new Error(update.error.message);
      }
    } else {
      const inserted = await db.from("excel_custom_sections").insert({slug:data.slug,title:data.title,columns:data.columns}).select("id").single();
      if (inserted.error || !inserted.data) throw new Error(inserted.error?.message ?? "No se pudo crear la sección.");
      sectionId = String(inserted.data.id);
    }
    const inserted = await db.from("excel_custom_rows").upsert(data.rows.map(r=>({
      section_id:sectionId,row_key:r.rowKey,data:r.values,source_file:data.sourceFile,
    })),{onConflict:"section_id,row_key",ignoreDuplicates:true}).select("row_key");
    if (inserted.error) throw new Error(inserted.error.message);
    return {saved: (inserted.data??[]).map((r: {row_key:string})=>r.row_key)};
  });

export const listCustomExcelSections = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { error: ownerError } = await context.supabase.rpc("finance_require_owner");
    if (ownerError) throw new Error("Solo para propietarios.");
    const db = context.supabase as unknown as SupabaseClient;
    const result = await db.from("excel_custom_sections").select("id,slug,title,columns,created_at").order("title").limit(100);
    if (result.error) throw new Error(result.error.message);
    return (result.data??[]).map((s)=>({ id:String(s.id),slug:String(s.slug),title:String(s.title),columns:(s.columns as string[])??[]}));
  });

export const listCustomExcelRows = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((v)=>z.object({sectionId:z.string().uuid(),page:z.number().int().min(0).max(1000)}).parse(v))
  .handler(async ({ context,data }) => {
    const { error: ownerError } = await context.supabase.rpc("finance_require_owner");
    if (ownerError) throw new Error("Solo para propietarios.");
    const db = context.supabase as unknown as SupabaseClient;
    const result = await db.from("excel_custom_rows").select("id,data,source_file,created_at").eq("section_id",data.sectionId)
      .order("created_at",{ascending:false}).range(data.page*100,data.page*100+99);
    if (result.error) throw new Error(result.error.message);
    return (result.data??[]).map(r=>({id:String(r.id),values:(r.data??{}) as Record<string,string>,sourceFile:String(r.source_file??"")}));
  });
