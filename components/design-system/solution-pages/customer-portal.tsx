import { Eye, MessagesSquare, PlugZap, UsersRound } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Anna", t("Tandrel Packaging, 8:15 pm", "Tandrel Packaging, 20:15"), "mail"],
    [t("Order PO-4471", "Pedido PO-4471"),
      [t("Packed", "Preparado"), t("Yesterday", "Ayer"), "success"],
      [t("Left the warehouse", "Salió del almacén"), t("Today, 3:40 pm", "Hoy, 15:40"), "success"],
      [t("Expected", "Llegada prevista"), t("Thursday", "Jueves"), "info"]],
    [t("Anna has her answer", "Anna ya tiene la respuesta"), t("Matt is having dinner.", "Matt está cenando."), "success"],
    "matt", t("*Has it shipped yet?* The shutdown starts *on Friday*.", "*¿Ha salido ya?* La parada empieza *el viernes*."))} />;
}

function ShownAndPrivate({ lang }: VisualProps) {
  const t = translator(lang);
  const shown = [
    [t("Order status", "Estado del pedido"), t("Shipped", "Enviado")], [t("Delivery date", "Fecha de entrega"), t("Thursday", "Jueves")],
    [t("Invoice", "Factura"), "PDF"], [t("Material certificates", "Certificados de material"), "PDF"],
  ];
  const kept = [t("Your cost and margin", "Tu coste y tu margen"), t("Notes about the customer", "Notas sobre el cliente"), t("Other customers’ orders", "Pedidos de otros clientes"), t("Which supplier you used", "Qué proveedor usaste")];
  return (
    <Exhibit
      title={t("Anna sees her order. She doesn’t see your margin.", "Anna ve su pedido. No ve tu margen.")}
      description={t("You choose what each customer can see, field by field. Everything else stays where it is.", "Tú eliges qué puede ver cada cliente, campo a campo. Todo lo demás se queda donde está.")}
    >
      <div className="cp-window">
        <div className="cp-shown">
          <h3>{t("What Anna sees", "Lo que ve Anna")}</h3>
          <dl>{shown.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
        </div>
        <div className="cp-kept">
          <h3>{t("What stays with you", "Lo que te quedas tú")}</h3>
          <ul>{kept.map((item) => <li key={item}>{item}</li>)}</ul>
        </div>
      </div>
    </Exhibit>
  );
}

export function customerPortal(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/customer-portal",
    hero: {
      title: t("Your customer looks it up. Your phone stays quiet.", "Tu cliente lo consulta. Tu teléfono no suena."),
      description: t(
        "Customer portal software built around your own systems. Customers check orders, find documents and send you what you need, at any hour.",
        "Un portal del cliente para pymes. Tus clientes consultan pedidos, encuentran documentos y te envían lo que necesitas, a cualquier hora."),
      visual: Hero,
    },
    exhibit: ShownAndPrivate,
    statement: {
      title: t("Your team should call with good news.", "Tu equipo debería llamar con buenas noticias."),
      accent: t("Not to read out a tracking number.", "No para leer un número de seguimiento."),
    },
    tabs: {
      title: t("Fewer “just checking” calls.", "Menos llamadas de «solo quería saber»."),
      description: t("The same three questions, answered before anyone picks up the phone.", "Las mismas tres preguntas, respondidas antes de descolgar."),
      items: [
        {
          label: t("Check", "Consultar"), title: t("Answer “where is it?” once.", "Responde «¿dónde está?» una sola vez."),
          description: t("The answer comes straight from your own system and shows when it was last updated.", "La respuesta sale directamente de tu sistema e indica cuándo se actualizó."),
          illustration: scene(
            ["Brookvale Foods", t("Monday, 7:50", "lunes, 7:50"), "mail"],
            [t("Gate valves × 12", "Válvulas de compuerta × 12"), [t("Status", "Estado"), t("In production", "En producción"), "info"], [t("Ready", "Listo"), t("Wednesday", "Miércoles"), "success"], [t("Updated", "Actualizado"), "7:45", "info"]],
            [t("No call to make", "Ninguna llamada que hacer"), t("Matt starts with new orders.", "Matt empieza con los pedidos nuevos."), "success"],
            "matt", t("*Any news* on our *gate valves*?", "*¿Se sabe algo* de nuestras *válvulas*?")),
        },
        {
          label: t("Collect", "Recoger"), title: t("Get the document without the third reminder.", "Consigue el documento sin el tercer recordatorio."),
          description: t("Customers see what you’re waiting for and upload it there. You see who has sent it and who hasn’t.", "El cliente ve qué estás esperando y lo sube ahí mismo. Tú ves quién lo ha enviado y quién no."),
          illustration: scene(
            ["Matt", t("before delivery", "antes de la entrega"), "document"],
            [t("Needed from Tandrel", "Falta de Tandrel"), [t("Delivery address", "Dirección de entrega"), t("Received", "Recibida"), "success"], [t("Purchase order", "Pedido firmado"), t("Received", "Recibido"), "success"], [t("Unloading hours", "Horario de descarga"), t("Missing", "Falta"), "attention"]],
            [t("Anna knows what’s missing", "Anna sabe qué falta"), t("Matt doesn’t have to chase.", "Matt no tiene que insistir."), "attention"],
            "matt", t("What do you *still need from us*?", "¿Qué os *falta por nuestra parte*?")),
        },
        {
          label: t("Service history", "Historial"), title: t("Show customers what you did for them.", "Enseña a tus clientes lo que hiciste."),
          description: t("For maintenance companies, each machine keeps its visits, reports and next due date in one place.", "En empresas de mantenimiento, cada máquina guarda sus visitas, informes y la próxima revisión."),
          illustration: scene(
            ["Harbour Water", t("site manager", "responsable de planta"), "mail"],
            [t("Pump 03", "Bomba 03"), [t("Last visit", "Última visita"), t("6 March", "6 de marzo"), "info"], [t("Work done", "Trabajo"), t("New seals", "Juntas nuevas"), "success"], [t("Next service", "Próxima revisión"), t("June", "Junio"), "info"]],
            [t("They can see the value", "Pueden ver el valor"), t("Before the contract renewal.", "Antes de renovar el contrato."), "success"],
            "john", t("*What did you do* on pump 03 *last time*?", "*¿Qué hicisteis* en la bomba 03 *la última vez*?")),
        },
      ],
    },
    start: {
      title: t("Start with one question and five customers.", "Empieza con una pregunta y cinco clientes."),
      description: t("Choose the question your team answers most. Order status is usually a good one.", "Elige la pregunta que más responde tu equipo. El estado del pedido suele ser una buena opción."),
      image: { src: "/images/demo-anna.webp", alt: t("Purchasing manager at her desk", "Responsable de compras en su mesa") },
      items: [
        { icon: MessagesSquare, title: t("Count the calls", "Cuenta las llamadas"), description: t("For one week, by question.", "Durante una semana, por tema.") },
        { icon: PlugZap, title: t("Find the answer", "Localiza la respuesta"), description: t("Which system already knows it?", "¿Qué programa ya la tiene?") },
        { icon: Eye, title: t("Choose what to show", "Elige qué enseñar"), description: t("And what to keep private.", "Y qué mantener en privado.") },
        { icon: UsersRound, title: t("Invite five", "Invita a cinco"), description: t("Customers who’ll tell you the truth.", "Clientes que te digan la verdad.") },
      ],
    },
    fit: {
      title: t("For teams that answer the same call all day.", "Para equipos que atienden la misma llamada todo el día."),
      description: t("Manufacturers, distributors, maintenance companies and firms that collect documents from clients.", "Fabricantes, distribuidores, empresas de mantenimiento y despachos que recogen documentos de sus clientes."),
      bullets: [
        t("Customers can read their information. They can’t change your records.", "El cliente puede leer su información, pero no cambiar tus registros."),
        t("Built for your company, around the systems you already use.", "Hecho para tu empresa, a partir de los programas que ya usas."),
        t("Each extra system you connect is a separate piece of work.", "Cada programa adicional que conectes es un trabajo aparte."),
      ],
      scene: scene(
        ["Matt", t("Friday", "viernes"), "workflow"],
        [t("This week", "Esta semana"), [t("Order questions", "Preguntas de pedidos"), "41", "info"], [t("Looked up online", "Consultadas en el portal"), "33", "success"], [t("Needed a person", "Necesitaron a alguien"), "8", "attention"]],
        [t("Eight good conversations", "Ocho buenas conversaciones"), t("Not forty-one interruptions.", "No cuarenta y una interrupciones."), "success"],
        "matt", t("I finally had time to *call customers back* *properly*.", "Por fin he tenido tiempo de *llamar a los clientes* *con calma*.")),
    },
    related: {
      title: t("Portals for the other people you wait for.", "Portales para el resto de quienes esperas."),
      description: t("Suppliers and contractors have their own questions.", "Los proveedores y contratistas tienen sus propias preguntas."),
      items: [
        { title: t("Supplier portal", "Portal de proveedores"), description: t("For companies that sell to you.", "Para quienes te venden."), path: "/solutions/supplier-portal" },
        { title: t("Contractor management", "CAE y contratistas"), description: t("For people who work on your site.", "Para quienes trabajan en tus instalaciones."), path: "/solutions/contractor-portal" },
        { title: t("CRM for manufacturers", "CRM para pymes industriales"), description: t("Your own view of the same customer.", "Tu propia vista del mismo cliente."), path: "/solutions/crm-manufacturers" },
      ],
    },
    faq: [
      { question: t("What is a customer portal?", "¿Qué es un portal del cliente?"), answer: t("A private area of your website where customers sign in to see their own orders, invoices and documents, and to send you information.", "Es una zona privada donde cada cliente entra para ver sus pedidos, facturas y documentos, y para enviarte información.") },
      { question: t("Is this an off-the-shelf product?", "¿Es un producto estándar?"), answer: t("No. We build each portal for one company, because your systems, your orders and what your customers ask are your own. We agree what it will do and what it costs before we start.", "No. Creamos cada portal para una empresa, porque tus programas, tus pedidos y lo que preguntan tus clientes son solo tuyos. Acordamos qué hará y cuánto cuesta antes de empezar.") },
      { question: t("Will customers actually use it?", "¿Lo usarán los clientes?"), answer: t("They will if it answers faster than calling you. That’s why we start with one question and a few customers. Some people will still phone, and that’s fine.", "Sí, si responde más rápido que una llamada. Por eso empezamos con una pregunta y pocos clientes. Habrá quien siga llamando, y no pasa nada.") },
      { question: t("Can one customer see another’s orders?", "¿Puede un cliente ver los pedidos de otro?"), answer: t("No. Each customer sees only their own records, and only the fields you choose.", "No. Cada cliente ve solo sus registros, y solo los campos que tú eliges.") },
      { question: t("Does it work with our current system?", "¿Funciona con nuestro sistema actual?"), answer: t("That depends on how your system shares information. We check it first and tell you what’s possible.", "Depende de cómo comparta los datos tu programa. Lo comprobamos primero y te decimos qué es posible.") },
    ],
  };
}
