"use client";

import { useId, useState, type ReactNode, type FormEvent } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Zap,
} from "lucide-react";
import "./design-system.css";

export type Theme = "processspark" | "industrial" | "services";
export type Tone = "light" | "tint" | "dark";
export type Action = { label: string; href: string };
export type ImageAsset = { src: string; alt: string; caption?: string };
export type CardItem = {
  title: string;
  description?: string;
  link?: Action;
  image?: ImageAsset;
  icon?: ReactNode;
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
}: SectionBase & { children: ReactNode; center?: boolean; accent?: string }) {
  const label = useId();
  return (
    <section
      className="psds-section"
      data-tone={tone}
      id={id}
      aria-labelledby={label}
    >
      <div className="psds-shell">
        <header className="psds-section-heading" data-center={center}>
          <h2 id={label}>{title}</h2>
          {accent && <p className="psds-cta-accent">{accent}</p>}
          {description && <p>{description}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function ProductVisual({ image }: { image: ImageAsset }) {
  return (
    <figure className="psds-visual">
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
  tone = "dark",
  variant = "wide",
}: SectionBase & {
  accent?: string;
  actions?: Action[];
  image?: ImageAsset;
  variant?: "wide" | "contained" | "compact";
}) {
  return (
    <section className="psds-hero" data-tone={tone} data-variant={variant}>
      <div className="psds-shell psds-split" data-single={!image}>
        <div>
          <h1>{title}</h1>
          {accent && <p className="psds-payoff">{accent}</p>}
          {description && <p className="psds-lead">{description}</p>}
          <Actions actions={actions} dark={tone === "dark"} />
        </div>
        {image && <ProductVisual image={image} />}
      </div>
    </section>
  );
}

export function FeatureShowcase({
  title,
  description,
  image,
  bullets,
  items,
  actions,
  reverse = false,
  tone = "light",
  id,
}: SectionBase & {
  image: ImageAsset;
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
          {description && <p>{description}</p>}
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
                  <h3>{i.title}</h3>
                  <p>{i.description}</p>
                </div>
              ))}
            </div>
          )}
          <Actions actions={actions} dark={tone === "dark"} />
        </div>
        <ProductVisual image={image} />
      </div>
    </section>
  );
}

