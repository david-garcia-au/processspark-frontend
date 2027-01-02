import { mx } from "@/lib/i18n/mx";
import { isSpanish } from "@/lib/i18n/config";
import { type Menu, type MenuItem, type MenuColumn, type IconName } from "@/lib/catalogue";
import { isUS, localePath, type Locale } from "@/lib/i18n/config";
import { us } from "@/lib/i18n/us";
import { phrases } from "@/lib/i18n/br-phrases";
import { inStorybook } from "./link-mode";
import { reviewPageStory } from "./solution-pages/paths";

type Text = [en: string, es: string];
export type Entry = { id: string; name: Text; description?: Text; path?: string; icon?: IconName };
const entry = (id: string, name: Text, path: string): Entry => ({ id, name, path });
const solution = (id: string, name: Text): Entry => entry(id, name, "/solutions/" + id);
export const platformModules: Entry[] = [
  { id: "ai", name: ["AI automations", "Automatizaciones con IA"], icon: "lightbulb", description: ["Extract information from documents and prepare work for human review with configurable AI workflows.", "Extrae información de documentos y prepara tareas para su revisión mediante flujos de IA configurables."], path: "/solutions/email-automation" },
  { id: "crm", name: ["CRM", "CRM"], icon: "phone", description: ["Keep each customer’s emails, quotes and projects together, and follow up on time.", "Reúne los correos, las ofertas y los proyectos de cada cliente y haz seguimiento a tiempo."], path: "/solutions/crm-manufacturers" },
  { id: "sales", name: ["Sales and orders", "Ventas y pedidos"], icon: "chart-column", description: ["Prepare quotations from RFQs, manage customer orders and use your catalogue prices.", "Prepara ofertas a partir de solicitudes, gestiona pedidos de clientes y utiliza los precios de tu catálogo."], path: "/solutions/quotes-rfqs" },
  { id: "social", name: ["Social media", "Redes sociales"], icon: "message-circle-question", description: ["Write a post once and publish it to LinkedIn, Instagram, YouTube and the other networks you use. You choose who can publish, and nobody needs the passwords.", "Escribe una vez y publica en LinkedIn, Instagram, YouTube y las demás redes que uses. Tú eliges quién puede publicar y nadie necesita las contraseñas."], path: "/solutions/social-media" },
  { id: "procurement", name: ["Procurement", "Compras"], icon: "package", description: ["Manage supplier records, purchasing documents and supplier invoice checks.", "Gestiona registros de proveedores, documentación de compras y la revisión de facturas."], path: "/solutions/purchasing" },
  { id: "manufacturing", name: ["Manufacturing execution", "Ejecución de la producción"], icon: "factory", description: ["Track production orders, work in progress, operator qualifications and shop floor records.", "Controla órdenes de producción, trabajo en curso, cualificaciones y registros de taller."], path: "/solutions/production-tracking" },
  { id: "quality", name: ["Quality management", "Gestión de calidad"], icon: "shield-check", description: ["Record non-conformances, assign corrective actions and follow issues to resolution.", "Registra no conformidades, asigna acciones correctivas y sigue las incidencias hasta su resolución."], path: "/solutions/quality-management" },
  { id: "maintenance", name: ["Equipment maintenance", "Mantenimiento de equipos"], icon: "wrench", description: ["Record inspections, capture defects and manage maintenance follow-up.", "Digitaliza inspecciones, registra averías y gestiona su seguimiento."], path: "/industries/equipment-maintenance" },
  { id: "workforce", name: ["Employee portal", "Portal del empleado"], icon: "users-round", description: ["Give employees a place to submit requests and follow their progress.", "Ofrece a los empleados un lugar para registrar solicitudes y consultar su estado."], path: "/solutions/employee-service-desk" },
  { id: "training", name: ["Training and skills", "Formación y competencias"], icon: "id-card", description: ["Record training and skills, and check operator competencies against the requirements of each operation.", "Registra la formación y las competencias, y comprueba las cualificaciones necesarias para cada operación."], path: "/solutions/training-skills" },
  { id: "time-attendance", name: ["Time and attendance", "Control horario y asistencia"], icon: "hourglass", description: ["Manage working time and attendance records.", "Gestiona los registros de jornada laboral y asistencia."], path: "/solutions/time-attendance" },
  { id: "safety", name: ["Health and safety", "Seguridad laboral"], icon: "hard-hat", description: ["Report hazards, prepare method statements and keep signed safety records with each job.", "Avisa de riesgos, prepara procedimientos y guarda los registros firmados de cada trabajo."], path: "/solutions/health-safety" },
  { id: "projects", name: ["Project management", "Gestión de proyectos"], icon: "clipboard-list", description: ["Organise project work and track progress.", "Organiza el trabajo de los proyectos y controla su avance."], path: "/solutions/job-management" },
  { id: "knowledge", name: ["Documents and knowledge", "Documentos y conocimiento"], icon: "book-open", description: ["Find answers in manuals, contracts and business records without searching multiple folders.", "Encuentra respuestas en manuales, contratos y registros sin buscar en múltiples carpetas."], path: "/solutions/talk-to-your-documents" },
  { id: "forms", name: ["Digital forms and workflows", "Formularios y flujos digitales"], icon: "clipboard-pen", description: ["Replace paper forms with digital records and configure approvals and follow-up.", "Sustituye formularios en papel por registros digitales y configura aprobaciones y seguimiento."], path: "/solutions/digitise-paperwork" },
];

