import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ChevronDown } from "lucide-react";
import { services } from "@/lib/services-data";

const WHATSAPP = "https://wa.me/595983826773";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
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
          ? "bg-[#0A0A0B]/90 backdrop-blur-md border-b border-white/5"
          : "bg-gradient-to-b from-[#0A0A0B]/60 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src="/assets/roma-logo.png"
            alt="ROMA Estudio Jurídico-Contable"
            className="h-12 w-auto brightness-0 invert"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-10">
          <Link
            to="/"
            className="text-sm tracking-wide text-white/80 hover:text-white transition-colors"
            activeProps={{ className: "text-[#C9A646]" }}
            activeOptions={{ exact: true }}
          >
            Inicio
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm tracking-wide text-white/80 hover:text-white transition-colors"
            >
              Servicios
              <ChevronDown
                size={14}
                className={`transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {servicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-80">
                <div className="rounded-2xl bg-[#0D1B2A] border border-white/10 shadow-2xl shadow-black/40 overflow-hidden">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      to={s.path}
                      className="flex items-start gap-3 px-5 py-3 hover:bg-white/5 transition-colors group"
                      onClick={() => setServicesOpen(false)}
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-[#C9A646]/10 text-[#C9A646] border border-[#C9A646]/20 shrink-0">
                        <s.icon size={16} strokeWidth={2.2} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-white text-sm font-medium leading-tight">
                          {s.title}
                        </p>
                        <p className="text-white/50 text-xs mt-0.5 line-clamp-1">
                          Ver detalle
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/equipo"
            className="text-sm tracking-wide text-white/80 hover:text-white transition-colors"
            activeProps={{ className: "text-[#C9A646]" }}
          >
            Equipo
          </Link>
          <Link
            to="/faq"
            className="text-sm tracking-wide text-white/80 hover:text-white transition-colors"
            activeProps={{ className: "text-[#C9A646]" }}
          >
            Preguntas Frecuentes
          </Link>
          <Link
            to="/contacto"
            className="text-sm tracking-wide text-white/80 hover:text-white transition-colors"
            activeProps={{ className: "text-[#C9A646]" }}
          >
            Contacto
          </Link>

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
        <div className="lg:hidden bg-[#0A0A0B]/95 backdrop-blur border-t border-white/10 px-6 py-6 space-y-3 max-h-[80vh] overflow-y-auto">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block text-white/85 hover:text-[#C9A646] py-1"
          >
            Inicio
          </Link>
          <div className="pt-2">
            <p className="text-[#C9A646] text-xs uppercase tracking-[0.2em] mb-2">
              Servicios
            </p>
            <div className="space-y-1 pl-1">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={s.path}
                  onClick={() => setOpen(false)}
                  className="block text-white/75 hover:text-[#C9A646] py-1.5 text-[15px]"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
          <Link
            to="/equipo"
            onClick={() => setOpen(false)}
            className="block text-white/85 hover:text-[#C9A646] py-1"
          >
            Equipo
          </Link>
          <Link
            to="/faq"
            onClick={() => setOpen(false)}
            className="block text-white/85 hover:text-[#C9A646] py-1"
          >
            Preguntas Frecuentes
          </Link>
          <Link
            to="/contacto"
            onClick={() => setOpen(false)}
            className="block text-white/85 hover:text-[#C9A646] py-1"
          >
            Contacto
          </Link>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-sm px-5 py-2.5 rounded-full bg-[#C9A646] text-[#0D1B2A] font-medium mt-2"
          >
            Consultar por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