export type ShowcaseTab = {
  label: string;
  title: string;
  description: string;
  image: ImageAsset;
  actions?: Action[];
};
export function TabbedShowcase({
  title,
  description,
  tabs,
  tone = "light",
  id,
}: SectionBase & { tabs: ShowcaseTab[] }) {
  const [selected, setSelected] = useState(0);
  const uid = useId();
  const idx = Math.min(selected, tabs.length - 1);
  const active = tabs[idx];
  if (!active) return null;
  return (
    <Section title={title} description={description} tone={tone} id={id} center>
      <div className="psds-tabs" role="tablist" aria-label={title}>
        {tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={uid + "tab" + i}
            aria-controls={uid + "panel"}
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
      <div
        className="psds-split psds-tab-panel"
        role="tabpanel"
        id={uid + "panel"}
        aria-labelledby={uid + "tab" + idx}
        tabIndex={0}
      >
        <div>
          <h3 className="psds-feature-title">{active.title}</h3>
          <p>{active.description}</p>
          <Actions actions={active.actions} />
        </div>
        <ProductVisual key={active.image.src} image={active.image} />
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
}: SectionBase & {
  items: CardItem[];
  columns?: 2 | 3 | 4;
  showLinks?: boolean;
}) {
  return (
    <Section title={title} description={description} tone={tone} id={id}>
      <div className="psds-grid" data-columns={columns}>
        {items.map((i) => (
          <article className="psds-card" key={i.title}>
            {i.icon && <span className="psds-icon">{i.icon}</span>}
            <h3>{i.title}</h3>
            {i.description && <p>{i.description}</p>}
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

export function VisualCards({
  title,
  description,
  items,
  columns = 3,
  tone = "light",
  id,
}: SectionBase & { items: CardItem[]; columns?: 2 | 3 | 4 }) {
  return (
    <Section title={title} description={description} tone={tone} id={id}>
      <div className="psds-grid" data-columns={columns}>
        {items.map((i) => (
          <article className="psds-card psds-image-card" key={i.title}>
            {i.image && <ProductVisual image={i.image} />}
            <div className="psds-card-body">
              <h3>{i.title}</h3>
              {i.description && <p>{i.description}</p>}
              {i.link && (
                <a className="psds-text-link" href={i.link.href}>
                  {i.link.label}
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}

export function CTABanner({
  title,
  description,
  accent,
  actions,
  tone = "dark",
  id,
}: SectionBase & { accent?: string; actions: Action[] }) {
  return (
    <Section
      title={title}
      description={description}
      tone={tone}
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
}: SectionBase & { items: { question: string; answer: string }[] }) {
  return (
    <Section title={title} description={description} tone={tone} id={id}>
      <div className="psds-faq">
        {items.map((i) => (
          <details key={i.question}>
            <summary>
              {i.question}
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
          {description && <p>{description}</p>}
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

export type NavGroup = {
  label: string;
  items: { title: string; description: string; href: string }[];
};
export function Navigation({
  brand = "ProcessSpark",
  homeHref,
  items,
  action,
  languageLinks = [],
}: {
  brand?: string;
  homeHref: string;
  items: { label: string; href?: string; groups?: NavGroup[] }[];
  action: Action;
  languageLinks?: Action[];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const [category, setCategory] = useState(0);
  const [mobile, setMobile] = useState(false);
  const uid = useId();
  return (
    <header
      className="psds-nav"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          setOpen(null);
          setMobile(false);
        }
      }}
    >
      <div className="psds-shell psds-nav-inner">
        <a className="psds-brand" href={homeHref}>
          <span>
            <Zap size={20} fill="currentColor" />
          </span>
          {brand}
          <b>.</b>
        </a>
        <button
          className="psds-menu-toggle"
          type="button"
          aria-expanded={mobile}
          aria-controls={uid}
          onClick={() => setMobile(!mobile)}
          aria-label="Menu"
        >
          ☰
        </button>
        <nav
          id={uid}
          className="psds-nav-links"
          data-mobile={mobile}
          aria-label="Main"
        >
          {items.map((item, n) =>
            item.groups?.length ? (
              <div className="psds-nav-item" key={item.label}>
                <button
                  type="button"
                  aria-expanded={open === n}
                  aria-controls={uid + "menu" + n}
                  onClick={() => {
                    setOpen(open === n ? null : n);
                    setCategory(0);
                  }}
                >
                  {item.label}
                  <ChevronDown size={15} />
                </button>
                {open === n && (
                  <div className="psds-menu" id={uid + "menu" + n}>
                    <div className="psds-menu-categories">
                      {item.groups.map((g, i) => (
                        <button
                          type="button"
                          key={g.label}
                          data-active={i === category}
                          aria-pressed={i === category}
                          onClick={() => setCategory(i)}
                        >
                          {g.label}
                          <ChevronRight size={16} />
                        </button>
                      ))}
                    </div>
                    <div className="psds-menu-detail">
                      {item.groups[category]?.items.map((i) => (
                        <a key={i.title} href={i.href}>
                          <strong>{i.title}</strong>
                          <span>{i.description}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ),
          )}
          <div className="psds-nav-end">
            {languageLinks.map((l) => (
              <a href={l.href} key={l.label}>
                {l.label}
              </a>
            ))}
            <Actions actions={[action]} />
          </div>
        </nav>
      </div>
    </header>
  );
}

export function Footer({
  brand = "ProcessSpark",
  description,
  links,
  copyright,
}: {
  brand?: string;
  description: string;
  links: Action[];
  copyright: string;
}) {
  return (
    <footer className="psds-footer">
      <div className="psds-shell">
        <div>
          <strong>{brand}.</strong>
          <p>{description}</p>
        </div>
        <nav aria-label="Footer">
          {links.map((l) => (
            <a href={l.href} key={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <small>{copyright}</small>
      </div>
    </footer>
  );
}
