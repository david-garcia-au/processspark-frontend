/**
 * The demo page: every scripted demo in one place, filterable by product and
 * by team. Each demo lists the products it shows and the teams it is for; a
 * demo can sit under more than one of each. The demos themselves (scripts,
 * EN/ES) live in lib/crm-demo.ts and lib/quotes-demo.ts and can also appear on
 * their solution page.
 */
import type { ProductId } from "@/lib/catalogue";
import type { Locale } from "@/lib/i18n/config";
import { withUS } from "@/lib/i18n/us";

export const demoTeamIds = ["service", "quality", "contracts", "projects", "finance", "people", "sales", "training", "manufacturing", "safety", "procurement", "marketing"] as const;
export type DemoTeamId = (typeof demoTeamIds)[number];

/** Which player renders the demo, and with which script. */
export type DemoKind = "docs-manuals" | "docs-contracts" | "quotes" | "desk" | "invoices" | "forms" | "ncr" | "data" | "flow";

export type DemoEntry = {
  id: string;
  /** For kind "flow": the script id in lib/flow-demo.ts. */
  flow?: string;
  kind: DemoKind;
  products: readonly ProductId[];
  teams: readonly DemoTeamId[];
};

/** Display order on the page. */
export const demoEntries: readonly DemoEntry[] = [
  {
    id: "manuals",
    kind: "docs-manuals",
    products: ["talk-to-your-documents"],
    teams: ["service"],
  },
  {
    id: "contracts",
    kind: "docs-contracts",
    products: ["talk-to-your-documents"],
    teams: ["contracts", "projects", "finance"],
  },
  {
    id: "maintenance-data",
    kind: "data",
    products: ["talk-to-your-data"],
    teams: ["service"],
  },
  {
    id: "quotes",
    kind: "quotes",
    products: ["quotes-rfqs"],
    teams: ["sales"],
  },
  {
    id: "service-desk",
    kind: "desk",
    products: ["employee-service-desk"],
    teams: ["people"],
  },
  {
    id: "invoices",
    kind: "invoices",
    products: ["invoice-bookkeeping"],
    teams: ["finance", "projects"],
  },
  {
    id: "non-conformance",
    kind: "ncr",
    products: ["digitise-paperwork"],
    teams: ["quality"],
  },
  {
    id: "inspection-form",
    kind: "forms",
    products: ["digitise-paperwork"],
    teams: ["service"],
  },
  {
    id: "crm-lead-to-project",
    kind: "flow",
    flow: "lead-to-project",
    products: [],
    teams: ["sales", "projects"],
  },
  {
    id: "crm-leave",
    kind: "flow",
    flow: "leave",
    products: [],
    teams: ["people"],
  },
  {
    id: "crm-purchase-to-invoice",
    kind: "flow",
    flow: "purchase-to-invoice",
    products: [],
    teams: ["procurement", "finance"],
  },
  {
    id: "crm-training-qualified",
    kind: "flow",
    flow: "training-qualified",
    products: [],
    teams: ["training", "people"],
  },
  {
    id: "crm-workstation-traceability",
    kind: "flow",
    flow: "workstation-traceability",
    products: [],
    teams: ["manufacturing", "quality"],
  },
  {
    id: "crm-risk-notice",
    kind: "flow",
    flow: "risk-notice",
    products: [],
    teams: ["safety"],
  },
  {
    id: "crm-social",
    kind: "flow",
    flow: "social",
    products: [],
    teams: ["marketing", "sales"],
  },
];

export type DemoGalleryCopy = {
  title: string;
  description: string;
  heading: { line1: string; line2: string };
  lead: string;
  filters: {
    label: string;
    byProduct: string;
    byTeam: string;
    all: string;
  };
  teams: Record<DemoTeamId, string>;
};

export const demoGalleryCopy: Record<Locale, DemoGalleryCopy> = withUS({
  en: {
    title: "See it in action: interactive demos",
    description:
      "Short interactive demos of ProcessSpark solutions: talk to your manuals and contracts, answer requests for quote with a priced draft, and answer staff questions and requests.",
    heading: { line1: "See it", line2: "in action" },
    lead: "Short scripted demos of real tasks. Pick a product or a team, then press Run the demo.",
    filters: {
      label: "Filter the demos",
      byProduct: "By product",
      byTeam: "By team",
      all: "All",
    },
    teams: {
      service: "Service & maintenance",
      quality: "Quality",
      training: "Training",
      manufacturing: "Manufacturing",
      safety: "Health & safety",
      procurement: "Procurement",
      marketing: "Social media",
      contracts: "Contracts",
      projects: "Project management",
      finance: "Finance",
      people: "People & HR",
      sales: "Sales",
    },
  },
  es: {
    title: "Míralo en acción: demos interactivas",
    description:
      "Demos interactivas y breves de las soluciones de ProcessSpark: habla con tus manuales y contratos, responde solicitudes de oferta con un borrador con precios y atiende las preguntas y solicitudes de la plantilla.",
    heading: { line1: "Míralo", line2: "en acción" },
    lead: "Demos breves de tareas reales. Elige un producto o un equipo y pulsa Ver la demo.",
    filters: {
      label: "Filtrar las demos",
      byProduct: "Por producto",
      byTeam: "Por equipo",
      all: "Todas",
    },
    teams: {
      service: "Servicio y mantenimiento",
      quality: "Calidad",
      training: "Formación",
      manufacturing: "Fabricación",
      safety: "Seguridad y salud",
      procurement: "Compras",
      marketing: "Redes sociales",
      contracts: "Contratos",
      projects: "Gestión de proyectos",
      finance: "Finanzas",
      people: "Personas y RR. HH.",
      sales: "Ventas",
    },
  },
});
