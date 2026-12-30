import { createElement } from "react";
import { ClipboardCheck, Mail, Tags, UserRoundCheck } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { product } from "@/lib/catalogue";
import { manufacturingPageCopy } from "@/lib/i18n/manufacturing-page";
import { productFaq } from "@/lib/faq";
import { quotesDemo } from "@/lib/quotes-demo";
import { illustration } from "./illustration-content";
import { marketingContent } from "./marketing-content";
import { visuals } from "./examples";
import { previewPage, previewRoute } from "./architecture";
import type { IllustrationScene } from "./product-illustration";
import { QuoteDispatchPhoto, QuoteHeroVisual } from "./quote-visuals";
import type { ImageAsset, ShowcaseTab } from "./sections";
import type { MarketingPageData } from "./marketing-page-template";

function destination(lang: Locale, path: string) {
  if (path.startsWith("#")) return path;
  if (path === "/platform") return previewPage(lang, "platform");
  const href = previewRoute(lang, path.replace(/^\/(en|es)(?=\/)/, ""));
  return href.startsWith("/iframe.html") ? href : "https://www.processspark.com" + href;
}

export function quotationImpact(lang: Locale) {
  return { variant: "calculator" as const, lang, href: "#contact", people: 5, maxPeople: 40, activity: lang === "es"
    ? "Estima el valor del tiempo que tu equipo podría dedicar a los clientes al automatizar la preparación de ofertas. Ajusta los valores de ejemplo."
    : "Estimate the value of time your team could spend with customers by automating quote preparation. Adjust the example figures to match your team." };
}

export function manufacturingImpact(lang: Locale) {
  return { variant: "text" as const, lang, href: "#contact", copy: lang === "es" ? {
    leftTitle: "Un proveedor avisa de un lote defectuoso.",
    leftBody: "¿Qué unidades llevan esas piezas? ¿Quién las montó y qué controles pasaron?",
    rightTitle: "Localiza las unidades afectadas",
    highlight: "desde el lote de origen.",
    rightBody: "Consulta los números de serie, los operarios y las inspecciones vinculadas a cada unidad para decidir qué revisar."
  } : {
    leftTitle: "A supplier flags a faulty batch.",
    leftBody: "Which finished units contain those parts? Who assembled them, and which checks did they pass?",
    rightTitle: "Trace the batch to",
    highlight: "every affected unit.",
    rightBody: "See the serial numbers, operators and inspection records linked to each unit so your team can decide what needs checking."
  } };
}

export function quotationTrace(lang: Locale) {
  return lang === "es" ? {
    lang, title: "Cada precio muestra de dónde sale.",
    description: "Los borradores siguen tus reglas de precios, sin cifras que adivinar. Tu equipo puede comprobar cada dato con su origen antes de enviar la oferta.",
  } : {
    lang, title: "Every price shows where it came from.",
    description: "Drafts follow your pricing rules, so there is no guesswork to unpick. Your team can check each figure against its source before the quote goes out.",
  };
}

