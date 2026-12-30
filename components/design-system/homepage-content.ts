// Proposed homepage content. Keep copy independent of Storybook and layout.
import { createElement } from "react";
import { copy, type Lang } from "./examples";
import { marketingContent } from "./marketing-content";
import { quotesDemo } from "@/lib/quotes-demo";
import { previewRoute } from "./architecture";
import { illustration } from "./illustration-content";
import { HomeHeroVisual } from "./homepage-visuals";
import type { Action, CardItem } from "./sections";

type LocalizedText = [en: string, es: string];
type SolutionEntry = {
  path: string;
  title: LocalizedText;
  linkLabel: LocalizedText;
  description: LocalizedText;
};

const solutions: SolutionEntry[] = [
  {
    path: "/solutions/quotes-rfqs",
    linkLabel: ["Explore quoting software", "Ver ofertas"],
    title: ["Turn RFQs into quotes", "Convierte solicitudes en ofertas"],
    description: [
      "Quoting software that reads customer emails and prepares quotes from your catalogue prices.",
      "Extrae productos y cantidades de correos de clientes y prepara ofertas con tu catálogo.",
    ],
  },
  {
    path: "/solutions/invoice-bookkeeping",
    linkLabel: ["Explore invoice checks", "Ver revisión de facturas"],
    title: ["Catch supplier invoice errors", "Detecta errores en facturas"],
    description: [
      "Three-way matching checks each supplier invoice against its order and delivery before approval.",
      "Conciliación de facturas con pedidos y albaranes para detectar discrepancias antes de aprobar.",
    ],
  },
  {
    path: "/solutions/digitise-paperwork",
    linkLabel: ["Explore digital forms", "Ver formularios digitales"],
    title: ["Turn paper forms into digital records", "Convierte formularios en registros digitales"],
    description: [
      "Replace paper with digital forms for inspections, checklists and job records.",
      "Sustituye el papel por formularios digitales para inspecciones, checklists y partes de trabajo.",
    ],
  },
  {
    path: "/solutions/quality-management",
    linkLabel: ["Explore quality", "Ver gestión de calidad"],
    title: ["Track non-conformances to resolution", "Controla las no conformidades"],
    description: [
      "Raise a non-conformance report, assign corrective actions and follow it through to closure.",
      "Registra cada no conformidad, asigna acciones correctivas y haz seguimiento hasta cerrarla.",
    ],
  },
  {
    path: "/solutions/talk-to-your-documents",
    linkLabel: ["Explore AI knowledge search", "Ver consultas con IA"],
    title: ["Find answers in your documents and data", "Encuentra respuestas en tus documentos y datos"],
    description: [
      "Ask AI about manuals, contracts and business data without searching folders or spreadsheets.",
      "Pregunta a la IA sobre manuales, contratos y datos sin buscar en carpetas ni hojas de cálculo.",
    ],
  },
  {
    path: "/solutions/production-tracking",
    linkLabel: ["Explore production", "Ver producción"],
    title: ["Track work orders on the shop floor", "Controla las órdenes de producción"],
    description: [
      "Production tracking for every job, with work in progress, quality checks and part traceability.",
      "Consulta las órdenes de fabricación, el trabajo en curso y la trazabilidad de cada pieza.",
    ],
  },
  {
    path: "/solutions/supplier-portal",
    linkLabel: ["Explore supplier portal", "Ver portal de proveedores"],
    title: [
      "Collect supplier documents digitally",
      "Recopila documentos de proveedores",
    ],
    description: [
      "Keep supplier certificates and insurance in one place and see what is about to expire.",
      "Reúne certificados y seguros de proveedores y controla cuáles están a punto de caducar.",
    ],
  },
  {
    path: "/solutions/email-automation",
    linkLabel: ["Explore email automation", "Ver correo con IA"],
    title: ["Route emails and draft replies with AI", "Asigna correos y prepara respuestas con IA"],
    description: [
      "Identify incoming requests, assign them to the right team, prepare replies and track what is pending.",
      "Identifica las consultas, asígnalas al equipo adecuado, prepara respuestas y controla las pendientes.",
    ],
  },
];

