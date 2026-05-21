import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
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
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="relative flex flex-col justify-start items-start w-full max-w-[360px] group mx-auto"
    >
      <div
        className="absolute inset-x-0 top-0 w-full h-[300px] opacity-50 rounded-[40px] pointer-events-none"
        style={{ background: gradient, filter: "blur(45px)" }}
        aria-hidden="true"
      />

      <div
        className="relative self-stretch min-h-[300px] rounded-[40px] z-10 overflow-hidden transition-all duration-300"
        style={{
          border: "8px solid transparent",
          background: `linear-gradient(#1A1A1C, #1A1A1C) padding-box, ${gradient} border-box`,
        }}
      >
        <div className="w-full h-full p-7 flex flex-col justify-between gap-6">
          <div>
            <div className="text-white/90 w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 mb-5 transition-colors duration-300 group-hover:bg-white/10">
              <Icon size={28} strokeWidth={2.2} />
            </div>
            <h3 className="text-white font-medium text-xl mb-3 tracking-tight">
              {title}
            </h3>
            <p className="text-gray-400 text-[14px] leading-[1.6]">
              {shortDescription}
            </p>
          </div>

          <Link
            to={path}
            className="inline-flex items-center gap-2 self-start text-[#C9A646] text-sm font-medium px-4 py-2 rounded-full border border-[#C9A646]/40 hover:bg-[#C9A646] hover:text-[#0D1B2A] transition-colors"
          >
            Ver más
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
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
      className="bg-[#0A0A0B] py-24 md:py-32 px-6 font-sans"
    >
      <motion.header
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-3xl mx-auto mb-16"
      >
        <p className="text-[#C9A646] tracking-[0.28em] text-xs uppercase mb-5">
          Áreas de práctica
        </p>
        <h2 className="text-white font-serif text-4xl md:text-6xl tracking-tight mb-5 leading-[1.05]">
          Servicios profesionales
        </h2>
        <p className="text-gray-400 text-base md:text-lg leading-relaxed">
          Soluciones integrales jurídicas, contables y notariales para
          personas, empresas, trámites e inversiones en Paraguay.
        </p>
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto">
        {services.map((s, i) => (
          <ServiceCard key={s.slug} service={s} delay={i * 0.05} />
        ))}
      </div>
    </section>
  );
}
