import { createFileRoute } from "@tanstack/react-router";
import FAQAccordion, { type FAQItem } from "@/components/FAQAccordion";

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
    category: "General",
  },
  {
    question: "¿Puedo solicitar asesoría antes de iniciar un trámite?",
    answer:
      "Sí. Recomendamos solicitar asesoría antes de iniciar cualquier trámite, contrato, inversión o proceso administrativo. Una revisión previa permite identificar requisitos, riesgos y pasos necesarios desde el inicio.",
    category: "General",
  },
  {
    question: "¿ROMA asesora en la apertura de empresas?",
    answer:
      "Sí. Acompañamos en la estructuración y apertura de empresas, incluyendo orientación sobre figuras como Unipersonal, E.A.S., S.R.L. o S.A., considerando el tipo de actividad, proyección comercial, obligaciones fiscales y necesidades del cliente.",
    category: "Empresas y contabilidad",
  },
  {
    question: "¿Realizan apertura de RUC y declaraciones fiscales?",
    answer:
      "Sí. Dentro de los servicios contables brindamos asistencia para apertura de RUC, contabilidad mensual, presentación de declaraciones fiscales, control de obligaciones y planificación tributaria.",
    category: "Empresas y contabilidad",
  },
  {
    question: "¿Qué tipo de asesoría jurídica brindan?",
    answer:
      "Brindamos asesoramiento jurídico preventivo y estratégico, revisión y redacción de contratos, poderes, trámites legales, representación administrativa y orientación durante procesos o gestiones legales.",
    category: "Jurídico y notarial",
  },
  {
    question: "¿Qué servicios notariales ofrecen?",
    answer:
      "Ofrecemos asistencia en escrituras, certificaciones, autenticaciones, poderes, reconocimientos de firmas, constitución de sociedades y formalización de actos jurídicos que requieren respaldo notarial.",
    category: "Jurídico y notarial",
  },
  {
    question: "¿Ayudan con documentación personal?",
    answer:
      "Sí. Brindamos orientación en trámites de documentación personal, incluyendo inmigrante, cédula paraguaya, licencia de conducir, pasaporte y otros procesos administrativos que requieren documentación correcta.",
    category: "Personas e inmuebles",
  },
  {
    question: "¿Qué incluye la documentación empresarial?",
    answer:
      "La documentación empresarial incluye organización legal, regularización documental, revisión de registros, actualización societaria, control de obligaciones y acompañamiento para mantener la empresa conforme a la normativa vigente.",
    category: "Empresas y contabilidad",
  },
  {
    question: "¿ROMA asesora en inversiones inmobiliarias?",
    answer:
      "Sí. Analizamos operaciones inmobiliarias desde el punto de vista jurídico y documental, revisando títulos, antecedentes, contratos, riesgos y condiciones necesarias para proteger la inversión.",
    category: "Personas e inmuebles",
  },
  {
    question: "¿Cómo puedo iniciar una consulta?",
    answer:
      "Podés iniciar una consulta comunicándote por WhatsApp, teléfono, correo electrónico o a través del formulario de contacto del sitio. Nuestro equipo te orientará sobre los primeros pasos según el tipo de servicio que necesites.",
    category: "General",
  },
];

function FAQPage() {
  return <FAQAccordion items={FAQS} />;
}
