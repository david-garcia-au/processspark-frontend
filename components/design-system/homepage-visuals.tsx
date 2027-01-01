import { ArrowRight } from "lucide-react";
import { Fragment, useId } from "react";
import type { Locale } from "@/lib/i18n";
import { formsDemo } from "@/lib/forms-demo";
import { invoiceDemo } from "@/lib/invoice-demo";
import { quotesDemo } from "@/lib/quotes-demo";
import { Portrait, type PortraitName } from "./portrait";
import type { Action } from "./sections";
import { translator } from "./solution-pages/kit";
import "./homepage-visuals.css";

/** Three finished jobs, in the order the headline names them. Companies and
 * figures are the ones used in the interactive demos. */
export function HomeHeroVisual({ lang }: { lang: Locale }) {
  const t = translator(lang);
  const quote = quotesDemo[lang];
  const invoice = invoiceDemo[lang];
  const inspection = formsDemo[lang].office.newRow;
  const total = quote.draft.totals[quote.draft.totals.length - 1];
  const jobs: { who: PortraitName; title: string; result: string; next: string; alert?: boolean }[] = [
    {
      who: "matt", title: lang === "pt-br" ? `Orçamento para ${quote.company}` : t(`Quote for ${quote.company}`, `Oferta para ${quote.company}`),
      result: total.value,
      next: lang === "pt-br" ? "Preço da tabela. Matt aprova." : t("Priced from your list. Matt approves it.", "Preparada con tu tarifa. Matt la aprueba."),
    },
    {
      who: "marta", title: lang === "pt-br" ? "Nota da Dunvale Electrical" : t("Invoice from Dunvale Electrical", "Factura de Dunvale Electrical"),
      result: invoice.detail.difference, alert: true,
      next: lang === "pt-br" ? "Retida para análise de Marta." : t("On hold. Marta decides what happens next.", "Retenida. Marta decide qué hacer."),
    },
    {
      who: "john", title: lang === "pt-br" ? `Inspeção da ${inspection.asset}` : t(`${inspection.asset} inspection`, `Inspección de la ${inspection.asset.toLowerCase().replace("tr-", "TR-")}`),
      result: lang === "pt-br" ? "Ordem de manutenção aberta" : t("Repair job raised", "Trabajo de reparación creado"),
      next: lang === "pt-br" ? "John envia pelo tablet, sem papel." : t("John sends it from his tablet. No paper.", "John la envía desde su tableta, sin papel."),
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
  const t = translator(lang);
  const demo = invoiceDemo[lang];
  const [, lights, callOut] = demo.detail.lines;
  return (
    <section className="psds-section hv-exceptions" data-tone="light" id={id} aria-labelledby={heading}>
      <div className="psds-shell">
        <header className="psds-section-heading" data-split="true">
          <h2 id={heading}>{title.split(/(?<=\.) /).map((sentence) => <Fragment key={sentence}><span>{sentence}</span>{" "}</Fragment>)}</h2>
          <div className="psds-section-intro"><p className="psds-subheading">{description}</p></div>
        </header>
        <div className="hv-field" role="img" aria-label={lang === "pt-br" ? "38 notas fiscais, uma sinalizada" : t("38 invoices, one of them flagged", "38 facturas, una de ellas señalada")}>
          {Array.from({ length: INVOICES }, (_, i) => <span key={i} data-flagged={i === FLAGGED} />)}
        </div>
        <div className="hv-outcomes">
          <div>
            <h3>{lang === "pt-br" ? "37 conferem com o pedido" : t("37 match their purchase order", "37 coinciden con su pedido")}</h3>
            <p>{lang === "pt-br" ? "Itens, quantidades e totais conferem. As notas seguem para aprovação sem conferência manual de cada linha." : t("Items, quantities and totals agree. They move on to approval without anyone comparing them line by line.", "Artículos, cantidades e importes cuadran. Pasan a aprobación sin que nadie los compare línea por línea.")}</p>
            <a className="psds-text-link" href={action.href}>{action.label}<ArrowRight size={16} aria-hidden="true" /></a>
          </div>
          <div className="hv-exception">
            <h3>{lang === "pt-br" ? "1 cobra mais do que foi pedido" : t("1 bills more than you ordered", "1 factura más de lo pedido")}</h3>
            <dl>
              <div><dt>{lights.item}<span>{lang === "pt-br" ? "24 cobradas, 20 pedidas" : t("24 billed, 20 ordered", "24 facturadas, 20 pedidas")}</span></dt><dd>{lang === "pt-br" ? "A$ 1.156,00" : t("A$1,156.00", "1.156,00 €")}</dd></div>
              <div><dt>{callOut.item}<span>{lang === "pt-br" ? "Fora do pedido" : t("Not on the order", "No estaba en el pedido")}</span></dt><dd>{lang === "pt-br" ? "A$ 450,00" : t("A$450.00", "450,00 €")}</dd></div>
            </dl>
            <p className="hv-owner"><Portrait name="marta" />{lang === "pt-br" ? "Marta suspende o pagamento e consulta o gerente do projeto." : t("Marta holds the payment and asks the project manager.", "Marta retiene el pago y consulta al jefe de proyecto.")}</p>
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
