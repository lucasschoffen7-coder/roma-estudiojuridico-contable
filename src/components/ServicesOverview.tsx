import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { services, type ServiceData } from "@/lib/services-data";

function ServiceCard({
  service,
  index,
}: {
  service: ServiceData;
  index: number;
}) {
  const { title, shortDescription, icon: Icon, gradient, path } = service;
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay: index * 0.06 }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="relative group w-full"
    >
      {/* Glow detrás de la tarjeta */}
      <div
        className="absolute -inset-2 rounded-[32px] opacity-40 blur-2xl pointer-events-none transition-all duration-500 group-hover:opacity-100 group-hover:blur-3xl group-hover:-inset-3 group-active:opacity-100 group-active:blur-3xl group-active:-inset-3 group-focus-within:opacity-100 group-focus-within:blur-3xl group-focus-within:-inset-3"
        style={{ background: gradient }}
        aria-hidden="true"
      />

      {/* Tarjeta */}
      <div className="relative h-full rounded-[28px] bg-[#1A1A1C]/95 backdrop-blur-xl border border-white/[0.08] shadow-[0_20px_60px_-30px_rgba(0,0,0,0.8)] overflow-hidden transition-all duration-500 group-hover:border-[#C9A646]/70 group-hover:shadow-[0_40px_100px_-20px_rgba(201,166,70,0.55)] group-hover:bg-[#1F1F22]/95 group-active:border-[#C9A646]/70 group-active:shadow-[0_40px_100px_-20px_rgba(201,166,70,0.55)] group-active:bg-[#1F1F22]/95 group-focus-within:border-[#C9A646]/70 group-focus-within:shadow-[0_40px_100px_-20px_rgba(201,166,70,0.55)] group-focus-within:bg-[#1F1F22]/95">
        {/* Línea dorada superior */}
        <div
          className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-[#C9A646]/60 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500"
          aria-hidden="true"
        />
        {/* Esquina decorativa */}
        <div
          className="absolute top-0 right-0 w-32 h-32 opacity-[0.07] pointer-events-none"
          style={{ background: gradient, filter: "blur(40px)" }}
          aria-hidden="true"
        />

        <div className="relative p-8 flex flex-col h-full min-h-[320px]">
          {/* Header con ícono y número */}
          <div className="flex items-start justify-between mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-[#C9A646]/20 blur-xl rounded-2xl" />
              <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-white/[0.08] to-white/[0.02] border border-white/10 text-[#C9A646] transition-all duration-300 group-hover:border-[#C9A646]/50 group-hover:scale-105">
                <Icon size={26} strokeWidth={1.8} />
              </div>
            </div>
            <span className="font-serif text-[#C9A646]/40 text-sm tracking-[0.3em] mt-2">
              {number}
            </span>
          </div>

          {/* Contenido */}
          <h3 className="font-serif text-white text-[22px] md:text-[24px] tracking-tight leading-tight mb-3">
            {title}
          </h3>
          <p className="text-white/55 text-[14px] leading-[1.65] mb-8 flex-1">
            {shortDescription}
          </p>

          {/* Divider sutil */}
          <div className="h-px bg-gradient-to-r from-white/10 via-white/[0.04] to-transparent mb-5" />

          {/* CTA */}
          <Link
            to={path}
            className="inline-flex items-center justify-between gap-2 text-[#C9A646] text-[13px] font-medium tracking-wide uppercase group/btn"
          >
            <span className="border-b border-[#C9A646]/0 group-hover/btn:border-[#C9A646]/60 transition-colors pb-0.5">
              Ver más
            </span>
            <span className="w-9 h-9 rounded-full border border-[#C9A646]/30 flex items-center justify-center transition-all duration-300 group-hover/btn:bg-[#C9A646] group-hover/btn:text-[#0D1B2A] group-hover/btn:border-[#C9A646]">
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
              />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function ServicesOverview() {
  return (
    <section
      id="servicios"
      className="relative bg-[#0A0A0B] py-24 md:py-32 px-6 font-sans overflow-hidden"
    >
      {/* Fondo ambiente */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
          maskImage:
            "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-[0.08] blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #C9A646 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <motion.header
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative text-center max-w-3xl mx-auto mb-20"
      >
        <div className="inline-flex items-center gap-3 mb-6">
          <span className="h-px w-10 bg-[#C9A646]/50" />
          <p className="text-[#C9A646] tracking-[0.35em] text-[11px] uppercase font-medium">
            Áreas de práctica
          </p>
          <span className="h-px w-10 bg-[#C9A646]/50" />
        </div>
        <h2 className="text-white font-serif text-4xl md:text-6xl tracking-tight mb-6 leading-[1.05]">
          Servicios <span className="italic text-[#C9A646]">profesionales</span>
        </h2>
        <p className="text-white/60 text-base md:text-lg leading-relaxed">
          Soluciones integrales jurídicas, contables y notariales para
          personas, empresas, trámites e inversiones en Paraguay.
        </p>
      </motion.header>

      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 w-full max-w-7xl mx-auto">
        {services.map((s, i) => (
          <ServiceCard key={s.slug} service={s} index={i} />
        ))}
      </div>
    </section>
  );
}
