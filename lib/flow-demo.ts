/**
 * Scripted demos of the AI CRM (Kestrel Industrial Services, an invented
 * company), played by components/flow-demo.tsx in the same CRM-styled stage as
 * the other demos. Each demo follows one task across the people who really do
 * it, in the order the CRM's own demo scripts give (ai-crm/docs/demo). Only
 * behaviour the CRM has is shown. Names, dates and figures are invented.
 * Every string is written once as L(en, es) and resolved per language below.
 */
import type { ContentLocale, Locale } from "@/lib/i18n/config";
import { demoLocales } from "@/lib/i18n/br-demo";

export type FlowTone = "blue" | "amber" | "green" | "gray" | "red";
export type FlowBrief = { label: string; text: string };
export type FlowPerson = {
  name: string;
  role: string;
  initials: string;
  tint: string;
  photo: string;
  alt: string;
  /** Person on the left of the photo: text goes to the right. */
  side?: "right";
};
export type FlowRow = {
  id?: string;
  cells: string[];
  pill?: { text: string; tone: FlowTone };
  flash?: boolean;
};
export type FlowField = {
  id?: string;
  label: string;
  value?: string;
  /** A choice that can be clicked; `on` marks the chosen one. */
  opt?: boolean;
  on?: boolean;
};
export type FlowScreen = {
  title: string;
  sub?: string;
  cols?: string[];
  rows?: FlowRow[];
  fields?: FlowField[];
  buttons?: { id: string; label: string; kind?: "primary" | "ghost" | "danger" }[];
  banner?: { text: string; tone: FlowTone };
  toast?: string;
};
/** Cursor goes to `target`, clicks (typing `type` first when given), then the screen becomes `to`. */
export type FlowStep = { target: string; type?: string; to: number };
export type FlowBeat =
  | { t: "intro"; who: string; line: string; card: FlowBrief }
  | {
      t: "screen";
      who: string;
      nav: string[];
      navActive: number;
      task?: FlowBrief;
      screens: FlowScreen[];
      steps: FlowStep[];
      result?: FlowBrief;
    };
export type FlowDemo = {
  id: string;
  heading: string;
  headingAccent: string;
  start: FlowBrief;
  /** The agent 5 script this demo follows. */
  source: string;
  people: Record<string, FlowPerson>;
  beats: FlowBeat[];
};

// ---- authoring helpers ----------------------------------------------------
type Pair = { en: string; es: string };
const L = (en: string, es: string) => ({ en, es }) as unknown as string;
const money = (n: number) =>
  ({ en: `$${n.toLocaleString("en-US")}`, es: `${n.toLocaleString("de-DE")} €` }) as unknown as string;
const row = (cells: string[], pill?: [string, FlowTone], id?: string, flash?: boolean): FlowRow => ({
  id,
  cells,
  pill: pill ? { text: pill[0], tone: pill[1] } : undefined,
  flash,
});
const btn = (id: string, label: string, kind?: "primary" | "ghost" | "danger") => ({ id, label, kind });
const card = (label: string, text: string): FlowBrief => ({ label, text });

function resolve<T>(v: T, lang: ContentLocale): T {
  if (Array.isArray(v)) return v.map((x) => resolve(x, lang)) as unknown as T;
  if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    if (typeof o.en === "string" && typeof o.es === "string" && Object.keys(o).length === 2) {
      return (o as Pair)[lang] as unknown as T;
    }
    return Object.fromEntries(Object.entries(o).map(([k, x]) => [k, resolve(x, lang)])) as T;
  }
  return v;
}

// ---- people ---------------------------------------------------------------
const P = {
  jack: { name: "Jack", role: L("Account manager", "Ejecutivo de cuentas"), initials: "J", tint: "blue", photo: "/images/demo-matt.webp", alt: L("Jack, an account manager, at his desk", "Jack, ejecutivo de cuentas, en su mesa") },
  tom: { name: "Tom", role: L("Sales manager", "Director comercial"), initials: "T", tint: "emerald", photo: "/images/demo-john.webp", alt: L("Tom, a sales manager, on a customer site", "Tom, director comercial, en la obra de un cliente") },
  sarah: { name: "Sarah", role: L("Operations manager", "Directora de operaciones"), initials: "S", tint: "amber", photo: "/images/demo-anna.webp", alt: L("Sarah, an operations manager, at her desk", "Sarah, directora de operaciones, en su mesa"), side: "right" },
  marcus: { name: "Marcus", role: L("Service technician", "Técnico de servicio"), initials: "M", tint: "blue", photo: "/images/demo-john.webp", alt: L("Marcus, a service technician, with a tablet at a machine", "Marcus, técnico de servicio, con una tableta junto a una máquina") },
  liam: { name: "Liam", role: L("Warehouse coordinator", "Coordinador de almacén"), initials: "L", tint: "emerald", photo: "/images/demo-matt.webp", alt: L("Liam, a warehouse coordinator, at his desk", "Liam, coordinador de almacén, en su mesa") },
  grace: { name: "Grace", role: L("Office and accounts administrator", "Administración y contabilidad"), initials: "G", tint: "amber", photo: "/images/demo-marta-done.webp", alt: L("Grace, an accounts administrator, at her desk", "Grace, administrativa de contabilidad, en su mesa") },
  priya: { name: "Priya", role: L("HR adviser and training manager", "Asesora de RR. HH. y responsable de formación"), initials: "P", tint: "amber", photo: "/images/demo-marta-done.webp", alt: L("Priya, an HR adviser, at her desk", "Priya, asesora de RR. HH., en su mesa") },
  zoe: { name: "Zoe", role: L("Assembly operator", "Operaria de montaje"), initials: "Z", tint: "blue", photo: "/images/demo-maria.webp", alt: L("Zoe, an assembly operator, with a tablet on the shop floor", "Zoe, operaria de montaje, con una tableta en el taller") },
  ben: { name: "Ben", role: L("Production supervisor", "Jefe de producción"), initials: "B", tint: "emerald", photo: "/images/demo-matt.webp", alt: L("Ben, a production supervisor, at his desk", "Ben, jefe de producción, en su mesa") },
  benSite: { name: "Ben", role: L("Production supervisor", "Jefe de producción"), initials: "B", tint: "emerald", photo: "/images/demo-john.webp", alt: L("Ben, a production supervisor, on the shop floor", "Ben, jefe de producción, en el taller") },
  david: { name: "David", role: L("Managing director", "Director general"), initials: "D", tint: "emerald", photo: "/images/demo-matt.webp", alt: L("David, the managing director, at his desk", "David, director general, en su mesa") },
};
type PKey = keyof typeof P;
const people = (...keys: PKey[]) => Object.fromEntries(keys.map((k) => [k, P[k]])) as Record<string, FlowPerson>;
const intro = (who: string, line: string, c: FlowBrief): FlowBeat => ({ t: "intro", who, line, card: c });

// ---- 1. lead to quote to won deal to project --------------------------------
const quoteLines = [
  row([L("Conveyor idler set", "Juego de rodillos de cinta"), "40", money(420), money(16800)]),
  row([L("Drive and control upgrade", "Mejora de accionamiento y control"), "1", money(52000), money(52000)]),
  row([L("Installation labour", "Mano de obra de instalación"), "1", money(16200), money(16200)]),
];
const quoteCols = [L("Item", "Concepto"), L("Qty", "Cant."), L("Unit price", "Precio unidad"), L("Total", "Total")];
const quoteName = L("Westline conveyor upgrade: Site A", "Mejora de cinta Westline: sede A");

