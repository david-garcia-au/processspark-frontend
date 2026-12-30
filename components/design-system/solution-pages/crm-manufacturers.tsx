import { Contact, FileSpreadsheet, Mail, Workflow } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";

/** The Westline story and its figures come from the lead-to-project demo. */
const value = (lang: Locale) => (lang === "es" ? "85.000 €" : "A$85,000");

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  const rows = [
    [t("Quote", "Oferta"), t(`${value(lang)}, accepted`, `${value(lang)}, aceptada`)],
    [t("Last email", "Último correo"), t("Site access confirmed", "Acceso a planta confirmado")],
    [t("Project starts", "Inicio del proyecto"), t("Monday 6 April", "Lunes 6 de abril")],
  ];
  return (
    <div className="sv-call">
      <figure>
        <blockquote>{t("“Hi, it’s Priscilla. Where are we up to with ", "«Hola, soy Priscilla. ¿Cómo va ")}<mark>{t("the conveyor", "lo de la cinta")}</mark>{t("?”", "?»")}</blockquote>
        <figcaption>{t("Jack is on leave. Tom picks up.", "Jack está de vacaciones. Contesta Tom.")}</figcaption>
      </figure>
      <div className="sv-call-card">
        <p><strong>Priscilla Ward</strong>Westline Logistics</p>
        <dl>{rows.map(([label, text]) => <div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
        <p className="sv-owner"><Portrait name="john" />{t("Tom answers without asking anyone.", "Tom responde sin preguntar a nadie.")}</p>
      </div>
    </div>
  );
}

function TypedOnce({ lang }: VisualProps) {
  const t = translator(lang);
  const stages: [string, string][] = [
    [t("Enquiry", "Consulta"), "Jack"],
    [t("Quote", "Oferta"), "Tom"],
    [t("Won", "Ganada"), "Tom"],
    [t("Project", "Proyecto"), "Sarah"],
  ];
  const facts: [from: number, label: string][] = [
    [1, "Priscilla Ward, Westline Logistics"],
    [2, t("Three priced lines from the catalogue", "Tres líneas con precio del catálogo")],
    [2, value(lang)],
    [4, t("Starts 6 April", "Empieza el 6 de abril")],
  ];
  return (
    <Exhibit
      title={t("Typed once. Still there at the end.", "Se escribe una vez. Sigue ahí al final.")}
      description={t("The customer’s details and the price you agreed carry through from the first enquiry to the project. Sales hands over the work, not a folder of emails.", "Los datos del cliente y el precio acordado pasan de la primera consulta al proyecto. Ventas entrega el trabajo, no una carpeta de correos.")}
    >
      <div className="sv-sheet sv-carry">
        <ol>
          {stages.map(([stage, who]) => <li key={stage}><strong>{stage}</strong><span>{who}</span></li>)}
        </ol>
        <ul>
          {facts.map(([from, label]) => <li key={label} style={{ gridColumnStart: from }}><span>{label}</span></li>)}
        </ul>
      </div>
    </Exhibit>
  );
}

export function crmManufacturers(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/crm-manufacturers",
    seo: {
      title: t("CRM for Manufacturers", "CRM para pymes industriales"),
      description: t(
        "A CRM for manufacturers and industrial suppliers. Keep every customer’s emails, quotes, orders and projects together, and follow up before the deal goes quiet.",
        "Un CRM para pymes industriales. Reúne los correos, las ofertas, los pedidos y los proyectos de cada cliente, y haz seguimiento antes de que se enfríe la venta."),
    },
    hero: {
      title: t("The customer calls. Anyone can answer.", "Llama un cliente. Cualquiera puede responder."),
      description: t(
        "A CRM for manufacturers that keeps each customer’s emails, quotes and projects together, so the answer doesn’t depend on who is at their desk.",
        "Un CRM para pymes industriales que reúne los correos, las ofertas y los proyectos de cada cliente, para que la respuesta no dependa de quién está en la oficina."),
      visual: Hero,
    },
    exhibit: TypedOnce,
    demo: {
      title: t("Take Westline from enquiry to project.", "Lleva a Westline de la consulta al proyecto."),
      description: t("Jack qualifies the lead, Tom wins the deal and Sarah starts the work.", "Jack califica la consulta, Tom gana la venta y Sarah pone en marcha el trabajo."),
    },
    statement: {
      title: t("Your salespeople should be with customers.", "Tus comerciales deberían estar con los clientes."),
      accent: t("Not updating the CRM.", "No rellenando el CRM."),
    },
    tabs: {
      title: t("Keep every conversation moving.", "Que ninguna conversación se enfríe."),
      description: t("See what needs a call today, what is likely to close, and who has gone quiet.", "Mira a quién hay que llamar hoy, qué ventas están cerca y quién ha dejado de contestar."),
      items: [
        {
          label: t("See the pipeline", "Ver las ventas"), title: t("Know what next quarter looks like.", "Anticipa el próximo trimestre."),
          description: t("Move deals through six stages, from first contact to won or lost. The forecast uses the values and dates your team already entered.", "Mueve cada oportunidad por seis etapas, desde el primer contacto hasta ganada o perdida. La previsión usa los importes y las fechas que tu equipo ya ha indicado."),
          illustration: scene(
            ["Tom", t("sales manager", "director comercial"), "layers"],
            [t("Open deals", "Oportunidades abiertas"), ["Westline Logistics", t("Negotiation", "Negociación"), "info"], ["Harbour Water", t("Proposal", "Propuesta"), "info"], ["St Vincent Health", t("Qualification", "Calificación"), "info"]],
            [t("One quote to chase", "Una oferta por reclamar"), t("Westline, sent 9 days ago.", "Westline, enviada hace 9 días."), "attention"],
            "john", t("What are we likely to *close by June*, and what is *stuck*?", "¿Qué es probable que *cerremos antes de junio* y qué está *parado*?")),
        },
        {
          label: t("Follow up", "Hacer seguimiento"), title: t("Never lose a deal because nobody called back.", "No pierdas una venta porque nadie devolvió la llamada."),
          description: t("Set the next step while you are still on the phone. Today’s follow-ups wait at the top of your list, linked to the customer.", "Apunta el siguiente paso mientras sigues al teléfono. Los seguimientos de hoy te esperan al principio de la lista, vinculados al cliente."),
          illustration: scene(
            ["Daniel Ross", "Harbour Water", "workflow"],
            [t("Jack’s list", "Lista de Jack"), ["Daniel Ross", t("Call Tuesday", "Llamar el martes"), "attention"], ["Mei Tan", t("Send brochure", "Enviar catálogo"), "info"], ["Priscilla Ward", t("Site visit", "Visita"), "info"]],
            [t("Each task opens the customer", "Cada tarea abre el cliente"), t("With the history beside it.", "Con su historial al lado."), "neutral"],
            "matt", t("Sounds good. *Call me on Tuesday*, once I’ve spoken to the *plant manager*.", "Me parece bien. *Llámame el martes*, cuando hable con el *jefe de planta*.")),
        },
        {
          label: t("Stay in touch", "Mantener el contacto"), title: t("Send the third email you never get round to.", "Envía ese tercer correo que nunca llega a salir."),
          description: t("Write a short series once and choose who receives it. It pauses for anyone who replies, and people who opt out are not emailed again.", "Escribe una serie corta una vez y elige quién la recibe. Se detiene para quien responde, y no se vuelve a escribir a quien se da de baja."),
          illustration: scene(
            ["Mei Tan", "St Vincent Health", "mail"],
            [t("Trade show follow-up", "Seguimiento de la feria"), [t("First email", "Primer correo"), t("Sent", "Enviado"), "success"], [t("After 3 days", "A los 3 días"), t("Sent", "Enviado"), "success"], [t("After 7 days", "A los 7 días"), t("Cancelled", "Cancelado"), "info"]],
            [t("Mei replied, so it stopped", "Mei respondió y se detuvo"), t("Jack takes it from here.", "Jack sigue la conversación."), "success"],
            "matt", t("Good timing. *Can you send* the brochure for the *smaller unit*?", "Me viene bien. *¿Me envías* el catálogo del *equipo pequeño*?")),
        },
        {
          label: t("Find new customers", "Encontrar clientes"), title: t("Describe the customer you want.", "Describe el cliente que buscas."),
          description: t("Search for companies and decision makers in plain language. You see the cost before anything is imported.", "Busca empresas y responsables con tus propias palabras. Ves el coste antes de importar nada."),
          illustration: scene(
            ["Tom", t("lead search", "búsqueda de clientes"), "document"],
            [t("Matches to review", "Resultados por revisar"), [t("Companies", "Empresas"), "24", "info"], [t("Maintenance managers", "Jefes de mantenimiento"), "31", "info"], [t("Cost to add 10", "Coste de añadir 10"), t("10 credits", "10 créditos"), "attention"]],
            [t("You choose who to add", "Tú eliges a quién añadir"), t("Nothing is spent until you confirm.", "No se gasta nada hasta que confirmas."), "neutral"],
            "john", t("Find *maintenance managers* at *food plants* with 50 to 200 staff.", "Busca *jefes de mantenimiento* en *plantas de alimentación* de 50 a 200 empleados.")),
        },
      ],
    },
    start: {
      title: t("Start with the customers you’re quoting now.", "Empieza por los clientes con ofertas abiertas."),
      description: t("You don’t need a perfect database. Bring in the live deals and let the rest follow.", "No necesitas una base de datos perfecta. Trae las ventas en curso y deja el resto para después."),
      image: { src: "/images/demo-matt.webp", alt: t("Sales manager at his desk", "Responsable comercial en su mesa") },
      items: [
        { icon: FileSpreadsheet, title: t("Bring your list", "Trae tu lista"), description: t("From spreadsheets or your old CRM.", "De hojas de cálculo o tu CRM anterior.") },
        { icon: Mail, title: t("Connect a mailbox", "Conecta un buzón"), description: t("Emails appear beside each contact.", "Los correos aparecen junto a cada contacto.") },
        { icon: Workflow, title: t("Add open deals", "Añade las ventas abiertas"), description: t("With a value and a likely date.", "Con un importe y una fecha probable.") },
        { icon: Contact, title: t("Decide who sees what", "Decide quién ve qué"), description: t("Their own records, or everyone’s.", "Solo sus registros o los de todos.") },
      ],
    },
    fit: {
      title: t("For companies that quote before they sell.", "Para empresas que ofertan antes de vender."),
      description: t("Industrial sales take visits, drawings and revised quotes. This CRM keeps going after the deal is won, into the job itself.", "La venta industrial lleva visitas, planos y ofertas revisadas. Este CRM sigue después de ganar la venta, hasta el propio trabajo."),
      bullets: [
        t("A sent quote is frozen. Changes become a new revision, so you know which price they accepted.", "Una oferta enviada queda bloqueada. Los cambios crean una revisión, y sabes qué precio aceptaron."),
        t("Custom fields for the details your industry cares about.", "Campos propios para los datos que importan en tu sector."),
        t("Ask the AI chat about a lead before you call. It never sends anything by itself.", "Pregunta al chat de IA por un contacto antes de llamar. Nunca envía nada por su cuenta."),
      ],
      scene: scene(
        ["Priscilla Ward", "Westline Logistics", "mail"],
        [t("Westline quote", "Oferta de Westline"), [t("Revision A", "Revisión A"), t("Replaced", "Sustituida"), "info"], [t("Revision B", "Revisión B"), t("Accepted", "Aceptada"), "success"], [t("Price", "Precio"), value(lang), "info"]],
        [t("The price she agreed to", "El precio que aceptó"), t("Frozen, so nobody can change it.", "Bloqueado, para que nadie lo cambie."), "success"],
        "john", t("We’re happy with *revision B*. Please *go ahead*.", "Nos parece bien la *revisión B*. *Adelante*.")),
    },
    related: {
      title: t("What comes after “yes”.", "Lo que viene después del «sí»."),
      description: t("The customer record is where the rest of the work begins.", "La ficha del cliente es donde empieza el resto del trabajo."),
      items: [
        { title: t("Quoting software", "Ofertas y presupuestos"), description: t("Turn an emailed request into a priced draft.", "Convierte una solicitud por correo en una oferta con precio."), path: "/solutions/quotes-rfqs" },
        { title: t("AI email automation", "Automatización de correos con IA"), description: t("Spot new enquiries in the inbox and create the lead.", "Detecta nuevas consultas en el correo y crea el contacto."), path: "/solutions/email-automation" },
        { title: t("Job management", "Gestión de trabajos"), description: t("Plan the people, sites and dates for a won deal.", "Planifica personas, lugares y fechas de una venta ganada."), path: "/solutions/job-management" },
      ],
    },
    faq: [
      { question: t("How is a CRM for manufacturers different?", "¿Qué debe tener un CRM para una empresa industrial?"), answer: t("A general CRM stops when the deal is won. Manufacturers also need the quote revisions, the customer’s order and the job that follows. Here they share one record.", "Un CRM general termina cuando se gana la venta. Una empresa industrial también necesita las revisiones de la oferta, el pedido del cliente y el trabajo posterior. Aquí comparten un mismo registro.") },
      { question: t("Can we import our existing contacts?", "¿Podemos importar nuestros contactos?"), answer: t("Yes. We look at your spreadsheet or current CRM with you and agree what is worth bringing across.", "Sí. Revisamos contigo la hoja de cálculo o el CRM actual y acordamos qué merece la pena traer.") },
      { question: t("Do our emails show up in the CRM?", "¿Nuestros correos aparecen en el CRM?"), answer: t("Emails sent and received through your ProcessSpark mailboxes appear in the activity of the contact, along with calls, meetings and status changes.", "Los correos enviados y recibidos desde tus buzones de ProcessSpark aparecen en la actividad del contacto, junto con llamadas, reuniones y cambios de estado.") },
      { question: t("Is it only for manufacturers?", "¿Es solo para fabricantes?"), answer: t("No. It also suits distributors, installers and maintenance companies: anyone who visits, quotes and then has to deliver.", "No. También encaja en distribuidores, instaladores y empresas de mantenimiento: quien visita, oferta y después tiene que cumplir.") },
    ],
  };
}
