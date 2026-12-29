import type { IllustrationScene, IllustrationPalette, IllustrationRowTone } from "./product-illustration";
import type { Lang } from "./examples";
import { visuals } from "./examples";

export type SceneKey =
  "quotation" | "invoice" | "production" | "quality" | "paperwork";
type SceneData = Omit<IllustrationScene, "reference">;
const english: Record<SceneKey, SceneData> = {
  quotation: {
    title: "Quotation automation",
    source: {
      label: "Incoming email",
      value: "Request for quotation",
      icon: "mail",
    },
    panel: {
      title: "Quotation draft",
      rows: [
        { label: "Product", value: "Butterfly valve" },
        { label: "Quantity", value: "12 units" },
        { label: "Pricing", value: "Catalogue" },
      ],
    },
    outcome: {
      title: "Ready for your team to review",
      description: "Check the draft before sending.",
      status: "neutral",
    },
  },
  invoice: {
    title: "Invoice verification",
    source: {
      label: "Supplier invoice",
      value: "Invoice totals",
      icon: "document",
    },
    panel: {
      title: "Validation check",
      rows: [
        { label: "Invoice total", value: "€46.43" },
        { label: "Calculated line totals", value: "€48.38" },
        { label: "Difference", value: "€1.95" },
      ],
    },
    outcome: {
      title: "Discrepancy flagged",
      description: "Review the line amounts before approval.",
      status: "attention",
    },
  },
  production: {
    title: "Production tracking",
    source: {
      label: "Released job",
      value: "Sub-assembly · J-00002",
      icon: "layers",
    },
    panel: {
      title: "Work order status",
      rows: [
        { label: "Completed", value: "0 of 5 units" },
        { label: "Waiting", value: "5 units" },
        { label: "Standard job cost", value: "$80.00" },
      ],
    },
    outcome: {
      title: "See what is still waiting",
      description: "Track units and job costs in one place.",
      status: "neutral",
    },
  },
  quality: {
    title: "Non-conformance management",
    source: {
      label: "Quality record",
      value: "Non-conformance · NCR-002",
      icon: "document",
    },
    panel: {
      title: "Corrective action workflow",
      rows: [
        { label: "Record", value: "Open" },
        { label: "Next stage", value: "Investigation" },
        { label: "Follow-up", value: "Corrective action" },
      ],
    },
    outcome: {
      title: "Keep the issue visible",
      description: "Follow investigation, action and verification.",
      status: "attention",
    },
  },
  paperwork: {
    title: "Digital paperwork",
    source: {
      label: "Paper inspection form",
      value: "PDF or photo",
      icon: "document",
    },
    panel: {
      title: "Digitise",
      rows: [
        { label: "Blank form", value: "Convert to web form" },
        { label: "Completed forms", value: "Read into records" },
        { label: "Verified records", value: "Searchable" },
      ],
    },
    outcome: {
      title: "Ready for your team to check",
      description: "Review converted records against the scan.",
      status: "neutral",
    },
  },
};
const spanish: Record<SceneKey, SceneData> = {
  quotation: {
    title: "Automatización de ofertas",
    source: {
      label: "Correo recibido",
      value: "Solicitud de oferta",
      icon: "mail",
    },
    panel: {
      title: "Borrador de oferta",
      rows: [
        { label: "Producto", value: "Válvula de mariposa" },
        { label: "Cantidad", value: "12 unidades" },
        { label: "Precios", value: "Catálogo" },
      ],
    },
    outcome: {
      title: "Listo para revisar",
      description: "Revisa el borrador antes de enviarlo.",
      status: "neutral",
    },
  },
  invoice: {
    title: "Verificación de facturas",
    source: {
      label: "Factura de proveedor",
      value: "Totales de factura",
      icon: "document",
    },
    panel: {
      title: "Validación",
      rows: [
        { label: "Total de factura", value: "46,43 €" },
        { label: "Suma de líneas", value: "48,38 €" },
        { label: "Diferencia", value: "1,95 €" },
      ],
    },
    outcome: {
      title: "Discrepancia detectada",
      description: "Revisa los importes antes de aprobar.",
      status: "attention",
    },
  },
  production: {
    title: "Seguimiento de producción",
    source: {
      label: "Orden liberada",
      value: "Subconjunto · J-00002",
      icon: "layers",
    },
    panel: {
      title: "Estado de la orden",
      rows: [
        { label: "Completadas", value: "0 de 5 unidades" },
        { label: "En espera", value: "5 unidades" },
        { label: "Coste estándar", value: "$80,00" },
      ],
    },
    outcome: {
      title: "Identifica lo que sigue pendiente",
      description: "Consulta las unidades y costes en un solo lugar.",
      status: "neutral",
    },
  },
  quality: {
    title: "Gestión de no conformidades",
    source: {
      label: "Registro de calidad",
      value: "No conformidad · NCR-002",
      icon: "document",
    },
    panel: {
      title: "Flujo de acciones correctivas",
      rows: [
        { label: "Registro", value: "Abierto" },
        { label: "Siguiente etapa", value: "Investigación" },
        { label: "Seguimiento", value: "Acción correctiva" },
      ],
    },
    outcome: {
      title: "No pierdas de vista la incidencia",
      description: "Sigue la investigación, acción y verificación.",
      status: "attention",
    },
  },
  paperwork: {
    title: "Digitalización de documentos",
    source: {
      label: "Formulario de inspección",
      value: "PDF o foto",
      icon: "document",
    },
    panel: {
      title: "Digitalización",
      rows: [
        { label: "Formulario vacío", value: "Convertir en formulario web" },
        { label: "Formularios cumplimentados", value: "Leer como registros" },
        { label: "Registros verificados", value: "Consultables" },
      ],
    },
    outcome: {
      title: "Listo para revisar",
      description: "Comprueba los registros frente al original.",
      status: "neutral",
    },
  },
};
export function illustration(key: SceneKey, lang: Lang): IllustrationScene {
  const references = {
    quotation: visuals.quote,
    invoice: visuals.invoice,
    production: visuals.production,
    quality: visuals.quality,
    paperwork: visuals.forms,
  };
  const palettes: Record<SceneKey, IllustrationPalette> = {
    quotation: "blue", invoice: "peach", production: "aqua", quality: "violet", paperwork: "mint",
  };
  const rowTones: Record<SceneKey, (IllustrationRowTone | undefined)[]> = {
    quotation: [undefined, "info", "info"],
    invoice: [undefined, undefined, "attention"],
    production: [undefined, "info", undefined],
    quality: ["attention", "info", undefined],
    paperwork: [undefined, undefined, "success"],
  };
  const scene = (lang === "es" ? spanish : english)[key];
  // Existing contextual demo photography, not customer or employee identities.
  const portrait = key === "quotation" ? {
    src: "/images/demo-matt.webp", alt: "", position: "center", crop: "inset(5% 19% 50% 52%)",
  } : key === "quality" ? {
    src: "/images/demo-maria.webp", alt: "", position: "44% 25%",
  } : undefined;
  return {
    ...scene,
    palette: palettes[key],
    panel: { ...scene.panel, tone: palettes[key], rows: scene.panel.rows.map((row, i) => ({ ...row, tone: rowTones[key][i] })) },
    outcome: { ...scene.outcome, portrait },
    reference: references[key],
  };
}