const leadDemo: FlowDemo = {
  id: "lead-to-project",
  heading: L("From a lead to a quote, a won deal and a project", "De un lead a una oferta, una venta ganada y un proyecto"),
  headingAccent: L("a project", "un proyecto"),
  source: "sales.md 1, 4, 5 and projects.md 1",
  start: card(L("Lead to project", "De lead a proyecto"), L("An enquiry becomes a quote, a won deal and a project, passing from sales to delivery without retyping anything.", "Una consulta se convierte en oferta, venta ganada y proyecto, y pasa de ventas a ejecución sin volver a teclear nada.")),
  people: people("jack", "tom", "sarah"),
  beats: [
    intro("jack", L("Jack is an account manager. A new enquiry from Westline Logistics has just arrived.", "Jack es ejecutivo de cuentas. Acaba de llegar una consulta de Westline Logistics."), card(L("New enquiry", "Nueva consulta"), L("Westline Logistics wants a quote to upgrade a conveyor line. Jack has to qualify the lead and draft the quote.", "Westline Logistics quiere una oferta para mejorar una línea de cinta. Jack debe calificar el lead y preparar la oferta."))),
    {
      t: "screen", who: "jack", nav: [L("Leads", "Leads"), L("Opportunities", "Oportunidades"), L("Quotes", "Ofertas")], navActive: 0,
      task: card(L("Jack's task", "Tarea de Jack"), L("Set the lead to Qualified with a note, then draft the quote from the catalogue.", "Pasar el lead a Calificado con una nota y preparar la oferta con el catálogo.")),
      screens: [
        { title: L("Leads", "Leads"), sub: L("Your records only", "Solo tus registros"), cols: [L("Contact", "Contacto"), L("Company", "Empresa"), L("Source", "Origen"), L("Status", "Estado")], rows: [row(["Daniel Ross", "Harbour Water", L("Referral", "Recomendación")], [L("Contacted", "Contactado"), "blue"]), row(["Mei Tan", "St Vincent Health", L("Website", "Web")], [L("New", "Nuevo"), "gray"]), row(["Priscilla Ward", "Westline Logistics", L("Website", "Web")], [L("New", "Nuevo"), "gray"], "lead", true)], buttons: [btn("status", L("Change lead status", "Cambiar estado del lead"), "primary")] },
        { title: L("Change lead status", "Cambiar estado del lead"), sub: "Priscilla Ward · Westline Logistics", fields: [{ label: L("New status", "Nuevo estado"), value: L("Qualified", "Calificado") }, { id: "note", label: L("Note", "Nota"), value: "" }], buttons: [btn("save", L("Save", "Guardar"), "primary")] },
        { title: L("Leads", "Leads"), sub: L("Your records only", "Solo tus registros"), cols: [L("Contact", "Contacto"), L("Company", "Empresa"), L("Source", "Origen"), L("Status", "Estado")], rows: [row(["Priscilla Ward", "Westline Logistics", L("Website", "Web")], [L("Qualified", "Calificado"), "green"], "lead", true), row(["Daniel Ross", "Harbour Water", L("Referral", "Recomendación")], [L("Contacted", "Contactado"), "blue"]), row(["Mei Tan", "St Vincent Health", L("Website", "Web")], [L("New", "Nuevo"), "gray"])], toast: L("Status saved. The note is in the lead's history.", "Estado guardado. La nota queda en el historial del lead."), buttons: [btn("newquote", L("New quote", "Nueva oferta"), "primary")] },
        { title: L("New quote", "Nueva oferta"), fields: [{ label: L("Title", "Título"), value: quoteName }, { label: L("Customer", "Cliente"), value: "Westline Logistics" }, { label: L("Valid until", "Válida hasta"), value: L("30 days from today", "30 días desde hoy") }], buttons: [btn("create", L("Create draft", "Crear borrador"), "primary")] },
        { title: quoteName, sub: L("Draft · Westline Logistics", "Borrador · Westline Logistics"), cols: quoteCols, rows: quoteLines, fields: [{ label: L("Total ex GST", "Total sin IVA"), value: money(85000) }], buttons: [btn("lines", L("Save lines", "Guardar líneas"), "primary")] },
        { title: quoteName, sub: L("Draft · Westline Logistics", "Borrador · Westline Logistics"), cols: quoteCols, rows: quoteLines, fields: [{ label: L("Total ex GST", "Total sin IVA"), value: money(85000) }], toast: L("Lines saved. The draft is ready for Tom.", "Líneas guardadas. El borrador está listo para Tom.") },
      ],
      steps: [{ target: "status", to: 1 }, { target: "note", type: L("Called, wants a conveyor quote, site visit next week", "Llamado, quiere oferta de cinta, visita la semana próxima"), to: 1 }, { target: "save", to: 2 }, { target: "newquote", to: 3 }, { target: "create", to: 4 }, { target: "lines", to: 5 }],
      result: card(L("Hand-off to Tom", "Relevo a Tom"), L("The draft is saved. Only a sales manager can send quotes, so Jack tells Tom it is ready.", "El borrador está guardado. Solo un director comercial puede enviar ofertas, así que Jack avisa a Tom.")),
    },
    intro("tom", L("Tom manages sales and owns the pipeline. Only he can send a quote to a customer.", "Tom dirige ventas y es dueño del embudo. Solo él puede enviar una oferta a un cliente."), card(L("Quote to send", "Oferta por enviar"), L("Jack's draft is waiting in Quotes. Tom checks it, emails it to the customer and records the answer.", "El borrador de Jack espera en Ofertas. Tom lo revisa, lo envía al cliente y registra la respuesta."))),
    {
      t: "screen", who: "tom", nav: [L("Leads", "Leads"), L("Opportunities", "Oportunidades"), L("Quotes", "Ofertas")], navActive: 2,
      task: card(L("Tom's task", "Tarea de Tom"), L("Send the quote, mark it accepted when the customer agrees, then close the deal as won.", "Enviar la oferta, marcarla como aceptada cuando el cliente esté de acuerdo y cerrar la venta como ganada.")),
      screens: [
        { title: L("Quotes", "Ofertas"), sub: L("Filter: Draft", "Filtro: borrador"), cols: [L("Quote", "Oferta"), L("Customer", "Cliente"), L("Total ex GST", "Total sin IVA"), L("Status", "Estado")], rows: [row([quoteName, "Westline Logistics", money(85000)], [L("Draft", "Borrador"), "gray"], "quote")], buttons: [btn("send", L("Send", "Enviar"), "primary")] },
        { title: L("Send quote", "Enviar oferta"), fields: [{ label: L("From mailbox", "Desde el buzón"), value: "tom@kestrel.example" }, { label: L("To", "Para"), value: "p.ward@westline.example" }, { label: L("Subject", "Asunto"), value: L("Quote: Westline conveyor upgrade", "Oferta: mejora de cinta Westline") }], buttons: [btn("mail", L("Send email with PDF", "Enviar correo con PDF"), "primary")] },
        { title: L("Quotes", "Ofertas"), cols: [L("Quote", "Oferta"), L("Customer", "Cliente"), L("Total ex GST", "Total sin IVA"), L("Status", "Estado")], rows: [row([quoteName, "Westline Logistics", money(85000)], [L("Sent", "Enviada"), "blue"], "quote", true)], toast: L("Quote sent. It is now frozen.", "Oferta enviada. Ya no se puede editar."), buttons: [btn("accept", L("Set status: Accepted", "Estado: aceptada"), "primary")] },
        { title: L("Quotes", "Ofertas"), cols: [L("Quote", "Oferta"), L("Customer", "Cliente"), L("Total ex GST", "Total sin IVA"), L("Status", "Estado")], rows: [row([quoteName, "Westline Logistics", money(85000)], [L("Accepted", "Aceptada"), "green"], "quote", true)], toast: L("The customer said yes.", "El cliente dijo que sí."), buttons: [btn("won", L("Move deal to Closed won", "Mover la venta a Ganada"), "primary")] },
        { title: L("Opportunities", "Oportunidades"), cols: [L("Deal", "Oportunidad"), L("Contact", "Contacto"), L("Value", "Valor"), L("Stage", "Etapa")], rows: [row(["Westline conveyor upgrade", "Priscilla Ward", money(85000)], [L("Closed won", "Ganada"), "green"], "deal", true)], toast: L("Deal closed won.", "Venta cerrada como ganada.") },
      ],
      steps: [{ target: "send", to: 1 }, { target: "mail", to: 2 }, { target: "accept", to: 3 }, { target: "won", to: 4 }],
      result: card(L("Won", "Ganada"), L("The deal is closed won and the accepted quote stays with it. Over to Sarah for delivery.", "La venta está ganada y la oferta aceptada queda con ella. Ahora le toca a Sarah ejecutarla.")),
    },
    intro("sarah", L("Sarah runs operations. Delivery of every won job is hers.", "Sarah dirige operaciones. La ejecución de cada trabajo ganado es suya."), card(L("Won deal", "Venta ganada"), L("The Westline quote is accepted. Sarah turns it into a project with a customer and a contract value.", "La oferta de Westline está aceptada. Sarah la convierte en un proyecto con cliente y valor de contrato."))),
    {
      t: "screen", who: "sarah", nav: [L("Projects", "Proyectos"), L("Calendar", "Calendario"), L("Equipment", "Equipos")], navActive: 0,
      task: card(L("Sarah's task", "Tarea de Sarah"), L("Create the project, then link the accepted quote so the contract value comes across.", "Crear el proyecto y vincular la oferta aceptada para que el valor del contrato se traslade.")),
      screens: [
        { title: L("Projects", "Proyectos"), cols: [L("Project", "Proyecto"), L("Customer", "Cliente"), L("Start", "Inicio"), L("Status", "Estado")], rows: [row([L("Harbour Water maintenance contract", "Contrato de mantenimiento Harbour Water"), "Harbour Water", L("1 Jul", "1 jul")], [L("Active", "Activo"), "green"])], buttons: [btn("new", L("New project", "Nuevo proyecto"), "primary")] },
        { title: L("New project", "Nuevo proyecto"), fields: [{ label: L("Name", "Nombre"), value: "Westline conveyor upgrade" }, { label: L("Customer", "Cliente"), value: "Westline Logistics" }, { label: L("Start date", "Fecha de inicio"), value: L("Mon 6 Apr", "Lun 6 abr") }], buttons: [btn("create", L("Create", "Crear"), "primary")] },
        { title: "Westline conveyor upgrade", sub: L("Overview", "Resumen"), fields: [{ label: L("Customer", "Cliente"), value: "Westline Logistics" }, { label: L("Accepted quotes", "Ofertas aceptadas"), value: L("None yet", "Ninguna aún") }, { label: L("Contract value", "Valor del contrato"), value: "-" }], buttons: [btn("link", L("Link to a project (from the quote)", "Vincular a un proyecto (desde la oferta)"), "primary")] },
        { title: "Westline conveyor upgrade", sub: L("Overview", "Resumen"), fields: [{ label: L("Customer", "Cliente"), value: "Westline Logistics" }, { label: L("Accepted quotes", "Ofertas aceptadas"), value: quoteName }, { label: L("Contract value", "Valor del contrato"), value: money(85000) }], toast: L("Quote linked. The project shows the contract value.", "Oferta vinculada. El proyecto muestra el valor del contrato.") },
      ],
      steps: [{ target: "new", to: 1 }, { target: "create", to: 2 }, { target: "link", to: 3 }],
      result: card(L("Project started", "Proyecto en marcha"), L("From enquiry to project in one thread: nobody retyped the customer, the quote or the value.", "De la consulta al proyecto en un solo hilo: nadie volvió a escribir el cliente, la oferta ni el valor.")),
    },
  ],
};

