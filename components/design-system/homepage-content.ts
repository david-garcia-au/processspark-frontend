import { brHome } from "./br-home";
import { mxHome } from "./mx-pages";
// Proposed homepage content. Keep copy independent of Storybook and layout.
import { isSpanish } from "@/lib/i18n/config";
import { createElement } from "react";
import { copy, type Lang } from "./examples";
import { marketingContent } from "./marketing-content";
import { quotesDemo } from "@/lib/quotes-demo";
import { scene, StoryScene, type Story } from "./story-scene";
import { isUS } from "@/lib/i18n/config";
import { toUS } from "@/lib/i18n/us";
import { siteRoute } from "./architecture";
import { translator } from "./solution-pages/kit";
import { withUsHome } from "./us-pages";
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

/** One story per team, in tab order. Quote, inspection, quality and shop-floor
 * details match the interactive demos. */
function teamStories(lang: Lang): Story[] {
  const t = translator(lang);
  const { draft, company } = quotesDemo[lang];
  const total = draft.totals[draft.totals.length - 1].value;
  return [
    scene(["Anna", company, "mail"],
      [t("Draft quote", "Borrador de oferta"), [t("Quantity", "Cantidad"), draft.line.qty, "info"], [t("List price", "Precio de tarifa"), draft.line.list, "info"], [t("Her discount", "Su descuento"), draft.line.discount, "info"]],
      [total, t("Matt checks it, then sends it.", "Matt lo revisa y lo envía."), "neutral"],
      "matt", t("We need *40 stainless ball valves, DN50*. What’s your *best price*?", "Necesitamos *40 válvulas de bola inox DN50*. ¿Cuál es vuestro *mejor precio*?")),
    scene(["Aquaflow Parts", t("invoice AQ-21044", "factura AQ-21044"), "document"],
      [t("Compared with your order", "Comparada con tu pedido"), [t("Ordered", "Pedido"), t("6 at A$310", "6 a 310 €"), "info"], [t("Received", "Recibido"), "6", "success"], [t("Billed", "Facturado"), t("6 at A$340", "6 a 340 €"), "attention"]],
      [t("A$180 too much", "180 € de más"), t("Marta asks before she pays.", "Marta pregunta antes de pagar."), "attention"],
      "marta", t("Six sets of pump seals at *A$340 each*.", "Seis juegos de juntas a *340 € cada uno*.")),
    scene(["Maria", t("quality", "calidad"), "document"],
      ["NCR-0587", [t("Part", "Pieza"), t("VB-50 valve body", "Cuerpo de válvula VB-50"), "info"], [t("Risk", "Riesgo"), t("Leak", "Fuga"), "attention"], [t("Held for testing", "Retenidas para prueba"), t("Last 40 bodies", "Últimos 40 cuerpos"), "attention"]],
      [t("Production finds the cause", "Producción busca la causa"), t("Due 28 November.", "Antes del 28 de noviembre."), "attention"],
      "zoe", t("There’s a *scratch on the sealing face*. *Two in a row*.", "Hay un *arañazo en la superficie de cierre*. *Dos seguidas*.")),
    scene([t("Harbour Water", "Harbour Water"), t("on the phone", "por teléfono"), "workflow"],
      [t("Job for 6 pump skids", "Orden de 6 equipos de bombeo"), [t("Finished", "Terminados"), "3", "success"], [t("On the bench", "En el puesto"), "2", "info"], [t("On hold", "Retenido"), "1", "attention"]],
      [t("One unit needs a decision", "Un equipo espera decisión"), t("Ben can answer without walking the floor.", "Ben responde sin recorrer el taller."), "attention"],
      "matt", t("When will *our pumps* be ready?", "¿Cuándo estarán *nuestras bombas*?")),
    scene(["John", t("TR-200 press inspection", "inspección de la prensa TR-200"), "document"],
      [t("In the office two minutes later", "En la oficina dos minutos después"), [t("Site", "Ubicación"), t("Plant 2, line 3", "Planta 2, línea 3"), "info"], [t("Emergency stop", "Parada de emergencia"), t("Works", "Funciona"), "success"], [t("Guards secure", "Protecciones firmes"), "No", "attention"]],
      [t("Repair job raised", "Trabajo de reparación creado"), t("No paper to type in later.", "Sin papel que pasar después."), "success"],
      "john", t("*Light curtain bracket loose* on the *left side*.", "*Soporte de la barrera óptica suelto* en el *lado izquierdo*.")),
    scene([company, t("by email", "por correo"), "mail"],
      [t("What AI found", "Lo que ha visto la IA"), [t("About", "Asunto"), t("Order PO-4471", "Pedido PO-4471"), "info"], [t("Kind", "Tipo"), t("Urgent question", "Consulta urgente"), "attention"], [t("Answered", "Respondida"), t("Not yet", "Todavía no"), "attention"]],
      [t("Matt has been told", "Matt ya está avisado"), t("It stays on the list until he replies.", "Sigue en la lista hasta que responda."), "attention"],
      "matt", t("*Where’s our order?* The shutdown starts *on Friday*.", "*¿Dónde está nuestro pedido?* La parada empieza *el viernes*.")),
    scene(["Dylan", t("assembly bench 1", "banco de montaje 1"), "workflow"],
      [t("Fit motor", "Montar motor"), [t("Needs", "Exige"), t("Torque, level 3", "Par, nivel 3"), "info"], [t("Dylan has", "Dylan tiene"), t("Level 1", "Nivel 1"), "attention"], [t("Zoe has", "Zoe tiene"), t("Level 3", "Nivel 3"), "success"]],
      [t("Zoe takes this step", "Zoe hace este paso"), t("It won’t open for Dylan yet.", "Para Dylan todavía no se abre."), "success"],
      "zoe", t("*I’ll fit the motor*. It *can’t be that hard*.", "*Yo monto el motor*. *No será tan difícil*.")),
  ];
}

