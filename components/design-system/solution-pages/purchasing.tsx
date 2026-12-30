import { BadgeCheck, CircleDollarSign, PackageCheck, Truck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Portrait, type PortraitName } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";

/** The pump seals, prices and people come from the purchase-to-invoice demo. */
const money = (lang: Locale, amount: number) => lang === "es" ? `${amount.toLocaleString("de-DE")} €` : `A$${amount.toLocaleString("en-US")}`;

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  const steps: { who: PortraitName; name: string; text: string }[] = [
    { who: "john", name: "Marcus", text: t("asks for what the job needs", "pide lo que necesita el trabajo") },
    { who: "sarah", name: "Sarah", text: t(`approves it, as it’s over ${money(lang, 1000)}`, `lo aprueba, porque supera ${money(lang, 1000)}`) },
    { who: "matt", name: "Liam", text: t("orders them and inspects the delivery", "hace el pedido e inspecciona la entrega") },
    { who: "marta", name: "Grace", text: t("matches the invoice to what arrived", "compara la factura con lo recibido") },
  ];
  return (
    <div className="sv-ask">
      <div className="sv-ask-said">
        <p><strong>Marcus</strong>{t(", service technician", ", técnico de servicio")}</p>
        <p>{t("I need ", "Necesito ")}<mark>{t("six sets of pump seals", "seis juegos de juntas")}</mark>{t(" for ", " para ")}<mark>Harbour Water</mark>{t(". We’ve run out.", ". No nos quedan.")}</p>
      </div>
      <div className="sv-chain">
      <p><strong>{t("Pump seals, 6 sets", "Juntas de bomba, 6 juegos")}</strong><span>{money(lang, 1860)}</span></p>
      <ol>
        {steps.map((step) => <li key={step.name}><Portrait name={step.who} /><span><strong>{step.name}</strong> {step.text}</span></li>)}
      </ol>
      <p className="sv-chain-end">{t("Four people. One order. No forms to pass around.", "Cuatro personas. Un pedido. Ningún papel de mesa en mesa.")}</p>
      </div>
    </div>
  );
}

function SupplierSlips({ lang }: VisualProps) {
  const t = translator(lang);
  const offers = [
    { name: "Pacific Fasteners", price: 285, days: 4, ok: false, status: t("Suspended: insurance lapsed", "Suspendido: seguro caducado"), detail: t("The system won’t let you order from them.", "El sistema no permite hacerle pedidos.") },
    { name: "Aquaflow Parts", price: 310, days: 5, ok: true, chosen: true, status: t("Approved supplier", "Proveedor aprobado"), detail: t("On time for the job. Order awarded.", "Llega a tiempo para el trabajo. Pedido adjudicado.") },
    { name: "Hydro Valve Parts", price: 335, days: 3, ok: true, status: t("Approved supplier", "Proveedor aprobado"), detail: t("Two days faster, if you need it.", "Dos días más rápido, si te hace falta.") },
  ];
  return (
    <Exhibit
      title={t("The cheapest quote isn’t always one you can accept.", "La oferta más barata no siempre se puede aceptar.")}
      description={t("Compare prices, delivery and supplier status together. You find out about the lapsed insurance now, not after something goes wrong.", "Compara el precio, el plazo y el estado del proveedor a la vez. Te enteras ahora de que el seguro ha caducado, no cuando surge un problema.")}
    >
      <ul className="sv-slips">
        {offers.map((offer) => (
          <li key={offer.name} data-ok={offer.ok} data-chosen={offer.chosen}>
            <h3>{offer.name}</h3>
            <p className="sv-big">{money(lang, offer.price)}</p>
            <p>{t(`per set, delivered in ${offer.days} days`, `por juego, entrega en ${offer.days} días`)}</p>
            <p className="sv-slip-status"><strong>{offer.status}</strong>{offer.detail}</p>
          </li>
        ))}
      </ul>
    </Exhibit>
  );
}

