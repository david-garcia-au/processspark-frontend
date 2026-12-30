import { menus, type Menu, type MenuItem, type MenuColumn, type IconName } from "@/lib/catalogue";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { solutionPageStory } from "./solution-pages/paths";

type Text = [en: string, es: string];
type Entry = { id: string; name: Text; description?: Text; path?: string; icon?: IconName };
const entry = (id: string, name: Text, path: string): Entry => ({ id, name, path });
const solution = (id: string, name: Text): Entry => entry(id, name, "/solutions/" + id);
export const platformModules: Entry[] = [
  { id: "ai", name: ["AI automations", "Automatizaciones con IA"], icon: "lightbulb", description: ["Extract information from documents and prepare work for human review with configurable AI workflows.", "Extrae información de documentos y prepara tareas para su revisión mediante flujos de IA configurables."], path: "/solutions/talk-to-your-documents" },
  { id: "crm", name: ["CRM", "CRM"], icon: "phone", description: ["Keep each customer’s emails, quotes and projects together, and follow up on time.", "Reúne los correos, las ofertas y los proyectos de cada cliente y haz seguimiento a tiempo."], path: "/solutions/crm-manufacturers" },
  { id: "sales", name: ["Sales and orders", "Ventas y pedidos"], icon: "chart-column", description: ["Prepare quotations from RFQs, manage customer orders and use your catalogue prices.", "Prepara ofertas a partir de solicitudes, gestiona pedidos de clientes y utiliza los precios de tu catálogo."], path: "/solutions/quotes-rfqs" },
  { id: "procurement", name: ["Procurement", "Compras"], icon: "package", description: ["Manage supplier records, purchasing documents and supplier invoice checks.", "Gestiona registros de proveedores, documentación de compras y la revisión de facturas."], path: "/solutions/purchasing" },
  { id: "manufacturing", name: ["Manufacturing execution", "Ejecución de la producción"], icon: "factory", description: ["Track production orders, work in progress, operator qualifications and shop floor records.", "Controla órdenes de producción, trabajo en curso, cualificaciones y registros de taller."], path: "/solutions/production-tracking" },
  { id: "quality", name: ["Quality management", "Gestión de calidad"], icon: "shield-check", description: ["Record non-conformances, assign corrective actions and follow issues to resolution.", "Registra no conformidades, asigna acciones correctivas y sigue las incidencias hasta su resolución."], path: "/solutions/quality-management" },
  { id: "maintenance", name: ["Equipment maintenance", "Mantenimiento de equipos"], icon: "wrench", description: ["Digitise inspections, capture defects and manage maintenance follow-up.", "Digitaliza inspecciones, registra averías y gestiona su seguimiento."], path: "/industries/equipment-maintenance" },
  { id: "workforce", name: ["Employee portal", "Portal del empleado"], icon: "users-round", description: ["Give employees a place to submit requests and follow their progress.", "Ofrece a los empleados un lugar para registrar solicitudes y consultar su estado."], path: "/solutions/employee-service-desk" },
  { id: "training", name: ["Training and skills", "Formación y competencias"], icon: "id-card", description: ["Record training and skills, and check operator competencies against the requirements of each operation.", "Registra la formación y las competencias, y comprueba las cualificaciones necesarias para cada operación."], path: "/solutions/training-skills" },
  { id: "time-attendance", name: ["Time and attendance", "Control horario y asistencia"], icon: "hourglass", description: ["Manage working time and attendance records.", "Gestiona los registros de jornada laboral y asistencia."], path: "/solutions/time-attendance" },
  { id: "safety", name: ["Health and safety", "Seguridad laboral"], icon: "hard-hat", description: ["Report hazards, prepare method statements and keep signed safety records with each job.", "Avisa de riesgos, prepara procedimientos y guarda los registros firmados de cada trabajo."], path: "/solutions/health-safety" },
  { id: "projects", name: ["Project management", "Gestión de proyectos"], icon: "clipboard-list", description: ["Organise project work and track progress.", "Organiza el trabajo de los proyectos y controla su avance."], path: "/solutions/job-management" },
  { id: "knowledge", name: ["Documents and knowledge", "Documentos y conocimiento"], icon: "book-open", description: ["Find answers in manuals, contracts and business records without searching multiple folders.", "Encuentra respuestas en manuales, contratos y registros sin buscar en múltiples carpetas."], path: "/solutions/talk-to-your-documents" },
  { id: "forms", name: ["Digital forms and workflows", "Formularios y flujos digitales"], icon: "clipboard-pen", description: ["Replace paper forms with digital records and configure approvals and follow-up.", "Sustituye formularios en papel por registros digitales y configura aprobaciones y seguimiento."], path: "/solutions/digitise-paperwork" },
];

