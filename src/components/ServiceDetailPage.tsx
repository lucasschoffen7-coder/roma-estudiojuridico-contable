import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Scale } from "lucide-react";
import { services, type ServiceData } from "@/lib/services-data";

const WHATSAPP = "https://wa.me/595983826773";

export default function ServiceDetailPage({ service }: { service: ServiceData }) {
  const Icon = service.icon;
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <article className="bg-[#0A0A0B]">
      {/* HERO */}
      <section className="relative bg-[#0D1B2A] pt-36 md:pt-44 pb-28 md:pb-36 px-6 overflow-hidden">
        {/* Ambient gradient glow */}
        <div
          aria-hidden="true"
          className="absolute -top-40 left-1/2 -translate-x-1/2 w-[1100px] h-[600px] opacity-25 blur-[140px] pointer-events-none rounded-full"
          style={{ background: service.gradient }}
        />
        {/* Institutional motif */}
        <Scale
          aria-hidden="true"
          className="absolute -right-16 top-24 text-white/[0.03] pointer-events-none hidden md:block"
          size={520}
          strokeWidth={0.5}
        />
        {/* Grid */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.045] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
        {/* Bottom fade */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-b from-transparent to-[#0D1B2A] pointer-events-none"
        />

        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex items-center gap-3 text-[13px] text-white/50 tracking-wide"
          >
            <Link to="/" className="hover:text-[#C9A646] transition-colors">
              Inicio
            </Link>
            <span className="text-white/30">/</span>
            <Link
              to="/"
              hash="servicios"
              className="hover:text-[#C9A646] transition-colors"
            >
              Servicios
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white/85">{service.title}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-4xl"
          >
            <div className="flex items-center gap-4 mb-10">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#C9A646]/20 to-[#C9A646]/5 border border-[#C9A646]/40 text-[#C9A646] shadow-[0_0_30px_-8px_rgba(201,166,70,0.4)]">
                <Icon size={28} strokeWidth={1.8} />
              </div>
              <div className="flex items-center gap-3">
                <span className="h-px w-10 bg-[#C9A646]/50" />
                <p className="text-[#C9A646] tracking-[0.3em] text-[11px] uppercase font-medium">
                  Área de práctica
                </p>
              </div>
            </div>

            <h1 className="font-serif text-white text-5xl md:text-7xl tracking-tight leading-[1.02] mb-7">
              {service.title}
            </h1>
            <p className="font-serif italic text-[#C9A646] text-xl md:text-2xl tracking-wide mb-8 leading-snug">
              {service.longSubtitle}
            </p>
            <p className="text-white/70 text-base md:text-lg leading-[1.8] max-w-3xl">
              {service.intro}
            </p>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#C9A646] text-[#0D1B2A] font-semibold hover:bg-[#d8b75e] hover:shadow-[0_10px_30px_-10px_rgba(201,166,70,0.6)] transition-all"
              >
                <MessageCircle size={18} />
                Consultar por WhatsApp
              </a>
              <Link
                to="/"
                hash="servicios"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white hover:border-[#C9A646] hover:text-[#C9A646] transition-colors"
              >
                <ArrowLeft size={18} />
                Volver a servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTENT BLOCKS — light section */}
      <section className="relative bg-[#EDF1F3] text-[#0D1B2A] py-24 md:py-32 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 max-w-3xl"
          >
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-px w-10 bg-[#C9A646]" />
              <p className="text-[#C9A646] tracking-[0.3em] text-[11px] uppercase font-medium">
                Alcance del servicio
              </p>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight leading-[1.05]">
              Cómo trabajamos{" "}
              <span className="italic text-[#C9A646]">contigo</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {service.blocks.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="relative rounded-3xl p-9 md:p-11 bg-white border border-[#0D1B2A]/8 hover:border-[#C9A646]/60 shadow-[0_4px_20px_-8px_rgba(13,27,42,0.08)] hover:shadow-[0_20px_50px_-12px_rgba(13,27,42,0.18)] transition-all duration-500"
              >
                <div className="flex items-center gap-4 mb-6">
                  <span className="font-serif text-[#C9A646] text-2xl tracking-tight">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-[#C9A646]/40 to-transparent" />
                </div>
                <h3 className="font-serif text-2xl md:text-[1.75rem] tracking-tight mb-5 leading-snug">
                  {b.title}
                </h3>
                <p className="text-[15px] leading-[1.75] text-[#0D1B2A]/75 mb-7">
                  {b.description}
                </p>
                {b.items && b.items.length > 0 && (
                  <ul className="space-y-3.5">
                    {b.items.map((it) => (
                      <li
                        key={it}
                        className="flex items-start gap-3 text-[14.5px]"
                      >
                        <span className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#0D1B2A] text-[#C9A646] shrink-0">
                          <Check size={12} strokeWidth={3} />
                        </span>
                        <span className="text-[#0D1B2A]/85">{it}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </motion.div>
            ))}
          </div>

          {service.footerItems && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative mt-12 rounded-3xl p-10 md:p-12 bg-[#0D1B2A] text-white overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute -top-20 -right-20 w-[400px] h-[400px] rounded-full opacity-20 blur-[100px]"
                style={{ background: service.gradient }}
              />
              <div className="relative">
                <p className="text-[#C9A646] tracking-[0.3em] text-[11px] uppercase font-medium mb-5">
                  {service.footerItems.label}
                </p>
                <div className="flex flex-wrap gap-3">
                  {service.footerItems.values.map((v) => (
                    <span
                      key={v}
                      className="px-5 py-2.5 rounded-full text-sm border border-white/15 bg-white/[0.03] text-white/90 hover:border-[#C9A646]/50 transition-colors"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#0D1B2A] py-24 md:py-32 px-6 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-40 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201,166,70,0.22) 0%, transparent 60%)",
          }}
        />
        <Scale
          aria-hidden="true"
          className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 text-white/[0.02] pointer-events-none"
          size={500}
          strokeWidth={0.5}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <p className="text-[#C9A646] tracking-[0.3em] text-[11px] uppercase font-medium mb-5">
            Conversemos
          </p>
          <h2 className="font-serif text-white text-4xl md:text-5xl tracking-tight leading-[1.05] mb-6">
            ¿Querés avanzar con{" "}
            <span className="italic text-[#C9A646]">este servicio?</span>
          </h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed mb-10">
            Evaluamos tu caso y te brindamos una orientación clara, profesional
            y personalizada.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 bg-[#C9A646] text-[#0D1B2A] rounded-full px-9 py-4 font-semibold hover:bg-[#E0BD58] hover:shadow-[0_15px_40px_-12px_rgba(201,166,70,0.6)] transition-all"
          >
            <MessageCircle size={18} />
            Consultar por WhatsApp
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </section>

      {/* OTHER SERVICES */}
      <section className="relative bg-[#0A0A0B] py-24 md:py-28 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-12 flex-wrap gap-4">
            <div>
              <div className="inline-flex items-center gap-3 mb-4">
                <span className="h-px w-10 bg-[#C9A646]/50" />
                <p className="text-[#C9A646] tracking-[0.3em] text-[11px] uppercase font-medium">
                  Otros servicios
                </p>
              </div>
              <h2 className="font-serif text-white text-3xl md:text-4xl tracking-tight">
                Explorá nuestras áreas
              </h2>
            </div>
            <Link
              to="/"
              hash="servicios"
              className="text-sm text-[#C9A646] hover:underline inline-flex items-center gap-2"
            >
              Ver todos los servicios
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {others.map((o) => (
              <Link
                key={o.slug}
                to={o.path}
                className="group relative rounded-3xl p-8 bg-[#141416]/80 backdrop-blur-xl border border-white/[0.06] hover:border-[#C9A646]/40 hover:shadow-[0_20px_60px_-20px_rgba(201,166,70,0.18)] transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br from-[#C9A646]/15 to-[#C9A646]/5 border border-[#C9A646]/25 text-[#C9A646] mb-6 group-hover:border-[#C9A646]/60 transition-all">
                  <o.icon size={22} strokeWidth={1.8} />
                </div>
                <h3 className="text-white font-serif text-xl tracking-tight mb-3">
                  {o.title}
                </h3>
                <p className="text-white/55 text-[14px] leading-[1.7] line-clamp-3 mb-6">
                  {o.shortDescription}
                </p>
                <span className="inline-flex items-center gap-2 text-[#C9A646] text-sm font-medium">
                  Ver más
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </article>
  );
}
