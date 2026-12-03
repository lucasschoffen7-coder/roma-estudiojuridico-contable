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
  "flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-white/5 border border-white/10 text-white hover:bg-[#C9A646] hover:text-[#0D1B2A] transition-all duration-300 hover:-translate-y-0.5";

const lightLinkClasses =
  "text-sm font-medium text-[#0D1B2A] hover:text-[#C9A646] transition-colors duration-200";

const columnTitleClasses =
  "text-base font-semibold text-[#0D1B2A] mb-4 tracking-tight";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0A0A0B]">
      {/* Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-center select-none"
      >
        <span
          className="font-serif font-bold leading-none tracking-tighter"
          style={{
            color: "rgba(255,255,255,0.03)",
            fontSize: "clamp(160px, 28vw, 380px)",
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
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0D1B2A] p-8 min-h-[340px] shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(201,166,70,0.18) 0%, rgba(201,166,70,0) 70%)",
              }}
            />

            <div className="relative flex h-full flex-col">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-white p-2">
                  <img
                    src="/assets/roma-logo.png"
                    alt="ROMA Estudio Jurídico-Contable"
                    className="h-16 w-auto object-contain"
                  />
                </div>
                <div className="leading-tight">
                  <p className="font-serif text-2xl text-white tracking-tight">
                    ROMA
                  </p>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#C9A646]">
                    Estudio Jurídico-Contable
                  </p>
                </div>
              </div>


              <p className="mt-6 text-[14px] leading-relaxed text-[#A1A7AD]">
                Asesoría jurídica y contable con enfoque estratégico, brindando
                soluciones seguras, transparentes y personalizadas para proteger
                su patrimonio, su familia y el crecimiento de sus negocios.
              </p>

              <div className="mt-7">
                <a
                  href="https://wa.me/595983826773"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#C9A646] px-6 py-3 text-sm font-medium text-[#0D1B2A] transition-all duration-300 hover:bg-[#E0BD58] hover:shadow-[0_10px_30px_-10px_rgba(201,166,70,0.6)]"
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
          <div className="relative rounded-[28px] border border-black/5 bg-[#F5F6F8] p-8 md:p-10 shadow-[0_20px_60px_-30px_rgba(0,0,0,0.3)]">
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
                <ul className="space-y-4 text-sm leading-relaxed text-[#4B5563]">
                  <li className="flex items-start gap-3">
                    <MessageCircle className="h-4 w-4 mt-0.5 text-[#C9A646] shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-wider text-[#0D1B2A]/60">
                        WhatsApp
                      </p>
                      <a
                        href="https://wa.me/595983826773"
                        className="font-medium text-[#0D1B2A] hover:text-[#C9A646] transition-colors"
                      >
                        +595 983 826773
                      </a>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Phone className="h-4 w-4 mt-0.5 text-[#C9A646] shrink-0" />
                    <div className="space-y-0.5">
                      <p className="text-xs uppercase tracking-wider text-[#0D1B2A]/60">
                        Teléfonos
                      </p>
                      <p>+595 983 826773</p>
                      <p>+595 983 226146</p>
                      <p>+595 983 640031</p>
                    </div>
                  </li>

                  <li className="flex items-start gap-3">
                    <Mail className="h-4 w-4 mt-0.5 text-[#C9A646] shrink-0" />
                    <a
                      href="mailto:roma_estudiojuridico@hotmail.com"
                      className="break-all hover:text-[#C9A646] transition-colors"
                    >
                      roma_estudiojuridico@hotmail.com
                    </a>
                  </li>

                  <li className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 mt-0.5 text-[#C9A646] shrink-0" />
                    <span>Av. Santa Rosa de Lima</span>
                  </li>

                  <li className="flex items-start gap-3">
                    <Clock className="h-4 w-4 mt-0.5 text-[#C9A646] shrink-0" />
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
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} ROMA – Estudio Jurídico-Contable. Todos
            los derechos reservados.
          </p>
          <p className="text-sm text-white/50">
            Santa Rosa del Monday, Alto Paraná, Paraguay.
          </p>
        </div>
      </div>
    </footer>
  );
}
