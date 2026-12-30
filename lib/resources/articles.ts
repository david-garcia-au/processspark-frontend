import { isUS, type Locale } from "@/lib/i18n/config";
import { toUS } from "@/lib/i18n/us";
import { englishArticles } from "./articles-en";
import { spanishArticles } from "./articles-es";
import { usArticles } from "./articles-us";

export const publicationDate = "2026-12-26";

export const articleIds = [
  "automate-rfqs",
  "automate-supplier-invoice-verification",
  "manufacturing-processes-to-automate",
  "digitise-non-conformance-management",
  "digital-production-traceability",
  "digital-maintenance-inspections",
  "ai-business-process-automation-guide",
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

const evidence: Record<
  ArticleId,
  {
    image: string;
    solution: string;
    demo: string;
    related: ArticleId[];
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
};

export const articlePath = (id: ArticleId) => `/resources/articles/${id}`;
export const isArticleId = (value: string): value is ArticleId =>
  (articleIds as readonly string[]).includes(value);

export function article(lang: Locale, id: ArticleId) {
  const copy = lang === "es" ? spanishArticles[id] : isUS(lang) ? (usArticles[id] ?? toUS(englishArticles[id])) : englishArticles[id];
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
    id,
    path: articlePath(id),
    minutes: Math.max(3, Math.ceil(words / 190)),
  };
}
export function articles(lang: Locale) {
  return articleIds.map((id) => article(lang, id));
}
