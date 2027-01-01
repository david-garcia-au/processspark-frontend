import { toMX } from "@/lib/i18n/mx";
import { isSpanish } from "@/lib/i18n/config";
import type { IllustrationScene, IllustrationPalette, IllustrationRowTone, IndustryIllustrationData } from "./product-illustration";
import { isUS } from "@/lib/i18n/config";
import { toUS } from "@/lib/i18n/us";
import type { Lang } from "./examples";
import { visuals } from "./examples";

export type SceneKey =
  "quotation" | "invoice" | "production" | "quality" | "paperwork" | "email" | "training";
type SceneData = Omit<IllustrationScene, "reference">;
const english: Record<SceneKey, SceneData> = {
  training: {
    title: "Training and competency",
    source: { label: "Workstation operation", value: "Assemble", icon: "layers" },
    panel: { title: "Required competencies", rows: [
      { label: "Site induction", value: "Level 1 required" },
      { label: "Torque tightening", value: "Level 4 required" },
    ] },
    outcome: { title: "Operation blocked", description: "Required competency is missing.", status: "attention" },
  },
  email: {
    title: "AI email automation",
    source: { label: "Incoming email", value: "When will my order arrive?", icon: "mail" },
    panel: { title: "AI classification & routing", rows: [
      { label: "Intent", value: "Order enquiry" },
      { label: "Assigned to", value: "Customer service" },
    ] },
    outcome: { title: "Draft reply ready for review", description: "Based on internal knowledge.", status: "neutral" },
    metrics: { title: "Request dashboard", items: [
      { label: "Answered", value: "42", tone: "success" },
      { label: "Pending", value: "8", tone: "info" },
      { label: "Overdue", value: "3", tone: "attention" },
    ] },
  },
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
  training: {
    title: "Formación y competencias",
    source: { label: "Operación del puesto", value: "Montaje", icon: "layers" },
    panel: { title: "Competencias requeridas", rows: [
      { label: "Inducción en planta", value: "Nivel 1 requerido" },
      { label: "Apriete con par", value: "Nivel 4 requerido" },
    ] },
    outcome: { title: "Operación bloqueada", description: "Falta la competencia requerida.", status: "attention" },
  },
  email: {
    title: "Automatización del correo con IA",
    source: { label: "Correo recibido", value: "¿Cuándo llegará mi pedido?", icon: "mail" },
    panel: { title: "Clasificación y asignación con IA", rows: [
      { label: "Motivo", value: "Consulta de pedido" },
      { label: "Asignado a", value: "Atención al cliente" },
    ] },
    outcome: { title: "Borrador listo para revisar", description: "Basado en el conocimiento interno.", status: "neutral" },
    metrics: { title: "Panel de solicitudes", items: [
      { label: "Respondidas", value: "42", tone: "success" },
      { label: "Pendientes", value: "8", tone: "info" },
      { label: "Vencidas", value: "3", tone: "attention" },
    ] },
  },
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
    quotation: visuals.quote, email: visuals.quote,
    training: { src: "/images/manufacturing/ProcessSpark_workstation_training_gate.webp", alt: "ProcessSpark workstation training requirement check" },
    invoice: visuals.invoice,
    production: visuals.production,
    quality: visuals.quality,
    paperwork: visuals.forms,
  };
  const palettes: Record<SceneKey, IllustrationPalette> = {
    quotation: "blue", invoice: "peach", production: "aqua", quality: "violet", paperwork: "mint", email: "violet", training: "blue",
  };
  const rowTones: Record<SceneKey, (IllustrationRowTone | undefined)[]> = {
    quotation: ["violet", "teal", "info"],
    email: ["violet", "teal"],
    training: ["info", "attention"],
    invoice: ["info", "teal", "attention"],
    production: ["success", "attention", "info"],
    quality: ["attention", "violet", "teal"],
    paperwork: ["violet", "info", "success"],
  };
  const panelTones: Record<SceneKey, IllustrationPalette> = {
    quotation: "aqua", invoice: "blue", production: "violet", quality: "aqua", paperwork: "blue", email: "aqua", training: "blue",
  };
  const sourceTones: Record<SceneKey, IllustrationPalette> = {
    quotation: "blue", invoice: "violet", production: "blue", quality: "violet", paperwork: "mint", email: "violet", training: "blue",
  };
  const scene = lang === "es-mx" ? toMX(spanish[key]) : isSpanish(lang) ? spanish[key] : isUS(lang) ? toUS(english[key]) : english[key];
  // Existing contextual demo photography, not customer or employee identities.
  const portrait = key === "quotation" ? {
    src: "/images/demo-matt.webp", alt: "", position: "center", crop: "inset(5% 19% 50% 52%)",
  } : key === "email" ? {
    src: "/images/demo-anna.webp", alt: "", position: "center", crop: "inset(1% 49% 50% 12%)",
  } : key === "quality" ? {
    src: "/images/demo-maria.webp", alt: "", position: "44% 25%",
  } : undefined;
  return {
    ...scene,
    palette: palettes[key],
    source: { ...scene.source, tone: sourceTones[key] },
    panel: { ...scene.panel, tone: panelTones[key], rows: scene.panel.rows.map((row, i) => ({ ...row, tone: rowTones[key][i] })) },
    outcome: { ...scene.outcome, portrait },
    reference: references[key],
  };
}

