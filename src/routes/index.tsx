import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import ServicesSection from "@/components/ServicesSection";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "ROMA – Estudio Jurídico-Contable en Paraguay" },
      {
        name: "description",
        content:
          "Asesoría jurídica y contable en Paraguay. Te acompañamos con seguridad, claridad y cumplimiento en cada paso.",
      },
      { property: "og:title", content: "ROMA – Estudio Jurídico-Contable" },
      {
        property: "og:description",
        content: "Asesoría jurídica y contable en Paraguay.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
});

const WHATSAPP = "https://wa.me/595983826773";

const navLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

const services = [
  {
    icon: Calculator,
    title: "Servicios Contables",
    desc: "Organización financiera, cumplimiento tributario y control contable para empresas y emprendedores.",
  },
  {
    icon: Scale,
    title: "Servicios Jurídicos",
    desc: "Asesoramiento legal preventivo, estratégico y personalizado para proteger tus intereses.",
  },
  {
    icon: FileText,
    title: "Documentación Personal",
    desc: "Asistencia clara y profesional en trámites personales para residentes y extranjeros.",
  },
];

function Index() {
  const [open, setOpen] = useState(false);

  return (
    <div className="font-sans bg-[#0D1B2A] text-white">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-3">
            <img src="/assets/roma-logo.png" alt="ROMA" className="h-12 w-auto brightness-0 invert" />
          </a>

          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="relative text-sm tracking-wide text-white/80 hover:text-white transition-colors after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-[#C9A646] hover:after:w-full after:transition-all"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="text-sm px-5 py-2.5 rounded-full bg-[#C9A646] text-[#0D1B2A] font-medium hover:bg-[#d8b75e] transition-colors"
            >
              Consultar por WhatsApp
            </a>
          </nav>

          <button
            className="lg:hidden text-white"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden bg-[#0D1B2A]/95 backdrop-blur border-t border-white/10 px-6 py-6 space-y-4">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-white/80 hover:text-[#C9A646]"
              >
                {l.label}
              </a>
            ))}
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noreferrer"
              className="inline-block text-sm px-5 py-2.5 rounded-full bg-[#C9A646] text-[#0D1B2A] font-medium"
            >
              Consultar por WhatsApp
            </a>
          </div>
        )}
      </header>

      {/* HERO */}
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

        <div className="absolute inset-0 bg-[#0D1B2A]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D1B2A]/40 via-transparent to-[#0D1B2A]" />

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
              className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.05] tracking-tight text-white"
            >
              Asesoría{" "}
              <span className="bg-gradient-to-r from-[#C9A646] via-[#f1d98a] to-[#C9A646] bg-clip-text text-transparent bg-[length:200%_auto] animate-[shine_6s_linear_infinite]">
                jurídica
              </span>{" "}
              y{" "}
              <span className="bg-gradient-to-r from-[#C9A646] via-[#f1d98a] to-[#C9A646] bg-clip-text text-transparent bg-[length:200%_auto] animate-[shine_6s_linear_infinite]">
                contable
              </span>{" "}
              en{" "}
              <span className="bg-gradient-to-r from-[#C9A646] via-[#f1d98a] to-[#C9A646] bg-clip-text text-transparent bg-[length:200%_auto] animate-[shine_6s_linear_infinite]">
                Paraguay
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.8, y: 0 }}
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

          {/* SERVICE CARDS */}
          <div
            id="servicios"
            className="mt-20 md:mt-28 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.7 + i * 0.15 }}
                className="group relative rounded-2xl border border-[#C9A646]/30 bg-[#0D1B2A]/40 backdrop-blur-md p-7 hover:border-[#C9A646]/70 hover:bg-[#0D1B2A]/55 transition-all hover:-translate-y-1"
              >
                <s.icon className="text-[#C9A646] mb-5" size={32} strokeWidth={1.4} />
                <h3 className="font-serif text-2xl text-white mb-3">{s.title}</h3>
                <p className="text-sm text-white/75 leading-relaxed">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT placeholder anchor */}
      <section id="contacto" className="py-20 text-center border-t border-white/10">
        <p className="text-white/60 text-sm tracking-widest uppercase">Contacto</p>
        <h2 className="font-serif text-4xl md:text-5xl mt-4">Conversemos</h2>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noreferrer"
          className="inline-block mt-8 px-8 py-3.5 rounded-full bg-[#C9A646] text-[#0D1B2A] font-semibold hover:bg-[#d8b75e] transition-colors"
        >
          Consultar por WhatsApp
        </a>
      </section>

      {/* Floating WhatsApp */}
      <a
        href={WHATSAPP}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xl shadow-black/30 hover:scale-110 transition-transform"
      >
        <MessageCircle size={26} />
      </a>
    </div>
  );
}
