import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check, MessageCircle } from "lucide-react";
import { services, type ServiceData } from "@/lib/services-data";

const WHATSAPP = "https://wa.me/595983826773";

export default function ServiceDetailPage({ service }: { service: ServiceData }) {
  const Icon = service.icon;
  const others = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <article>
      {/* HERO */}
      <section className="relative bg-[#0D1B2A] pt-36 md:pt-44 pb-24 md:pb-32 px-6 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background: service.gradient,
            filter: "blur(120px)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute right-[-60px] top-1/2 -translate-y-1/2 text-[#C9A646]/[0.06] pointer-events-none hidden md:block"
          aria-hidden="true"
        >
          <Icon size={420} strokeWidth={1} />
        </div>


        <div className="relative max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8 flex items-center gap-3 text-sm text-white/60"
          >
            <Link to="/" className="hover:text-[#C9A646] transition-colors">
              Inicio
            </Link>
            <span>/</span>
            <Link
              to="/"
              hash="servicios"
              className="hover:text-[#C9A646] transition-colors"
            >
              Servicios
            </Link>
            <span>/</span>
            <span className="text-white/85">{service.title}</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#C9A646]/15 border border-[#C9A646]/30 text-[#C9A646] mb-8">
              <Icon size={30} strokeWidth={2} />
            </div>
            <h1 className="font-serif text-white text-5xl md:text-7xl tracking-tight leading-[1.05] mb-6">
              {service.title}
            </h1>
            <p className="text-[#C9A646] text-base md:text-lg tracking-wide mb-6">
              {service.longSubtitle}
            </p>
            <p className="text-white/75 text-base md:text-lg leading-relaxed max-w-3xl">
              {service.intro}
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#C9A646] text-[#0D1B2A] font-semibold hover:bg-[#d8b75e] transition-colors"
              >
                <MessageCircle size={18} />
                Consultar por WhatsApp
              </a>
              <Link
                to="/"
                hash="servicios"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-white/30 text-white hover:border-[#C9A646] hover:text-[#C9A646] transition-colors"
              >
                <ArrowLeft size={18} />
                Volver a servicios
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTENT BLOCKS */}
      <section className="bg-[#EDF1F3] text-[#0D1B2A] py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {service.blocks.map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-3xl p-8 md:p-10 bg-white border border-[#0D1B2A]/10 hover:border-[#C9A646] shadow-sm hover:shadow-xl transition-all"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-[#C9A646] font-serif text-sm tracking-[0.2em]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px w-10 bg-[#C9A646]/40" />
                </div>
                <h3 className="font-serif text-2xl md:text-[1.7rem] tracking-tight mb-4 leading-snug">
                  {b.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#0D1B2A]/75 mb-6">
                  {b.description}
                </p>
                {b.items && b.items.length > 0 && (
                  <ul className="space-y-3">
                    {b.items.map((it) => (
                      <li key={it} className="flex items-start gap-3 text-[14px]">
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
              className="mt-12 rounded-3xl p-8 md:p-10 bg-[#0D1B2A] text-white"
            >
              <p className="text-[#C9A646] tracking-[0.2em] text-xs uppercase mb-4">
                {service.footerItems.label}
              </p>
              <div className="flex flex-wrap gap-3">
                {service.footerItems.values.map((v) => (
                  <span
                    key={v}
                    className="px-4 py-2 rounded-full text-sm border border-white/20 text-white/90"
                  >
                    {v}
                  </span>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="relative bg-[#0D1B2A] py-20 md:py-28 px-6 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(201,166,70,0.25) 0%, transparent 60%)",
          }}
          aria-hidden="true"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative max-w-3xl mx-auto text-center"
        >
          <h2 className="font-serif text-white text-3xl md:text-5xl tracking-tight mb-5">
            ¿Querés avanzar con este servicio?
          </h2>
          <p className="text-white/75 text-base md:text-lg leading-relaxed mb-8">
            Conversemos para evaluar tu caso y brindarte una orientación clara
            y profesional.
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 bg-[#C9A646] text-[#0D1B2A] rounded-full px-8 py-4 font-semibold hover:bg-[#E0BD58] transition-colors"
          >
            Consultar por WhatsApp
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1"
            />
          </a>
        </motion.div>
      </section>

      {/* OTHER SERVICES */}
      <section className="bg-[#0A0A0B] py-20 md:py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
            <div>
              <p className="text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-3">
                Otros servicios
              </p>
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
                className="group rounded-3xl p-7 bg-[#1A1A1C] border border-white/5 hover:border-[#C9A646]/40 transition-all"
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-[#C9A646]/10 text-[#C9A646] border border-[#C9A646]/20 mb-5 group-hover:bg-[#C9A646] group-hover:text-[#0D1B2A] transition-colors">
                  <o.icon size={20} strokeWidth={2.2} />
                </div>
                <h3 className="text-white font-medium text-lg tracking-tight mb-2">
                  {o.title}
                </h3>
                <p className="text-white/55 text-[14px] leading-relaxed line-clamp-3">
                  {o.shortDescription}
                </p>
                <span className="inline-flex items-center gap-2 mt-5 text-[#C9A646] text-sm font-medium">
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
