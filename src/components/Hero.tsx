import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Instagram,
  Facebook,
  MessageCircle,
  Scale,
  FileCheck2,
  Building2,
} from "lucide-react";
import ladyJusticeImg from "@/assets/lady-justice-bronze.png";

const WHATSAPP = "https://wa.me/595983826773";

const chartBars = [
  { month: "Ene", height: 52 },
  { month: "Feb", height: 64 },
  { month: "Mar", height: 84 },
  { month: "Abr", height: 78 },
  { month: "May", height: 66 },
  { month: "Jun", height: 70 },
  { month: "Jul", height: 92 },
];

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen w-full overflow-hidden bg-background pt-28 pb-14 lg:pt-32 lg:pb-16 flex items-center"
      style={{
        background:
          "radial-gradient(ellipse 85% 70% at 55% 35%, oklch(0.96 0.003 80) 0%, oklch(0.91 0.005 80) 58%, oklch(0.875 0.006 80) 100%)",
      }}
    >
      <div className="relative max-w-7xl mx-auto px-6 w-full">
        {/* Main editorial grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left headline + CTAs */}
          <div className="lg:col-span-7 relative z-20">
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[68px] font-medium uppercase leading-[1.04] tracking-[-0.02em] text-foreground"
            >
              ASESORÍA LEGAL
              <br />
              Y CONTABLE CON
              <br />
              <span className="bg-gradient-to-r from-foreground via-foreground/80 to-muted-foreground/60 bg-clip-text text-transparent">
                CONFIANZA
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="mt-5 text-sm md:text-base text-muted-foreground max-w-md leading-relaxed"
            >
              Un estudio jurídico-contable en Paraguay dedicado a proteger tus
              derechos, tu patrimonio y el crecimiento de tu empresa.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-primary text-primary-foreground text-sm font-medium shadow-lg shadow-primary/25 hover:opacity-95 hover:scale-[1.02] transition-all"
              >
                Contactar ahora
                <ArrowRight size={16} />
              </a>
              <a
                href="#servicios"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-card/85 border border-border/80 text-foreground text-sm font-medium hover:bg-card transition-colors"
              >
                Ver servicios
              </a>
            </motion.div>
          </div>

          {/* Center-right bronze Lady Justice statue */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="lg:col-span-5 relative flex justify-center lg:justify-end z-10"
          >
            <div className="relative w-full max-w-[440px] lg:max-w-[520px] lg:-ml-28">
              <img
                src={ladyJusticeImg}
                alt="Estatua de la Justicia en bronce — ROMA Estudio Jurídico-Contable"
                width={1024}
                height={1024}
                className="w-full h-auto object-contain select-none drop-shadow-[0_24px_38px_rgba(0,0,0,0.16)]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background via-background/60 to-transparent"
              />
            </div>

            {/* Top-right metric widget */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.35 }}
              className="hidden sm:flex flex-col items-start absolute top-2 right-0 max-w-[175px]"
            >
              <span className="text-4xl font-medium tracking-tight text-foreground">
                +500
              </span>
              <div className="mt-2 flex items-center -space-x-2">
                <span className="w-9 h-9 rounded-full bg-card border-2 border-background flex items-center justify-center text-roma-bronze shadow-xs">
                  <Scale size={15} />
                </span>
                <span className="w-9 h-9 rounded-full bg-card border-2 border-background flex items-center justify-center text-primary shadow-xs">
                  <FileCheck2 size={15} />
                </span>
                <span className="w-9 h-9 rounded-full bg-card border-2 border-background flex items-center justify-center text-foreground shadow-xs">
                  <Building2 size={15} />
                </span>
                <Link
                  to="/contacto"
                  aria-label="Ir a contacto"
                  className="w-9 h-9 rounded-full bg-card border-2 border-background flex items-center justify-center text-foreground shadow-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                >
                  <ArrowUpRight size={15} />
                </Link>
              </div>
              <p className="mt-2.5 text-xs leading-snug text-muted-foreground">
                Clientes y empresas acompañadas en Paraguay
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom row: left feature card, center social pill, right statistics card */}
        <div className="relative z-20 mt-10 lg:mt-4 grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
          {/* Bottom-left mini editorial block */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-5 flex items-center gap-4"
          >
            <div className="relative shrink-0">
              <img
                src="/assets/roma-fachada.jpg"
                alt="Oficina ROMA Estudio Jurídico-Contable"
                loading="lazy"
                className="w-24 h-24 rounded-2xl object-cover border border-border/80 shadow-md"
              />
              <Link
                to="/contacto"
                aria-label="Ver oficina y contacto"
                className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-card border border-border flex items-center justify-center text-foreground shadow-sm hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <ArrowUpRight size={14} />
              </Link>
            </div>
            <div>
              <p className="text-sm sm:text-base font-medium uppercase tracking-tight text-foreground leading-snug">
                PROTEGEMOS CADA
                <br />
                <span className="text-muted-foreground">DECISIÓN QUE TOMÁS</span>
              </p>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-3 text-xs font-semibold uppercase tracking-wider text-foreground border-b border-foreground pb-0.5 hover:text-primary hover:border-primary transition-colors"
              >
                Comenzar ahora
              </a>
            </div>
          </motion.div>

          {/* Bottom-center social bar */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="md:col-span-3 flex justify-start md:justify-center"
          >
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-2xl bg-muted/75 backdrop-blur-md border border-border/60">
              <a
                href="https://instagram.com/romaestudiojuridicocontable"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-foreground/75 hover:bg-card hover:text-primary transition-colors"
              >
                <Instagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-foreground/75 hover:bg-card hover:text-primary transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-foreground/75 hover:bg-card hover:text-primary transition-colors"
              >
                <MessageCircle size={16} />
              </a>
            </div>
          </motion.div>

          {/* Bottom-right glass statistics card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="md:col-span-4 rounded-3xl bg-card/75 backdrop-blur-xl border border-card shadow-lg shadow-foreground/5 p-5"
          >
            <div className="flex items-center justify-between gap-2 mb-4">
              <p className="text-xs sm:text-sm font-medium text-foreground">
                Gestiones resueltas
              </p>
              <span className="px-2.5 py-1 rounded-full bg-background/80 border border-border/70 text-[11px] font-medium text-muted-foreground">
                Anual
              </span>
            </div>
            <div className="grid grid-cols-7 gap-2 items-end h-28 pt-2">
              {chartBars.map((bar) => (
                <div
                  key={bar.month}
                  className="flex flex-col items-center gap-1.5 h-full justify-end"
                >
                  <div
                    className="w-3.5 sm:w-4 rounded-full bg-gradient-to-b from-roma-bronze via-roma-bronze/65 to-muted/40"
                    style={{ height: `${bar.height}%` }}
                  />
                  <span className="text-[10px] text-muted-foreground">
                    {bar.month}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
