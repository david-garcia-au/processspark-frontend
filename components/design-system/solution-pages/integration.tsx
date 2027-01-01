import { FileSearch, GitCompare, KeyRound, Repeat } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./service-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Marta", t("accounts", "contabilidad"), "mail"],
    [t("Order PO-4471, from now on", "Pedido PO-4471, a partir de ahora"),
      [t("From the email", "Del correo"), t("Read", "Leído"), "success"],
      [t("In the order list", "En la lista de pedidos"), t("Added", "Añadido"), "success"],
      [t("In accounts", "En contabilidad"), t("Ready to import", "Listo para importar"), "success"]],
    [t("Marta checks it once", "Marta lo revisa una vez"), t("Nobody types it again.", "Nadie lo vuelve a escribir."), "success"],
    "marta", t("I copy the *order number* from the email to the *spreadsheet*, then into *accounts*.", "Copio el *número de pedido* del correo a la *hoja de cálculo* y luego a *contabilidad*."))} />;
}

function FourCopies({ lang }: VisualProps) {
  const t = translator(lang);
  const copies: [where: string, who: string, wrong?: boolean][] = [
    [t("The email", "El correo"), t("Anna sent it", "Lo envió Anna")],
    [t("The spreadsheet", "La hoja de cálculo"), t("Matt typed it", "Lo escribió Matt")],
    [t("The job card", "La hoja de trabajo"), t("Ben typed it", "Lo escribió Ben"), true],
    [t("The accounts", "La contabilidad"), t("Marta typed it", "Lo escribió Marta")],
  ];
  return (
    <Exhibit
      title={t("Typed four times. Wrong once.", "Escrito cuatro veces. Una de ellas, mal.")}
      description={t("The mistake isn’t anyone’s fault. It’s what happens when people have to carry information between systems that don’t talk to each other.", "El error no es culpa de nadie. Es lo que pasa cuando las personas tienen que llevar los datos entre programas que no se hablan.")}
    >
      <div className="sv-sheet sp-copies">
        <ol>
          {copies.map(([where, who, wrong]) => (
            <li key={where} data-wrong={wrong}>
              <p>{where}</p>
              <span className="sp-number">PO-44{wrong ? <b>17</b> : "71"}</span>
              <p>{wrong ? t("Ben typed it. Can you see it?", "Lo escribió Ben. ¿Lo ves?") : who}</p>
            </li>
          ))}
        </ol>
        <div className="sp-once">
          <span className="sp-number">PO-4471</span>
          <p>{t("Entered once, from Anna’s order. Each system gets the same number, and a person checks anything that doesn’t match.", "Se introduce una vez, desde el pedido de Anna. Cada programa recibe el mismo número y una persona revisa lo que no coincide.")}</p>
        </div>
      </div>
    </Exhibit>
  );
}

/** What we can connect through our integration provider. Each one is set up per customer, so never call them ready-made. */
function Connections({ lang }: VisualProps) {
  const t = translator(lang);
  const groups: [string, string[]][] = [
    [t("Messages", "Mensajes"), ["WhatsApp", "Telegram", "Slack", "Discord", "iMessage", "LINE", "WeChat"]],
    [t("Email, calendars and files", "Correo, calendarios y archivos"), ["Google", "Microsoft", t("Other email (IMAP)", "Otros correos (IMAP)")]],
    [t("Shops and websites", "Tiendas y webs"), ["Shopify", "WordPress", "Webflow", "Wix"]],
    ["CRM", ["HubSpot", "Salesforce", "LeadConnector"]],
    [t("Ads", "Anuncios"), ["Meta", "Google", "LinkedIn", "TikTok", "Microsoft", "Pinterest", "Reddit", "X", "OpenAI", "The Trade Desk"]],
    [t("Social media", "Redes sociales"), ["LinkedIn", "Instagram", "YouTube", "Facebook", "TikTok", "X", "Google Business", "Threads", "Pinterest"]],
  ];
  return (
    <Exhibit id="connections" tone="tint"
      title={t("Is yours on the list?", "¿Está el tuyo en la lista?")}
      description={t("We set up each one for your company. What can pass between them depends on the tool and the plan you pay for. If yours isn’t here, ask us.", "Configuramos cada uno para tu empresa. Los datos que pueden pasar dependen del programa y del plan que tengas. Si el tuyo no está, pregúntanos.")}
    >
      <dl className="sp-connections">{groups.map(([name, items]) => <div key={name}><dt>{name}</dt><dd>{items.join(", ")}</dd></div>)}</dl>
    </Exhibit>
  );
}

