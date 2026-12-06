import romaLogo from "@/assets/roma-logo-transparent.png.asset.json";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Instagram, MessageCircle, Scale, FileCheck2, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import ladyJusticeImg from "@/assets/lady-justice-bronze.png";

const WHATSAPP = "https://wa.me/595983826773";

export default function Hero() {
  return (
    <section id="inicio" className="roma-cover relative overflow-hidden bg-background">
      <div className="cover-inner max-w-7xl mx-auto px-6 relative">
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="cover-copy relative z-20">
          <p className="text-xs font-medium text-muted-foreground mb-4">ROMA — ESTUDIO JURÍDICO-CONTABLE</p>
          <h1 className="text-5xl md:text-6xl font-medium leading-[1.05] text-foreground">ASESORÍA LEGAL<br />Y CONTABLE CON<br /><span className="text-muted-foreground">CONFIANZA.</span></h1>
          <p className="text-sm text-muted-foreground leading-relaxed mt-5 max-w-sm">Protegemos tus derechos y acompañamos cada decisión personal y empresarial con claridad y respaldo profesional en Paraguay.</p>
          <div className="flex flex-wrap gap-3 mt-7">
            <Button asChild className="rounded-lg h-11 px-6"><a href={WHATSAPP} target="_blank" rel="noreferrer">Contactar ahora <ArrowRight /></a></Button>
            <Button asChild variant="secondary" className="rounded-lg h-11 px-6 bg-card/80"><a href="#servicios">Ver servicios</a></Button>
          </div>
        </motion.div>
        <motion.img initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} src={ladyJusticeImg} alt="Escultura de la Justicia con balanza" width={1024} height={1024} className="cover-statue select-none" />
        <aside className="cover-metric relative z-20">
          <p className="text-4xl font-medium">06</p>
          <div className="flex items-center mt-3 -space-x-1.5">
            {[Scale, FileCheck2, Building2].map((Icon, i) => <span key={i} className="rounded-full w-9 h-9 bg-card border-2 border-background flex items-center justify-center text-roma-bronze"><Icon size={15} /></span>)}
            <Button asChild variant="secondary" size="icon" className="rounded-full bg-card"><Link to="/contacto" aria-label="Consultar a ROMA"><ArrowUpRight /></Link></Button>
          </div>
          <p className="text-xs text-muted-foreground leading-relaxed mt-3">Áreas de asesoría.<br />Un respaldo integral.</p>
        </aside>
        <div className="cover-bottom relative z-20 flex items-end justify-between gap-6">
          <div className="flex gap-4 items-center">
            <div className="relative shrink-0">
              <img src={romaLogo.url} alt="ROMA" width={80} height={80} className="w-20 h-20 object-contain" />
              <Button asChild variant="secondary" size="icon" className="absolute -top-2 -right-2 rounded-full h-7 w-7 bg-card"><Link to="/contacto" aria-label="Conocer ROMA"><ArrowUpRight /></Link></Button>
            </div>
            <div><p className="text-sm uppercase font-medium">PROTEGEMOS CADA<br /><span className="text-muted-foreground">DECISIÓN QUE TOMÁS</span></p><Button asChild variant="link" className="px-0 text-xs text-foreground h-auto mt-3 underline"><a href={WHATSAPP} target="_blank" rel="noreferrer">COMENZAR AHORA</a></Button></div>
          </div>
          <div className="cover-social flex bg-muted/60 rounded-lg p-1">
            <Button asChild variant="ghost" size="icon"><a href="https://instagram.com/romaestudiojuridicocontable" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a></Button>
            <Button asChild variant="ghost" size="icon"><a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a></Button>
          </div>
          <div className="cover-panel rounded-lg border border-card bg-card/80 backdrop-blur-md p-5 w-64">
            <div className="flex justify-between items-center mb-4"><p className="text-sm font-medium">Respaldo integral</p><Scale size={16} className="text-roma-bronze" /></div>
            <ul className="text-xs text-muted-foreground space-y-3">
              <li className="flex justify-between border-b border-border/60 pb-2"><span>Jurídico y notarial</span><ArrowUpRight size={13} /></li>
              <li className="flex justify-between border-b border-border/60 pb-2"><span>Contabilidad y empresas</span><ArrowUpRight size={13} /></li>
              <li className="flex justify-between"><span>Documentos e inversiones</span><ArrowUpRight size={13} /></li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
