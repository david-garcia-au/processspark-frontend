import Image from "next/image";
import { ArrowUpRight, Check, AlertCircle, Sparkles } from "lucide-react";
import { industryHref, productHref } from "@/lib/catalogue";
import { localePath, type Dictionary, type Locale } from "@/lib/i18n";
import { demoPath } from "@/lib/catalogue/structure";
import { HeroTasks } from "@/components/hero-tasks";
import {
  ProductDemo,
  type ProductShot,
  type ProductScene,
} from "@/components/home-product-demo";

type HomeCopy = Dictionary["homePage"]["redesign"];
type HeroCopy = Dictionary["hero"];

const shot = (name: string, width: number, height: number): ProductShot => ({
  src: `/images/homepage-redesign/${name}.jpg`,
  width,
  height,
});
const ai = shot("ai-classification", 950, 790);
const invoice = shot("invoice-check", 795, 172);
const order = shot("order-check", 975, 430);
const forms = shot("digital-forms", 1228, 277);
const production = shot("production-job", 1038, 700);
const supplier = shot("supplier-documents", 998, 414);
const ncr = shot("non-conformance", 833, 775);
const dashboard = shot("sales-dashboard", 1233, 300);

function TextLink({ href, children }: { href: string; children: string }) {
  return (
    <a className="ps-link" href={href}>
      {children} <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

function Screenshot({
  image,
  alt,
  className = "",
}: {
  image: ProductShot;
  alt: string;
  className?: string;
}) {
  return (
    <Image
      {...image}
      alt={alt}
      className={className}
      sizes="(max-width: 760px) 90vw, 45vw"
      unoptimized
    />
  );
}

function ScreenshotPanel({
  image,
  alt,
  warning = false,
}: {
  image: ProductShot;
  alt: string;
  warning?: boolean;
}) {
  return (
    <figure
      className={`ps-shot-panel ${warning ? "ps-shot-panel--warning" : ""}`}
    >
      <div className="ps-shot-frame">
        <Screenshot image={image} alt={alt} />
      </div>
      <figcaption>
        {warning ? (
          <AlertCircle size={19} aria-hidden="true" />
        ) : (
          <Sparkles size={19} aria-hidden="true" />
        )}
        {alt}
      </figcaption>
    </figure>
  );
}

export function RedesignedHero({
  lang,
  hero,
  copy,
}: {
  lang: Locale;
  hero: HeroCopy;
  copy: HomeCopy;
}) {
  const images = [ai, invoice, order];
  const scenes = copy.heroScenes.map((scene, i): ProductScene => ({
    ...scene,
    shots: [images[i]],
    warning: i > 0,
  }));
  return (
    <section className="home-hero ps-hero" aria-labelledby="hero-title">
      <div className="home-hero-glow" aria-hidden="true" />
      <HeroTasks lang={lang} />
      <div className="shell ps-hero-grid">
        <div className="ps-hero-copy">
          <h1 id="hero-title">{hero.title}</h1>
          <p className="ps-hero-kicker">{hero.kicker}</p>
          <p className="ps-hero-desc">{copy.heroDescription}</p>
          <div className="home-hero-actions">
            <a className="pill pill-light" href="#contact">
              {hero.ctaPrimary} <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="pill pill-ghost" href={localePath(lang, demoPath)}>
              {hero.ctaSecondary}
            </a>
          </div>
        </div>
        <ProductDemo
          scenes={scenes}
          copy={copy}
          variant="hero"
          label={copy.screenLabel}
        />
      </div>
    </section>
  );
}

export function RedesignedProblems({
  lang,
  heading,
  copy,
}: {
  lang: Locale;
  heading: string;
  copy: HomeCopy;
}) {
  const images = [ai, invoice, forms];
  const productIds = [
    "quotes-rfqs",
    "invoice-bookkeeping",
    "digitise-paperwork",
  ] as const;
  const additionalIds = [
    "talk-to-your-data",
    "talk-to-your-documents",
    "employee-service-desk",
  ] as const;
  return (
    <section
      className="shell home-section ps-problems"
      id="problems"
      aria-labelledby="problems-title"
    >
      <span id="use-cases" className="anchor-alias" />
      <div className="ps-section-intro">
        <h2 className="home-heading" id="problems-title">
          {heading}
        </h2>
        <p>{copy.problemsIntro}</p>
      </div>
      <div className="ps-problem-rows">
        {copy.problems.map((item, i) => (
          <article className="ps-problem-row" key={item.title}>
            <div className="ps-problem-copy">
              <p className="ps-problem-label">{item.problem}</p>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <TextLink href={productHref(lang, productIds[i])}>
                {item.link}
              </TextLink>
            </div>
            <ScreenshotPanel
              image={images[i]}
              alt={item.caption}
              warning={i === 1}
            />
          </article>
        ))}
      </div>
      <div className="ps-more-problems">
        {copy.moreProblems.map((item, i) => (
          <article key={item.title}>
            <p className="ps-problem-label">{item.problem}</p>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            <TextLink href={productHref(lang, additionalIds[i])}>
              {item.link}
            </TextLink>
          </article>
        ))}
      </div>
    </section>
  );
}

export function RedesignedTeams({
  lang,
  heading,
  copy,
}: {
  lang: Locale;
  heading: string;
  copy: HomeCopy;
}) {
  const images = [
    [ai, order],
    [supplier, invoice],
    [production],
    [ncr],
    [production],
    [dashboard],
  ];
  const links = [
    productHref(lang, "quotes-rfqs"),
    productHref(lang, "invoice-bookkeeping"),
    industryHref(lang, "manufacturing"),
    industryHref(lang, "manufacturing"),
    productHref(lang, "employee-service-desk"),
    productHref(lang, "talk-to-your-data"),
  ];
  const scenes = copy.teams.map((item, i): ProductScene => ({
    ...item,
    shots: images[i],
    href: links[i],
    warning: i === 1 || i === 3,
  }));
  return (
    <section
      className="shell home-section ps-teams"
      id="teams"
      aria-labelledby="teams-title"
    >
      <div className="ps-section-intro">
        <h2 className="home-heading" id="teams-title">
          {heading}
        </h2>
        <p>{copy.teamsIntro}</p>
      </div>
      <ProductDemo
        scenes={scenes}
        copy={copy}
        variant="teams"
        label={heading}
      />
    </section>
  );
}

export function CustomerOrderStory({
  lang,
  copy,
}: {
  lang: Locale;
  copy: HomeCopy;
}) {
  const item = copy.order;
  return (
    <section
      className="home-section ps-order"
      id="orders"
      aria-labelledby="orders-title"
    >
      <div className="shell ps-order-grid">
        <div className="ps-problem-copy">
          <p className="ps-problem-label">{item.label}</p>
          <h2 className="home-heading" id="orders-title">
            {item.title}
          </h2>
          <p>{item.text}</p>
          <ul>
            {item.points.map((point) => (
              <li key={point}>
                <Check size={19} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <TextLink href={productHref(lang, "quotes-rfqs")}>
            {item.link}
          </TextLink>
        </div>
        <ScreenshotPanel image={order} alt={item.caption} warning />
      </div>
    </section>
  );
}

export function RedesignedIndustries({
  lang,
  copy,
}: {
  lang: Locale;
  copy: HomeCopy;
}) {
  const ids = [
    "manufacturing",
    "equipment-maintenance",
    "accounting-firms",
  ] as const;
  const images = [production, forms, invoice];
  return (
    <section
      className="shell home-section ps-industries"
      id="industries"
      aria-labelledby="industries-title"
    >
      <div className="ps-section-intro">
        <h2 className="home-heading" id="industries-title">
          {copy.industriesHeading}
        </h2>
        <p>{copy.industriesIntro}</p>
      </div>
      <div className="ps-industry-grid">
        {copy.industries.map((item, i) => (
          <a
            className={`ps-industry-card ps-industry-card--${i}`}
            href={industryHref(lang, ids[i])}
            key={item.title}
          >
            <div className="ps-industry-copy">
              <p className="ps-industry-name">{item.title}</p>
              <h3>{item.benefit}</h3>
              <p>{item.text}</p>
              <span className="ps-industry-link">
                {item.link}
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </div>
            <div className="ps-industry-visual">
              <Screenshot
                image={images[i]}
                alt={item.alt}
                className="ps-industry-shot"
              />
              {i === 0 && (
                <Screenshot image={ncr} alt="" className="ps-industry-detail" />
              )}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
