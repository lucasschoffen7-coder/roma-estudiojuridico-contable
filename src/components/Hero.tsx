import { motion, useReducedMotion } from "framer-motion";
import { MessageCircle, ArrowUpRight, ShieldCheck, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import justice from "@/assets/roma-justice.png.asset.json";

export default function Hero() {
  const reducedMotion = useReducedMotion();
  return <section id="inicio" className="hero-shell overflow-hidden pt-20">
    <div className="mx-auto grid max-w-7xl items-center gap-2 px-5 pb-6 pt-6 sm:px-8 md:grid-cols-[1.05fr_1fr] md:gap-0 md:pb-10 md:pt-12 lg:pt-16">
      <motion.div initial={reducedMotion ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="relative z-10 min-w-0 pb-8 md:pb-0">
        <div className="mb-4 flex items-center gap-3"><span className="h-px w-7 shrink-0 bg-primary" /><p className="text-[10px] font-semibold uppercase text-muted-foreground sm:text-xs">Estudio Jurídico - Contable en Paraguay</p></div>
        <p className="mb-3 font-serif text-xl font-semibold text-primary">ROMA</p>
        <h1 className="hero-title max-w-xl font-serif font-medium">Asesoría jurídica<br className="hidden lg:block" /> y contable<br /><span className="italic text-primary">con claridad</span><br />y confianza</h1>
        <p className="mt-5 max-w-md text-sm leading-7 text-muted-foreground">Brindamos soluciones jurídicas, contables, notariales y documentales para personas, empresas e inversionistas en Paraguay.</p>
        <div className="mt-6 flex flex-row gap-2">
          <Button asChild className="h-12 px-3 text-xs sm:px-5 sm:text-sm"><a href="https://wa.me/595983826773" target="_blank" rel="noreferrer"><MessageCircle />Consultar por WhatsApp</a></Button>
          <Button asChild variant="outline" className="h-12 bg-transparent px-3 text-xs sm:px-5 sm:text-sm"><a href="#servicios">Ver servicios <ArrowUpRight /></a></Button>
        </div>
        <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground"><ShieldCheck className="h-4 w-4 text-primary" />Respaldo profesional en cada decisión.</div>
      </motion.div>
      <motion.div initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.9 }} className="hero-visual">
        <img src={justice.url} alt="Escultura de la Justicia en mármol y bronce, con su balanza en equilibrio" fetchPriority="high" />
        <div className="hero-note absolute right-0 top-0 flex max-w-44 items-start gap-3 rounded-lg border border-card p-4 md:top-0"><ShieldCheck className="h-6 w-6 shrink-0 text-primary" strokeWidth={1.4} /><p className="text-xs font-medium leading-5">Atención profesional<br />y estratégica</p></div>
        <div className="hero-note absolute bottom-3 left-0 right-3 flex items-center gap-3 rounded-lg border border-card p-4 md:bottom-6 md:left-8 md:right-0"><div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent text-primary"><Scale className="h-5 w-5" /></div><div><p className="mb-1 font-serif text-lg font-semibold">Un solo estudio. Una visión integral.</p><p className="text-[10px] text-muted-foreground sm:text-xs">Jurídico · Contable · Notarial · Documentación</p></div></div>
      </motion.div>
    </div>
    <div className="border-t border-border/70"><div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-5 text-[11px] text-muted-foreground sm:px-8 sm:text-xs"><span>Personas & familias</span><span>Empresas & emprendedores</span><span>Inversionistas</span><span className="hidden sm:block">Santa Rosa del Monday · Paraguay</span></div></div>
  </section>;
}
