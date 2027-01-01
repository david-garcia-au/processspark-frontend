"use client";

import { isSpanish } from "@/lib/i18n/config";
import { useState } from "react";
import { Clock3, ScanLine, ArrowRight } from "lucide-react";
import { Actions } from "./sections";
import { isUS, type Locale } from "@/lib/i18n/config";
import "./impact-split.css";

export type ImpactCopy = {
  leftTitle: string; leftBody: string; rightTitle: string;
  highlight: string; rightBody: string;
};

type Props = { lang: Locale; href: string } & (
  | { variant: "calculator"; activity: string; people?: number; maxPeople?: number }
  | { variant: "text"; copy: ImpactCopy }
);

export function ImpactSplit(props: Props) {
  const es = isSpanish(props.lang);
  const mexico = props.lang === "es-mx";
  const maxPeople = (props.variant === "calculator" && props.maxPeople) || 200;
  const [people, setPeople] = useState((props.variant === "calculator" && props.people) || 50);
  const [salary, setSalary] = useState(mexico ? "240000" : es ? "30000" : isUS(props.lang) ? "65000" : "80000");
  const [hours, setHours] = useState("1");
  const valid = salary !== "" && hours !== "" && +salary >= 0 && +salary <= 10000000 && +hours >= 0 && +hours <= 40;
  const money = new Intl.NumberFormat(mexico ? "es-MX" : es ? "es-ES" : isUS(props.lang) ? "en-US" : "en-AU", { style: "currency", currency: mexico ? "MXN" : es ? "EUR" : isUS(props.lang) ? "USD" : "AUD", maximumFractionDigits: 0 });
  const action = <Actions actions={[{ label: es ? "Reserva una llamada gratuita" : "Book a free discovery call", href: props.href }]} />;
  return <section className="psds-section psds-impact" data-mode={props.variant}>
    <div className="psds-shell">
      {props.variant === "calculator" ? <>
        <div className="impact-inputs">
          <label className="impact-count">
            <span>{es ? "Personas que realizan esta tarea" : "People doing this task"}</span>
            <output>{people}</output>
            <input type="range" min="0" max={maxPeople} value={people} onChange={e => setPeople(+e.target.value)} aria-label={es ? "Personas" : "People"} />
          </label>
          <div className="impact-scale" aria-hidden="true">{[0, .25, .5, .75, 1].map(n => <span key={n}>{Math.round(n * maxPeople)}</span>)}</div>
          <label>{mexico ? "Sueldo anual por persona (MXN)" : es ? "Salario medio anual por persona (EUR)" : `Average annual salary per person (${isUS(props.lang) ? "USD" : "AUD"})`}
            <input type="number" min="0" max="10000000" step="any" value={salary} onChange={e => setSalary(e.target.value)} />
          </label>
          <label>{es ? "Horas ahorradas por persona a la semana" : "Hours saved per person each week"}
            <input type="number" min="0" max="40" step="any" value={hours} onChange={e => setHours(e.target.value)} />
          </label>
        </div>
        <div className="impact-result">
          <Clock3 aria-hidden="true" />
          <h2>{es ? "¿Cuánto vale el tiempo que puedes recuperar?" : "What’s the time you could save worth?"}</h2>
          <div className="impact-value" aria-live="polite">{valid ? money.format(people * +salary * +hours / 40) : "—"} <small>{es ? "al año" : "per year"}</small></div>
          <p>{valid ? props.activity : es ? "Introduce un salario entre 0 y 10.000.000 y entre 0 y 40 horas." : "Enter a salary from 0 to 10,000,000 and between 0 and 40 hours."}</p>
          {action}
          <details><summary>{es ? "Cómo calculamos el valor" : "How we calculate this"}</summary>
            <p>{mexico ? "Personas × sueldo anual × horas semanales ahorradas ÷ 40. El cálculo supone una semana de 40 horas. Estima el valor del tiempo disponible, sin descontar costos de implementación ni licencias. No implica un ahorro en nómina." : es ? "Personas × salario anual × horas semanales ahorradas ÷ 40. Suponemos una jornada de 40 horas semanales. Es una estimación del valor del tiempo, sin descontar costes de implantación o licencias. No implica una reducción de nómina." : "People × annual salary × weekly hours saved ÷ 40. This assumes a 40-hour working week. It estimates the value of time freed up before software and implementation costs. Payroll may stay the same."}</p>
          </details>
        </div>
      </> : <>
        <div className="impact-inputs">
          <ScanLine aria-hidden="true" />
          <h2>{props.copy.leftTitle}</h2><p>{props.copy.leftBody}</p>
        </div>
        <div className="impact-result">
          <ArrowRight aria-hidden="true" />
          <h3>{props.copy.rightTitle} <span>{props.copy.highlight}</span></h3>
          <p>{props.copy.rightBody}</p>{action}
        </div>
      </>}
    </div>
  </section>;
}
