import { toMX } from "@/lib/i18n/mx";
import { isSpanish } from "@/lib/i18n/config";
import { isUS, type Locale } from "@/lib/i18n/config";
import { phrases } from "@/lib/i18n/br-phrases";
import { toUS } from "@/lib/i18n/us";
import { englishArticles } from "./articles-en";
import { spanishArticles } from "./articles-es";
import { usArticles } from "./articles-us";

/** Guides without their own date were published together. */
const firstPublished = "2026-12-26";

/** pt-br guide text comes from the phrase table, keyed by the English sentence. */
const brText = (text: string) => phrases[text] ?? text;
const brCopy = (copy: ArticleCopy): ArticleCopy => ({
  ...copy,
  intro: brText(copy.intro),
  takeaway: brText(copy.takeaway),
  solutionLabel: brText(copy.solutionLabel),
  sections: copy.sections.map((section) => ({
    ...section,
    heading: brText(section.heading),
    paragraphs: section.paragraphs.map(brText),
    points: section.points?.map(brText),
  })),
  checklist: copy.checklist.map(brText),
});

export const articleIds = [
  "automate-rfqs",
  "automate-supplier-invoice-verification",
  "manufacturing-processes-to-automate",
  "digitise-non-conformance-management",
  "digital-production-traceability",
  "digital-maintenance-inspections",
  "ai-business-process-automation-guide",
  "iso-9001-2026-changes",
] as const;
export type ArticleId = (typeof articleIds)[number];
export type ArticleSection = {
  heading: string;
  paragraphs: string[];
  points?: string[];
};
export type ArticleCopy = {
  title: string;
  seoTitle: string;
  description: string;
  category: string;
  intro: string;
  takeaway: string;
  imageAlt: string;
  imageCaption: string;
  sections: ArticleSection[];
  checklist: string[];
  solutionLabel: string;
  demoLabel: string;
  cta: string;
};
export type ArticleCatalogue = Record<ArticleId, ArticleCopy>;
type Source = { label: [en: string, es: string]; url: string; only?: "es" };

const evidence: Record<
  ArticleId,
  {
    image: string;
    solution: string;
    demo: string;
    related: ArticleId[];
    published?: string;
    sources?: Source[];
  }
> = {
  "automate-rfqs": {
    image: "/images/homepage-redesign/ai-classification.jpg",
    solution: "/solutions/quotes-rfqs",
    demo: "/demos#quotes",
    related: [
      "ai-business-process-automation-guide",
      "manufacturing-processes-to-automate",
    ],
  },
  "automate-supplier-invoice-verification": {
    image: "/images/homepage-redesign/invoice-check.jpg",
    solution: "/solutions/invoice-bookkeeping",
    demo: "/demos#invoices",
    related: ["automate-rfqs", "ai-business-process-automation-guide"],
  },
  "manufacturing-processes-to-automate": {
    image: "/images/homepage-redesign/production-job.jpg",
    solution: "/industries/manufacturing",
    demo: "/demos#crm-workstation-traceability",
    related: [
      "digital-production-traceability",
      "digitise-non-conformance-management",
    ],
  },
  "digitise-non-conformance-management": {
    image: "/images/homepage-redesign/non-conformance.jpg",
    solution: "/solutions/quality-management",
    demo: "/demos#non-conformance",
    related: [
      "digital-production-traceability",
      "digital-maintenance-inspections",
    ],
  },
  "digital-production-traceability": {
    image: "/images/manufacturing/ProcessSpark_production_job.jpg",
    solution: "/industries/manufacturing",
    demo: "/demos#crm-workstation-traceability",
    related: [
      "manufacturing-processes-to-automate",
      "digitise-non-conformance-management",
    ],
  },
  "digital-maintenance-inspections": {
    image: "/images/homepage-redesign/digital-forms.jpg",
    solution: "/industries/equipment-maintenance",
    demo: "/demos#inspection-form",
    related: [
      "digitise-non-conformance-management",
      "ai-business-process-automation-guide",
    ],
  },
  "ai-business-process-automation-guide": {
    image: "/images/manufacturing/ProcessSpark_AI_workflow.jpg",
    solution: "/problems",
    demo: "/demos",
    related: ["automate-rfqs", "automate-supplier-invoice-verification"],
  },
  "iso-9001-2026-changes": {
    image: "/images/homepage-redesign/non-conformance.jpg",
    solution: "/solutions/iso-9001",
    demo: "/demos#crm-training-qualified",
    related: ["digitise-non-conformance-management", "digital-production-traceability"],
    published: "2026-12-31",
    sources: [
      { label: ["ISO/TC 176, the committee that writes ISO 9001: publication and transition dates", "ISO/TC 176, el comité que redacta la ISO 9001: publicación y plazos (en inglés)"],
        url: "https://committee.iso.org/sites/tc176/home/news/content-left-area/news-and-updates/news.html" },
      { label: ["Global Accreditation Cooperation: transition requirements and summary of changes (PDF)", "Global Accreditation Cooperation: requisitos de transición y resumen de cambios (PDF, en inglés)"],
        url: "https://sys.global-aci.org/uploads/documents/TECH-3-TR_2029-09-30_(M)_ISO_9001_2026_Transition_v1_12.pdf" },
      { label: ["", "ENAC: plan de transición a UNE-EN ISO 9001:2026 (PDF)"], only: "es",
        url: "https://www.enac.es/documents/7020/b906262a-74d1-4633-a01f-92af398a92ef" },
      { label: ["AFNOR: overview of ISO 9001:2026 and ISO 14001:2026", "AFNOR: resumen de la ISO 9001:2026 y la ISO 14001:2026 (en inglés)"],
        url: "https://www.afnor.org/en/decryptions/environmental-protection/iso-9001-and-iso-14001-an-overview-of-the-latest-version/" },
    ],
  },
};

export const articlePath = (id: ArticleId) => `/resources/articles/${id}`;
export const publicationDate = (id: ArticleId) => evidence[id].published ?? firstPublished;
export const isArticleId = (value: string): value is ArticleId =>
  (articleIds as readonly string[]).includes(value);

export function article(lang: Locale, id: ArticleId) {
  const copy = lang === "pt-br" ? brCopy(englishArticles[id]) : lang === "es-mx" ? toMX(spanishArticles[id]) : isSpanish(lang) ? spanishArticles[id] : isUS(lang) ? (usArticles[id] ?? toUS(englishArticles[id])) : englishArticles[id];
  const words = [
    copy.intro,
    copy.takeaway,
    ...copy.sections.flatMap((s) => [...s.paragraphs, ...(s.points ?? [])]),
    ...copy.checklist,
  ]
    .join(" ")
    .split(/\s+/).length;
  return {
    ...copy,
    ...evidence[id],
    sources: evidence[id].sources?.filter((source) => !source.only || source.only === (lang === "es-mx" ? "es" : lang))
      .map((source) => ({ label: lang === "pt-br" ? brText(source.label[0]) : source.label[isSpanish(lang) ? 1 : 0], url: source.url })),
    id,
    path: articlePath(id),
    minutes: Math.max(3, Math.ceil(words / 190)),
  };
}
export function articles(lang: Locale) {
  return articleIds.map((id) => article(lang, id));
}
