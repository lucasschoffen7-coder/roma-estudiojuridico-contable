import { createFileRoute } from "@tanstack/react-router";
import {
  Calculator,
  Scale,
  FileSignature,
  IdCard,
  BriefcaseBusiness,
  Building2,
} from "lucide-react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ServicesOverview from "@/components/ServicesOverview";
import ServiceDetailSection, {
  type DetailBlock,
} from "@/components/ServiceDetailSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import FinalCTA from "@/components/FinalCTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "ROMA – Estudio Jurídico-Contable en Paraguay" },
      {
        name: "description",
        content:
          "Asesoría integral jurídica y contable en Paraguay. Servicios contables, jurídicos, notariales, documentación personal y empresarial e inversiones inmobiliarias.",
      },
      { property: "og:title", content: "ROMA – Estudio Jurídico-Contable" },
      {
        property: "og:description",
        content:
          "Asesoría integral jurídica y contable en Paraguay con seguridad, claridad y cumplimiento.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap",
      },
    ],
  }),
});

const contablesBlocks: DetailBlock[] = [
  {
    title: "Diagnóstico contable y estructura empresarial",
    description:
      "Analizamos la realidad de tu negocio para definir la estructura contable y fiscal más conveniente desde el inicio. Evaluamos el tipo de actividad, el nivel de facturación proyectado, el riesgo comercial, la necesidad de socios o inversión y el impacto tributario de cada figura empresarial.",
    items: [
      "Tipo de actividad",
      "Nivel de facturación proyectado",
      "Riesgo comercial",
      "Necesidad de socios o inversión",
      "Impacto tributario según la estructura elegida",
    ],
  },
  {
    title: "Control de obligaciones fiscales",
    description:
      "Organizamos el calendario de vencimientos y la presentación de declaraciones para que la empresa mantenga sus obligaciones al día, con revisión preventiva y planificación fiscal.",
    items: [
      "Calendario de vencimientos",
      "Presentación puntual de declaraciones",
      "Revisión preventiva de movimientos",
      "Control de facturación y obligaciones",
      "Planificación fiscal anticipada",
    ],
  },
  {
    title: "Claridad en la información contable",
    description:
      "Brindamos información ordenada y comprensible para que puedas tomar decisiones con datos claros, conocer tus números y mejorar la administración de tu negocio.",
    items: [
      "Reportes contables claros",
      "Análisis de costos",
      "Proyección de pagos futuros",
      "Identificación de oportunidades de optimización",
      "Estrategias para reducir carga fiscal dentro del marco legal",
    ],
  },
];

const juridicosBlocks: DetailBlock[] = [
  {
    title: "Orientación legal durante todo el proceso",
    description:
      "Acompañamos cada etapa del proceso jurídico con explicación clara, análisis técnico y seguimiento constante, para que cada decisión sea tomada con información y respaldo profesional.",
    items: [
      "Explicación clara de cada etapa",
      "Información sobre plazos y escenarios posibles",
      "Análisis de probabilidades y riesgos",
      "Orientación para toma de decisiones",
      "Seguimiento constante del estado del expediente",
    ],
  },
  {
    title: "Estrategia jurídica personalizada",
    description:
      "Cada caso requiere una planificación particular. Desarrollamos estrategias legales adaptadas a la situación del cliente, considerando riesgos, alternativas y objetivos concretos.",
    items: [
      "Evaluación integral del caso",
      "Identificación de oportunidades legales",
      "Análisis de vías judiciales y extrajudiciales",
      "Plan de acción con objetivos claros",
      "Proyección de escenarios posibles",
    ],
  },
  {
    title: "Inicio correcto de trámites legales",
    description:
      "Realizamos una revisión previa de la situación antes de iniciar cualquier trámite, verificando documentación, marco legal aplicable, riesgos y alternativas disponibles.",
    items: [
      "Marco legal aplicable",
      "Documentación necesaria",
      "Riesgos potenciales",
      "Alternativas legales disponibles",
      "Tiempo estimado y etapas del proceso",
    ],
  },
  {
    title: "Redacción y revisión de documentos",
    description:
      "Redactamos y revisamos documentos con enfoque preventivo, asegurando claridad en obligaciones, protección jurídica y cumplimiento normativo.",
    items: [
      "Contratos",
      "Poderes",
      "Documentos legales",
      "Cláusulas adaptadas a cada caso",
      "Seguridad frente a vacíos legales",
    ],
  },
];

