import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Phone,
  Mail,
  Instagram,
  MapPin,
  Clock,
  MapPinned,
  Send,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";

const WHATSAPP_NUMBER = "595983826773";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Av.+Santa+Rosa+de+Lima+Paraguay";

const SERVICE_OPTIONS = [
  "Servicios Contables",
  "Servicios Jurídicos",
  "Servicios Notariales",
  "Documentación Personal",
  "Documentación Empresarial",
  "Asesoría para Inversiones Inmobiliarias",
];

const infoRows = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+595 983 826773",
    href: WHATSAPP_URL,
  },
  {
    icon: Phone,
    label: "Teléfonos",
    value: "+595 983 826773 · +595 983 226146 · +595 983 640031",
  },
  {
    icon: Mail,
    label: "Email",
    value: "roma_estudiojuridico@hotmail.com",
    href: "mailto:roma_estudiojuridico@hotmail.com",
  },
  {
    icon: Instagram,
    label: "Instagram",
    value: "@romaestudiojuridicocontable",
    href: "https://instagram.com/romaestudiojuridicocontable",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Av. Santa Rosa de Lima",
  },
  {
    icon: Clock,
    label: "Horario",
    value:
      "Lun a Vie: 07:00–11:30 y 13:30–17:30 · Sáb: 07:00–11:00 · Dom: Cerrado",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.7, ease: "easeOut" as const },
};

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = `Hola ROMA, soy ${form.name}.%0ATeléfono: ${form.phone}%0AServicio: ${form.service || "Consulta general"}%0A%0A${form.message}`;
    window.open(`${WHATSAPP_URL}?text=${text}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 6000);
  };

  return (
    <section
      id="contacto"
      className="relative bg-[#0A0A0B] overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,166,70,0.10) 0%, transparent 60%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
        {/* Header */}
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-[#C9A646] tracking-[0.28em] text-[11px] uppercase mb-5">
            Contacto
          </p>
          <h2 className="font-serif text-white text-4xl md:text-6xl tracking-tight leading-[1.05]">
            Estamos para orientarte
          </h2>
          <p className="mt-6 text-[#A1A7AD] text-base md:text-lg leading-relaxed">
            Contactanos para recibir asesoramiento jurídico, contable, notarial,
            documental o inmobiliario con atención profesional y personalizada.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Left column */}
          <motion.div
            {...fadeUp}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Premium info card */}
            <div className="relative rounded-[32px] bg-[#101012] border border-white/10 p-8 md:p-10 overflow-hidden">
              <div
                aria-hidden
                className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#C9A646]/60 to-transparent"
              />
              <div
                aria-hidden
                className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#C9A646]/10 blur-3xl"
              />

              <h3 className="relative font-serif text-white text-2xl md:text-3xl tracking-tight">
                ROMA – Estudio Jurídico-Contable
              </h3>
              <p className="relative mt-4 text-[#A1A7AD] text-[15px] leading-relaxed">
                Brindamos atención profesional para personas, empresas e
                inversores que buscan claridad, seguridad y respaldo en cada
                decisión.
              </p>

              <div className="relative mt-7 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#C9A646] text-[#0D1B2A] px-5 py-3 text-sm font-semibold hover:bg-[#d8b75e] transition-colors shadow-lg shadow-[#C9A646]/10"
                >
                  <MessageCircle size={16} strokeWidth={2.4} />
                  Consultar por WhatsApp
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/15 text-white px-5 py-3 text-sm font-medium hover:border-[#C9A646] hover:text-[#C9A646] transition-colors"
                >
                  <MapPinned size={16} strokeWidth={2.2} />
                  Ver ubicación
                </a>
              </div>

              {/* Info rows */}
              <div className="relative mt-8 pt-8 border-t border-white/10 divide-y divide-white/5">
                {infoRows.map((row) => {
                  const Inner = (
                    <div className="flex items-start gap-4 py-3.5 group">
                      <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-[#C9A646]/10 text-[#C9A646] border border-[#C9A646]/20">
                        <row.icon size={16} strokeWidth={2.2} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-white/40">
                          {row.label}
                        </p>
                        <p className="mt-1 text-[14.5px] text-white/85 leading-relaxed break-words">
                          {row.value}
                        </p>
                      </div>
                      {row.href && (
                        <ArrowUpRight
                          size={16}
                          className="ml-auto mt-3 text-white/30 group-hover:text-[#C9A646] transition-colors"
                        />
                      )}
                    </div>
                  );
                  return row.href ? (
                    <a
                      key={row.label}
                      href={row.href}
                      target="_blank"
                      rel="noreferrer"
                      className="block"
                    >
                      {Inner}
                    </a>
                  ) : (
                    <div key={row.label}>{Inner}</div>
                  );
                })}
              </div>
            </div>

            {/* Local image card */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="relative rounded-[32px] overflow-hidden border border-white/10 shadow-2xl shadow-black/40"
            >
              <img
                src="/assets/roma-fachada.jpg"
                alt="Fachada del local de ROMA – Estudio Jurídico-Contable"
                className="w-full h-64 md:h-72 object-cover"
                loading="lazy"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[11px] uppercase tracking-[0.28em] text-[#C9A646]">
                  Nuestra oficina
                </p>
                <p className="mt-1 font-serif text-white text-xl tracking-tight">
                  Av. Santa Rosa de Lima
                </p>
              </div>
              <div
                aria-hidden
                className="absolute inset-0 ring-1 ring-inset ring-[#C9A646]/15 rounded-[32px] pointer-events-none"
              />
            </motion.div>
          </motion.div>

          {/* Right column — Form */}
          <motion.div {...fadeUp} className="lg:col-span-7">
            <div className="relative rounded-[32px] bg-white/[0.04] border border-white/10 backdrop-blur-xl p-8 md:p-10 shadow-2xl shadow-black/30">
              <div
                aria-hidden
                className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-[#C9A646]/60 to-transparent"
              />

              <h3 className="font-serif text-white text-2xl md:text-3xl tracking-tight">
                Enviá tu consulta
              </h3>
              <p className="mt-2 text-[#A1A7AD] text-sm md:text-[15px]">
                Completá tus datos y te responderemos a la brevedad.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5"
              >
                <Field label="Nombre completo">
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, name: e.target.value }))
                    }
                    placeholder="Escribí tu nombre"
                    className={inputClass}
                  />
                </Field>

                <Field label="Teléfono o WhatsApp">
                  <input
                    type="tel"
                    required
                    maxLength={30}
                    value={form.phone}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, phone: e.target.value }))
                    }
                    placeholder="Escribí tu número"
                    className={inputClass}
                  />
                </Field>

                <Field label="Tipo de servicio" className="md:col-span-2">
                  <div className="relative">
                    <select
                      value={form.service}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, service: e.target.value }))
                      }
                      className={`${inputClass} appearance-none pr-10 cursor-pointer`}
                    >
                      <option value="" className="bg-[#0D1B2A]">
                        Seleccioná un servicio
                      </option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s} value={s} className="bg-[#0D1B2A]">
                          {s}
                        </option>
                      ))}
                    </select>
                    <ChevronIcon />
                  </div>
                </Field>

                <Field label="Mensaje" className="md:col-span-2">
                  <textarea
                    required
                    maxLength={1000}
                    rows={5}
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    placeholder="Contanos brevemente qué necesitás"
                    className={`${inputClass} resize-none`}
                  />
                </Field>

                <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#C9A646] text-[#0D1B2A] px-7 py-3.5 text-sm font-semibold hover:bg-[#d8b75e] transition-colors shadow-lg shadow-[#C9A646]/10"
                  >
                    Enviar consulta
                    <Send
                      size={15}
                      strokeWidth={2.4}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </button>

                  {sent && (
                    <p className="inline-flex items-center gap-2 text-sm text-[#C9A646]">
                      <CheckCircle2 size={16} />
                      Gracias por contactarnos. Te responderemos a la brevedad.
                    </p>
                  )}
                </div>

                <p className="md:col-span-2 text-xs text-white/40 leading-relaxed">
                  Al enviar, abrimos WhatsApp con tu mensaje para una respuesta
                  inmediata.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

const inputClass =
  "w-full rounded-2xl bg-white/[0.03] border border-white/10 px-4 py-3.5 text-[15px] text-white placeholder:text-white/35 outline-none transition-all focus:border-[#C9A646] focus:bg-white/[0.06] focus:ring-2 focus:ring-[#C9A646]/20";

function Field({
  label,
  children,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-[11px] uppercase tracking-[0.22em] text-white/50 mb-2">
        {label}
      </span>
      {children}
    </label>
  );
}

function ChevronIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 20 20"
      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 8 4 4 4-4" />
    </svg>
  );
}
