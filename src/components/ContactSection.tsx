import { useEffect, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";

const WHATSAPP_NUMBER = "595983826773";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const MAPS_URL = "https://www.google.com/maps/dir/?api=1&destination=-25.8172441,-54.9039144";

const SERVICE_OPTIONS = [
  "Servicios Contables",
  "Servicios Jurídicos",
  "Servicios Notariales",
  "Documentación Personal",
  "Documentación Empresarial",
  "Asesoría para Inversiones Inmobiliarias",
];

/* Horario (minutos desde las 00:00), hora de Paraguay */
const H: Record<number, [number, number][]> = {
  0: [],
  1: [[420, 690], [810, 1050]],
  2: [[420, 690], [810, 1050]],
  3: [[420, 690], [810, 1050]],
  4: [[420, 690], [810, 1050]],
  5: [[420, 690], [810, 1050]],
  6: [[420, 660]],
};
const DN = ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"];
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

function nowPy() {
  const o: Record<string, string> = {};
  new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Asuncion",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
    .formatToParts(new Date())
    .forEach((p) => (o[p.type] = p.value));
  return {
    d: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(o.weekday),
    m: (Number(o.hour) % 24) * 60 + Number(o.minute),
  };
}

function getStatus() {
  const { d, m } = nowPy();
  const cur = H[d].find((x) => m >= x[0] && m < x[1]);
  if (cur) return { on: true, d, text: `Abierto ahora · hasta las ${hhmm(cur[1])}` };
  const nx = H[d].find((x) => x[0] > m);
  if (nx) return { on: false, d, text: `Cerrado · abrimos hoy a las ${hhmm(nx[0])}` };
  for (let k = 1; k <= 7; k++) {
    const dd = (d + k) % 7;
    if (H[dd].length)
      return { on: false, d, text: `Cerrado · abrimos ${k === 1 ? "mañana" : `el ${DN[dd]}`} a las ${hhmm(H[dd][0][0])}` };
  }
  return { on: false, d, text: "Cerrado" };
}

export default function ContactSection() {
  const [form, setForm] = useState({ name: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState<{ on: boolean; d: number; text: string } | null>(null);

  useEffect(() => {
    setStatus(getStatus());
    const t = setInterval(() => setStatus(getStatus()), 60000);
    return () => clearInterval(t);
  }, []);

  const todayRow = status ? (status.d === 0 ? 2 : status.d === 6 ? 1 : 0) : -1;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hola ROMA, soy ${form.name}.\nTeléfono: ${form.phone}\nServicio: ${form.service || "Consulta general"}\n\n${form.message}`;
    window.open(`${WHATSAPP_URL}?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  const rise = {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.9, ease: [0.2, 0.7, 0.2, 1] as [number, number, number, number] },
  };

  return (
    <section id="contacto" className="rm-ct">
      <div className="rm-w">
        <motion.div {...rise} className="rm-cthd">
          <div>
            <p className="rm-eyebrow">Contacto</p>
            <h2 className="rm-h2">
              Estamos para <em>orientarte</em>
            </h2>
            <p className="rm-lead" style={{ fontSize: 17, maxWidth: "52ch" }}>
              Contactanos para recibir asesoramiento jurídico, contable, notarial, documental o inmobiliario con atención profesional y personalizada.
            </p>
          </div>
          <div className={`rm-st2 ${status?.on ? "on" : ""}`}>
            <i />
            <span>{status ? status.text : "Verificando horario…"}</span>
          </div>
        </motion.div>

        <div className="rm-cgrid">
          <motion.div {...rise} className="rm-map">
            <iframe
              title="Ubicación de ROMA en Santa Rosa del Monday"
              src="https://www.google.com/maps?q=-25.8172441,-54.9039144&z=17&output=embed"
              loading="lazy"
              className="rm-map-frame"
            />
            <div className="rm-map-copy">
              <p className="rm-eyebrow">NUESTRA UBICACIÓN</p>
              <h3>Te esperamos en Av. Santa Rosa de Lima</h3>
              <p className="rm-map-address">Santa Rosa del Monday, Alto Paraná</p>
              <Button asChild className="rm-btn rm-btn-d rm-map-directions">
                <a href={MAPS_URL} target="_blank" rel="noreferrer">Cómo llegar →</a>
              </Button>
            </div>
          </motion.div>

          <motion.div {...rise} className="rm-photo">
              <img src="/assets/roma-fachada.jpg" alt="Fachada del local de ROMA – Estudio Jurídico-Contable" loading="lazy" />
              <div>
                <small>Nuestra oficina</small>
                <b>Av. Santa Rosa de Lima</b>
              </div>
          </motion.div>

          <motion.div {...rise} className="rm-dir">
              <a className="rm-r" href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                <small>WhatsApp</small>
                <b>+595 983 826773</b>
                <em>Escribir ↗</em>
              </a>
              <div className="rm-r">
                <small>Teléfonos</small>
                <b>
                  <a href="tel:+595983826773">+595 983 826773</a> · <a href="tel:+595983226146">+595 983 226146</a> ·{" "}
                  <a href="tel:+595983640031">+595 983 640031</a>
                </b>
                <span />
              </div>
              <a className="rm-r" href="mailto:roma_estudiojuridico@hotmail.com">
                <small>Email</small>
                <b>roma_estudiojuridico@hotmail.com</b>
                <em>Enviar ↗</em>
              </a>
              <a className="rm-r" href="https://instagram.com/romaestudiojuridicocontable" target="_blank" rel="noreferrer">
                <small>Instagram</small>
                <b>@romaestudiojuridicocontable</b>
                <em>Abrir ↗</em>
              </a>
              <div className="rm-r rm-hr">
                <small>Horario</small>
                <span />
                <span />
                <ul>
                  {[
                    ["Lun a Vie", "07:00–11:30 · 13:30–17:30"],
                    ["Sábado", "07:00–11:00"],
                    ["Domingo", "Cerrado"],
                  ].map(([a, b], i) => (
                    <li key={a} className={todayRow === i ? "today" : ""}>
                      <span>{a}</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
          </motion.div>

          <motion.form {...rise} onSubmit={handleSubmit} className="rm-form">
            <h3>Enviá tu consulta</h3>
            <p className="rm-sb">Completá tus datos y te responderemos a la brevedad.</p>

            <div className="rm-two">
              <label className="rm-f">
                <span>Nombre completo</span>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Escribí tu nombre"
                  autoComplete="name"
                />
              </label>
              <label className="rm-f">
                <span>Teléfono o WhatsApp</span>
                <input
                  type="tel"
                  required
                  maxLength={30}
                  value={form.phone}
                  onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                  placeholder="Escribí tu número"
                  autoComplete="tel"
                />
              </label>
            </div>

            <span className="rm-lb">Tipo de servicio</span>
            <div className="rm-opts">
              {SERVICE_OPTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="rm-opt"
                  aria-pressed={form.service === s}
                  onClick={() => setForm((f) => ({ ...f, service: f.service === s ? "" : s }))}
                >
                  {s}
                </button>
              ))}
            </div>

            <label className="rm-f">
              <span>Mensaje</span>
              <textarea
                required
                maxLength={1000}
                rows={4}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Contanos brevemente qué necesitás"
              />
            </label>

            <button type="submit" className="rm-send">
              Enviar consulta <Send size={16} strokeWidth={2} />
            </button>
            {sent && <p className="rm-okmsg">Gracias por contactarnos. Te responderemos a la brevedad.</p>}
            <p className="rm-note">Al enviar, abrimos WhatsApp con tu mensaje para una respuesta inmediata.</p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