// ---- 2. leave request and manager approval ---------------------------------
const leaveCols = [L("Dates", "Fechas"), L("Type", "Tipo"), L("Days", "Días"), L("Status", "Estado")];
const leaveDemo: FlowDemo = {
  id: "leave",
  heading: L("Request leave, get it approved, see it in your balance", "Pide vacaciones, consigue la aprobación y míralas en tu saldo"),
  headingAccent: L("get it approved", "consigue la aprobación"),
  source: "hr.md 1",
  start: card(L("Leave request", "Solicitud de vacaciones"), L("An employee asks for leave, the manager decides from one screen, and the employee sees the result in their balance.", "Un empleado pide días libres, su responsable decide desde una pantalla y el empleado ve el resultado en su saldo.")),
  people: people("marcus", "sarah"),
  beats: [
    intro("marcus", L("Marcus is a service technician. He wants a week off in March.", "Marcus es técnico de servicio. Quiere una semana libre en marzo."), card(L("Leave request", "Solicitud de vacaciones"), L("Marcus needs five days of annual leave. He asks his manager through the app, with his balance in front of him.", "Marcus necesita cinco días de vacaciones. Se los pide a su responsable desde la app, con su saldo delante."))),
    {
      t: "screen", who: "marcus", nav: [L("My tasks", "Mis tareas"), L("My leave", "Mis vacaciones"), L("My time", "Mi tiempo")], navActive: 1,
      task: card(L("Marcus's task", "Tarea de Marcus"), L("Request five days of annual leave and add a note for the manager.", "Solicitar cinco días de vacaciones y añadir una nota para el responsable.")),
      screens: [
        { title: L("My leave", "Mis vacaciones"), fields: [{ label: L("Annual leave, free to book", "Vacaciones, disponibles"), value: L("14.5 days", "14,5 días") }, { label: L("Personal/carer's leave", "Permiso personal"), value: L("8 days", "8 días") }], cols: leaveCols, rows: [row([L("12 Jan", "12 ene"), L("Annual leave", "Vacaciones"), "1"], [L("Approved", "Aprobada"), "green"])], buttons: [btn("req", L("Request leave", "Solicitar"), "primary")] },
        { title: L("Request leave", "Solicitar vacaciones"), fields: [{ label: L("Type", "Tipo"), value: L("Annual leave", "Vacaciones") }, { label: L("How long", "Duración"), value: L("Full days", "Días completos") }, { label: L("First day", "Primer día"), value: L("Mon 9 Mar", "Lun 9 mar") }, { label: L("Last day", "Último día"), value: L("Fri 13 Mar", "Vie 13 mar") }, { id: "note", label: L("Note for your manager", "Nota para tu responsable"), value: "" }], buttons: [btn("send", L("Send request", "Enviar solicitud"), "primary")] },
        { title: L("My leave", "Mis vacaciones"), fields: [{ label: L("Annual leave, free to book", "Vacaciones, disponibles"), value: L("9.5 days", "9,5 días") }, { label: L("Personal/carer's leave", "Permiso personal"), value: L("8 days", "8 días") }], cols: leaveCols, rows: [row([L("9 to 13 Mar", "9 a 13 mar"), L("Annual leave", "Vacaciones"), "5"], [L("Pending", "Pendiente"), "amber"], "mine", true), row([L("12 Jan", "12 ene"), L("Annual leave", "Vacaciones"), "1"], [L("Approved", "Aprobada"), "green"])], toast: L("Request sent to Sarah.", "Solicitud enviada a Sarah.") },
      ],
      steps: [{ target: "req", to: 1 }, { target: "note", type: L("Family trip, my jobs are covered", "Viaje familiar, mis trabajos están cubiertos"), to: 1 }, { target: "send", to: 2 }],
      result: card(L("Waiting for Sarah", "A la espera de Sarah"), L("The request is pending and the free balance already shows five days less. Sarah sees a badge in her menu.", "La solicitud está pendiente y el saldo ya muestra cinco días menos. Sarah ve un aviso en su menú.")),
    },
    intro("sarah", L("Sarah is Marcus's manager. A badge in her menu says there is leave to decide.", "Sarah es la responsable de Marcus. Un aviso en su menú indica que hay vacaciones por decidir."), card(L("Leave to decide", "Vacaciones por decidir"), L("Sarah approves or rejects her team's requests and sees who is away on the team calendar.", "Sarah aprueba o rechaza las solicitudes de su equipo y ve quién está ausente en el calendario."))),
    {
      t: "screen", who: "sarah", nav: [L("Team leave", "Vacaciones del equipo"), L("Team time", "Tiempo del equipo"), L("Reports", "Informes")], navActive: 0,
      task: card(L("Sarah's task", "Tarea de Sarah"), L("Open Marcus's request, add a comment and approve it.", "Abrir la solicitud de Marcus, añadir un comentario y aprobarla.")),
      screens: [
        { title: L("Team leave", "Vacaciones del equipo"), sub: L("Approve requests and see who is away.", "Aprueba solicitudes y mira quién está ausente."), cols: [L("Person", "Persona"), L("Dates", "Fechas"), L("Days", "Días"), L("Status", "Estado")], rows: [row(["Marcus Reid", L("9 to 13 Mar", "9 a 13 mar"), "5"], [L("Pending", "Pendiente"), "amber"], "req")] },
        { title: "Marcus Reid", sub: L("Annual leave, 9 to 13 Mar", "Vacaciones, 9 a 13 mar"), fields: [{ label: L("Note from Marcus", "Nota de Marcus"), value: L("Family trip, my jobs are covered", "Viaje familiar, mis trabajos están cubiertos") }, { label: L("Balance after approval", "Saldo tras aprobar"), value: L("9.5 days", "9,5 días") }, { id: "comment", label: L("Comment (optional)", "Comentario (opcional)"), value: "" }], buttons: [btn("approve", L("Approve", "Aprobar"), "primary"), btn("reject", L("Reject", "Rechazar"), "ghost")] },
        { title: L("Team leave", "Vacaciones del equipo"), cols: [L("Person", "Persona"), L("Dates", "Fechas"), L("Days", "Días"), L("Status", "Estado")], rows: [row(["Marcus Reid", L("9 to 13 Mar", "9 a 13 mar"), "5"], [L("Approved", "Aprobada"), "green"], "req", true)], toast: L("Approved. Marcus sees it in My leave.", "Aprobada. Marcus la ve en Mis vacaciones.") },
      ],
      steps: [{ target: "req", to: 1 }, { target: "comment", type: L("Approved, enjoy the trip", "Aprobado, que lo disfrutes"), to: 1 }, { target: "approve", to: 2 }],
    },
    {
      t: "screen", who: "marcus", nav: [L("My tasks", "Mis tareas"), L("My leave", "Mis vacaciones"), L("My time", "Mi tiempo")], navActive: 1,
      screens: [
        { title: L("My leave", "Mis vacaciones"), fields: [{ label: L("Annual leave, free to book", "Vacaciones, disponibles"), value: L("9.5 days", "9,5 días") }], cols: leaveCols, rows: [row([L("9 to 13 Mar", "9 a 13 mar"), L("Annual leave", "Vacaciones"), "5"], [L("Approved", "Aprobada"), "green"], "mine", true)], toast: L("Sarah approved your leave.", "Sarah aprobó tus vacaciones.") },
      ],
      steps: [],
      result: card(L("Approved", "Aprobada"), L("Marcus sees the approval and the history of each change. His days now show as On leave in Projects.", "Marcus ve la aprobación y el historial de cada cambio. Sus días aparecen como vacaciones en Proyectos.")),
    },
  ],
};

