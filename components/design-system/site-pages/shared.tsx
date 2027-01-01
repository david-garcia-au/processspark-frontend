import { useId, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { homepageContent } from "../homepage-content";
import { localized, serviceEntries, siteRoute, solutionGroups, type Entry } from "../architecture";
import { CTABanner, type Action, type Theme, type Tone } from "../sections";
import "./site-pages.css";

export type PageProps = { lang?: Locale; theme?: Theme };
export type Question = { question: string; answer: string };
export type Row = { id?: string; say: string; name: string; note?: string; path: string; more?: { label: string; path: string } };

/** "Book a call" plus one other action for the hero. */
export const heroActions = (lang: Locale, second: Action): Action[] => [homepageContent(lang).hero.actions[0], second];

const entries: Entry[] = [...solutionGroups.flatMap((group) => group.entries), ...serviceEntries];
/** The menu name of a page, so links read the same everywhere. */
export const pageName = (lang: Locale, path: string) => localized(lang, entries.find((entry) => entry.path === path)!.name);

export function PageSection({ title, description, tone = "light", id, children }: {
  title: string; description?: string; tone?: Tone; id?: string; children: ReactNode;
}) {
  const heading = useId();
  return (
    <section className="psds-section" data-tone={tone} id={id} aria-labelledby={heading}>
      <div className="psds-shell">
        <header className="psds-section-heading" data-split={!!description}>
          <h2 id={heading}>{title}</h2>
          {description && <div className="psds-section-intro"><p className="psds-subheading">{description}</p></div>}
        </header>
        {children}
      </div>
    </section>
  );
}

/** A directory in the customer's own words: what they say on the left, the
 * page that answers it on the right. */
export function SayingsIndex({ lang, groups }: { lang: Locale; groups: { title: string; rows: Row[] }[] }) {
  return (
    <div className="pg-says">
      {groups.map((group) => (
        <div className="pg-says-group" key={group.title}>
          <h3>{group.title}</h3>
          <ul>
            {group.rows.map((row) => (
              <li key={row.say} id={row.id}>
                <q>{row.say}</q>
                <div>
                  <a href={siteRoute(lang, row.path)}>{row.name}<ArrowRight size={18} aria-hidden="true" /></a>
                  {row.note && <p>{row.note}</p>}
                  {row.more && <a className="pg-more" href={siteRoute(lang, row.more.path)}>{row.more.label}</a>}
                </div>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function Statement({ lang, title, accent, description }: { lang: Locale; title: string; accent: string; description?: string }) {
  return <CTABanner title={title} accent={accent} description={description} id="discovery" actions={[homepageContent(lang).hero.actions[0]]} variant="statement" tone="light" />;
}
