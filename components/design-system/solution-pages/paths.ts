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
] as const;
export type SolutionPageSlug = (typeof solutionPageSlugs)[number];

export const servicePageSlugs = ["ai-consulting", "implementation", "integration", "custom-software"] as const;
export type ServicePageSlug = (typeof servicePageSlugs)[number];

const groups = [
  { base: "/solutions/", story: "solution-pages", slugs: solutionPageSlugs },
  { base: "/services/", story: "service-pages", slugs: servicePageSlugs },
] as const;

export const reviewPageStory = (path: string, spanish: boolean) => {
  for (const { base, story, slugs } of groups) {
    const slug = slugs.find((id) => path === base + id);
    if (slug) return `page-templates-${story}--${slug}-${spanish ? "spanish" : "english"}`;
  }
  return undefined;
};