// ---- 3. purchase request to approved order to inspection to invoice match ---
const navBuy = [L("Purchase requests", "Solicitudes de compra"), L("Orders", "Pedidos"), L("Supplier invoices", "Facturas de proveedor")];
const reqCols = [L("Requested by", "Solicitado por"), L("What", "Qué"), L("Estimate", "Estimado"), L("Status", "Estado")];
const poCols = [L("Line", "Línea"), L("Qty", "Cant."), L("Unit price", "Precio unidad"), L("Status", "Estado")];
const buyDemo: FlowDemo = {
  id: "purchase-to-invoice",
  heading: L("From a purchase request to an inspected delivery and a matched invoice", "De una solicitud de compra a una entrega inspeccionada y una factura conciliada"),
  headingAccent: L("a matched invoice", "una factura conciliada"),
  source: "procurement.md 3, 4, 6, 7, 9",
  start: card(L("Purchase to invoice", "De la compra a la factura"), L("A request is approved, ordered, received into quarantine, inspected and matched to the supplier invoice, with a different person at each step.", "Una solicitud se aprueba, se pide, se recibe en cuarentena, se inspecciona y se concilia con la factura, con una persona distinta en cada paso.")),
  people: people("marcus", "sarah", "liam", "grace"),
  beats: [
    intro("marcus", L("Marcus is a service technician. A job at Harbour Water needs new pump seals.", "Marcus es técnico de servicio. Un trabajo en Harbour Water necesita juntas nuevas para la bomba."), card(L("Parts needed", "Piezas necesarias"), L("The seals are not in stock. Marcus asks for them from his own screen and says what job they are for.", "No hay juntas en stock. Marcus las pide desde su pantalla e indica para qué trabajo son."))),
    {
      t: "screen", who: "marcus", nav: [L("My tasks", "Mis tareas"), L("My purchase requests", "Mis solicitudes de compra"), L("My leave", "Mis vacaciones")], navActive: 1,
      task: card(L("Marcus's task", "Tarea de Marcus"), L("Raise a purchase request for six sets of pump seals, tied to the Harbour Water project.", "Crear una solicitud de compra de seis juegos de juntas, vinculada al proyecto Harbour Water.")),
      screens: [
        { title: L("My purchase requests", "Mis solicitudes de compra"), cols: [L("What", "Qué"), L("For", "Para"), L("Estimate", "Estimado"), L("Status", "Estado")], rows: [row([L("Hi-vis vests", "Chalecos reflectantes"), "Harbour Water", money(180)], [L("Ordered", "Pedida"), "green"])], buttons: [btn("new", L("New request", "Nueva solicitud"), "primary")] },
        { title: L("New request", "Nueva solicitud"), fields: [{ id: "what", label: L("Description", "Descripción"), value: "" }, { label: L("Quantity", "Cantidad"), value: "6" }, { label: L("Estimated price each", "Precio estimado"), value: money(310) }, { label: L("What it is for", "Para qué es"), value: L("Harbour Water maintenance", "Mantenimiento Harbour Water") }], buttons: [btn("submit", L("Submit", "Enviar"), "primary")] },
        { title: L("My purchase requests", "Mis solicitudes de compra"), cols: [L("What", "Qué"), L("For", "Para"), L("Estimate", "Estimado"), L("Status", "Estado")], rows: [row([L("Pump seals, 6 sets", "Juntas de bomba, 6 juegos"), "Harbour Water", money(1860)], [L("Waiting for approval", "Pendiente de aprobar"), "amber"], "mine", true), row([L("Hi-vis vests", "Chalecos reflectantes"), "Harbour Water", money(180)], [L("Ordered", "Pedida"), "green"])], toast: L("Sent for approval: above the $1,000 request limit.", "Enviada a aprobar: supera el límite de 1.000 € por solicitud.") },
      ],
      steps: [{ target: "new", to: 1 }, { target: "what", type: L("Pump seals, 6 sets", "Juntas de bomba, 6 juegos"), to: 1 }, { target: "submit", to: 2 }],
    },
    intro("sarah", L("Sarah is the operations manager. Requests above the limit wait for her.", "Sarah es la directora de operaciones. Las solicitudes que superan el límite esperan su decisión."), card(L("Request to decide", "Solicitud por decidir"), L("Marcus's request is above the limit, so an approver has to look at it before anything is ordered.", "La solicitud de Marcus supera el límite, así que un aprobador debe revisarla antes de pedir nada."))),
    {
      t: "screen", who: "sarah", nav: navBuy, navActive: 0,
      screens: [
        { title: L("Purchase requests", "Solicitudes de compra"), cols: reqCols, rows: [row(["Marcus Reid", L("Pump seals, 6 sets", "Juntas de bomba, 6 juegos"), money(1860)], [L("To decide", "Por decidir"), "amber"], "r")], buttons: [btn("approve", L("Approve", "Aprobar"), "primary"), btn("reject", L("Reject", "Rechazar"), "ghost")] },
        { title: L("Purchase requests", "Solicitudes de compra"), cols: reqCols, rows: [row(["Marcus Reid", L("Pump seals, 6 sets", "Juntas de bomba, 6 juegos"), money(1860)], [L("Approved", "Aprobada"), "green"], "r", true)], toast: L("Approved. The buyer can now order it.", "Aprobada. El comprador ya puede pedirla.") },
      ],
      steps: [{ target: "approve", to: 1 }],
    },
    intro("liam", L("Liam is the warehouse coordinator. He buys and receives the goods.", "Liam es el coordinador de almacén. Compra y recibe las mercancías."), card(L("Ready to order", "Lista para pedir"), L("The approved request reaches Liam. He orders from an approved supplier, then checks the delivery in.", "La solicitud aprobada llega a Liam. Pide a un proveedor aprobado y luego da entrada a la entrega."))),
    {
      t: "screen", who: "liam", nav: navBuy, navActive: 0,
      task: card(L("Liam's task", "Tarea de Liam"), L("Order the seals, receive them, and inspect them before anyone can use them.", "Pedir las juntas, recibirlas e inspeccionarlas antes de que nadie las use.")),
      screens: [
        { title: L("Purchase requests", "Solicitudes de compra"), cols: reqCols, rows: [row(["Marcus Reid", L("Pump seals, 6 sets", "Juntas de bomba, 6 juegos"), money(1860)], [L("Approved", "Aprobada"), "green"], "r")], buttons: [btn("order", L("Order 1 from a supplier", "Pedir 1 a un proveedor"), "primary")] },
        { title: L("Order from a supplier", "Pedir a un proveedor"), fields: [{ label: L("Supplier (approved only)", "Proveedor (solo aprobados)"), value: "Aquaflow Parts" }, { label: L("Lines", "Líneas"), value: L("Pump seals, 6 sets", "Juntas de bomba, 6 juegos") }], buttons: [btn("raise", L("Raise the order", "Crear el pedido"), "primary")] },
        { title: "PO-0031 · Aquaflow Parts", sub: L("Draft order: check the prices", "Pedido en borrador: revisa los precios"), cols: poCols, rows: [row([L("Pump seals, set", "Juntas de bomba, juego"), "6", money(310)], [L("Draft", "Borrador"), "gray"])], buttons: [btn("submit", L("Submit", "Enviar"), "primary")] },
        { title: "PO-0031 · Aquaflow Parts", cols: poCols, rows: [row([L("Pump seals, set", "Juntas de bomba, juego"), "6", money(310)], [L("Approved", "Aprobado"), "green"])], banner: { text: L("Approved: within the limit.", "Aprobado: dentro del límite."), tone: "green" }, buttons: [btn("receive", L("Receive", "Recibir"), "primary")] },
        { title: L("Receive goods", "Recibir mercancía"), fields: [{ label: L("Quantity", "Cantidad"), value: "6" }, { label: L("Delivery note", "Albarán"), value: "DN-4471" }, { label: L("Receiving location", "Ubicación de recepción"), value: L("Receiving", "Recepción") }], buttons: [btn("confirm", L("Receive", "Recibir"), "primary")] },
        { title: L("Deliveries", "Entregas"), cols: [L("Line", "Línea"), L("Qty", "Cant."), L("Delivery note", "Albarán"), L("Status", "Estado")], rows: [row([L("Pump seals, set", "Juntas de bomba, juego"), "6", "DN-4471"], [L("Waiting for inspection (quarantined)", "Pendiente de inspección (en cuarentena)"), "amber"], "d", true)], banner: { text: L("Received into quarantine: inspect it before use.", "Recibido en cuarentena: inspecciónalo antes de usarlo."), tone: "amber" }, buttons: [btn("inspect", L("Inspect", "Inspeccionar"), "primary")] },
        { title: L("Inspection", "Inspección"), sub: L("Form from the purchasing spec", "Formulario de la especificación de compra"), fields: [{ label: L("Seal diameter matches drawing", "Diámetro de junta según plano"), value: L("Pass", "Correcto") }, { label: L("No visible damage", "Sin daños visibles"), value: L("Pass", "Correcto") }, { label: L("Result", "Resultado"), value: L("Accept the delivery", "Aceptar la entrega") }], buttons: [btn("record", L("Record inspection", "Registrar inspección"), "primary")] },
        { title: L("Deliveries", "Entregas"), cols: [L("Line", "Línea"), L("Qty", "Cant."), L("Delivery note", "Albarán"), L("Status", "Estado")], rows: [row([L("Pump seals, set", "Juntas de bomba, juego"), L("6 of 6", "6 de 6"), "DN-4471"], [L("Accepted", "Aceptada"), "green"], "d", true)], toast: L("Accepted goods left quarantine and are in stock.", "Las mercancías aceptadas salieron de cuarentena y están en stock.") },
      ],
      steps: [{ target: "order", to: 1 }, { target: "raise", to: 2 }, { target: "submit", to: 3 }, { target: "receive", to: 4 }, { target: "confirm", to: 5 }, { target: "inspect", to: 6 }, { target: "record", to: 7 }],
    },
    intro("grace", L("Grace handles accounts. She enters supplier invoices as they arrive.", "Grace lleva la contabilidad. Introduce las facturas de proveedor cuando llegan."), card(L("Invoice arrived", "Factura recibida"), L("Aquaflow's invoice is in. Grace enters it and the system compares it with what was ordered and accepted.", "Llegó la factura de Aquaflow. Grace la introduce y el sistema la compara con lo pedido y aceptado."))),
    {
      t: "screen", who: "grace", nav: navBuy, navActive: 2,
      screens: [
        { title: "PO-0031 · Aquaflow Parts", sub: L("Received and accepted: 6", "Recibido y aceptado: 6"), cols: poCols, rows: [row([L("Pump seals, set", "Juntas de bomba, juego"), "6", money(310)], [L("Received", "Recibido"), "green"])], buttons: [btn("enter", L("Enter an invoice", "Introducir una factura"), "primary")] },
        { title: L("Invoice or credit note", "Factura o abono"), fields: [{ id: "inv", label: L("Invoice number", "Número de factura"), value: "" }, { label: L("Quantity", "Cantidad"), value: "6" }, { label: L("Unit price", "Precio unidad"), value: money(310) }], buttons: [btn("match", L("Enter and match", "Introducir y conciliar"), "primary")] },
        { title: L("Supplier invoices", "Facturas de proveedor"), cols: [L("Invoice", "Factura"), L("Supplier", "Proveedor"), L("Amount", "Importe"), L("Status", "Estado")], rows: [row(["AQ-20931", "Aquaflow Parts", money(1860)], [L("Matches: ready to approve", "Coincide: lista para aprobar"), "blue"], "i", true)], banner: { text: L("Entered: it matches, ready to approve.", "Introducida: coincide, lista para aprobar."), tone: "green" } },
      ],
      steps: [{ target: "enter", to: 1 }, { target: "inv", type: "AQ-20931", to: 1 }, { target: "match", to: 2 }],
    },
    {
      t: "screen", who: "sarah", nav: navBuy, navActive: 2,
      task: card(L("Sarah's task", "Tarea de Sarah"), L("Approve the matching invoice. Grace entered it and Liam received the goods, so neither of them can.", "Aprobar la factura que coincide. Grace la introdujo y Liam recibió la mercancía, así que ninguno de los dos puede hacerlo.")),
      screens: [
        { title: L("Supplier invoices", "Facturas de proveedor"), cols: [L("Invoice", "Factura"), L("Supplier", "Proveedor"), L("Amount", "Importe"), L("Status", "Estado")], rows: [row(["AQ-20931", "Aquaflow Parts", money(1860)], [L("Matches: ready to approve", "Coincide: lista para aprobar"), "blue"], "i")], buttons: [btn("approve", L("Approve", "Aprobar"), "primary")] },
        { title: L("Supplier invoices", "Facturas de proveedor"), cols: [L("Invoice", "Factura"), L("Supplier", "Proveedor"), L("Amount", "Importe"), L("Status", "Estado")], rows: [row(["AQ-20931", "Aquaflow Parts", money(1860)], [L("Approved for payment", "Aprobada para pago"), "green"], "i", true)], toast: L("Approved. It can now be exported to accounting.", "Aprobada. Ya se puede exportar a contabilidad.") },
      ],
      steps: [{ target: "approve", to: 1 }],
      result: card(L("One chain, four people", "Una cadena, cuatro personas"), L("Marcus asked, Sarah approved, Liam ordered and inspected, Grace matched the invoice. Each step is recorded.", "Marcus pidió, Sarah aprobó, Liam pidió e inspeccionó y Grace concilió la factura. Cada paso queda registrado.")),
    },
  ],
};

