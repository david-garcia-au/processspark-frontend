import type { CSSProperties } from "react";
import { Check } from "lucide-react";
import { getDictionary, type Locale } from "@/lib/i18n";

/**
 * Home page trust panel. Describe the deployment and approval requirements
 * agreed with customers, without making unsupported security guarantees.
 */
const copy = {
  en: {
    heading: "Your business information,",
    headingAccent: "always under control.",
    cta: "Request a demo",
  },
  es: {
    heading: "Tu información empresarial,",
    headingAccent: "siempre bajo control.",
    cta: "Solicita una demo",
  },
} as const;

export function TrustPanel({ lang }: { lang: Locale }) {
  const c = copy[lang];
  const trust = getDictionary(lang).homePage.redesign.trust;
  return (
    <section className="shell home-trust" aria-labelledby="trust-title">
      <div className="trust">
        <h2 id="trust-title">
          {c.heading} <span className="spark-text">{c.headingAccent}</span>
        </h2>
        <div className="trust-cols">
          <section aria-labelledby="trust-security">
            <h3 id="trust-security">{trust.securityTitle}</h3>
            <p className="trust-sub">{trust.securityText}</p>
            <ul className="trust-checks">
              {trust.securityPoints.map((point, i) => (
                <li key={point} style={{ "--i": i } as CSSProperties}>
                  <Check size={16} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </section>
          <section aria-labelledby="trust-access">
            <h3 id="trust-access">{trust.accessTitle}</h3>
            <p className="trust-sub">{trust.accessText}</p>
            <ul className="trust-checks">
              {trust.accessPoints.map((point, i) => (
                <li key={point} style={{ "--i": i } as CSSProperties}>
                  <Check size={16} aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </section>
  );
}
