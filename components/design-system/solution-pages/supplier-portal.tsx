import { FileUp, MessageCircleQuestion, ReceiptText, UsersRound } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Aquaflow Parts", t("third email this week", "tercer correo de la semana"), "mail"],
    [t("Invoice AQ-20931", "Factura AQ-20931"),
      [t("Received", "Recibida"), t("4 November", "4 de noviembre"), "success"],
      [t("Approved", "Aprobada"), t("6 November", "6 de noviembre"), "success"],
      [t("Payment due", "Fecha de pago"), t("4 December", "4 de diciembre"), "info"]],
    [t("They checked it themselves", "Lo han consultado ellos"), t("Marta didn’t have to answer.", "Marta no ha tenido que contestar."), "success"],
    "marta", t("*Has our invoice been paid?* Could you *check for us*?", "*¿Está pagada nuestra factura?* ¿Podéis *mirarlo*?"))} />;
}

function WhyNotPaid({ lang }: VisualProps) {
  const t = translator(lang);
  const steps = [t("Received", "Recibida"), t("Checked", "Revisada"), t("Approved", "Aprobada"), t("Paid", "Pagada")];
  const rows: { name: string; invoice: string; done: number; stop?: boolean; note: string }[] = [
    { name: "Hydro Valve Parts", invoice: "HV-3307", done: 4, note: t("Paid on 28 November", "Pagada el 28 de noviembre") },
    { name: "Aquaflow Parts", invoice: "AQ-20931", done: 3, note: t("Due on 4 December", "Vence el 4 de diciembre") },
    { name: "Corvex Steel", invoice: "CX-1190", done: 1, stop: true, note: t("Waiting for you: upload the material certificate", "Te esperamos: sube el certificado de material") },
  ];
  return (
    <Exhibit
      title={t("Your supplier can see why it hasn’t been paid.", "Tu proveedor puede ver por qué no se ha pagado.")}
      description={t("Often the answer is a missing document on their side. Show them, and they can fix it without a single email from you.", "A menudo falta un documento suyo. Si lo ven, pueden resolverlo sin que tengas que escribirles.")}
    >
      <div className="sv-sheet">
        <ol className="cp-tracks">
          {rows.map((row) => (
            <li key={row.invoice} data-stop={row.stop}>
              <p><strong>{row.name}</strong>{row.invoice}</p>
              <div className="cp-track" role="img" aria-label={`${steps[row.done - 1]}. ${row.note}`}>
                {steps.map((step, i) => <span key={step} data-done={i < row.done} data-stop={row.stop && i === row.done}><i />{step}</span>)}
              </div>
              <p className="cp-note">{row.note}</p>
            </li>
          ))}
        </ol>
      </div>
    </Exhibit>
  );
}