/** Scenes for the quotation page. Figures and names follow lib/quotes-demo.ts. */
function quotationScenes(lang: Locale) {
  const es = lang === "es";
  const t = (en: string, spanish: string) => es ? spanish : en;
  const demo = quotesDemo[lang];
  const net = demo.draft.line.net;
  return {
    sorting: {
      title: t("RFQ sorting", "Clasificación de solicitudes"), palette: "blue",
      source: { label: t("Incoming email", "Correo recibido"), value: demo.email.subject, icon: "mail" },
      panel: { title: t("AI classification", "Clasificación con IA"), rows: [
        { label: t("Type", "Tipo"), value: t("Quote request", "Solicitud"), tone: "info" },
        { label: t("Forwarded to", "Enviado a"), value: t("Sales", "Ventas"), tone: "info" },
      ] },
      outcome: { title: t("Added to the RFQ dashboard", "Añadida al panel de solicitudes"), description: t("Your sales team is notified.", "Tu equipo comercial recibe un aviso."), status: "neutral" },
    },
    waiting: {
      title: t("Open RFQs", "Solicitudes abiertas"), palette: "blue",
      source: { label: t("RFQ dashboard", "Panel de solicitudes"), value: t("3 requests logged", "3 solicitudes registradas"), icon: "document" },
      panel: { title: demo.inbox.title, rows: [
        { label: demo.company, value: demo.statuses.ready, tone: "attention" },
        { label: demo.rows[0].customer, value: demo.statuses.sent, tone: "info" },
        { label: demo.rows[1].customer, value: demo.statuses.order, tone: "success" },
      ] },
      outcome: { title: t("One draft needs approval", "Un borrador pendiente de aprobar"), description: demo.company, status: "attention" },
    },
    test: {
      title: t("Past quote check", "Prueba con una oferta pasada"), palette: "blue",
      source: { label: t("Past quote", "Oferta pasada"), value: demo.draft.line.item, icon: "document" },
      panel: { title: t("Price check", "Comprobación del precio"), rows: [
        { label: t("Quoted by your team", "Ofertado por tu equipo"), value: net },
        { label: t("New draft", "Borrador nuevo"), value: net },
        { label: t("Difference", "Diferencia"), value: t("A$0.00", "0,00 €"), tone: "success" },
      ] },
      outcome: { title: t("The prices match", "Los precios coinciden"), description: t("Move on to the next past quote.", "Pasa a la siguiente oferta."), status: "success" },
    },
    estimate: {
      title: t("Estimating", "Presupuestos"), palette: "blue",
      source: { label: t("Enquiry", "Consulta"), value: t("Work with no price list", "Trabajo sin tarifa"), icon: "document" },
      panel: { title: t("First-draft estimate", "Primer presupuesto"), rows: [
        { label: t("Similar jobs", "Trabajos parecidos"), value: t("Found", "Encontrados"), tone: "info" },
        { label: t("Costs", "Costes"), value: t("From past jobs", "Del histórico"), tone: "info" },
        { label: t("Assumptions", "Supuestos"), value: t("Listed", "Enumerados"), tone: "info" },
      ] },
      outcome: { title: t("Your estimator decides", "Decide quien presupuesta"), description: t("Review every assumption.", "Revisa cada supuesto."), status: "neutral" },
    },
    portal: {
      title: t("Customer portal", "Portal de clientes"), palette: "blue",
      source: { label: t("Customer", "Cliente"), value: demo.company, icon: "mail" },
      panel: { title: t("Order PO-4471", "Pedido PO-4471"), rows: [
        { label: t("Order", "Pedido"), value: t("Confirmed", "Confirmado"), tone: "success" },
        { label: t("Delivery", "Entrega"), value: t("Scheduled", "Programada"), tone: "info" },
        { label: t("Invoice", "Factura"), value: t("Not issued yet", "Sin emitir"), tone: "attention" },
      ] },
      outcome: { title: t("Customers can look it up", "El cliente lo consulta"), description: t("Read from your own systems.", "Datos de tus propios sistemas."), status: "neutral" },
    },
  } satisfies Record<string, IllustrationScene>;
}

