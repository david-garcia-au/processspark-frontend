/** Review pages that have their own Storybook story. Kept free of page imports
 * so the navigation can read it without loading every page. */
export const solutionPageSlugs = [
  "production-tracking",
  "training-skills",
  "crm-manufacturers",
  "purchasing",
  "health-safety",
  "time-attendance",
  "email-automation",
  "job-management",
  "invoice-bookkeeping",
  "estimating-bids",
  "customer-portal",
  "supplier-portal",
  "contractor-portal",
  "digitise-paperwork",
  "quality-management",
  "iso-9001",
  "sensors-iot",
  "employee-service-desk",
  "talk-to-your-documents",
  "talk-to-your-data",
  "social-media",
] as const;
export type SolutionPageSlug = (typeof solutionPageSlugs)[number];

export const servicePageSlugs = ["ai-consulting", "implementation", "integration", "custom-software"] as const;
export type ServicePageSlug = (typeof servicePageSlugs)[number];

export const industryPageSlugs = ["manufacturing", "equipment-maintenance", "accounting-firms"] as const;
export type IndustryPageSlug = (typeof industryPageSlugs)[number];

const within = <T extends string>(slugs: readonly T[]) => (value: string): value is T => (slugs as readonly string[]).includes(value);
export const isSolutionSlug = within(solutionPageSlugs);
export const isServiceSlug = within(servicePageSlugs);
export const isIndustrySlug = within(industryPageSlugs);

// Named here rather than imported, so the menu does not load the catalogue.
const problemSlugs = ["retyping-paper", "spreadsheet-few-people", "know-how-in-heads", "forms-not-filled", "invoice-mismatch", "chasing-suppliers", "slow-quotes", "machine-stops"] as const;
const guideSlugs = ["automate-rfqs", "automate-supplier-invoice-verification", "manufacturing-processes-to-automate", "digitise-non-conformance-management", "digital-production-traceability", "digital-maintenance-inspections", "ai-business-process-automation-guide", "iso-9001-2026-changes"] as const;

const groups = [
  { base: "/problems/", story: "problem-pages", slugs: problemSlugs },
  { base: "/resources/articles/", story: "guide-pages", slugs: guideSlugs },
  { base: "/industries/", story: "industry-pages", slugs: industryPageSlugs },
  { base: "/solutions/", story: "solution-pages", slugs: solutionPageSlugs },
  { base: "/services/", story: "service-pages", slugs: servicePageSlugs },
] as const;

/** Pages with a story of their own outside the three groups. */
const single: Record<string, string> = {
  "/": "homepage",
  "/platform": "site-pages--platform",
  "/solutions/quotes-rfqs": "solution",
  "/resources/cybersecurity": "site-pages--security",
  "/solutions": "site-pages--solutions",
  "/services": "site-pages--services",
  "/industries": "site-pages--industries",
  "/problems": "site-pages--problems",
  "/resources": "site-pages--resources",
  "/resources/articles": "site-pages--articles",
  "/resources/downloads": "site-pages--downloads",
  "/demos": "site-pages--demos",
  "/about": "site-pages--about",
  "/partners": "site-pages--partners",
  "/privacy": "site-pages--privacy",
};

export const reviewPageStory = (path: string, spanish: boolean) => {
  const language = spanish ? "spanish" : "english";
  const own = single[path];
  if (own) return `page-templates-${own}${own.includes("--") ? "-" : "--"}${language}`;
  for (const { base, story, slugs } of groups) {
    const slug = slugs.find((id) => path === base + id);
    if (slug) return `page-templates-${story}--${slug}-${language}`;
  }
  return undefined;
};
