import { Button } from "@/components/ui/button";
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
      className="relative bg-background overflow-hidden"
    >

      <div className="relative max-w-7xl mx-auto px-6 py-20 md:py-28">
        {/* Header */}
        <motion.div {...fadeUp} className="max-w-2xl">
          <p className="text-primary tracking-[0.28em] text-[11px] uppercase mb-5">
            Contacto
          </p>
          <h2 className="font-serif text-foreground text-4xl md:text-6xl tracking-normal leading-[1.05]">
            Estamos para orientarte
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg leading-relaxed">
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
            <div className="relative rounded-[32px] bg-card border border-border p-8 md:p-10 overflow-hidden">
              <div
                aria-hidden
                className="absolute -top-px left-8 right-8 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
              />

              <h3 className="relative font-serif text-foreground text-2xl md:text-3xl tracking-normal">
                ROMA – Estudio Jurídico-Contable
              </h3>
              <p className="relative mt-4 text-muted-foreground text-[15px] leading-relaxed">
                Brindamos atención profesional para personas, empresas e
                inversores que buscan claridad, seguridad y respaldo en cada
                decisión.
              </p>

              <div className="relative mt-7 flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-3 text-sm font-semibold hover:bg-primary transition-colors shadow-lg shadow-primary/10"
                >
                  <MessageCircle size={16} strokeWidth={2.4} />
                  Consultar por WhatsApp
                </a>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full border border-border text-foreground px-5 py-3 text-sm font-medium hover:border-primary hover:text-primary transition-colors"
                >
                  <MapPinned size={16} strokeWidth={2.2} />
                  Ver ubicación
                </a>
              </div>

              {/* Info rows */}
              <div className="relative mt-8 pt-8 border-t border-border divide-y divide-border">
                {infoRows.map((row) => {
                  const Inner = (
                    <div className="flex items-start gap-4 py-3.5 group">
                      <div className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-primary/10 text-primary border border-primary/20">
                        <row.icon size={16} strokeWidth={2.2} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                          {row.label}
                        </p>
                        <p className="mt-1 text-[14.5px] text-muted-foreground leading-relaxed break-words">
                          {row.value}
                        </p>
                      </div>
                      {row.href && (
                        <ArrowUpRight
                          size={16}
                          className="ml-auto mt-3 text-muted-foreground group-hover:text-primary transition-colors"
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
              className="relative rounded-[32px] overflow-hidden border border-border shadow-2xl shadow-foreground/10"
            >
              <img
                src="/assets/roma-fachada.jpg"
                alt="Fachada del local de ROMA – Estudio Jurídico-Contable"
                className="w-full h-64 md:h-72 object-cover"
                loading="lazy"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-roma-dark via-roma-dark/40 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="text-[11px] uppercase tracking-[0.28em] text-primary">
                  Nuestra oficina
                </p>
                <p className="mt-1 font-serif text-primary-foreground text-xl tracking-normal">
                  Av. Santa Rosa de Lima
                </p>
              </div>
              <div
                aria-hidden
                className="absolute inset-0 ring-1 ring-inset ring-primary/15 rounded-[32px] pointer-events-none"
              />
            </motion.div>
          </motion.div>

          {/* Right column — Form */}
          <motion.div {...fadeUp} className="lg:col-span-7">
            <div className="relative rounded-[32px] bg-card border border-border backdrop-blur-xl p-8 md:p-10 shadow-2xl shadow-foreground/10">
              <div
                aria-hidden
                className="absolute -top-px left-10 right-10 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
              />

              <h3 className="font-serif text-foreground text-2xl md:text-3xl tracking-normal">
                Enviá tu consulta
              </h3>
              <p className="mt-2 text-muted-foreground text-sm md:text-[15px]">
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
                      <option value="" className="bg-card">
                        Seleccioná un servicio
                      </option>
                      {SERVICE_OPTIONS.map((s) => (
                        <option key={s} value={s} className="bg-card">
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
                  <Button
                    type="submit"
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-7 py-3.5 text-sm font-semibold hover:bg-primary transition-colors shadow-lg shadow-primary/10"
                  >
                    Enviar consulta
                    <Send
                      size={15}
                      strokeWidth={2.4}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Button>

                  {sent && (
                    <p className="inline-flex items-center gap-2 text-sm text-primary">
                      <CheckCircle2 size={16} />
                      Gracias por contactarnos. Te responderemos a la brevedad.
                    </p>
                  )}
                </div>

                <p className="md:col-span-2 text-xs text-muted-foreground leading-relaxed">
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
  "w-full rounded-2xl bg-card border border-border px-4 py-3.5 text-[15px] text-foreground placeholder:text-muted-foreground outline-none transition-all focus:border-primary focus:bg-card focus:ring-2 focus:ring-primary/20";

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
      <span className="block text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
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
      className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="m6 8 4 4 4-4" />
    </svg>
  );
}
