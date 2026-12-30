import { FileCheck2, Inbox, Percent, UserRoundCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

/** Dunvale's invoice comes from lib/invoice-demo.ts. */
function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Dunvale Electrical", t("invoice INV-88213", "factura INV-88213"), "mail"],
    [t("Compared with order PO-3318", "Comparada con el pedido PO-3318"),
      [t("Lights ordered", "Luminarias pedidas"), "20", "info"],
      [t("Lights billed", "Luminarias facturadas"), "24", "attention"],
      [t("Call-out fee", "Desplazamiento"), t("Not agreed", "No acordado"), "attention"]],
    [t("A$1,606 more than you ordered", "1.606 € más de lo pedido"), t("Marta holds it and asks why.", "Marta la retiene y pregunta."), "attention"],
    "marta", t("Please find our invoice for *24 LED lights* and *one site call-out*.", "Adjuntamos nuestra factura por *24 luminarias LED* y *un desplazamiento*."))} />;
}

function ThreeDocuments({ lang }: VisualProps) {
  const t = translator(lang);
  const lines: [string, string, string, string][] = [
    [t("LED high-bay lights", "Campanas LED"), "20", "20", "24"],
    [t("Site call-out", "Desplazamiento a obra"), "0", "0", "1"],
  ];
  const docs = [
    [t("You ordered", "Pediste"), "PO-3318"], [t("You received", "Recibiste"), t("Delivery note", "Albarán")], [t("They billed", "Te facturan"), "INV-88213"],
  ];
  return (
    <Exhibit
      title={t("Order, delivery, invoice. The odd one out shows itself.", "Pedido, entrega, factura. La diferencia salta a la vista.")}
      description={t("This is three-way matching. Every line is compared with what you ordered and what arrived, so your team only reads the lines that don’t agree.", "Es la conciliación a tres bandas. Cada línea se compara con lo que pediste y lo que llegó, y tu equipo solo lee las que no coinciden.")}
    >
      <div className="cp-docs">
        {docs.map(([title, ref], d) => (
          <div key={title} className="cp-doc">
            <h3>{title}</h3><p>{ref}</p>
            <dl>
              {lines.map((line) => {
                const wrong = d === 2;
                return <div key={line[0]} data-wrong={wrong}><dt>{line[0]}</dt><dd>{line[d + 1]}</dd></div>;
              })}
            </dl>
          </div>
        ))}
      </div>
      <p className="sv-owner sv-after"><Portrait name="marta" />{t("Marta writes one email. The rest of the invoice was fine.", "Marta escribe un correo. El resto de la factura estaba bien.")}</p>
    </Exhibit>
  );
}

