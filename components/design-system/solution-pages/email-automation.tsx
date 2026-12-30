import { FlaskConical, Inbox, Tags, UserRoundCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Portrait, type PortraitName } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  const inbox = [
    t("RE: Re: ball valves DN50, urgent??", "RE: Re: válvulas DN50, ¿urgente?"),
    t("Invoice 20931 attached", "Adjunto factura 20931"),
    t("Pump leaking again", "La bomba vuelve a perder"),
    t("Fwd: our purchase order", "RV: nuestro pedido"),
    t("Quick call Thursday?", "¿Llamada rápida el jueves?"),
  ];
  const ready: [PortraitName, string, string][] = [
    ["matt", t("Quote for Tandrel", "Oferta para Tandrel"), t("Draft ready to check", "Borrador por revisar")],
    ["marta", t("Aquaflow invoice", "Factura de Aquaflow"), t("Read, waiting for Marta", "Leída, pendiente de Marta")],
    ["john", t("Harbour Water complaint", "Queja de Harbour Water"), t("Ben has been told", "Ben ya está avisado")],
  ];
  return (
    <div className="sv-inbox">
      <ul>{inbox.map((subject) => <li key={subject}>{subject}</li>)}</ul>
      <div className="sv-inbox-ready">
        <p><strong>{t("Ready when you are", "Listo cuando tú quieras")}</strong></p>
        <ul>{ready.map(([who, title, text]) => <li key={title}><Portrait name={who} /><span><strong>{title}</strong>{text}</span></li>)}</ul>
      </div>
    </div>
  );
}

function FiveEmails({ lang }: VisualProps) {
  const t = translator(lang);
  const emails: [from: string, quote: string, kind: string, result: string][] = [
    ["Tandrel Packaging", t("“We need 40 stainless ball valves, DN50.”", "«Necesitamos 40 válvulas de bola de acero inoxidable DN50.»"), t("Quote request", "Solicitud de oferta"), t("A priced draft and a reply, for Matt to check and send.", "Un borrador con precio y una respuesta, para que Matt los revise y envíe.")],
    ["Aquaflow Parts", t("“Please find our invoice attached.”", "«Adjuntamos nuestra factura.»"), t("Supplier invoice", "Factura de proveedor"), t("Read and listed for Marta, with the order it belongs to.", "Leída y en la lista de Marta, con el pedido al que corresponde.")],
    ["Harbour Water", t("“The seal is leaking again. It’s the second time.”", "«La junta vuelve a perder. Es la segunda vez.»"), t("Complaint", "Queja"), t("Logged on the complaints board. Ben gets an alert, and the customer hears you are on it.", "Anotada en el panel de quejas. Ben recibe un aviso y el cliente sabe que te estás ocupando.")],
    ["Westline Logistics", t("“Could we talk on Thursday at ten?”", "«¿Podemos hablar el jueves a las diez?»"), t("Meeting request", "Petición de reunión"), t("A follow-up task for Jack, linked to the contact.", "Una tarea de seguimiento para Jack, vinculada al contacto.")],
    [t("Someone new", "Alguien nuevo"), t("“I found you online. Do you service chillers?”", "«Os he encontrado en internet. ¿Mantenéis enfriadoras?»"), t("New enquiry", "Nueva consulta"), t("A new lead in the CRM, with the message attached.", "Un nuevo contacto en el CRM, con el mensaje adjunto.")],
  ];
  return (
    <Exhibit
      title={t("Five emails. Five different jobs.", "Cinco correos. Cinco tareas distintas.")}
      description={t("AI reads each message the way a good assistant would: what is this, who needs to know and what can be ready before they open it?", "La IA lee cada mensaje como lo haría una buena asistente: qué es, quién debe saberlo y qué puede estar listo antes de que lo abra.")}
    >
      <ol className="sv-emails">
        {emails.map(([from, quote, kind, result]) => (
          <li key={kind}>
            <p className="sv-emails-in"><span>{from}</span>{quote}</p>
            <h3>{kind}</h3>
            <p>{result}</p>
          </li>
        ))}
      </ol>
    </Exhibit>
  );
}

