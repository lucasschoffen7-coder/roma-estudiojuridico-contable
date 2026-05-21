import { motion } from "framer-motion";
import {
  Calculator,
  Scale,
  FileSignature,
  IdCard,
  BriefcaseBusiness,
  Building2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  href: string;
  delay: number;
}

function ServiceCard({
  title,
  description,
  icon: Icon,
  gradient,
  href,
  delay,
}: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      whileHover={{ y: -6 }}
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
              {description}
            </p>
          </div>

          <a
            href={href}
            className="inline-flex items-center gap-2 self-start text-[#C9A646] text-sm font-medium px-4 py-2 rounded-full border border-[#C9A646]/40 hover:bg-[#C9A646] hover:text-[#0D1B2A] transition-colors"
          >
            Ver más
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
        </div>
      </div>
    </motion.div>
  );
}

const services: ServiceCardProps[] = [
  {
    title: "Servicios Contables",
    icon: Calculator,
    delay: 0.05,
    href: "#contables",
    gradient: "linear-gradient(137deg, #C9A646 0%, #F5D77A 45%, #8A6A1F 100%)",
    description:
      "Gestión contable, planificación fiscal y organización financiera para empresas y emprendedores.",
  },
  {
    title: "Servicios Jurídicos",
    icon: Scale,
    delay: 0.1,
    href: "#juridicos",
    gradient: "linear-gradient(137deg, #FFFFFF 0%, #D6D6D6 45%, #8F8F8F 100%)",
    description:
      "Asesoramiento legal preventivo y estratégico para proteger tus derechos e intereses.",
  },
  {
    title: "Servicios Notariales",
    icon: FileSignature,
    delay: 0.15,
    href: "#notariales",
    gradient: "linear-gradient(137deg, #B8860B 0%, #FFD700 45%, #C9A646 100%)",
    description:
      "Redacción, protocolización y certificación de documentos con seguridad jurídica.",
  },
  {
    title: "Documentación Personal",
    icon: IdCard,
    delay: 0.2,
    href: "#documentacion-personal",
    gradient: "linear-gradient(137deg, #1E3A5F 0%, #7DD3FC 45%, #0EA5E9 100%)",
    description:
      "Asistencia en trámites personales para residentes, extranjeros y ciudadanos.",
  },
  {
    title: "Documentación Empresarial",
    icon: BriefcaseBusiness,
    delay: 0.25,
    href: "#documentacion-empresarial",
    gradient: "linear-gradient(137deg, #0F2F2E 0%, #4ADE80 45%, #C9A646 100%)",
    description:
      "Organización documental, regularización y cumplimiento normativo para empresas.",
  },
  {
    title: "Asesoría para Inversiones Inmobiliarias",
    icon: Building2,
    delay: 0.3,
    href: "#inversiones",
    gradient: "linear-gradient(137deg, #3B2F2F 0%, #C9A646 45%, #EFB810 100%)",
    description:
      "Análisis jurídico y documental para operaciones inmobiliarias seguras.",
  },
];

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
        <p className="text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-5">
          Servicios Profesionales
        </p>
        <h2 className="text-white font-serif text-4xl md:text-6xl tracking-tight mb-5">
          Servicios profesionales
        </h2>
        <p className="text-gray-400 text-base md:text-lg leading-relaxed">
          Soluciones integrales para personas, empresas, trámites e
          inversiones.
        </p>
      </motion.header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-7xl mx-auto">
        {services.map((s) => (
          <ServiceCard key={s.title} {...s} />
        ))}
      </div>
    </section>
  );
}
