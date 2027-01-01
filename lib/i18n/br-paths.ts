// Only routes with original Brazilian copy are eligible for links and indexing.
export const brPaths = [
  "/", "/platform", "/solutions", "/industries", "/about",
  "/industries/manufacturing", "/industries/equipment-maintenance",
  "/solutions/quotes-rfqs", "/solutions/quality-management", "/solutions/training-skills",
  "/solutions/supplier-portal", "/solutions/production-tracking", "/solutions/purchasing",
  "/solutions/invoice-bookkeeping", "/solutions/time-attendance", "/solutions/email-automation",
  "/solutions/digitise-paperwork", "/solutions/iso-9001",
] as const;
export type BrPath = typeof brPaths[number];
export const isBrPage = (path: string): path is BrPath =>
  brPaths.some(p => p === path);