const solutionGroups: { heading: Text; entries: Entry[] }[] = [
  { heading: ["Sales & Customer Service", "Ventas y atención al cliente"], entries: [
    solution("quotes-rfqs", ["Quoting Software", "Ofertas y presupuestos"]),
    solution("estimating-bids", ["Estimating & Bid Automation", "Presupuestos a medida y licitaciones"]),
    solution("crm-manufacturers", ["CRM for Manufacturers", "CRM para pymes industriales"]),
    solution("email-automation", ["AI Email Automation", "Automatización de correos con IA"]),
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

const menuIcons: Record<string, IconName> = {
  "quotes-rfqs": "file-text", "estimating-bids": "ruler", "email-automation": "mail", "crm-manufacturers": "phone", purchasing: "truck", "health-safety": "triangle-alert", "time-attendance": "hourglass", "job-management": "clipboard-list", "customer-portal": "users-round",
  "invoice-bookkeeping": "receipt-text", "supplier-portal": "package", "contractor-portal": "hard-hat",
  "production-tracking": "factory", "digitise-paperwork": "clipboard-pen", "quality-management": "shield-check", "sensors-iot": "activity",
  "employee-service-desk": "headset", "training-skills": "id-card", "talk-to-your-documents": "book-open", "talk-to-your-data": "database",
  "manufacturing-industry": "factory", "maintenance-industry": "wrench", "accounting-industry": "calculator",
  "process-automation": "repeat", "ai-consulting": "lightbulb", implementation: "clipboard-check", integration: "database",
  "data-analytics": "chart-column", "cloud-infrastructure": "database", "web-development": "file-text",
  problems: "book-open", cybersecurity: "shield-check",
};

export function localized(lang: Locale, text: Text) { return text[lang === "es" ? 1 : 0]; }
// Storybook review destinations only. Production migration uses /[lang]/platform.
export const previewPage = (lang: Locale, page: "homepage" | "platform" | "cybersecurity" | "solution" | "industry", hash = "") =>
  `/iframe.html?id=page-templates-${page}--${lang === "es" ? "spanish" : "english"}&viewMode=story${hash}`;

/** Route the reviewed page candidates into Storybook. */
export function previewRoute(lang: Locale, path: string) {
  const [pathname, hash] = path.split("#");
  const anchor = hash ? "#" + hash : "";
  if (pathname === "/solutions/quotes-rfqs") return previewPage(lang, "solution", anchor);
  const story = solutionPageStory(pathname, lang === "es");
  if (story) return `/iframe.html?id=${story}&viewMode=story${anchor}`;
  if (pathname === "/industries/manufacturing") return previewPage(lang, "industry", anchor);
  return localePath(lang, path);
}

export function architectureMenus(lang: Locale, path: string, contactHref: string): Menu[] {
  const dict = getDictionary(lang);
  const t = (text: Text) => localized(lang, text);
  const route = (p: string) => p === "#contact" ? contactHref : previewRoute(lang, p);
  const homeAnchor = (hash: string) => path === "/" ? hash : previewPage(lang, "homepage", hash);
  const platformHref = path === "/platform" ? "#modules" : previewPage(lang, "platform");
  const item = (e: Entry, href: string = route(e.path!)): MenuItem => ({
    id: e.id, label: t(e.name), href, icon: e.icon ?? menuIcons[e.id], current: !!e.path && e.path === path,
  });
  const column = (heading: Text, items: MenuItem[]): MenuColumn => ({ heading: t(heading), items });
  const menu = (id: Menu["id"], name: Text, href: string, columns: MenuColumn[], links: Menu["links"] = []): Menu => ({
    id, label: t(name), href, toggleLabel: t(["Show " + name[0].toLowerCase(), "Ver " + name[1].toLowerCase()]),
    current: id === "platform" ? path === "/platform" : id === "solutions" && (path.startsWith("/solutions") || path.startsWith("/industries")),
    columns, links,
  });
  const platform = menu("platform", ["Platform", "Plataforma"], platformHref, [
    column(["Business & Operations", "Negocio y operaciones"], platformModules.slice(0, 7).map(e => item(e, path === "/platform" ? "#module-" + e.id : previewPage(lang, "platform", "#module-" + e.id)))),
    column(["People, Data & Workflows", "Personas, datos y flujos"], platformModules.slice(7).map(e => item(e, path === "/platform" ? "#module-" + e.id : previewPage(lang, "platform", "#module-" + e.id)))),
  ], [{ href: platformHref, label: t(["Explore the platform", "Explorar la plataforma"]) }]);
  const solutions = menu("solutions", ["Solutions", "Soluciones"], route("/solutions"), solutionGroups.map(g => column(g.heading, g.entries.map(e => item(e)))), [
    { href: route("/solutions"), label: t(["All solutions", "Todas las soluciones"]) },
    { href: route("/industries"), label: t(["All industries", "Todos los sectores"]) },
    { href: route("/problems"), label: t(["Problems we solve", "Problemas que resolvemos"]) },
  ]);
  // Concise service descriptions are specific to this menu; platform and solution
  // links remain deliberately compact.
  const serviceItem = (id: string, name: Text, hint: Text, href = contactHref): MenuItem => ({
    id, label: t(name), href, hint: t(hint), icon: menuIcons[id],
  });
  const services = menu("services", ["Services", "Servicios"], homeAnchor("#approach"), [
    column(["Core services", "Servicios principales"], [
      serviceItem("process-automation", ["Business Process Automation", "Automatización de procesos"],
        ["Simplify recurring tasks with automated workflows.", "Simplifica tareas repetitivas con flujos automatizados."]),
      serviceItem("ai-consulting", ["AI Consulting & Custom Solutions", "Consultoría IA y soluciones a medida"],
        ["Identify AI opportunities and build tailored solutions.", "Identifica oportunidades de IA y crea soluciones a medida."]),
      serviceItem("implementation", ["Platform Implementation", "Implantación de la plataforma"],
        ["Configure the platform, migrate data and guide your rollout.", "Configura la plataforma, migra datos y facilita la puesta en marcha."], homeAnchor("#approach")),
      serviceItem("integration", ["Systems Integration", "Integración de sistemas"],
        ["Connect your existing software, data and workflows.", "Conecta tus sistemas, datos y flujos de trabajo."]),
    ]),
    column(["Supporting services", "Servicios complementarios"], [
      serviceItem("data-analytics", ["Data & Analytics", "Datos y analítica"],
        ["Turn operational data into useful reports and dashboards.", "Convierte datos operativos en informes y cuadros de mando útiles."]),
      serviceItem("cloud-infrastructure", ["Cloud Infrastructure", "Infraestructura cloud"],
        ["Design cloud infrastructure for your business applications.", "Diseña infraestructura cloud para tus aplicaciones empresariales."]),
      serviceItem("web-development", ["Web Development", "Desarrollo web"],
        ["Build web applications around your business processes.", "Desarrolla aplicaciones web adaptadas a tus procesos."]),
    ]),
  ], [{ href: homeAnchor("#approach"), label: t(["Implementation options", "Opciones de implantación"]) }, { href: contactHref, label: t(["Discuss your project", "Hablemos de tu proyecto"]) }]);
  const resources = menus(lang, path, { ...dict.header.menu, solutions: dict.header.solutions }, contactHref).find(m => m.id === "resources")!;
  resources.columns[0].items.push({
    ...item(entry("problems", ["Problems we solve", "Problemas que resolvemos"], "/problems")),
    hint: t(["Explore common business problems and practical automation examples.", "Explora problemas empresariales habituales y ejemplos prácticos de automatización."]),
  });
  resources.columns[0].items.push({
    ...item(entry("cybersecurity", ["Cybersecurity", "Ciberseguridad"], "/resources/cybersecurity"), previewPage(lang, "cybersecurity")),
    hint: t(["How we approach cybersecurity risk, data protection and recovery.", "Cómo abordamos el riesgo de ciberseguridad, la protección de datos y la recuperación."]),
  });
  return [platform, solutions, services, resources];
}
