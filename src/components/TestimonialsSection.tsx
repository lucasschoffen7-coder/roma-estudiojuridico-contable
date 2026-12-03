import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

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
  return (
    <section
      id="testimonios"
      className="bg-[#0A0A0B] py-24 md:py-32 px-6 relative overflow-hidden border-t border-white/5"
    >
      <div
        className="absolute -top-32 left-0 w-[500px] h-[500px] rounded-full opacity-15 pointer-events-none"
        style={{
          background: "radial-gradient(circle, #C9A646 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <p className="inline-flex items-center gap-2 text-[#C9A646] tracking-[0.25em] text-xs uppercase mb-5">
            <Quote size={14} />
            Testimonios
          </p>
          <h2 className="font-serif text-white text-4xl md:text-6xl tracking-tight mb-6">
            La confianza de quienes nos eligen
          </h2>
          <p className="text-white/70 text-base md:text-lg leading-relaxed">
            Empresas, emprendedores y particulares respaldan nuestro trabajo con
            su experiencia y resultados concretos.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="group relative rounded-3xl p-8 bg-[#1A1A1C]/80 border border-white/5 hover:border-[#C9A646]/40 transition-all flex flex-col"
            >
              <Quote
                size={32}
                className="text-[#C9A646]/30 mb-4"
                strokeWidth={1.5}
              />
              <p className="text-white/80 text-[15px] leading-relaxed mb-6 flex-1">
                “{t.text}”
              </p>
              <div className="flex items-center gap-3 pt-5 border-t border-white/5">
                <div className="w-11 h-11 rounded-full flex items-center justify-center bg-gradient-to-br from-[#2A2A2D] to-[#1A1A1C] border border-[#C9A646]/20 shrink-0">
                  <span className="font-serif text-sm text-[#C9A646] tracking-wider">
                    {t.initials}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-white text-sm font-medium leading-tight">
                    {t.name}
                  </p>
                  <p className="text-white/50 text-xs mt-0.5">{t.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      size={12}
                      className="fill-[#C9A646] text-[#C9A646]"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
