import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { getDictionary } from "@/lib/i18n";
import { site } from "@/lib/site";
import { translator } from "../solution-pages/kit";
import { PageFrame } from "../page-frame";
import { Hero } from "../sections";
import type { PageProps } from "./shared";
import "./site-pages.css";

/** Legal text comes from the dictionary, unchanged. */
export function PrivacyPage({ lang = "en", theme }: PageProps) {
  return (
    <PageFrame lang={lang} theme={theme} page="privacy" path="/privacy" contact={false}>
      <PrivacyContent lang={lang} />
    </PageFrame>
  );
}

export function PrivacyContent({ lang = "en" }: PageProps) {
  const contents = lang === "pt-br" ? "Nesta página" : translator(lang)("On this page", "En esta página");
  const { privacyPage: page, footer } = getDictionary(lang);
  const { cookieTable: table } = page;
  return (
    <>
      <Hero variant="compact" tone="dark" title={page.heading} description={page.intro} />
      <div className="psds-section" data-tone="light">
        <div className="psds-shell pg-article">
          <aside>
            <nav aria-label={contents}>
              <h2>{contents}</h2>
              <ol>{page.sections.map((section) => <li key={section.id}><a href={`#privacy-${section.id}`}>{section.heading}</a></li>)}</ol>
            </nav>
            <p>{page.updatedLabel}: {page.updated}</p>
          </aside>
          <div className="pg-prose">
            {page.sections.map((section) => (
              <section key={section.id} id={`privacy-${section.id}`}>
                <h2>{section.heading}</h2>
                {section.paragraphs.map((text) => <p key={text}>{text}</p>)}
                {section.id === "cookies" && (
                  <>
                    <dl className="pg-cookies" aria-label={table.label}>
                      {table.rows.map((row) => (
                        <div key={row.name}><dt>{row.name}<span>{row.optional ? table.optional : table.necessary}</span></dt><dd>{row.purpose}<span>{table.columns.duration}: {row.duration}</span></dd></div>
                      ))}
                    </dl>
                    <CookieSettingsButton label={footer.cookieSettings} />
                  </>
                )}
                {section.id === "who" && <p>{page.contactLabel}: <a href={`mailto:${site.email}`}>{site.email}</a></p>}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