const notarialesBlocks: DetailBlock[] = [
  {
    title: "Redacción y protocolización de escrituras",
    description:
      "Elaboramos y protocolizamos documentos notariales con plena validez jurídica, cuidando la claridad, la formalidad y el cumplimiento normativo de cada acto.",
    items: [
      "Escrituras públicas",
      "Compra y venta de inmuebles",
      "Donaciones",
      "Poderes generales y especiales",
      "Reconocimientos de firmas",
    ],
  },
  {
    title: "Certificaciones y autenticaciones",
    description:
      "Certificamos copias, firmas y documentos, asegurando autenticidad y respaldo legal ante instituciones públicas, privadas y administrativas.",
    items: [
      "Autenticación de documentos",
      "Certificación de firmas",
      "Legalización de documentos",
      "Copias certificadas",
      "Respaldo documental",
    ],
  },
  {
    title: "Constitución y formalización de actos jurídicos",
    description:
      "Intervenimos en actos que requieren formalidad notarial para garantizar seguridad jurídica, protección de derechos y validez documental.",
    items: [
      "Constitución de sociedades",
      "Actas notariales",
      "Declaraciones juradas",
      "Protocolización de documentos privados",
    ],
  },
  {
    title: "Asesoramiento preventivo notarial",
    description:
      "Brindamos orientación especializada antes de firmar o formalizar documentos, evitando errores, nulidades o conflictos futuros.",
  },
];

const empresarialBlocks: DetailBlock[] = [
  {
    title: "Planificación y estructuración empresarial",
    description:
      "Brindamos asesoramiento estratégico para la creación, organización y optimización de empresas, asegurando una estructura sólida, eficiente y legalmente correcta desde el inicio.",
    items: [
      "Análisis del modelo de negocio",
      "Definición de estructura societaria",
      "Planificación fiscal inicial",
      "Evaluación de riesgos empresariales",
      "Organización administrativa",
    ],
  },
  {
    title: "Optimización y crecimiento empresarial",
    description:
      "Acompañamos a empresas en funcionamiento para mejorar su eficiencia, reducir riesgos y fortalecer su proyección financiera y administrativa.",
    items: [
      "Revisión de estructura operativa",
      "Evaluación de costos y rentabilidad",
      "Estrategias de optimización fiscal",
      "Organización interna y control administrativo",
      "Proyección financiera estratégica",
    ],
  },
  {
    title: "Regularización y cumplimiento normativo",
    description:
      "Garantizamos que la empresa opere conforme a la normativa vigente, evitando contingencias legales o fiscales futuras mediante revisión y actualización documental.",
    items: [
      "Revisión de documentación societaria",
      "Actualización de registros",
      "Adecuación normativa",
      "Asesoramiento preventivo",
      "Control documental empresarial",
    ],
  },
];

const personalBlocks: DetailBlock[] = [
  {
    title: "Evaluación previa del trámite",
    description:
      "Analizamos tu situación y te indicamos exactamente qué documentos, requisitos y pasos son necesarios para avanzar con seguridad.",
    items: [
      "Documentos necesarios",
      "Requisitos legales aplicables",
      "Certificaciones o legalizaciones obligatorias",
      "Plazos a respetar",
      "Guía clara y personalizada",
    ],
  },
  {
    title: "Revisión y preparación documental",
    description:
      "Revisamos y preparamos la documentación para reducir errores, inconsistencias o rechazos, cuidando la exactitud de los datos y la coherencia legal entre documentos.",
    items: [
      "Exactitud en datos personales",
      "Coherencia legal entre documentos",
      "Cumplimiento normativo vigente",
      "Redacción clara y formal",
      "Prevención de observaciones",
    ],
  },
  {
    title: "Acompañamiento en procesos administrativos",
    description:
      "Explicamos cada etapa del trámite, los tiempos estimados y las autoridades involucradas, brindando claridad y seguridad durante todo el proceso.",
    items: [
      "Etapas del trámite",
      "Tiempo estimado",
      "Autoridades involucradas",
      "Posibles escenarios",
      "Seguimiento del proceso",
    ],
  },
];

