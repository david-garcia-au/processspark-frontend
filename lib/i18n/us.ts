import { toMX } from "./mx";

/**
 * American wording for the en-us version. English pages are written once, in
 * lib and components; this turns that text into US spelling, dates, money and
 * everyday terms. Pages with their own US copy add it on top (see docs/i18n.md).
 */
const months = "January|February|March|April|May|June|July|August|September|October|November|December";

/** Exact wording first: longer phrases before the words inside them. */
const phrases: [RegExp, string][] = [
  [/small and medium-sized enterprises \(SMEs\)/g, "small and mid-sized businesses (SMBs)"],
  [/\bSME(s?)\b/g, "SMB$1"],
  [/Partner Programme/g, "Partner Program"],
  [/\bnew starters\b/gi, "new hires"],
  [/\bnew starter\b/gi, "new hire"],
  [/\bon holiday\b/g, "on vacation"],
  [/\bdelivery dockets\b/gi, "delivery receipts"],
  [/sit it and sign off the practical/g, "take it and sign off on the hands-on assessment"],
  [/pass mark/g, "passing score"],
  [/\bfill in(?= (?:a |the )?(?:paper |web )?forms?\b| on a |and nobody|[.?])/gi, "fill out"],
  [/\bform(s?) to fill in\b/g, "form$1 to fill out"],
  [/\bpay run\b/g, "payroll run"],
  [/\bTicket raised\b/g, "Ticket opened"],
  [/\bjob (is )?raised\b/g, "job $1created"],
  [/\bRaise (a |the )/g, "Create $1"],
  [/\braise (a report|a defect)/g, "log $1"],
  [/order is ready to raise/g, "order is ready to issue"],
  [/\bcold stores\b/g, "cold storage facilities"],
  [/A\$/g, "$"],
  [/ \(ex GST\)/g, ""], [/\bex GST\b/g, "before tax"], [/\bplus GST\b/g, "plus sales tax"], [/\bGST\b/g, "Sales tax"],
  [new RegExp(`\\b(\\d{1,2}) or (\\d{1,2}) (${months})\\b`, "g"), "$3 $1 or $2"],
  [new RegExp(`\\b(\\d{1,2}) (${months}),? (20\\d\\d)\\b`, "g"), "$2 $1, $3"],
  [new RegExp(`\\b(\\d{1,2})( to |–|-)(\\d{1,2}) (${months})\\b`, "g"), "$4 $1$2$3"],
  [/\b(\d{1,2})( to |–|-)(\d{1,2}) (Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, "$4 $1$2$3"],
  [new RegExp(`\\b(\\d{1,2}) (${months})\\b`, "g"), "$2 $1"],
  [/\b(\d{1,2}) (Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\b/g, "$2 $1"],
];

const words: Record<string, string> = {
  galvanised: "galvanized", expiry: "expiration",
  bespoke: "custom", adviser: "advisor", advisers: "advisors", fitted: "installed",
  labour: "labor", colour: "color", colours: "colors", coloured: "colored", favour: "favor", favourite: "favorite", behaviour: "behavior", neighbour: "neighbor", honour: "honor", harbour: "harbor",
  centre: "center", centres: "centers", metre: "meter", metres: "meters", fibre: "fiber",
  catalogue: "catalog", catalogues: "catalogs", programme: "program", programmes: "programs", judgement: "judgment", grey: "gray", mould: "mold",
  aluminium: "aluminum", tyre: "tire", tyres: "tires", cheque: "check", cheques: "checks", storey: "story",
  licence: "license", licences: "licenses", practise: "practice", defence: "defense",
  analyse: "analyze", analysed: "analyzed", analysing: "analyzing",
  cancelled: "canceled", cancelling: "canceling", labelled: "labeled", labelling: "labeling", travelled: "traveled", travelling: "traveling", traveller: "traveler", travellers: "travelers", modelling: "modeling", signalled: "signaled", fuelled: "fueled",
  enquiry: "inquiry", enquiries: "inquiries", enquire: "inquire", whilst: "while", learnt: "learned", spelt: "spelled", towards: "toward",
  mum: "mom", spanner: "wrench", lorry: "truck", lorries: "trucks", postcode: "ZIP code", petrol: "gas",
  payslip: "pay stub", payslips: "pay stubs", handover: "handoff", handovers: "handoffs", fortnight: "two weeks",
  "non-conformance": "nonconformance", "non-conformances": "nonconformances", "non-conforming": "nonconforming",
  swms: "JHA", whs: "safety", tender: "bid", tenders: "bids", tendering: "bidding",
};

const casing = (from: string, to: string) =>
  from.length > 1 && from === from.toUpperCase() ? to.toUpperCase() : /^[A-Z]/.test(from) ? to[0].toUpperCase() + to.slice(1) : to;
const wordPattern = new RegExp(`\\b(${Object.keys(words).sort((a, b) => b.length - a.length).join("|")})\\b`, "gi");
const izePattern = /\b((?:un|re)?(?:digit|organ|optim|recogn|priorit|standard|categor|summar|custom|author|final|minim|maxim|central|special|real|util|visual|modern|apolog|critic|personal|normal|item|general|synchron|local|formal|capital))is(e|es|ed|ing|er|ers|ation|ations|ational|able)\b/gi;

/** Expressions that need more than a spelling change. */
const idioms: [RegExp, string][] = [
  [/\bsafe work method statements\b/gi, "job hazard analyses"], [/\bsafe work method statement\b/gi, "job hazard analysis"],
  [/\bmethod statements\b/gi, "job hazard analyses"], [/\bmethod statement\b/gi, "job hazard analysis"],
  [/\bdelivery notes\b/gi, "packing slips"], [/\bdelivery note\b/gi, "packing slip"],
  [/\bsite inductions\b/gi, "site orientations"], [/\bsite induction\b/gi, "site orientation"], [/\binductions\b/g, "orientations"], [/\bInductions?\b/g, "Orientation"], [/\binduction\b/g, "orientation"],
  [/\btick boxes\b/g, "checkboxes"], [/\bTick boxes\b/g, "Checkboxes"],
  [/\bannual leave\b/gi, "vacation"], [/\bleave requests\b/gi, "time-off requests"], [/\bleave request\b/gi, "time-off request"],
  [/\bleave policy\b/g, "PTO policy"], [/\bleave balance\b/g, "PTO balance"], [/\bLeave left\b/g, "Days left"],
  [/\bon holiday\b/g, "on vacation"], [/\bOn holiday\b/g, "On vacation"], [/\bfrom holiday\b/g, "from vacation"],
  [/\bsite call-out\b/gi, "site service call"], [/\bcall-outs\b/gi, "service calls"], [/\bcall-out\b/gi, "service call"],
  [/\bcar park\b/gi, "parking lot"], [/\bmobile phone\b/gi, "cell phone"],
  [/\bget round to\b/g, "get around to"], [/\bhalf past eight\b/g, "8:30"],
];

/** Sizes, readings and trade terms from the examples. */
const trade: [RegExp, string][] = [
  [/\b63 bar \(PN63\)/g, "1,000 psi"], [/\bDN50\b/g, "2-inch"], [/\bDN80\b/g, "3-inch"], [/\bDN100\b/g, "4-inch"], [/\bS275\b/g, "A36"],
  [/\b300 mm\b/g, "12-inch"], [/\b50 mm\b/g, "2-inch"], [/(\d) m × /g, "$1 ft × "],
  [/\b182 °C/g, "360 °F"], [/\b29 °C/g, "84 °F"], [/\b5 °C/g, "41 °F"], [/\b78 °C/g, "172 °F"], [/\b70 °C/g, "158 °F"],
  [/\b4\.1 bar\b/g, "59 psi"], [/\b5\.0 to 6\.5 bar\b/g, "73 to 94 psi"], [/\b6\.2 bar\b/g, "90 psi"], [/Pressure \*6\.2\*/g, "Pressure *90*"], [/\b7 bar\b/g, "100 psi"],
  [/\bin Madrid\b/g, "in Ohio"],
  [/L\. Tran, 3\/5/g, "L. Tran, 5/3"],
  [/\bprincipal contractor\b/g, "general contractor"], [/\bprogress claims\b/g, "progress billings"], [/\bprogress claim\b/g, "progress billing"],
  [/(\d%) retention\b/g, "$1 retainage"], [/\bpractical completion\b/g, "substantial completion"],
  [/\blifts\b(?=,)/g, "elevators"], [/\bLift (?=\d)/g, "Elevator "], [/\bvans\b/g, "trucks"], [/\bvan\b/g, "truck"],
  [/\bring the\b/g, "call the"], [/\bring them\b/g, "call them"], [/\bring Dave\b/g, "call Dave"], [/\bringing the\b/g, "calling the"], [/\bcustomer rings\b/g, "customer calls"],
  [/\bstraight away\b/g, "right away"], [/\boff sick\b/g, "out sick"], [/\bpublic holiday\b/g, "holiday"], [/\bis on leave\b/g, "is out this week"],
  [/\bpersonal leave \(carer['’]s\)/gi, "sick leave"], [/\bPersonal leave \(sick\)/g, "Sick leave"], [/\bpersonal leave\b/g, "sick leave"], [/\bPersonal leave\b/g, "Sick leave"],
  [/\bLeave policy\b/g, "PTO policy"], [/\bleave form\b/g, "time-off form"], [/\bapproves its leave\b/g, "approves its time off"],
  [/\b(about|Try) leave\b/g, "$1 time off"], [/\bJohn['’]s leave\b/g, "John’s request"], [/^Leave, /g, "Time off, "],
  [/\bStaff (get|ask|can|should)\b/g, "Employees $1"], [/\bstaff (ask|should)\b/g, "employees $1"],
];

/** American version of one piece of text. */
export function us(text: string): string {
  let out = text;
  for (const [from, to] of [...trade, ...phrases, ...idioms]) {
    out = from.flags.includes("i") ? out.replace(from, (match) => casing(match, to)) : out.replace(from, to);
  }
  return out
    .replace(wordPattern, (match) => casing(match, words[match.toLowerCase()]))
    .replace(izePattern, (_, stem: string, end: string) => `${stem}iz${end}`);
}

/** Ids, file names and addresses keep their spelling. */
const isCode = (text: string) => /^(\/|#|https?:|mailto:|[a-z][a-z0-9]*([-_.:/][a-z0-9-]+)*$)/.test(text) || /^\S+\.(webp|jpg|png|pdf|svg)$/.test(text);

/** Applies us() to every text inside plain data. React elements are left alone. */
export function toUS<T>(value: T): T {
  if (typeof value === "string") return (isCode(value) ? value : us(value)) as T;
  if (Array.isArray(value)) return value.map(toUS) as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype && !("$$typeof" in value)) {
    return Object.fromEntries(Object.entries(value).map(([key, entry]) => [key, toUS(entry)])) as T;
  }
  return value;
}

/** Adds the US version to content written in English and Spanish. It is worked
 * out the first time it is read, so other pages do not pay for it. */
export function withUS<E, S, P = E>(content: { en: E; es: S }, pt?: P): { en: E; "en-us": E; es: S; "es-mx": S; "pt-br": P } {
  let mexico: S | undefined;
  let cached: E | undefined;
  return { "pt-br": (pt ?? content.en) as P, en: content.en, es: content.es, get "es-mx"() { return (mexico ??= toMX(content.es)); }, get "en-us"() { return (cached ??= toUS(content.en)); } };
}
