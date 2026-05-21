import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Scale } from "lucide-react";
import { services, type ServiceData } from "@/lib/services-data";

function ServiceCard({
  service,
  delay,
}: {
  service: ServiceData;
  delay: number;
}) {
  const { title, shortDescription, icon: Icon, gradient, path } = service;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="relative group"
    >
      {/* Discreet ambient glow behind the card */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[36px] opacity-30 blur-3xl pointer-events-none transition-opacity duration-500 group-hover:opacity-60"
        style={{ background: gradient }}
      />

      {/* Card */}
      <div
        className="relative h-full rounded-[28px] p-8 md:p-9 flex flex-col justify-between min-h-[340px] overflow-hidden
                   bg-[#141416]/80 backdrop-blur-xl
                   border border-white/[0.06]
                   shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]
                   transition-all duration-500
                   group-hover:border-[#C9A646]/40
                   group-hover:shadow-[0_30px_80px_-20px_rgba(201,166,70,0.18)]"
      >
        {/* Top gold hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#C9A646]/60 to-transparent opacity-50"
        />
        {/* Soft inner highlight */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[28px] pointer-events-none"
          style={{
            background:
              "radial-gradient(120% 80% at 0% 0%, rgba(255,255,255,0.05) 0%, transparent 50%)",
          }}
        />

        <div className="relative">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center mb-7
                       bg-gradient-to-br from-[#C9A646]/15 to-[#C9A646]/5
                       border border-[#C9A646]/25 text-[#C9A646]
                       shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]
                       transition-all duration-500
                       group-hover:border-[#C9A646]/60
                       group-hover:shadow-[0_0_24px_-4px_rgba(201,166,70,0.45)]"
          >
            <Icon size={26} strokeWidth={1.8} />
          </div>

          <h3 className="font-serif text-white text-2xl md:text-[1.65rem] tracking-tight leading-tight mb-4">
            {title}
          </h3>
          <p className="text-white/55 text-[14.5px] leading-[1.7]">
            {shortDescription}
          </p>
        </div>

        <div className="relative mt-8 pt-6 border-t border-white/5">
          <Link
            to={path}
            className="inline-flex items-center gap-2 text-[#C9A646] text-sm font-medium tracking-wide hover:gap-3 transition-all"
          >
            Ver más
            <ArrowRight size={16} strokeWidth={2} />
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
      className="relative bg-[#0A0A0B] py-28 md:py-36 px-6 font-sans overflow-hidden"
    >
      {/* Institutional watermark — balance of justice (no humans) */}
      <Scale
        aria-hidden="true"
        className="absolute -top-10 -right-10 md:top-10 md:right-10 text-white/[0.025] pointer-events-none"
        size={420}
        strokeWidth={0.6}
      />
      {/* Subtle grid texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.025] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      {/* Ambient gold halo */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full opacity-[0.08] blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #C9A646 0%, transparent 70%)" }}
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
          <p className="text-[#C9A646] tracking-[0.32em] text-[11px] uppercase font-medium">
            Áreas de práctica
          </p>
          <span className="h-px w-10 bg-[#C9A646]/50" />
        </div>
        <h2 className="text-white font-serif text-4xl md:text-6xl tracking-tight mb-6 leading-[1.05]">
          Servicios{" "}
          <span className="italic text-[#C9A646]">profesionales</span>
        </h2>
        <p className="text-white/55 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
          Soluciones integrales jurídicas, contables y notariales para
          personas, empresas e inversionistas en Paraguay.
        </p>
      </motion.header>

      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 md:gap-8 w-full max-w-7xl mx-auto">
        {services.map((s, i) => (
          <ServiceCard key={s.slug} service={s} delay={i * 0.06} />
        ))}
      </div>
    </section>
  );
}