export const solutionGroups: { heading: Text; entries: Entry[] }[] = [
  { heading: ["Sales & Customer Service", "Ventas y atención al cliente"], entries: [
    solution("quotes-rfqs", ["Quoting Software", "Ofertas y presupuestos"]),
    solution("estimating-bids", ["Estimating & Bid Automation", "Presupuestos a medida y licitaciones"]),
    solution("crm-manufacturers", ["CRM for Manufacturers", "CRM para pymes industriales"]),
    solution("email-automation", ["AI Email Automation", "Automatización de correos con IA"]),
    solution("social-media", ["Social Media Management", "Redes sociales"]),
    solution("customer-portal", ["Customer Portal", "Portal del cliente"]),
  ] },
  { heading: ["Finance & Procurement", "Finanzas y compras"], entries: [
    solution("invoice-bookkeeping", ["Invoice Matching", "Conciliación de facturas"]),
    solution("purchasing", ["Purchase Orders & Suppliers", "Compras y proveedores"]),
    solution("supplier-portal", ["Supplier Portal", "Portal de proveedores"]),
    solution("contractor-portal", ["Contractor Management", "CAE y contratistas"]),
  ] },
  { heading: ["Manufacturing & Operations", "Fabricación y operaciones"], entries: [
    solution("production-tracking", ["Production Tracking", "Sistema MES y trazabilidad"]),
    solution("quality-management", ["Non-conformance Reports (NCR)", "No conformidades"]),
    solution("iso-9001", ["ISO 9001 Records", "Registros ISO 9001"]),
    solution("digitise-paperwork", ["Digital Forms", "Formularios digitales"]),
    solution("job-management", ["Job Management", "Gestión de trabajos"]),
    solution("sensors-iot", ["Machine Monitoring", "Monitorización de equipos"]),
  ] },
  { heading: ["People & Safety", "Personas y seguridad"], entries: [
    solution("training-skills", ["Training & Skills Matrix", "Formación y competencias"]),
    solution("time-attendance", ["Time & Attendance", "Control horario"]),
    solution("health-safety", ["Health & Safety", "Seguridad laboral"]),
    solution("employee-service-desk", ["HR Help Desk", "Portal del empleado"]),
  ] },
  { heading: ["Data & Business Knowledge", "Datos y conocimiento empresarial"], entries: [
    solution("talk-to-your-documents", ["AI Knowledge Base", "Base de conocimiento con IA"]),
    solution("talk-to-your-data", ["Talk to Your Data", "Habla con tus datos"]),
  ] },
  { heading: ["By Industry", "Por sector"], entries: [
    entry("manufacturing-industry", ["Manufacturing", "Fabricación"], "/industries/manufacturing"),
    entry("maintenance-industry", ["Equipment Maintenance", "Mantenimiento de equipos"], "/industries/equipment-maintenance"),
    entry("accounting-industry", ["Accounting Firms", "Despachos contables"], "/industries/accounting-firms"),
  ] },
];

/** Built for each customer rather than switched on. The site and llms.txt say so. */
export const tailoredSolutions = new Set(["estimating-bids", "customer-portal", "supplier-portal", "contractor-portal", "sensors-iot"]);

export const serviceEntries: Entry[] = [
  { id: "ai-consulting", name: ["AI Consulting & Automation", "Consultoría de IA y automatización"], path: "/services/ai-consulting",
    description: ["Find out where AI helps, and where a simple rule is enough.", "Descubre dónde ayuda la IA y dónde basta con una regla sencilla."] },
  { id: "implementation", name: ["Implementation", "Implantación"], path: "/services/implementation",
    description: ["Start with one team and bring your data across.", "Empieza con un equipo y trae tus datos."] },
  { id: "integration", name: ["Systems Integration", "Integración de sistemas"], path: "/services/integration",
    description: ["Stop typing the same order into every system.", "Deja de escribir el mismo pedido en cada programa."] },
  { id: "custom-software", name: ["Custom Software", "Software a medida"], path: "/services/custom-software",
    description: ["Replace the spreadsheet your business depends on.", "Sustituye la hoja de cálculo de la que depende tu empresa."] },
];
export const resourceEntries: Entry[] = [
  { id: "articles", icon: "book-open", name: ["Guides", "Guías"], path: "/resources/articles",
    description: ["Step-by-step articles with worked examples.", "Artículos paso a paso con ejemplos."] },
  { id: "demos", icon: "chart-column", name: ["Interactive demos", "Demos interactivas"], path: "/demos",
    description: ["Try real tasks from start to finish.", "Prueba tareas reales de principio a fin."] },
  { id: "downloads", icon: "file-text", name: ["Free downloads", "Descargas gratuitas"], path: "/resources/downloads",
    description: ["Two-page PDF guides. No form to fill in.", "Guías PDF de dos páginas. Sin formularios."] },
  { id: "cybersecurity", name: ["Security and your data", "Seguridad y tus datos"], path: "/resources/cybersecurity",
    description: ["How we protect your data and get it back.", "Cómo protegemos y recuperamos tus datos."] },
];
/** For people who bring customers, not for customers. */
export const partnerEntries: Entry[] = [
  { id: "partners", icon: "users-round", name: ["Partner programme", "Programa de partners"], path: "/partners",
    description: ["For people who advise businesses. Keep your fees and earn on the software.", "Para quien asesora a empresas. Conserva tus honorarios y gana con el software."] },
];

