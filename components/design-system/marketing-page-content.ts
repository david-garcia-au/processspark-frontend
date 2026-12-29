import { createElement } from "react";
import { ClipboardCheck, FileSearch, ScanLine, Workflow } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";
import { controlPattern, industriesForProduct, product, productsByGroup, problemsForProduct } from "@/lib/catalogue";
import { manufacturingPageCopy } from "@/lib/i18n/manufacturing-page";
import { productFaq } from "@/lib/faq";
import { illustration } from "./illustration-content";
import { marketingContent } from "./marketing-content";
import { visuals } from "./examples";
import { previewPage, previewRoute } from "./architecture";
import type { ImageAsset, ShowcaseTab } from "./sections";
import type { MarketingPageData } from "./marketing-page-template";

function destination(lang: Locale, path: string) {
  if (path.startsWith("#")) return path;
  if (path === "/platform") return previewPage(lang, "platform");
  const href = previewRoute(lang, path.replace(/^\/(en|es)(?=\/)/, ""));
  return href.startsWith("/iframe.html") ? href : "https://www.processspark.com" + href;
}

export function quotationImpact(lang: Locale) {
  return { variant: "calculator" as const, lang, href: "#contact", activity: lang === "es"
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

export function quotationContent(lang: Locale): MarketingPageData {
  const es = lang === "es";
  const t = (en: string, spanish: string) => es ? spanish : en;
  const path = "/solutions/quotes-rfqs";
  const item = product(lang, "quotes-rfqs");
  const copy = getDictionary(lang).productPage;
  const pattern = controlPattern(lang, item.control);
  const group = productsByGroup(lang).find(g => g.id === item.group)!;
  const related = [...new Set([...item.related, ...group.products.filter(p => p.id !== item.id).map(p => p.id)])].map(id => product(lang, id));
  return {
    path,
    hero: {
      title: t("Turn RFQs into quotations, ready for your review.", "Convierte solicitudes en ofertas listas para revisar."),
      description: item.lead,
      illustration: illustration("quotation", lang),
      visualGradient: "blue-navy",
    },
    beforeDemo: [{
      kind: "visual", props: {
        variant: "editorial", cardAccent: "gradient", tone: "light",
        title: t("From incoming enquiries to priced quotations.", "De la solicitud a la oferta valorada."),
        items: [
          { title: t("Identify incoming RFQs and route them to sales.", "Identifica las solicitudes de oferta y envíalas a ventas."), illustration: illustration("email", lang) },
          { title: t("Price the requested items using your catalogue.", "Aplica los precios de tu catálogo a los artículos solicitados."), illustration: illustration("quotation", lang) },
          { title: t("Check prices before accepting the order.", "Comprueba los precios antes de aceptar el pedido."), image: { ...visuals.order, alt: t("Customer order price checks", "Comprobación de precios del pedido") } },
        ],
      },
    }],
    sections: [
      { kind: "feature", props: {
        id: "capabilities", title: t("Quotation software for your sales team.", "Software de presupuestos para tu equipo comercial."),
        description: item.oneLine, bullets: item.covers,
        image: { ...visuals.quote, alt: t("Actual ProcessSpark email classification workflow", "Flujo real de clasificación de correos en ProcessSpark"), caption: t("Actual ProcessSpark demonstration screen", "Pantalla real de demostración de ProcessSpark"), fit: "contain" },
        tone: "light",
      } },
      { kind: "impact", props: quotationImpact(lang) },
      { kind: "feature", props: {
        title: t("Built around your team and your sales process.", "Adaptado a tu equipo y a tus procesos comerciales."),
        description: problemsForProduct(lang, item.id).map(p => p.statement + " " + p.change).join(" "),
        illustration: illustration("quotation", lang),
        items: [
          { title: copy.controlHeading, description: pattern.title.replace(/[.!?]$/, "") + ". " + item.controlText },
          { title: copy.whoForHeading, description: item.whoFor },
          { title: copy.firstStepHeading, description: item.firstStep },
          { title: copy.goodToKnowHeading, description: item.goodToKnow.join(" ") },
        ].map((entry, i) => ({ ...entry, icon: createElement([ClipboardCheck, Workflow, ScanLine, FileSearch][i], { size: 22, "aria-hidden": true }) })),
      } },
      ...industriesForProduct(lang, item.id).filter(({industry}) => industry.id === "manufacturing").map(({ industry, example }): MarketingPageData["sections"][number] => ({
        kind: "feature", props: {
          title: t("Quotation automation for manufacturing.", "Automatización de ofertas para fabricación."),
          description: example,
          image: { src: "/images/industry-icons/manufacturing-adrian.webp", alt: t("Factory outline and portrait of Adrian, a production worker", "Icono de fábrica y retrato de Adrián, operario de producción"), fit: "contain", background: "illustration", gradient: "blue-grey" },
          actions: [{ label: t("Explore manufacturing", "Explorar fabricación"), href: destination(lang, industry.href) }],
          tone: "tint", reverse: true,
        },
      })),
      { kind: "visual", props: {
        title: copy.worksWithHeading, description: item.worksWith, variant: "media-first", cardAccent: "none",
        items: related.map(p => ({
          title: p.shortName, description: p.oneLine,
          illustration: illustration(p.id === "invoice-bookkeeping" ? "invoice" : p.id === "customer-portal" ? "email" : "quotation", lang),
          backgroundPreset: p.id === "invoice-bookkeeping" ? "warm" : p.id === "customer-portal" ? "cool" : "brand",
          link: { label: t("Explore solution", "Explorar solución"), href: destination(lang, p.href) },
        })),
        actions: [{ label: t("Read the RFQ automation guide", "Leer la guía de automatización de ofertas"), href: destination(lang, "/resources/articles/automate-rfqs") }],
      } },
    ],
    faq: { title: copy.faq.heading, items: productFaq(copy.faq, item) },
    cta: { title: t("Spend less time preparing quotations.", "Dedica menos tiempo a preparar ofertas."), description: copy.contactText },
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