// ---- 4. new starter training: exam, practical, qualified ---------------------
const qCols = [L("Question", "Pregunta"), L("Type", "Tipo"), L("Source", "Origen"), L("Status", "Estado")];
const mc = L("Multiple choice", "Test");
const qs = (tone: [string, FlowTone]) => [
  row([L("What torque is set for the M12 frame bolts?", "¿Qué par se fija en los pernos M12 del bastidor?"), mc, "Torque procedure rev C"], tone),
  row([L("When must a torque wrench be recalibrated?", "¿Cuándo hay que recalibrar una llave dinamométrica?"), mc, "Torque procedure rev C"], tone),
  row([L("What do you do if a bolt fails the torque check?", "¿Qué se hace si un perno no pasa la comprobación de par?"), mc, "Torque procedure rev C"], tone),
];
const trainNav = [L("Courses", "Cursos"), L("Records", "Registros"), L("Profiles", "Perfiles")];
const myTrainNav = [L("My training", "Mi formación"), L("My tasks", "Mis tareas"), L("My leave", "Mis vacaciones")];
const trainDemo: FlowDemo = {
  id: "training-qualified",
  heading: L("Train a new starter: exam, practical, qualified", "Forma a una persona nueva: examen, práctica y cualificación"),
  headingAccent: L("qualified", "cualificación"),
  source: "training.md 2, 3, 5 (and hr.md 3)",
  start: card(L("New starter training", "Formación de una persona nueva"), L("AI drafts the exam, a person approves it, the trainee sits it, and a qualified assessor signs off the practical.", "La IA redacta el examen, una persona lo aprueba, la persona lo hace y un evaluador cualificado firma la práctica.")),
  people: people("priya", "zoe", "ben"),
  beats: [
    intro("priya", L("Priya is the HR adviser and the training manager. Zoe has just joined as an assembly operator.", "Priya es la asesora de RR. HH. y responsable de formación. Zoe acaba de entrar como operaria de montaje."), card(L("New starter", "Persona nueva"), L("Zoe will fit motors, which needs Torque tightening level 3. Priya prepares the course and its exam.", "Zoe montará motores, y para eso necesita Apriete de par nivel 3. Priya prepara el curso y su examen."))),
    {
      t: "screen", who: "priya", nav: trainNav, navActive: 0,
      task: card(L("Priya's task", "Tarea de Priya"), L("Generate exam questions from the procedure, approve them, publish the course and assign it to Zoe.", "Generar preguntas de examen desde el procedimiento, aprobarlas, publicar el curso y asignarlo a Zoe.")),
      screens: [
        { title: L("Torque tightening, level 3", "Apriete de par, nivel 3"), sub: L("Draft · Documents and questions", "Borrador · Documentos y preguntas"), fields: [{ label: L("Document", "Documento"), value: "Torque procedure rev C.pdf" }, { label: L("How many questions", "Cuántas preguntas"), value: "10" }], buttons: [btn("gen", L("Generate from documents", "Generar desde los documentos"), "primary")] },
        { title: L("Torque tightening, level 3", "Apriete de par, nivel 3"), sub: L("Questions written by AI, from the documents only", "Preguntas escritas por la IA, solo desde los documentos"), cols: qCols, rows: qs([L("To review", "Por revisar"), "amber"]), buttons: [btn("approve", L("Approve all shown", "Aprobar las mostradas"), "primary")] },
        { title: L("Torque tightening, level 3", "Apriete de par, nivel 3"), sub: L("Questions approved by a person", "Preguntas aprobadas por una persona"), cols: qCols, rows: qs([L("Approved", "Aprobada"), "green"]), buttons: [btn("publish", L("Publish", "Publicar"), "primary")] },
        { title: L("Torque tightening, level 3", "Apriete de par, nivel 3"), sub: L("Published · exam of 10 random questions", "Publicado · examen de 10 preguntas al azar"), fields: [{ label: L("Pass mark", "Nota de corte"), value: "80%" }, { label: L("Attempts allowed", "Intentos"), value: "3" }], toast: L("Published. Only approved questions are used.", "Publicado. Solo se usan preguntas aprobadas."), buttons: [btn("assign", L("Assign people", "Asignar personas"), "primary")] },
        { title: L("Assign people", "Asignar personas"), fields: [{ label: "Zoe Ferrari", value: L("Assembly operator", "Operaria de montaje"), opt: true, on: true, id: "zoe" }, { label: "Dylan Hart", value: L("Subcontractor", "Subcontratista"), opt: true }], buttons: [btn("assign1", L("Assign 1", "Asignar 1"), "primary")] },
        { title: L("Torque tightening, level 3", "Apriete de par, nivel 3"), sub: L("Published", "Publicado"), cols: [L("Person", "Persona"), L("Assigned", "Asignada"), L("Due", "Vence"), L("Status", "Estado")], rows: [row(["Zoe Ferrari", L("Today", "Hoy"), L("20 Mar", "20 mar")], [L("Assigned", "Asignada"), "blue"])], toast: L("Assigned. Zoe sees it in My training.", "Asignado. Zoe lo ve en Mi formación.") },
      ],
      steps: [{ target: "gen", to: 1 }, { target: "approve", to: 2 }, { target: "publish", to: 3 }, { target: "assign", to: 4 }, { target: "assign1", to: 5 }],
    },
    intro("zoe", L("Zoe is the new assembly operator. She signs in and finds her training waiting.", "Zoe es la nueva operaria de montaje. Inicia sesión y encuentra su formación esperándola."), card(L("Training assigned", "Formación asignada"), L("The course has a due date. Zoe sits the multiple-choice exam, drawn at random from the approved questions.", "El curso tiene fecha límite. Zoe hace el examen tipo test, extraído al azar de las preguntas aprobadas."))),
    {
      t: "screen", who: "zoe", nav: myTrainNav, navActive: 0,
      screens: [
        { title: L("My training", "Mi formación"), cols: [L("Course", "Curso"), L("Type", "Tipo"), L("Due", "Vence"), L("Status", "Estado")], rows: [row([L("Torque tightening, level 3", "Apriete de par, nivel 3"), L("Exam", "Examen"), L("20 Mar", "20 mar")], [L("Assigned", "Asignada"), "blue"], "course")], buttons: [btn("sit", L("Sit the exam", "Hacer el examen"), "primary")] },
        { title: L("Exam: 10 questions", "Examen: 10 preguntas"), sub: L("Pass mark 80%. Showing question 1 of 10.", "Nota de corte 80%. Se muestra la pregunta 1 de 10."), fields: [{ label: L("What torque is set for the M12 frame bolts?", "¿Qué par se fija en los pernos M12 del bastidor?") }, { id: "a", label: "A", value: "18 Nm", opt: true }, { id: "b", label: "B", value: "22 Nm", opt: true }, { id: "c", label: "C", value: "30 Nm", opt: true }], buttons: [btn("submit", L("Submit", "Enviar"), "primary")] },
        { title: L("Exam: 10 questions", "Examen: 10 preguntas"), sub: L("Pass mark 80%. Showing question 1 of 10.", "Nota de corte 80%. Se muestra la pregunta 1 de 10."), fields: [{ label: L("What torque is set for the M12 frame bolts?", "¿Qué par se fija en los pernos M12 del bastidor?") }, { id: "a", label: "A", value: "18 Nm", opt: true }, { id: "b", label: "B", value: "22 Nm", opt: true, on: true }, { id: "c", label: "C", value: "30 Nm", opt: true }], buttons: [btn("submit", L("Submit exam", "Enviar examen"), "primary")] },
        { title: L("My training", "Mi formación"), cols: [L("Course", "Curso"), L("Type", "Tipo"), L("Result", "Resultado"), L("Status", "Estado")], rows: [row([L("Torque tightening, level 3", "Apriete de par, nivel 3"), L("Exam", "Examen"), L("9 of 10", "9 de 10")], [L("Exam passed: practical next", "Examen aprobado: falta la práctica"), "amber"], "course", true)], banner: { text: L("Passed. An assessor signs off your practical.", "Aprobado. Un evaluador firma tu práctica."), tone: "green" } },
      ],
      steps: [{ target: "sit", to: 1 }, { target: "b", to: 2 }, { target: "submit", to: 3 }],
    },
    intro("ben", L("Ben is the production supervisor. He holds Torque tightening at level 4, so he can assess others.", "Ben es el jefe de producción. Tiene Apriete de par nivel 4, así que puede evaluar a otros."), card(L("Practical to assess", "Práctica por evaluar"), L("A trainee cannot sign off their own practical. Ben watches Zoe tighten a bolt on the rig, then records the result.", "Nadie puede firmar su propia práctica. Ben ve a Zoe apretar un perno en el banco y registra el resultado."))),
    {
      t: "screen", who: "ben", nav: myTrainNav, navActive: 0,
      screens: [
        { title: L("My training", "Mi formación"), sub: L("Practicals to assess", "Prácticas por evaluar"), cols: [L("Person", "Persona"), L("Course", "Curso"), L("Exam", "Examen"), L("Status", "Estado")], rows: [row(["Zoe Ferrari", L("Torque tightening, level 3", "Apriete de par, nivel 3"), L("9 of 10", "9 de 10")], [L("Waiting for sign-off", "Pendiente de firma"), "amber"], "z")], buttons: [btn("sign", L("Sign off", "Firmar"), "primary")] },
        { title: L("Sign off the practical", "Firmar la práctica"), sub: "Zoe Ferrari · " + "Torque tightening, level 3", fields: [{ id: "obs", label: L("What you observed (optional)", "Qué has observado (opcional)"), value: "" }, { label: L("Result", "Resultado"), value: L("Passed", "Aprobada") }], buttons: [btn("submit", L("Submit", "Enviar"), "primary")] },
        { title: L("Records", "Registros"), cols: [L("Person", "Persona"), L("Skill", "Habilidad"), L("Level", "Nivel"), L("Valid until", "Válido hasta")], rows: [row(["Zoe Ferrari", L("Torque tightening", "Apriete de par"), L("3 · Independent", "3 · Autónoma"), L("12 months", "12 meses")], [L("Qualified", "Cualificada"), "green"], "rec", true)], toast: L("Signed off. The record keeps who assessed and when.", "Firmada. El registro guarda quién evaluó y cuándo.") },
      ],
      steps: [{ target: "sign", to: 1 }, { target: "obs", type: L("Tightened four M12 bolts to 22 Nm on the rig", "Apretó cuatro pernos M12 a 22 Nm en el banco"), to: 1 }, { target: "submit", to: 2 }],
      result: card(L("Qualified", "Cualificada"), L("Zoe now holds a valid record with an expiry date. The workstation will let her do the operation.", "Zoe tiene ya un registro válido con fecha de caducidad. El puesto de trabajo le permitirá hacer la operación.")),
    },
  ],
};

