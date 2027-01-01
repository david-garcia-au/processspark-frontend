import type { ArticleCatalogue } from "./articles";

export const englishArticles: ArticleCatalogue = {
  "automate-rfqs": {
    title: "How to automate RFQs and reduce quotation delays",
    seoTitle: "How to automate RFQs and reduce quotation delays",
    description:
      "Build a practical RFQ-to-quotation workflow: measure turnaround, extract requirements, check prices, route exceptions and retain human approval.",
    category: "Sales & customer service",
    intro:
      "A customer sends a request for quotation (RFQ) with a spreadsheet attached. Sales reads the email, checks the product references, looks up the latest price list, asks someone about availability and prepares a quote. Most of that work happens before anyone makes a commercial decision. The opportunity is to move the repetitive preparation out of the salesperson's day without giving software authority to promise a price, specification or delivery date.",
    takeaway:
      "Automate the preparation of standard quotations first. Keep tender interpretation, technical suitability, commercial exceptions and final approval with the people authorised to make those decisions.",
    imageAlt:
      "ProcessSpark automation designer classifying incoming requests for quotation and routing email by intent",
    imageCaption:
      "An actual ProcessSpark demo screen showing AI email classification. The automation can route RFQs to the appropriate workflow; pricing and approval remain separate steps.",
    sections: [
      {
        heading: "Measure the delay before changing the process",
        paragraphs: [
          "Start with a representative set of completed RFQs. Record the time the request arrived, when a team member began working on it, when missing information was resolved, when the draft was ready and when it was sent. Separate elapsed time from active handling time. A request that waits overnight may take only fifteen minutes of actual work, whereas a technically complex quote may require an hour of engineering review.",
          "For an illustrative week, assume 40 standard RFQs take 25 minutes of preparation each. If a pilot reduces that to 10 minutes including review, the difference is 600 minutes, or 10 hours of preparation time. That is a capacity estimate, not a forecast of revenue or a guaranteed saving. Track median and slowest-quartile turnaround alongside quote accuracy and the share of requests handled within your target.",
        ],
      },
      {
        heading: "Define what a complete RFQ looks like",
        paragraphs: [
          "Agree on a minimum structured record: customer, contact, requested part or service, quantity, unit of measure, required delivery date, shipping location and applicable documents. Preserve the original correspondence and attachments so a reviewer can see where the information came from. If a customer references an old drawing or gives two quantities in different places, mark the conflict rather than choosing silently.",
          "Segment incoming requests into standard catalogue or tariff-based work, requests requiring clarification, and engineered or bespoke work. The first category is a good candidate for a quotation draft. The others need routing to someone with the relevant expertise. This distinction is particularly important for manufacturers and distributors handling specifications, special finishes or certification requirements.",
        ],
      },
      {
        heading: "Connect the request to a controlled price source",
        paragraphs: [
          "AI can classify emails and extract line items from mixed-format documents. Match those extracted fields against an authorised product list or item master instead of asking the model to invent a product code or price. A synonym such as a customer's historical part number can be mapped to an internal SKU only when the mapping is approved.",
          "Price, discount, currency, unit conversion, tax and validity rules should come from the authorised system or governed price list. Calculate line totals deterministically. If a price has expired, the product is discontinued, the quantity exceeds an agreed threshold or more than one item matches, place it in an exception queue for review. Avoid sending a quote simply because a language model is confident.",
        ],
      },
      {
        heading: "Design the workflow around exceptions",
        paragraphs: [
          "A useful sequence is receive, classify, extract, match, calculate, draft, review and send. Give each stage an explicit status and an owner for exceptions. Show the extracted text alongside the calculated draft so the reviewer can correct an incorrect match. Questions back to the customer can be drafted from missing fields, but a person should approve commercial commitments.",
          "The workflow can also check a subsequent customer order against the accepted quote, using the quote reference, lines and terms. An order change is not necessarily an error; show the difference to sales instead of overriding it. Preserve the accepted revision to avoid comparing a purchase order with a quote that was superseded.",
        ],
        points: [
          "Known reference and current price: prepare a draft for review.",
          "Unknown reference or missing quantity: route for clarification.",
          "Special terms, engineering or margin exception: route for authorised approval.",
        ],
      },
      {
        heading: "Pilot a small segment, then expand",
        paragraphs: [
          "Choose one inbox, one product family and a reliable price list. Replay historical requests against approved quotations before using live requests. Measure extracted-field accuracy, price-match accuracy, time to first response, active preparation time, manual exceptions and rework after sending. Include unusual units, multiple currencies and superseded attachments in the test set.",
          "Operate in draft-only mode while the team checks the results. Once the process is reliable, consider automating low-risk routing and reminders while keeping the commercial control points unchanged. A good first pilot gives sales more time for customer follow-up without sacrificing the accuracy and judgement that win the order.",
        ],
      },
    ],
    checklist: [
      "Identify the most repetitive RFQ category.",
      "Agree which price source and revision are authoritative.",
      "List the exceptions that must stop automatic drafting.",
      "Take a baseline of quotation time and correction rates.",
      "Nominate the final commercial approver.",
    ],
    solutionLabel: "RFQ and quotation automation",
    demoLabel: "Explore the sales quotation demonstration",
    cta: "Bring a typical customer RFQ and a sample price list. We can map the steps that are worth automating and those your sales team should continue to control.",
  },
  "automate-supplier-invoice-verification": {
    title: "How to automate supplier invoice verification",
    seoTitle: "How to automate supplier invoice verification",
    description:
      "Create an invoice exception review checklist, compare purchase orders and receipts, and use AI extraction without delegating payment approval.",
    category: "Finance & procurement",
    intro:
      "Accounts payable teams often spend time retyping supplier information and checking invoices that are perfectly correct, only to discover an exception late in the approval process. Supplier invoice automation should make the evidence easier to review, not make payments less controlled. A practical starting point is to automate preparation and checks, and draw attention to the records that genuinely require someone to investigate.",
    takeaway:
      "Separate document extraction from validation and payment authorisation. Use deterministic checks for arithmetic and matching, and send uncertain or discrepant records to an accountable reviewer.",
    imageAlt:
      "ProcessSpark supplier invoice showing a line-total discrepancy against the stated invoice total",
    imageCaption:
      "Actual demo invoice validation: the lines add up to €48.38 but the invoice states €46.43. The screen flags the difference for review rather than silently accepting it.",
    sections: [
      {
        heading: "Capture the original document and its context",
        paragraphs: [
          "An invoice may arrive as a PDF, scan, attachment to a forwarded email or a document from a supplier portal. Capture the original file and arrival details, associate it with the supplier, then extract invoice number, date, currency, stated amounts, tax and line details. Treat the original document as evidence and keep it available for a reviewer.",
          "An AI extraction result is not proof that the underlying invoice is valid. Unreadable images, missing pages, discount lines or values with a different decimal convention can create errors. Record uncertainty and ask for clarification or manual correction where necessary. A supplier name should be resolved against the supplier master, not only against the wording in the document.",
        ],
      },
      {
        heading: "Build an exception checklist",
        paragraphs: [
          "Start with checks that have a clear source and rule. Can the invoice number be found on the original document? Is the same supplier and invoice reference already recorded? Does the sum of line amounts reconcile to the stated subtotal and tax total given the currency's rounding rules? Are the required purchase references present? A difference can be legitimate, but should be visible.",
          "For example, the demonstration screenshot shows a total of €46.43 while the line amounts sum to €48.38. The €1.95 difference needs investigation. It might be a missing discount, rounding issue, omitted line or incorrect extraction; the check does not establish which one. Preserve both values and the reason for the resolution instead of editing totals to make the warning disappear.",
        ],
        points: [
          "Document integrity: missing or unreadable pages, missing required fields.",
          "Duplicate and identity: supplier identifier, invoice reference, credit note type.",
          "Arithmetic: quantity, unit price, discounts, tax and totals according to agreed rules.",
          "Commercial match: price, quantity, currency and purchase order revision.",
        ],
      },
      {
        heading: "Match what was ordered, received and invoiced",
        paragraphs: [
          "Three-way matching compares an invoice with the authorised purchase order and the record of receipt. A two-way check compares the invoice with an order when a receipt is not available or not applicable. Define which approach is required for each purchasing category. Services might use a signed completion record instead of a goods receipt.",
          "Handle partial deliveries, split invoices, units of measure and credits explicitly. For example, if 100 units were ordered and 60 received, a bill for 100 is not automatically fraudulent, but it may be premature under your terms. Check the applicable rules and send the exception to the purchaser or receiver. Keep any tolerance limits documented and controlled.",
        ],
      },
      {
        heading: "Route exceptions to the right person",
        paragraphs: [
          "A price difference belongs with procurement; a quantity or receipt difference may need warehouse confirmation; an unclear tax treatment or duplicate needs finance review. Avoid a queue in which every exception is assigned to everyone. Provide the document, compared records, detected difference, owner and status in one place.",
          "Bank-detail changes are a separate sensitive process. Follow established independent verification and authorisation procedures, particularly when an email asks for a change. Do not rely on extracted document text or a model's assessment to authorise a bank change or payment. Keep payment approval in the existing financial control workflow.",
        ],
      },
      {
        heading: "Evaluate the pilot on clean and difficult documents",
        paragraphs: [
          "Use representative invoices and known exception cases. The baseline should include preparation minutes per invoice, percentage requiring correction, time waiting for exception resolution and errors that reach approval. Record false positives as well as missed exceptions. A rule that flags too many legitimate differences can simply replace one form of manual work with another.",
          "Begin in review-only mode with one supplier group. Agree who can correct extracted values, amend matching tolerances and mark an issue resolved. Only after reviewing accuracy and audit records should you integrate approved outputs into the accounting system. The objective is fewer repetitive checks and better visibility, not eliminating financial accountability.",
        ],
      },
    ],
    checklist: [
      "Obtain sample invoices, authorised POs and receipts.",
      "Define rounding, tolerances and partial-delivery rules.",
      "Record which exceptions require procurement, receiving or finance review.",
      "Use a controlled supplier and invoice identifier.",
      "Keep bank changes and payment authorisation outside the AI workflow.",
    ],
    solutionLabel: "Supplier invoice verification automation",
    demoLabel: "Explore the invoice verification demonstration",
    cta: "Bring three invoices that caused your team additional work. We will explore which checks can be automated and how exceptions should reach the right reviewer.",
  },
  "manufacturing-processes-to-automate": {
    title:
      "7 manufacturing processes you can automate without replacing your ERP",
    seoTitle:
      "7 manufacturing processes to automate without replacing your ERP",
    description:
      "Prioritise seven shop floor and office processes around an existing ERP: RFQs, invoices, production records, training, quality, inspections and operational reporting.",
    category: "Manufacturing",
    intro:
      "Many manufacturers already have an ERP that handles orders, inventory and financial transactions. Yet the people doing the work still rely on paper travellers, shared spreadsheets, inboxes and manual checks between systems. A complete system replacement may not be the right first step. Start by looking for repeated handoffs where the existing information is reliable enough to support a better workflow.",
    takeaway:
      "Use automation around the ERP where it can improve capture, validation or coordination. Decide which system owns each record, and avoid creating a competing source of truth.",
    imageAlt:
      "Actual ProcessSpark production job screen with operational status and manufacturing records",
    imageCaption:
      "ProcessSpark demonstration of production job visibility. The principle is to connect work to its authorised job and collect useful evidence during execution.",
    sections: [
      {
        heading: "1. Convert standard RFQs into reviewable drafts",
        paragraphs: [
          "Sales teams can spend more effort reading requests, finding products and applying price lists than discussing an opportunity with a customer. Classify incoming requests, extract the item and quantity, check against approved catalogue and price sources, and prepare a quotation for review. Route bespoke specifications to engineering rather than trying to automate technical judgement.",
          "Measure active preparation time and quote corrections. Keep the accepted sales quote and its version available so that later customer orders can be checked for unexpected changes.",
        ],
      },
      {
        heading: "2. Verify supplier invoices before approval",
        paragraphs: [
          "Supplier documents often arrive in several formats. Extract relevant invoice fields, reconcile arithmetic and compare purchase references, price and receipt quantities with agreed sources. Rather than passing every document through a manual recheck, highlight exceptions for procurement, warehouse or finance.",
          "Use clear tolerances and retain the original invoice. A workflow should prepare the evidence but never substitute a model's confidence for payment authorisation.",
        ],
      },
      {
        heading: "3. Capture production work at the workstation",
        paragraphs: [
          "A paper traveller may show the operation and job number, but often returns to the office well after the work has moved on. A digital workstation can capture job, operation, operator, completion and required inspection results against the authorised production record. Keep the ERP as the source for the released order if that is its role.",
          "Design for the actual workstation: readable steps, simple scanning where supported, correct revisions and explicit handling of interrupted or rejected work. Measure the time between execution and availability of the record.",
        ],
      },
      {
        heading: "4. Check training requirements when work starts",
        paragraphs: [
          "A training matrix is useful only if the requirement is applied at the point of work. Associate operations with required skills or training levels, and check the assigned worker against current records before starting. ProcessSpark's demonstrated workstation workflow can block an operator when required training is missing.",
          "Define who owns qualifications, how expiry and authorisation are verified, and how exceptional situations escalate. Software supports a defined control; it does not replace competent supervision or site safety procedures.",
        ],
      },
      {
        heading: "5. Connect non-conformances to the affected work",
        paragraphs: [
          "When an inspection fails, capture the issue against the job, material or batch alongside evidence and the applicable requirement. Follow the disposition, investigation, corrective actions and verification in one workflow. Keep the decision about product acceptability with quality personnel.",
          "A useful improvement is the ability to see unresolved issues and overdue actions without reconciling separate lists. Start with one recurring defect category and evaluate record completeness and time to containment.",
        ],
      },
      {
        heading: "6. Digitise maintenance inspections and follow-up",
        paragraphs: [
          "Reduce the handoff between equipment inspections and maintenance actions. A condition recorded against an asset can create a review task with supporting evidence, owner and due date. Define thresholds and urgent escalation procedures before automating notifications. If the existing maintenance system owns work orders, connect approved tasks rather than duplicating them.",
        ],
      },
      {
        heading: "7. Make operational reporting easier to answer",
        paragraphs: [
          "Supervisors may wait for somebody to combine spreadsheets just to understand which jobs are late or which actions remain open. Agree the definitions, time periods and trusted sources behind the questions. A dashboard or AI-assisted query can then prepare an answer from authorised data, showing the source and limitations where relevant.",
          "Choose the first process using a simple matrix: frequency, repeatable handling time, impact of errors, quality of source data and effort to integrate. Prioritise something with a clear owner and a measurable outcome. An improvement that works with existing systems offers a stronger foundation than an ambitious replacement project without a tested baseline.",
        ],
      },
    ],
    checklist: [
      "Identify which ERP or system owns each master record.",
      "Select one repetitive, bounded workflow.",
      "Measure volume, handling time and error impact.",
      "Define roles, exceptions and approval gates.",
      "Pilot with a small group before integrating write-back.",
    ],
    solutionLabel: "Manufacturing process automation",
    demoLabel: "Explore the workstation traceability demonstration",
    cta: "Tell us which manufacturing handoff consumes the most time today. We can assess a practical improvement around the systems you already use.",
  },
  "digitise-non-conformance-management": {
    title: "How to digitise non-conformance management in manufacturing",
    seoTitle: "How to digitise non-conformance management in manufacturing",
    description:
      "Follow a worked non-conformance example from defect evidence and containment to cause investigation, corrective action and verification.",
    category: "Quality",
    intro:
      "A non-conformance report is more than a record that something went wrong. It connects the requirement, affected product or process, immediate response and eventual decision about what should happen next. When reports are distributed across forms, email and spreadsheets, that relationship can be lost. A digital workflow should make it easier to follow the issue from detection through authorised closure, not simply collect more report fields.",
    takeaway:
      "Design the workflow around traceable decisions and effective follow-up. Digitising an NCR is not a substitute for your quality system, qualified disposition decisions or required regulatory procedures.",
    imageAlt:
      "ProcessSpark non-conformance record with linked issue details and corrective action context",
    imageCaption:
      "Actual ProcessSpark demo view of non-conformance management. Evidence, investigation and actions can be managed in the context of the affected record.",
    sections: [
      {
        heading: "Start with a concrete example",
        paragraphs: [
          "Imagine a manufacturing assembly that fails a dimensional inspection. The inspector records the drawing requirement, actual measurement, inspection method, affected job and part identifier, and attaches relevant evidence. If other material may be affected, preserve the relationship to the input lot or operation. An approved process should guide what work is held and who needs to know.",
          "Do not require a lengthy investigation at the point of discovery. The initial report should be quick enough to complete during the work, while capturing enough information to take an appropriate response. Later investigation and disposition are different tasks, usually owned by people with different responsibilities.",
        ],
      },
      {
        heading: "Separate containment, disposition and correction",
        paragraphs: [
          "Containment concerns the immediate risk of affected material or work continuing. Disposition is the authorised decision about what happens to the identified product or process. A correction addresses the observed defect; a corrective action addresses the cause when investigation establishes that action is needed. Your process may use different terminology, so configure it around the approved quality procedure.",
          "A digital record can show decisions, ownership and evidence without suggesting an action automatically. If the authorised decision is to rework an assembly, record the approved instructions and the subsequent inspection rather than simply changing the status to passed. Preserve the history of the initial finding.",
        ],
      },
      {
        heading: "Investigate causes with evidence",
        paragraphs: [
          "An investigation may look at material, method, equipment, measurement, environment and training. Collect relevant records before drawing conclusions. A recurring symptom does not necessarily indicate the same root cause. For example, a dimension outside tolerance could arise from tooling, an incorrect revision or the way a measurement was made.",
          "AI can assist with organising notes, identifying related reports for review or preparing a draft summary. It should not assert a root cause that the evidence has not established. The person leading the investigation decides what analysis is appropriate and verifies any AI-assisted summary against the source records.",
        ],
      },
      {
        heading: "Make actions and verification explicit",
        paragraphs: [
          "Every agreed action needs an owner, due date, evidence of completion and a clear verification criterion. The action might involve updating instructions, repairing a fixture or training relevant personnel. Decide in advance how effectiveness will be assessed and over what period; marking an action complete should not automatically close the underlying non-conformance.",
          "In the illustrative dimensional case, the team might choose to check a fixture and review the next agreed sample of units after correction. The specific sample size and release criteria must follow the applicable quality process. Record the verifier and result, then close only when the required decisions and checks are complete.",
        ],
      },
      {
        heading: "Use the record to improve the process",
        paragraphs: [
          "Review open issues by age, overdue actions, time to containment, repeat defects and the percentage of records with the required evidence. Compare like with like: an increase in reports after introducing a better capture workflow may mean improved visibility rather than a deteriorating process. Look beyond raw counts.",
          "Start with a repeatable non-conformance type, map the actual responsibilities and test the workflow with a known case. Include the edge cases: a defect discovered after dispatch, an issue affecting multiple jobs, a disputed disposition and an action that does not resolve the problem. The goal is that the next person can understand both the current status and the reasons behind it.",
        ],
      },
    ],
    checklist: [
      "Agree the minimum information at defect discovery.",
      "Define authorised containment, disposition and closure roles.",
      "Link issue records to affected jobs and materials.",
      "Assign action owners, due dates and verification evidence.",
      "Test the workflow against your approved quality procedures.",
    ],
    solutionLabel: "Quality management and non-conformance",
    demoLabel: "Explore the non-conformance demonstration",
    cta: "Bring a representative non-conformance form and the way your team tracks actions. We can explore a connected digital workflow without assuming you need to replace your quality system.",
  },
  "digital-production-traceability": {
    title: "From paper travellers to digital production traceability",
    seoTitle: "From paper travellers to digital production traceability",
    description:
      "Design traceability records around job, material, serial or batch identifiers, operations and inspection evidence, with a practical retrieval test.",
    category: "Manufacturing",
    intro:
      "When a customer asks about a finished assembly, someone may have to find a paper traveller, inspect receiving documents, locate the inspection result and check the revision of the work instructions. The paperwork may exist, but the relationships between records have to be reconstructed. Digital production traceability starts with making those relationships explicit, not simply scanning the traveller into a searchable folder.",
    takeaway:
      "Design the record around the questions you need to answer later. Capture identifiers and events at the point of work and preserve the link to the original source.",
    imageAlt: "Actual ProcessSpark manufacturing production job record",
    imageCaption:
      "ProcessSpark demonstration of a production job record. A consistent job and operation identifier can connect material, execution and inspection information.",
    sections: [
      {
        heading: "Choose the traceability questions first",
        paragraphs: [
          "Backward traceability asks what went into a finished unit or batch and how it was produced. Forward traceability asks where an input material lot or component was used. Depending on the product, you may also need to know the operator, equipment, instruction revision, inspection result or disposition of a non-conformance.",
          "Map the questions with quality, manufacturing, procurement and warehousing. The necessary detail depends on the product, customer agreements and applicable obligations. Do not collect serial-level data for every item just because a system can store it. Collect information that has a defined purpose and can be maintained accurately.",
        ],
      },
      {
        heading: "Define the identifiers and record ownership",
        paragraphs: [
          "An ERP might own the production order, released bill of materials and item master; a receiving system might own the supplier lot and delivery record; a workstation may capture actual material usage and operation completion. Agree which identifiers connect these records. If the same reference is reused across sites or suppliers, include enough context to avoid collisions.",
          "A traceability event can contain job, operation, timestamp, worker or authorised device, input identifiers, output identifiers, result and a link to evidence. Preserve the released revision and actual recorded values. Do not assume that the planned material automatically equals the material consumed.",
        ],
      },
      {
        heading: "A worked example: one component lot, two jobs",
        paragraphs: [
          "Assume an incoming component lot L-014 is received and released according to the applicable procedure. Some units are consumed on job J-101 and others on job J-102. The operator scans or selects the lot at the appropriate operation; completed units are associated with their applicable job and output identifiers. The operation also records required inspection evidence.",
          "If a defect is subsequently associated with L-014, forward traceability identifies the linked jobs and units for the quality team to assess. If a customer asks about a particular finished unit, backward traceability shows the recorded inputs and events. Neither query should assume that every linked unit is defective; the appropriate people decide the scope of investigation and response.",
        ],
      },
      {
        heading: "Design for exceptions, not the ideal route",
        paragraphs: [
          "Real production includes partial completion, rework, replacement components, scrap and returns. Record when material is removed or replaced and retain prior events. Do not edit the original association out of existence. Use explicit correction events with the reason and authorisation, so a later investigation can distinguish what happened from what was originally planned.",
          "At the workstation, make it easy to confirm the next permitted operation, validate the correct job and revision, and flag missing or conflicting information. Operator training requirements can be checked against approved records where defined. Design for interruption and recovery too: a connection failure must not silently drop the record or mark an operation complete.",
        ],
      },
      {
        heading: "Test retrieval before rolling out",
        paragraphs: [
          "Select a known production job and reconstruct its inputs, operations, inspections and output records with the current process. Time the retrieval and note any gaps. Repeat the same exercise on a pilot using the digital records. Test both forward and backward questions, including a reworked unit or a lot split across jobs.",
          "Useful measures include record completeness, missing identifiers, time to retrieve evidence, discrepancy resolution and time between completion and record availability. Check the approach against required retention and access rules. A well-designed first rollout should make the record easier to trust, not simply easier to search.",
        ],
      },
    ],
    checklist: [
      "Write one forward and one backward traceability question.",
      "Identify authoritative job, lot, serial and revision sources.",
      "Capture actual events rather than planned values alone.",
      "Define correction, split, rework and scrap handling.",
      "Run a retrieval exercise using a known job.",
    ],
    solutionLabel: "Connected manufacturing workflows",
    demoLabel: "Explore digital workstation traceability",
    cta: "Bring a production traveller and a traceability question your team has to answer. We can map where the missing relationships are and identify a practical starting point.",
  },
  "digital-maintenance-inspections": {
    title:
      "How to digitise maintenance inspections and automate defect reporting",
    seoTitle: "Digital maintenance inspections and defect reporting",
    description:
      "Design an inspection-to-action workflow with structured asset records, evidence, escalation rules, work-order handoffs and closure checks.",
    category: "Equipment maintenance",
    intro:
      "A technician completes an equipment inspection, notes an abnormal condition and hands in the form. If the result then waits for someone to read, transcribe or forward it, the action can lose its context. A useful digital inspection workflow links the observation to the asset and the responsible maintenance process while the information is still fresh. The benefit is not simply avoiding a sheet of paper; it is reducing the delay between a finding and a reviewed response.",
    takeaway:
      "Capture the finding once, route it using approved rules and track the response. Digital forms should support, not replace, the organisation's urgent safety and maintenance procedures.",
    imageAlt:
      "ProcessSpark demonstration of a digital inspection form and structured recorded information",
    imageCaption:
      "Actual ProcessSpark digital-form example. A structured record can capture the required answers and evidence for a subsequent review workflow.",
    sections: [
      {
        heading: "Build a form around the field conditions",
        paragraphs: [
          "Identify the asset, location, inspection type, approved checklist version, technician and time. Capture the readings, required observations, units and evidence that the maintenance process actually uses. Prefer specific questions over vague comments: a recorded measurement with units and a location is more useful for follow-up than a free-text statement such as 'not right'.",
          "Provide an explicit not-applicable option where the approved inspection permits it, and capture why a required check was not completed. A blank field must not be interpreted as a pass. Keep the interface usable for the device, network and environment in which the technician works. Test access to the correct instructions before relying on it in the field.",
        ],
      },
      {
        heading: "Agree what qualifies as an exception",
        paragraphs: [
          "A reading outside a defined range, a failed visual check, missing evidence or an overdue inspection may require different responses. Set rules from approved maintenance instructions and the asset owner's procedures; do not ask an AI model to invent safety thresholds. Where an observation is ambiguous, route it for human review.",
          "Consider an illustrative pump inspection where a technician records a visible leak and attaches a photograph. The form identifies the pump and location and routes the finding for maintenance review with its evidence. A technician follows existing site emergency or isolation procedures if the condition is urgent, without waiting for a notification from the app.",
        ],
      },
      {
        heading: "Connect the finding to an owned task",
        paragraphs: [
          "Give each reviewed defect an identifier, a responsible person, priority according to agreed procedures, due date and current status. Keep the original inspection linked so a planner can see the observation rather than asking the technician to describe it again. Notify the appropriate role and track acknowledgement where that is part of the workflow.",
          "An inspection finding does not always require a new work order. The planner may find an existing open issue or a related action and decide how to handle it. If your CMMS owns the work order, transfer the approved information to that system or provide a clear link. Avoid maintaining two competing work-order status lists.",
        ],
      },
      {
        heading: "Use AI for preparation, not diagnosis authority",
        paragraphs: [
          "AI can help organise written observations, prepare a summary for review or retrieve relevant information from approved maintenance manuals. A model-generated explanation is not a verified equipment diagnosis. The technician or engineer should assess the equipment and follow the applicable instructions before deciding what work to do.",
          "Distinguish condition monitoring from prediction: a threshold warning may signal that a measurement needs investigation, but it does not by itself predict a future failure. Keep the supporting readings, thresholds and source references available. Configure communications so urgent conditions use the site's required escalation procedure rather than an experimental workflow.",
        ],
      },
      {
        heading: "Close the loop and measure the handoff",
        paragraphs: [
          "After review and work, record the outcome and any required verification. If a defect remains open, make ownership and status visible. Where a repeat inspection is required, retain the link to the earlier finding and its result. Do not close a defect solely because a notification was sent.",
          "Pilot one recurring inspection across a small set of assets. Measure completion rate, missing evidence, elapsed time from finding to acknowledgement, time to action and repeated defects. Compare the workflow with the existing process and check for missed escalations as well as faster responses. Extend it to more asset types only when the team agrees that the record and handoff are dependable.",
        ],
      },
    ],
    checklist: [
      "Identify the asset and current checklist version.",
      "Define approved inspection limits and escalation routes.",
      "Agree who reviews and owns a defect.",
      "Link to existing work orders and avoid duplicate records.",
      "Test urgent, incomplete and offline scenarios.",
    ],
    solutionLabel: "Equipment maintenance process automation",
    demoLabel: "Explore the digital inspection demonstration",
    cta: "Bring one inspection form and an example of a defect that was difficult to follow up. We can explore how to connect the information to the right maintenance response.",
  },
  "ai-business-process-automation-guide": {
    title:
      "How SMEs can automate business processes using AI: a practical guide",
    seoTitle: "How SMEs can automate business processes using AI",
    description:
      "Choose a suitable first AI automation pilot, separate AI from rules and human decisions, calculate potential capacity and evaluate the results.",
    category: "AI & business automation",
    intro:
      "Buying an AI tool is not the same as improving a business process. For a small or medium-sized business, the best starting point may be a familiar task that repeats every day: sorting requests, checking documents, finding a procedure or preparing information for approval. Instead of starting with a model or a list of features, start with a clearly defined business problem and a way to measure what gets better.",
    takeaway:
      "Choose one bounded workflow with reliable inputs and a measurable outcome. Let AI interpret unstructured information, use explicit rules for checks and calculations, and keep decisions with the people accountable for them.",
    imageAlt:
      "ProcessSpark demo automation workflow with linked processing steps",
    imageCaption:
      "An actual ProcessSpark automation-design screen. A workflow can combine AI interpretation, explicit steps and review decisions rather than relying on a single unrestricted prompt.",
    sections: [
      {
        heading: "Find a process worth improving",
        paragraphs: [
          "Ask staff where they repeatedly copy details between systems, search for the same information, wait for a document or check records that are usually correct. Observe a real example from start to finish. Note the trigger, source data, actions, handoffs, exceptions and desired result. Document which parts of the effort contribute to customer value and which are repetitive administration.",
          "Rank candidates using frequency, active effort, effect of an error or delay, repeatability, data readiness and integration complexity. A standard email-to-draft workflow may be a better pilot than a rare high-risk decision. Pick a problem that matters to the business and has a person responsible for the result.",
        ],
      },
      {
        heading: "Separate AI interpretation from business rules",
        paragraphs: [
          "Traditional workflow automation excels at known steps: checking a field, applying a price rule, routing a record or creating an agreed reminder. AI helps where inputs are less structured, such as identifying what a customer email is asking for, extracting details from different invoice formats or locating information in approved manuals.",
          "Combine these approaches. For an incoming RFQ, AI classifies the request and extracts possible line items; product references and prices come from authorised records; arithmetic follows explicit rules; the salesperson reviews the draft. This structure gives the business clearer control points than asking AI to complete an entire process without constraints.",
        ],
      },
      {
        heading: "Estimate the opportunity using your own numbers",
        paragraphs: [
          "For an illustrative example, a team handles 80 requests per week, each taking 12 minutes of repetitive preparation. If a tested workflow reduces that to five minutes including review, the difference is 560 minutes, or 9 hours 20 minutes per week. That is estimated released capacity, not a cash saving or a promise of performance.",
          "Include the cost and effort to configure, operate, review and maintain the workflow. Measure the error or rework rate too. A quicker process that produces more errors may destroy value. Agree how released time would be used, whether for quicker customer responses, fewer backlogs or work that requires expertise.",
        ],
      },
      {
        heading: "Set boundaries for data, access and approvals",
        paragraphs: [
          "Identify the data the process genuinely needs, who may access it, where it may be processed and which inputs should not be sent to external services. Agree on retention, access, review and incident procedures with the relevant stakeholders before using customer or employee information. Do not assume that buying a technology automatically establishes these controls.",
          "Define what the workflow is allowed to read, draft, write or send. Give it limited permissions and explicit escalation paths. Keep approvals for material commercial, financial, quality or safety decisions with designated people. Test incorrect, missing and maliciously formatted inputs as well as the normal cases.",
        ],
      },
      {
        heading: "Run a pilot that can prove or disprove value",
        paragraphs: [
          "Choose a representative set of historical examples, establish the baseline and agree success criteria before deployment. In draft-only mode, compare outputs with approved decisions and record exceptions. Ask the people doing the work to review the interface, not just whether the model returned a plausible answer.",
          "Once the results are understood, expand gradually and monitor performance as inputs and business rules change. Keep a fallback manual process and assign responsibility for maintenance. If the pilot is not reliable or the effort outweighs the benefit, revise the design or stop. The objective is a useful business improvement, not automation for its own sake.",
        ],
      },
    ],
    checklist: [
      "Select one workflow with a clear owner and repeated effort.",
      "Record the current time, volume, errors and exceptions.",
      "Choose approved data sources and permissions.",
      "Set decision boundaries, review and fallback procedures.",
      "Agree a measurable pilot acceptance criterion.",
    ],
    solutionLabel: "Explore business problems you can automate",
    demoLabel: "Explore ProcessSpark product demonstrations",
    cta: "Tell us about one recurring process that consumes your team's time. We can assess the opportunity and design a practical pilot around your existing systems.",
  },
  "iso-9001-2026-changes": {
    title: "ISO 9001:2026 changes and what to do about them",
    seoTitle: "ISO 9001:2026 changes and what to do about them",
    description: "What changes in ISO 9001:2026, what stays the same, the deadlines and the first steps for a small manufacturer.",
    category: "Quality",
    intro:
      "ISO 9001:2026 was published on 16 September 2026 and replaces the 2015 edition. If your last big revision was a year of rewriting procedures, breathe out. The body that coordinates accreditation around the world describes the overall changes as minimal and expects companies to meet them with reasonable effort. There is still work to do, and it’s easier spread over two audits than squeezed into the last month.",
    takeaway:
      "The structure stays. What’s new is mostly about people and follow-up: a quality culture that leaders promote, risks and opportunities handled separately, and changes that somebody checks afterwards. Certified companies have until 30 September 2029.",
    imageAlt: "A non-conformance record with its cause and corrective action",
    imageCaption: "A non-conformance record in ProcessSpark, with its cause and corrective action.",
    sections: [
      {
        heading: "The dates that matter",
        paragraphs: [
          "Your certificate doesn’t stop being valid overnight. The transition lasts three years, and these are the dates to write down.",
        ],
        points: [
          "16 September 2026: the new edition is published.",
          "30 September 2027: the last date for certification bodies to be approved for the new edition. Until yours is, it can’t certify you to it.",
          "31 March 2028: from here on, first-time certificates are only issued to the 2026 edition.",
          "30 September 2029: accredited certificates to the 2015 edition stop being valid, even if the date printed on yours is later.",
        ],
      },
      {
        heading: "What changes, clause by clause",
        paragraphs: [
          "This list follows the official summary of key changes. The explanations are ours, in plain words. Buy the standard and work from its text, because the exact wording is what you’ll be audited against.",
        ],
        points: [
          "5.1.1, leadership: top management now has to promote a quality culture and ethical behaviour. The improvement it promotes is now continual improvement.",
          "5.2.1, quality policy: taking your context into account and supporting your strategic direction is now a point of its own.",
          "6.1, risks and opportunities: determining them comes first, then there’s one part for acting on risks and another for acting on opportunities.",
          "6.3, planning changes: you also plan how you’ll communicate a change, how you’ll check that it worked and how you’ll review the results.",
          "7.3, awareness: people need to know about the quality culture and ethical behaviour you expect, as well as the policy and objectives.",
          "9.3.2, management review: the inputs are now things the review must include. There’s a new one: changes in what your interested parties need and expect.",
          "Documented information: the wording is clearer about what “available” means. Annex A now explains the requirements, and Annex B is gone.",
        ],
      },
      {
        heading: "What stays the same",
        paragraphs: [
          "It’s still a standard about what you have to control, not how. It doesn’t give you compulsory forms and it doesn’t ask you to buy software. If your records are clear and people use them, keep them.",
          "The question about climate change isn’t new either. It was added to the 2015 edition by an amendment in 2024, and now it’s part of the main text. If you skipped it then, that gap exists today, whichever edition you’re audited against.",
        ],
      },
      {
        heading: "What this looks like in a small factory",
        paragraphs: [
          "Take Maria, who looks after quality in a company of made-up valves and very real problems. These are our examples of evidence she could show. Your auditor may accept others.",
        ],
        points: [
          "Quality culture: a report from the day an operator stopped the line, what the company did next, and the fact that nobody told them off for it.",
          "Opportunities: a short list with an owner and a date for each, next to the list of risks instead of at the bottom of it.",
          "Changes: when a supplier is replaced, a date three months later to check returns and delivery times. Somebody’s name is beside it.",
          "Awareness: the welder can say in their own words what happens if they see something wrong. No poster needed.",
          "Management review: one more line on the agenda, “what do our customers expect now that they didn’t a year ago?”",
        ],
      },
      {
        heading: "What to do and when",
        paragraphs: [
          "You’ll need a transition audit. It can be done together with your yearly surveillance audit or with your recertification, so ask before booking a separate one. Your certification body may need extra time for it, and extra time can mean extra cost.",
        ],
        points: [
          "This quarter: buy the standard, read Annex A and mark the clauses above in your own procedures.",
          "Next: ask your certification body when it expects to be approved for the 2026 edition, and which of your audits would suit the move.",
          "Before that audit: make the changes, use them for a few months and include them in your internal audit.",
          "Not certified yet? If your first audit is planned for early 2028, ask which edition it will use. You don’t want to go through a transition a year after getting your certificate.",
        ],
      },
      {
        heading: "Where software helps, and where it doesn’t",
        paragraphs: [
          "No program will give you a quality culture. That comes from what happens when somebody brings bad news. Software does help with the records underneath: who was trained and when, which revision was in use, what was done about a defect and whether it worked.",
          "If those records already exist and take five minutes to find, spend your time on the people part. If finding them takes the week before the audit, start there.",
        ],
      },
    ],
    checklist: [
      "Get your own copy of ISO 9001:2026.",
      "Check that the climate question from 2024 has an answer.",
      "Give opportunities their own list, owners and dates.",
      "Add “did it work?” to the way you plan changes.",
      "Agree the date of your transition audit well before September 2029.",
    ],
    solutionLabel: "See how ProcessSpark supports ISO 9001",
    demoLabel: "Follow a new starter from training to qualified",
    cta: "Bring your last audit report. We’ll tell you which findings software can help with and which it can’t.",
  },
};
