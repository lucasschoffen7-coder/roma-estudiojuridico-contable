import { motion } from "framer-motion";

const WHATSAPP = "https://wa.me/595983826773";

function Balanza() {
  return (
    <svg
      viewBox="0 0 500 540"
      className="h-full w-full"
      fill="none"
      aria-label="Ilustración de balanza de justicia"
      role="img"
    >
      <defs>
        <linearGradient id="oro" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#E0C58B" />
          <stop offset=".5" stopColor="#B58D43" />
          <stop offset="1" stopColor="#81622D" />
        </linearGradient>
      </defs>

      <path
        d="M85 500V210C85 119 159 45 250 45S415 119 415 210V500"
        stroke="#D7CCB9"
        strokeWidth="3"
      />
      <path
        d="M105 500V210C105 130 170 65 250 65S395 130 395 210V500"
        fill="#E9E4DB"
      />

      <g
        stroke="url(#oro)"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M250 192V461" strokeWidth="12" />
        <path d="M213 470H287M195 490H305" strokeWidth="11" />
        <path d="M145 249L250 224L355 249" strokeWidth="10" />
        <circle cx="250" cy="206" r="14" strokeWidth="6" />

        <path d="M145 249L100 362M145 249L190 362" strokeWidth="4" />
        <path d="M355 249L310 362M355 249L400 362" strokeWidth="4" />

        <path
          d="M85 362Q145 420 205 362Z"
          fill="#BD9651"
          strokeWidth="3"
        />
        <path
          d="M295 362Q355 420 415 362Z"
          fill="#BD9651"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative w-full overflow-hidden bg-[#F5F4F1] text-[#252525]"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,#E9E2D6,transparent_55%)]" />

      <div className="relative mx-auto max-w-7xl px-6 pt-28 pb-12 md:px-10 lg:pt-36 lg:pb-24">
        <div className="grid items-center gap-8 lg:grid-cols-2">

          <div className="relative z-10">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#A07C37]"
            >
              Estudio Jurídico y Contable en Paraguay
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-[clamp(2.8rem,6vw,5.5rem)] font-semibold leading-[1.06] tracking-tight text-[#242424]"
            >
              Asesoría jurídica
              <span className="block">y contable</span>
              <span className="block font-serif font-normal italic text-[#B18A43]">
                con confianza.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 max-w-lg text-base leading-7 text-[#626262] md:text-lg"
            >
              Soluciones jurídicas, contables, notariales y empresariales para
              personas e inversiones en Paraguay, con atención personalizada y
              respaldo profesional.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="mt-8 flex flex-col gap-3 sm:flex-row"
            >
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[52px] items-center justify-center rounded-lg bg-[#C9A646] px-7 py-4 text-sm font-semibold text-[#232323] shadow-md transition-colors hover:bg-[#D8B65C]"
              >
                Consultar por WhatsApp ↗
              </a>

              <a
                href="#servicios"
                className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-[#B9B6AF] px-7 py-4 text-sm font-semibold text-[#333] transition-colors hover:border-[#C9A646]"
              >
                Ver servicios →
              </a>
            </motion.div>

            <div className="mt-9 border-t border-[#D6D1C7] pt-5">
              <p className="text-xs leading-6 text-[#656565]">
                Asesoría integral · Atención personalizada · Seguridad jurídica
              </p>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="relative mx-auto h-[330px] w-full max-w-[520px] sm:h-[450px] lg:h-[570px]"
          >
            <Balanza />

            <div className="absolute right-0 top-10 max-w-[165px] rounded-xl border border-[#DDD6C9] bg-white/95 p-4 shadow-lg shadow-black/5">
              <div className="mb-2 h-[3px] w-8 bg-[#C9A646]" />
              <p className="text-xs font-semibold leading-5 text-[#303030]">
                Atención profesional y estratégica
              </p>
            </div>

            <div className="absolute bottom-5 left-0 rounded-xl border border-[#DDD6C9] bg-white/95 px-5 py-4 shadow-lg shadow-black/5">
              <p className="text-xs font-semibold tracking-widest text-[#A07C37]">
                ROMA
              </p>
              <p className="mt-1 text-xs text-[#515151]">
                Jurídico · Contable · Notarial
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
