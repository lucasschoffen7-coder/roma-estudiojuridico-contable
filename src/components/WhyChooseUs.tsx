import { motion } from "framer-motion";
import {
  Layers,
  ShieldCheck,
  Compass,
  UserCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

interface Reason {
  title: string;
  description: string;
  icon: LucideIcon;
}

const reasons: Reason[] = [
  {
    title: "Enfoque integral",
    description:
      "Integramos asesoría jurídica, contable, notarial y empresarial en un solo lugar.",
    icon: Layers,
  },
  {
    title: "Seguridad jurídica real",
    description:
      "Cada documento, trámite o inversión es analizado con criterio técnico y enfoque preventivo.",
    icon: ShieldCheck,
  },
  {
    title: "Estrategia, no improvisación",
    description:
      "Diseñamos planes estructurados para actuar con claridad desde el inicio.",
    icon: Compass,
  },
  {
    title: "Atención personalizada",
    description:
      "Cada cliente recibe una orientación adaptada a su realidad específica.",
    icon: UserCheck,
  },
  {
    title: "Transparencia y claridad",
    description:
      "Explicamos cada etapa de forma clara para que tomes decisiones con seguridad.",
    icon: Sparkles,
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="nosotros"
      className="bg-[#0A0A0B] py-24 md:py-32 px-6 relative overflow-hidden"
    >
      <div
        className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #C9A646 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-5">
            Nuestro compromiso
          </p>
          <h2 className="font-serif text-white text-4xl md:text-6xl tracking-tight mb-6">
            ¿Por qué elegir ROMA?
          </h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed">
            Porque entendemos que detrás de cada trámite, empresa o inversión
            existen decisiones importantes. Nuestro compromiso es brindar
            respaldo profesional, claridad y seguridad en cada paso.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl p-8 bg-[#1A1A1C]/80 border border-white/5 hover:border-[#C9A646]/40 transition-all"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#C9A646]/10 text-[#C9A646] border border-[#C9A646]/20 mb-5 group-hover:bg-[#C9A646] group-hover:text-[#0D1B2A] transition-colors">
                <r.icon size={24} strokeWidth={2.2} />
              </div>
              <h3 className="text-white font-serif text-2xl tracking-tight mb-3">
                {r.title}
              </h3>
              <p className="text-white/65 text-[15px] leading-relaxed">
                {r.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
