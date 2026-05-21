import { motion } from "framer-motion";
import { Check, type LucideIcon } from "lucide-react";

export interface DetailBlock {
  title: string;
  description: string;
  items?: string[];
}

interface ServiceDetailSectionProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle: string;
  blocks: DetailBlock[];
  variant?: "light" | "dark";
  icon?: LucideIcon;
  footerItems?: { label: string; values: string[] };
}

export default function ServiceDetailSection({
  id,
  eyebrow,
  title,
  subtitle,
  blocks,
  variant = "light",
  icon: Icon,
  footerItems,
}: ServiceDetailSectionProps) {
  const isDark = variant === "dark";

  return (
    <section
      id={id}
      className={`py-24 md:py-32 px-6 ${
        isDark ? "bg-[#0D1B2A] text-white" : "bg-[#EDF1F3] text-[#0D1B2A]"
      }`}
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-16"
        >
          {eyebrow && (
            <p className="text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-5">
              {eyebrow}
            </p>
          )}
          <div className="flex items-center gap-4 mb-5">
            {Icon && (
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${
                  isDark
                    ? "border-[#C9A646]/40 bg-[#C9A646]/10 text-[#C9A646]"
                    : "border-[#0D1B2A]/15 bg-white text-[#0D1B2A]"
                }`}
              >
                <Icon size={26} strokeWidth={2} />
              </div>
            )}
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.05]">
              {title}
            </h2>
          </div>
          <p
            className={`text-base md:text-lg leading-relaxed ${
              isDark ? "text-white/70" : "text-[#0D1B2A]/70"
            }`}
          >
            {subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {blocks.map((b, i) => (
            <motion.article
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className={`rounded-3xl p-8 md:p-10 transition-all ${
                isDark
                  ? "bg-white/[0.04] border border-white/10 hover:border-[#C9A646]/40"
                  : "bg-white border border-[#0D1B2A]/10 hover:border-[#C9A646] shadow-sm hover:shadow-xl"
              }`}
            >
              <h3 className="font-serif text-2xl md:text-[1.7rem] tracking-tight mb-4 leading-snug">
                {b.title}
              </h3>
              <p
                className={`text-[15px] leading-relaxed mb-6 ${
                  isDark ? "text-white/70" : "text-[#0D1B2A]/75"
                }`}
              >
                {b.description}
              </p>
              {b.items && b.items.length > 0 && (
                <ul className="space-y-3">
                  {b.items.map((it) => (
                    <li key={it} className="flex items-start gap-3 text-[14px]">
                      <span
                        className={`mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full shrink-0 ${
                          isDark
                            ? "bg-[#C9A646]/15 text-[#C9A646]"
                            : "bg-[#0D1B2A] text-[#C9A646]"
                        }`}
                      >
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span
                        className={
                          isDark ? "text-white/85" : "text-[#0D1B2A]/85"
                        }
                      >
                        {it}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>

        {footerItems && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className={`mt-12 rounded-3xl p-8 md:p-10 ${
              isDark
                ? "bg-[#C9A646]/10 border border-[#C9A646]/30"
                : "bg-[#0D1B2A] text-white"
            }`}
          >
            <p className="text-[#C9A646] tracking-[0.2em] text-xs uppercase mb-4">
              {footerItems.label}
            </p>
            <div className="flex flex-wrap gap-3">
              {footerItems.values.map((v) => (
                <span
                  key={v}
                  className={`px-4 py-2 rounded-full text-sm border ${
                    isDark
                      ? "border-[#C9A646]/40 text-white/90"
                      : "border-white/20 text-white/90"
                  }`}
                >
                  {v}
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
