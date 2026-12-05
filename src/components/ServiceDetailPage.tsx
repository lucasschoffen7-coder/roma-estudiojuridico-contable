import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { services, type DetailBlock, type ServiceData } from "@/lib/services-data";

const WHATSAPP = "https://wa.me/595983826773";
const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

/* Diseño de bloques por servicio:
   A = libro contable · B = línea de tiempo · C = carpeta con pestañas · D = panel de cumplimiento */
const LAYOUT: Record<string, "A" | "B" | "C" | "D"> = {
  "servicios-contables": "A",
  "servicios-juridicos": "B",
  "servicios-notariales": "C",
  "documentacion-personal": "B",
  "documentacion-empresarial": "D",
  "inversiones-inmobiliarias": "C",
};

const fade = (i = 0) => ({
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.8, delay: i * 0.08, ease: [0.2, 0.7, 0.2, 1] as [number, number, number, number] },
});

/* ---------- A · Libro contable ---------- */
function LayoutA({ blocks }: { blocks: DetailBlock[] }) {
  return (
    <div className="rm-la">
      {blocks.map((b, i) => (
        <motion.div key={b.title} className="rm-lrow" {...fade(i)}>
          <div>
            <span className="rm-bn">{ROMAN[i]}.</span>
            <h3 className="rm-bt">{b.title}</h3>
            <p className="rm-bp">{b.description}</p>
          </div>
          {b.items && (
            <ul className="rm-led">
              {b.items.map((it) => (
                <li key={it}>
                  {it}
                  <i />
                  <Check className="rm-ck" strokeWidth={2.4} />
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      ))}
    </div>
  );
}

/* ---------- B · Línea de tiempo ---------- */
function Step({ b, i }: { b: DetailBlock; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });
  return (
    <motion.div ref={ref} className={`rm-st ${inView ? "in" : ""}`} {...fade(0)}>
      <div className="rm-dot">{ROMAN[i]}</div>
      <div className="rm-cd">
        <h3 className="rm-bt">{b.title}</h3>
        <p className="rm-bp">{b.description}</p>
        {b.items && (
          <ul className="rm-chl">
            {b.items.map((it) => (
              <li key={it}>
                <Check className="rm-ck" strokeWidth={2.4} />
                {it}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

function LayoutB({ blocks }: { blocks: DetailBlock[] }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const f = () => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(r.height - 16, window.innerHeight * 0.6 - r.top));
      el.style.setProperty("--p", `${p}px`);
    };
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className="rm-tl" ref={ref}>
      {blocks.map((b, i) => (
        <Step key={b.title} b={b} i={i} />
      ))}
    </div>
  );
}

/* ---------- C · Carpeta con pestañas ---------- */
function LayoutC({ blocks }: { blocks: DetailBlock[] }) {
  const [tab, setTab] = useState(0);
  const b = blocks[tab];
  return (
    <motion.div {...fade(0)}>
      <div className="rm-dt" role="tablist" style={{ gridTemplateColumns: `repeat(${blocks.length}, 1fr)` }}>
        {blocks.map((x, i) => (
          <button
            key={x.title}
            type="button"
            role="tab"
            aria-selected={tab === i}
            className="rm-dtb"
            onClick={() => setTab(i)}
          >
            <span>{ROMAN[i]}</span>
            {x.title}
          </button>
        ))}
      </div>
      <div className={`rm-dp ${b.items ? "" : "one"}`} key={tab}>
        <div>
          <h3 className="rm-bt">{b.title}</h3>
          <p className="rm-bp">{b.description}</p>
        </div>
        {b.items && (
          <ul>
            {b.items.map((it) => (
              <li key={it}>
                <Check className="rm-ck" strokeWidth={2.4} />
                {it}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

/* ---------- D · Panel de cumplimiento ---------- */
function PanelCard({ b, i }: { b: DetailBlock; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(0);
  const n = b.items?.length ?? 0;

  useEffect(() => {
    const el = ref.current;
    if (!el || !n) return;
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          io.disconnect();
          for (let k = 1; k <= n; k++) {
            timers.push(window.setTimeout(() => setDone(k), 500 + (k - 1) * 420));
          }
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [n]);

  return (
    <motion.div {...fade(i)}>
      <div className="rm-dc" ref={ref}>
        <div className="rm-top">
          <div className="rm-ring">
            <svg viewBox="0 0 72 72">
              <circle cx="36" cy="36" r="30" />
              <circle
                className="pr"
                cx="36"
                cy="36"
                r="30"
                style={{ strokeDashoffset: 188.5 * (1 - (n ? done / n : 0)) }}
              />
            </svg>
            <span className="rm-cnt">
              {done}/{n}
            </span>
          </div>
          <span className="rm-bn" style={{ margin: 0 }}>
            {ROMAN[i]}.
          </span>
        </div>
        <h3 className="rm-bt" style={{ fontSize: "clamp(26px,2.6vw,34px)" }}>
          {b.title}
        </h3>
        <p className="rm-bp">{b.description}</p>
        {b.items && (
          <ul className="rm-tk">
            {b.items.map((it, k) => (
              <li key={it} className={k < done ? "on" : ""}>
                <span className="rm-bx">
                  <svg viewBox="0 0 16 16">
                    <path d="M3 8.5l3 3 7-7" />
                  </svg>
                </span>
                {it}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}

function LayoutD({ blocks }: { blocks: DetailBlock[] }) {
  return (
    <div>
      <p className="rm-pl">Panel de cumplimiento</p>
      <div className="rm-dg" style={{ gridTemplateColumns: `repeat(${Math.min(blocks.length, 3)}, 1fr)` }}>
        {blocks.map((b, i) => (
          <PanelCard key={b.title} b={b} i={i} />
        ))}
      </div>
    </div>
  );
}

/* ---------- Página ---------- */
export default function ServiceDetailPage({ service }: { service: ServiceData }) {
  const Icon = service.icon;
  const idx = services.findIndex((s) => s.slug === service.slug);
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);
  const layout = LAYOUT[service.slug] ?? "A";
  const glyph = useRef<SVGSVGElement>(null);

  const words = service.title.split(" ");
  const last = words.pop();

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * -24 + 12;
    const y = ((e.clientY - r.top) / r.height) * -24 + 12;
    if (glyph.current) glyph.current.style.transform = `translate(${x}px,${y}px)`;
  };

  return (
    <article>
      <section className="rm-dh" onMouseMove={onMove}>
        <Icon ref={glyph} className="rm-glyph" strokeWidth={0.6} aria-hidden="true" />
        <div className="rm-w" style={{ position: "relative" }}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rm-crumb"
          >
            <Link to="/">Inicio</Link>
            <span>/</span>
            <Link to="/" hash="servicios">
              Servicios
            </Link>
            <span>/</span>
            <b>{service.title}</b>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}>
            <p className="rm-eyebrow">
              Servicio {String(idx + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
            </p>
            <h1 className="rm-h1">
              {words.join(" ")} <em>{last}</em>
            </h1>
            <p className="rm-sub">{service.longSubtitle}</p>
            <p className="rm-intro">{service.intro}</p>
            <div className="rm-cta2">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="rm-btn rm-btn-p">
                Consultar por WhatsApp <ArrowRight size={16} />
              </a>
              <Link to="/" hash="servicios" className="rm-btn rm-btn-s">
                <ArrowLeft size={16} /> Volver a servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="rm-blocks">
        <div className="rm-w">
          {layout === "A" && <LayoutA blocks={service.blocks} />}
          {layout === "B" && <LayoutB blocks={service.blocks} />}
          {layout === "C" && <LayoutC blocks={service.blocks} />}
          {layout === "D" && <LayoutD blocks={service.blocks} />}

          {service.footerItems && (
            <motion.div {...fade(0)} className="rm-foot">
              <p>{service.footerItems.label}</p>
              <div>
                {service.footerItems.values.map((v) => (
                  <span key={v}>{v}</span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <section className="rm-endwrap">
        <div className="rm-w">
          <motion.div {...fade(0)} className="rm-end">
            <div>
              <h2>¿Querés avanzar con este servicio?</h2>
              <p>Conversemos para evaluar tu caso y brindarte una orientación clara y profesional.</p>
            </div>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="rm-btn rm-btn-p">
              Consultar por WhatsApp <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      <section className="rm-os">
        <div className="rm-w">
          <div className="rm-oshd">
            <div>
              <p className="rm-eyebrow">Otros servicios</p>
              <h2 className="rm-h2" style={{ fontSize: "clamp(34px,4vw,52px)", margin: "16px 0 0" }}>
                Explorá nuestras <em>áreas</em>
              </h2>
            </div>
            <Link to="/" hash="servicios" className="rm-cta" style={{ marginTop: 0 }}>
              Ver todos los servicios <ArrowRight size={16} />
            </Link>
          </div>
          <div className="rm-osg">
            {others.map((o) => (
              <Link key={o.slug} to={o.path} className="rm-osc">
                <h3>{o.title}</h3>
                <p>{o.shortDescription}</p>
                <span>
                  Ver más <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
