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

interface FeatureCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient: string;
  delay: number;
  items: string[];
}

function FeatureCard({
  title,
  description,
  icon: Icon,
  gradient,
  delay,
  items,
}: FeatureCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, ease: "easeOut", delay }}
      whileHover={{ y: -6, scale: 1.01 }}
      className="relative flex flex-col justify-start items-start w-full max-w-[340px] group mx-auto"
    >
      <div
        className="absolute inset-x-0 top-0 w-full h-[360px] opacity-55 rounded-[40px] pointer-events-none"
        style={{ background: gradient, filter: "blur(45px)" }}
        aria-hidden="true"
      />

      <div
        className="relative self-stretch min-h-[360px] rounded-[40px] z-10 overflow-hidden transition-all duration-300"
        style={{
          border: "8px solid transparent",
          background: `linear-gradient(#1A1A1C, #1A1A1C) padding-box, ${gradient} border-box`,
        }}
      >
        <div className="w-full h-full p-7 flex flex-col justify-between gap-6">
          <div>
            <div className="text-white/90 w-12 h-12 rounded-2xl flex items-center justify-center bg-white/5 border border-white/10 mb-5 transition-colors duration-300 group-hover:bg-white/10">
              <Icon size={34} strokeWidth={2.3} />
            </div>
            <h3 className="text-white font-medium text-xl mb-3 tracking-tight">
              {title}
            </h3>
            <p className="text-gray-400 text-[14px] leading-[1.6] font-normal selection:bg-white/20">
              {description}
            </p>
          </div>

          <ul className="flex flex-col gap-2">
            {items.map((it) => (
              <li
                key={it}
                className="text-gray-300 text-[13px] leading-relaxed flex gap-2 items-center"
              >
                <span
                  className="inline-block w-1.5 h-1.5 rounded-full bg-[#C9A646] shrink-0"
                  aria-hidden="true"
                />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}

const services: FeatureCardProps[] = [
  {
    title: "Servicios Contables",
    icon: Calculator,
    delay: 0.1,
    gradient:
      "linear-gradient(137deg, #C9A646 0%, #F5D77A 45%, #8A6A1F 100%)",
    description:
      "Asesoramiento contable profesional orientado al cumplimiento normativo, la organización financiera y el crecimiento empresarial.",
    items: [
      "Apertura de RUC",
      "Apertura de Empresas (E.A.S - S.A - S.R.L)",
      "Contabilidad mensual",
      "Declaraciones fiscales",
      "Asesoría tributaria",
    ],
  },
  {
    title: "Servicios Jurídicos",
    icon: Scale,
    delay: 0.2,
    gradient:
      "linear-gradient(137deg, #FFFFFF 0%, #D6D6D6 45%, #8F8F8F 100%)",
    description:
      "Asesoría jurídica confiable para personas y empresas, con enfoque preventivo, estratégico y profesional.",
    items: [
      "Contratos",
      "Poderes",
      "Asesoría legal",
      "Trámites legales",
      "Representación administrativa",
    ],
  },
  {
    title: "Servicios Notariales",
    icon: FileSignature,
    delay: 0.3,
    gradient:
      "linear-gradient(137deg, #B8860B 0%, #FFD700 45%, #C9A646 100%)",
    description:
      "Respaldo formal en actos y documentos, brindando seguridad jurídica en cada operación y trámite.",
    items: [
      "Escrituras",
      "Certificaciones",
      "Autenticaciones",
      "Constitución de sociedades",
      "Documentos notariales",
    ],
  },
  {
    title: "Documentación Personal",
    icon: IdCard,
    delay: 0.4,
    gradient:
      "linear-gradient(137deg, #1E3A5F 0%, #7DD3FC 45%, #0EA5E9 100%)",
    description:
      "Asistencia integral en trámites de documentación personal para residentes, extranjeros y personas que necesitan regularizar su situación.",
    items: [
      "Inmigrante",
      "Cédula Paraguaya",
      "Licencia de conducir",
      "Pasaporte",
    ],
  },
  {
    title: "Documentación Empresarial",
    icon: BriefcaseBusiness,
    delay: 0.5,
    gradient:
      "linear-gradient(137deg, #0F2F2E 0%, #4ADE80 45%, #C9A646 100%)",
    description:
      "Organización y gestión de documentos empresariales para mantener la estructura legal y administrativa de la empresa en orden.",
    items: [
      "Organización legal",
      "Control de obligaciones",
      "Revisión preventiva",
      "Gestión documental",
      "Regularización empresarial",
    ],
  },
  {
    title: "Asesoría para Inversiones Inmobiliarias",
    icon: Building2,
    delay: 0.6,
    gradient:
      "linear-gradient(137deg, #3B2F2F 0%, #C9A646 45%, #EFB810 100%)",
    description:
      "Evaluamos cada operación inmobiliaria de forma integral, asegurando respaldo legal, claridad en cada paso y protección de la inversión.",
    items: [
      "Compra y venta de inmuebles",
      "Análisis documental",
      "Seguridad jurídica",
      "Evaluación de riesgos",
      "Acompañamiento profesional",
    ],
  },
];

export default function ServicesSection() {
  return (
    <section
      id="servicios"
      className="min-h-screen bg-[#0A0A0B] flex flex-col items-center justify-center p-6 md:p-12 font-sans"
    >
      <header className="text-center max-w-3xl mb-14">
        <p className="text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-5">
          Servicios Profesionales
        </p>
        <h2 className="text-white text-4xl md:text-6xl font-semibold tracking-tight mb-5">
          Asesoría integral jurídica y contable
        </h2>
        <p className="text-gray-400 text-base md:text-lg leading-relaxed">
          Soluciones estratégicas para personas, empresas e inversiones en
          Paraguay.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-6 lg:gap-6 w-full max-w-[1120px]">
        {services.map((s) => (
          <FeatureCard key={s.title} {...s} />
        ))}
      </div>

      <div className="mt-20 text-center max-w-2xl">
        <h3 className="text-white text-3xl md:text-4xl font-semibold tracking-tight mb-4">
          ¿Necesitas asesoramiento?
        </h3>
        <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8">
          Estamos preparados para orientarte con soluciones claras, seguras y
          profesionales.
        </p>
        <a
          href="https://wa.me/595983826773"
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 bg-[#C9A646] text-[#0D1B2A] rounded-full px-8 py-4 font-medium hover:bg-[#E0BD58] transition-colors duration-300"
        >
          Consultar por WhatsApp
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </div>
    </section>
  );
}
