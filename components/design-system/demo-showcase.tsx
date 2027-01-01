"use client";

import { isSpanish } from "@/lib/i18n/config";
import { lazy, Suspense, useId, useState } from "react";
import { ArrowRight, Play } from "lucide-react";
import { localePath, type Locale } from "@/lib/i18n";
import { allDemoIds, demoLabel, type DemoId } from "./demo-placement";

const DemoPlayer = lazy(() => import("./demo-player"));

/** One original, interactive player at a time. Switching workflows unmounts
 * the previous player, stopping playback, timers and progress. */
export function DemoShowcase({
  lang = "en", ids, title, description, id = "interactive-demos", libraryHref,
}: {
  lang?: Locale; ids: readonly DemoId[]; title?: string; description?: string; id?: string; libraryHref?: string;
}) {
  const es = isSpanish(lang);
  const headingId = useId();
  const available = [...new Set(ids)].filter((demo) => allDemoIds.includes(demo));
  const [selected, setSelected] = useState<DemoId | undefined>(available[0]);
  const active = selected && available.includes(selected) ? selected : available[0];
  if (!active) return null;
  return (
    <section id={id} className="psds-section psds-demo-showcase" data-tone="tint" aria-labelledby={headingId}>
      <div className="psds-shell">
        <header className="psds-section-heading" data-center="true">
          <h2 id={headingId}>{title ?? (lang === "pt-br" ? "Veja como funciona" : es ? "Míralo en acción." : "See it in action.")}</h2>
          <p className="psds-subheading">{description ?? (lang === "pt-br" ? "Acompanhe o processo do início ao fim." : es ? "Explora un proceso real paso a paso, desde la primera tarea hasta el resultado." : "Follow a real workflow step by step, from the first task to the outcome.")}</p>
        </header>
        <div className="psds-demo-inner">
          {available.length > 1 && (
            <div className="psds-demo-switch" role="group" aria-label={lang === "pt-br" ? "Escolha uma demonstração" : es ? "Elige una demostración" : "Choose a demonstration"}>
              {available.map((demo) => (
                <button key={demo} type="button" aria-pressed={active === demo} onClick={() => setSelected(demo)}>
                  <Play size={16} aria-hidden="true" />{demoLabel(lang, demo)}
                </button>
              ))}
            </div>
          )}
          <div className="psds-demo-player" aria-label={demoLabel(lang, active)} data-demo-id={active}>
            <Suspense fallback={<div className="psds-demo-loading" role="status">{lang === "pt-br" ? "Carregando demonstração…" : es ? "Cargando demostración…" : "Loading demonstration…"}</div>}>
              <DemoPlayer key={lang + ":" + active} id={active} lang={lang} />
            </Suspense>
          </div>
          <div className="psds-demo-footer">
            <a className="psds-text-link" href={libraryHref ?? localePath(lang, "/demos")}>
              {lang === "pt-br" ? "Ver todas as demonstrações" : es ? "Ver todas las demostraciones" : "Explore all demonstrations"}<ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