export function purchasing(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/purchasing",
    seo: {
      title: t("Purchase Order Software", "Gestión de proveedores y compras"),
      description: t(
        "Purchase order software for small businesses. Approve requests, compare supplier quotes, inspect deliveries and match each invoice to what actually arrived.",
        "Software de compras y homologación de proveedores para pymes. Aprueba solicitudes, compara ofertas, inspecciona entregas y concilia cada factura."),
    },
    hero: {
      title: t("Know what was bought, who approved it and why.", "Sabes qué se compró, quién lo aprobó y por qué."),
      description: t(
        "Purchase order software that connects the person who needs the part with the person who pays for it.",
        "Un software de compras y gestión de proveedores que conecta a quien necesita la pieza con quien paga la factura."),
      visual: Hero,
    },
    exhibit: SupplierSlips,
    demo: {
      title: t("Follow six sets of pump seals.", "Sigue la pista a seis juegos de juntas."),
      description: t("From Marcus asking for them to Sarah approving the invoice.", "Desde que Marcus las pide hasta que Sarah aprueba la factura."),
    },
    statement: {
      title: t("Your suppliers send the invoices.", "Tus proveedores envían las facturas."),
      accent: t("You decide which ones are right.", "Tú decides cuáles son correctas."),
    },
    tabs: {
      title: t("Keep control without slowing the job.", "Controla las compras sin frenar el trabajo."),
      description: t("Small orders go straight through. The ones that matter wait for the right person.", "Los pedidos pequeños pasan directamente. Los importantes esperan a la persona adecuada."),
      items: [
        {
          label: t("Approve", "Aprobar"), title: t("Set a limit and stop chasing signatures.", "Fija un límite y deja de perseguir firmas."),
          description: t("Orders within your limit are approved at once. Anything above it goes to a supervisor, and nobody can approve their own order.", "Los pedidos dentro del límite se aprueban al momento. Los que lo superan van a un responsable, y nadie puede aprobar su propio pedido."),
          illustration: scene(
            ["Marcus", t("purchase request", "solicitud de compra"), "document"],
            [t("Approval", "Aprobación"), [t("Amount", "Importe"), money(lang, 1860), "info"], [t("Request limit", "Límite"), money(lang, 1000), "info"], [t("Asked by", "Solicitado por"), "Marcus Reid", "info"]],
            [t("Waiting for Sarah", "Pendiente de Sarah"), t("Above the limit.", "Supera el límite."), "attention"],
            "sarah", t("We need *6 sets of pump seals* for *Harbour Water*. There are none in stock.", "Hacen falta *6 juegos de juntas* para *Harbour Water*. No quedan en stock.")),
        },
        {
          label: t("Compare quotes", "Comparar ofertas"), title: t("Ask three suppliers without writing three emails.", "Consulta a tres proveedores sin escribir tres correos."),
          description: t("Prepare one request for quote and send it to each supplier as a PDF. Add their prices as they reply, compare them and award the order.", "Prepara una solicitud y envíala en PDF a cada proveedor. Añade sus precios cuando respondan, compáralos y adjudica el pedido."),
          illustration: scene(
            [t("Request for quote", "Solicitud de oferta"), t("3 suppliers asked", "3 proveedores consultados"), "mail"],
            [t("Replies", "Respuestas"), ["Aquaflow Parts", money(lang, 310), "success"], ["Hydro Valve Parts", money(lang, 335), "info"], ["Pacific Fasteners", t("Suspended", "Suspendido"), "attention"]],
            [t("Awarded to Aquaflow", "Adjudicado a Aquaflow"), t("The order is ready to raise.", "El pedido está listo para emitir."), "success"],
            "matt", t("Please send your *best price* and *lead time* for six sets of pump seals.", "Enviadnos vuestro *mejor precio* y *plazo* para seis juegos de juntas.")),
        },
        {
          label: t("Check the delivery", "Revisar la entrega"), title: t("Keep faulty parts out of the job.", "Que las piezas defectuosas no lleguen al trabajo."),
          description: t("Items that need an inspection stay in quarantine until someone checks them. If they fail, send them back or raise a report against the supplier.", "Los artículos que requieren inspección quedan en cuarentena hasta que alguien los revisa. Si no pasan, devuélvelos o abre una no conformidad al proveedor."),
          illustration: scene(
            [t("Delivery note", "Albarán"), "DN-4471", "document"],
            [t("Inspection", "Inspección"), [t("Seal diameter", "Diámetro de la junta"), t("Pass", "Correcto"), "success"], [t("Visible damage", "Daños visibles"), t("None", "Ninguno"), "success"], [t("Quantity", "Cantidad"), t("6 of 6", "6 de 6"), "success"]],
            [t("Released into stock", "Pasa a stock"), t("Ready for Marcus.", "Lista para Marcus."), "success"],
            "matt", t("6 boxes delivered to *Receiving*. *Check before use*.", "6 cajas entregadas en *Recepción*. *Revisar antes de usar*.")),
        },
        {
          label: t("Qualify suppliers", "Homologar"), title: t("Know when a certificate is about to expire.", "Entérate cuando un certificado va a caducar."),
          description: t("Decide what each type of supplier must provide. Only approved suppliers can receive an order, and their documents warn you before they lapse.", "Decide qué debe aportar cada tipo de proveedor. Solo los aprobados pueden recibir pedidos, y sus documentos avisan antes de caducar."),
          illustration: scene(
            ["Aquaflow Parts", t("supplier", "proveedor"), "mail"],
            [t("Qualification", "Homologación"), ["ISO 9001", t("Valid", "Vigente"), "success"], [t("Insurance", "Seguro"), t("28 days left", "Quedan 28 días"), "attention"], [t("Delivery score", "Valoración"), t("4.6 of 5", "4,6 de 5"), "success"]],
            [t("Ask for the new policy", "Pide la nueva póliza"), t("Before it stops an order.", "Antes de que frene un pedido."), "attention"],
            "matt", t("Our insurance renews at the *end of the month*. We’ll *send it over*.", "El seguro se renueva a *final de mes*. *Os lo enviaremos*.")),
        },
      ],
    },
    start: {
      title: t("Start with one limit and ten suppliers.", "Empieza con un límite y diez proveedores."),
      description: t("Choose the suppliers you order from most and the amount that should need approval.", "Elige los proveedores a los que más compras y el importe que debe requerir aprobación."),
      image: { src: "/images/manufacturing/warehouse-worker.webp", alt: t("Warehouse worker checking stock against a clipboard", "Trabajadora de almacén comprobando existencias con una lista") },
      items: [
        { icon: CircleDollarSign, title: t("Set the limit", "Fija el límite"), description: t("Everything below it goes straight through.", "Todo lo que no lo supere pasa directamente.") },
        { icon: BadgeCheck, title: t("Approve suppliers", "Aprueba proveedores"), description: t("Add the documents you already hold.", "Añade los documentos que ya tienes.") },
        { icon: Truck, title: t("Send one order", "Envía un pedido"), description: t("From your own mailbox, as a PDF.", "Desde tu propio correo, en PDF.") },
        { icon: PackageCheck, title: t("Receive it", "Recíbelo"), description: t("Then match the first invoice.", "Y concilia la primera factura.") },
      ],
    },
    fit: {
      title: t("For teams that buy for jobs, not just for stock.", "Para equipos que compran para cada trabajo, no solo para stock."),
      description: t("Every request says what it is for, so the cost lands on the right project.", "Cada solicitud indica para qué es, y el coste llega al proyecto correcto."),
      bullets: [
        t("Requests from the shop floor, a project or an individual.", "Solicitudes desde planta, desde un proyecto o de una persona."),
        t("Whoever entered an invoice or received the goods can’t approve it.", "Quien registra la factura o recibe la mercancía no puede aprobarla."),
        t("Approved invoices export as a file for your accounting system, which makes the payment.", "Las facturas aprobadas se exportan en un archivo para tu contabilidad, que realiza el pago."),
      ],
      scene: scene(
        [t("Supplier invoice", "Factura de proveedor"), "AQ-20931", "document"],
        [t("Three-way match", "Conciliación"), [t("Ordered", "Pedido"), t("6 sets", "6 juegos"), "success"], [t("Received", "Recibido"), t("6 sets", "6 juegos"), "success"], [t("Invoiced", "Facturado"), t("6 sets", "6 juegos"), "success"]],
        [t("Ready to approve", "Lista para aprobar"), money(lang, 1860), "success"],
            "marta", t("Please pay *six sets* of pump seals. Your order *PO-0031*.", "Factura por *seis juegos* de juntas. Su pedido *PO-0031*.")),
    },
    related: {
      title: t("Before and after the order.", "Antes y después del pedido."),
      description: t("Purchasing sits between the people doing the work and the people paying for it.", "Compras está entre quienes hacen el trabajo y quienes lo pagan."),
      items: [
        { title: t("Invoice matching", "Conciliación de facturas"), description: t("Read supplier invoices from email and flag what doesn’t add up.", "Lee las facturas que llegan por correo y señala lo que no cuadra."), path: "/solutions/invoice-bookkeeping" },
        { title: t("Production tracking", "Sistema MES y trazabilidad"), description: t("Request the parts a job is missing.", "Solicita las piezas que faltan para una orden."), path: "/solutions/production-tracking" },
        { title: t("Supplier portal", "Portal de proveedores"), description: t("Let suppliers check an invoice and send what is missing.", "Permite a los proveedores consultar una factura y enviar lo que falta."), path: "/solutions/supplier-portal" },
      ],
    },
    faq: [
      { question: t("What does purchase order software do?", "¿Qué es la homologación de proveedores?"), answer: t("It turns a request into an approved order, records what arrived and checks the invoice against both. Everyone sees the same order, so nobody has to ask whether it was sent.", "Es comprobar que un proveedor cumple tus requisitos antes de comprarle: certificados, seguros o calidad. ProcessSpark guarda las evidencias y solo permite hacer pedidos a los proveedores aprobados.") },
      { question: t("Can we order from a supplier that isn’t approved?", "¿Se puede pedir a un proveedor no aprobado?"), answer: t("No. Approve them first. You choose what each category of supplier has to provide, and a category can have no requirements at all.", "No. Primero hay que aprobarlo. Tú eliges qué debe aportar cada categoría, y una categoría puede no tener requisitos.") },
      { question: t("Does it replace our accounting software?", "¿Sustituye a nuestro programa de contabilidad?"), answer: t("No. It checks and approves the invoices, then exports the approved ones as a file. Payments and bank reconciliation stay in your accounting system.", "No. Comprueba y aprueba las facturas y exporta las aprobadas en un archivo. Los pagos y la conciliación bancaria siguen en tu contabilidad.") },
      { question: t("What if only part of an order arrives?", "¿Qué ocurre si llega solo una parte?"), answer: t("Record what arrived. The rest stays open until it is delivered, or you close it short with a reason so it can’t be invoiced.", "Registra lo que ha llegado. El resto queda pendiente hasta su entrega, o lo cierras con un motivo para que no se pueda facturar.") },
    ],
  };
}
