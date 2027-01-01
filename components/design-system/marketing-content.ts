/** Candidate marketing content, independent of Storybook. Reuse these objects on
 * the real website after approval. Links are preview anchors for now. */
import { isSpanish } from "@/lib/i18n/config";
import { illustration } from "./illustration-content";
import type { IllustrationOverviewData } from "./product-illustration";
import { isUS } from "@/lib/i18n/config";
import { toUS } from "@/lib/i18n/us";
import { copy, type Lang } from "./examples";
import type { Action, CardItem, ShowcaseTab } from "./sections";

export function homeOverview(lang: Lang): IllustrationOverviewData {
  const es = isSpanish(lang);
  const invoice = illustration("invoice", lang);
  return {
    panels: [
      illustration("quotation", lang).panel,
      illustration("production", lang).panel,
    ],
    outcome: {
      ...invoice.outcome,
      title: es ? "Discrepancia en factura detectada" : "Invoice discrepancy flagged",
    },
  };
}

export function marketingContent(lang: Lang) {
  const content = sharedContent(lang);
  return isUS(lang) ? toUS(content) : content;
}

function sharedContent(lang: Lang) {
  const es = isSpanish(lang);
  const c = copy(lang);
  const contact = c.actions[0];
  const ctaActions = c.actions;
  const explore: Action = {
    label: es
      ? "Explorar automatización de ofertas"
      : "Explore quotation automation",
    href: "#demo",
  };
  const quote = {
    title: es
      ? "Convierte correos de clientes en ofertas listas para revisar."
      : "Turn customer emails into ready-to-review quotations.",
    description: es
      ? "La IA extrae productos y cantidades de las solicitudes, utiliza los precios de tu catálogo y prepara el borrador. Tu equipo lo revisa antes de enviarlo."
      : "AI extracts products and quantities from incoming requests, uses your catalogue prices and prepares the draft. Your sales team reviews it before sending.",
    illustration: illustration("quotation", lang),
    actions: [explore],
  };
  const tabs: ShowcaseTab[] = [
    { label: es ? "Ventas" : "Sales", ...quote, gradient: "blue" },
    ...c.tabs.slice(1).map((tab, i) => ({
      ...tab,
      label: i === 0 && !es ? "Procurement" : tab.label,
      image: undefined,
      gradient: (["soft-navy", "blue-grey", "blue", "soft-navy"] as const)[i],
      gradientDirection: i >= 2 ? "reverse" as const : undefined,
      illustration: illustration(
        (["invoice", "quality", "production", "paperwork"] as const)[i],
        lang,
      ),
      actions: [
        { label: es ? "Ver solución" : "Explore solution", href: "#demo" },
      ],
    })),
    {
      label: es ? "Atención al cliente" : "Customer service",
      title: es ? "Clasifica correos, prepara respuestas y controla las solicitudes." : "Route emails, draft replies and track unanswered requests.",
      description: es ? "La IA identifica el motivo, asigna el correo al equipo adecuado y prepara una respuesta con el conocimiento interno. Consulta qué solicitudes están respondidas o pendientes." : "AI identifies each enquiry, routes it to the right team and prepares a draft using your internal knowledge base. See which requests have been answered and which still need action.",
      illustration: illustration("email", lang),
      gradient: "blue-grey",
      gradientDirection: "reverse",
      actions: [{ label: es ? "Ver solución" : "Explore solution", href: "#demo" }],
    },
    {
      label: es ? "Formación" : "Training",
      title: es ? "Asegúrate de que cada operario tiene la formación necesaria." : "Ensure operators have the right skills before work begins.",
      description: es
        ? "Registra la formación y las competencias, define los niveles requeridos por operación y bloquea el inicio de tareas cuando falte una cualificación."
        : "Track training and competencies, define the skills required for each operation and prevent work from starting when a qualification is missing.",
      illustration: illustration("training", lang),
      gradient: "blue-grey",
      gradientDirection: "vertical",
      actions: [{ label: es ? "Ver control de competencias" : "Explore skills and training", href: "#demo" }],
    },
  ];
  const contextualTabs: ShowcaseTab[] = [
    {
      ...tabs[3],
      label: es ? "Responsables de producción" : "Production managers",
      photo: {
        src: "/images/demo-john.webp",
        alt: es
          ? "Responsable de producción con tableta en el taller"
          : "Production manager with a tablet on the shop floor",
      },
    },
    {
      ...tabs[2],
      label: es ? "Responsables de calidad" : "Quality managers",
      photo: {
        src: "/images/demo-maria.webp",
        alt: es
          ? "Técnica comprobando información en una tableta"
          : "Quality technician reviewing information on a tablet",
      },
    },
    {
      ...tabs[4],
      label: es ? "Equipos de operaciones" : "Operations teams",
      photo: {
        src: "/images/warehouse-manager.webp",
        alt: es
          ? "Responsable de almacén con formulario en papel"
          : "Warehouse manager with a paper form",
      },
    },
  ];
  const responsibilityLabels = es
    ? ["Configuración de la plataforma", "Migración de datos", "Puesta en marcha y orientación"]
    : ["Platform configuration", "Data migration", "Rollout & guidance"];
  const ownership = [
    { owner: es ? "Tu equipo" : "Your team", tone: "team" },
    { owner: es ? "Ambos equipos" : "Together", tone: "shared" },
    { owner: "ProcessSpark", tone: "processspark" },
  ] as const;
  const modes = c.implementation.map((mode, i): CardItem => ({
    ...mode,
    responsibilities: responsibilityLabels.map(label => ({ label, ...ownership[i] })),
  }));
  return {
    quote,
    contact,
    ctaActions,
    statement: {
      title: es ? "Has construido tu empresa." : "You’ve built the business.",
      accent: es ? "Hagamos más fácil el trabajo del día a día." : "Let’s make the everyday work easier.",
      description: es
        ? "Nuestra experiencia abarca la fabricación, la ingeniería de procesos y la tecnología. Partimos de tu problema de negocio para identificar dónde puede aportar valor la automatización."
        : "Our experience spans manufacturing, process engineering and IT. We start with your business problem, then identify where automation can make a practical difference.",
      actions: ctaActions,
    },
    gradientHero: {
      title: es
        ? "Menos papeleo. Más tiempo para tu empresa."
        : "Less paperwork. More time for your business.",
      description: es
        ? "Convierte formularios en papel en registros digitales, extrae datos de documentos y simplifica las tareas repetitivas de tu equipo."
        : "Turn paper forms into digital records, extract information from documents and simplify repetitive tasks for your team.",
      illustration: illustration("paperwork", lang),
      actions: ctaActions,
    },
    faqs: {
      general: {
        title: c.faqTitle,
        description: c.faqDescription,
        items: [
          {
            question: es ? "¿Qué es la automatización de procesos empresariales?" : "What is business process automation?",
            answer: es
              ? "Consiste en utilizar software para reducir el trabajo manual en tareas repetitivas, como recopilar datos, preparar documentos, asignar solicitudes y gestionar aprobaciones."
              : "Business process automation uses software to reduce manual work in recurring tasks such as collecting data, preparing documents, routing requests and managing approvals.",
          },
          {
            question: es ? "¿Qué diferencia hay entre la automatización con IA y los flujos de trabajo tradicionales?" : "How does AI automation differ from traditional workflow automation?",
            answer: es
              ? "Los flujos tradicionales siguen reglas definidas. La IA puede interpretar correos y documentos, clasificar solicitudes o preparar borradores. Ambas tecnologías pueden combinarse, manteniendo las decisiones importantes bajo supervisión humana."
              : "Traditional workflows follow defined rules. AI can interpret emails and documents, classify enquiries or prepare drafts. The two approaches can work together while keeping important decisions under human review.",
          },
          {
            question: es ? "¿Está ProcessSpark pensado para pymes?" : "Is ProcessSpark for small and medium-sized enterprises (SMEs)?",
            answer: es
              ? "Sí. Está pensado para pymes que quieren automatizar tareas sin cambiar todos sus procesos a la vez. Puedes empezar por uno y ampliar cuando lo necesites."
              : "Yes. It’s designed for SMEs that want to automate work without changing every process at once. Start with one and add more when you need them.",
          },
          ...c.faq,
          {
            question: es ? "¿Podemos mantener las aprobaciones manuales?" : "Can our team keep control of approvals?",
            answer: es ? "Podemos configurar flujos que remitan las decisiones y las excepciones a las personas responsables, en lugar de automatizar todas las decisiones." : "Workflows can route decisions and exceptions to the people responsible for reviewing them, rather than automating every decision.",
          },
          {
            question: es ? "¿Cómo decidimos qué automatizar primero?" : "How do we decide what to automate first?",
            answer: es ? "Revisamos las tareas repetitivas, el volumen de trabajo y las incidencias. Así podemos identificar dónde tiene más sentido empezar y qué resultados conviene medir." : "Start by reviewing repetitive tasks, workload and recurring issues. This helps identify where automation makes sense and which outcomes to measure.",
          },
        ],
      },
      quotation: {
        title: es ? "Preguntas sobre la automatización de ofertas" : "Questions about quotation automation",
        description: es ? "Cómo puede funcionar la automatización de ofertas en tu empresa." : "How quotation automation can fit your business.",
        items: es ? [
          { question: "¿Puede leer las solicitudes de oferta de los clientes?", answer: "La solución puede extraer productos, cantidades y otros datos de las solicitudes recibidas y utilizarlos para preparar un borrador de oferta." },
          { question: "¿Cómo se utilizan nuestros precios?", answer: "La configuración puede utilizar los datos del catálogo para preparar la oferta. Conviene revisar la estructura de precios, las excepciones y las reglas comerciales antes de implantarla." },
          { question: "¿Se envían las ofertas automáticamente?", answer: "El flujo puede preparar un borrador para que tu equipo revise los productos, los precios y las condiciones antes de enviarlo." },
          { question: "¿Puede conectarse con nuestro software actual?", answer: "Evaluamos las herramientas y las opciones de integración disponibles antes de recomendar cómo conectarlas." },
        ] : [
          { question: "Can it read customer requests for quotations?", answer: "The solution can extract products, quantities and other information from incoming requests and use it to prepare a quotation draft." },
          { question: "How does it use our prices?", answer: "The configuration can use catalogue data to prepare the quote. Pricing structures, exceptions and commercial rules should be reviewed before implementation." },
          { question: "Are quotations sent automatically?", answer: "The workflow can prepare a draft so your team can review products, pricing and terms before sending it." },
          { question: "Can it connect to our existing software?", answer: "We assess your tools and available integration options before recommending how to connect them." },
        ],
      },
    },
    industryPeople: {
      title: es ? "¿Sigue dependiendo tu fábrica del papel?" : "Is paperwork slowing down your factory?",
      description: es
        ? "Los registros manuales dificultan el seguimiento de las órdenes, las incidencias de calidad y las inspecciones."
        : "Manual records make it harder to keep track of work orders, quality issues and inspections.",
      introParagraphs: [
        es
          ? "Ayudamos a los equipos de producción, calidad y operaciones a digitalizar sus tareas diarias, manteniendo las decisiones en manos de las personas adecuadas."
          : "We help production, quality and operations teams digitise their daily work, while keeping decisions with the right people.",
      ],
      items: [
        {
          title: es ? "Equipos de producción" : "Production teams",
          subtitle: es ? "Visibilidad de las órdenes" : "Visibility of work orders",
          description: es ? "Consulta el avance de cada orden y registra los pasos del proceso sin tener que buscar hojas de trabajo en papel." : "See the progress of each work order and record process steps without searching through paper job sheets.",
          image: contextualTabs[0].photo,
          photoPosition: "center 42%",
        },
        {
          title: es ? "Equipos de calidad" : "Quality teams",
          subtitle: es ? "Seguimiento de incidencias" : "Follow issues through to resolution",
          description: es ? "Registra no conformidades, asigna acciones y consulta las comprobaciones realizadas en cada etapa." : "Record non-conformances, assign actions and review the checks performed at each stage.",
          image: contextualTabs[1].photo,
          photoPosition: "center 40%",
        },
        {
          title: es ? "Equipos de operaciones" : "Operations teams",
          subtitle: es ? "Inspecciones digitales" : "Digital inspections",
          description: es ? "Convierte formularios e inspecciones en registros consultables para que las personas responsables puedan revisar y hacer seguimiento." : "Turn forms and inspections into searchable records so the right people can review and follow up.",
          image: contextualTabs[2].photo,
          photoPosition: "center 40%",
        },
      ] satisfies CardItem[],
    },
    relatedSolutions: {
      title: es ? "Sigue simplificando el trabajo de tu equipo." : "Simplify more of your everyday work.",
      description: es
        ? "Descubre otras soluciones que se adaptan a tus procesos."
        : "Explore more solutions that fit your business processes.",
      items: [
        {
          title: es ? "Automatización de ofertas" : "Quotation automation",
          description: es ? "Prepara ofertas listas para revisar a partir de las solicitudes de tus clientes." : "Turn customer enquiries into quotations ready for your team to review.",
          illustration: illustration("quotation", lang),
          backgroundPreset: "brand",
          link: { label: es ? "Ver solución" : "Explore solution", href: `/${lang}/solutions/quotes-rfqs` },
        },
        {
          title: es ? "Verificación de facturas" : "Supplier invoice checks",
          description: es ? "Detecta discrepancias en los importes antes de aprobar una factura." : "Flag discrepancies in invoice amounts before your team approves payment.",
          illustration: illustration("invoice", lang),
          backgroundPreset: "warm",
          link: { label: es ? "Ver solución" : "Explore solution", href: `/${lang}/solutions/invoice-bookkeeping` },
        },
        {
          title: es ? "Digitalización de documentos" : "Digital paperwork",
          description: es ? "Convierte formularios en papel en registros digitales que puedes consultar." : "Turn paper forms into digital records your team can search and review.",
          illustration: illustration("paperwork", lang),
          backgroundPreset: "cool",
          link: { label: es ? "Ver solución" : "Explore solution", href: `/${lang}/solutions/digitise-paperwork` },
        },
      ] satisfies CardItem[],
    },
    editorial: {
      title: es ? "Más tiempo para lo que importa." : "More time for the work that matters.",
      description: es
        ? "Reduce las tareas manuales sin perder el control de tus procesos."
        : "Reduce manual tasks while keeping your team in control.",
      items: [
        {
          title: es ? "Responde antes a tus clientes con ofertas listas para revisar." : "Respond sooner with quotations ready for your team to review.",
          illustration: illustration("quotation", lang),
        },
        {
          title: es ? "Detecta errores en las facturas antes de aprobarlas." : "Spot invoice errors before approving payments.",
          illustration: illustration("invoice", lang),
        },
        {
          title: es ? "Mantén las incidencias de calidad visibles hasta resolverlas." : "Keep quality issues visible until they are resolved.",
          illustration: illustration("quality", lang),
        },
      ] satisfies CardItem[],
    },
    overview: homeOverview(lang),
    tabsDescription: es
      ? "Descubre cómo podemos reducir el trabajo manual en cada área."
      : "See how we can reduce manual work across your teams.",
    rolesDescription: es
      ? "Información y procesos más claros para las personas que los gestionan."
      : "Give the people managing your business clearer information and processes.",
    implementationDescription: es
      ? "Elige quién lidera la implantación: tu equipo, ambos equipos o ProcessSpark."
      : "Choose who leads the implementation: your team, both teams together or ProcessSpark.",
    connected: {
      title: es
        ? "Conecta los procesos que hacen funcionar tu empresa."
        : "Connect the processes that keep your business moving.",
      description: es
        ? "Simplifica el trabajo diario de ventas, compras y operaciones con flujos adaptados a tu equipo."
        : "Simplify everyday sales, purchasing and operations with workflows built around your team.",
      items: [
        {
          title: es ? "De la solicitud a la oferta" : "From enquiry to quotation",
          description: es ? "Prepara borradores de ofertas a partir de solicitudes y datos del catálogo." : "Prepare quotation drafts from incoming enquiries and catalogue data.",
          illustration: illustration("quotation", lang),
        },
        {
          title: es ? "Revisa antes de aprobar" : "Check invoices before approval",
          description: es ? "Detecta discrepancias en los importes antes de aprobar una factura." : "Flag invoice amount discrepancies before your team approves them.",
          illustration: illustration("invoice", lang),
        },
        {
          title: es ? "Digitaliza las inspecciones" : "Digitise inspections and paperwork",
          description: es ? "Registra inspecciones y asigna el seguimiento sin depender del papel." : "Capture inspection records and assign follow-up without relying on paper.",
          illustration: illustration("paperwork", lang),
        },
      ] satisfies CardItem[],
    },
    tabs,
    contextualTabs,
    modes,
    tabsTitle: es
      ? "Simplifica el trabajo de toda tu empresa."
      : "Simplify work across your business.",
    rolesTitle: es
      ? "Ayuda a cada equipo a centrarse en lo importante."
      : "Help each team focus on the work that matters.",
    implementationTitle: c.implementationTitle,
    invoice: {
      title: c.invoiceTitle,
      description: c.invoiceDescription,
      illustration: illustration("invoice", lang),
      items: es
        ? [
            {
              title: "Lectura automática",
              description: "Extrae los datos de la factura.",
            },
            {
              title: "Comprobación de importes",
              description: "Detecta discrepancias antes de aprobar.",
            },
            {
              title: "Revisión de incidencias",
              description: "Centra la atención en las excepciones.",
            },
            {
              title: "Flujos de aprobación",
              description: "Mantén el control de cada decisión.",
            },
          ]
        : [
            {
              title: "Automatic extraction",
              description: "Read the key information from invoices.",
            },
            {
              title: "Amount validation",
              description: "Flag discrepancies before approval.",
            },
            {
              title: "Exception review",
              description: "Focus your attention on what needs checking.",
            },
            {
              title: "Approval workflows",
              description: "Keep your team in control of decisions.",
            },
          ],
      actions: [contact],
    },
    banner: {
      title: es
        ? "Empieza por un proceso. Mejora el resto a tu ritmo."
        : "Start with one process. Improve the rest at your pace.",
      description: es
        ? "Muéstranos dónde pierde tiempo tu equipo. Identificamos qué pasos se pueden simplificar y cuáles deben seguir bajo control humano."
        : "Show us where your team loses time. We’ll help identify what can be simplified and what should remain under human control.",
      illustration: illustration("paperwork", lang),
      actions: ctaActions,
    },
    grid: {
      title: es ? "¿Qué podemos automatizar?" : "What can we automate?",
      description: es
        ? "Empieza por los procesos que más tiempo le quitan a tu equipo."
        : "Start with the everyday processes that take time away from your team.",
      items: c.useCases.map((item) => ({
        ...item,
        link: {
          label: es ? "Ver solución" : "Explore solution",
          href: "#demo",
        },
      })),
    },
  };
}
