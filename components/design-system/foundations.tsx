import { isSpanish } from "@/lib/i18n/config";
import { Actions } from "./sections";
import { copy, type Lang } from "./examples";

export function FoundationPreview({ lang = "en" }: { lang?: Lang }) {
  const c = copy(lang);
  const es = isSpanish(lang);
  return (
    <div className="psds-section">
      <div className="psds-shell psds-type-specimens">
        <div className="psds-type-specimen">
          <p className="psds-small-label">H1 · 36–56 px · 650</p>
          <h1>{es ? "Título de página" : "Page heading"}</h1>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">H2 · 30–48 px · 650</p>
          <h2>{es ? "Título de sección" : "Section heading"}</h2>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">{es ? "Título destacado" : "Featured tab title"} · 24–32 px · 650</p>
          <h3 className="psds-feature-title">{es ? "Mejora tus procesos" : "Improve your processes"}</h3>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">H3 · 20–22 px · 650</p>
          <h3>{es ? "Título de tarjeta" : "Card heading"}</h3>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">{es ? "Subtítulo" : "Subheading"} · 16–18 px · 400</p>
          <p className="psds-subheading">{c.useCaseDescription}</p>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">{es ? "Texto" : "Body"} · 16 px · 400</p>
          <p>{c.homeDescription}</p>
        </div>
        <div className="psds-type-specimen">
          <p className="psds-small-label">{es ? "Etiqueta pequeña" : "Small label"} · 14 px · 650</p>
          <p className="psds-small-label">{c.contactLabels.email}</p>
        </div>
        <div>
          <p className="psds-small-label">CTA · 15 px · 650</p>
          <Actions actions={c.actions} />
        </div>
        <div className="psds-type-dark" data-tone="dark">
          <h2>{c.ctaTitle}</h2>
          <p className="psds-subheading">{c.ctaDescription}</p>
          <Actions actions={c.actions} dark />
        </div>
      </div>
    </div>
  );
}
