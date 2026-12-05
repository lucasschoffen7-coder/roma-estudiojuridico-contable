import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services-data";

const TAGS: Record<string, string[]> = {
  "servicios-contables": ["Apertura de RUC", "Contabilidad mensual", "Declaraciones fiscales"],
  "servicios-juridicos": ["Contratos", "Poderes", "Asesoría legal"],
  "servicios-notariales": ["Escrituras", "Certificaciones", "Autenticaciones"],
  "documentacion-personal": ["Inmigrante", "Cédula Paraguaya", "Pasaporte"],
  "documentacion-empresarial": ["Organización legal", "Control de obligaciones", "Regularización"],
  "inversiones-inmobiliarias": ["Compra y venta", "Análisis documental", "Evaluación de riesgos"],
};

export default function ServicesOverview() {
  return (
    <section id="servicios" className="rm-svc">
      <div className="rm-w">
        <div className="rm-sticky">
          <p className="rm-eyebrow">Áreas de práctica</p>
          <h2 className="rm-h2">
            Servicios <em>profesionales</em>
          </h2>
          <p className="rm-lead">
            Soluciones integrales jurídicas, contables y notariales para personas, empresas, trámites e inversiones en Paraguay.
          </p>
          <Link to="/contacto" className="rm-cta">
            Contactar ahora <ArrowRight size={18} />
          </Link>
        </div>

        <ul className="rm-list">
          {services.map((s, i) => (
            <motion.li
              key={s.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.8, delay: i * 0.07, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <Link to={s.path} className="rm-item">
                <div className="rm-row">
                  <span className="rm-num">{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="rm-tit">{s.title}</h3>
                    <div className="rm-det">
                      <div>
                        <p>{s.shortDescription}</p>
                        <div className="rm-tags">
                          {(TAGS[s.slug] ?? []).map((t) => (
                            <span key={t}>{t}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="rm-arr">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
