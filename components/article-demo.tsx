import { FlowDemo } from "@/components/flow-demo";
import { FormsDemo } from "@/components/forms-demo";
import { InvoiceDemo } from "@/components/invoice-demo";
import { NcrDemo } from "@/components/ncr-demo";
import { QuotesDemo } from "@/components/quotes-demo";
import { crmDemoUi } from "@/lib/crm-demo";
import { flowDemos } from "@/lib/flow-demo";
import { formsDemo } from "@/lib/forms-demo";
import { invoiceDemo } from "@/lib/invoice-demo";
import { ncrDemo } from "@/lib/ncr-demo";
import { quotesDemo } from "@/lib/quotes-demo";
import type { Locale } from "@/lib/i18n/config";
import type { ArticleId } from "@/lib/resources/articles";

/** Reuse the actual existing interactive scripted demonstrations. No third-party
 * trackers, new video hosting, or private SaaS data are required. */
export function ArticleDemo({ lang, id }: { lang: Locale; id: ArticleId }) {
  const ui = crmDemoUi[lang];
  switch (id) {
    case "automate-rfqs":
      return <QuotesDemo demo={quotesDemo[lang]} ui={ui} />;
    case "automate-supplier-invoice-verification":
      return <InvoiceDemo demo={invoiceDemo[lang]} ui={ui} />;
    case "digitise-non-conformance-management":
      return <NcrDemo demo={ncrDemo[lang]} ui={ui} />;
    case "digital-maintenance-inspections":
      return <FormsDemo demo={formsDemo[lang]} ui={ui} />;
    case "manufacturing-processes-to-automate":
    case "digital-production-traceability":
      return (
        <FlowDemo demo={flowDemos[lang]["workstation-traceability"]} ui={ui} />
      );
    default:
      return null;
  }
}
