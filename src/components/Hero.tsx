import { motion } from "framer-motion";

const WHATSAPP = "https://wa.me/595983826773";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen w-full overflow-hidden flex items-center"
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      >
        <source src="/assets/roma-hero-video.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-[#0A0A0B]/75" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0B]/60 via-transparent to-[#0A0A0B]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20 w-full">
        <div className="max-w-4xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.9, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-[#C9A646] text-xs md:text-sm tracking-[0.3em] uppercase mb-6"
          >
            Estudio Jurídico-Contable en Paraguay
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15 }}
            style={{ fontFamily: '"Cormorant Garamond", ui-serif, Georgia, serif' }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-white"
          >
            Asesoría integral{" "}
            <span className="bg-gradient-to-r from-[#C9A646] via-[#f1d98a] to-[#C9A646] bg-clip-text text-transparent bg-[length:200%_auto] animate-[shine_6s_linear_infinite]">
              jurídica
            </span>{" "}
            y{" "}
            <span className="bg-gradient-to-r from-[#C9A646] via-[#f1d98a] to-[#C9A646] bg-clip-text text-transparent bg-[length:200%_auto] animate-[shine_6s_linear_infinite]">
              contable
            </span>{" "}
            en Paraguay
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 0.85, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="mt-8 text-base md:text-lg text-white/80 max-w-[650px] mx-auto"
          >
            Te acompañamos con seguridad, claridad y cumplimiento en cada paso.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.55 }}
            className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3.5 rounded-full bg-[#C9A646] text-[#0D1B2A] font-semibold hover:bg-[#d8b75e] hover:scale-[1.02] transition-all shadow-lg shadow-[#C9A646]/20"
            >
              Consultar por WhatsApp
            </a>
            <a
              href="#servicios"
              className="px-8 py-3.5 rounded-full border border-white/70 text-white hover:border-[#C9A646] hover:text-[#C9A646] transition-colors"
            >
              Ver servicios
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