export function quotationContent(lang: Locale): MarketingPageData {
  const es = lang === "es";
  const t = (en: string, spanish: string) => es ? spanish : en;
  const path = "/solutions/quotes-rfqs";
  const item = product(lang, "quotes-rfqs");
  const copy = getDictionary(lang).productPage;
  const scenes = quotationScenes(lang);
  const relatedCards = ([
    ["estimating-bids", scenes.estimate, "neutral"],
    ["customer-portal", scenes.portal, "brand"],
    ["invoice-bookkeeping", illustration("invoice", lang), "warm"],
  ] as const).map(([id, scene, backgroundPreset]) => {
    const related = product(lang, id);
    return {
      title: related.shortName, description: related.oneLine, illustration: scene, backgroundPreset,
      link: { label: t("Explore solution", "Explorar solución"), href: destination(lang, related.href) },
    };
  });
  return {
    path,
    hero: {
      title: t("Turn RFQs into quotes, ready for your review.", "Convierte solicitudes en ofertas listas para revisar."),
      description: t(
        "Our quoting software reads each RFQ, prices it from your price list and customer discounts, and drafts the reply. Your team makes the final call.",
        "Nuestro software de presupuestos lee cada solicitud, calcula el precio con tu tarifa y los descuentos del cliente y redacta la respuesta. Tu equipo tiene la última palabra."),
      visual: createElement(QuoteHeroVisual, { lang }),
    },
    beforeDemo: [{ kind: "trace", props: { ...quotationTrace(lang), id: "capabilities" } }],
    demo: {
      title: t("Follow one RFQ from inbox to order.", "Sigue una solicitud desde el correo hasta el pedido."),
      description: t("Step into Matt’s role: open the request, check the draft and send the quote.", "Ponte en el lugar de Matt: abre la solicitud, revisa el borrador y envía la oferta."),
    },
    cta: {
      title: t("Your team knows the customer.", "Tu equipo conoce al cliente."),
      accent: t("Let the draft do the arithmetic.", "Deja que el borrador haga las cuentas."),
      description: copy.contactText,
    },
    sections: [
      { kind: "tabs", props: {
        title: t("Keep every RFQ moving.", "Que ninguna solicitud se quede parada."),
        description: t("RFQ automation helps before the quote is written and after the order comes back.", "La automatización ayuda antes de redactar la oferta y también cuando llega el pedido."),
        variant: "pill", tone: "tint", visualBackground: "varied",
        tabs: [
          { label: t("Sort requests", "Clasificar"), title: t("Get RFQs to sales without the forwarding.", "Las solicitudes llegan a ventas sin reenvíos."),
            description: t("AI separates quote requests from the rest of the inbox, forwards them to sales and adds them to one dashboard.", "La IA separa las solicitudes de oferta del resto del correo, las envía a ventas y las añade a un único panel."),
            illustration: scenes.sorting, gradient: "blue" },
          { label: t("See what’s waiting", "Ver pendientes"), title: t("Know which customers still need an answer.", "Sabrás qué clientes esperan respuesta."),
            description: t("Every request is logged on one RFQ dashboard, so you can see which drafts are waiting and mark each one off once you have replied.", "Cada solicitud queda registrada en un panel, para que veas qué borradores esperan y marques cada una cuando hayas respondido."),
            illustration: scenes.waiting, gradient: "soft-navy" },
          { label: t("Check the order", "Comprobar el pedido"), title: t("Catch a price difference before you accept.", "Detecta diferencias de precio antes de aceptar."),
            description: t("When the customer’s purchase order arrives, its prices are checked against your quote and your catalogue. Any difference is marked for your team.", "Cuando llega el pedido del cliente, sus precios se comprueban con tu oferta y tu catálogo. Cualquier diferencia queda marcada para tu equipo."),
            image: { ...visuals.order, alt: t("ProcessSpark order check showing a purchase order price of €69.20 against a catalogue price of €191.74", "Comprobación de un pedido en ProcessSpark: 69,20 € en el pedido frente a 191,74 € en el catálogo"), caption: t("Actual ProcessSpark demonstration screen", "Pantalla real de demostración de ProcessSpark"), fit: "contain" }, gradient: "blue-grey" },
        ],
      } },
      { kind: "feature", props: {
        id: "first-step",
        title: t("Start with one inbox. Prove it on past quotes.", "Empieza con un buzón. Compruébalo con ofertas pasadas."),
        description: t("You see the prices match before anything new goes to a customer.", "Verás que los precios coinciden antes de enviar nada nuevo a un cliente."),
        illustration: scenes.test,
        items: [
          { title: t("Pick one channel", "Elige un canal"), description: t("RFQ emails are a good place to begin.", "Los correos con solicitudes son un buen comienzo.") },
          { title: t("Share your rules", "Comparte tus reglas"), description: t("Your price list and discounts need to be written down somewhere the system can read.", "Tu tarifa y tus descuentos deben estar escritos en un lugar que el sistema pueda leer.") },
          { title: t("Test past quotes", "Prueba ofertas pasadas"), description: t("Compare new drafts with prices you have already sent.", "Compara los borradores con precios que ya has enviado.") },
          { title: t("Keep approval", "Mantén la aprobación"), description: t("Your staff approve every quote before it is sent.", "Tu equipo aprueba cada oferta antes de enviarla.") },
        ].map((entry, i) => ({ ...entry, icon: createElement([Mail, Tags, ClipboardCheck, UserRoundCheck][i], { size: 22, "aria-hidden": true }) })),
      } },
      { kind: "impact", props: quotationImpact(lang) },
      { kind: "feature", props: {
        title: t("Quoting software for manufacturers and distributors.", "Software de presupuestos para fabricantes y distribuidores."),
        description: t("A good fit if you quote from a price list with customer discounts, including wholesalers and industrial suppliers. Priced job by job? Our estimating solution is built for that.", "Encaja si ofertas con una tarifa y descuentos por cliente, también en mayoristas y proveedores industriales. ¿Calculas cada trabajo desde cero? Para eso está nuestra solución de presupuestos y licitaciones."),
        visual: createElement(QuoteDispatchPhoto, { lang }),
        actions: [
          { label: t("Explore manufacturing", "Explorar fabricación"), href: destination(lang, "/industries/manufacturing") },
          { label: t("Read the RFQ guide", "Leer la guía de ofertas"), href: destination(lang, "/resources/articles/automate-rfqs") },
        ],
        reverse: true, tone: "tint",
      } },
      { kind: "visual", props: {
        title: t("Works alongside your quotes.", "Funciona junto a tus ofertas."), description: item.worksWith,
        variant: "media-first", cardAccent: "none", tone: "light", items: relatedCards,
      } },
    ],
    faq: { title: copy.faq.heading, items: [
      {
        question: t("What does quoting software for manufacturing do?", "¿Qué hace un software de presupuestos comerciales?"),
        answer: t(
          "It turns customer requests into priced quotes. ProcessSpark reads the RFQ email, finds the items in your catalogue, applies the customer’s discount and prepares a draft for your team to approve.",
          "Convierte las solicitudes de los clientes en ofertas con precio. ProcessSpark lee el correo, busca los artículos en tu catálogo, aplica el descuento del cliente y prepara un borrador para que tu equipo lo apruebe."),
      },
      ...productFaq(copy.faq, item).slice(1),
    ] },
  };
}

