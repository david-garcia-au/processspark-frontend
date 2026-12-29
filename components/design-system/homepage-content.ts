// Proposed homepage content. Keep copy independent of Storybook and layout.
import { copy, type Lang } from "./examples";
import { marketingContent } from "./marketing-content";
import { illustration } from "./illustration-content";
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
    linkLabel: ["Explore quotations", "Ver ofertas"],
    title: ["Turn RFQs into quotations", "Convierte solicitudes en ofertas"],
    description: [
      "Extract products and quantities from customer emails and prepare quotes from your catalogue.",
      "Extrae productos y cantidades de correos de clientes y prepara ofertas con tu catálogo.",
    ],
  },
  {
    path: "/solutions/invoice-bookkeeping",
    linkLabel: ["Explore invoice checks", "Ver revisión de facturas"],
    title: ["Catch supplier invoice errors", "Detecta errores en facturas"],
    description: [
      "Compare invoice amounts and flag discrepancies before approval.",
      "Comprueba los importes y detecta discrepancias antes de aprobar los pagos.",
    ],
  },
  {
    path: "/solutions/digitise-paperwork",
    linkLabel: ["Explore digital forms", "Ver formularios digitales"],
    title: ["Turn paper forms into digital records", "Convierte formularios en registros digitales"],
    description: [
      "Replace paper forms and inspections with digital records and workflows.",
      "Sustituye formularios e inspecciones en papel por registros y flujos digitales.",
    ],
  },
  {
    path: "/solutions/quality-management",
    linkLabel: ["Explore quality", "Ver gestión de calidad"],
    title: ["Track non-conformances to resolution", "Controla las no conformidades"],
    description: [
      "Capture non-conformances, assign actions and follow them through to resolution.",
      "Registra incidencias de calidad, asigna acciones y haz seguimiento hasta resolverlas.",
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
    path: "/industries/manufacturing",
    linkLabel: ["Explore production", "Ver producción"],
    title: ["Track work orders on the shop floor", "Controla las órdenes de producción"],
    description: [
      "Make production jobs, work in progress and quality checks visible.",
      "Consulta las órdenes de producción, el trabajo en curso y los controles de calidad.",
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
      "Collect supplier documents and keep track of information that needs attention.",
      "Recopila documentación de proveedores y controla qué información requiere atención.",
    ],
  },
  {
    path: "#contact",
    linkLabel: ["Discuss email automation", "Hablemos de correo con IA"],
    title: ["Route emails and draft replies with AI", "Asigna correos y prepara respuestas con IA"],
    description: [
      "Identify incoming requests, assign them to the right team, prepare replies and track what is pending.",
      "Identifica las consultas, asígnalas al equipo adecuado, prepara respuestas y controla las pendientes.",
    ],
  },
];

export function homepageContent(lang: Lang) {
  const es = lang === "es";
  const t = (pair: LocalizedText) => pair[es ? 1 : 0];
  const c = copy(lang);
  const m = marketingContent(lang);
  const contact: Action = {
    label: es ? "Cuéntanos tu proceso" : "Tell us about your process",
    href: "#contact",
  };
  const route = (path: string) => `/${lang}${path}`;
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
    { path: "/industries/manufacturing#competency", linkLabel: ["Explore skills and training", "Ver formación y competencias"] },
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
        ? "Una plataforma de automatización de procesos para pymes. Convierte solicitudes en borradores de oferta, detecta errores en facturas y digitaliza inspecciones. Tu equipo mantiene el control."
        : "One business process automation platform for SMEs. Turn customer emails into quotation drafts, flag invoice errors and capture inspections digitally. Your team stays in control.",
      illustration: illustration("quotation", lang),
      visualGradient: "blue-navy" as const,
      actions: [
        contact,
        {
          label: es ? "Ver cómo funciona" : "See how it works",
          href: "#teams",
        },
      ],
    },
    solutions: {
      title: es
        ? "Envía ofertas más rápido, detecta errores y reduce el papeleo."
        : "Get quotes out faster, catch errors and cut paperwork.",
      description: es
        ? "Automatiza las tareas diarias de ventas, finanzas y operaciones, desde los correos entrantes hasta las órdenes de producción."
        : "Automate everyday tasks across sales, finance and operations, from incoming emails to shop floor work orders.",
      items: [solutions[0], solutions[7], ...solutions.slice(1, 7)].map((entry) => ({
        title: t(entry.title),
        description: t(entry.description),
        link: explore(entry.path, t(entry.linkLabel)),
      })),
    },
    statement: { ...m.statement, actions: [m.statement.actions[0], { ...m.statement.actions[1], href: "#teams" }] },
    showcase: {
      title: es ? "Tus procesos de negocio, en un solo lugar." : "Your business processes, all in one place.",
      description: es ? "Una plataforma para ventas, compras, formación y competencias, control horario, gestión de proyectos y operaciones. Descubre cómo funciona en toda tu empresa." : "One platform for sales, procurement, training and competencies, time and attendance, project management and operations. See how it works across your business.",
      tabs: m.tabs.map((tab, i) => ({
        ...tab,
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
      items: m.modes,
    },
    faq: m.faqs.general,
    cta: {
      title: es
        ? "Empieza por un proceso. Mejora el resto a tu ritmo."
        : "Start with one process. Improve the rest at your pace.",
      description: es
        ? "Cuéntanos dónde pierde tiempo tu equipo. Exploramos qué se puede automatizar y qué decisiones deben seguir en manos de las personas."
        : "Show us where your team loses time. We’ll explore what can be automated and which decisions should stay with your people.",
      illustration: illustration("quotation", lang),
      actions: [
        contact,
        {
          label: es ? "Ver demostraciones" : "Watch demonstrations",
          href: route("/demos"),
        },
      ],
    },
    contact: {
      title: es ? "Hablemos de tu empresa." : "Let's talk about your business.",
      description: c.contactDescription,
      labels: c.contactLabels,
    },
  };
}
