import type { ArticleCopy, ArticleId } from "./articles";

/** Guides written for US readers. Any guide not listed here is the English one
 * in US spelling. */
export const usArticles: Partial<Record<ArticleId, ArticleCopy>> = {
  "digital-maintenance-inspections": {
    title: "Preventive maintenance checklist with example",
    seoTitle: "Preventive maintenance checklist with example",
    description: "A preventive maintenance checklist you can copy, a schedule for each item and a way to follow up every problem it finds.",
    category: "Equipment maintenance",
    intro:
      "Most preventive maintenance checklists get filled in. Fewer get read. A tech checks “yes” next to “any leaks?”, drops the form in a tray, and the pump fails three weeks later. The checklist did its job. Nobody picked up the other half. Below is an example you can copy for a pump, a schedule to go with it, and a way to make sure each problem lands on somebody’s list.",
    takeaway:
      "Keep the list short, ask questions with a clear yes or no, and give every problem an owner and a date. That last part prevents more breakdowns than adding ten more questions.",
    imageAlt: "A digital inspection form next to the record it creates",
    imageCaption: "An inspection form in ProcessSpark. The answers are saved as a record the office can follow up.",
    sections: [
      {
        heading: "Example: monthly checklist for a pump",
        paragraphs: [
          "This one suits a typical motor-driven centrifugal pump. Read the manufacturer’s manual before you use it, because the limits and the intervals for your model come first. Follow your lockout/tagout procedure for any step that puts hands near moving parts.",
        ],
        points: [
          "Any leaks at the seal, flanges or casing? Yes or no, with a photo if yes.",
          "Does it sound or feel different from last month?",
          "Discharge pressure: write the reading. Is it inside the normal range?",
          "Bearing temperature: write the reading. Is it inside the normal range?",
          "Is the oil at the right level, and does it look clean?",
          "Is the coupling guard in place and tight?",
          "Are the mounting bolts tight?",
          "Is the motor’s cooling path clear of dust and rags?",
          "Do the gauges read zero, or where they should, when the pump is off?",
          "Anything else you noticed? One sentence is plenty.",
        ],
      },
      {
        heading: "How often to check each item",
        paragraphs: [
          "A checklist with everything on it every day teaches people to check boxes without looking. Split it by how quickly each thing goes wrong. The schedule below is a starting point. Tighten it for equipment you can’t afford to lose, and relax it where nothing ever turns up.",
        ],
        points: [
          "Every shift: leaks, unusual noise, pressure at a glance.",
          "Weekly: oil level, guards, housekeeping around the machine.",
          "Monthly: the full list above, with readings written down.",
          "Quarterly: alignment, vibration if you measure it, and electrical connections by a qualified person.",
          "Yearly: the manufacturer’s full service, plus a look at which questions never caught anything.",
        ],
      },
      {
        heading: "Write questions a tired person can answer",
        paragraphs: [
          "“Check pump condition” means something different to everyone. “Any leaks at the seal?” doesn’t. Ask about one thing at a time, say what normal looks like, and leave room for a reading or a photo.",
          "Let people answer “couldn’t check” and say why. If the only choices are yes and no, a machine that was behind a stack of pallets gets a yes.",
        ],
      },
      {
        heading: "Give every problem an owner",
        paragraphs: [
          "This is where most programs break down. Decide in advance who gets told about a problem, how soon they need to look at it, and who can say it’s fixed. Three levels are enough for most shops.",
          "Keep the inspection attached to the repair. When a tech opens the work order, they should see the photo and the reading that started it, not a line that says “pump leaking.”",
        ],
        points: [
          "Stop now: someone could get hurt, or the machine is about to be damaged. Follow your site’s emergency procedure first and fill in the form later.",
          "Fix this week: it’ll get worse. Open a work order with a name and a date.",
          "Watch it: note the reading and compare it next month.",
        ],
      },
      {
        heading: "Move it off the clipboard",
        paragraphs: [
          "Paper works until you need to find something. On a phone, the machine, the date and the tech’s name fill themselves in from a QR code and a login. The photo is already attached. A problem can open a work order before the tech has walked to the next machine.",
          "Start with one checklist and three techs, including the one who hates forms. If it takes longer than paper, cut questions until it doesn’t. If you work in basements or remote sites, test the signal before you throw the clipboard away.",
        ],
      },
      {
        heading: "How to tell if it’s working",
        paragraphs: [
          "After three months, look at four numbers: how many checks were done on time, how many found something, how long those problems took to fix, and how many breakdowns you still had on that equipment.",
          "If the checks never find anything, they’re too easy or too frequent. If they find plenty and the breakdowns continue, the trouble is in the follow-up, not the checklist.",
        ],
      },
    ],
    checklist: [
      "Pick the equipment that costs you the most when it stops.",
      "Copy the limits from the manufacturer’s manual, not from memory.",
      "Ask the tech who does the work which questions are a waste of time.",
      "Agree who gets each problem, and how fast.",
      "Put a date in the calendar to review the list in three months.",
    ],
    solutionLabel: "See how work orders and checklists fit together",
    demoLabel: "Try the inspection demo",
    cta: "Bring us one checklist and the last problem it missed.",
  },
};
