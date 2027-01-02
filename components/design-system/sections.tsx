"use client";

import { useEffect, useId, useState, type ReactNode, type FormEvent } from "react";
import { ArrowUpRight, ArrowRight, Check, ChevronDown, Plus, Minus } from "lucide-react";
import "./design-system.css";
import {
  ProductIllustration,
  IndustryIllustration,
  type IndustryIllustrationData,
  IllustrationOverview,
  IllustrationDetailCard,
  IllustrationSourceCard,
  IllustrationOutcomeCard,
  type IllustrationOverviewData,
  type IllustrationScene,
} from "./product-illustration";

export type Theme = "processspark" | "industrial" | "services";
export type Tone = "light" | "tint" | "wash" | "dark";
export type BackgroundPreset = "brand" | "cool" | "warm" | "neutral";
export type IllustrationGradient = "blue" | "navy" | "peach" | "blue-navy" | "peach-blue" | "navy-blue" | "soft-navy" | "blue-grey";
export type Action = { label: string; href: string };
export type ImageAsset = { src: string; alt: string; caption?: string; fit?: "cover" | "contain"; background?: "illustration"; gradient?: IllustrationGradient };
export type CardItem = {
  id?: string;
  title: string;
  description?: string;
  bullets?: string[];
  link?: Action;
  /** EditorialList only: show the link as a button at the bottom of the card. */
  linkAsButton?: "primary" | "secondary";
  image?: ImageAsset;
  icon?: ReactNode;
  illustration?: IllustrationScene;
  /** Page-specific composition for media-first cards. */
  visual?: ReactNode;
  industryIllustration?: IndustryIllustrationData;
  responsibilities?: { label: string; owner: string; tone?: "team" | "processspark" | "shared" }[];
  backgroundPreset?: BackgroundPreset;
  subtitle?: string;
  photoPosition?: string;
};
type SectionBase = {
  title: string;
  description?: string;
  tone?: Tone;
  id?: string;
};

export function DesignTheme({
  theme = "processspark",
  children,
  lang = "en",
}: {
  theme?: Theme;
  children: ReactNode;
  lang?: string;
}) {
  return (
    <div className="psds" data-theme={theme} lang={lang}>
      {children}
    </div>
  );
}

export function Actions({
  actions = [],
  dark = false,
  center = false,
}: {
  actions?: Action[];
  dark?: boolean;
  center?: boolean;
}) {
  return actions.length ? (
    <div className="psds-actions" data-center={center} data-dark={dark}>
      {actions.map((action, index) => (
        <a
          className="psds-button"
          data-secondary={index > 0}
          href={action.href}
          key={action.href + action.label}
        >
          {action.label}
          {index === 0 && <ArrowUpRight size={17} aria-hidden="true" />}
        </a>
      ))}
    </div>
  ) : null;
}

