import type { CategoryId } from "@/lib/content";
import type { ProductId } from "@/lib/catalogue";
import type { ContentLocale } from "@/lib/i18n";

/**
 * Strings of the ad landing pages (/[lang]/lp/[product]). Product wording
 * (name, lead, covers, first step) comes from the catalogue, so only the page
 * furniture lives here. Spanish is a draft for native review.
 */
export const landingCopy = {
  en: {
    cta: "Book a free discovery call",
    formHeading: "Book a free discovery call",
    closeHeading: "Ready to see it on your own work?",
    ctaShort: "Book a call",
    note: "Free 15-minute call. No commitment.",
    seeDemo: "See it working",
    seeHow: "See how it works",
    heroListLabel: "What you get",
    whatHeading: "What it does",
    startHeading: "How we start",
    exampleLabel: "Example",
    contactHeading: "Tell us about your work",
    contactText:
      "Bring us one example and we will suggest a practical first step.",
    privacy: "Privacy Policy",
  },
  es: {
    cta: "Reserva una llamada gratuita",
    formHeading: "Reserva una llamada gratuita",
    closeHeading: "¿Quieres verlo con tu propio trabajo?",
    ctaShort: "Reserva una llamada",
    note: "Llamada gratuita de 15 minutos. Sin compromiso.",
    seeDemo: "Míralo en acción",
    seeHow: "Cómo funciona",
    heroListLabel: "Qué obtienes",
    whatHeading: "Qué hace",
    startHeading: "Cómo empezamos",
    exampleLabel: "Ejemplo",
    contactHeading: "Cuéntanos tu caso",
    contactText: "Tráenos un ejemplo y te sugeriremos un primer paso práctico.",
    privacy: "Política de privacidad",
  },
} satisfies Record<ContentLocale, Record<string, string>>;

/** Contact form category preselected for each product. */
export const landingCategory: Record<ProductId, CategoryId> = {
  "digitise-paperwork": "paperwork",
  "talk-to-your-data": "data-questions",
  "talk-to-your-documents": "document-answers",
  "employee-service-desk": "staff-questions",
  "customer-portal": "portals",
  "supplier-portal": "portals",
  "contractor-portal": "portals",
  "invoice-bookkeeping": "invoices",
  "estimating-bids": "quotes",
  "quotes-rfqs": "quotes",
  "sensors-iot": "monitoring",
};

/**
 * Benefit-led hero for the landing pages that have been redesigned. The
 * headline says only why the visitor should care; the sub-headline says who we
 * are and what we do. Products without an entry use the earlier layout.
 */
export type LandingHero = {
  headline: string;
  sub: string;
  cta: string;
  /** Short reassurances under the button. */
  ticks: string[];
  image: string;
  /** CSS object-position of the photo, to keep the person in frame. */
  position?: string;
  imageAlt: string;
  /** Sent as the message, since this form has no free-text box. */
  message: string;
};

export const landingHero: Partial<
  Record<ProductId, Record<ContentLocale, LandingHero>>
