import { useState, type MouseEvent } from "react";
import { Star } from "lucide-react";

interface Testimonial {
  name: string;
  role: string;
  text: string;
  initials: string;
}

const testimonials: Testimonial[] = [
  {
    name: "Carlos Giménez",
    role: "Director, Importadora del Este S.A.",
    text: "El acompañamiento de ROMA en la constitución y puesta en marcha de nuestra empresa fue clave. Profesionalismo, claridad y respuestas en tiempo. Hoy son nuestros asesores permanentes.",
    initials: "CG",
  },
  {
    name: "María Fernanda Acosta",
    role: "Emprendedora",
    text: "Me ayudaron con todos los trámites de habilitación y la planificación tributaria de mi negocio. Por primera vez sentí que entendía mis obligaciones fiscales con tranquilidad.",
    initials: "MA",
  },
  {
    name: "Jorge Benítez",
    role: "Inversor Inmobiliario",
    text: "La asesoría jurídica y notarial en la compra de inmuebles me dio total seguridad. Cada paso fue verificado y documentado correctamente. Recomiendo el estudio sin dudar.",
    initials: "JB",
  },
];

export default function TestimonialsSection() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const state = paused ? "paused" : "running";

  const onEnter = () => {
    if (window.matchMedia("(hover: hover)").matches) setPaused(true);
  };
  const onLeave = () => {
    if (window.matchMedia("(hover: hover)").matches) setPaused(false);
  };

  const spot = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <section id="testimonios" className="rm-tm">
      <div className="rm-w">
        <div>
          <p className="rm-eyebrow">Testimonios</p>
          <h2 className="rm-h2">
            La confianza de quienes <em>nos eligen</em>
          </h2>
          <p className="rm-lead">
            Empresas, emprendedores y particulares respaldan nuestro trabajo con su experiencia y resultados concretos.
          </p>

          <div
            className="rm-tabs"
            role="tablist"
            aria-label="Testimonios"
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
          >
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                role="tab"
                aria-selected={active === i}
                className="rm-tab"
                onClick={() => setActive(i)}
              >
                <span className="rm-mono">{t.initials}</span>
                <span>
                  <span className="rm-nm">{t.name}</span>
                  <span className="rm-rl">{t.role}</span>
                </span>
                <span
                  className="rm-bar"
                  style={{ animationPlayState: state }}
                  onAnimationEnd={() => active === i && setActive((i + 1) % testimonials.length)}
                />
              </button>
            ))}
          </div>
        </div>

        <div
          className="rm-stage"
          onMouseMove={spot}
          onMouseEnter={onEnter}
          onMouseLeave={onLeave}
        >
          <div className="rm-qm" aria-hidden="true">
            “
          </div>
          {testimonials.map((t, i) => (
            <figure key={t.name} className={`rm-q ${active === i ? "on" : ""}`} aria-hidden={active !== i}>
              <blockquote>{t.text}</blockquote>
              <figcaption className="rm-pie">
                <span>
                  <b>{t.name}</b>
                  {t.role}
                </span>
                <span className="rm-stars" aria-label="5 estrellas">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={16} className="fill-current" />
                  ))}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