export function emailAutomation(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/email-automation",
    seo: {
      title: t("AI Email Automation for Business", "Automatización de correos con IA"),
      description: t(
        "AI email automation that sorts incoming messages, alerts the right person and prepares the next step, from a draft quote to a follow-up task. You stay in control.",
        "Automatización de correos con IA: clasifica los mensajes, avisa a la persona adecuada y prepara el siguiente paso, desde una oferta hasta una tarea."),
    },
    hero: {
      title: t("Open your inbox to finished work, not a pile of questions.", "Abre el correo y encuentra trabajo hecho, no un montón de dudas."),
      description: t(
        "AI email automation that reads what comes in, tells the right person and prepares the next step. You check it and decide.",
        "Automatización de correos con IA que lee lo que llega, avisa a la persona adecuada y prepara el siguiente paso. Tú lo revisas y decides."),
      visual: Hero,
    },
    exhibit: FiveEmails,
    demo: {
      title: t("See what one email can become.", "Mira en qué se convierte un correo."),
      description: t("Anna asks for a price. Follow her message to a finished quote.", "Anna pide un precio. Sigue su mensaje hasta la oferta terminada."),
    },
    statement: {
      title: t("Your customers write to be helped.", "Tus clientes escriben para que les ayudes."),
      accent: t("Spend the time on that.", "Dedica el tiempo a eso."),
    },
    tabs: {
      title: t("You set the rules. AI does the reading.", "Tú pones las reglas. La IA se encarga de leer."),
      description: t("Choose the mailboxes, describe the kinds of email you get and say what should happen to each.", "Elige los buzones, describe los tipos de correo que recibes y decide qué debe pasar con cada uno."),
      items: [
        {
          label: t("Sort", "Clasificar"), title: t("Describe your emails in your own words.", "Describe tus correos con tus palabras."),
          description: t("Start with the usual kinds, or add your own. Each email gets a label and a one-line reason, so you can see why it landed there.", "Empieza con los tipos habituales o añade los tuyos. Cada correo recibe una etiqueta y un motivo breve, para que sepas por qué está ahí."),
          illustration: scene(
            ["Harbour Water", t("by email", "por correo"), "mail"],
            [t("What AI found", "Lo que ha visto la IA"), [t("Kind", "Tipo"), t("Complaint", "Queja"), "attention"], [t("Customer", "Cliente"), "Harbour Water", "info"], [t("Reason", "Motivo"), t("Repeat fault", "Avería repetida"), "info"]],
            [t("Added to the complaints board", "Añadido al panel de quejas"), t("It stays open until someone acts.", "Sigue abierto hasta que alguien actúa."), "attention"],
            "john", t("The seal is *leaking again*. It’s the *second time* this month.", "La junta *vuelve a perder*. Es la *segunda vez* este mes.")),
        },
        {
          label: t("Alert", "Avisar"), title: t("Tell the person who can help.", "Avisa a quien puede ayudar."),
          description: t("Send a notification, create a task with a due date or open a new lead. People can also set up rules for their own inbox.", "Envía una notificación, crea una tarea con fecha o abre un nuevo contacto. Cada persona también puede crear reglas para su propio buzón."),
          illustration: scene(
            ["Ben", t("production supervisor", "jefe de producción"), "workflow"],
            [t("When a complaint arrives", "Cuando llega una queja"), [t("Notify", "Avisar a"), "Ben", "info"], [t("Task", "Tarea"), t("Call back today", "Llamar hoy"), "attention"], [t("Log on", "Anotar en"), t("Complaints", "Quejas"), "info"]],
            [t("Ben gets the alert", "Ben recibe el aviso"), t("With a link to the email.", "Con un enlace al correo."), "success"],
            "john", t("If a customer has *a problem*, I want to know *the same hour*.", "Si un cliente tiene *un problema*, quiero saberlo *en menos de una hora*.")),
        },
        {
          label: t("Acknowledge", "Contestar"), title: t("Let people know you have their message.", "Confirma que has recibido el mensaje."),
          description: t("If you switch it on, a customer gets a short reply based on your template. It never states prices, dates or promises.", "Si lo activas, el cliente recibe una respuesta breve basada en tu plantilla. Nunca incluye precios, fechas ni promesas."),
          illustration: scene(
            [t("Your template", "Tu plantilla"), t("Complaint received", "Queja recibida"), "document"],
            [t("Safety checks", "Comprobaciones"), [t("Prices or dates", "Precios o fechas"), t("None", "Ninguno"), "success"], [t("Already replied today", "Ya contestado hoy"), "No", "success"], [t("Opted out", "Baja de correos"), "No", "success"]],
            [t("Acknowledgement sent", "Confirmación enviada"), t("Ben writes the real answer.", "Ben escribe la respuesta de verdad."), "success"],
            "john", t("Thank you for telling us. We’re sorry about *the trouble*, and *someone will be in touch*.", "Gracias por avisarnos. Sentimos *las molestias*. *Alguien se pondrá en contacto contigo*.")),
        },
      ],
    },
    start: {
      title: t("Start with the mailbox everyone avoids.", "Empieza por el buzón que todos evitan."),
      description: t("Usually it’s info@ or sales@. Watch how it sorts for a week before you let it do anything else.", "Suele ser info@ o ventas@. Observa cómo clasifica durante una semana antes de dejarle hacer nada más."),
      image: { src: "/images/problems-self-service.webp", alt: t("Office worker on the phone while looking at a full inbox", "Empleada de oficina al teléfono frente a un buzón lleno") },
      items: [
        { icon: Inbox, title: t("Pick one mailbox", "Elige un buzón"), description: t("Only the ones you name are read.", "Solo se leen los que indicas.") },
        { icon: Tags, title: t("Name the kinds", "Define los tipos"), description: t("Quotes, complaints, invoices.", "Ofertas, quejas, facturas.") },
        { icon: FlaskConical, title: t("Watch it sort", "Mira cómo clasifica"), description: t("Compare it with what you’d do.", "Compáralo con lo que harías tú.") },
        { icon: UserRoundCheck, title: t("Add one action", "Añade una acción"), description: t("An alert is a good first step.", "Un aviso es un buen comienzo.") },
      ],
    },
    fit: {
      title: t("For teams that share an inbox.", "Para equipos que comparten un buzón."),
      description: t("It helps most when several people watch the same mailbox and each assumes someone else has replied.", "Ayuda sobre todo cuando varias personas miran el mismo buzón y cada una cree que otra ya ha contestado."),
      bullets: [
        t("Newsletters and automatic messages are skipped.", "Los boletines y los mensajes automáticos se ignoran."),
        t("Quote replies wait as drafts until someone sends them.", "Las respuestas con ofertas esperan como borrador hasta que alguien las envía."),
        t("Email text is treated as information, so a message can’t give the AI instructions.", "El texto del correo se trata como información, para que un mensaje no pueda dar órdenes a la IA."),
      ],
      image: { src: "/images/automate-quotes.webp", alt: t("Sales administrator preparing a customer quote", "Administrativa comercial preparando una oferta") },
    },
    related: {
      title: t("Where the emails go next.", "Adónde van después los correos."),
      description: t("Each kind of message has a proper home.", "Cada tipo de mensaje tiene su sitio."),
      items: [
        { title: t("Quoting software", "Ofertas y presupuestos"), description: t("Price the request from your catalogue.", "Calcula el precio con tu catálogo."), path: "/solutions/quotes-rfqs" },
        { title: t("Invoice matching", "Conciliación de facturas"), description: t("Check supplier invoices before you pay.", "Comprueba las facturas antes de pagar."), path: "/solutions/invoice-bookkeeping" },
        { title: t("CRM", "CRM"), description: t("Keep the whole conversation with the customer.", "Guarda toda la conversación con el cliente."), path: "/solutions/crm-manufacturers" },
      ],
    },
    faq: [
      { question: t("Will AI reply to our customers by itself?", "¿La IA contestará sola a nuestros clientes?"), answer: t("Only if you turn on the short acknowledgement, which uses your template. Quotes and real answers are prepared as drafts for a person to send.", "Solo si activas la confirmación breve, que usa tu plantilla. Las ofertas y las respuestas de verdad se preparan como borradores para que las envíe una persona.") },
      { question: t("Which mailboxes does it read?", "¿Qué buzones lee?"), answer: t("The ones you name in a rule, and only incoming mail. A mailbox without a rule is left alone.", "Los que indicas en una regla, y solo el correo entrante. Un buzón sin reglas no se lee.") },
      { question: t("What if it gets one wrong?", "¿Y si se equivoca?"), answer: t("The label comes with a reason, so mistakes are easy to spot. You can reword the description of that kind of email and it applies from the next message.", "La etiqueta incluye un motivo, así que los errores se ven enseguida. Puedes cambiar la descripción de ese tipo de correo y se aplica desde el siguiente mensaje.") },
      { question: t("Does it work with our current email?", "¿Funciona con nuestro correo actual?"), answer: t("The rules run on mailboxes in ProcessSpark. We look at your current setup with you and agree the simplest way to bring those messages in.", "Las reglas funcionan con los buzones de ProcessSpark. Revisamos contigo tu correo actual y acordamos la forma más sencilla de traer esos mensajes.") },
    ],
  };
}
