import romaLogo from "@/assets/roma-logo-transparent.png.asset.json";
import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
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
          ? "bg-card/90 backdrop-blur-md border-b border-border/70 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={romaLogo.url}
            alt="ROMA Estudio Jurídico-Contable"
            className="h-12 w-auto object-contain"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-2">
          <Link
            to="/"
            className="px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            activeProps={{ className: "bg-card/85 text-foreground shadow-xs" }}
            activeOptions={{ exact: true }}
          >
            Inicio
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Button variant="ghost"
              type="button"
              onClick={() => setServicesOpen(!servicesOpen)}
              aria-expanded={servicesOpen}
              className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Servicios
              <ChevronDown
                size={14}
                className={`transition-transform ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </Button>
            {servicesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-80">
                <div className="rounded-2xl bg-card border border-border shadow-xl shadow-foreground/10 overflow-hidden">
                  {services.map((s) => (
                    <Link
                      key={s.slug}
                      to={s.path}
                      className="flex items-start gap-3 px-5 py-3 hover:bg-background transition-colors group"
                      onClick={() => setServicesOpen(false)}
                    >
                      <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-primary/10 text-primary border border-primary/20 shrink-0">
                        <s.icon size={16} strokeWidth={2.2} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-foreground text-sm font-medium leading-tight">
                          {s.title}
                        </p>
                        <p className="text-muted-foreground text-xs mt-0.5 line-clamp-1">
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
            to="/faq"
            className="px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            activeProps={{ className: "bg-card/85 text-foreground shadow-xs" }}
          >
            Preguntas Frecuentes
          </Link>
          <Link
            to="/contacto"
            className="px-4 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            activeProps={{ className: "bg-card/85 text-foreground shadow-xs" }}
          >
            Contacto
          </Link>
        </nav>

        <div className="hidden lg:block">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center text-sm px-6 py-2.5 rounded-full bg-roma-dark text-primary-foreground font-medium hover:opacity-90 transition-opacity"
          >
            Consultar por WhatsApp
          </a>
        </div>

        <Button variant="ghost"
          className="lg:hidden text-foreground"
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </Button>
      </div>

      {open && (
        <div className="lg:hidden bg-card/95 backdrop-blur border-t border-border px-6 py-6 space-y-3 max-h-[80vh] overflow-y-auto">
          <Link
            to="/"
            onClick={() => setOpen(false)}
            className="block text-foreground hover:text-primary py-1 font-medium"
          >
            Inicio
          </Link>
          <div className="pt-2">
            <p className="text-primary text-xs uppercase tracking-[0.2em] mb-2 font-semibold">
              Servicios
            </p>
            <div className="space-y-1 pl-1">
              {services.map((s) => (
                <Link
                  key={s.slug}
                  to={s.path}
                  onClick={() => setOpen(false)}
                  className="block text-muted-foreground hover:text-primary py-1.5 text-[15px]"
                >
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
          <Link
            to="/faq"
            onClick={() => setOpen(false)}
            className="block text-foreground hover:text-primary py-1 font-medium"
          >
            Preguntas Frecuentes
          </Link>
          <Link
            to="/contacto"
            onClick={() => setOpen(false)}
            className="block text-foreground hover:text-primary py-1 font-medium"
          >
            Contacto
          </Link>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="inline-block text-sm px-5 py-2.5 rounded-full bg-roma-dark text-primary-foreground font-medium mt-2"
          >
            Consultar por WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
