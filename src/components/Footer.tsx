import romaLogo from "@/assets/roma-logo-transparent.png.asset.json";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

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

const rise = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
};

export default function Footer() {
  return (
    <footer className="rm-ft">
      <div className="rm-w">
        <div className="rm-fgrid">
          <motion.div {...rise} transition={{ duration: 0.8 }}>
            <div className="rm-brand">
              <div className="rm-mk" style={{ background: "transparent", padding: 0 }}>
                <img src={romaLogo.url} alt="ROMA Estudio Jurídico-Contable" className="invert" />
              </div>
              <div>
                <div className="rm-bname">ROMA</div>
                <span className="rm-bsub">Estudio Jurídico-Contable</span>
              </div>
            </div>
            <p className="rm-fdesc">
              Asesoría jurídica y contable con enfoque estratégico, brindando soluciones seguras, transparentes y personalizadas para proteger su patrimonio, su familia y el crecimiento de sus negocios.
            </p>
            <a href="https://wa.me/595983826773" target="_blank" rel="noopener noreferrer" className="rm-btn rm-btn-p">
              Consultar por WhatsApp <ArrowRight size={16} />
            </a>
            <div className="rm-soc">
              <a href="https://instagram.com/romaestudiojuridicocontable" target="_blank" rel="noopener noreferrer">
                Instagram ↗
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                Facebook ↗
              </a>
              <a href="https://wa.me/595983826773" target="_blank" rel="noopener noreferrer">
                WhatsApp ↗
              </a>
            </div>
          </motion.div>

          <motion.nav {...rise} transition={{ duration: 0.8, delay: 0.09 }}>
            <h4>Navegación</h4>
            <ul className="rm-lk">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.nav {...rise} transition={{ duration: 0.8, delay: 0.18 }}>
            <h4>Servicios</h4>
            <ul className="rm-lk">
              {serviceLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.div {...rise} transition={{ duration: 0.8, delay: 0.27 }}>
            <h4>Contacto</h4>
            <ul className="rm-fct">
              <li>
                <small>WhatsApp</small>
                <a href="https://wa.me/595983826773" target="_blank" rel="noopener noreferrer">
                  +595 983 826773
                </a>
              </li>
              <li>
                <small>Teléfonos</small>
                <a href="tel:+595983826773">+595 983 826773</a>
                <br />
                <a href="tel:+595983226146">+595 983 226146</a>
                <br />
                <a href="tel:+595983640031">+595 983 640031</a>
              </li>
              <li>
                <small>Email</small>
                <a href="mailto:roma_estudiojuridico@hotmail.com">roma_estudiojuridico@hotmail.com</a>
              </li>
              <li>
                <small>Ubicación</small>
                Av. Santa Rosa de Lima
              </li>
              <li>
                <small>Horario</small>
                Lun a Vie: 07:00 - 11:30 y 13:30 - 17:30
                <br />
                <span className="d">Sábado: 07:00 - 11:00 · Domingo: Cerrado</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="rm-bar2">
          <span>© {new Date().getFullYear()} ROMA – Estudio Jurídico-Contable. Todos los derechos reservados.</span>
          <span>Santa Rosa del Monday, Alto Paraná, Paraguay.</span>
          <button type="button" className="rm-up" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
            Volver arriba ↑
          </button>
        </div>
      </div>

      <div className="rm-wm" aria-hidden="true">
        {"ROMA".split("").map((c, i) => (
          <motion.span
            key={c}
            initial={{ y: "105%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {c}
          </motion.span>
        ))}
      </div>
    </footer>
  );
}