const menuIcons: Record<string, IconName> = {
  "quotes-rfqs": "file-text", "estimating-bids": "ruler", "email-automation": "mail", "social-media": "message-circle-question", "crm-manufacturers": "phone", purchasing: "truck", "health-safety": "triangle-alert", "time-attendance": "hourglass", "job-management": "clipboard-list", "customer-portal": "users-round",
  "invoice-bookkeeping": "receipt-text", "supplier-portal": "package", "contractor-portal": "hard-hat",
  "production-tracking": "factory", "digitise-paperwork": "clipboard-pen", "quality-management": "shield-check", "iso-9001": "clipboard-check", "sensors-iot": "activity",
  "employee-service-desk": "headset", "training-skills": "id-card", "talk-to-your-documents": "book-open", "talk-to-your-data": "database",
  "manufacturing-industry": "factory", "maintenance-industry": "wrench", "accounting-industry": "calculator",
  "ai-consulting": "lightbulb", implementation: "clipboard-check", integration: "repeat", "custom-software": "file-spreadsheet",
  problems: "book-open", cybersecurity: "shield-check",
};

export function localized(lang: Locale, text: Text) { return lang === "pt-br" ? phrases[text[0]] ?? text[0] : lang === "es-mx" ? mx(text[1]) : isSpanish(lang) ? text[1] : isUS(lang) ? us(text[0]) : text[0]; }

/** A page of the site. Storybook opens the matching story instead. */
export function siteRoute(lang: Locale, path: string) {
  if (path.startsWith("#")) return path;
  const [pathname, hash] = path.split("#");
  const anchor = hash ? "#" + hash : "";
  if (!inStorybook()) return localePath(lang, pathname) + anchor;
  const story = reviewPageStory(pathname, isSpanish(lang));
  return story ? `/iframe.html?id=${story}&viewMode=story${anchor}` : `https://www.processspark.com${localePath(lang, pathname)}${anchor}`;
}

/** Main menu. Every entry opens its own page: no page appears twice and no
 * entry is only an anchor. scripts/check-menu.mjs verifies this on a build. */
export function architectureMenus(lang: Locale, path: string): Menu[] {
  const t = (text: Text) => localized(lang, text);
  const item = (e: Entry): MenuItem => ({
    id: e.id, label: t(e.name), href: siteRoute(lang, e.path!), icon: e.icon ?? menuIcons[e.id], current: e.path === path,
    ...(e.description ? { hint: t(e.description) } : {}),
  });
  const column = (heading: Text, entries: Entry[]): MenuColumn => ({ heading: t(heading), items: entries.map(item) });
  const under = (...roots: string[]) => roots.some((root) => path === root || path.startsWith(root + "/"));
  const menu = (id: Menu["id"], name: Text, href: string, current: boolean, columns: MenuColumn[], links: [Text, string][] = []): Menu => ({
    id, label: t(name), href: siteRoute(lang, href), toggleLabel: t(["Show " + name[0].toLowerCase(), "Ver " + name[1].toLowerCase()]),
    current, columns, links: links.map(([label, to]) => ({ label: t(label), href: siteRoute(lang, to) })),
  });
  return [
    menu("platform", ["Platform", "Plataforma"], "/platform", under("/platform"), []),
    menu("solutions", ["Solutions", "Soluciones"], "/solutions", under("/solutions", "/industries", "/problems"),
      solutionGroups.map((g) => column(g.heading, g.entries)),
      [[["All industries", "Todos los sectores"], "/industries"], [["Problems we solve", "Problemas que resolvemos"], "/problems"]]),
    menu("services", ["Services", "Servicios"], "/services", under("/services"), [
      column(["Plan and start", "Planificar y empezar"], serviceEntries.slice(0, 2)),
      column(["Connect and build", "Conectar y crear"], serviceEntries.slice(2)),
    ]),
    menu("pricing", ["Pricing", "Precios"], "/pricing", under("/pricing"), []),
    menu("resources", ["Resources", "Recursos"], "/resources", under("/resources", "/demos", "/partners"), [
      column(["Learn and explore", "Aprende y explora"], resourceEntries),
      column(["Work with us", "Trabaja con nosotros"], partnerEntries),
    ]),
  ];
}