/** Industry vignettes use sample workflow fields, not customer performance claims. */
export function industryIllustration(key: "manufacturing" | "maintenance" | "accounting", lang: Lang): IndustryIllustrationData {
  const es = isSpanish(lang);
  if (key === "manufacturing") return {
    palette: "blue", role: es ? "Producción" : "Production",
    portrait: { src: "/images/demo-john.webp", alt: "", crop: "inset(0% 51% 48% 14%)" },
    panel: { title: es ? "Orden de fabricación" : "Production job", tone: "aqua", rows: [
      { label: es ? "Avance" : "Progress", value: es ? "1 de 4" : "1 of 4", tone: "teal" },
      { label: es ? "Estado" : "Status", value: es ? "En curso" : "In progress", tone: "violet" },
    ] },
    outcome: { title: es ? "Seguimiento de producción" : "Work in progress", description: es ? "Consulta el avance de las órdenes." : "Track jobs on the shop floor.", status: "neutral" },
  };
  if (key === "maintenance") return {
    palette: "aqua", role: es ? "Técnico" : "Technician",
    portrait: { src: "/images/boiler-room.webp", alt: "", crop: "inset(0% 15% 50% 49%)" },
    panel: { title: es ? "Inspección de equipos" : "Equipment inspection", tone: "blue", rows: [
      { label: es ? "Equipo" : "Asset", value: es ? "Bomba 03" : "Pump 03", tone: "info" },
      { label: es ? "Revisión" : "Check", value: es ? "Incidencia" : "Defect found", tone: "attention" },
    ] },
    outcome: { title: es ? "Incidencia registrada" : "Defect recorded", description: es ? "Asigna el seguimiento." : "Assign maintenance follow-up.", status: "attention" },
  };
  return {
    palette: "peach", role: es ? "Contabilidad" : "Accounts",
    portrait: { src: "/images/demo-marta-done.webp", alt: "", crop: "inset(0% 17% 46% 47%)" },
    panel: { title: es ? "Factura de proveedor" : "Supplier invoice", tone: "violet", rows: [
      { label: es ? "Total" : "Invoice total", value: es ? "46,43 €" : "€46.43", tone: "teal" },
      { label: es ? "Diferencia" : "Difference", value: es ? "1,95 €" : "€1.95", tone: "attention" },
    ] },
    outcome: { title: es ? "Revisión antes de pagar" : "Review before payment", description: es ? "Detecta diferencias de importe." : "Flag invoice discrepancies.", status: "attention" },
  };
}