export function supplierPortal(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/supplier-portal",
    hero: {
      title: t("Stop answering “has it been paid?”", "Deja de responder «¿está pagada?»."),
      description: t(
        "Supplier portal software that lets vendors check their invoices, see what’s missing and upload it, without writing to your accounts team.",
        "Un portal de proveedores donde consultan sus facturas, ven qué falta y lo suben, sin escribir a tu equipo de contabilidad."),
      visual: Hero,
    },
    exhibit: WhyNotPaid,
    statement: {
      title: t("Good suppliers look after good customers.", "Los buenos proveedores cuidan a los buenos clientes."),
      accent: t("Be easy to deal with.", "Pónselo fácil."),
    },
    tabs: {
      title: t("Less chasing, in both directions.", "Menos insistir, en los dos sentidos."),
      description: t("They want to know about their money. You want their paperwork.", "Ellos quieren saber de su dinero. Tú quieres sus papeles."),
      items: [
        {
          label: t("Invoice status", "Estado"), title: t("Let the status answer the email.", "Que el estado conteste al correo."),
          description: t("Suppliers see whether an invoice arrived and where it stands. You decide whether to show payment dates.", "El proveedor ve si la factura llegó y en qué punto está. Tú decides si enseñas las fechas de pago."),
          illustration: scene(
            ["Tamsin Hire", t("by email", "por correo"), "mail"],
            [t("Invoice TH-5521", "Factura TH-5521"), [t("Received", "Recibida"), t("Yes", "Sí"), "success"], [t("Order", "Pedido"), "PO-3311", "info"], [t("Status", "Estado"), t("Being checked", "En revisión"), "info"]],
            [t("One less email", "Un correo menos"), t("Marta keeps working.", "Marta sigue trabajando."), "success"],
            "marta", t("*Did you get* our invoice from *last Tuesday*?", "*¿Os llegó* la factura del *martes pasado*?")),
        },
        {
          label: t("Missing documents", "Lo que falta"), title: t("Ask once, in the right place.", "Pídelo una vez, en el lugar adecuado."),
          description: t("Each supplier has a list of what you need from them. When they upload a document, it’s read and checked on arrival.", "Cada proveedor tiene una lista de lo que necesitas. Cuando sube un documento, se lee y se comprueba al llegar."),
          illustration: scene(
            ["Corvex Steel", t("uploading", "subiendo un archivo"), "document"],
            [t("Material certificate", "Certificado de material"), [t("Batch", "Lote"), t("Matches", "Coincide"), "success"], [t("Grade", "Calidad"), "S275", "success"], [t("Signature", "Firma"), t("Missing", "Falta"), "attention"]],
            [t("Not quite there", "Casi está"), t("They see what to fix straight away.", "Ven enseguida qué corregir."), "attention"],
            "matt", t("Here’s *the certificate*. Can you *release the payment*?", "Aquí va *el certificado*. ¿Podéis *liberar el pago*?")),
        },
        {
          label: t("Stay current", "Al día"), title: t("Replace the certificate before it runs out.", "Renueva el certificado antes de que caduque."),
          description: t("Expiry dates are tracked, so suppliers can send the new one before it stops an order.", "Las fechas de caducidad quedan controladas para que envíen el nuevo antes de que frene un pedido."),
          illustration: scene(
            ["Pacific Fasteners", t("insurance", "seguro"), "mail"],
            [t("Documents", "Documentos"), ["ISO 9001", t("Valid", "Vigente"), "success"], [t("Insurance", "Seguro"), t("12 days left", "Quedan 12 días"), "attention"], [t("Bank details", "Datos bancarios"), t("Confirmed", "Confirmados"), "success"]],
            [t("The new policy is in", "La nueva póliza ya está"), t("Liam can keep ordering.", "Liam puede seguir comprando."), "success"],
            "matt", t("We’ve *renewed the policy*. *Uploading it now*.", "Hemos *renovado la póliza*. *La subo ahora*.")),
        },
      ],
    },
    start: {
      title: t("Start with the suppliers who write most.", "Empieza por los proveedores que más escriben."),
      description: t("Five suppliers and one question will tell you whether it’s worth going further.", "Cinco proveedores y una pregunta bastan para saber si merece la pena seguir."),
      image: { src: "/images/manufacturing/warehouse-worker.webp", alt: t("Warehouse coordinator checking deliveries", "Coordinadora de almacén revisando entregas") },
      items: [
        { icon: UsersRound, title: t("Pick five suppliers", "Elige cinco"), description: t("The ones in your inbox every week.", "Los que te escriben cada semana.") },
        { icon: ReceiptText, title: t("Show the status", "Enseña el estado"), description: t("From the system you already use.", "Desde el programa que ya usas.") },
        { icon: FileUp, title: t("Ask for one document", "Pide un documento"), description: t("The one you chase most.", "El que más reclamas.") },
        { icon: MessageCircleQuestion, title: t("Count the emails", "Cuenta los correos"), description: t("Before and after.", "Antes y después.") },
      ],
    },
    fit: {
      title: t("For accounts teams with a crowded inbox.", "Para equipos de contabilidad con el buzón lleno."),
      description: t("Useful when you have many regular suppliers and a few of them write every day.", "Útil si tienes muchos proveedores habituales y algunos escriben a diario."),
      bullets: [
        t("Suppliers see their own invoices and nothing else.", "Cada proveedor ve sus facturas y nada más."),
        t("Built for your company, around your accounting system.", "Hecho para tu empresa, a partir de tu programa de contabilidad."),
        t("It doesn’t approve suppliers. That decision stays in purchasing.", "No homologa proveedores. Esa decisión sigue en compras."),
      ],
      scene: scene(
        ["Marta", t("Monday morning", "lunes por la mañana"), "workflow"],
        [t("Supplier emails", "Correos de proveedores"), [t("“Has it been paid?”", "«¿Está pagada?»"), t("19, now 4", "19, ahora 4"), "success"], [t("“What’s missing?”", "«¿Qué falta?»"), t("8, now 1", "8, ahora 1"), "success"], [t("Real problems", "Problemas de verdad"), "3", "attention"]],
        [t("Three worth reading", "Tres que merece la pena leer"), t("Marta starts there.", "Marta empieza por ahí."), "attention"],
        "marta", t("I used to spend *Monday morning* just *replying to suppliers*.", "Antes pasaba *la mañana del lunes* *contestando a proveedores*.")),
    },
    related: {
      title: t("What sits behind the portal.", "Lo que hay detrás del portal."),
      description: t("The status is only as good as the checking.", "El estado vale lo que vale la revisión."),
      items: [
        { title: t("Invoice matching", "Conciliación de facturas"), description: t("Check the invoice against the order and delivery.", "Compara la factura con el pedido y la entrega."), path: "/solutions/invoice-bookkeeping" },
        { title: t("Purchase orders and suppliers", "Compras y proveedores"), description: t("Approve suppliers and place orders.", "Homologa proveedores y haz pedidos."), path: "/solutions/purchasing" },
        { title: t("Customer portal", "Portal del cliente"), description: t("The same idea, for people who buy from you.", "La misma idea, para quienes te compran."), path: "/solutions/customer-portal" },
      ],
    },
    faq: [
      { question: t("What is a supplier portal?", "¿Qué es un portal de proveedores?"), answer: t("A private area where the companies that sell to you can check their invoices, see what you still need and upload documents. It’s also called a vendor portal.", "Es una zona privada donde las empresas que te venden consultan sus facturas, ven qué necesitas todavía y suben documentos.") },
      { question: t("Is this an off-the-shelf product?", "¿Es un producto estándar?"), answer: t("No. We build it for you, around your accounting system and the documents you ask suppliers for. We agree what it will do and what it costs before we start.", "No. Lo creamos para ti, según tu programa de contabilidad y los documentos que pides a tus proveedores. Acordamos qué hará y cuánto cuesta antes de empezar.") },
      { question: t("Do we have to show payment dates?", "¿Hay que enseñar las fechas de pago?"), answer: t("No. You choose. Some companies show only “received” and “approved”.", "No. Tú eliges. Hay empresas que solo muestran «recibida» y «aprobada».") },
      { question: t("What if a supplier won’t use it?", "¿Y si un proveedor no lo usa?"), answer: t("They can keep emailing you. Even a few busy suppliers using it will clear a lot of messages.", "Puede seguir escribiendo. Basta con que lo usen unos pocos de los que más escriben para notar la diferencia.") },
      { question: t("Is it the same as contractor management?", "¿Es lo mismo que el portal de contratistas?"), answer: t("No. Suppliers sell you goods. Contractors work on your site, so you need to check safety documents before they arrive.", "No. Los proveedores te venden productos. Los contratistas trabajan en tus instalaciones, así que hay que revisar su documentación de seguridad antes de que lleguen.") },
    ],
  };
}
