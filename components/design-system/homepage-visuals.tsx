import { ArrowRight } from "lucide-react";
import { Fragment, useId } from "react";
import type { Locale } from "@/lib/i18n";
import { formsDemo } from "@/lib/forms-demo";
import { invoiceDemo } from "@/lib/invoice-demo";
import { quotesDemo } from "@/lib/quotes-demo";
import { Portrait, type PortraitName } from "./portrait";
import type { Action } from "./sections";
import "./homepage-visuals.css";

/** Three finished jobs, in the order the headline names them. Companies and
 * figures are the ones used in the interactive demos. */
export function HomeHeroVisual({ lang }: { lang: Locale }) {
  const es = lang === "es";
  const quote = quotesDemo[lang];
  const invoice = invoiceDemo[lang];
  const inspection = formsDemo[lang].office.newRow;
  const total = quote.draft.totals[quote.draft.totals.length - 1];
  const jobs: { who: PortraitName; title: string; result: string; next: string; alert?: boolean }[] = [
    {
      who: "matt", title: es ? `Oferta para ${quote.company}` : `Quote for ${quote.company}`,
      result: total.value,
      next: es ? "Preparada con tu tarifa. Matt la aprueba." : "Priced from your list. Matt approves it.",
    },
    {
      who: "marta", title: es ? "Factura de Dunvale Electrical" : "Invoice from Dunvale Electrical",
      result: invoice.detail.difference, alert: true,
      next: es ? "Retenida. Marta decide qué hacer." : "On hold. Marta decides what happens next.",
    },
    {
      who: "john", title: es ? `Inspección de la ${inspection.asset.toLowerCase().replace("tr-", "TR-")}` : `${inspection.asset} inspection`,
      result: es ? "Trabajo de reparación creado" : "Repair job raised",
      next: es ? "John la envía desde su tableta, sin papel." : "John sends it from his tablet. No paper.",
    },
  ];
  return (
    <ul className="hv-jobs">
      {jobs.map((job) => (
        <li key={job.who}>
          <Portrait name={job.who} />
          <div>
            <p>{job.title}</p>
            <p className="hv-result" data-alert={job.alert}>{job.result}</p>
            <p className="hv-next">{job.next}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

const INVOICES = 38;
/** Bottom row, so its line leads straight to the explanation. */
const FLAGGED = 29;

export function ExceptionField({ lang, title, description, action, id }: {
  lang: Locale; title: string; description: string; action: Action; id?: string;
}) {
  const heading = useId();
  const es = lang === "es";
  const demo = invoiceDemo[lang];
  const [, lights, callOut] = demo.detail.lines;
  return (
    <section className="psds-section hv-exceptions" data-tone="light" id={id} aria-labelledby={heading}>
      <div className="psds-shell">
        <header className="psds-section-heading" data-split="true">
          <h2 id={heading}>{title.split(/(?<=\.) /).map((sentence) => <Fragment key={sentence}><span>{sentence}</span>{" "}</Fragment>)}</h2>
          <div className="psds-section-intro"><p className="psds-subheading">{description}</p></div>
        </header>
        <div className="hv-field" role="img" aria-label={es ? "38 facturas, una de ellas señalada" : "38 invoices, one of them flagged"}>
          {Array.from({ length: INVOICES }, (_, i) => <span key={i} data-flagged={i === FLAGGED} />)}
        </div>
        <div className="hv-outcomes">
          <div>
            <h3>{es ? "37 coinciden con su pedido" : "37 match their purchase order"}</h3>
            <p>{es ? "Artículos, cantidades e importes cuadran. Pasan a aprobación sin que nadie los compare línea por línea." : "Items, quantities and totals agree. They move on to approval without anyone comparing them line by line."}</p>
            <a className="psds-text-link" href={action.href}>{action.label}<ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="hv-exception">
            <h3>{es ? "1 factura más de lo pedido" : "1 bills more than you ordered"}</h3>
            <dl>
              <div><dt>{lights.item}<span>{es ? "24 facturadas, 20 pedidas" : "24 billed, 20 ordered"}</span></dt><dd>{es ? "1.156,00 €" : "A$1,156.00"}</dd></div>
              <div><dt>{callOut.item}<span>{es ? "No estaba en el pedido" : "Not on the order"}</span></dt><dd>{es ? "450,00 €" : "A$450.00"}</dd></div>
            </dl>
            <p className="hv-owner"><Portrait name="marta" />{es ? "Marta retiene el pago y consulta al jefe de proyecto." : "Marta holds the payment and asks the project manager."}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export type SolutionGroup = { title: string; items: { title: string; description: string; href: string }[] };

/** The full solution directory, grouped by who does the work today. */
export function SolutionIndex({ title, description, groups, id }: {
  title: string; description: string; groups: SolutionGroup[]; id?: string;
}) {
  const heading = useId();
  return (
    <section className="psds-section" data-tone="light" id={id} aria-labelledby={heading}>
      <div className="psds-shell">
        <header className="psds-section-heading">
          <h2 id={heading}>{title}</h2>
          <p className="psds-subheading">{description}</p>
        </header>
        <div className="hv-index">
          {groups.map((group) => (
            <div className="hv-group" key={group.title}>
              <h3>{group.title}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item.title}>
                    <a href={item.href}>
                      <strong>{item.title}<ArrowRight size={18} aria-hidden="true" /></strong>
                      <span>{item.description}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Three ways to start, placed on a scale from the customer's team to ours. */
export function LeadScale({ title, description, items, id }: {
  title: string; description: string; items: { title: string; description?: string; scope: string }[]; id?: string;
}) {
  const heading = useId();
  return (
    <section className="psds-section" data-tone="light" id={id} aria-labelledby={heading}>
      <div className="psds-shell">
        <header className="psds-section-heading" data-center="true">
          <h2 id={heading}>{title}</h2>
          <p className="psds-subheading">{description}</p>
        </header>
        <ol className="hv-scale">
          {items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <p>{item.scope}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
