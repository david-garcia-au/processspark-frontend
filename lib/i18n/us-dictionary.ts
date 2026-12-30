import { en, type Dictionary } from "./en";
import { toUS } from "./us";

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
    privacyPage: en.privacyPage,
    consent: en.consent,
  };
  return cached;
}