/** The sales tab continues the Tandrel quote shown in the hero and the demo. */
function salesScene(lang: Lang) {
  const base = illustration("quotation", lang);
  const { newRow, draft } = quotesDemo[lang];
  const es = lang === "es";
  return {
    ...base,
    source: { ...base.source, value: newRow.request },
    panel: { ...base.panel, tone: "blue" as const, rows: [
      { label: draft.cols.qty, value: draft.line.qty, tone: "info" as const },
      { label: draft.cols.list, value: draft.line.list, tone: "info" as const },
      { label: es ? "Descuento" : "Discount", value: draft.line.discount, tone: "info" as const },
    ] },
  };
}

export function homepageContent(lang: Lang) {
  const es = lang === "es";
  const t = (pair: LocalizedText) => pair[es ? 1 : 0];
  const c = copy(lang);
  const m = marketingContent(lang);
  const [contact, demo] = c.actions;
  const route = (path: string) => previewRoute(lang, path);
  const explore = (path: string, label: string): Action => ({
    label,
    href: path.startsWith("#") ? path : route(path),
  });
  const tabPaths: Pick<SolutionEntry, "path" | "linkLabel">[] = [
    solutions[0],
    solutions[1],
    solutions[3],
    solutions[5],
    solutions[2],
    solutions[7],
    { path: "/solutions/training-skills", linkLabel: ["Explore skills and training", "Ver formación y competencias"] },
  ];
  const industryItems: CardItem[] = [
    {
      title: es ? "Fabricación" : "Manufacturing",
      description: es
        ? "Conecta ofertas, órdenes de producción, controles de calidad y registros del taller."
        : "Connect quotations, production jobs, quality checks and shop floor records.",
      image: { src: "/images/industry-icons/manufacturing-adrian.webp", alt: es ? "Icono de fábrica y retrato de Adrián, operario de producción" : "Factory outline icon and portrait of Adrian, a production worker", fit: "contain", background: "illustration", gradient: "blue" },
      link: {
        label: es ? "Explorar fabricación" : "Explore manufacturing",
        href: route("/industries/manufacturing"),
      },
    },
    {
      title: es ? "Mantenimiento de equipos" : "Equipment maintenance",
      description: es
        ? "Digitaliza inspecciones, registra averías y facilita el seguimiento de las intervenciones."
        : "Digitise inspections, capture defects and simplify maintenance follow-up.",
      image: { src: "/images/industry-icons/maintenance-olivia.webp", alt: es ? "Icono de bomba y llave, con retrato de Olivia, técnica de mantenimiento" : "Pump and spanner outline icon and portrait of Olivia, a service technician", fit: "contain", background: "illustration", gradient: "soft-navy" },
      link: {
        label: es ? "Explorar mantenimiento" : "Explore maintenance",
        href: route("/industries/equipment-maintenance"),
      },
    },
    {
      title: es ? "Despachos contables" : "Accounting firms",
      description: es
        ? "Reduce la recopilación manual de documentos y la revisión repetitiva de facturas."
        : "Reduce manual document collection and repetitive invoice checks.",
      image: { src: "/images/industry-icons/accounting-anna.webp", alt: es ? "Icono de factura y calculadora, con retrato de Anna, contable" : "Invoice and calculator outline icon and portrait of Anna, an accountant", fit: "contain", background: "illustration", gradient: "blue-grey" },
      link: {
        label: es ? "Explorar contabilidad" : "Explore accounting",
        href: route("/industries/accounting-firms"),
      },
    },
  ];
  return {
    hero: {
      title: es
        ? "Automatiza ofertas, revisión de facturas y papeleo con IA."
        : "Automate quotes, invoice checks and paperwork with AI.",
      description: es
        ? "Una plataforma de automatización de procesos con IA para pymes. Automatiza tareas repetitivas, simplifica tus flujos de trabajo y mantén el control de tu negocio."
        : "An AI business process automation platform for small and medium-sized businesses. Automate repetitive tasks and keep your team in control.",
      visual: createElement(HomeHeroVisual, { lang }),
      actions: [
        contact,
        {
          ...demo,
          href: "#interactive-demos",
        },
      ],
    },
    exceptions: {
      title: es ? "Llegan 38 facturas. Una necesita tu atención." : "38 invoices come in. One needs your attention.",
      description: es
        ? "ProcessSpark lee y comprueba el trabajo rutinario y lleva las excepciones a la persona adecuada. Este ejemplo sale de nuestra demo de facturas."
        : "ProcessSpark reads and checks the routine work, then takes the exceptions to the right person. This example comes from our invoice demo.",
      action: { label: es ? "Ver las demos" : "Try the demos", href: "#interactive-demos" },
    },
    solutions: {
      title: es ? "¿Qué tarea delegarías primero?" : "Which job would you hand over first?",
      description: es
        ? "Automatiza las tareas diarias de ventas, finanzas y operaciones, desde los correos entrantes hasta las órdenes de producción."
        : "Automate everyday tasks across sales, finance and operations, from incoming emails to shop floor work orders.",
      groups: ([
        [["Sales and service", "Ventas y atención al cliente"], [0, 7]],
        [["Finance and purchasing", "Finanzas y compras"], [1, 6]],
        [["Shop floor and site", "Planta e instalaciones"], [2, 5]],
        [["Quality and knowledge", "Calidad y conocimiento"], [3, 4]],
      ] as [LocalizedText, number[]][]).map(([group, entries]) => ({
        title: t(group),
        items: entries.map((index) => {
          const entry = solutions[index];
          return { title: t(entry.title), description: t(entry.description), href: explore(entry.path, "").href };
        }),
      })),
    },
    statement: { ...m.statement, actions: [contact] },
    showcase: {
      title: es ? "Automatiza tus procesos de negocio, en un solo lugar." : "Automate your business processes, all in one place.",
      description: es ? "Una plataforma para ventas, compras, formación y competencias, control horario, gestión de proyectos y operaciones. Descubre cómo funciona en toda tu empresa." : "One platform for sales, procurement, training and competencies, time and attendance, project management and operations. See how it works across your business.",
      tabs: m.tabs.map((tab, i) => ({
        ...tab,
        ...(i === 0 ? { title: es ? "Convierte correos de clientes en ofertas para revisar." : "Turn customer emails into quotes you can review.", illustration: salesScene(lang) } : {}),
        actions: [explore(tabPaths[i].path, t(tabPaths[i].linkLabel))],
      })),
    },
    industries: {
      title: es ? "Mantén la producción en marcha, las inspecciones al día y las cuentas en orden." : "Keep production moving, inspections on track and accounts in order.",
      description: es
        ? "Conecta los registros de producción, el seguimiento del mantenimiento y la revisión de facturas de proveedores en una sola plataforma."
        : "Connect shop floor records, maintenance follow-up and supplier invoice checks in one platform.",
      items: industryItems,
    },
    implementation: {
      title: m.implementationTitle,
      description: m.implementationDescription,
      items: m.modes.map((mode, i) => ({
        title: mode.title,
        description: mode.description,
        scope: (es ? [
          "Tu equipo se encarga de la configuración, la migración de datos y la puesta en marcha.",
          "Compartimos la configuración, la migración de datos y la puesta en marcha.",
          "Nos encargamos de la configuración, la migración de datos y la puesta en marcha.",
        ] : [
          "Your team handles configuration, data migration and rollout.",
          "We share configuration, data migration and rollout.",
          "We handle configuration, data migration and rollout.",
        ])[i],
      })),
    },
    faq: m.faqs.general,
    start: {
      title: es
        ? "Empieza por un proceso. Mejora el resto a tu ritmo."
        : "Start with one process. Improve the rest at your pace.",
      description: es
        ? "Ayudamos a pymes en España y Australia. Cuéntanos dónde pierde tiempo tu equipo. Exploramos qué se puede automatizar y qué decisiones deben seguir en manos de las personas."
        : "We help SMEs in Australia and Spain. Show us where your team loses time. We’ll explore what can be automated and which decisions should stay with your people.",
    },
    contact: {
      title: es ? "Hablemos de tu empresa." : "Let's talk about your business.",
      description: es
        ? `Ayudamos a pymes en España y Australia. ${c.contactDescription}`
        : `We help SMEs in Australia and Spain. ${c.contactDescription}`,
      labels: c.contactLabels,
    },
  };
}
