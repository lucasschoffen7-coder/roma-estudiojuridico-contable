import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, MessageCircle, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services-data";

export default function Footer() {
  return <footer className="border-t border-border bg-secondary px-5 pb-7 pt-16 sm:px-8">
    <div className="mx-auto max-w-7xl">
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.7fr_1fr_1.2fr]">
        <div><Link to="/" aria-label="ROMA — Inicio"><img src="/assets/roma-logo.png" alt="ROMA Estudio Jurídico-Contable" className="mb-6 h-16 w-auto" /></Link><p className="max-w-xs text-sm leading-7 text-muted-foreground">Asesoría jurídica y contable con enfoque estratégico, brindando soluciones seguras, transparentes y personalizadas para proteger su patrimonio, su familia y el crecimiento de sus negocios.</p><div className="mt-6 flex gap-4">{[{Icon: Instagram, label: 'Instagram', url:'https://instagram.com'}, {Icon: Facebook, label:'Facebook', url:'https://facebook.com'}, {Icon:MessageCircle,label:'WhatsApp',url:'https://wa.me/595983826773'}].map(({Icon,label,url})=><a key={label} href={url} target="_blank" rel="noreferrer" aria-label={label} className="text-muted-foreground transition-colors hover:text-primary"><Icon size={18}/></a>)}</div></div>
        <div><h3 className="mb-5 text-sm font-semibold">Navegación</h3><ul className="space-y-3 text-xs text-muted-foreground"><li><Link to="/" className="hover:text-primary">Inicio</Link></li><li><Link to="/" hash="servicios" className="hover:text-primary">Servicios</Link></li><li><Link to="/faq" className="hover:text-primary">Preguntas Frecuentes</Link></li><li><Link to="/contacto" className="hover:text-primary">Contacto</Link></li></ul></div>
        <div><h3 className="mb-5 text-sm font-semibold">Servicios</h3><ul className="space-y-3 text-xs text-muted-foreground">{services.map(s=><li key={s.slug}><Link to={s.path} className="hover:text-primary">{s.title}</Link></li>)}</ul></div>
        <div><h3 className="mb-5 text-sm font-semibold">Contacto</h3><div className="space-y-3 text-xs leading-6 text-muted-foreground"><a href="https://wa.me/595983826773" className="flex items-center gap-2 text-primary">+595 983 826773 <ArrowUpRight size={14}/></a><p>+595 983 226146 · +595 983 640031</p><a className="block break-all hover:text-primary" href="mailto:roma_estudiojuridico@hotmail.com">roma_estudiojuridico@hotmail.com</a><p>Av. Santa Rosa de Lima<br/>Santa Rosa del Monday, Paraguay</p><p>Lun a Vie: 07:00 - 11:30 y 13:30 - 17:30<br/>Sábado: 07:00 - 11:00<br/>Domingo: Cerrado</p></div></div>
      </div>
      <div className="mt-12 flex flex-col justify-between gap-3 border-t border-border pt-6 text-[10px] text-muted-foreground sm:flex-row"><p>© {new Date().getFullYear()} ROMA – Estudio Jurídico-Contable. Todos los derechos reservados.</p><p>Santa Rosa del Monday, Alto Paraná, Paraguay.</p></div>
    </div>
  </footer>;
}
