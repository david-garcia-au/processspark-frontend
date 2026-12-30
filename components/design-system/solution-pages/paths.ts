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

export const solutionPageStory = (path: string, spanish: boolean) => {
  const slug = solutionPageSlugs.find((id) => path === "/solutions/" + id);
  return slug && `page-templates-solution-pages--${slug}-${spanish ? "spanish" : "english"}`;
};