const Exhibits = (props: VisualProps) => <><FourCopies {...props} /><Connections {...props} /></>;

export function integration(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/services/integration",
    hero: {
      title: t("Stop being the link between your systems.", "Deja de ser el enlace entre tus programas."),
      description: t(
        "Systems integration for SMEs. Information moves between the software you already use, so your team can stop copying it.",
        "Integración de sistemas para pymes. Los datos pasan entre los programas que ya usas y tu equipo deja de copiarlos."),
      visual: Hero,
    },
    exhibit: Exhibits,
    statement: {
      title: t("You already paid for good software.", "Ya has pagado por buenos programas."),
      accent: t("Let’s get it talking.", "Hagamos que se hablen."),
    },
    tabs: {
      title: t("Not everything needs a live connection.", "No todo necesita una conexión en directo."),
      description: t("We pick the simplest link that does the job, because simple links are easier to keep working.", "Elegimos la conexión más sencilla que resuelva el problema, porque es más fácil de mantener."),
      items: [
        {
          label: t("Direct link", "Conexión directa"), title: t("When both systems can talk.", "Cuando ambos programas pueden hablarse."),
          description: t("If your software offers a way to connect, information can pass between the two as things happen.", "Si tu programa permite conectarse, los datos pueden pasar de uno a otro a medida que ocurren las cosas."),
          illustration: scene(
            ["Matt", t("sales", "ventas"), "mail"],
            [t("Brookvale Foods", "Brookvale Foods"), [t("Last order", "Último pedido"), t("Shipped", "Enviado"), "success"], [t("Delivery", "Entrega"), t("Thursday", "Jueves"), "info"], [t("Source", "Origen"), t("Your ERP", "Tu ERP"), "info"]],
            [t("Matt answers on the call", "Matt responde al momento"), t("No need to ring the warehouse.", "Sin llamar al almacén."), "success"],
            "matt", t("Hold on, I’ll *ring the warehouse* and *call you back*.", "Un momento, *llamo al almacén* y *te digo algo*.")),
        },
        {
          label: t("Scheduled file", "Archivo programado"), title: t("When a file every night is enough.", "Cuando basta con un archivo cada noche."),
          description: t("Older software often can’t connect, but it can export. A checked file on a schedule is cheaper to build and easy to understand.", "Los programas antiguos a menudo no se conectan, pero sí exportan. Un archivo revisado y programado cuesta menos y se entiende bien."),
          illustration: scene(
            ["Grace", t("month end", "cierre de mes"), "document"],
            [t("Approved invoices", "Facturas aprobadas"), [t("In the file", "En el archivo"), "37", "success"], [t("Left out", "Fuera"), "1", "attention"], [t("Reason", "Motivo"), t("Still on hold", "Sigue retenida"), "attention"]],
            [t("One file for accounts", "Un archivo para contabilidad"), t("Grace knows what’s missing.", "Grace sabe qué falta."), "success"],
            "marta", t("I spend the *last day of the month* typing in *approved invoices*.", "Paso el *último día del mes* metiendo *facturas aprobadas*.")),
        },
        {
          label: t("Read the paper", "Leer el papel"), title: t("When the other system is a PDF.", "Cuando el otro sistema es un PDF."),
          description: t("Your customers and suppliers won’t change their software for you. AI can read what they send and turn it into a record you can check.", "Tus clientes y proveedores no van a cambiar de programa por ti. La IA puede leer lo que envían y convertirlo en un registro que puedas revisar."),
          illustration: scene(
            [t("Customer", "Cliente"), t("order attached as PDF", "pedido adjunto en PDF"), "mail"],
            [t("Order lines read", "Líneas leídas"), [t("Matched to catalogue", "En el catálogo"), "16", "success"], [t("Price differs", "Precio distinto"), "1", "attention"], [t("Total lines", "Total de líneas"), "17", "info"]],
            [t("One line to look at", "Una línea que revisar"), t("Matt checks it before accepting.", "Matt la revisa antes de aceptar."), "attention"],
            "matt", t("Please find *our order* attached. *17 lines*.", "Adjuntamos *nuestro pedido*. *17 líneas*.")),
        },
      ],
    },
    start: {
      title: t("Start with the number you retype most.", "Empieza por el dato que más se repite."),
      description: t("Follow one order from the first email to the final invoice and count how often it is typed.", "Sigue un pedido desde el primer correo hasta la factura y cuenta cuántas veces se escribe."),
      image: { src: "/images/copy-by-hand.webp", alt: t("Hand copying details from a printed certificate into a notebook", "Persona copiando a mano los datos de un certificado impreso") },
      items: [
        { icon: Repeat, title: t("Find the repeats", "Busca las repeticiones"), description: t("Every place the same thing is typed.", "Cada lugar donde se escribe lo mismo.") },
        { icon: FileSearch, title: t("Choose the original", "Elige el original"), description: t("Which system should be right?", "¿Qué programa manda?") },
        { icon: KeyRound, title: t("Check the access", "Comprueba el acceso"), description: t("What each system lets us do.", "Qué permite cada programa.") },
        { icon: GitCompare, title: t("Connect one pair", "Conecta dos"), description: t("Two systems first, not six.", "Primero dos programas, no seis.") },
      ],
    },
    fit: {
      title: t("For businesses that like the software they have.", "Para empresas contentas con sus programas."),
      description: t("You don’t have to replace everything to stop the copying.", "No hace falta cambiarlo todo para dejar de copiar."),
      bullets: [
        t("We check what your systems allow before we quote.", "Comprobamos qué permiten tus programas antes de presupuestar."),
        t("Each further system is its own piece of work, so you can stop when it’s good enough.", "Cada programa adicional es un trabajo aparte, así que puedes parar cuando sea suficiente."),
        t("Anything that doesn’t match goes to a person.", "Todo lo que no coincide pasa a una persona."),
      ],
      scene: scene(
        ["Ben", t("Friday afternoon", "viernes por la tarde"), "workflow"],
        [t("This week’s mismatches", "Diferencias de la semana"), [t("Orders passed across", "Pedidos traspasados"), "64", "success"], [t("Didn’t match", "No coinciden"), "2", "attention"], [t("Lost", "Perdidos"), "0", "success"]],
        [t("Ben looks at two", "Ben revisa dos"), t("The other 62 needed nobody.", "Los otros 62 no necesitaron a nadie."), "success"],
        "matt", t("How do I know *nothing got lost* on the way?", "¿Cómo sé que *no se ha perdido nada* por el camino?")),
    },
    related: {
      title: t("What you can connect it to.", "Con qué puedes conectarlo."),
      description: t("The records people copy most often.", "Los datos que más se copian."),
      items: [
        { title: t("Invoice matching", "Conciliación de facturas"), description: t("Send checked invoices to your accounts.", "Envía facturas revisadas a tu contabilidad."), path: "/solutions/invoice-bookkeeping" },
        { title: t("CRM for manufacturers", "CRM para pymes industriales"), description: t("Keep customers and orders in step.", "Mantén al día clientes y pedidos."), path: "/solutions/crm-manufacturers" },
        { title: t("Custom software", "Software a medida"), description: t("When there’s nothing to connect to yet.", "Cuando todavía no hay nada que conectar."), path: "/services/custom-software" },
      ],
    },
    faq: [
      { question: t("What is systems integration?", "¿Qué es la integración de sistemas?"), answer: t("Making separate pieces of software share information, so it’s entered once and used everywhere it’s needed.", "Hacer que programas distintos compartan datos, para que se introduzcan una vez y se usen donde hagan falta.") },
      { question: t("Can you connect to our ERP or accounting software?", "¿Podéis conectar con nuestro ERP o contabilidad?"), answer: t("Often. It depends on what your version allows. We check that first, and if a direct link isn’t possible we look at a scheduled file.", "A menudo sí. Depende de lo que permita tu versión. Lo comprobamos primero y, si no es posible una conexión directa, estudiamos un archivo programado.") },
      { question: t("Can you connect WhatsApp, Shopify or HubSpot?", "¿Podéis conectar WhatsApp, Shopify o HubSpot?"), answer: t("Yes, and many others. We agree what should pass between them and who can see it, then we set it up for your company.", "Sí, y muchos otros. Acordamos qué datos deben pasar y quién puede verlos, y lo configuramos para tu empresa.") },
      { question: t("What happens when one of the systems is updated?", "¿Qué pasa cuando se actualiza un programa?"), answer: t("A link can need changes when software changes. We agree with you who watches it and who fixes it.", "Una conexión puede necesitar cambios cuando cambia un programa. Acordamos contigo quién la vigila y quién la corrige.") },
      { question: t("Is our data safe?", "¿Están seguros nuestros datos?"), answer: t("We agree what is shared, where it goes and who can see it before connecting anything. Each link gets only the access it needs.", "Antes de conectar nada acordamos qué se comparte, dónde va y quién puede verlo. Cada conexión recibe solo el acceso que necesita.") },
    ],
  };
}