> = {
  "talk-to-your-documents": {
    en: {
      headline: "Stop searching through manuals. Just ask.",
      sub: "ProcessSpark turns your manuals, procedures and past job records into an assistant your team can ask in plain English. Every answer shows the page it came from.",
      cta: "Show me with my own documents",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with one set of your documents",
      ],
      image: "/images/demo-anna.webp",
      position: "34% 40%",
      imageAlt:
        "A service administrator smiling at her desk in a factory office",
      message:
        "Landing page request: Talk to Your Documents. Wants to see it with their own documents.",
    },
    es: {
      headline: "Deja de buscar en los manuales. Solo pregunta.",
      sub: "ProcessSpark convierte tus manuales, procedimientos e historial de trabajos en un asistente al que tu equipo pregunta en lenguaje normal. Cada respuesta indica la página de la que sale.",
      cta: "Quiero verlo con mis documentos",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con un solo conjunto de tus documentos",
      ],
      image: "/images/demo-anna.webp",
      position: "34% 40%",
      imageAlt:
        "Una administradora de servicio sonríe en su mesa en una oficina de fábrica",
      message:
        "Solicitud desde la landing: Talk to Your Documents. Quiere verlo con sus propios documentos.",
    },
  },
  "digitise-paperwork": {
    en: {
      headline: "Stop retyping paperwork. Capture it once.",
      sub: "ProcessSpark replaces paper forms with simple electronic forms, and reads the paper and PDFs that still arrive. Every record is checked, and anything unclear is flagged for a person to review.",
      cta: "Show me with my own forms",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with one form or one document type",
      ],
      image: "/images/demo-maria.webp",
      position: "28% 40%",
      imageAlt:
        "A quality inspector filling in a checklist on a tablet next to a machine",
      message:
        "Landing page request: Digitise Your Paperwork. Wants to see it with their own forms.",
    },
    es: {
      headline: "Deja de teclear papeles. Captúralos una vez.",
      sub: "ProcessSpark sustituye los formularios en papel por formularios electrónicos sencillos, y lee el papel y los PDF que siguen llegando. Cada registro se comprueba y lo que no está claro se marca para que lo revise una persona.",
      cta: "Quiero verlo con mis formularios",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con un solo formulario o tipo de documento",
      ],
      image: "/images/demo-maria.webp",
      position: "28% 40%",
      imageAlt:
        "Una inspectora de calidad rellena una lista de comprobación en una tableta junto a una máquina",
      message:
        "Solicitud desde la landing: Digitise Your Paperwork. Quiere verlo con sus propios formularios.",
    },
  },
  "talk-to-your-data": {
    en: {
      headline: "Get the numbers today, not when someone builds the report.",
      sub: "ProcessSpark lets you ask questions about your own data in plain English. Every answer shows where the figures came from, so you can trust it.",
      cta: "Show me with my own data",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with the questions your team asks most",
      ],
      image: "/images/demo-john.webp",
      position: "15% 40%",
      imageAlt: "A manager with a tablet in front of a production line",
      message:
        "Landing page request: Talk to Your Data. Wants to see it with their own data.",
    },
    es: {
      headline:
        "Consigue las cifras hoy, no cuando alguien prepare el informe.",
      sub: "ProcessSpark te permite preguntar por tus propios datos en lenguaje normal. Cada respuesta indica de dónde salen las cifras, para que puedas fiarte.",
      cta: "Quiero verlo con mis datos",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con las preguntas que más hace tu equipo",
      ],
      image: "/images/demo-john.webp",
      position: "15% 40%",
      imageAlt:
        "Un responsable con una tableta delante de una línea de producción",
      message:
        "Solicitud desde la landing: Talk to Your Data. Quiere verlo con sus propios datos.",
    },
  },
  "employee-service-desk": {
    en: {
      headline: "Give your managers their time back.",
      sub: "ProcessSpark answers the questions staff keep asking, from your own policies and procedures. Each answer cites its source, and anything it is unsure about goes to a person.",
      cta: "Show me with my own policies",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with one topic, such as HR policies",
      ],
      image: "/images/demo-john-home.webp",
      position: "65% 40%",
      imageAlt: "A father at home on the sofa with his sick child",
      message:
        "Landing page request: Employee Service Desk. Wants to see it with their own policies.",
    },
    es: {
      headline: "Devuelve su tiempo a tus responsables.",
      sub: "ProcessSpark responde a las preguntas que el personal repite una y otra vez, a partir de tus propias políticas y procedimientos. Cada respuesta cita su fuente, y lo que no tiene claro pasa a una persona.",
      cta: "Quiero verlo con mis políticas",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con un solo tema, como las políticas de RR. HH.",
      ],
      image: "/images/demo-john-home.webp",
      position: "65% 40%",
      imageAlt: "Un padre en casa en el sofá con su hijo enfermo",
      message:
        "Solicitud desde la landing: Employee Service Desk. Quiere verlo con sus propias políticas.",
    },
  },
  "customer-portal": {
    en: {
      headline: "Stop answering “where is my order?” all day.",
      sub: "ProcessSpark gives your customers a portal to check orders, ask questions and upload documents. The answers come from your own systems.",
      cta: "Show me a portal for my customers",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with one question, such as order status",
      ],
      image: "/images/demo-anna.webp",
      position: "34% 40%",
      imageAlt: "A customer service administrator smiling at her desk in a factory office",
      message:
        "Landing page request: Customer Portal. Wants to see it for their customers.",
    },
    es: {
      headline: "Deja de responder “¿dónde está mi pedido?” todo el día.",
      sub: "ProcessSpark ofrece a tus clientes un portal para consultar pedidos, hacer preguntas y subir documentos. Las respuestas salen de tus propios sistemas.",
      cta: "Quiero un portal para mis clientes",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con una sola consulta, como el estado del pedido",
      ],
      image: "/images/demo-anna.webp",
      position: "34% 40%",
      imageAlt: "Una administradora de atención al cliente sonríe en su mesa en una oficina de fábrica",
      message:
        "Solicitud desde la landing: Customer Portal. Quiere verlo para sus clientes.",
    },
  },
  "supplier-portal": {
    en: {
      headline: "Stop chasing suppliers about invoices.",
      sub: "ProcessSpark gives your suppliers a portal to check invoices and payments, see what is missing and upload it. The answers come from your own accounting system.",
      cta: "Show me a portal for my suppliers",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with invoice status for a few suppliers",
      ],
      image: "/images/demo-dispatch.webp",
      position: "30% 50%",
      imageAlt: "A forklift loading a delivery truck at a warehouse dock",
      message:
        "Landing page request: Supplier Portal. Wants to see it for their suppliers.",
    },
    es: {
      headline: "Deja de perseguir a tus proveedores por las facturas.",
      sub: "ProcessSpark ofrece a tus proveedores un portal para consultar facturas y pagos, ver qué falta y subirlo. Las respuestas salen de tu propio sistema de contabilidad.",
      cta: "Quiero un portal para mis proveedores",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con el estado de facturas de unos pocos proveedores",
      ],
      image: "/images/demo-dispatch.webp",
      position: "30% 50%",
      imageAlt:
        "Una carretilla elevadora cargando un camión en un muelle de almacén",
      message:
        "Solicitud desde la landing: Supplier Portal. Quiere verlo para sus proveedores.",
    },
  },
  "contractor-portal": {
    en: {
      headline: "Know who is cleared for site before they arrive.",
      sub: "ProcessSpark checks contractors’ insurance, licences and inductions, shows who is cleared and chases what is missing. Expiry reminders go out automatically.",
      cta: "Show me with my contractors",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with one document set on one site",
      ],
      image: "/images/demo-john.webp",
      position: "15% 40%",
      imageAlt: "A contractor in a hi-vis jacket with a tablet on site",
      message:
        "Landing page request: Contractor Portal. Wants to see it with their contractors.",
    },
    es: {
      headline: "Sabe quién está autorizado para entrar antes de que llegue.",
      sub: "ProcessSpark comprueba los seguros, licencias y formaciones de tus contratistas, muestra quién está autorizado y reclama lo que falta. Los avisos de caducidad salen solos.",
      cta: "Quiero verlo con mis contratistas",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con un solo conjunto de documentos en una obra",
      ],
      image: "/images/demo-john.webp",
      position: "15% 40%",
      imageAlt: "Un contratista con chaleco reflectante y una tableta en obra",
      message:
        "Solicitud desde la landing: Contractor Portal. Quiere verlo con sus contratistas.",
    },
  },
  "invoice-bookkeeping": {
    en: {
      headline: "Stop keying supplier invoices by hand.",
      sub: "ProcessSpark checks each supplier invoice against your orders and deliveries before it reaches the books. You approve a coded entry instead of typing one.",
      cta: "Show me with my own invoices",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with one supplier group or invoice type",
      ],
      image: "/images/demo-marta-done.webp",
      position: "65% 40%",
      imageAlt: "An accounts payable colleague smiling at her desk",
      message:
        "Landing page request: Invoice & Bookkeeping Automation. Wants to see it with their own invoices.",
    },
    es: {
      headline: "Deja de teclear a mano las facturas de proveedores.",
      sub: "ProcessSpark comprueba cada factura de proveedor con tus pedidos y entregas antes de que llegue a la contabilidad. Tú apruebas un asiento ya codificado en lugar de teclearlo.",
      cta: "Quiero verlo con mis facturas",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con un grupo de proveedores o un tipo de factura",
      ],
      image: "/images/demo-marta-done.webp",
      position: "65% 40%",
      imageAlt: "Una compañera de cuentas a pagar sonríe en su mesa",
      message:
        "Solicitud desde la landing: Invoice & Bookkeeping Automation. Quiere verlo con sus propias facturas.",
    },
  },
  "estimating-bids": {
    en: {
      headline: "Get a first-draft estimate in minutes, not days.",
      sub: "ProcessSpark builds a first draft from your past jobs. Your estimator reviews it and makes the call.",
      cta: "Show me with my past jobs",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with one job type, checked against your own figures",
      ],
      image: "/images/demo-matt.webp",
      position: "75% 40%",
      imageAlt: "An estimator working at a laptop in a bright office",
      message:
        "Landing page request: Estimating & Bid Automation. Wants to see it with their past jobs.",
    },
    es: {
      headline: "Consigue un primer presupuesto en minutos, no en días.",
      sub: "ProcessSpark prepara un primer borrador a partir de tus trabajos anteriores. Tu presupuestista lo revisa y decide.",
      cta: "Quiero verlo con mis trabajos anteriores",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con un tipo de trabajo, contrastado con tus cifras",
      ],
      image: "/images/demo-matt.webp",
      position: "75% 40%",
      imageAlt:
        "Un presupuestista trabaja con un portátil en una oficina luminosa",
      message:
        "Solicitud desde la landing: Estimating & Bid Automation. Quiere verlo con sus trabajos anteriores.",
    },
  },
  "quotes-rfqs": {
    en: {
      headline: "Win the order by quoting first.",
      sub: "ProcessSpark turns enquiries and RFQs into draft quotes from your price list and customer discounts. Every price can be traced, and you review before it goes out.",
      cta: "Show me with my own price list",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with one channel, such as RFQ emails",
      ],
      image: "/images/demo-matt.webp",
      position: "75% 40%",
      imageAlt: "An account manager working at a laptop in a bright office",
      message:
        "Landing page request: Automate Your Quotes. Wants to see it with their own price list.",
    },
    es: {
      headline: "Gana el pedido siendo el primero en ofertar.",
      sub: "ProcessSpark convierte consultas y solicitudes de oferta en borradores a partir de tu tarifa y los descuentos de cada cliente. Cada precio se puede rastrear y tú revisas antes de enviar.",
      cta: "Quiero verlo con mi tarifa",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con un solo canal, como los correos de solicitud de oferta",
      ],
      image: "/images/demo-matt.webp",
      position: "75% 40%",
      imageAlt:
        "Un gestor de cuentas trabaja con un portátil en una oficina luminosa",
      message:
        "Solicitud desde la landing: Automate Your Quotes. Quiere verlo con su propia tarifa.",
    },
  },
  "sensors-iot": {
    en: {
      headline: "Know about a problem before the machine stops.",
      sub: "ProcessSpark brings your sensors and machines into one view and alerts the right person when a reading moves outside the range your team agreed.",
      cta: "Show me with one of my machines",
      ticks: [
        "Free 15-minute call",
        "No commitment",
        "We start with one machine and a few sensors",
      ],
      image: "/images/industrial-pump.webp",
      position: "40% 50%",
      imageAlt: "A blue industrial pump and motor",
      message:
        "Landing page request: Sensors & IoT. Wants to see it with one of their machines.",
    },
    es: {
      headline: "Entérate del problema antes de que se pare la máquina.",
      sub: "ProcessSpark reúne tus sensores y máquinas en una sola vista y avisa a la persona adecuada cuando una lectura sale del rango que acordó tu equipo.",
      cta: "Quiero verlo con una de mis máquinas",
      ticks: [
        "Llamada gratuita de 15 minutos",
        "Sin compromiso",
        "Empezamos con una máquina y unos pocos sensores",
      ],
      image: "/images/industrial-pump.webp",
      position: "40% 50%",
      imageAlt: "Una bomba industrial azul con su motor",
      message:
        "Solicitud desde la landing: Sensors & IoT. Quiere verlo con una de sus máquinas.",
    },
  },
};