export function manufacturingContent(lang: Locale): MarketingPageData {
  const es = lang === "es";
  const t = (en: string, spanish: string) => es ? spanish : en;
  const c = manufacturingPageCopy[lang];
  const path = "/industries/manufacturing";
  const screenshot = (file: string, alt: string, caption?: string) => ({ src: "/images/manufacturing/" + file, alt, caption, fit: "contain" as const });
  const feature = (id: "production" | "competency" | "traceability" | "quality", image: NonNullable<Parameters<typeof import("./sections").FeatureShowcase>[0]["image"]>, reverse = false): MarketingPageData["sections"][number] => ({
    kind: "feature", props: { id, title: c[id].title, description: c[id].text, bullets: c[id].benefits, image, reverse, tone: reverse ? "tint" : "light" },
  });
  const tab = (id: "automation" | "orders" | "invoices" | "digitise" | "supplier", label: string, href: string, image: ImageAsset, gradient: ShowcaseTab["gradient"]): ShowcaseTab => ({
    id, label, title: c[id].title, description: c[id].text, bullets: c[id].benefits,
    image, gradient, actions: [{ label: c[id].link, href: destination(lang, href) }],
  });
  return {
    path,
    hero: { title: c.hero.title, description: c.hero.lead, illustration: illustration("production", lang), visualGradient: "navy-blue" },
    beforeDemo: [
      { kind: "visual", props: {
        ...marketingContent(lang).industryPeople, variant: "photo-overlay", tone: "tint", cardAccent: "none",
        items: marketingContent(lang).industryPeople.items.map((item, i) => ({
          ...item, link: [
            { label: c.production.link, href: "#production" },
            { label: c.quality.link, href: "#quality" },
            { label: c.digitise.link, href: "#digitise" },
          ][i],
        })),
      } },
    ],
    sections: [
      feature("production", screenshot("ProcessSpark_production_job.jpg", c.production.alt, c.production.capture)),
      feature("competency", screenshot("ProcessSpark_workstation_training_gate.webp", c.competency.alt, c.competency.capture), true),
      { kind: "impact", props: manufacturingImpact(lang) },
      feature("traceability", screenshot("traceability-pump.webp", c.traceability.alt, c.traceability.caption)),
      feature("quality", { ...visuals.quality, alt: t("Actual ProcessSpark non-conformance record", "Registro real de no conformidad en ProcessSpark"), caption: t("Actual ProcessSpark demonstration screen", "Pantalla real de demostración de ProcessSpark"), fit: "contain" }, true),
      { kind: "tabs", props: {
        id: "connected-workflows", title: t("Automate the work around production.", "Automatiza el trabajo que rodea a la producción."),
        description: t("Connect sales, purchasing, digital records and suppliers to the same platform.", "Conecta ventas, compras, registros digitales y proveedores en la misma plataforma."),
        tone: "tint", variant: "pill", visualBackground: "varied",
        tabs: [
          tab("automation", t("AI workflows", "Flujos con IA"), "/platform", screenshot("ProcessSpark_AI_workflow.jpg", c.automation.steps[0].alt, c.automation.capture), "blue"),
          tab("orders", t("Sales & orders", "Ventas y pedidos"), "/solutions/quotes-rfqs", { ...visuals.order, alt: t("Actual customer order validation screen", "Pantalla real de validación de pedidos de clientes"), caption: t("Actual ProcessSpark demonstration screen", "Pantalla real de demostración de ProcessSpark"), fit: "contain" }, "blue-grey"),
          tab("invoices", t("Invoice checks", "Revisión de facturas"), "/solutions/invoice-bookkeeping", screenshot("ProcessSpark_invoice_discrepancy.jpg", c.invoices.alt, c.invoices.capture), "soft-navy"),
          tab("digitise", t("Digital records", "Registros digitales"), "/solutions/digitise-paperwork", screenshot("ProcessSpark_digitise.jpg", c.digitise.alt, c.digitise.capture), "navy-blue"),
          tab("supplier", t("Supplier control", "Control de proveedores"), "/solutions/supplier-portal", screenshot("ProcessSpark_supplier_expiry.jpg", c.supplier.alt, c.supplier.capture), "blue-navy"),
        ],
      } },
      { kind: "visual", props: { title: c.connections.title, description: c.connections.text, tone: "light", variant: "illustrated", cardAccent: "gradient", columns: 3, items: c.connections.cards.map((entry, i) => ({
        title: entry.title, description: entry.text, illustration: illustration((["production", "training", "paperwork"] as const)[i], lang), link: { label: entry.link, href: destination(lang, ["/solutions", "#competency", "/solutions/digitise-paperwork"][i]) },
      })) } },
      { kind: "editorial", props: { title: t("Explore manufacturing resources.", "Explora los recursos de fabricación."), tone: "tint", layout: "rows", items: [
        { title: t("Manufacturing processes to automate", "Procesos de fabricación que puedes automatizar"), link: { label: t("Read the article", "Leer el artículo"), href: destination(lang, "/resources/articles/manufacturing-processes-to-automate") } },
        { title: t("Digital production traceability", "Trazabilidad digital de producción"), link: { label: t("Read the article", "Leer el artículo"), href: destination(lang, "/resources/articles/digital-production-traceability") } },
      ] } },
    ],
    faq: { title: c.faq.title, description: c.faq.intro, items: c.faq.items },
    cta: { title: c.cta.title, description: c.cta.text },
  };
}
