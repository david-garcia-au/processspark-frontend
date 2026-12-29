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
    linkLabel: ["Explore document search", "Ver búsqueda documental"],
    title: ["Find answers in manuals and contracts", "Encuentra respuestas en manuales y contratos"],
    description: [
      "Ask questions about manuals, procedures and contracts without searching every folder.",
      "Consulta manuales, procedimientos y contratos sin rebuscar en cada carpeta.",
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
    path: "/solutions/talk-to-your-data",
    linkLabel: ["Explore data tools", "Ver análisis de datos"],
    title: ["Ask questions about your business data", "Consulta los datos de tu empresa"],
    description: [
      "Explore business information and prepare reports without repetitive spreadsheet work.",
      "Consulta información empresarial y prepara informes sin repetir tareas en hojas de cálculo.",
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
    href: route(path),
  });
  const tabPaths = [
    solutions[0],
    solutions[1],
    solutions[3],
    solutions[5],
    solutions[2],
  ];
  const industryItems: CardItem[] = [
    {
      title: es ? "Fabricación" : "Manufacturing",
      description: es
        ? "Conecta ofertas, órdenes de producción, controles de calidad y registros del taller."
        : "Connect quotations, production jobs, quality checks and shop floor records.",
      image: {
        src: "/images/manufacturing/hero-production.webp",
        alt: es ? "Taller de fabricación" : "Manufacturing workshop",
      },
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
      image: {
        src: "/images/boiler-room.webp",
        alt: es ? "Sala de equipos industriales" : "Industrial equipment room",
      },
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
      image: {
        src: "/images/marta-finds-wrong-invoice.webp",
        alt: es
          ? "Personas revisando una factura"
          : "People reviewing an invoice",
      },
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
        ? "Automatización de procesos para pymes: convierte solicitudes en borradores de oferta, detecta errores en facturas y digitaliza inspecciones. Tu equipo mantiene el control."
        : "Business process automation for SMEs. Turn customer emails into quotation drafts, flag invoice errors and capture inspections digitally. Your team stays in control.",
      illustration: illustration("quotation", lang),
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
        ? "¿Qué podemos automatizar en tu empresa?"
        : "What can we automate for your business?",
      description: es
        ? "Empieza por las tareas que más tiempo quitan a tu equipo."
        : "Start with the tasks that consume the most time in your business.",
      items: solutions.map((entry) => ({
        title: t(entry.title),
        description: t(entry.description),
        link: explore(entry.path, t(entry.linkLabel)),
      })),
    },
    statement: { ...m.statement, actions: [m.statement.actions[0], { ...m.statement.actions[1], href: "#teams" }] },
    showcase: {
      title: es ? "Así funciona en tu empresa." : "See what automation does for your team.",
      description: es ? "De la solicitud del cliente al control de producción: descubre cada flujo." : "From customer enquiries to shop floor records, explore each workflow.",
      tabs: m.tabs.map((tab, i) => ({
        ...tab,
        actions: [explore(tabPaths[i].path, t(tabPaths[i].linkLabel))],
      })),
    },
    industries: {
      title: es ? "Soluciones para tu sector" : "Solutions for your industry",
      description: es
        ? "Automatiza procesos reales con herramientas adaptadas a la forma de trabajar de tu equipo."
        : "Automate real business processes with tools that fit the way your team works.",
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
      illustration: illustration("paperwork", lang),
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
