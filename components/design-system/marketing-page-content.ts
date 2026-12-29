import { getDictionary, type Locale } from "@/lib/i18n";
import { controlPattern, industriesForProduct, product, productsByGroup, problemsForProduct } from "@/lib/catalogue";
import { manufacturingPageCopy } from "@/lib/i18n/manufacturing-page";
import { productFaq } from "@/lib/faq";
import { illustration } from "./illustration-content";
import { visuals } from "./examples";
import { previewPage, previewRoute } from "./architecture";
import type { MarketingPageData } from "./marketing-page-template";

function destination(lang: Locale, path: string) {
  if (path.startsWith("#")) return path;
  if (path === "/platform") return previewPage(lang, "platform");
  const href = previewRoute(lang, path.replace(/^\/(en|es)(?=\/)/, ""));
  return href.startsWith("/iframe.html") ? href : "https://www.processspark.com" + href;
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
      kind: "steps", props: {
        title: t("From incoming enquiries to priced quotations.", "De la solicitud a la oferta valorada."),
        items: [
          { title: t("Read the RFQ", "Lee la solicitud"), description: t("Extract the requested products and quantities from incoming customer emails.", "Extrae los productos y cantidades solicitados de los correos de clientes.") },
          { title: t("Prepare the quotation", "Prepara la oferta"), description: t("Apply your catalogue prices and customer discounts.", "Aplica los precios de tu catálogo y los descuentos del cliente.") },
          { title: t("Review and send", "Revisa y envía"), description: t("Your team checks the draft before sending the quotation.", "Tu equipo revisa el borrador antes de enviar la oferta.") },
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
      { kind: "grid", props: { title: copy.familiarHeading, tone: "tint", columns: 2, items: problemsForProduct(lang, item.id).map(p => ({ title: p.statement, description: p.change })) } },
      { kind: "grid", props: { title: t("Built around your team and your sales process.", "Adaptado a tu equipo y a tus procesos comerciales."), columns: 2, tone: "light", items: [
        { title: copy.controlHeading, description: pattern.title + " " + item.controlText },
        { title: copy.whoForHeading, description: item.whoFor },
        { title: copy.firstStepHeading, description: item.firstStep },
        { title: copy.goodToKnowHeading, bullets: item.goodToKnow },
      ] } },
      { kind: "grid", props: { title: copy.industriesHeading, tone: "tint", columns: 3, items: industriesForProduct(lang, item.id).map(({industry, example}) => ({
        title: industry.copy.shortName, description: example, link: { label: t("Explore industry", "Explorar sector"), href: destination(lang, industry.href) },
      })) } },
      { kind: "grid", props: { title: copy.worksWithHeading, description: item.worksWith, tone: "light", columns: 3, items: [
        ...related.map(p => ({ title: p.shortName, description: p.oneLine, link: { label: t("Explore solution", "Explorar solución"), href: destination(lang, p.href) } })),
        { title: t("RFQ automation guide", "Guía de automatización de ofertas"), description: t("Explore how to simplify the preparation of quotations from incoming RFQs.", "Descubre cómo simplificar la preparación de ofertas a partir de las solicitudes recibidas."), link: { label: t("Read the article", "Leer el artículo"), href: destination(lang, "/resources/articles/automate-rfqs") } },
      ] } },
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
  const card = (id: "automation" | "orders" | "invoices" | "digitise" | "supplier", href: string) => ({
    id, title: c[id].title, description: c[id].text, bullets: c[id].benefits,
    link: { label: c[id].link, href: destination(lang, href) },
  });
  return {
    path,
    hero: { title: c.hero.title, description: c.hero.lead, illustration: illustration("production", lang), visualGradient: "navy-blue" },
    beforeDemo: [
      { kind: "grid", props: { title: c.overview.title, description: c.overview.text, tone: "light", columns: 3, items: [
        { title: c.production.eyebrow, description: c.production.calloutText, link: { label: c.production.link, href: "#production" } },
        { title: c.competency.eyebrow, description: c.competency.calloutText, link: { label: c.competency.link, href: "#competency" } },
        { title: c.traceability.eyebrow, description: c.traceability.text, link: { label: c.traceability.link, href: "#traceability" } },
      ] } },
    ],
    sections: [
      feature("production", screenshot("ProcessSpark_production_job.jpg", c.production.alt, c.production.capture)),
      feature("competency", screenshot("ProcessSpark_workstation_training_gate.webp", c.competency.alt, c.competency.capture), true),
      feature("traceability", screenshot("traceability-pump.webp", c.traceability.alt, c.traceability.caption)),
      feature("quality", { ...visuals.quality, alt: t("Actual ProcessSpark non-conformance record", "Registro real de no conformidad en ProcessSpark"), caption: t("Actual ProcessSpark demonstration screen", "Pantalla real de demostración de ProcessSpark"), fit: "contain" }, true),
      { kind: "grid", props: { title: t("Automate the work around production.", "Automatiza el trabajo que rodea a la producción."), tone: "light", columns: 3, items: [
        card("automation", "/platform"), card("orders", "/solutions/quotes-rfqs"), card("invoices", "/solutions/invoice-bookkeeping"),
      ] } },
      { kind: "grid", props: { title: t("Keep records and suppliers under control.", "Mantén los registros y proveedores bajo control."), tone: "tint", columns: 2, items: [
        card("digitise", "/solutions/digitise-paperwork"), card("supplier", "/solutions/supplier-portal"),
      ] } },
      { kind: "grid", props: { title: c.connections.title, description: c.connections.text, tone: "light", columns: 3, items: c.connections.cards.map((entry, i) => ({
        title: entry.title, description: entry.text, link: { label: entry.link, href: destination(lang, ["/solutions", "#competency", "/solutions/digitise-paperwork"][i]) },
      })) } },
      { kind: "grid", props: { title: t("Explore manufacturing resources.", "Explora los recursos de fabricación."), tone: "tint", columns: 2, items: [
        { title: t("Manufacturing processes to automate", "Procesos de fabricación que puedes automatizar"), link: { label: t("Read the article", "Leer el artículo"), href: destination(lang, "/resources/articles/manufacturing-processes-to-automate") } },
        { title: t("Digital production traceability", "Trazabilidad digital de producción"), link: { label: t("Read the article", "Leer el artículo"), href: destination(lang, "/resources/articles/digital-production-traceability") } },
      ] } },
    ],
    faq: { title: c.faq.title, description: c.faq.intro, items: c.faq.items },
    cta: { title: c.cta.title, description: c.cta.text },
  };
}
