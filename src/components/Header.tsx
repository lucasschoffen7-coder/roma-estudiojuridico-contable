import { useEffect, useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, ChevronDown, MessageCircle, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services-data";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();
  useEffect(() => { setOpen(false); setServicesOpen(false); }, [location.pathname]);
  const linkClass = "text-sm text-muted-foreground hover:text-primary transition-colors";
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-3 sm:px-8 lg:flex lg:justify-between">
        <Link to="/" aria-label="ROMA — Inicio" className="flex min-w-0 items-center gap-3">
          <img src="/assets/roma-logo.png" alt="ROMA Estudio Jurídico-Contable" className="h-14 w-auto max-w-36 object-contain" />
        </Link>
        <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
          <Link to="/" className={linkClass} activeProps={{ className: "text-primary" }} activeOptions={{ exact: true }}>Inicio</Link>
          <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)} onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false); }}>
            <Button variant="ghost" className="h-auto p-0 text-muted-foreground hover:bg-transparent hover:text-primary" aria-expanded={servicesOpen} aria-controls="services-menu" onClick={() => setServicesOpen(!servicesOpen)} onKeyDown={(e) => { if (e.key === "Escape") setServicesOpen(false); }}>Servicios <ChevronDown className={servicesOpen ? "rotate-180" : ""} /></Button>
            {servicesOpen && <div id="services-menu" className="absolute left-1/2 top-full w-80 -translate-x-1/2 pt-5"><div className="overflow-hidden rounded-lg border border-border bg-card p-2 shadow-soft">{services.map((s) => <Link key={s.slug} to={s.path} onClick={() => setServicesOpen(false)} className="flex items-center gap-3 rounded-md px-3 py-3 text-sm hover:bg-accent"><s.icon className="h-5 w-5 shrink-0 text-primary" /><span>{s.title}</span><ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" /></Link>)}</div></div>}
          </div>
          <Link to="/faq" className={linkClass} activeProps={{ className: "text-primary" }}>Preguntas Frecuentes</Link>
          <Link to="/contacto" className={linkClass} activeProps={{ className: "text-primary" }}>Contacto</Link>
        </nav>
        <Button asChild className="hidden h-11 lg:inline-flex"><a href="https://wa.me/595983826773" target="_blank" rel="noreferrer"><MessageCircle />Consultar por WhatsApp</a></Button>
        <Button variant="ghost" size="icon" className="shrink-0 lg:hidden" aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</Button>
      </div>
      {open && <nav aria-label="Navegación móvil" className="max-h-[calc(100dvh-80px)] overflow-y-auto border-t border-border bg-background px-5 py-5 lg:hidden">
        <Link to="/" onClick={() => setOpen(false)} className="block py-3">Inicio</Link>
        <p className="mb-2 mt-3 text-xs font-semibold text-primary">Servicios</p>
        {services.map((s) => <Link key={s.slug} to={s.path} onClick={() => setOpen(false)} className="flex items-center gap-3 py-2.5 text-sm text-muted-foreground"><s.icon className="h-4 w-4 shrink-0 text-primary" />{s.title}</Link>)}
        <Link to="/faq" className="block py-3" onClick={() => setOpen(false)}>Preguntas Frecuentes</Link>
        <Link to="/contacto" className="block py-3" onClick={() => setOpen(false)}>Contacto</Link>
        <Button asChild className="mt-4 h-11"><a href="https://wa.me/595983826773" target="_blank" rel="noreferrer"><MessageCircle />Consultar por WhatsApp</a></Button>
      </nav>}
    </header>
  );
}
