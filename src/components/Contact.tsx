import { motion } from "framer-motion";
import {
  MessageCircle,
  Phone,
  Mail,
  Instagram,
  MapPin,
  Clock,
  type LucideIcon,
} from "lucide-react";

interface ContactCardData {
  icon: LucideIcon;
  title: string;
  lines: string[];
  href?: string;
  cta?: string;
}

const contacts: ContactCardData[] = [
  {
    icon: MessageCircle,
    title: "WhatsApp",
    lines: ["Enviar mensaje"],
    href: "https://wa.me/595983826773",
    cta: "Abrir WhatsApp",
  },
  {
    icon: Phone,
    title: "Teléfono",
    lines: ["+595 983 826773", "+595 983 226146", "+595 983 640031"],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["roma_estudiojuridico@hotmail.com"],
    href: "mailto:roma_estudiojuridico@hotmail.com",
    cta: "Escribir email",
  },
  {
    icon: Instagram,
    title: "Instagram",
    lines: ["@romaestudiojuridicocontable"],
    href: "https://instagram.com/romaestudiojuridicocontable",
    cta: "Ver perfil",
  },
  {
    icon: MapPin,
    title: "Ubicación",
    lines: ["Av. Santa Rosa de Lima"],
  },
  {
    icon: Clock,
    title: "Horario de atención",
    lines: [
      "Lunes a viernes: 07:00 – 11:30 y 13:30 – 17:30",
      "Sábado: 07:00 – 11:00",
      "Domingo: Cerrado",
    ],
  },
];

export default function Contact() {
  return (
    <section id="contacto" className="bg-[#0A0A0B] py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <p className="text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-5">
            Conversemos
          </p>
          <h2 className="font-serif text-white text-4xl md:text-6xl tracking-tight">
            Contacto
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {contacts.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="rounded-3xl p-8 bg-[#1A1A1C]/80 border border-white/5 hover:border-[#C9A646]/40 transition-all flex flex-col"
            >
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center bg-[#C9A646]/10 text-[#C9A646] border border-[#C9A646]/20 mb-5">
                <c.icon size={22} strokeWidth={2.2} />
              </div>
              <h3 className="text-white font-serif text-2xl tracking-tight mb-3">
                {c.title}
              </h3>
              <div className="space-y-1 mb-6 flex-1">
                {c.lines.map((l) => (
                  <p key={l} className="text-white/75 text-[15px] leading-relaxed">
                    {l}
                  </p>
                ))}
              </div>
              {c.href && c.cta && (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 self-start text-[#C9A646] text-sm font-medium px-4 py-2 rounded-full border border-[#C9A646]/40 hover:bg-[#C9A646] hover:text-[#0D1B2A] transition-colors"
                >
                  {c.cta}
                </a>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
