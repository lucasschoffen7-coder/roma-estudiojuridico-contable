import { useState } from "react";
import { ArrowRight } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
  category?: string;
}

const CATEGORIES = ["Todas", "General", "Empresas y contabilidad", "Jurídico y notarial", "Personas e inmuebles"];
const norm = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  const [cat, setCat] = useState(0);
  const [term, setTerm] = useState("");
  const [open, setOpen] = useState<number | null>(0);

  const rows = items
    .map((it, i) => ({ it, i }))
    .filter(({ it }) => (cat === 0 || it.category === CATEGORIES[cat]) && (!term || norm(`${it.question} ${it.answer}`).includes(norm(term))));

  return (
    <section id="preguntas-frecuentes" className="rm-fq">
      <div className="rm-w">
        <aside className="rm-sticky">
          <p className="rm-eyebrow">Preguntas frecuentes</p>
          <h1 className="rm-h2">
            Resolvemos tus dudas <em>antes de comenzar</em>
          </h1>
          <p className="rm-lead">
            Conocé las consultas más frecuentes sobre nuestros servicios jurídicos, contables, notariales, documentales e inmobiliarios.
          </p>
          <div className="rm-cats">
            {CATEGORIES.map((c, i) => (
              <button key={c} type="button" className="rm-cat" aria-pressed={cat === i} onClick={() => setCat(i)}>
                {c}
              </button>
            ))}
          </div>
          <div className="rm-help">
            <b>¿Tenés una consulta específica?</b>
            <p>Contactanos y recibí orientación profesional según tu situación.</p>
            <a href="https://wa.me/595983826773" target="_blank" rel="noreferrer" className="rm-btn rm-btn-p">
              Consultar por WhatsApp <ArrowRight size={16} />
            </a>
          </div>
        </aside>

        <div>
          <div className="rm-sr">
            <input
              type="search"
              value={term}
              onChange={(e) => setTerm(e.target.value.trim())}
              placeholder="Buscar una pregunta…"
              aria-label="Buscar una pregunta"
            />
            <span>
              {rows.length} {rows.length === 1 ? "pregunta" : "preguntas"}
            </span>
          </div>

          {rows.length ? (
            rows.map(({ it, i }, k) => {
              const isOpen = open === i;
              return (
                <div
                  key={it.question}
                  className={`rm-q2 ${isOpen ? "open" : ""}`}
                  style={{ animationDelay: `${k * 0.05}s` }}
                >
                  <button type="button" className="rm-qb" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)}>
                    <span className="rm-qn">{String(i + 1).padStart(2, "0")}</span>
                    <span className="rm-qt">{it.question}</span>
                    <span className="rm-pm" />
                  </button>
                  <div className="rm-ans">
                    <div>
                      <p>{it.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <p className="rm-empty">
              No encontramos esa pregunta.{" "}
              <a href="https://wa.me/595983826773" target="_blank" rel="noreferrer">
                Escribinos por WhatsApp
              </a>{" "}
              y te respondemos.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