export type HomepageContent = ReturnType<typeof sharedHomepage>;

export function homepageContent(lang: Lang): HomepageContent {
  const page = sharedHomepage(lang);
  return lang === "pt-br" ? brHome(page) : lang === "es-mx" ? mxHome(page) : isUS(lang) ? withUsHome(toUS(page)) : page;
}

function sharedHomepage(lang: Lang) {
  const es = isSpanish(lang);
  const t = (pair: LocalizedText) => pair[es ? 1 : 0];
  const c = copy(lang);
  const m = marketingContent(lang);
  const stories = teamStories(lang);
  const [contact, demo] = c.actions;
  const route = (path: string) => siteRoute(lang, path);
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
        : "An AI business process automation platform for small and medium-sized enterprises (SMEs). Automate repetitive tasks and keep your team in control.",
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
        ...(i === 0 ? { title: es ? "Convierte correos de clientes en ofertas para revisar." : "Turn customer emails into quotes you can review." } : {}),
        ...(i === 5 ? {
          title: es ? "Que ningún correo de un cliente quede sin respuesta." : "Make sure every customer email gets an answer.",
          description: es ? "La IA identifica de qué trata cada mensaje, avisa a la persona adecuada y lo anota. Ves cuáles siguen esperando." : "AI works out what each message is about, alerts the right person and logs it. You can see which ones are still waiting.",
        } : {}),
        illustration: undefined,
        visual: createElement(StoryScene, { story: stories[i] }),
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
        ? "Trabajamos desde España y Australia. Cuéntanos dónde pierde tiempo tu equipo. Exploramos qué se puede automatizar y qué decisiones deben seguir en manos de las personas."
        : "We work from Australia and Spain. Show us where your team loses time. We’ll explore what can be automated and which decisions should stay with your people.",
    },
    contact: {
      title: es ? "Hablemos de tu empresa." : "Let's talk about your business.",
      description: es
        ? `Trabajamos desde España y Australia. ${c.contactDescription}`
        : `We work from Australia and Spain. ${c.contactDescription}`,
      labels: c.contactLabels,
    },
  };
}
