import { en, type Dictionary } from "./en";
import { toUS } from "./us";

// Only spelling changes in the privacy notice. Keep laws and dates intact.
function privacySpelling<T>(value: T): T {
  if (typeof value === "string") return value.replace(/\benquiries\b/g, "inquiries").replace(/\benquiry\b/g, "inquiry").replace(/\brecognise\b/g, "recognize") as T;
  if (Array.isArray(value)) return value.map(privacySpelling) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, privacySpelling(item)])) as T;
  return value;
}

let cached: Dictionary | undefined;

/** Shared text of the US version: English wording, converted, plus what differs. */
export function usDictionary(): Dictionary {
  if (cached) return cached;
  const base = toUS(en);
  const title = "AI Automation Company for Industrial SMBs | ProcessSpark";
  const description = "ProcessSpark is an AI automation company for manufacturers, service contractors and accounting firms. We take care of quotes, invoices and work orders.";
  cached = {
    ...base,
    seo: { ...base.seo, title, description, socialTitle: "Less paperwork for manufacturers and service teams", socialDescription: description },
    // Legal text is not reworded.
    privacyPage: privacySpelling(en.privacyPage),
    consent: en.consent,
  };
  return cached;
}
