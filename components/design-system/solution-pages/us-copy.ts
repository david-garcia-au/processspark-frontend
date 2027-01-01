import type { SolutionPageSpec } from "./kit";

type Text = { title: string; description: string };
/** What a page says differently in the US. Illustrations stay the same. */
export type UsCopy = {
  hero: Text;
  statement?: { title: string; accent: string };
  /** In tab order; a gap keeps the shared text. */
  tabs?: Text & { items: (Text | undefined)[] };
  start?: Text;
  fit: Text & { bullets: string[] };
  faq?: { question: string; answer: string }[];
};

export const usCopy: Record<string, UsCopy> = {
  "/solutions/digitise-paperwork": {
    hero: { title: "Finish the inspection on the spot.", description: "Turn a paper checklist into a form your crew can open on a phone. Record the job number, add photos and send the results back to the office." },
    fit: { title: "Start with the form that comes back incomplete.", description: "Pick a routine inspection and try it on the equipment your crew checks every day.", bullets: [
      "Bring your existing checklist.",
      "Have a technician try it from a phone browser.",
      "Check that the office can find the record by job.",
    ] },
  },
  "/solutions/training-skills": {
    hero: { title: "Who can run this station today?", description: "Check training records before assigning a shift. See who needs supervision, who can work independently and whose certification is about to expire." },
    fit: { title: "Make the shift lead’s decision easier.", description: "When a qualified operator calls out, check who else can cover the station.", bullets: [
      "Set the skill level each operation requires.",
      "Record outside certifications and expiration dates.",
      "Verify hands-on skills alongside exam results.",
    ] },
  },
  "/solutions/time-attendance": {
    hero: { title: "Catch missed punches before payday.", description: "Employees clock in and out from a phone or computer. Supervisors can resolve open shifts before sending approved hours to payroll." },
    fit: { title: "Give payroll a clean set of hours.", description: "Run one crew through a pay period and compare the export with your current timesheets.", bullets: [
      "Check start times, breaks and end times.",
      "Resolve missing clock-outs before approval.",
      "Confirm the file format with your payroll provider.",
    ] },
  },
  "/solutions/purchasing": {
    hero: { title: "Ordered 50. Received 40. Billed for 50?", description: "Keep the PO, receiving record and vendor invoice together. Your accounts payable team can see what arrived before approving the bill." },
    fit: { title: "Follow one PO through receiving.", description: "When a shipment arrives in two boxes a week apart, buyers and accounts payable need the same count.", bullets: [
      "Confirm the vendor is approved.",
      "Record each delivery and keep the balance open.",
      "Review discrepancies before approving the invoice.",
    ] },
  },
  "/solutions/iso-9001": {
    hero: { title: "Show the auditor how the job was done.", description: "Start with a serial number. Trace the parts, check the operator’s qualifications and pull up the inspection record while the auditor is there." },
    fit: { title: "Try a mock audit on one finished unit.", description: "Ask someone outside production to follow the job from assembly to final inspection.", bullets: [
      "Find the operator’s training record.",
      "Review the check that released the unit.",
      "Follow any defect through corrective action and verification.",
    ] },
  },
  "/solutions/job-management": {
    hero: { title: "Know who’s going where tomorrow.", description: "Plan the crew, check availability and put the day’s site details and tasks where technicians can find them on their phones." },
    fit: { title: "Plan the next site visit with dispatch.", description: "A schedule change affects the office, the crew and the subcontractor due on site.", bullets: [
      "Check availability before assigning work.",
      "Review training requirements for the job.",
      "Give each technician the right checklist.",
    ] },
  },
  "/solutions/contractor-portal": {
    hero: { title: "Is the crew cleared for Monday?", description: "Give contractors a single place to upload documents. See whose insurance expires before the job starts and who still needs site orientation." },
    fit: { title: "Set the rules for each site.", description: "We build the portal around your requirements. Your team makes the clearance decision.", bullets: [
      "List the documents each trade needs.",
      "Set reminders for expiring coverage.",
      "Review exceptions before the crew arrives.",
    ] },
  },
  "/solutions/email-automation": {
    hero: { title: "Who’s answering that email?", description: "Send quote requests to estimating and delivery questions to customer service. Give the person replying a draft to check first." },
    fit: { title: "Start with a busy shared inbox.", description: "Choose a mailbox where the same message gets forwarded two or three times.", bullets: [
      "Define categories using real customer requests.",
      "Check why a message was assigned to a team.",
      "Keep a person in charge of customer replies.",
    ] },
  },
  "/solutions/estimating-bids": {
    hero: { title: "What did the last job like this cost?", description: "Build a first estimate from similar jobs. Your estimator checks the hours, materials and assumptions before putting a price on the work." },
    fit: { title: "Bring a bid you’ve already won.", description: "We’ll check whether your past jobs contain enough detail to build a useful estimate.", bullets: [
      "Compare the new scope with earlier work.",
      "Check labor and material allowances.",
      "Leave the final bid with your estimator.",
    ] },
  },
  "/solutions/sensors-iot": {
    hero: { title: "Which machine needs attention?", description: "Put equipment readings in one view. When a pump moves outside its normal range, the maintenance team knows where to look first." },
    fit: { title: "Start with one machine and one reading.", description: "We’ll look at signals your equipment already provides before suggesting new sensors.", bullets: [
      "Choose a reading your team acts on.",
      "Set operating limits in the units you use.",
      "Agree on who investigates an exception.",
    ] },
  },
  "/solutions/social-media": {
    hero: { title: "Who can post the job site photos?", description: "Connect your company accounts once. Give the right people access to draft and schedule posts using photos your team has cleared for use." },
    fit: { title: "Turn a finished project into a customer update.", description: "Keep approved project photos in one folder and choose who can publish them.", bullets: [
      "Draft a post for a coworker to review.",
      "Schedule it for the right channel.",
      "Follow up when a customer comments.",
    ] },
  },
  "/solutions/talk-to-your-data": {
    hero: { title: "Which jobs missed their ship date?", description: "Ask a question in plain English. Check the orders behind the answer before you call the customer or change the production schedule." },
    fit: { title: "Start with last week’s production meeting.", description: "Take a question that usually sends someone back to a spreadsheet.", bullets: [
      "Ask about a date range and a team.",
      "Compare the answer with a report you trust.",
      "Open the underlying records to check exceptions.",
    ] },
  },
  "/solutions/talk-to-your-documents": {
    hero: { title: "Where does the manual say that?", description: "Ask about a part, a service interval or a contract term. Follow the answer back to the document and check the original wording." },
    fit: { title: "Try the question your lead tech hears every day.", description: "Use a manual your team already relies on and check what the assistant finds.", bullets: [
      "Start with a known model and part number.",
      "Compare the answer with the original page.",
      "Follow the approved procedure for safety steps.",
    ] },
  },
  "/services/custom-software": {
    hero: { title: "When the spreadsheet becomes the job.", description: "Show us how your team prices work or tracks orders. We’ll build a web app around the decisions that make your process different." },
    fit: { title: "Test the app against a real job.", description: "Keep your spreadsheet available while your team checks the new workflow.", bullets: [
      "Map formulas and exceptions with the people who use them.",
      "Decide which records to migrate.",
      "Compare the results before switching over.",
    ] },
  },
  "/services/implementation": {
    hero: { title: "Give one team a working pilot.", description: "Pick a workflow and a date to review it. We’ll help move the records you need and train the people doing the work." },
    fit: { title: "Decide what success looks like up front.", description: "For a quoting pilot, compare time to first draft and the corrections each quote needs.", bullets: [
      "Choose a baseline from recent RFQs.",
      "Run the pilot alongside your current process.",
      "Review the results before expanding.",
    ] },
  },
  "/services/integration": {
    hero: { title: "Stop entering the same PO twice.", description: "Show us where an order gets retyped. We’ll check what both systems support and how to move the right fields between them." },
    fit: { title: "Follow a single order across systems.", description: "Agree on which system owns each field before moving customer data.", bullets: [
      "Check software versions and API access.",
      "Map order numbers, line items and units.",
      "Decide who handles failed transfers and changes.",
    ] },
  },
  "/industries/manufacturing": {
    hero: { title: "Where’s that work order?", description: "Track jobs from the first RFQ to final inspection. See which parts are missing and what’s holding up the next shift." },
    fit: { title: "For shops that have outgrown the job board.", description: "Start with one order that’s hard to track. Follow it through purchasing, production and inspection.", bullets: [
      "Keep drawings and work instructions with the job.",
      "See which operators are qualified for each step.",
      "Keep your ERP and start with one shop floor workflow.",
    ] },
    faq: [
      { question: "Can we start with a single work center?", answer: "Yes. Choose one operation and try it with a real work order before adding another station." },
      { question: "Does this replace our ERP?", answer: "You can keep your ERP. We’ll agree on where orders originate and which updates need to go back before setting up an integration." },
      { question: "What happens when an inspection fails?", answer: "Put the affected unit on hold and record the defect so the team can review it before work continues." },
      { question: "Can we check training before work starts?", answer: "Yes. Set the required skills for a routing step. Workstation mode can block an operator who lacks the required training." },
    ],
  },
  "/solutions/quality-management": {
    hero: { title: "Catch the defect. Keep it from coming back.", description: "Open a nonconformance report at receiving or on the shop floor. Hold affected parts and track corrective actions through verification." },
    fit: { title: "When a customer asks what changed, show them.", description: "Pull up the NCR to see what failed, who took action and how the team checked the fix.", bullets: [
      "Attach photos and identify the affected lot.",
      "Assign corrective actions to the people doing the work.",
      "Check the results before closing the report.",
    ] },
    faq: [
      { question: "Can receiving open an NCR for a supplier defect?", answer: "Yes. Record the supplier, affected parts and inspection evidence. Document what needs to stay on hold while the issue is reviewed." },
      { question: "Can one NCR have several owners?", answer: "One person can oversee the report while different team members own individual corrective actions." },
      { question: "How do we verify a corrective action?", answer: "Check a later batch or repeat the inspection. Record the result so the reviewer can decide whether the fix worked." },
      { question: "Does ProcessSpark certify our quality system?", answer: "No. It helps your team document nonconformances and follow up on corrective actions. Certification is a separate process." },
    ],
  },
  "/industries/equipment-maintenance": {
    hero: { title: "Send the tech with the whole story.",
      description: "Work order software for equipment service companies. Every job, checklist and past repair is on the tech’s phone before the truck pulls in." },
    statement: { title: "The second truck roll is the expensive one.", accent: "It usually starts with a missing note." },
    tabs: { title: "From the service call to the paid invoice.", description: "One work order, passed along without anybody typing it again.", items: [
      { title: "Send the tech who can fix it, not the one who’s free.", description: "See skills, distance and today’s work orders in one view. Dispatch decides, and the tech gets the address, the history and the likely part." },
      { title: "Get to it before it breaks down.", description: "Build a preventive maintenance checklist for each kind of equipment, set how often it’s due, and see which contracts haven’t been scheduled." },
      { title: "Close the work order and send the invoice.", description: "Hours, parts, photos and the customer’s signature are already on it. The office doesn’t wait for paper to come back in the truck." },
    ] },
    start: { title: "Start with one kind of equipment.", description: "Rooftop units, boilers, elevators, compressors, walk-in coolers. Pick the one that brings the most repeat visits." },
    fit: { title: "For service companies with trucks on the road.", description: "HVAC, refrigeration, elevators, pumps and industrial equipment. It also works for the maintenance crew inside a plant.",
      bullets: ["Techs use the phone they already carry. There’s nothing to install.", "The history belongs to the machine, not to whoever was there last.", "If you work in basements and dead spots, we test the signal at your sites first."] },
    faq: [
      { question: "What is work order software?", answer: "It turns each service request into one record: who’s going, what the machine is, what was done and what it cost. The office and the tech look at the same thing, so nobody calls to ask." },
      { question: "Is this a CMMS?", answer: "It covers the parts most service teams use every day: work orders, equipment history, checklists and reminders. If you run a large plant and need deep spare-parts planning, a full CMMS may suit you better, and we’ll tell you so." },
      { question: "Can we use our own preventive maintenance checklists?", answer: "Yes. Upload the paper version and it becomes a form your techs fill in on a phone. Change the questions whenever you need to." },
      { question: "Does it work with QuickBooks?", answer: "You keep your accounting software. We check how jobs and invoices should reach yours and tell you what’s possible before you start. A live connection is a separate piece of work." },
      { question: "Can customers sign on the tech’s phone?", answer: "Yes. The signature stays with the work order, next to the photos and the parts used." },
    ],
  },

  "/industries/accounting-firms": {
    hero: { title: "Spend busy season on clients, not on chasing them.",
      description: "Accounting automation software for CPA firms and bookkeepers. Collect the documents, read the invoices and check them before they hit the books." },
    statement: { title: "Your clients pay for your judgment.", accent: "Not for renaming their PDFs." },
    tabs: { title: "Three jobs that eat your billable hours.", description: "None of them need a CPA.", items: [
      { title: "Ask for the right document, once.", description: "Each client gets a short list of what’s missing, by name. That works better than another email that says “please send everything.”" },
      { title: "Turn a shoebox into entries to check.", description: "Vendor, date, tax and total are read from PDFs and photos and shown next to the original. The invoice they sent three times stands out." },
      { title: "Answer the easy questions before they pile up.", description: "Replies are drafted from your own guidance. Anything about a client’s tax position waits for one of your people." },
    ] },
    start: { title: "Start with ten clients, not the whole list.", description: "Pick five who are organized and five who text you photos of receipts." },
    fit: { title: "For firms whose clients still text photos.", description: "A good fit for CPA firms, bookkeepers and client accounting teams with a lot of small clients and one very long spring.",
      bullets: ["It works next to QuickBooks or whatever you use today. Tell us which one and we’ll check the file format first.", "Nothing is posted or sent until someone in your firm approves it.", "It doesn’t prepare returns or give tax advice. That stays with you."] },
    faq: [
      { question: "What should an accounting firm automate first?", answer: "Document collection. It happens every month, it takes no accounting judgment, and everything else waits for it." },
      { question: "Will it work with QuickBooks?", answer: "It prepares the data and exports a file you can import. We test that with your setup before you commit. A direct connection is separate work, and we’d quote it separately." },
      { question: "How accurate is the invoice reading?", answer: "Clean PDFs read well. Crumpled gas receipts, less so. Every value sits next to the original so your team can check it before it counts." },
      { question: "Is our clients’ information safe?", answer: "Each company’s data is kept separate and encrypted, and people sign in with their own accounts. We don’t hold a SOC 2 report today, so if your clients require one, tell us early." },
      { question: "Can we use it just for tax season?", answer: "You can start there. The pilot covers one team and one quarter, and you can stop when it ends." },
    ],
  },

  "/services/ai-consulting": {
    hero: { title: "Find out what AI can do for you before you pay for it.",
      description: "AI automation consultants with a background on the shop floor. We look at the work, test one job on your own examples and tell you if it’s worth it." },
    statement: { title: "You don’t need an AI strategy.", accent: "You need Friday afternoons back." },
    tabs: { title: "From a hunch to a number you can trust.", description: "Small steps on your own examples, with a chance to stop at each one.", items: [
      { title: "Show us the job. Skip the slide deck.", description: "Fifteen minutes is enough to start. Tell us what gets copied, chased or checked by hand. You don’t need to know anything about AI." },
      { title: "Try it on work you’ve already finished.", description: "You know the right answers, so you’ll see how often it gets there and what it does when it isn’t sure." },
      { title: "Agree on what “working” means first.", description: "Pick one number, such as hours per quote, and measure it before and after. If it doesn’t move, you’ve found out cheaply." },
    ] },
    fit: { title: "For owners who’ve heard enough AI pitches.", description: "You’ll leave knowing what to try first, what to leave alone, and why.",
      bullets: ["We look at how the work gets done before we talk about tools.", "If a simple rule does the job, we’ll recommend the rule.", "We work remotely from Australia and Spain, and set meeting times that fit your day."] },
    faq: [
      { question: "What does an AI automation consultant do?", answer: "Looks at how work gets done, finds the jobs where AI would really help, and tests one with your own examples. You end up with a decision, not a report." },
      { question: "How much does it cost?", answer: "The first call is free. After that it depends on the job, so you approve the scope and the price in writing before any work starts." },
      { question: "Do you work with US companies?", answer: "Yes, remotely. We’re based in Australia and Spain, so part of your day overlaps with ours. We agree on meeting times up front." },
      { question: "Is our data used to train AI models?", answer: "No. For each job we agree what information the AI sees, where it is processed and who checks the result." },
      { question: "Will AI replace our people?", answer: "That isn’t what we look for. We look for repeated work that keeps good people from the job you hired them to do." },
    ],
  },

  "/solutions/invoice-bookkeeping": {
    hero: { title: "Catch the wrong invoice before you pay it.",
      description: "3-way match software for vendor invoices. It compares each invoice with the PO and what you received, and shows AP only what doesn’t agree." },
    statement: { title: "Your AP team can spot a bad invoice.", accent: "They just can’t read all of them." },
    tabs: { title: "From the AP inbox to ready to pay.", description: "Nothing is approved, sent or paid without a person.", items: [
      { title: "Stop keying invoices.", description: "Give vendors one address, or point us at a mailbox. PDFs, scans and photos are read line by line and wait for your team to check." },
      { title: "Pay for what showed up, at the price on the PO.", description: "Quantities and prices are checked against the purchase order and the goods you accepted. Set a tolerance so a few cents doesn’t hold up a payment." },
      { title: "Send the question, not just a rejection.", description: "When you dispute an invoice, an email with your reason is drafted for you to send. The history shows who did what, and when." },
      { title: "Hand your accounting system clean bills.", description: "Export approved invoices as one file. An invoice that’s already been exported doesn’t go twice." },
    ] },
    start: { title: "Start with your ten busiest vendors.", description: "They send most of the paper, and you already know what their invoices should look like." },
    fit: { title: "For AP teams that check every line by eye.", description: "It works best when POs and receipts are recorded somewhere, even if that’s another system.",
      bullets: ["Freight and fees that weren’t on the PO stand out on their own.", "The same invoice can’t be entered twice.", "It doesn’t send payments. Your accounting system or your bank does that."] },
    faq: [
      { question: "What is a 3-way match?", answer: "It compares three documents: the purchase order, the receiving record and the vendor’s invoice. If all three agree, you can approve the invoice. If they don’t, somebody should ask why." },
      { question: "What’s the difference between a 2-way and a 3-way match?", answer: "A 2-way match compares the invoice with the PO. A 3-way match also checks what you received, so you don’t pay for goods that never arrived." },
      { question: "What about freight and small price differences?", answer: "You set the tolerance. Anything within it moves on, and anything outside it waits for a person. Freight that wasn’t on the PO is flagged so you can decide." },
      { question: "Does it work with QuickBooks?", answer: "Approved invoices are exported as a file your accounting software can import. We check the format you need before you start. A direct connection is a separate piece of work." },
      { question: "Can it read scanned invoices?", answer: "Yes: PDFs, scans and photos. You see the original next to what was read, and you can correct any field." },
    ],
  },

  "/solutions/supplier-portal": {
    hero: { title: "Stop answering “did you get our invoice?”",
      description: "Supplier portal software for busy AP teams. Vendors check their invoices, see what’s missing and upload it, so they don’t have to email you." },
    statement: { title: "Good vendors pick good customers.", accent: "Be easy to work with." },
    tabs: { title: "Less chasing, both ways.", description: "They want to know about their money. You want their paperwork.", items: [
      { title: "Let the status answer the email.", description: "Vendors see whether an invoice arrived and where it stands. You decide whether they see a payment date." },
      { title: "Ask for the W-9 once, in the right place.", description: "Each vendor sees a list of what you still need: tax forms, certificates of insurance, material certs. When they upload one, it’s read and checked." },
      { title: "Replace the COI before it expires.", description: "Expiration dates are tracked, so vendors can send the new certificate before it holds up an order." },
    ] },
    fit: { title: "For AP teams with a crowded inbox.", description: "Worth it when you have a lot of regular vendors and a few of them write every day.",
      bullets: ["Vendors see their own invoices and nothing else.", "Built for your company, around the accounting system you already use.", "It doesn’t approve vendors for you. That decision stays in purchasing."] },
    faq: [
      { question: "What is a supplier portal?", answer: "A private site where the companies that sell to you check their invoices, see what you still need and upload documents. Many people call it a vendor portal. It’s the same thing." },
      { question: "Can we use it to onboard new vendors?", answer: "Yes. A new vendor gets a list of what you need, such as a W-9, proof of insurance and bank details, and you see who’s finished. Your team still approves them." },
      { question: "Is this an off-the-shelf product?", answer: "No. We build it for you, around your accounting system and the documents you ask for. You approve the scope and the price before we start." },
      { question: "Do we have to show payment dates?", answer: "No, that’s your call. Some companies only show “received” and “approved.”" },
      { question: "What if a vendor won’t use it?", answer: "They can keep emailing you. Even a handful of your busiest vendors using it will clear out a lot of messages." },
    ],
  },

  "/solutions/customer-portal": {
    hero: { title: "Your customer looks it up. Your phone stays quiet.",
      description: "Customer portal software for B2B companies. Customers check orders, find documents and send you what you need, day or night." },
    statement: { title: "Your team should call with good news.", accent: "Not to read out a tracking number." },
    tabs: { title: "Fewer “just checking in” calls.", description: "The same three questions, answered before anyone picks up the phone.", items: [
      { title: "Answer “where’s my order?” once.", description: "The answer comes from your own system and shows when it was last updated. Customers in another time zone don’t have to wait for you to open." },
      { title: "Get the document without the third reminder.", description: "Customers see what you’re waiting for and upload it there. You see who’s sent it and who hasn’t." },
      { title: "Show customers what you did for them.", description: "For service companies, each machine keeps its visits, reports and next due date in one place. It makes the renewal conversation easier." },
    ] },
    fit: { title: "For teams that take the same call all day.", description: "Manufacturers, distributors, service companies and firms that collect documents from clients.",
      bullets: ["Customers can read their information. They can’t change your records.", "Built for your company, around the systems you already use.", "Each extra system you connect is a separate piece of work."] },
    faq: [
      { question: "What is a B2B customer portal?", answer: "A private site where the companies that buy from you sign in to see their own orders, invoices and documents, and to send you information." },
      { question: "Is this an off-the-shelf product?", answer: "No. Your systems, your orders and your customers’ questions are your own, so we build each portal for one company. You approve the scope and the price before we start." },
      { question: "Does it work with our ERP?", answer: "That depends on how your ERP shares information. We check it first and tell you what’s possible before you spend anything." },
      { question: "Can one customer see another’s orders?", answer: "No. Each customer sees only their own records, and only the fields you choose." },
      { question: "Will customers actually use it?", answer: "They will if it’s faster than calling. That’s why we start with one question and a few customers. Some people will still call, and that’s fine." },
    ],
  },

  "/solutions/crm-manufacturers": {
    hero: { title: "The customer calls. Anyone can answer.",
      description: "A CRM for manufacturing companies. Every customer’s emails, quotes and jobs stay together, so the answer doesn’t depend on who’s at their desk." },
    statement: { title: "Your salespeople should be out with customers.", accent: "Not updating the CRM." },
    tabs: { title: "Keep every deal moving.", description: "See who needs a call today, what’s likely to close and who’s gone quiet.", items: [
      { title: "Know what next quarter looks like.", description: "Move deals through six stages, from first contact to won or lost. The forecast uses the values and dates your team already entered." },
      { title: "Never lose a deal because nobody called back.", description: "Set the next step while you’re still on the phone. Today’s follow-ups wait at the top of your list, linked to the customer." },
      { title: "Follow up on the whole trade show.", description: "Write a short series once and choose who gets it. It stops for anyone who replies, and people who opt out don’t hear from you again." },
      { title: "Describe the customer you want.", description: "Search for companies and decision makers in plain English. You see the cost before anything is imported." },
    ] },
    fit: { title: "For companies that quote before they sell.", description: "Industrial sales take plant visits, drawings and revised quotes. This CRM keeps going after the deal is won, into the job itself.",
      bullets: ["A quote is frozen once it’s sent. Changes become a new revision, so you know which price they accepted.", "Add your own fields for the details your industry cares about.", "Ask the AI chat about a lead before you call. It never sends anything on its own."] },
    faq: [
      { question: "What’s the best CRM for a manufacturing company?", answer: "One your salespeople will use. If you mostly need contact lists and email campaigns, a general CRM may be enough, and we’ll say so. If quotes, revisions and jobs matter as much as contacts, look for one that keeps them together." },
      { question: "How is a manufacturing CRM different?", answer: "A general CRM stops when the deal is won. Manufacturers also need the quote revisions, the customer’s PO and the job that follows. Here they share one record." },
      { question: "Can we bring our contacts from a spreadsheet or another CRM?", answer: "Yes. We go through your list with you and agree what’s worth bringing over." },
      { question: "Do emails show up in the CRM?", answer: "Emails sent and received through your ProcessSpark mailboxes appear on the contact, along with calls, meetings and status changes." },
      { question: "Does it work for distributors and contractors?", answer: "Yes. It suits anyone who visits, quotes and then has to deliver." },
    ],
  },

  "/solutions/employee-service-desk": {
    hero: { title: "Stop answering the same question every day.",
      description: "HR help desk software for teams that aren’t at a desk. People ask about PTO, pay and passwords, and get an answer from your own policies." },
    statement: { title: "Nobody minds being asked once.", accent: "It’s the fortieth time that hurts." },
    tabs: { title: "HR, IT and everything in between.", description: "People don’t know which department to ask. They shouldn’t have to.", items: [
      { title: "Give everyone the same correct answer.", description: "PTO, expenses and shift rules come from the policy you approved, including the differences between states and sites." },
      { title: "Fix the easy ones. Ticket the rest.", description: "Common steps are answered right away. Anything else becomes a ticket with the details already filled in." },
      { title: "Know when to step aside.", description: "Pay disputes, medical leave and anything sensitive go to a person you name. The assistant doesn’t try to handle them." },
    ] },
    fit: { title: "For companies where HR is one person.", description: "Especially if half your people work shifts, on a job site or out in a truck.",
      bullets: ["It works on a phone, at any hour.", "Every answer shows the policy it came from.", "It doesn’t give legal or medical advice, or make decisions about people."] },
    faq: [
      { question: "What is an HR help desk?", answer: "One place where employees ask about HR, pay and IT. Common questions are answered from your policies, and the rest go to the right person." },
      { question: "Can it handle different rules in different states?", answer: "Yes, if your policies spell them out. You tell it which policy applies to which site, and it answers from that one. It doesn’t work out state law for you." },
      { question: "Will it make up a policy?", answer: "It answers from the documents you approve and shows which one it used. If there isn’t one, it says so and passes the question on." },
      { question: "Can managers read what people ask?", answer: "You decide who can see questions, and employees should be told. Private topics can go to one named person only." },
      { question: "Can people ask in Spanish?", answer: "The platform runs in English and Spanish. We test Spanish questions against your own policies with you before anyone relies on the answers." },
    ],
  },

  "/solutions/health-safety": {
    hero: { title: "Spot it. Report it. Fix it before anyone gets hurt.",
      description: "Job hazard analysis software that people on site will use. JHAs, hazard reports and toolbox talks stay with the job, with every signature." },
    statement: { title: "Your crew sees the hazards first.", accent: "Make it easy to speak up." },
    tabs: { title: "Safety paperwork people will finish.", description: "Short forms, filled in where the work happens, by the person who was there.", items: [
      { title: "Make reporting easier than walking past.", description: "Say where it is, how serious it looks and what you did right away. Add a photo. The history shows every change until it’s closed." },
      { title: "Run the toolbox talk. Skip the write-up.", description: "Record the meeting once everyone taking part has agreed. The transcript is saved with the topics, the action items and the names." },
      { title: "Keep the JHA form your GC already accepts.", description: "Upload your blank paper form and turn it into a web form. Give a project its own version when the general contractor asks for one." },
    ] },
    start: { title: "Start with hazard reports.", description: "They take the least training and show you the most in the first month." },
    fit: { title: "For crews that move from site to site.", description: "Useful for contractors, maintenance crews and plants that need the safety paperwork to follow the job.",
      bullets: ["Works in the browser on a phone, tablet or computer.", "Each project keeps its own hazard reports, JHAs and talks.", "It doesn’t keep your OSHA 300 log or report injuries to OSHA."] },
    faq: [
      { question: "What is a job hazard analysis?", answer: "A JHA breaks a job into steps, lists what could go wrong at each one, and says how you’ll prevent it. Some companies call it a job safety analysis, or JSA." },
      { question: "Does OSHA require a JHA?", answer: "OSHA recommends them and publishes a guide. Some OSHA standards also require a hazard assessment in writing. What applies to you depends on the work, so check with a safety professional." },
      { question: "Is this an incident reporting system?", answer: "It records hazards before anyone gets hurt. You can turn your own incident form into a web form, but it doesn’t produce OSHA logs or send reports to OSHA." },
      { question: "Can we record a toolbox talk without telling people?", answer: "No. Everyone taking part has to accept first, and they can change their mind." },
      { question: "Will this make us OSHA compliant?", answer: "No software can do that by itself. It helps you keep complete, dated, signed records, so you can show what you did." },
    ],
  },

  "/solutions/production-tracking": {
    hero: { title: "Know where every job is, and what went into it.",
      description: "Production tracking software for shops that build to order. Operators scan at the bench, and a bad reading stops there, not at the customer." },
    statement: { title: "Your operators know the job.", accent: "Give them a screen that keeps up." },
    tabs: { title: "From purchase order to finished unit.", description: "One record follows the work, so nobody walks the floor to find out what’s late.", items: [
      { title: "Find out what’s missing before you start.", description: "Create jobs from an accepted order. The kitting list shows what you need and what’s in stock, and your team can request the rest." },
      { title: "Show each operator the next step.", description: "Operators sign in with a PIN and scan the unit. They see the work instructions, the parts to fit and the checks to record. That’s it." },
      { title: "Catch a bad reading at the bench.", description: "Set the limits for each check. A reading outside them holds the unit until a supervisor decides, and the reason stays on its record." },
      { title: "See which step costs you the most.", description: "Compare actual job cost with the standard, and see first-pass yield and scrap for each operation." },
    ] },
    start: { title: "Start with one product and one bench.", description: "Prove it on a job you know well before you take it across the floor." },
    fit: { title: "For job shops and small-batch assembly.", description: "A good fit if you build to order, have to prove what went into each unit, and still run on paper travelers or a whiteboard.",
      bullets: ["Track by serial number, by lot or by quantity.", "Changing a product starts a new revision. Jobs already running keep theirs.", "It doesn’t read your machines or schedule them. Your team records the work."] },
    faq: [
      { question: "What is production tracking software?", answer: "It records what happens to each job on the shop floor: which step it’s at, who did the work, which parts were used and which checks passed. You see progress without asking around." },
      { question: "Will it replace our paper travelers?", answer: "For the jobs you move onto it, yes. The steps, the sign-offs and the measurements that used to be on the traveler are recorded on a screen instead." },
      { question: "Is this an MES?", answer: "It covers the part of an MES that most small shops use: jobs, work instructions, checks and traceability. It doesn’t connect to machines or optimize schedules." },
      { question: "Can we trace a bad lot?", answer: "Yes. Look up a lot and you see every unit it went into, who built it and which checks it passed." },
      { question: "Can we keep our ERP?", answer: "Yes. Many teams start by tracking one product next to the system they have. We look at how the two should share data before you commit." },
    ],
  },
};

/** Puts the US wording into the shared page. */
export function withUsCopy(spec: SolutionPageSpec): SolutionPageSpec {
  const own = usCopy[spec.path];
  if (!own) return spec;
  return {
    ...spec,
    hero: { ...spec.hero, ...own.hero },
    statement: own.statement ?? spec.statement,
    tabs: own.tabs
      ? { title: own.tabs.title, description: own.tabs.description, items: spec.tabs.items.map((item, i) => ({ ...item, ...own.tabs!.items[i] })) }
      : spec.tabs,
    start: { ...spec.start, ...own.start },
    fit: { ...spec.fit, ...own.fit },
    faq: own.faq ?? spec.faq,
  };
}