const inversionesBlocks: DetailBlock[] = [
  {
    title: "Análisis jurídico de la operación",
    description:
      "Evaluamos cada operación inmobiliaria desde una perspectiva legal y preventiva, verificando que la compra, venta o inversión se realice con respaldo documental y seguridad jurídica.",
    items: [
      "Revisión de títulos",
      "Análisis de antecedentes",
      "Identificación de riesgos legales",
      "Verificación documental",
      "Evaluación de viabilidad jurídica",
    ],
  },
  {
    title: "Protección de la inversión",
    description:
      "Brindamos asesoramiento para proteger el patrimonio del cliente, evitando decisiones improvisadas y reduciendo riesgos en operaciones de alto valor.",
    items: [
      "Prevención de conflictos futuros",
      "Revisión de condiciones contractuales",
      "Análisis de obligaciones",
      "Seguridad en la transferencia",
      "Acompañamiento hasta el cierre de la operación",
    ],
  },
  {
    title: "Acompañamiento integral",
    description:
      "Acompañamos al cliente en todo el proceso inmobiliario, coordinando aspectos legales, documentales y administrativos para que la operación avance con claridad.",
    items: [
      "Compra y venta de inmuebles",
      "Inversiones inmobiliarias",
      "Due diligence documental",
      "Contratos inmobiliarios",
      "Asesoría en negociación",
    ],
  },
];

function Index() {
  return (
    <div
      className="font-sans bg-[#0A0A0B] text-white scroll-smooth"
      style={{ scrollBehavior: "smooth" }}
    >
      <Header />
      <Hero />
      <ServicesOverview />

      <ServiceDetailSection
        id="contables"
        eyebrow="Servicio 01"
        icon={Calculator}
        title="Servicios Contables"
        subtitle="Apoyamos la organización financiera de tu empresa con gestión, planificación y cumplimiento tributario en Paraguay."
        blocks={contablesBlocks}
        variant="light"
      />

      <ServiceDetailSection
        id="juridicos"
        eyebrow="Servicio 02"
        icon={Scale}
        title="Servicios Jurídicos"
        subtitle="Asesoría jurídica con precisión, estrategia y confianza."
        blocks={juridicosBlocks}
        variant="dark"
      />

      <ServiceDetailSection
        id="notariales"
        eyebrow="Servicio 03"
        icon={FileSignature}
        title="Servicios Notariales"
        subtitle="Redacción, protocolización y certificación con seguridad jurídica."
        blocks={notarialesBlocks}
        variant="light"
      />

      <ServiceDetailSection
        id="documentacion-empresarial"
        eyebrow="Servicio 04"
        icon={BriefcaseBusiness}
        title="Documentación Empresarial"
        subtitle="Orden legal, estructura administrativa y cumplimiento normativo para empresas."
        blocks={empresarialBlocks}
        variant="dark"
      />

      <ServiceDetailSection
        id="documentacion-personal"
        eyebrow="Servicio 05"
        icon={IdCard}
        title="Documentación Personal"
        subtitle="Te guiamos paso a paso para que tus trámites sean claros, seguros y correctamente gestionados."
        blocks={personalBlocks}
        variant="light"
        footerItems={{
          label: "Trámites disponibles",
          values: [
            "Inmigrante",
            "Cédula Paraguaya",
            "Licencia de conducir",
            "Pasaporte",
          ],
        }}
      />

      <ServiceDetailSection
        id="inversiones"
        eyebrow="Servicio 06"
        icon={Building2}
        title="Asesoría para Inversiones Inmobiliarias"
        subtitle="Seguridad jurídica y análisis estratégico para operaciones inmobiliarias en Paraguay."
        blocks={inversionesBlocks}
        variant="dark"
      />

      <WhyChooseUs />
      <FinalCTA />
      <Contact />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