// ---- 5. manufacturing job on the workstation with traceability ---------------
const unitCols = [L("Part", "Pieza"), L("Needed", "Necesaria"), L("Scanned", "Escaneada"), L("Status", "Estado")];
const unitTitle = "PS-100 · PS100-0042 · " + "Fit motor";
const partsWaiting = (motor: boolean) => [
  row([L("Motor", "Motor"), "1", motor ? "MOT-8841" : "-"], motor ? [L("Issued from stock", "Sacada de stock"), "green"] : [L("Waiting", "Pendiente"), "gray"], "motor", motor),
  row([L("Fastener kit", "Kit de tornillería"), "1", "-"], [L("Waiting", "Pendiente"), "gray"]),
];
const wsDemo: FlowDemo = {
  id: "workstation-traceability",
  heading: L("Build a pump skid at the workstation, with every part traced", "Monta un equipo de bombeo en el puesto de trabajo, con cada pieza trazada"),
  headingAccent: L("every part traced", "cada pieza trazada"),
  source: "manufacturing.md 6, 7, 8",
  start: card(L("Shop-floor build", "Montaje en taller"), L("An operator builds a unit at the tablet, a failed check holds it, and the supervisor decides. Every part and person is on record.", "Una operaria monta una unidad en la tableta, una comprobación fallida la retiene y el jefe de producción decide. Cada pieza y persona queda registrada.")),
  people: people("zoe", "ben"),
  beats: [
    intro("zoe", L("Zoe is an assembly operator, now qualified for torque tightening. She works at the shop-floor tablet.", "Zoe es operaria de montaje y ya está cualificada en apriete de par. Trabaja en la tableta del taller."), card(L("Pump skid job", "Trabajo de equipo de bombeo"), L("A released job is waiting at Assembly bench 1. Zoe signs in with her PIN and builds unit 42.", "Hay un trabajo liberado en el banco de montaje 1. Zoe entra con su PIN y monta la unidad 42."))),
    {
      t: "screen", who: "zoe", nav: [L("Workstation", "Puesto de trabajo")], navActive: 0,
      task: card(L("Zoe's task", "Tarea de Zoe"), L("Scan the unit and the motor, then record the torque check for the fit-motor step.", "Escanear la unidad y el motor, y registrar la comprobación de par del paso de montaje del motor.")),
      screens: [
        { title: L("Workstation 1", "Puesto de trabajo 1"), sub: L("Signed in with PIN: Zoe Ferrari", "Sesión con PIN: Zoe Ferrari"), fields: [{ id: "unit", label: L("Scan a unit or batch", "Escanea una unidad o lote"), value: "" }], buttons: [btn("open", L("Open", "Abrir"), "primary")] },
        { title: unitTitle, banner: { text: L("Trained: Torque tightening", "Formada: apriete de par"), tone: "green" }, cols: unitCols, rows: partsWaiting(false), fields: [{ id: "part", label: L("Scan a part", "Escanea una pieza"), value: "" }] },
        { title: unitTitle, cols: unitCols, rows: partsWaiting(true), fields: [{ id: "torque", label: L("Torque measured (Nm, limit 22)", "Par medido (Nm, límite 22)"), value: "" }], buttons: [btn("record", L("Record check", "Registrar comprobación"), "primary")] },
        { title: unitTitle, banner: { text: L("Check failed: 25 Nm is above the 22 Nm limit. This step holds the unit for a decision.", "Comprobación fallida: 25 Nm supera el límite de 22 Nm. Este paso retiene la unidad hasta una decisión."), tone: "red" }, fields: [{ id: "why", label: L("What is wrong with it", "Qué le pasa"), value: "" }], buttons: [btn("hold", L("Record the step", "Registrar el paso"), "primary")] },
        { title: unitTitle, cols: unitCols, rows: partsWaiting(true), banner: { text: L("Failed: held for a decision.", "Fallida: retenida hasta una decisión."), tone: "amber" }, toast: L("Step recorded with the reason.", "Paso registrado con el motivo.") },
      ],
      steps: [{ target: "unit", type: "PS100-0042", to: 0 }, { target: "open", to: 1 }, { target: "part", type: "MOT-8841", to: 2 }, { target: "torque", type: "25", to: 2 }, { target: "record", to: 3 }, { target: "why", type: L("Torque over the limit on the first try", "Par por encima del límite al primer intento"), to: 3 }, { target: "hold", to: 4 }],
    },
    intro("ben", L("Ben is the production supervisor. He decides what happens to held units.", "Ben es el jefe de producción. Decide qué pasa con las unidades retenidas."), card(L("Unit held", "Unidad retenida"), L("The failed check put unit 42 on hold. Ben decides, then follows the unit's parts and people back.", "La comprobación fallida dejó la unidad 42 retenida. Ben decide y luego sigue hacia atrás las piezas y personas de la unidad."))),
    {
      t: "screen", who: "ben", nav: [L("Jobs", "Trabajos"), L("Traceability", "Trazabilidad")], navActive: 0,
      screens: [
        { title: L("Job PS-100 skids", "Trabajo equipos PS-100"), cols: [L("Unit", "Unidad"), L("Step", "Paso"), L("Operator", "Operaria"), L("Status", "Estado")], rows: [row(["PS100-0042", L("Fit motor", "Montar motor"), "Zoe Ferrari"], [L("Failed: held", "Fallida: retenida"), "red"], "u")], buttons: [btn("decide", L("Decide", "Decidir"), "primary")] },
        { title: L("Decide on the unit", "Decidir sobre la unidad"), sub: "PS100-0042", fields: [{ label: L("Decision", "Decisión"), value: L("Send to rework", "Enviar a retrabajo") }, { id: "note", label: L("Note", "Nota"), value: "" }], buttons: [btn("save", L("Save", "Guardar"), "primary")] },
        { title: L("Job PS-100 skids", "Trabajo equipos PS-100"), cols: [L("Unit", "Unidad"), L("Step", "Paso"), L("Operator", "Operaria"), L("Status", "Estado")], rows: [row(["PS100-0042", L("Fit motor", "Montar motor"), "Zoe Ferrari"], [L("In rework", "En retrabajo"), "blue"], "u", true)], toast: L("Decision saved.", "Decisión guardada."), buttons: [btn("trace", L("Trace this unit", "Trazar esta unidad"), "primary")] },
        { title: L("Traceability", "Trazabilidad"), sub: "PS100-0042", cols: [L("Part", "Pieza"), L("Serial or batch", "Serie o lote"), L("Step", "Paso"), L("Done by", "Hecho por")], rows: [row([L("Motor", "Motor"), "MOT-8841", L("Fit motor", "Montar motor")], ["Zoe Ferrari", "gray"]), row([L("Frame", "Bastidor"), "FRM-1190", L("Frame prep", "Preparar bastidor")], ["Zoe Ferrari", "gray"])], banner: { text: L("Torque check: 25 Nm, failed, held, sent to rework.", "Comprobación de par: 25 Nm, fallida, retenida, enviada a retrabajo."), tone: "amber" } },
      ],
      steps: [{ target: "decide", to: 1 }, { target: "note", type: L("Retorque with TW-03 and check again", "Reapretar con TW-03 y volver a comprobar"), to: 1 }, { target: "save", to: 2 }, { target: "trace", to: 3 }],
      result: card(L("Traced both ways", "Trazado en ambos sentidos"), L("From one unit Ben sees every part, serial or batch and operator. From a batch he can find every unit that used it.", "Desde una unidad Ben ve cada pieza, serie o lote y operaria. Desde un lote puede encontrar todas las unidades que lo usaron.")),
    },
  ],
};

