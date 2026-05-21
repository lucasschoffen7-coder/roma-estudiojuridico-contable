import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const WHATSAPP = "https://wa.me/595983826773";

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Contacto", href: "#contacto" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0A0A0B]/85 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3">
          <img
            src="/assets/roma-logo.png"
            alt="ROMA Estudio Jurídico-Contable"
            className="h-12 w-auto brightness-0 invert"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-10">
          {links.map((l) => (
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
          aria-label="Menú"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-[#0A0A0B]/95 backdrop-blur border-t border-white/10 px-6 py-6 space-y-4">
          {links.map((l) => (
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
  );
}
