import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const WHATSAPP = "https://wa.me/595983826773";

export default function FinalCTA() {
  return (
    <section className="relative bg-[#0D1B2A] py-24 md:py-32 px-6 overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(201,166,70,0.25) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative max-w-3xl mx-auto text-center"
      >
        <p className="text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-5">
          Estamos para ayudarte
        </p>
        <h2 className="font-serif text-white text-4xl md:text-6xl tracking-tight mb-6">
          ¿Necesitas asesoramiento?
        </h2>
        <p className="text-white/75 text-base md:text-lg leading-relaxed mb-10">
          En ROMA te ayudamos a avanzar con claridad, seguridad y respaldo
          profesional.
        </p>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-2 bg-[#C9A646] text-[#0D1B2A] rounded-full px-8 py-4 font-semibold hover:bg-[#E0BD58] transition-colors duration-300 shadow-xl shadow-[#C9A646]/20"
        >
          Consultar por WhatsApp
          <ArrowRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </a>
      </motion.div>
    </section>
  );
}