// ---- 6. health and safety: report a risk, action it, close it --------------
const rnCols = [L("Reference", "Referencia"), L("Risk", "Riesgo"), L("Where", "Dónde"), L("Status", "Estado")];
const hsNav = [L("Risk notices", "Avisos de riesgo"), L("SWMS", "SWMS"), L("Toolbox meetings", "Charlas de seguridad")];
const risk = L("Loose handrail, level 2", "Barandilla suelta, planta 2");
const safetyDemo: FlowDemo = {
  id: "risk-notice",
  heading: L("Report a risk on site, action it, close it", "Informa de un riesgo en obra, actúa y ciérralo"),
  headingAccent: L("close it", "ciérralo"),
  source: "health-safety.md 1",
  start: card(L("Risk notice", "Aviso de riesgo"), L("Anyone on site can report a hazard in a minute, and the safety team actions it and closes it with a history of every change.", "Cualquiera en obra puede avisar de un peligro en un minuto, y el equipo de seguridad actúa y lo cierra con el historial de cada cambio.")),
  people: people("liam", "benSite"),
  beats: [
    intro("liam", L("Liam is the warehouse coordinator. On a delivery run he notices a loose handrail.", "Liam es el coordinador de almacén. En un reparto ve una barandilla suelta."), card(L("Hazard seen", "Peligro detectado"), L("Someone could fall. Liam reports it straight away, from the menu, with where it is and how serious it looks.", "Alguien podría caerse. Liam lo notifica enseguida desde el menú, con el lugar y la gravedad."))),
    {
      t: "screen", who: "liam", nav: hsNav, navActive: 0,
      task: card(L("Liam's task", "Tarea de Liam"), L("Report the risk with its location, rating and what was done straight away.", "Notificar el riesgo con su lugar, su valoración y lo que se hizo de inmediato.")),
      screens: [
        { title: L("Risk notices", "Avisos de riesgo"), cols: rnCols, rows: [row(["RN-004", L("Cable across walkway", "Cable cruzando el paso"), L("Workshop", "Taller")], [L("Closed", "Cerrado"), "gray"])], buttons: [btn("report", L("Report a risk", "Notificar un riesgo"), "primary")] },
        { title: L("Report a risk", "Notificar un riesgo"), fields: [{ id: "title", label: L("Title", "Título"), value: "" }, { label: L("Where", "Dónde"), value: "Eastern Creek DC, level 2" }, { label: L("How serious is it?", "¿Qué gravedad tiene?"), value: L("Medium: likely, moderate", "Media: probable, moderada") }, { label: L("Was anyone hurt?", "¿Hubo heridos?"), value: L("No", "No") }, { label: L("Done straight away", "Hecho de inmediato"), value: L("Area taped off", "Zona acordonada") }], buttons: [btn("save", L("Save", "Guardar"), "primary")] },
        { title: L("Risk notices", "Avisos de riesgo"), cols: rnCols, rows: [row(["RN-005", risk, "Eastern Creek DC"], [L("Open", "Abierto"), "amber"], "rn", true), row(["RN-004", L("Cable across walkway", "Cable cruzando el paso"), L("Workshop", "Taller")], [L("Closed", "Cerrado"), "gray"])], toast: L("Saved as RN-005 and logged in its history.", "Guardado como RN-005 y anotado en su historial.") },
      ],
      steps: [{ target: "report", to: 1 }, { target: "title", type: risk, to: 1 }, { target: "save", to: 2 }],
    },
    intro("benSite", L("Ben is the production supervisor. He is on the safety team.", "Ben es el jefe de producción. Forma parte del equipo de seguridad."), card(L("Open notice", "Aviso abierto"), L("RN-005 is waiting. Ben fixes the problem, records what was done and closes the notice.", "RN-005 está esperando. Ben arregla el problema, registra lo que se hizo y cierra el aviso."))),
    {
      t: "screen", who: "benSite", nav: hsNav, navActive: 0,
      screens: [
        { title: L("Risk notices", "Avisos de riesgo"), sub: L("Filter: Open", "Filtro: abiertos"), cols: rnCols, rows: [row(["RN-005", risk, "Eastern Creek DC"], [L("Open", "Abierto"), "amber"], "rn")] },
        { title: "RN-005 · " + risk, sub: L("Follow-up by the safety team", "Seguimiento del equipo de seguridad"), fields: [{ id: "action", label: L("Action taken", "Acción realizada"), value: "" }, { label: L("Closed by", "Cerrado por"), value: "Ben Kowalski" }], buttons: [btn("actioned", L("Mark as actioned", "Marcar como resuelto"), "primary")] },
        { title: "RN-005 · " + risk, banner: { text: L("Actioned", "Resuelto"), tone: "blue" }, fields: [{ label: L("Action taken", "Acción realizada"), value: L("Handrail refixed and load tested", "Barandilla refijada y probada con carga") }], buttons: [btn("close", L("Close", "Cerrar"), "primary")] },
        { title: L("Risk notices", "Avisos de riesgo"), cols: rnCols, rows: [row(["RN-005", risk, "Eastern Creek DC"], [L("Closed", "Cerrado"), "green"], "rn", true)], toast: L("Closed. History shows each change, who and when.", "Cerrado. El historial muestra cada cambio, quién y cuándo.") },
      ],
      steps: [{ target: "rn", to: 1 }, { target: "action", type: L("Handrail refixed and load tested", "Barandilla refijada y probada con carga"), to: 1 }, { target: "actioned", to: 2 }, { target: "close", to: 3 }],
      result: card(L("Closed in a day", "Cerrado en un día"), L("The hazard went from a report to a fix with a full history, and nobody had to chase a paper form.", "El peligro pasó de un aviso a una solución con historial completo, sin perseguir un formulario en papel.")),
    },
  ],
};

