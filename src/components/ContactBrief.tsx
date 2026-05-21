import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { MessageCircle, Phone, Mail, ArrowRight } from "lucide-react";

const WHATSAPP = "https://wa.me/595983826773";

export default function ContactBrief() {
  return (
    <section id="contacto" className="bg-[#0D1B2A] py-24 md:py-32 px-6 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,166,70,0.3) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      <div className="relative max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <p className="text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-5">
            Conversemos
          </p>
          <h2 className="font-serif text-white text-4xl md:text-6xl tracking-tight mb-5">
            ¿Necesitas asesoramiento?
          </h2>
          <p className="text-white/75 text-base md:text-lg leading-relaxed">
            En ROMA te ayudamos a avanzar con claridad, seguridad y respaldo
            profesional.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {[
            {
              icon: MessageCircle,
              title: "WhatsApp",
              value: "+595 983 826 773",
              href: WHATSAPP,
            },
            {
              icon: Phone,
              title: "Teléfono",
              value: "+595 983 826 773",
              href: "tel:+595983826773",
            },
            {
              icon: Mail,
              title: "Email",
              value: "roma_estudiojuridico@hotmail.com",
              href: "mailto:roma_estudiojuridico@hotmail.com",
            },
          ].map((c, i) => (
            <motion.a
              key={c.title}
              href={c.href}
              target={c.title === "WhatsApp" ? "_blank" : undefined}
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
              className="rounded-2xl p-6 bg-white/[0.04] border border-white/10 hover:border-[#C9A646]/40 transition-all"
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-[#C9A646]/15 text-[#C9A646] border border-[#C9A646]/30 mb-4">
                <c.icon size={18} strokeWidth={2.2} />
              </div>
              <p className="text-[#C9A646] text-xs uppercase tracking-[0.2em] mb-1">
                {c.title}
              </p>
              <p className="text-white text-[15px] break-all">{c.value}</p>
            </motion.a>
          ))}
        </div>

        <div className="text-center">
          <Link
            to="/"
            hash="servicios"
            className="inline-flex items-center gap-2 text-[#C9A646] hover:underline text-sm"
          >
            Ver todos nuestros servicios
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  );
}
