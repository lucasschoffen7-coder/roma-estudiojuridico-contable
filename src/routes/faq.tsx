import { createFileRoute } from "@tanstack/react-router";
import FAQAccordion, { type FAQItem } from "@/components/FAQAccordion";
import { Button } from "@/components/ui/button";
import { HelpCircle } from "lucide-react";

export const Route = createFileRoute("/faq")({
  component: FAQPage,
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Preguntas Frecuentes — ROMA Estudio Jurídico-Contable" },
      {
        name: "description",
        content:
          "Resolvemos las dudas más frecuentes sobre nuestros servicios contables, jurídicos, notariales, documentales e inmobiliarios en Paraguay.",
      },
      {
        property: "og:title",
        content: "Preguntas Frecuentes — ROMA Estudio Jurídico-Contable",
      },
      {
        property: "og:description",
        content:
          "Consultas frecuentes sobre asesoría jurídica y contable en Paraguay.",
      },
      { property: "og:url", content: "/faq" },
    ],
    links: [{ rel: "canonical", href: "/faq" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: f.answer,
            },
          })),
        }),
      },
    ],
  }),
});


const FAQS: FAQItem[] = [
  {
    question: "¿Qué servicios ofrece ROMA?",
    answer:
      "ROMA brinda asesoría contable, jurídica, notarial, documentación personal, documentación empresarial y asesoría para inversiones inmobiliarias. Nuestro enfoque es integral, orientado a ofrecer claridad, seguridad y respaldo profesional en cada trámite o decisión.",
  },
  {
    question: "¿Puedo solicitar asesoría antes de iniciar un trámite?",
    answer:
      "Sí. Recomendamos solicitar asesoría antes de iniciar cualquier trámite, contrato, inversión o proceso administrativo. Una revisión previa permite identificar requisitos, riesgos y pasos necesarios desde el inicio.",
  },
  {
    question: "¿ROMA asesora en la apertura de empresas?",
    answer:
      "Sí. Acompañamos en la estructuración y apertura de empresas, incluyendo orientación sobre figuras como Unipersonal, E.A.S., S.R.L. o S.A., considerando el tipo de actividad, proyección comercial, obligaciones fiscales y necesidades del cliente.",
  },
  {
    question: "¿Realizan apertura de RUC y declaraciones fiscales?",
    answer:
      "Sí. Dentro de los servicios contables brindamos asistencia para apertura de RUC, contabilidad mensual, presentación de declaraciones fiscales, control de obligaciones y planificación tributaria.",
  },
  {
    question: "¿Qué tipo de asesoría jurídica brindan?",
    answer:
      "Brindamos asesoramiento jurídico preventivo y estratégico, revisión y redacción de contratos, poderes, trámites legales, representación administrativa y orientación durante procesos o gestiones legales.",
  },
  {
    question: "¿Qué servicios notariales ofrecen?",
    answer:
      "Ofrecemos asistencia en escrituras, certificaciones, autenticaciones, poderes, reconocimientos de firmas, constitución de sociedades y formalización de actos jurídicos que requieren respaldo notarial.",
  },
  {
    question: "¿Ayudan con documentación personal?",
    answer:
      "Sí. Brindamos orientación en trámites de documentación personal, incluyendo inmigrante, cédula paraguaya, licencia de conducir, pasaporte y otros procesos administrativos que requieren documentación correcta.",
  },
  {
    question: "¿Qué incluye la documentación empresarial?",
    answer:
      "La documentación empresarial incluye organización legal, regularización documental, revisión de registros, actualización societaria, control de obligaciones y acompañamiento para mantener la empresa conforme a la normativa vigente.",
  },
  {
    question: "¿ROMA asesora en inversiones inmobiliarias?",
    answer:
      "Sí. Analizamos operaciones inmobiliarias desde el punto de vista jurídico y documental, revisando títulos, antecedentes, contratos, riesgos y condiciones necesarias para proteger la inversión.",
  },
  {
    question: "¿Cómo puedo iniciar una consulta?",
    answer:
      "Podés iniciar una consulta comunicándote por WhatsApp, teléfono, correo electrónico o a través del formulario de contacto del sitio. Nuestro equipo te orientará sobre los primeros pasos según el tipo de servicio que necesites.",
  },
];

function FAQPage() {
  return (
    <section
      id="preguntas-frecuentes"
      className="bg-secondary py-20 md:py-24 pt-32 md:pt-36"
    >
      <div className="max-w-[1100px] w-full mx-auto px-5">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-primary text-xs md:text-sm font-medium  uppercase mb-5">
            <HelpCircle size={16} />
            Preguntas Frecuentes
          </div>
          <h1 className="font-serif text-foreground text-4xl md:text-5xl lg:text-[56px] leading-[1.1] font-medium">
            Resolvemos tus dudas antes de comenzar
          </h1>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-2xl mx-auto mt-5">
            Conocé las consultas más frecuentes sobre nuestros servicios
            jurídicos, contables, notariales, documentales e inmobiliarios.
          </p>
        </div>

        <FAQAccordion items={FAQS} />

        <div className="mt-16 bg-card border border-border rounded-lg px-8 py-10 text-center">
          <h2 className="font-serif text-foreground text-2xl md:text-3xl font-medium">
            ¿Tenés una consulta específica?
          </h2>
          <p className="text-muted-foreground text-[15px] md:text-base mt-3 max-w-xl mx-auto">
            Contactanos y recibí orientación profesional según tu situación.
          </p>
          <Button asChild className="mt-6 h-auto"><a
            href="https://wa.me/595983826773"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center mt-6 bg-primary text-primary-foreground rounded-md px-8 py-4 font-medium hover:bg-primary/90 transition-colors"
          >
            Consultar por WhatsApp
          </a></Button>
        </div>
      </div>
    </section>
  );
}
