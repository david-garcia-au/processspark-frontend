import type { Locale } from "@/lib/i18n";
import { buildPage, type SolutionPageSpec } from "./kit";
import type { IndustryPageSlug, ServicePageSlug, SolutionPageSlug } from "./paths";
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
import { invoiceBookkeeping } from "./invoice-bookkeeping";
import { estimatingBids } from "./estimating-bids";
import { customerPortal } from "./customer-portal";
import { supplierPortal } from "./supplier-portal";
import { contractorPortal } from "./contractor-portal";
import { digitisePaperwork } from "./digitise-paperwork";
import { iso9001 } from "./iso-9001";
import { qualityManagement } from "./quality-management";
import { sensorsIot } from "./sensors-iot";
import { employeeServiceDesk } from "./employee-service-desk";
import { talkToYourDocuments } from "./talk-to-your-documents";
import { talkToYourData } from "./talk-to-your-data";
import { socialMedia } from "./social-media";
import { manufacturing } from "./manufacturing";
import { equipmentMaintenance } from "./equipment-maintenance";
import { accountingFirms } from "./accounting-firms";

export const solutionPageSpecs: Record<SolutionPageSlug, (lang: Locale) => SolutionPageSpec> = {
  "production-tracking": productionTracking,
  "training-skills": trainingSkills,
  "crm-manufacturers": crmManufacturers,
  purchasing,
  "health-safety": healthSafety,
  "time-attendance": timeAttendance,
  "email-automation": emailAutomation,
  "job-management": jobManagement,
  "invoice-bookkeeping": invoiceBookkeeping,
  "estimating-bids": estimatingBids,
  "customer-portal": customerPortal,
  "supplier-portal": supplierPortal,
  "contractor-portal": contractorPortal,
  "digitise-paperwork": digitisePaperwork,
  "quality-management": qualityManagement,
  "iso-9001": iso9001,
  "sensors-iot": sensorsIot,
  "employee-service-desk": employeeServiceDesk,
  "talk-to-your-documents": talkToYourDocuments,
  "talk-to-your-data": talkToYourData,
  "social-media": socialMedia,
};

export const solutionPage = (slug: SolutionPageSlug, lang: Locale) => buildPage(lang, solutionPageSpecs[slug](lang));

export const servicePageSpecs: Record<ServicePageSlug, (lang: Locale) => SolutionPageSpec> = {
  "ai-consulting": aiConsulting,
  implementation,
  integration,
  "custom-software": customSoftware,
};

export const servicePage = (slug: ServicePageSlug, lang: Locale) => buildPage(lang, servicePageSpecs[slug](lang));

export const industryPageSpecs: Record<IndustryPageSlug, (lang: Locale) => SolutionPageSpec> = {
  manufacturing,
  "equipment-maintenance": equipmentMaintenance,
  "accounting-firms": accountingFirms,
};

export const industryPage = (slug: IndustryPageSlug, lang: Locale) => buildPage(lang, industryPageSpecs[slug](lang));
