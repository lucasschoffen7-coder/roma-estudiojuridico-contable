import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Instagram,
  Facebook,
} from "lucide-react";

const navLinks = [
  { label: "Inicio", to: "/" },
  { label: "Servicios", to: "/#servicios" },
  { label: "Preguntas Frecuentes", to: "/faq" },
  { label: "Contacto", to: "/contacto" },
];

const serviceLinks = [
  { label: "Servicios Contables", to: "/servicios-contables" },
  { label: "Servicios Jurídicos", to: "/servicios-juridicos" },
  { label: "Servicios Notariales", to: "/servicios-notariales" },
  { label: "Documentación Personal", to: "/documentacion-personal" },
  { label: "Documentación Empresarial", to: "/documentacion-empresarial" },
  { label: "Inversiones Inmobiliarias", to: "/inversiones-inmobiliarias" },
];

const socialIconClasses =
  "flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-card border border-border text-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:-translate-y-0.5";

const lightLinkClasses =
  "text-sm font-medium text-foreground hover:text-primary transition-colors duration-200";

const columnTitleClasses =
  "text-base font-semibold text-foreground mb-4 tracking-normal";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-background">
      {/* Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center select-none"
      >
        <span
          className="font-serif font-bold leading-none tracking-normaler"
          style={{
            color: "var(--watermark)",
            fontSize: "160px",
          }}
        >
          ROMA
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-6"
        >
          {/* LEFT CARD — IDENTIDAD */}
          <div className="relative overflow-hidden rounded-[28px] border border-border bg-secondary p-8 min-h-[340px] shadow-lg shadow-foreground/10">

            <div className="relative flex h-full flex-col">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-card p-2">
                  <img
                    src="/assets/roma-logo.png"
                    alt="ROMA Estudio Jurídico-Contable"
                    className="h-16 w-auto object-contain"
                  />
                </div>
                <div className="leading-tight">
                  <p className="font-serif text-2xl text-foreground tracking-normal">
                    ROMA
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-primary">
                    Estudio Jurídico-Contable
                  </p>
                </div>
              </div>


              <p className="mt-6 text-[14px] leading-relaxed text-muted-foreground">
                Asesoría jurídica y contable con enfoque estratégico, brindando
                soluciones seguras, transparentes y personalizadas para proteger
                su patrimonio, su familia y el crecimiento de sus negocios.
              </p>

              <div className="mt-7">
                <a
                  href="https://wa.me/595983826773"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-300 hover:bg-primary hover:shadow-lg shadow-foreground/10"
                >
                  <MessageCircle className="h-4 w-4" />
                  Consultar por WhatsApp
                </a>
              </div>

              <div className="mt-auto pt-8 flex items-center gap-3">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className={socialIconClasses}
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className={socialIconClasses}
                >
                  <Facebook className="h-4 w-4" />
                </a>
                <a
                  href="https://wa.me/595983826773"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className={socialIconClasses}
                >
                  <MessageCircle className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT CARD — NAVEGACIÓN + CONTACTO */}
          <div className="relative rounded-[28px] border border-black/5 bg-card p-8 md:p-10 shadow-lg shadow-foreground/10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {/* Navegación */}
              <div>
                <h3 className={columnTitleClasses}>Navegación</h3>
                <ul className="space-y-3">
                  {navLinks.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className={lightLinkClasses}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Servicios */}
              <div>
                <h3 className={columnTitleClasses}>Servicios</h3>
                <ul className="space-y-3">
                  {serviceLinks.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className={lightLinkClasses}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Contacto */}
              <div>
                <h3 className={columnTitleClasses}>Contacto</h3>
                <ul className="space-y-4 text-sm leading-relaxed text-muted-foreground">
                  <li className="flex items-start gap-3">
                    <MessageCircle className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-foreground/60">
                        WhatsApp
                      </p>
                      <a
                        href="https://wa.me/595983826773"
                        className="font-medium text-foreground hover:text-primary transition-colors"
                      >
                        +595 983 826773
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                    <div className="space-y-0.5">
                      <p className="text-xs uppercase tracking-wider text-foreground/60">
                        Teléfonos
                      </p>
                      <p>+595 983 826773</p>
                      <p>+595 983 226146</p>
                      <p>+595 983 640031</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                    <a
                      href="mailto:roma_estudiojuridico@hotmail.com"
                      className="break-all hover:text-primary transition-colors"
                    >
                      roma_estudiojuridico@hotmail.com
                    </a>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                    <span>Av. Santa Rosa de Lima</span>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="h-4 w-4 mt-0.5 text-primary shrink-0" />
                    <div className="space-y-0.5">
                      <p>Lun a Vie: 07:00 - 11:30 y 13:30 - 17:30</p>
                      <p>Sábado: 07:00 - 11:00</p>
                      <p>Domingo: Cerrado</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ROMA – Estudio Jurídico-Contable. Todos
            los derechos reservados.
          </p>
          <p className="text-sm text-muted-foreground">
            Santa Rosa del Monday, Alto Paraná, Paraguay.
          </p>
        </div>
      </div>
    </footer>
  );
}
