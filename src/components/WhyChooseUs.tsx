import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

interface Reason {
  title: string;
  description: string;
  span: string;
  roman: string;
  chips?: string[];
}

const reasons: Reason[] = [
  {
    title: "Enfoque integral",
    description: "Integramos asesoría jurídica, contable, notarial y empresarial en un solo lugar.",
    span: "rm-s7",
    roman: "I",
    chips: ["Jurídico", "Contable", "Notarial", "Empresarial"],
  },
  {
    title: "Seguridad jurídica real",
    description: "Cada documento, trámite o inversión es analizado con criterio técnico y enfoque preventivo.",
    span: "rm-s5",
    roman: "II",
  },
  {
    title: "Estrategia, no improvisación",
    description: "Diseñamos planes estructurados para actuar con claridad desde el inicio.",
    span: "rm-s4",
    roman: "III",
  },
  {
    title: "Atención personalizada",
    description: "Cada cliente recibe una orientación adaptada a su realidad específica.",
    span: "rm-s4",
    roman: "IV",
  },
  {
    title: "Transparencia y claridad",
    description: "Explicamos cada etapa de forma clara para que tomes decisiones con seguridad.",
    span: "rm-s4",
    roman: "V",
  },
];

const spot = (e: MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

export default function WhyChooseUs() {
  const [activeRoman, setActiveRoman] = useState<string | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    const grid = gridRef.current;
    if (!grid) return;
    const cards = grid.querySelectorAll<HTMLElement>(".rm-card");
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const roman = entry.target.getAttribute("data-roman");
            if (roman) setActiveRoman(roman);
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px" },
    );
    cards.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="nosotros" className="rm-why">
      <div className="rm-w">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="rm-whyhd"
        >
          <div>
            <p className="rm-eyebrow">Nuestro compromiso</p>
            <h2 className="rm-h2">
              ¿Por qué elegir <em>ROMA?</em>
            </h2>
          </div>
          <p className="rm-lead">
            Porque entendemos que detrás de cada trámite, empresa o inversión existen decisiones importantes. Nuestro compromiso es brindar respaldo profesional, claridad y seguridad en cada paso.
          </p>
        </motion.div>

        <div className="rm-grid" ref={gridRef}>
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              className={r.span}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <article
                data-roman={r.roman}
                className={`rm-card ${i === 0 ? "rm-dark" : ""}${activeRoman === r.roman ? " is-active" : ""}`}
                onMouseMove={spot}
              >
                <div className="rm-roman">{r.roman}</div>
                <div className="rm-cbody">
                  <h3>{r.title}</h3>
                  <p>{r.description}</p>
                  {r.chips && (
                    <div className="rm-chips">
                      {r.chips.map((c) => (
                        <span key={c}>{c}</span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            </motion.div>
          ))}
        </div>

        <div className="rm-closing">
          <p>¿Tiene un caso en mente? Conversemos sin compromiso.</p>
          <div className="rm-btns">
            <Link to="/contacto" className="rm-btn rm-btn-p">
              Contactar ahora <ArrowRight size={16} />
            </Link>
            <Link to="/" hash="servicios" className="rm-btn rm-btn-d">
              Ver servicios
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