// ---- 7. social posting and comments ----------------------------------------
const socialDemo: FlowDemo = {
  id: "social",
  heading: L("Write one post for every channel, then answer the comments", "Escribe una publicación para todos los canales y responde a los comentarios"),
  headingAccent: L("answer the comments", "responde a los comentarios"),
  source: "comms.md 3, 4",
  start: card(L("Social posting", "Publicar en redes"), L("The managing director connects the accounts once. The sales manager writes one post for every channel and answers comments from one inbox.", "El director general conecta las cuentas una vez. El director comercial escribe una publicación para todos los canales y responde a los comentarios desde una bandeja.")),
  people: people("david", "tom"),
  beats: [
    intro("david", L("David is the managing director. He sets up the company's social accounts.", "David es el director general. Configura las cuentas de redes de la empresa."), card(L("Accounts to connect", "Cuentas por conectar"), L("Nobody can post until an account is connected. David does it once, in Admin.", "Nadie puede publicar hasta conectar una cuenta. David lo hace una vez, en Administración."))),
    {
      t: "screen", who: "david", nav: [L("Social connections", "Conexiones sociales"), L("Users", "Usuarios"), L("Automations", "Automatizaciones")], navActive: 0,
      screens: [
        { title: L("Social connections", "Conexiones sociales"), cols: [L("Account", "Cuenta"), L("Kind", "Tipo"), L("Added by", "Añadida por"), L("Status", "Estado")], rows: [row([L("Company page", "Página de empresa"), L("Business", "Empresa"), "-"], [L("Not connected", "Sin conectar"), "gray"]), row([L("Photo feed", "Perfil de fotos"), L("Business", "Empresa"), "-"], [L("Not connected", "Sin conectar"), "gray"])], buttons: [btn("add", L("Add or reconnect an account", "Añadir o reconectar una cuenta"), "primary")] },
        { title: L("Add an account", "Añadir una cuenta"), fields: [{ label: L("Network", "Red"), value: L("Company page", "Página de empresa") }, { label: L("Sign in", "Inicio de sesión"), value: L("Approve access on the network's own page", "Aprueba el acceso en la página de la propia red") }], buttons: [btn("connect", L("Connect", "Conectar"), "primary")] },
        { title: L("Social connections", "Conexiones sociales"), cols: [L("Account", "Cuenta"), L("Kind", "Tipo"), L("Added by", "Añadida por"), L("Status", "Estado")], rows: [row([L("Company page", "Página de empresa"), L("Business", "Empresa"), "David"], [L("Connected", "Conectada"), "green"], "acc", true), row([L("Photo feed", "Perfil de fotos"), L("Business", "Empresa"), "David"], [L("Connected", "Conectada"), "green"])], toast: L("Connected. Sales can now post.", "Conectada. Ventas ya puede publicar.") },
      ],
      steps: [{ target: "add", to: 1 }, { target: "connect", to: 2 }],
    },
    intro("tom", L("Tom runs sales and writes the company's posts.", "Tom dirige ventas y escribe las publicaciones de la empresa."), card(L("Good news to share", "Buena noticia que compartir"), L("The Harbour Water pump station upgrade finished early. Tom writes one post and schedules it for every channel.", "La mejora de la estación de bombeo de Harbour Water terminó antes de lo previsto. Tom escribe una publicación y la programa para todos los canales."))),
    {
      t: "screen", who: "tom", nav: [L("Posts", "Publicaciones"), L("Comments", "Comentarios")], navActive: 0,
      task: card(L("Tom's task", "Tarea de Tom"), L("Write the post, schedule it for Tuesday morning, then reply to a customer's comment.", "Escribir la publicación, programarla para el martes por la mañana y responder al comentario de un cliente.")),
      screens: [
        { title: L("Posts", "Publicaciones"), sub: L("Write once, publish to every channel", "Escribe una vez, publica en todos los canales"), cols: [L("Post", "Publicación"), L("Where", "Dónde"), L("When", "Cuándo"), L("Status", "Estado")], rows: [row([L("Spring maintenance offer", "Oferta de mantenimiento de primavera"), L("Company page", "Página de empresa"), L("12 Feb", "12 feb")], [L("Published", "Publicada"), "green"])], buttons: [btn("new", L("New post", "Nueva publicación"), "primary")] },
        { title: L("New post", "Nueva publicación"), fields: [{ label: L("Post to", "Publicar en"), value: L("Company page, Photo feed", "Página de empresa, Perfil de fotos") }, { id: "text", label: L("What do you want to share?", "¿Qué quieres compartir?"), value: "" }, { label: L("When to post", "Cuándo publicar"), value: L("Schedule: Tue 9:00", "Programar: mar 9:00") }], buttons: [btn("post", L("Post", "Publicar"), "primary")] },
        { title: L("Posts", "Publicaciones"), cols: [L("Post", "Publicación"), L("Where", "Dónde"), L("When", "Cuándo"), L("Status", "Estado")], rows: [row([L("Harbour Water pump station finished", "Estación de bombeo de Harbour Water terminada"), L("Both channels", "Ambos canales"), L("Tue 9:00", "Mar 9:00")], [L("Scheduled", "Programada"), "blue"], "p", true), row([L("Spring maintenance offer", "Oferta de mantenimiento de primavera"), L("Company page", "Página de empresa"), L("12 Feb", "12 feb")], [L("Published", "Publicada"), "green"])], toast: L("Scheduled for both channels.", "Programada para ambos canales."), buttons: [btn("comments", L("Comments", "Comentarios"), "ghost")] },
        { title: L("Comments", "Comentarios"), sub: L("All channels in one inbox", "Todos los canales en una bandeja"), cols: [L("From", "De"), L("Comment", "Comentario"), L("Channel", "Canal"), L("Status", "Estado")], rows: [row(["Anna P.", L("Great result. Do you service filtration plants too?", "Gran resultado. ¿También mantenéis plantas de filtración?"), L("Company page", "Página de empresa")], [L("New", "Nuevo"), "blue"], "c")] },
        { title: L("Reply to Anna P.", "Responder a Anna P."), fields: [{ label: L("Comment", "Comentario"), value: L("Great result. Do you service filtration plants too?", "Gran resultado. ¿También mantenéis plantas de filtración?") }, { id: "reply", label: L("Your reply", "Tu respuesta"), value: "" }], buttons: [btn("send", L("Reply", "Responder"), "primary")] },
        { title: L("Comments", "Comentarios"), cols: [L("From", "De"), L("Comment", "Comentario"), L("Channel", "Canal"), L("Status", "Estado")], rows: [row(["Anna P.", L("Great result. Do you service filtration plants too?", "Gran resultado. ¿También mantenéis plantas de filtración?"), L("Company page", "Página de empresa")], [L("Replied", "Respondido"), "green"], "c", true)], toast: L("Reply sent.", "Respuesta enviada.") },
      ],
      steps: [{ target: "new", to: 1 }, { target: "text", type: L("Harbour Water pump station upgrade finished a week early.", "La mejora de la estación de bombeo de Harbour Water terminó una semana antes."), to: 1 }, { target: "post", to: 2 }, { target: "comments", to: 3 }, { target: "c", to: 4 }, { target: "reply", type: L("Yes, we do. Message us and we will book a visit.", "Sí, lo hacemos. Escríbenos y concertamos una visita."), to: 4 }, { target: "send", to: 5 }],
      result: card(L("One inbox", "Una sola bandeja"), L("One post went to both channels, and the comment on it was answered without leaving the CRM.", "Una publicación salió en ambos canales y su comentario se respondió sin salir del CRM.")),
    },
  ],
};

const demos = [leadDemo, leaveDemo, buyDemo, trainDemo, wsDemo, safetyDemo, socialDemo];
export const flowDemoIds = demos.map((d) => d.id);
export type FlowDemoId = (typeof flowDemoIds)[number];

export const flowDemos: Record<Locale, Record<string, FlowDemo>> = demoLocales({
  en: Object.fromEntries(demos.map((d) => [d.id, resolve(d, "en")])),
  es: Object.fromEntries(demos.map((d) => [d.id, resolve(d, "es")])),
});

/** Teams and card icons are chosen in demo-gallery.ts; the cast is in each script. */
