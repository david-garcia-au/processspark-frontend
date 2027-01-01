import { mx } from "@/lib/i18n/mx";
import { isSpanish } from "@/lib/i18n/config";
import { us } from "@/lib/i18n/us";
import { demoEntries } from "@/lib/demo-gallery";
import type { Locale } from "@/lib/i18n";

/** Reuse the existing gallery IDs, not copies of scripts or player content. */
export const demoLabels = {
  manuals: ["AI equipment troubleshooting", "Diagnóstico de equipos con IA"],
  contracts: ["AI contract search", "Consulta de contratos con IA"],
  "maintenance-data": ["Ask your maintenance data", "Consulta tus datos de mantenimiento"],
  quotes: ["RFQ to quotation", "De solicitud a oferta"],
  "service-desk": ["Employee service desk", "Portal del empleado"],
  invoices: ["Supplier invoice verification", "Verificación de facturas"],
  "non-conformance": ["Non-conformance management", "Gestión de no conformidades"],
  "inspection-form": ["Digital inspections", "Inspecciones digitales"],
  "crm-lead-to-project": ["Lead to project", "De oportunidad a proyecto"],
  "crm-leave": ["Leave request and approval", "Solicitud y aprobación de vacaciones"],
  "crm-purchase-to-invoice": ["Purchase to invoice", "De compra a factura"],
  "crm-training-qualified": ["New starter training", "Formación de nuevas incorporaciones"],
  "crm-workstation-traceability": ["Shop-floor traceability", "Trazabilidad en producción"],
  "crm-risk-notice": ["Hazard reporting", "Notificación de riesgos"],
  "crm-social": ["Social media management", "Gestión de redes sociales"],
} as const;

export type DemoId = keyof typeof demoLabels;
const brazilLabels: Record<DemoId, string> = {
  manuals: "Diagnóstico de equipamentos com IA", contracts: "Consulta a contratos com IA",
  "maintenance-data": "Dados de manutenção", quotes: "Da cotação ao orçamento",
  "service-desk": "Central do colaborador", invoices: "Conferência de notas fiscais",
  "non-conformance": "Gestão de não conformidades", "inspection-form": "Inspeções digitais",
  "crm-lead-to-project": "Do primeiro contato ao projeto", "crm-leave": "Pedido e aprovação de férias",
  "crm-purchase-to-invoice": "Da compra à nota fiscal", "crm-training-qualified": "Treinamento de admissão",
  "crm-workstation-traceability": "Rastreabilidade na produção", "crm-risk-notice": "Aviso de risco",
  "crm-social": "Gestão de redes sociais",
};
export const demoLabel = (lang: Locale, id: DemoId) => lang === "pt-br" ? brazilLabels[id] : lang === "es-mx" ? mx(demoLabels[id][1]) : lang === "en-us" ? us(demoLabels[id][0]) : demoLabels[id][isSpanish(lang) ? 1 : 0];

export const demoPlacements = {
  homepage: ["quotes", "invoices", "crm-workstation-traceability"],
  platform: ["crm-purchase-to-invoice", "crm-lead-to-project", "crm-workstation-traceability", "crm-training-qualified"],
  "module:ai": ["quotes", "invoices", "manuals"],
  "module:crm": ["crm-lead-to-project", "crm-social"],
  "module:safety": ["crm-risk-notice"],
  "module:sales": ["quotes", "crm-lead-to-project", "crm-social"],
  "module:procurement": ["crm-purchase-to-invoice", "invoices"],
  "module:manufacturing": ["crm-workstation-traceability", "crm-training-qualified"],
  "module:quality": ["non-conformance", "crm-workstation-traceability"],
  "module:maintenance": ["inspection-form", "manuals", "maintenance-data"],
  "module:workforce": ["service-desk", "crm-leave"],
  "module:training": ["crm-training-qualified"],
  // Leave approval is demonstrated; clocking and attendance tracking are not.
  "module:time-attendance": ["crm-leave"],
  "module:projects": ["crm-lead-to-project", "contracts", "crm-purchase-to-invoice"],
  "module:knowledge": ["manuals", "contracts", "maintenance-data"],
  "module:forms": ["inspection-form", "non-conformance", "crm-risk-notice"],
  "/solutions/quotes-rfqs": ["quotes"],
  "/solutions/invoice-bookkeeping": ["invoices", "crm-purchase-to-invoice"],
  "/solutions/talk-to-your-documents": ["manuals", "contracts"],
  "/solutions/talk-to-your-data": ["maintenance-data"],
  "/solutions/quality-management": ["non-conformance", "crm-workstation-traceability"],
  "/solutions/iso-9001": ["crm-training-qualified", "non-conformance", "crm-workstation-traceability"],
  "/solutions/digitise-paperwork": ["non-conformance", "inspection-form", "crm-risk-notice"],
  "/solutions/employee-service-desk": ["service-desk", "crm-leave"],
  "/solutions/production-tracking": ["crm-workstation-traceability"],
  "/solutions/training-skills": ["crm-training-qualified"],
  "/solutions/crm-manufacturers": ["crm-lead-to-project"],
  "/solutions/purchasing": ["crm-purchase-to-invoice"],
  "/solutions/health-safety": ["crm-risk-notice"],
  // Leave only: clocking in has no demo yet, and the page says so in its heading.
  "/solutions/time-attendance": ["crm-leave"],
  "/solutions/email-automation": ["quotes"],
  "/solutions/job-management": ["crm-lead-to-project"],
  "/services/ai-consulting": ["quotes", "invoices"],
  "/industries/manufacturing": ["crm-workstation-traceability", "non-conformance", "crm-training-qualified", "crm-purchase-to-invoice"],
  "/industries/equipment-maintenance": ["inspection-form", "manuals", "maintenance-data"],
  "/industries/accounting-firms": ["invoices", "crm-purchase-to-invoice", "contracts"],
  "/resources/articles/automate-rfqs": ["quotes"],
  "/resources/articles/automate-supplier-invoice-verification": ["invoices"],
  "/resources/articles/manufacturing-processes-to-automate": ["crm-workstation-traceability", "crm-training-qualified"],
  "/resources/articles/digitise-non-conformance-management": ["non-conformance"],
  "/resources/articles/digital-production-traceability": ["crm-workstation-traceability"],
  "/resources/articles/digital-maintenance-inspections": ["inspection-form"],
  "/resources/articles/ai-business-process-automation-guide": ["quotes", "invoices"],
  "/resources/articles/iso-9001-2026-changes": ["crm-training-qualified"],
  "/solutions/social-media": ["crm-social"],
} as const satisfies Record<string, readonly DemoId[]>;

export const allDemoIds = demoEntries.map((entry) => entry.id).filter((id): id is DemoId => id in demoLabels);
export function demosFor(placement: string): readonly DemoId[] {
  return (demoPlacements as Record<string, readonly DemoId[]>)[placement] ?? [];
}