export function invoiceBookkeeping(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/invoice-bookkeeping",
    hero: {
      title: t("Catch the wrong invoice before you pay it.", "Detecta la factura errónea antes de pagarla."),
      description: t(
        "Invoice matching software that reads each supplier invoice, compares it with the order and the delivery, and shows your team what doesn’t agree.",
        "Automatiza las facturas de proveedores: el sistema lee cada una, la compara con el pedido y el albarán, y enseña a tu equipo lo que no coincide."),
      visual: Hero,
    },
    exhibit: ThreeDocuments,
    demo: {
      title: t("Check Dunvale’s invoice with Marta.", "Revisa la factura de Dunvale con Marta."),
      description: t("Find the four extra lights and decide what to do about them.", "Encuentra las cuatro luminarias de más y decide qué hacer."),
    },
    statement: {
      title: t("Your accounts team knows what looks wrong.", "Tu equipo de contabilidad sabe qué no cuadra."),
      accent: t("Show them only that.", "Enséñale solo eso."),
    },
    tabs: {
      title: t("From inbox to ready to pay.", "Del correo a lista para pagar."),
      description: t("Nothing is approved, sent or paid without a person.", "Nada se aprueba, se envía ni se paga sin una persona."),
      items: [
        {
          label: t("Read", "Leer"), title: t("Stop typing in invoices.", "Deja de teclear facturas."),
          description: t("Give suppliers one address or choose a mailbox. PDFs, scans and photos are read line by line and wait in a list for you to check.", "Da una dirección a tus proveedores o elige un buzón. Los PDF, escaneos y fotos se leen línea a línea y esperan en una lista para que los revises."),
          illustration: scene(
            ["Aquaflow Parts", t("to invoices@", "a facturas@"), "mail"],
            [t("Read from the PDF", "Leído del PDF"), [t("Invoice", "Factura"), "AQ-20931", "success"], [t("Lines", "Líneas"), "1", "success"], [t("Total", "Total"), t("A$1,860.00", "1.860,00 €"), "success"]],
            [t("Waiting for Marta", "Pendiente de Marta"), t("Matched to order PO-0031.", "Vinculada al pedido PO-0031."), "neutral"],
            "marta", t("Invoice *AQ-20931* attached. *Payment in 30 days*.", "Adjuntamos la factura *AQ-20931*. *Pago a 30 días*.")),
        },
        {
          label: t("Compare", "Comparar"), title: t("Pay for what arrived, at the price you agreed.", "Paga lo que llegó, al precio acordado."),
          description: t("Quantities and prices are checked against the order and the goods you accepted. Set a small tolerance so rounding doesn’t stop the line.", "Las cantidades y los precios se comparan con el pedido y con lo que aceptaste. Fija un margen pequeño para que los redondeos no frenen nada."),
          illustration: scene(
            ["Liam", t("warehouse", "almacén"), "document"],
            [t("Pump seals", "Juntas de bomba"), [t("Ordered", "Pedidas"), "6", "info"], [t("Accepted", "Aceptadas"), "5", "attention"], [t("Billed", "Facturadas"), "6", "attention"]],
            [t("Pay for five", "Paga cinco"), t("Marta asks for a credit note.", "Marta pide un abono."), "attention"],
            "marta", t("One set was *cracked*. I *sent it back*.", "Un juego venía *agrietado*. Lo *devolví*.")),
        },
        {
          label: t("Decide", "Decidir"), title: t("Send the question, not just a rejection.", "Envía la pregunta, no solo un rechazo."),
          description: t("When you challenge an invoice, an email with your reason is prepared for you to send. The history shows who did what and when.", "Cuando cuestionas una factura, se prepara un correo con tu motivo para que lo envíes. El historial muestra quién hizo qué y cuándo."),
          illustration: scene(
            ["Marta", t("accounts", "contabilidad"), "document"],
            [t("Invoice INV-88213", "Factura INV-88213"), [t("Status", "Estado"), t("Challenged", "Cuestionada"), "attention"], [t("Email to Dunvale", "Correo a Dunvale"), t("Drafted", "En borrador"), "info"], [t("Payment", "Pago"), t("On hold", "Retenido"), "attention"]],
            [t("Marta presses send", "Marta pulsa enviar"), t("Nothing leaves before she does.", "Antes de eso no sale nada."), "neutral"],
            "marta", t("Can you explain the *four extra lights*?", "¿Podéis explicar las *cuatro luminarias de más*?")),
        },
        {
          label: t("Hand over", "Entregar"), title: t("Give your accounting software clean bills.", "Entrega facturas limpias a tu contabilidad."),
          description: t("Export the approved invoices as one file. An invoice that was already exported isn’t sent twice.", "Exporta las facturas aprobadas en un solo archivo. Una factura ya exportada no se envía dos veces."),
          illustration: scene(
            ["Grace", t("month end", "cierre de mes"), "document"],
            [t("November", "Noviembre"), [t("Approved", "Aprobadas"), "37", "success"], [t("On hold", "Retenidas"), "1", "attention"], [t("Duplicates stopped", "Duplicadas detenidas"), "2", "info"]],
            [t("37 bills in one file", "37 facturas en un archivo"), t("Grace imports it before lunch.", "Grace lo importa antes de comer."), "success"],
            "marta", t("Is that *everything* for *November*?", "¿Está *todo* lo de *noviembre*?")),
        },
      ],
    },
    start: {
      title: t("Start with your ten busiest suppliers.", "Empieza por tus diez proveedores principales."),
      description: t("They send most of the paper, and you already know what their invoices should look like.", "Envían la mayor parte del papel y ya sabes cómo deben ser sus facturas."),
      image: { src: "/images/demo-marta-done.webp", alt: t("Accounts manager smiling at her desk", "Responsable de contabilidad sonriendo en su mesa") },
      items: [
        { icon: Inbox, title: t("Choose the mailbox", "Elige el buzón"), description: t("Or set up one for invoices only.", "O crea uno solo para facturas.") },
        { icon: FileCheck2, title: t("Test last month", "Prueba el mes pasado"), description: t("Invoices you’ve already checked.", "Facturas que ya revisaste.") },
        { icon: Percent, title: t("Set the tolerance", "Fija el margen"), description: t("How much difference is fine.", "Cuánta diferencia es aceptable.") },
        { icon: UserRoundCheck, title: t("Name the approver", "Elige quién aprueba"), description: t("Not the person who entered it.", "Que no sea quien la registró.") },
      ],
    },
    fit: {
      title: t("For teams that check every line by eye.", "Para equipos que revisan cada línea a ojo."),
      description: t("It works best when orders and deliveries are recorded somewhere, even if that place is another system.", "Funciona mejor cuando los pedidos y las entregas están registrados en algún sitio, aunque sea en otro programa."),
      bullets: [
        t("Other currencies are read and kept separate.", "Lee otras monedas y las mantiene separadas."),
        t("The same invoice can’t be entered twice.", "La misma factura no se puede registrar dos veces."),
        t("It doesn’t make payments. Your accounting system does that.", "No realiza pagos. De eso se encarga tu contabilidad."),
      ],
      image: { src: "/images/document-processing.webp", alt: t("Stack of paper documents beside a scanner", "Pila de documentos en papel junto a un escáner") },
    },
    related: {
      title: t("Before the invoice arrives.", "Antes de que llegue la factura."),
      description: t("Good matching starts with a good order.", "Una buena conciliación empieza con un buen pedido."),
      items: [
        { title: t("Purchase orders and suppliers", "Compras y proveedores"), description: t("Approve the order and record what arrived.", "Aprueba el pedido y registra lo que llega."), path: "/solutions/purchasing" },
        { title: t("Supplier portal", "Portal de proveedores"), description: t("Let suppliers check the status themselves.", "Deja que el proveedor consulte el estado."), path: "/solutions/supplier-portal" },
        { title: t("Systems integration", "Integración de sistemas"), description: t("Connect it to the accounting software you use.", "Conéctalo con tu programa de contabilidad."), path: "/services/integration" },
      ],
    },
    faq: [
      { question: t("What is three-way invoice matching?", "¿Qué es la conciliación de facturas?"), answer: t("It compares the invoice with the purchase order and with what was delivered. If the three agree, you can approve it. If they don’t, someone should ask why.", "Es comparar la factura con el pedido y con lo que se entregó. Si los tres coinciden, puedes aprobarla. Si no, alguien debe preguntar por qué.") },
      { question: t("Can it read scanned invoices?", "¿Puede leer facturas escaneadas?"), answer: t("Yes: PDFs, scans and photos. You see the original beside what was read, and you can correct any field.", "Sí: PDF, escaneos y fotos. Ves el original junto a lo que se ha leído y puedes corregir cualquier campo.") },
      { question: t("What if there is no purchase order?", "¿Y si no hay pedido?"), answer: t("You can still read the invoice, check that the totals add up and approve it. It just can’t be compared with an order.", "Puedes leer la factura, comprobar que los totales cuadran y aprobarla. Simplemente no se puede comparar con un pedido.") },
      { question: t("Does it work with Xero or QuickBooks?", "¿Funciona con nuestro programa de contabilidad?"), answer: t("Approved invoices are exported as a file that your accounting software can import. We check the format you need before you start. A direct connection is a separate piece of work.", "Las facturas aprobadas se exportan en un archivo que tu programa puede importar. Antes de empezar comprobamos el formato. Una conexión directa es un trabajo aparte.") },
    ],
  };
}
