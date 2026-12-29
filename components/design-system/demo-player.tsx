"use client";

import { DataDemo } from "@/components/data-demo";
import { DeskDemo } from "@/components/desk-demo";
import { DocsDemo } from "@/components/docs-demo";
import { FlowDemo } from "@/components/flow-demo";
import { FormsDemo } from "@/components/forms-demo";
import { InvoiceDemo } from "@/components/invoice-demo";
import { NcrDemo } from "@/components/ncr-demo";
import { QuotesDemo } from "@/components/quotes-demo";
import { contractsDemo, crmDemoUi, docsDemo } from "@/lib/crm-demo";
import { demoEntries } from "@/lib/demo-gallery";
import { deskDemo } from "@/lib/desk-demo";
import { invoiceDemo } from "@/lib/invoice-demo";
import { flowDemos } from "@/lib/flow-demo";
import { formsDemo } from "@/lib/forms-demo";
import { ncrDemo } from "@/lib/ncr-demo";
import { dataDemo } from "@/lib/data-demo";
import { quotesDemo } from "@/lib/quotes-demo";
import type { Locale } from "@/lib/i18n";
import type { DemoId } from "./demo-placement";

/** Native gallery players with their original scripts, controls and portraits. */
export default function DemoPlayer({ id, lang }: { id: DemoId; lang: Locale }) {
  const entry = demoEntries.find((e) => e.id === id);
  if (!entry) return null;
  const ui = crmDemoUi[lang];
  switch (entry.kind) {
    case "flow": return <FlowDemo demo={flowDemos[lang][entry.flow!]} ui={ui} />;
    case "quotes": return <QuotesDemo demo={quotesDemo[lang]} ui={ui} />;
    case "desk": return <DeskDemo demo={deskDemo[lang]} ui={ui} />;
    case "invoices": return <InvoiceDemo demo={invoiceDemo[lang]} ui={ui} />;
    case "forms": return <FormsDemo demo={formsDemo[lang]} ui={ui} />;
    case "ncr": return <NcrDemo demo={ncrDemo[lang]} ui={ui} />;
    case "data": return <DataDemo demo={dataDemo[lang]} ui={ui} />;
    case "docs-contracts": return <DocsDemo demo={contractsDemo[lang]} ui={ui} />;
    case "docs-manuals": return <DocsDemo demo={docsDemo[lang]} ui={ui} />;
  }
}