function Section({
  title,
  description,
  tone = "light",
  id,
  children,
  center = false,
  accent,
  splitHeading = false,
  introParagraphs = [],
}: SectionBase & { children: ReactNode; center?: boolean; accent?: string; splitHeading?: boolean; introParagraphs?: string[] }) {
  const label = useId();
  return (
    <section
      className="psds-section"
      data-tone={tone}
      id={id}
      aria-labelledby={label}
    >
      <div className="psds-shell">
        <header className="psds-section-heading" data-center={center} data-split={splitHeading}>
          <h2 id={label}>{title}</h2>
          {splitHeading ? (
            (description || introParagraphs.length > 0) && (
              <div className="psds-section-intro">
                {description && <p className="psds-subheading">{description}</p>}
                {introParagraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            )
          ) : (
            <>
              {accent && <p className="psds-cta-accent">{accent}</p>}
              {description && <p className="psds-subheading">{description}</p>}
            </>
          )}
        </header>
        {children}
      </div>
    </section>
  );
}

export function ProductVisual({ image }: { image: ImageAsset }) {
  return (
    <figure className="psds-visual" data-fit={image.fit ?? "cover"} data-visual-background={image.background} data-illustration-gradient={image.gradient}>
      {/* A regular image keeps reusable components independent of Next.js. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image.src}
        alt={image.alt}
        width={960}
        height={640}
        loading="lazy"
      />
      {image.caption && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

export function Hero({
  title,
  description,
  accent,
  actions,
  image,
  illustration,
  overview,
  visual,
  visualGradient,
  tone = "dark",
  variant = "wide",
  id,
}: SectionBase & {
  accent?: string;
  actions?: Action[];
  image?: ImageAsset;
  illustration?: IllustrationScene;
  overview?: IllustrationOverviewData;
  /** Page-specific composition, used instead of an image or preset scene. */
  visual?: ReactNode;
  visualGradient?: IllustrationGradient;
  variant?: "wide" | "contained" | "compact" | "gradient";
}) {
  const content = (
    <>
      <div>
        <h1>{title}</h1>
        {accent && <p className="psds-payoff">{accent}</p>}
        {description && <p className="psds-lead psds-subheading">{description}</p>}
        <Actions actions={actions} dark={tone === "dark"} />
      </div>
      {visual ? visual : overview ? (
        <IllustrationOverview {...overview} />
      ) : illustration ? (
        <ProductIllustration scene={illustration} />
      ) : (
        image && <ProductVisual image={image} />
      )}
    </>
  );
  const single = !image && !illustration && !overview && !visual;
  return (
    <section className="psds-hero" data-tone={variant === "gradient" ? undefined : tone} data-variant={variant} data-overview={!!overview} data-illustration-gradient={visualGradient} id={id}>
      {variant === "gradient" ? (
        <div className="psds-shell">
          <div className="psds-gradient-panel psds-split" data-tone={tone} data-single={single}>
            {content}
          </div>
        </div>
      ) : (
        <div className="psds-shell psds-split" data-single={single}>{content}</div>
      )}
    </section>
  );
}

export function FeatureShowcase({
  title,
  description,
  image,
  illustration,
  visual,
  bullets,
  items,
  actions,
  reverse = false,
  tone = "light",
  id,
}: SectionBase & {
  image?: ImageAsset;
  illustration?: IllustrationScene;
  visual?: ReactNode;
  bullets?: string[];
  items?: CardItem[];
  actions?: Action[];
  reverse?: boolean;
}) {
  const label = useId();
  return (
    <section
      className="psds-section"
      id={id}
      data-tone={tone}
      aria-labelledby={label}
    >
      <div className="psds-shell psds-split" data-reverse={reverse}>
        <div className="psds-feature-copy">
          <h2 id={label}>{title}</h2>
          {description && <p className="psds-subheading">{description}</p>}
          {!!bullets?.length && (
            <ul className="psds-checks">
              {bullets.map((b) => (
                <li key={b}>
                  <Check size={18} aria-hidden="true" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          )}
          {!!items?.length && (
            <div className="psds-mini-grid">
              {items.map((i) => (
                <div key={i.title}>
                  {i.icon && (
                    <span className="psds-feature-icon">{i.icon}</span>
                  )}
                  <h3>{i.title}</h3>
                  <p>{i.description}</p>
                </div>
              ))}
            </div>
          )}
          <Actions actions={actions} dark={tone === "dark"} />
        </div>
        {visual ? visual : illustration ? (
          <ProductIllustration scene={illustration} />
        ) : (
          image && <ProductVisual image={image} />
        )}
      </div>
    </section>
  );
}

export type ShowcaseTab = {
  id?: string;
  bullets?: string[];
  label: string;
  title: string;
  description: string;
  image?: ImageAsset;
  illustration?: IllustrationScene;
  /** Page-specific composition, used instead of an image or preset scene. */
  visual?: ReactNode;
  photo?: ImageAsset;
  gradient?: IllustrationGradient;
  gradientDirection?: "reverse" | "vertical";
  actions?: Action[];
};
export function TabbedShowcase({
  title,
  description,
  tabs,
  variant = "standard",
  tone = "light",
  visualBackground = "soft",
  id,
}: SectionBase & {
  tabs: ShowcaseTab[];
  variant?: "standard" | "pill" | "context";
  visualBackground?: "soft" | "vivid" | "varied";
}) {
  const [selected, setSelected] = useState(0);
  const uid = useId();
  // Optional stable panel IDs preserve links to capabilities inside a tabbed section.
  useEffect(() => {
    const selectFromHash = () => {
      const index = tabs.findIndex(tab => tab.id && "#" + tab.id === window.location.hash);
      if (index !== -1) setSelected(index);
    };
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, [tabs]);
  const idx = Math.min(selected, tabs.length - 1);
  const active = tabs[idx];
  if (!active) return null;
  return (
    <Section title={title} description={description} tone={tone} id={id} center>
      <div
        className="psds-tabs"
        data-variant={variant}
        role="tablist"
        aria-label={title}
      >
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={uid + "tab" + i}
            aria-controls={t.id ?? uid + "panel" + i}
            aria-selected={i === idx}
            tabIndex={i === idx ? 0 : -1}
            onClick={() => setSelected(i)}
            onKeyDown={(e) => {
              let next: number | undefined;
              if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
              if (e.key === "ArrowLeft")
                next = (i + tabs.length - 1) % tabs.length;
              if (e.key === "Home") next = 0;
              if (e.key === "End") next = tabs.length - 1;
              if (next !== undefined) {
                e.preventDefault();
                setSelected(next);
                document.getElementById(uid + "tab" + next)?.focus();
              }
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="psds-tab-stage" data-variant={variant}>
        {tabs.map((tab, i) => {
          const selected = i === idx;
          // Inactive panels participate in sizing but are visually and
          // interactively hidden, so the section never jumps between tabs.
          return (
            <div
              className="psds-split psds-tab-panel"
              data-variant={variant}
              data-active={selected}
              role="tabpanel"
              id={tab.id ?? uid + "panel" + i}
              aria-labelledby={uid + "tab" + i}
              aria-hidden={!selected}
              inert={!selected}
              tabIndex={selected ? 0 : -1}
              key={tab.label}
            >
              <div className="psds-tab-copy">
                <h3 className="psds-feature-title">{tab.title}</h3>
                <p>{tab.description}</p>
                {!!tab.bullets?.length && <ul className="psds-checks">{tab.bullets.map(b => <li key={b}><Check size={18} aria-hidden="true" /><span>{b}</span></li>)}</ul>}
                <Actions actions={tab.actions} />
              </div>
              {(tab.visual || tab.illustration || tab.image) && (
                <div className="psds-tab-visual" data-background={visualBackground} data-illustration-gradient={visualBackground === "varied" ? tab.gradient : undefined} data-illustration-direction={visualBackground === "varied" ? tab.gradientDirection : undefined}>
                  {tab.visual ? tab.visual : tab.illustration ? (
                    <ProductIllustration scene={tab.illustration} photo={tab.photo} />
                  ) : tab.image && (
                    <ProductVisual image={tab.image} />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Section>
  );
}

export function ContentGrid({
  title,
  description,
  items,
  columns = 3,
  tone = "tint",
  id,
  showLinks = true,
  variant = "standard",
  cardAccent = "gradient",
}: SectionBase & {
  items: CardItem[];
  columns?: 2 | 3 | 4;
  showLinks?: boolean;
  variant?: "standard" | "compact";
  cardAccent?: "gradient" | "none";
}) {
  return (
    <Section title={title} description={description} tone={tone} id={id}>
      <div className="psds-grid" data-columns={columns} data-variant={variant} data-card-accent={cardAccent}>
        {items.map((i) => (
          <article className="psds-card" id={i.id} key={i.title}>
            {i.icon && <span className="psds-icon">{i.icon}</span>}
            <h3>{i.title}</h3>
            {i.description && <p>{i.description}</p>}
            {!!i.bullets?.length && <ul className="psds-checks">{i.bullets.map(b => <li key={b}><Check size={18} aria-hidden="true" /><span>{b}</span></li>)}</ul>}
            {showLinks && i.link && (
              <a className="psds-text-link" href={i.link.href}>
                {i.link.label}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}

/** Flat sections for content that does not need the visual weight of a card. */
export function EditorialList({
  title, description, items, id, tone = "light", layout = "rows", columns = 3,
}: SectionBase & { items: CardItem[]; layout?: "rows" | "columns" | "navigation"; columns?: 1 | 2 | 3 | 4 }) {
  return (
    <Section title={title} description={description} id={id} tone={tone}>
      <ul className="psds-editorial-list" data-layout={layout} data-columns={columns}>
        {items.map(item => (
          <li key={item.title} id={item.id} className="psds-editorial-item">
            {layout === "navigation" && item.link ? (
              <a className="psds-editorial-nav-link" href={item.link.href}>
                {item.icon && <span className="psds-editorial-icon">{item.icon}</span>}
                <span>{item.title}</span><ArrowRight size={19} aria-hidden="true" />
              </a>
            ) : (
              <>
                <h3>{item.title}</h3>
                {(item.description || !!item.bullets?.length) && <div className="psds-editorial-body">
                  {item.description && <p>{item.description}</p>}
                  {!!item.bullets?.length && <ul className="psds-checks">{item.bullets.map(b => <li key={b}><Check size={18} aria-hidden="true" /><span>{b}</span></li>)}</ul>}
                </div>}
                {item.link && (item.linkAsButton
                  ? <a className="psds-button psds-card-button" data-secondary={item.linkAsButton === "secondary"} href={item.link.href}>{item.link.label}{item.linkAsButton === "primary" && <ArrowUpRight size={17} aria-hidden="true" />}</a>
                  : <a className="psds-text-link" href={item.link.href}>{item.link.label}<ArrowRight size={16} aria-hidden="true" /></a>)}
              </>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}

/** Expandable contextual photo card. The image is never used as evidence of a real employee or customer. */
function PhotoOverlayCard({ item }: { item: CardItem }) {
  const [expanded, setExpanded] = useState(false);
  const uid = useId();
  const hasDetails = !!(item.description || item.link);
  return (
    <article className="psds-card psds-photo-card">
      <div className="psds-photo-cover">
        {item.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={item.image.src} alt={item.image.alt} loading="lazy" style={{ objectPosition: item.photoPosition ?? "center" }} />
        )}
        <div className="psds-photo-label">
          <h3 id={uid + "-title"}>{item.title}</h3>
          {item.subtitle && <p>{item.subtitle}</p>}
        </div>
        {hasDetails && (
          <button type="button" className="psds-photo-toggle" aria-expanded={expanded} aria-controls={uid + "-details"} aria-labelledby={uid + "-title"} onClick={() => setExpanded(!expanded)}>
            {expanded ? <Minus size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
          </button>
        )}
      </div>
      {hasDetails && (
        <div className="psds-photo-details" id={uid + "-details"} hidden={!expanded}>
          {item.description && <p>{item.description}</p>}
          {item.link && <a className="psds-text-link" href={item.link.href}>{item.link.label}<ArrowRight size={16} aria-hidden="true" /></a>}
        </div>
      )}
    </article>
  );
}

export function VisualCards({
  title,
  description,
  items,
  columns = 3,
  tone = "light",
  id,
  variant = "image-first",
  cardAccent = variant === "image-first" || variant === "media-first" || variant === "photo-overlay" ? "none" : "gradient",
  actions,
  introParagraphs,
}: SectionBase & {
  items: CardItem[];
  columns?: 2 | 3 | 4;
  variant?: "image-first" | "copy-first" | "illustrated" | "editorial" | "media-first" | "photo-overlay" | "service-options";
  cardAccent?: "gradient" | "none";
  actions?: Action[];
  introParagraphs?: string[];
}) {
  return (
    <Section
      title={title}
      description={description}
      tone={tone}
      id={id}
      center={variant !== "image-first" && variant !== "photo-overlay"}
      splitHeading={variant === "photo-overlay"}
      introParagraphs={introParagraphs}
    >
      <div className="psds-grid" data-columns={columns} data-variant={variant} data-card-accent={cardAccent}>
        {items.map((i) => variant === "photo-overlay" ? (
          <PhotoOverlayCard item={i} key={i.title} />
        ) : (
          <article className="psds-card psds-image-card" key={i.title}>
            {variant === "image-first" &&
              (i.industryIllustration ? <IndustryIllustration {...i.industryIllustration} /> : i.illustration ? (
                <ProductIllustration scene={i.illustration} compact />
              ) : (
                i.image && <ProductVisual image={i.image} />
              ))}
            {variant === "media-first" && (i.visual || i.illustration || i.image) && (
              <div className="psds-card-media" data-background={i.backgroundPreset ?? "brand"}>
                {i.visual ? i.visual : i.illustration ? (
                  <div className="psds-card-media-composition">
                    <IllustrationDetailCard {...i.illustration.panel} />
                    <IllustrationOutcomeCard {...i.illustration.outcome} />
                  </div>
                ) : i.image && <ProductVisual image={i.image} />}
              </div>
            )}
            <div className="psds-card-body">
              <h3>{i.title}</h3>
              {i.description && <p>{i.description}</p>}
              {i.link && (
                variant === "media-first" ? (
                  <a className="psds-card-arrow" href={i.link.href} aria-label={i.link.label + ": " + i.title}>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                ) : (
                  <a className="psds-text-link" href={i.link.href}>
                    {i.link.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                )
              )}
            </div>
            {variant === "service-options" && i.responsibilities?.length ? (
              <dl className="psds-responsibilities">
                {i.responsibilities.map((row) => (
                  <div key={row.label}>
                    <dt>{row.label}</dt>
                    <dd data-owner={row.tone ?? "team"}>{row.owner}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
            {variant !== "image-first" && variant !== "media-first" && variant !== "service-options" && (i.illustration || i.image) && (
              <div className="psds-card-visual">
                {i.illustration ? (
                  variant === "editorial" ? (
                    <div className="psds-editorial-fragment">
                      <IllustrationDetailCard {...i.illustration.panel} />
                    </div>
                  ) : <ProductIllustration scene={i.illustration} compact />
                ) : i.image && <ProductVisual image={i.image} />}
              </div>
            )}
          </article>
        ))}
      </div>
      <Actions actions={actions} center />
    </Section>
  );
}

export function CTABanner({
  title,
  description,
  accent,
  actions,
  variant = "standard",
  tone = variant === "background" || variant === "statement" ? "light" : "dark",
  id,
  illustration,
  backgroundPreset = "brand",
}: SectionBase & {
  accent?: string;
  actions: Action[];
  illustration?: IllustrationScene;
  variant?: "standard" | "background" | "statement";
  backgroundPreset?: BackgroundPreset;
}) {
  const label = useId();
  if (variant === "statement")
    return (
      <section className="psds-section" data-tone={tone} data-cta-variant="statement" id={id} aria-labelledby={label}>
        <div className="psds-shell">
          <div className="psds-statement">
            <h2 id={label}>
              {title}
              {accent && <>{" "}<span className="psds-statement-accent">{accent}</span></>}
            </h2>
            {description && <p className="psds-subheading">{description}</p>}
            <Actions actions={actions} dark={tone === "dark"} center />
          </div>
        </div>
      </section>
    );
  if (variant === "background")
    return (
      <section className="psds-section" id={id} aria-labelledby={label}>
        <div className="psds-shell">
          <div className="psds-cta-background" data-background={backgroundPreset} data-artwork={!!illustration} data-tone={tone}>
            <div className="psds-cta-copy">
              <h2 id={label}>{title}</h2>
              {accent && <p className="psds-cta-accent">{accent}</p>}
              {description && <p className="psds-subheading">{description}</p>}
              <Actions actions={actions} dark={tone === "dark"} center />
            </div>
            {illustration && (
              <div className="psds-cta-artwork" aria-hidden="true">
                <div className="psds-cta-artwork-composition">
                  <IllustrationSourceCard {...illustration.source} />
                  <IllustrationDetailCard {...illustration.panel} />
                  <IllustrationOutcomeCard {...illustration.outcome} />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  if (illustration)
    return (
      <section className="psds-section" id={id} aria-labelledby={label}>
        <div className="psds-shell">
          <div className="psds-cta-illustrated psds-split" data-tone={tone}>
            <div>
              <h2 id={label}>{title}</h2>
              {description && <p className="psds-subheading">{description}</p>}
              <Actions actions={actions} dark={tone === "dark"} />
            </div>
            <ProductIllustration scene={illustration} />
          </div>
        </div>
      </section>
    );
  return (
    <Section
      title={title}
      description={description}
      tone={tone === "light" ? "tint" : tone}
      id={id}
      center
      accent={accent}
    >
      <Actions actions={actions} dark={tone === "dark"} center />
    </Section>
  );
}

export function ProcessSteps({
  title,
  description,
  items,
  tone = "light",
  id,
}: SectionBase & { items: CardItem[] }) {
  return (
    <Section title={title} description={description} tone={tone} id={id}>
      <ol className="psds-steps">
        {items.map((i, n) => (
          <li key={i.title}>
            <span className="psds-step-number">{n + 1}</span>
            <div>
              <h3>{i.title}</h3>
              {i.description && <p>{i.description}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function TrustEvidence({
  title,
  description,
  items,
  tone = "tint",
  id,
}: SectionBase & { items: CardItem[] }) {
  return (
    <ContentGrid
      title={title}
      description={description}
      items={items}
      tone={tone}
      id={id}
      columns={3}
    />
  );
}

export function FAQSection({
  title,
  description,
  items,
  tone = "light",
  id,
  layout = "left",
}: SectionBase & { items: { question: string; answer: string }[]; layout?: "left" | "centered" }) {
  return (
    <Section title={title} description={description} tone={tone} id={id} center={layout === "centered"}>
      <div className="psds-faq" data-layout={layout}>
        {items.map((i) => (
          <details key={i.question}>
            <summary>
              <span>{i.question}</span>
              <ChevronDown size={20} aria-hidden="true" />
            </summary>
            <p>{i.answer}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}

export type ContactLabels = {
  name: string;
  email: string;
  company: string;
  challenge: string;
  submit: string;
  confirmation: string;
  preview: string;
};
export function ContactSection({
  title,
  description,
  tone = "dark",
  id = "contact",
  children,
}: SectionBase & { children: ReactNode }) {
  const label = useId();
  return (
    <section
      className="psds-section psds-contact"
      data-tone={tone}
      id={id}
      aria-labelledby={label}
    >
      <div className="psds-shell psds-split">
        <div>
          <h2 id={label}>{title}</h2>
          {description && <p className="psds-subheading">{description}</p>}
        </div>
        <div className="psds-contact-card">{children}</div>
      </div>
    </section>
  );
}
/** A real form-shaped preview; no messages or lead data leave Storybook. Production supplies its existing ProcessBrief via ContactSection.children. */
export function ContactPreview({ labels }: { labels: ContactLabels }) {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };
  return (
    <form onSubmit={onSubmit} className="psds-form">
      <p className="psds-form-note">{labels.preview}</p>
      <label>
        {labels.name}
        <input name="name" required autoComplete="name" />
      </label>
      <label>
        {labels.email}
        <input name="email" type="email" required autoComplete="email" />
      </label>
      <label>
        {labels.company}
        <input name="company" autoComplete="organization" />
      </label>
      <label>
        {labels.challenge}
        <textarea required name="challenge" rows={4} />
      </label>
      <button className="psds-button" type="submit">
        {labels.submit}
        <ArrowUpRight size={17} />
      </button>
      {sent && <p role="status">{labels.confirmation}</p>}
    </form>
  );
}
