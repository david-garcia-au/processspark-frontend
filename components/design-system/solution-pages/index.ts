import type { Locale } from "@/lib/i18n";
import { buildPage, type SolutionPageSpec } from "./kit";
import type { ServicePageSlug, SolutionPageSlug } from "./paths";
import { aiConsulting } from "./ai-consulting";
import { crmManufacturers } from "./crm-manufacturers";
import { customSoftware } from "./custom-software";
import { emailAutomation } from "./email-automation";
import { healthSafety } from "./health-safety";
import { implementation } from "./implementation";
import { integration } from "./integration";
import { jobManagement } from "./job-management";
import { productionTracking } from "./production-tracking";
import { purchasing } from "./purchasing";
import { timeAttendance } from "./time-attendance";
import { trainingSkills } from "./training-skills";

export const solutionPageSpecs: Record<SolutionPageSlug, (lang: Locale) => SolutionPageSpec> = {
  "production-tracking": productionTracking,
  "training-skills": trainingSkills,
  "crm-manufacturers": crmManufacturers,
  purchasing,
  "health-safety": healthSafety,
  "time-attendance": timeAttendance,
  "email-automation": emailAutomation,
  "job-management": jobManagement,
};

export const solutionPage = (slug: SolutionPageSlug, lang: Locale) => buildPage(lang, solutionPageSpecs[slug](lang));

export const servicePageSpecs: Record<ServicePageSlug, (lang: Locale) => SolutionPageSpec> = {
  "ai-consulting": aiConsulting,
  implementation,
  integration,
  "custom-software": customSoftware,
};

export const servicePage = (slug: ServicePageSlug, lang: Locale) => buildPage(lang, servicePageSpecs[slug](lang));
