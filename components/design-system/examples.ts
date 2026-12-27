import type {
  Action,
  ImageAsset,
  CardItem,
  ShowcaseTab,
  ContactLabels,
  NavGroup,
} from "./sections";
export type Lang = "en" | "es";
const asset = (name: string, alt: string, caption?: string): ImageAsset => ({
  src: "/images/homepage-redesign/" + name + ".jpg",
  alt,
  caption,
});
export const visuals = {
  quote: asset(
    "ai-classification",
    "ProcessSpark email classification workflow",
  ),
  invoice: asset(
    "invoice-check",
    "ProcessSpark invoice totals and validation warning",
  ),
  order: asset(
    "order-check",
    "ProcessSpark purchase order price and catalogue exceptions",
  ),
  quality: asset("non-conformance", "ProcessSpark non-conformance record"),
  production: asset("production-job", "ProcessSpark manufacturing job"),
  forms: asset("digital-forms", "ProcessSpark digital form"),
  supplier: asset("supplier-documents", "ProcessSpark supplier documentation"),
  dashboard: asset("sales-dashboard", "ProcessSpark sales dashboard"),
};
const link = (label: string, href = "#solutions"): Action => ({ label, href });
export const english = {
  actions: [
    link("Book a free discovery call", "#contact"),
    link("See it in action", "#demo"),
  ],
  homeTitle: "AI and business process automation for SMEs.",
  homeAccent: "Less manual work. Better decisions. More control.",
  homeDescription:
    "Free your team from repetitive work. We bring AI, automation, data, cloud and web applications together to simplify the way your business works.",
  useCaseTitle: "What can we automate for your business?",
  useCases: [
    {
      title: "Customer enquiries and quotations",
      description:
        "Turn incoming emails and requests into quotations ready for your team to review.",
    },
    {
      title: "Supplier invoices and purchase orders",
      description:
        "Read invoices automatically, check them against purchase orders and flag discrepancies before payment.",
    },
    {
      title: "Purchasing and approval processes",
      description:
        "Send requests to the right people, remind them when action is needed and keep a record of every decision.",
    },
    {
      title: "Paperwork and inspections",
      description:
        "Replace paper forms, spreadsheets and manual inspections with digital records and automatic notifications.",
    },
    {
      title: "Information and documentation",
      description:
        "Find answers in contracts, technical manuals and company procedures without searching through folders.",
    },
    {
      title: "Quality and corrective actions",
      description:
        "Record quality issues, assign responsibilities and track actions until they are resolved.",
    },
    {
      title: "Systems and data integration",
      description:
        "Connect your existing software so information flows between systems without copying and pasting.",
    },
    {
      title: "Reports and dashboards",
      description:
        "Generate reports automatically and give your team access to up-to-date business information.",
    },
  ] as CardItem[],
  implementationTitle: "Get started your way.",
  implementation: [
    {
      title: "Build it yourself.",
      description:
        "Create and configure your own forms, workflows and business rules.",
    },
    {
      title: "Build it with us.",
      description:
        "Configure the solution with practical guidance from our engineering team.",
    },
    {
      title: "We build it for you.",
      description:
        "We explore your process, design the solution and implement it with you.",
    },
  ] as CardItem[],
  tabsTitle: "Improve processes across your business.",
  tabs: [
    {
      label: "Sales",
      title: "Protect your margins before accepting an order.",
      description:
        "Compare customer purchase orders with your catalogue and flag price differences or unmatched products before review.",
      image: visuals.order,
    },
    {
      label: "Purchasing",
      title: "Catch invoice errors before you pay.",
      description:
        "Check supplier invoice totals and bring unusual items to the attention of your finance team.",
      image: visuals.invoice,
    },
    {
      label: "Quality",
      title: "Resolve quality issues and track actions.",
      description:
        "Capture non-conformances in a digital record and follow up on corrective actions.",
      image: visuals.quality,
    },
    {
      label: "Production",
      title: "Know what is happening on the shop floor.",
      description: "Track production jobs and make work progress visible.",
      image: visuals.production,
    },
    {
      label: "Paperwork",
      title: "Leave the paperwork behind.",
      description:
        "Capture information in digital forms rather than re-entering it later.",
      image: visuals.forms,
    },
  ] as ShowcaseTab[],
  pillarsTitle: "The technology behind better business processes.",
  pillars: [
    {
      title: "Artificial intelligence",
      description:
        "Put AI to work on everyday tasks, documents and business knowledge.",
    },
    {
      title: "Automation",
      description:
        "Connect tasks, decisions and approvals so work keeps moving.",
    },
    {
      title: "Data and analytics",
      description:
        "Turn business information into meaningful reports and insights.",
    },
    {
      title: "Cloud",
      description:
        "Explore infrastructure and integration options suited to your business.",
    },
    {
      title: "Web applications",
      description: "Build applications that support the way your team works.",
    },
  ] as CardItem[],
  industryTitle: "Solutions for your industry",
  industries: [
    {
      title: "Manufacturing",
      description: "Connect production, quality, sales and procurement.",
      image: {
        src: "/images/manufacturing/hero-production.webp",
        alt: "Manufacturing workshop",
      },
      link: link("Explore manufacturing", "#demo"),
    },
    {
      title: "Equipment maintenance",
      description: "Simplify inspections, defects and maintenance work.",
      image: {
        src: "/images/industrial-pump.webp",
        alt: "Industrial pump equipment",
      },
      link: link("Explore maintenance", "#demo"),
    },
  ] as CardItem[],
  invoiceTitle: "Catch invoice errors before you pay.",
  invoiceDescription:
    "Automate supplier invoice processing, check amounts and route exceptions for your team to review.",
  invoiceBullets: [
    "Flag invoice totals that do not add up",
    "Identify exceptions that need investigation",
    "Keep your team in control of approval",
  ],
  invoiceCapabilities: [
    {
      title: "Invoice data extraction",
      description:
        "Read invoice documents and capture the information needed for review.",
    },
    {
      title: "Purchase order matching",
      description: "Compare invoices with purchase order details.",
    },
    {
      title: "Validation and exceptions",
      description: "Highlight discrepancies that need your attention.",
    },
    {
      title: "Duplicate detection",
      description: "Flag potential duplicates before approval.",
    },
    {
      title: "Line-item coding",
      description: "Classify invoice line items for review.",
    },
    {
      title: "Approval workflows",
      description: "Route invoices to the people responsible for decisions.",
    },
  ] as CardItem[],
  stepsTitle: "Start with one process.",
  steps: [
    {
      title: "Understand the problem",
      description:
        "Identify recurring work and what a better outcome would look like.",
    },
    {
      title: "Configure the solution",
      description: "Choose suitable forms, rules and automation steps.",
    },
    {
      title: "Review and improve",
      description: "Test the process with your team before expanding it.",
    },
  ] as CardItem[],
  trustTitle: "Keep your team in control.",
  trust: [
    {
      title: "Human review",
      description: "Review flagged exceptions and proposed actions.",
    },
    {
      title: "Traceable decisions",
      description: "Understand the records behind your process.",
    },
    {
      title: "Access by role",
      description: "Discuss the permissions and controls your business needs.",
    },
  ] as CardItem[],
  faqTitle: "Frequently asked questions",
  faq: [
    {
      question: "Can we start with just one process?",
      answer:
        "Yes. We recommend starting with one recurring business problem and agreeing how to measure the improvement.",
    },
    {
      question: "Do we need to replace our existing systems?",
      answer:
        "We can assess the systems you use and the available integration options before recommending a solution.",
    },
    {
      question: "Can you configure it for us?",
      answer:
        "We offer self-service, guided and managed implementation options.",
    },
  ],
  ctaTitle: "You've built the business.",
  ctaAccent: "Let's make everyday work easier.",
  ctaDescription:
    "Bring us one recurring problem. Let's explore where automation could make a practical difference.",
  contactTitle: "Find your first win.",
  contactDescription:
    "Where is repeated work costing you time, margin or opportunities? Tell us about one example.",
  contactLabels: {
    name: "Your name",
    email: "Work email",
    company: "Company",
    challenge: "What would you like to improve?",
    submit: "Let's talk",
    confirmation: "Preview complete. No information was sent.",
    preview: "Design preview — this form does not send information.",
  } as ContactLabels,
  nav: {
    platform: "Platform",
    services: "Services",
    solutions: "Solutions",
    resources: "Resources",
    about: "About",
    pricing: "Pricing",
    call: "Book a call",
    byNeed: "By business need",
    byIndustry: "By industry",
    sales: "Sales & customer service",
    purchasing: "Finance & procurement",
    operations: "Manufacturing & quality",
    people: "People & knowledge",
  },
};
export const spanish: typeof english = {
  actions: [
    link("Reserva una llamada gratuita", "#contact"),
    link("Ver cómo funciona", "#demo"),
  ],
  homeTitle: "IA y automatización de procesos para pymes.",
  homeAccent: "Menos trabajo manual. Mejores decisiones. Más control.",
  homeDescription:
    "Libera a tu equipo de tareas repetitivas. Combinamos IA, automatización, datos, cloud y aplicaciones web para simplificar tu forma de trabajar.",
  useCaseTitle: "¿Qué podemos automatizar en tu empresa?",
  useCases: [
    {
      title: "Consultas y presupuestos de clientes",
      description:
        "Convierte los correos y solicitudes de tus clientes en presupuestos listos para revisar.",
    },
    {
      title: "Facturas de proveedores y pedidos",
      description:
        "Lee facturas automáticamente, compáralas con tus pedidos y detecta diferencias antes de pagar.",
    },
    {
      title: "Compras y aprobaciones",
      description:
        "Envía solicitudes a las personas adecuadas, avisa cuando tengan que actuar y registra las decisiones.",
    },
    {
      title: "Papeleo e inspecciones",
      description:
        "Sustituye formularios en papel y hojas de cálculo por registros digitales y avisos automáticos.",
    },
    {
      title: "Información y documentación",
      description:
        "Encuentra respuestas en contratos, manuales y procedimientos sin buscar por carpetas.",
    },
    {
      title: "Calidad y acciones correctivas",
      description:
        "Registra incidencias, asigna responsables y sigue las acciones hasta su resolución.",
    },
    {
      title: "Integración de sistemas y datos",
      description:
        "Conecta tus sistemas para que la información fluya sin copiar y pegar.",
    },
    {
      title: "Informes y cuadros de mando",
      description:
        "Genera informes automáticamente y consulta información actualizada.",
    },
  ],
  implementationTitle: "Empieza como prefieras.",
  implementation: [
    {
      title: "Configúralo tú.",
      description: "Crea tus propios formularios, flujos y reglas.",
    },
    {
      title: "Lo hacemos contigo.",
      description:
        "Configura tu solución con el apoyo de nuestro equipo de ingeniería.",
    },
    {
      title: "Lo hacemos por ti.",
      description: "Analizamos, diseñamos e implantamos la solución contigo.",
    },
  ],
  tabsTitle: "Mejora los procesos de toda tu empresa.",
  tabs: [
    {
      label: "Ventas",
      title: "Protege tu margen antes de aceptar un pedido.",
      description:
        "Compara los pedidos con tu catálogo y detecta errores de precio o productos sin identificar.",
      image: { ...visuals.order, alt: "Diferencias de precio en un pedido" },
    },
    {
      label: "Compras",
      title: "Detecta errores antes de pagar.",
      description:
        "Comprueba los importes de las facturas y avisa a tu equipo cuando haya diferencias.",
      image: { ...visuals.invoice, alt: "Aviso de validación de factura" },
    },
    {
      label: "Calidad",
      title: "Resuelve las incidencias de calidad.",
      description:
        "Registra no conformidades y realiza el seguimiento de acciones correctivas.",
      image: { ...visuals.quality, alt: "Registro de no conformidad" },
    },
    {
      label: "Producción",
      title: "Conoce el estado de tu planta.",
      description: "Consulta órdenes de producción y el avance del trabajo.",
      image: { ...visuals.production, alt: "Orden de producción" },
    },
    {
      label: "Papeleo",
      title: "Deja atrás los formularios en papel.",
      description:
        "Recoge información en formularios digitales sin volver a introducir datos.",
      image: { ...visuals.forms, alt: "Formulario digital" },
    },
  ],
  pillarsTitle: "La tecnología que mejora tus procesos.",
  pillars: [
    {
      title: "Inteligencia artificial",
      description: "Aplica IA a tareas, documentos y conocimiento.",
    },
    {
      title: "Automatización",
      description: "Conecta tareas, decisiones y aprobaciones.",
    },
    {
      title: "Datos y analítica",
      description: "Convierte la información en informes útiles.",
    },
    {
      title: "Cloud",
      description: "Evalúa opciones de infraestructura e integración.",
    },
    {
      title: "Aplicaciones web",
      description: "Crea aplicaciones adaptadas a tu forma de trabajar.",
    },
  ],
  industryTitle: "Soluciones para tu sector",
  industries: [
    {
      title: "Fabricación",
      description: "Conecta producción, calidad, ventas y compras.",
      image: {
        src: "/images/manufacturing/hero-production.webp",
        alt: "Taller industrial",
      },
      link: link("Ver fabricación", "#demo"),
    },
    {
      title: "Mantenimiento de equipos",
      description:
        "Simplifica inspecciones, incidencias y trabajos de mantenimiento.",
      image: { src: "/images/industrial-pump.webp", alt: "Bomba industrial" },
      link: link("Ver mantenimiento", "#demo"),
    },
  ],
  invoiceTitle: "Detecta errores en las facturas antes de pagar.",
  invoiceDescription:
    "Automatiza el procesamiento de facturas, verifica importes y envía las incidencias a tu equipo para su revisión.",
  invoiceBullets: [
    "Detecta importes que no cuadran",
    "Identifica incidencias que requieren revisión",
    "Mantén el control de las aprobaciones",
  ],
  invoiceCapabilities: [
    {
      title: "Extracción de datos",
      description: "Lee facturas y recoge los datos necesarios para revisar.",
    },
    {
      title: "Conciliación con pedidos",
      description: "Compara la factura con los datos del pedido.",
    },
    {
      title: "Validación e incidencias",
      description: "Resalta diferencias que requieren atención.",
    },
    {
      title: "Detección de duplicados",
      description: "Identifica posibles duplicados antes de aprobar.",
    },
    {
      title: "Clasificación de líneas",
      description: "Clasifica conceptos para su revisión.",
    },
    {
      title: "Flujos de aprobación",
      description: "Envía facturas a los responsables de aprobarlas.",
    },
  ],
  stepsTitle: "Empieza por un proceso.",
  steps: [
    {
      title: "Entender el problema",
      description: "Identifica las tareas repetitivas y el resultado deseado.",
    },
    {
      title: "Configurar la solución",
      description: "Define formularios, reglas y automatizaciones.",
    },
    {
      title: "Revisar y mejorar",
      description: "Prueba el proceso con tu equipo antes de ampliarlo.",
    },
  ],
  trustTitle: "Tu equipo mantiene el control.",
  trust: [
    {
      title: "Revisión humana",
      description: "Revisa incidencias y acciones propuestas.",
    },
    {
      title: "Decisiones trazables",
      description: "Consulta los registros del proceso.",
    },
    {
      title: "Acceso por rol",
      description: "Define los permisos y controles que necesita tu empresa.",
    },
  ],
  faqTitle: "Preguntas frecuentes",
  faq: [
    {
      question: "¿Podemos empezar con un solo proceso?",
      answer:
        "Sí. Recomendamos elegir un problema recurrente y acordar cómo medir la mejora.",
    },
    {
      question: "¿Debemos sustituir nuestros sistemas actuales?",
      answer:
        "Evaluamos tus herramientas y las opciones de integración antes de recomendar una solución.",
    },
    {
      question: "¿Podéis configurarlo por nosotros?",
      answer:
        "Ofrecemos opciones de autoservicio, acompañamiento e implantación gestionada.",
    },
  ],
  ctaTitle: "Has construido tu empresa.",
  ctaAccent: "Hagamos más fácil el día a día.",
  ctaDescription:
    "Cuéntanos un problema recurrente y exploremos cómo la automatización puede ayudarte.",
  contactTitle: "Encuentra tu primera mejora.",
  contactDescription:
    "¿Qué trabajo repetitivo te cuesta tiempo, margen u oportunidades? Cuéntanos un ejemplo.",
  contactLabels: {
    name: "Tu nombre",
    email: "Correo profesional",
    company: "Empresa",
    challenge: "¿Qué te gustaría mejorar?",
    submit: "Hablemos",
    confirmation: "Vista previa completada. No se han enviado datos.",
    preview: "Vista de diseño: este formulario no envía información.",
  },
  nav: {
    platform: "Plataforma",
    services: "Servicios",
    solutions: "Soluciones",
    resources: "Recursos",
    about: "Nosotros",
    pricing: "Precios",
    call: "Reserva una llamada",
    byNeed: "Por necesidad",
    byIndustry: "Por sector",
    sales: "Ventas y clientes",
    purchasing: "Finanzas y compras",
    operations: "Fabricación y calidad",
    people: "Personas y conocimiento",
  },
};
export const copy = (lang: Lang) => (lang === "es" ? spanish : english);
export function navigation(lang: Lang) {
  const c = copy(lang);
  const n = c.nav;
  const group = (
    label: string,
    items: CardItem[],
    href = "#demo",
  ): NavGroup => ({
    label,
    items: items.map((i) => ({
      title: i.title,
      description: i.description ?? "",
      href,
    })),
  });
  return [
    {
      label: n.platform,
      groups: [
        group(n.sales, [c.useCases[0], c.tabs[0]]),
        group(n.purchasing, [
          c.useCases[1],
          c.useCases[2],
          ...c.invoiceCapabilities.slice(0, 3),
        ]),
        group(n.operations, [c.tabs[2], c.tabs[3], c.useCases[3]]),
        group(n.people, [c.useCases[4], c.useCases[7]]),
      ],
    },
    {
      label: n.services,
      groups: [
        group(
          lang === "es" ? "Servicios tecnológicos" : "Technology services",
          c.pillars,
          "#services",
        ),
      ],
    },
    {
      label: n.solutions,
      groups: [
        group(n.byNeed, c.useCases, "#solutions"),
        group(n.byIndustry, c.industries, "#industries"),
      ],
    },
    {
      label: n.resources,
      groups: [
        group(
          lang === "es" ? "Recursos prácticos" : "Practical resources",
          [
            {
              title:
                lang === "es" ? "Artículos y guías" : "Articles and guides",
              description:
                lang === "es"
                  ? "Recursos para mejorar tus procesos."
                  : "Practical ideas for improving your processes.",
            },
          ],
          "#resources",
        ),
      ],
    },
    { label: n.about, href: "#implementation" },
  ];
}
