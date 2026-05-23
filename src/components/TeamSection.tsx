import { motion } from "framer-motion";
import { Users } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  registration: string;
  bio: string;
  initials: string;
}

const team: TeamMember[] = [
  {
    name: "[Nombre Apellido]",
    role: "Abogada – Derecho Civil y Comercial",
    registration: "[Matrícula Nº XXXX]",
    bio: "Especializada en asesoría jurídica preventiva, contratos y representación legal en trámites administrativos.",
    initials: "RA",
  },
  {
    name: "[Nombre Apellido]",
    role: "Contadora Pública",
    registration: "[Matrícula Nº XXXX]",
    bio: "Responsable de asesoría contable, planificación tributaria y cumplimiento de obligaciones fiscales.",
    initials: "MO",
  },
  {
    name: "[Nombre Apellido]",
    role: "Escribana Pública",
    registration: "[Matrícula Nº XXXX]",
    bio: "A cargo de escrituras, certificaciones, poderes y formalización de actos jurídicos con respaldo notarial.",
    initials: "SM",
  },
];

export default function TeamSection() {
  return (
    <section
      id="equipo"
      className="bg-[#0A0A0B] py-24 md:py-32 px-6 relative overflow-hidden border-t border-white/5"
    >
      <div
        className="absolute -top-32 right-0 w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #C9A646 0%, transparent 70%)",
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
          <p className="inline-flex items-center gap-2 text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-5">
            <Users size={14} />
            Nuestro equipo
          </p>
          <h2 className="font-serif text-white text-4xl md:text-6xl tracking-tight mb-6">
            Profesionales a tu servicio
          </h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed">
            Un equipo interdisciplinario de abogados, contadores y escribanos
            que combinan experiencia técnica con un trato cercano y profesional.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-3xl p-8 bg-[#1A1A1C]/80 border border-white/5 hover:border-[#C9A646]/40 transition-all text-center"
            >
              <div className="mx-auto w-24 h-24 rounded-full flex items-center justify-center bg-gradient-to-br from-[#2A2A2D] to-[#1A1A1C] border border-[#C9A646]/20 mb-5 group-hover:border-[#C9A646]/50 transition-colors">
                <span className="font-serif text-2xl text-[#C9A646] tracking-wider">
                  {m.initials}
                </span>
              </div>
              <h3 className="text-white font-serif text-xl tracking-tight mb-1">
                {m.name}
              </h3>
              <p className="text-[#C9A646] text-sm font-medium mb-1">
                {m.role}
              </p>
              <p className="text-white/40 text-xs uppercase tracking-wider mb-4">
                {m.registration}
              </p>
              <p className="text-white/65 text-[14px] leading-relaxed">
                {m.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
