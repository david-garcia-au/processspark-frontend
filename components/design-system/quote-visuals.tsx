import { Calculator, Mail, Tags, UserRoundCheck, type LucideIcon } from "lucide-react";
import { Fragment, useId, type ReactNode } from "react";
import type { Locale } from "@/lib/i18n";
import { quotesDemo } from "@/lib/quotes-demo";
import { Portrait } from "./portrait";
import "./quote-visuals.css";
import { withUS } from "@/lib/i18n/us";

/** Both visuals tell the same story as the interactive quotation demo, so
 * every company, figure and answer comes from lib/quotes-demo.ts. */
const words = withUS({
  en: {
    from: "Tandrel Packaging",
    marks: ["40 stainless ball valves, DN50", "by 12 December", "pressure rating", "lead time", "best price"],
    draft: "Draft quote",
    answers: [["Pressure rating", "63 bar (PN63)"], ["Lead time", "3 business days"]],
    review: "Matt checks it, then sends it",
    labels: ["Quantity", "List price", "Discount", "Net price"],
    sources: [
      ["Anna’s email", "“We need 40 stainless ball valves, DN50”"],
      ["Price list 2026", "Item VS-BV50"],
      ["Tandrel’s terms", "Key account, 12% off list"],
      ["Your pricing rule", "Quantity × list price, less discount"],
    ],
    stock: "60 in stock, so delivery within 3 business days.",
    approval: "Nothing is sent until Matt approves it.",
    figure: "Worked example of a traceable quotation price",
  },
  es: {
    from: "Tandrel Packaging",
    marks: ["40 válvulas de bola de acero inoxidable DN50", "antes del 12 de diciembre", "presión nominal", "plazo de entrega", "mejor precio"],
    draft: "Borrador de oferta",
    answers: [["Presión nominal", "63 bar (PN63)"], ["Plazo de entrega", "3 días laborables"]],
    review: "Matt lo revisa y lo envía",
    labels: ["Cantidad", "Precio de tarifa", "Descuento", "Precio neto"],
    sources: [
      ["El correo de Anna", "«Necesitamos 40 válvulas de bola de acero inoxidable DN50»"],
      ["Tarifa 2026", "Artículo VS-BV50"],
      ["Condiciones de Tandrel", "Cuenta clave, 12 % de descuento"],
      ["Tu regla de precios", "Cantidad × tarifa, menos el descuento"],
    ],
    stock: "60 en stock: entrega en 3 días laborables.",
    approval: "No se envía nada hasta que Matt lo aprueba.",
    figure: "Ejemplo de cálculo de un precio de oferta rastreable",
  },
} as const, {
  from: "Tandrel Packaging",
  marks: ["40 válvulas esfera de inox DN50", "até 12 de dezembro", "pressão nominal", "prazo de entrega", "melhor preço"],
  draft: "Rascunho de orçamento",
  answers: [["Pressão nominal", "63 bar (PN63)"], ["Prazo de entrega", "3 dias úteis"]],
  review: "Matt confere e envia",
  labels: ["Quantidade", "Preço de tabela", "Desconto", "Preço líquido"],
  sources: [
    ["E-mail da Anna", "“Precisamos de 40 válvulas esfera de inox DN50”"],
    ["Tabela de 2026", "Item VS-BV50"],
    ["Condições da Tandrel", "Cliente estratégico, 12% sobre a tabela"],
    ["Sua regra de preço", "Quantidade × preço de tabela, menos o desconto"],
  ],
  stock: "60 em estoque, então a entrega sai em até 3 dias úteis.",
  approval: "Nada é enviado antes da aprovação do Matt.",
  figure: "Exemplo de cálculo de um preço de orçamento rastreável",
} as const);

function highlight(text: string, marks: readonly string[]): ReactNode {
  const found = marks.filter((mark) => text.includes(mark));
  if (!found.length) return text;
  const escaped = found.map((mark) => mark.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return text.split(new RegExp(`(${escaped.join("|")})`)).map((part, i) =>
    found.includes(part) ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>,
  );
}

/** The customer's words on top, the draft that answers them underneath. */
export function QuoteHeroVisual({ lang }: { lang: Locale }) {
  const demo = quotesDemo[lang];
  const w = words[lang];
  const { line, totals } = demo.draft;
  const total = totals[totals.length - 1];
  return (
    <div className="qv-hero">
      <div className="qv-paper qv-email">
        <p className="qv-email-head">
          <Mail size={18} aria-hidden="true" />
          <span><strong>{demo.customer.name}</strong>, {w.from}</span>
        </p>
        <p>{highlight(demo.email.body[1], w.marks)}</p>
        <p>{highlight(demo.email.body[2], w.marks)}</p>
      </div>
      <div className="qv-paper qv-draft">
        <p className="qv-draft-title">{w.draft}</p>
        <dl>
          <div><dt>{line.qty} × {line.item}</dt><dd>{line.net}</dd></div>
          {w.answers.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
          <div className="qv-total"><dt>{total.label}</dt><dd>{total.value}</dd></div>
        </dl>
        <p className="qv-review"><Portrait name="matt" />{w.review}</p>
      </div>
    </div>
  );
}

const sourceIcons: LucideIcon[] = [Mail, Tags, UserRoundCheck, Calculator];

/** A price written out as a sum, with each figure tied to its source. */
export function QuoteTrace({ lang, title, description, id }: {
  lang: Locale; title: string; description?: string; id?: string;
}) {
  const heading = useId();
  const w = words[lang];
  const { line } = quotesDemo[lang].draft;
  const figures = [line.qty, line.list, line.discount, line.net];
  const operators = ["", "×", "", "="];
  return (
    <section className="psds-section qv-trace" data-tone="light" id={id} aria-labelledby={heading}>
      <div className="psds-shell">
        <header className="psds-section-heading" data-split="true">
          <h2 id={heading}>{title}</h2>
          {description && <div className="psds-section-intro"><p className="psds-subheading">{description}</p></div>}
        </header>
        <figure className="qv-sheet" aria-label={w.figure}>
          <p className="qv-item">{line.item}</p>
          <dl className="qv-sum">
            {figures.map((figure, i) => {
              const Icon = sourceIcons[i];
              const [source, detail] = w.sources[i];
              return (
                <div className="qv-term" data-result={i === 3} key={w.labels[i]}>
                  <dt>{w.labels[i]}</dt>
                  <dd className="qv-figure">
                    {operators[i] && <span className="qv-operator" aria-hidden="true">{operators[i]}</span>}
                    {figure}
                  </dd>
                  <dd className="qv-source">
                    <Icon size={20} aria-hidden="true" />
                    <span><strong>{source}</strong>{detail}</span>
                  </dd>
                </div>
              );
            })}
          </dl>
          <figcaption>
            <span>{w.stock}</span>
            <span className="qv-review"><Portrait name="matt" />{w.approval}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** The same order leaving the warehouse, cropped to the pallet and truck. */
export function QuoteDispatchPhoto({ lang }: { lang: Locale }) {
  const photo = quotesDemo[lang].resultPhoto;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="qv-photo" src={photo.src} alt={photo.alt} width={1536} height={864} loading="lazy" />
  );
}
