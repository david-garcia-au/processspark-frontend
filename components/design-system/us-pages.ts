import type { HomepageContent } from "./homepage-content";
import type { MarketingPageData } from "./marketing-page-template";

/** US wording for the two pages that do not use the shared page kit. */
export function withUsQuoting(page: MarketingPageData): MarketingPageData {
  return {
    ...page,
    hero: {
      ...page.hero,
      title: "Answer the RFQ before the other shop does.",
      description: "Manufacturing quoting software that reads each RFQ, prices it from your own price list and customer discounts, and drafts the reply. Your team makes the call.",
    },
    cta: { ...page.cta, title: "Your team knows the customer.", accent: "Let the draft do the math." },
    faq: { ...page.faq, items: [
      { question: "What does manufacturing quoting software do?", answer: "It turns requests into priced quotes. ProcessSpark reads the RFQ email, finds the items in your catalog, applies the customer’s discount and prepares a draft for your team to approve." },
      { question: "Can it quote custom machined parts from a drawing?", answer: "Not from the drawing alone. This works when prices come from a list, with discounts by customer or quantity. If you price every job from scratch, look at our estimating solution, which starts from jobs you’ve already done." },
      { question: "Will a quote ever go out without us seeing it?", answer: "No. Every quote waits for someone on your team to check it and send it." },
      { question: "Where do the prices come from?", answer: "From your own price list and discounts. Each line shows its source, so you can check a number in seconds. AI reads the request. It doesn’t make up the price." },
      { question: "Does it work with our ERP?", answer: "We check how your ERP shares items and prices before you start. If it can’t connect, a regular export of your price list is often enough to begin." },
      { question: "How do we know it works before customers see it?", answer: "Run it on quotes you’ve already sent. When the drafts match what you quoted, move on to live requests." },
    ] },
  };
}

export function withUsHome(page: HomepageContent): HomepageContent {
  const [manufacturing, maintenance, accounting] = page.industries.items;
  return {
    ...page,
    hero: {
      ...page.hero,
      title: "Get quotes, invoices and work orders off your desk.",
      description: "ProcessSpark is an AI automation company for manufacturers, service contractors and accounting firms. Software does the paperwork. Your people make the decisions.",
    },
    industries: {
      ...page.industries,
      title: "Built for people who make, fix and count things.",
      description: "Start with the kind of company you run.",
      items: [
        { ...maintenance, title: "Equipment service and maintenance", description: "Work orders, preventive maintenance checklists and the full history of every machine." },
        { ...manufacturing, description: "RFQs answered the same day, and every job on the floor in plain sight." },
        { ...accounting, title: "CPA and bookkeeping firms", description: "Client documents collected and invoices read before they hit the books." },
      ],
    },
    faq: { ...page.faq, items: [
      { question: "What does an AI automation company do?", answer: "It finds the repeated work in your business and gives it to software: reading emails, comparing invoices with POs, filling in forms. ProcessSpark sets that up with you and keeps your people in charge of the decisions." },
      { question: "Is this for small and mid-sized businesses?", answer: "Yes. It’s built for SMBs that want to fix one process at a time, not replace every system at once." },
      { question: "Do you work with companies in the US?", answer: "Yes, remotely. Our team is in Australia and Spain, so part of your day overlaps with ours, and we agree on meeting times that suit you." },
      { question: "Do we have to replace our ERP or QuickBooks?", answer: "No. Most of the work happens around them. We look at how each system shares information and tell you what can be connected before you commit." },
      { question: "What does it cost to find out?", answer: "The first call is free and takes 15 minutes. After that, you approve the scope and the price in writing before any work starts." },
      { question: "Can our people still approve everything?", answer: "Yes. Quotes, payments and anything unusual wait for a person. You decide which steps can run on their own." },
      { question: "How do we choose where to start?", answer: "Pick the job your team complains about most. If it happens every week and somebody does it by hand, it’s a good candidate." },
    ] },
  };
}
