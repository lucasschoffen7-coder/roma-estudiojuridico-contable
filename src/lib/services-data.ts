import {
  Calculator,
  Scale,
  FileSignature,
  IdCard,
  BriefcaseBusiness,
  Building2,
  type LucideIcon,
} from "lucide-react";

export interface DetailBlock {
  title: string;
  description: string;
  items?: string[];
}

export interface ServiceData {
  slug: string;
  path:
    | "/servicios-contables"
    | "/servicios-juridicos"
    | "/servicios-notariales"
    | "/documentacion-personal"
    | "/documentacion-empresarial"
    | "/inversiones-inmobiliarias";
  title: string;
  shortDescription: string;
  longSubtitle: string;
  intro: string;
  icon: LucideIcon;
  gradient: string;
  blocks: DetailBlock[];
  footerItems?: { label: string; values: string[] };
}

export const services: ServiceData[] = [
  {
    slug: "servicios-contables",
    path: "/servicios-contables",
    title: "Servicios Contables",
    shortDescription:
      "Gestión contable, planificación fiscal y organización financiera para empresas y emprendedores.",
    longSubtitle:
      "Apoyamos la organización financiera de tu empresa con gestión, planificación y cumplimiento tributario en Paraguay.",
    intro:
      "Brindamos un acompañamiento contable integral, orientado al cumplimiento normativo, la organización financiera y la toma de decisiones estratégicas. Desde la apertura de la empresa hasta la operación diaria, estructuramos procesos contables claros que permiten al cliente conocer su realidad económica y proyectar su crecimiento con seguridad.",
    icon: Calculator,
    gradient: "linear-gradient(137deg, #C9A646 0%, #F5D77A 45%, #8A6A1F 100%)",
    blocks: [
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
    ],
  },
  {
    slug: "servicios-juridicos",
    path: "/servicios-juridicos",
    title: "Servicios Jurídicos",
    shortDescription:
      "Asesoramiento legal preventivo y estratégico para proteger tus derechos e intereses.",
    longSubtitle: "Asesoría jurídica con precisión, estrategia y confianza.",
    intro:
      "Acompañamos a personas y empresas en cada decisión legal con un enfoque preventivo, estratégico y profesional. Analizamos cada caso de forma integral para diseñar un plan claro, identificar riesgos y resguardar los intereses del cliente en todas las etapas del proceso.",
    icon: Scale,
    gradient: "linear-gradient(137deg, #FFFFFF 0%, #D6D6D6 45%, #8F8F8F 100%)",
    blocks: [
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
    ],
  },
  {
    slug: "servicios-notariales",
    path: "/servicios-notariales",
    title: "Servicios Notariales",
    shortDescription:
      "Redacción, protocolización y certificación de documentos con seguridad jurídica.",
    longSubtitle:
      "Redacción, protocolización y certificación con seguridad jurídica.",
    intro:
      "Brindamos respaldo notarial formal para que cada acto jurídico cuente con la solidez documental necesaria. Cuidamos la claridad, la formalidad y el cumplimiento normativo en cada escritura, certificación o protocolización.",
    icon: FileSignature,
    gradient: "linear-gradient(137deg, #B8860B 0%, #FFD700 45%, #C9A646 100%)",
    blocks: [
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
    ],
  },
  {
    slug: "documentacion-personal",
    path: "/documentacion-personal",
    title: "Documentación Personal",
    shortDescription:
      "Asistencia en trámites personales para residentes, extranjeros y ciudadanos.",
    longSubtitle:
      "Te guiamos paso a paso para que tus trámites sean claros, seguros y correctamente gestionados.",
    intro:
      "Acompañamos a residentes, extranjeros y ciudadanos en la gestión de su documentación personal en Paraguay. Cuidamos la exactitud documental, los plazos y el cumplimiento normativo en cada etapa para evitar observaciones o rechazos.",
    icon: IdCard,
    gradient: "linear-gradient(137deg, #1E3A5F 0%, #7DD3FC 45%, #0EA5E9 100%)",
    blocks: [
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
    ],
    footerItems: {
      label: "Trámites disponibles",
      values: [
        "Inmigrante",
        "Cédula Paraguaya",
        "Licencia de conducir",
        "Pasaporte",
      ],
    },
  },
  {
    slug: "documentacion-empresarial",
    path: "/documentacion-empresarial",
    title: "Documentación Empresarial",
    shortDescription:
      "Organización documental, regularización y cumplimiento normativo para empresas.",
    longSubtitle:
      "Orden legal, estructura administrativa y cumplimiento normativo para empresas.",
    intro:
      "Estructuramos y mantenemos en orden la documentación empresarial para que la empresa opere con respaldo legal y administrativo. Desde la planificación inicial hasta la regularización y actualización de registros, acompañamos cada etapa del ciclo empresarial.",
    icon: BriefcaseBusiness,
    gradient: "linear-gradient(137deg, #0F2F2E 0%, #4ADE80 45%, #C9A646 100%)",
    blocks: [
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
    ],
  },
  {
    slug: "inversiones-inmobiliarias",
    path: "/inversiones-inmobiliarias",
    title: "Asesoría para Inversiones Inmobiliarias",
    shortDescription:
      "Análisis jurídico y documental para operaciones inmobiliarias seguras.",
    longSubtitle:
      "Seguridad jurídica y análisis estratégico para operaciones inmobiliarias en Paraguay.",
    intro:
      "Evaluamos cada operación inmobiliaria desde una perspectiva legal, documental y estratégica. Verificamos antecedentes, títulos y condiciones contractuales para resguardar el patrimonio del cliente y dar claridad a cada etapa de la inversión.",
    icon: Building2,
    gradient: "linear-gradient(137deg, #3B2F2F 0%, #C9A646 45%, #EFB810 100%)",
    blocks: [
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
    ],
  },
];

export const getServiceBySlug = (slug: string) =>
  services.find((s) => s.slug === slug);

export const buildServiceJsonLd = (service: ServiceData) => [
  {
    type: "application/ld+json" as const,
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title,
      description: service.longSubtitle,
      url: service.path,
      provider: {
        "@type": "LegalService",
        name: "ROMA Estudio Jurídico-Contable",
        url: "/",
      },
      areaServed: { "@type": "Country", name: "Paraguay" },
    }),
  },
  {
    type: "application/ld+json" as const,
    children: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: "/" },
        {
          "@type": "ListItem",
          position: 2,
          name: service.title,
          item: service.path,
        },
      ],
    }),
  },
];
