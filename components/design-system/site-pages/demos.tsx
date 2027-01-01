"use client";

import { isSpanish } from "@/lib/i18n/config";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { allDemoIds, demoLabel, type DemoId } from "../demo-placement";

const DemoPlayer = lazy(() => import("../demo-player"));

const groups: { name: [string, string, string]; ids: DemoId[] }[] = [
  { name: ["Sales", "Ventas", "Vendas"],  ids: ["quotes", "crm-lead-to-project", "crm-social"] },
  { name: ["Finance and purchasing", "Finanzas y compras", "Finanças e compras"],  ids: ["invoices", "crm-purchase-to-invoice", "contracts"] },
  { name: ["Factory and service", "Fábrica y servicio", "Fábrica e manutenção"],  ids: ["crm-workstation-traceability", "non-conformance", "inspection-form", "manuals", "maintenance-data"] },
  { name: ["People and safety", "Personas y seguridad", "Pessoas e segurança"],  ids: ["service-desk", "crm-leave", "crm-training-qualified", "crm-risk-notice"] },
];

/** Every demo, one player at a time. /demos#quotes opens that demo. */
export function DemoLibrary({ lang }: { lang: Locale }) {
  const es = isSpanish(lang);
  const [active, setActive] = useState<DemoId>("quotes");
  const player = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1) as DemoId;
      if (!allDemoIds.includes(id)) return;
      setActive(id);
      player.current?.scrollIntoView({ block: "start" });
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);
  const choose = (id: DemoId) => {
    setActive(id);
    window.history.replaceState(null, "", "#" + id);
    if (window.matchMedia("(max-width: 1000px)").matches) player.current?.scrollIntoView({ block: "start" });
  };
  return (
    <div className="pg-demos">
      <div className="pg-demo-list">
        {groups.map((group) => (
          <div key={group.name[0]} role="group" aria-label={group.name[lang === "pt-br" ? 2 : es ? 1 : 0]}>
            <h3>{group.name[lang === "pt-br" ? 2 : es ? 1 : 0]}</h3>
            {group.ids.map((id) => <button key={id} type="button" aria-pressed={active === id} onClick={() => choose(id)}>{demoLabel(lang, id)}</button>)}
          </div>
        ))}
      </div>
      <div className="pg-demo-player psds-demo-player" ref={player} aria-label={demoLabel(lang, active)} data-demo-id={active}>
        <Suspense fallback={<div className="psds-demo-loading" role="status">{lang === "pt-br" ? "Carregando demonstração…" : es ? "Cargando demostración…" : "Loading demonstration…"}</div>}>
          <DemoPlayer key={lang + ":" + active} id={active} lang={lang} />
        </Suspense>
      </div>
    </div>
  );
}
