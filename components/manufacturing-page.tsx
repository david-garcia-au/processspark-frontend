import { RelatedResourceLinks } from "@/components/resource-articles";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { AccentHeading } from "@/components/accent-heading";
import {
  AnimatedArt,
  ManufacturingTour,
} from "@/components/manufacturing-visuals";
import { SiteLink, sectionHref } from "@/components/site-link";
import { localePath, type Locale } from "@/lib/i18n/config";
import { manufacturingPageCopy } from "@/lib/i18n/manufacturing-page";
import styles from "./manufacturing-page.module.css";

type ManufacturingPageProps = { lang: Locale };
type StoryCopyProps = {
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  benefits: string[];
  link: string;
  href: string;
  id: string;
};

function Benefits({ items }: { items: string[] }) {
  return (
    <ul className={styles.benefits}>
      {items.map((item) => (
        <li key={item}>
          <span className={styles.check} aria-hidden="true">
            ✓
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function StoryCopy({
  eyebrow,
  title,
  accent,
  text,
  benefits,
  link,
  href,
  id,
}: StoryCopyProps) {
  return (
    <div className={styles.storyCopy}>
      <p className={styles.eyebrow}>{eyebrow}</p>
      <h2 id={id}>
        <AccentHeading text={title} accent={accent} />
      </h2>
      <p>{text}</p>
      <Benefits items={benefits} />
      <SiteLink className={styles.inlineLink} href={href}>
        {link}
        <ArrowUpRight size={16} aria-hidden="true" />
      </SiteLink>
    </div>
  );
}

function Story({
  id,
  titleId,
  reverse = false,
  tinted = false,
  copy,
  visual,
}: {
  id: string;
  titleId: string;
  reverse?: boolean;
  tinted?: boolean;
  copy: StoryCopyProps;
  visual: ReactNode;
}) {
  return (
    <section
      className={`${styles.story}${tinted ? ` ${styles.tint}` : ""}`}
      id={id}
      aria-labelledby={titleId}
    >
      <div
        className={`${styles.shell} ${styles.storyGrid}${reverse ? ` ${styles.reverse}` : ""}`}
      >
        <StoryCopy {...copy} />
        {visual}
      </div>
    </section>
  );
}

export function ManufacturingPage({ lang }: ManufacturingPageProps) {
  const copy = manufacturingPageCopy[lang];
  const contactHref = sectionHref(lang, "industries", "#contact");
  const solution = (path: string) => localePath(lang, path);

  return (
    <main id="main" className={styles.page}>
      <section className={styles.hero} aria-labelledby="manufacturing-title">
        <div className={styles.shell}>
          <nav className={styles.breadcrumb} aria-label={copy.breadcrumb.label}>
            <SiteLink href={localePath(lang, "/industries")}>
              {copy.breadcrumb.root}
            </SiteLink>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{copy.breadcrumb.current}</span>
          </nav>
          <div className={styles.heroGrid}>
            <div>
              <p className={styles.eyebrow}>{copy.hero.eyebrow}</p>
              <h1 id="manufacturing-title">{copy.hero.title}</h1>
              <p className={styles.heroLead}>{copy.hero.lead}</p>
              <div className={styles.heroActions}>
                <SiteLink
                  className={`${styles.pill} ${styles.light}`}
                  href={contactHref}
                >
                  {copy.hero.primary}
                  <span aria-hidden="true">↗</span>
                </SiteLink>
                <a
                  className={`${styles.pill} ${styles.ghost}`}
                  href="#automation"
                >
                  {copy.hero.secondary}
                  <span aria-hidden="true">↓</span>
                </a>
              </div>
            </div>
            <div className={styles.heroMedia}>
              <Image
                className={styles.heroImage}
                src="/images/manufacturing/hero-production.webp"
                alt={
                  lang === "en"
                    ? "Production technician inspecting manufactured components on a shop floor"
                    : "Técnico de producción inspecciona componentes en la planta"
                }
                fill
                priority
                sizes="(max-width: 840px) 100vw, 50vw"
              />
              <div className={styles.heroCallout}>
                <span className={styles.heroCalloutIcon} aria-hidden="true">
                  ✦
                </span>
                <div>
                  <strong>{copy.hero.calloutTitle}</strong>
                  <p>{copy.hero.calloutText}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.overview} aria-labelledby="overview-title">
        <div className={styles.shell}>
          <h2 id="overview-title">
            <AccentHeading
              text={copy.overview.title}
              accent={copy.overview.titleAccent}
            />
          </h2>
          <p>{copy.overview.text}</p>
          <nav className={styles.jumpLinks} aria-label={copy.overview.navLabel}>
            {copy.overview.links.map((label, index) => (
              <a
                href={`#${["automation", "production", "competency", "traceability", "quality", "supplier", "invoices"][index]}`}
                key={label}
              >
                {label}
                <span aria-hidden="true">↓</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      <Story
        id="automation"
        titleId="automation-title"
        tinted
        copy={{
          eyebrow: copy.automation.eyebrow,
          title: copy.automation.title,
          accent: copy.automation.titleAccent,
          text: copy.automation.text,
          benefits: copy.automation.benefits,
          link: copy.automation.link,
          href: contactHref,
          id: "automation-title",
        }}
        visual={
          <AnimatedArt
            className={`${styles.art} ${styles.realArt} ${styles.flowArt}`}
            label={
              lang === "en"
                ? "Animated tour of the actual ProcessSpark automation designer"
                : "Recorrido animado por el editor real de automatizaciones de ProcessSpark"
            }
          >
            <ManufacturingTour copy={copy.automation} />
          </AnimatedArt>
        }
      />

      <Story
        id="production"
        titleId="production-title"
        reverse
        copy={{
          eyebrow: copy.production.eyebrow,
          title: copy.production.title,
          accent: copy.production.titleAccent,
          text: copy.production.text,
          benefits: copy.production.benefits,
          link: copy.production.link,
          href: contactHref,
          id: "production-title",
        }}
        visual={
          <AnimatedArt
            className={`${styles.art} ${styles.realArt} ${styles.jobArt}`}
            label={
              lang === "en"
                ? "Actual released production job with cost comparison and unit status"
                : "Orden de fabricación liberada con comparación de costes y estado de las unidades"
            }
          >
            <div className={styles.captureFrame}>
              <Image
                src="/images/manufacturing/ProcessSpark_production_job.jpg"
                alt={copy.production.alt}
                width={1038}
                height={700}
                sizes="(max-width: 840px) 100vw, 50vw"
              />
              <div
                className={`${styles.focusOutline} ${styles.jobFocus}`}
                aria-hidden="true"
              />
              <div className={`${styles.realCallout} ${styles.jobCallout}`}>
                <span className={styles.blueDot} aria-hidden="true" />
                <div>
                  <strong>{copy.production.calloutTitle}</strong>
                  <small>{copy.production.calloutText}</small>
                </div>
              </div>
            </div>
            <span className={styles.captureNote}>
              {copy.production.capture}
            </span>
          </AnimatedArt>
        }
      />

      <Story
        id="competency"
        titleId="competency-title"
        tinted
        copy={{
          eyebrow: copy.competency.eyebrow,
          title: copy.competency.title,
          accent: copy.competency.titleAccent,
          text: copy.competency.text,
          benefits: copy.competency.benefits,
          link: copy.competency.link,
          href: contactHref,
          id: "competency-title",
        }}
        visual={
          <AnimatedArt
            className={`${styles.art} ${styles.trainingArt}`}
            label={
              lang === "en"
                ? "Actual workstation refusal shown when an operator lacks required training"
                : "Denegación real del puesto de trabajo cuando el operario no cumple la formación requerida"
            }
          >
            <div className={styles.trainingScreen}>
              <Image
                src="/images/manufacturing/ProcessSpark_workstation_training_gate.webp"
                alt={copy.competency.alt}
                width={551}
                height={390}
                sizes="(max-width: 840px) 100vw, 50vw"
              />
              <div className={styles.trainingHighlight} aria-hidden="true" />
            </div>
            <div className={`${styles.realCallout} ${styles.trainingCallout}`}>
              <span className={styles.redDot} aria-hidden="true" />
              <div>
                <strong>{copy.competency.calloutTitle}</strong>
                <small>{copy.competency.calloutText}</small>
              </div>
            </div>
            <span className={styles.captureNote}>
              {copy.competency.capture}
            </span>
          </AnimatedArt>
        }
      />

      <Story
        id="orders"
        titleId="orders-title"
        tinted
        copy={{
          eyebrow: copy.orders.eyebrow,
          title: copy.orders.title,
          accent: copy.orders.titleAccent,
          text: copy.orders.text,
          benefits: copy.orders.benefits,
          link: copy.orders.link,
          href: solution("/solutions/quotes-rfqs"),
          id: "orders-title",
        }}
        visual={
          <div
            className={`${styles.art} ${styles.orderArt}`}
            role="group"
            aria-label={copy.orders.capture}
          >
            <div className={styles.sequence}>
              {copy.orders.steps.map((step, index) => (
                <div key={step.status}>
                  <div
                    className={`${styles.sequenceRow}${index === 2 ? ` ${styles.sequenceAlert}` : ""}`}
                  >
                    <span className={styles.sequenceIcon} aria-hidden="true">
                      {["✉", "✦", "!", "✓"][index]}
                    </span>
                    <div>
                      <strong>{step.title}</strong>
                      <small>{step.text}</small>
                    </div>
                    <span className={styles.sequenceStep}>{step.status}</span>
                  </div>
                  {index < copy.orders.steps.length - 1 ? (
                    <div
                      className={styles.sequenceConnector}
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
              ))}
            </div>
            <span className={styles.captureNote}>{copy.orders.capture}</span>
          </div>
        }
      />

      <Story
        id="invoices"
        titleId="invoices-title"
        reverse
        copy={{
          eyebrow: copy.invoices.eyebrow,
          title: copy.invoices.title,
          accent: copy.invoices.titleAccent,
          text: copy.invoices.text,
          benefits: copy.invoices.benefits,
          link: copy.invoices.link,
          href: solution("/solutions/invoice-bookkeeping"),
          id: "invoices-title",
        }}
        visual={
          <AnimatedArt
            className={`${styles.art} ${styles.invoiceArt}`}
            label={
              lang === "en"
                ? "Real discrepancy warning shown in the supplier invoice module"
                : "Aviso real de discrepancia en el módulo de facturas de proveedor"
            }
          >
            <div className={styles.invoiceInner}>
              <div
                className={styles.invoiceStages}
                aria-label={
                  lang === "en" ? "Invoice process" : "Proceso de factura"
                }
              >
                {copy.invoices.stages.map((stage, index) => (
                  <span key={stage}>
                    <b>{index + 1}</b> {stage}
                    {index < copy.invoices.stages.length - 1 ? (
                      <span className={styles.stageArrow} aria-hidden="true">
                        →
                      </span>
                    ) : null}
                  </span>
                ))}
              </div>
              <div className={styles.invoicePaper}>
                <div className={styles.invoicePaperHeading}>
                  <span className={styles.invoicePaperIcon} aria-hidden="true">
                    ≡
                  </span>
                  <div>
                    <strong>
                      {lang === "en"
                        ? "Supplier invoice review"
                        : "Revisión de factura de proveedor"}
                    </strong>
                    <small>
                      {lang === "en"
                        ? "Extracted lines vs. document total"
                        : "Líneas extraídas frente al total del documento"}
                    </small>
                  </div>
                  <span className={styles.invoiceStatus}>
                    {lang === "en" ? "To check" : "Por revisar"}
                  </span>
                </div>
                <Image
                  src="/images/manufacturing/ProcessSpark_invoice_discrepancy.jpg"
                  alt={copy.invoices.alt}
                  width={795}
                  height={172}
                  sizes="(max-width: 840px) 100vw, 50vw"
                />
                <div className={styles.invoiceWarning}>
                  <strong>{copy.invoices.warning}</strong>
                  <small>{copy.invoices.warningText}</small>
                </div>
              </div>
              <span className={styles.captureNote}>
                {copy.invoices.capture}
              </span>
            </div>
          </AnimatedArt>
        }
      />

      <Story
        id="digitise"
        titleId="digitise-title"
        tinted
        copy={{
          eyebrow: copy.digitise.eyebrow,
          title: copy.digitise.title,
          accent: copy.digitise.titleAccent,
          text: copy.digitise.text,
          benefits: copy.digitise.benefits,
          link: copy.digitise.link,
          href: solution("/solutions/digitise-paperwork"),
          id: "digitise-title",
        }}
        visual={
          <AnimatedArt
            className={`${styles.art} ${styles.digitiseArt}`}
            label={
              lang === "en"
                ? "Paper form illustration with the actual ProcessSpark Digitise screen"
                : "Ilustración de un formulario en papel con la pantalla real de Digitaliza de ProcessSpark"
            }
          >
            <Image
              className={styles.digitisePhoto}
              src="/images/manufacturing/paper-work-order.webp"
              alt=""
              width={1228}
              height={277}
              sizes="(max-width: 840px) 100vw, 50vw"
            />
            <div className={styles.digitiseCapture}>
              <Image
                src="/images/manufacturing/ProcessSpark_digitise.jpg"
                alt={copy.digitise.alt}
                width={1228}
                height={277}
                sizes="(max-width: 840px) 100vw, 50vw"
              />
            </div>
            <span className={styles.captureNote}>{copy.digitise.capture}</span>
          </AnimatedArt>
        }
      />

      <Story
        id="supplier"
        titleId="supplier-title"
        reverse
        copy={{
          eyebrow: copy.supplier.eyebrow,
          title: copy.supplier.title,
          accent: copy.supplier.titleAccent,
          text: copy.supplier.text,
          benefits: copy.supplier.benefits,
          link: copy.supplier.link,
          href: solution("/solutions/supplier-portal"),
          id: "supplier-title",
        }}
        visual={
          <AnimatedArt
            className={`${styles.art} ${styles.supplierArt}`}
            label={
              lang === "en"
                ? "Actual sample supplier with an expired document indicator"
                : "Proveedor de muestra con un indicador de documento vencido"
            }
          >
            <div className={styles.supplierCapture}>
              <Image
                src="/images/manufacturing/ProcessSpark_supplier_expiry.jpg"
                alt={copy.supplier.alt}
                width={998}
                height={414}
                sizes="(max-width: 840px) 100vw, 50vw"
              />
              <div className={styles.supplierPulse} aria-hidden="true" />
            </div>
            <div className={`${styles.realCallout} ${styles.supplierCallout}`}>
              <span className={styles.redDot} aria-hidden="true" />
              <div>
                <strong>{copy.supplier.calloutTitle}</strong>
                <small>{copy.supplier.calloutText}</small>
              </div>
            </div>
            <span className={styles.captureNote}>{copy.supplier.capture}</span>
          </AnimatedArt>
        }
      />

      <Story
        id="traceability"
        titleId="traceability-title"
        tinted
        copy={{
          eyebrow: copy.traceability.eyebrow,
          title: copy.traceability.title,
          accent: copy.traceability.titleAccent,
          text: copy.traceability.text,
          benefits: copy.traceability.benefits,
          link: copy.traceability.link,
          href: contactHref,
          id: "traceability-title",
        }}
        visual={
          <AnimatedArt
            className={`${styles.art} ${styles.photo} ${styles.tracePhoto}`}
            label={
              lang === "en"
                ? "Illustration of a product traceability workflow"
                : "Ilustración de un flujo de trazabilidad de producto"
            }
          >
            <Image
              src="/images/manufacturing/traceability-pump.webp"
              alt={copy.traceability.alt}
              fill
              sizes="(max-width: 840px) 100vw, 50vw"
            />
            <div className={styles.traceMessage}>
              <span className={styles.traceIcon} aria-hidden="true">
                ↔
              </span>
              <div>
                <strong>
                  {lang === "en"
                    ? "Trace in both directions"
                    : "Traza en ambos sentidos"}
                </strong>
                <small>
                  {lang === "en" ? (
                    <>
                      Finished unit → parts, operators and checks
                      <br />
                      Component batch → affected finished units
                    </>
                  ) : (
                    <>
                      Producto terminado → piezas, operarios y controles
                      <br />
                      Lote de componente → unidades afectadas
                    </>
                  )}
                </small>
              </div>
            </div>
            <span className={styles.artNote}>{copy.traceability.caption}</span>
          </AnimatedArt>
        }
      />

      <Story
        id="quality"
        titleId="quality-title"
        reverse
        copy={{
          eyebrow: copy.quality.eyebrow,
          title: copy.quality.title,
          accent: copy.quality.titleAccent,
          text: copy.quality.text,
          benefits: copy.quality.benefits,
          link: lang === "en" ? "Explore quality and non-conformance management" : "Explora la gestión de calidad y no conformidades",
          href: solution("/solutions/quality-management"),
          id: "quality-title",
        }}
        visual={
          <AnimatedArt
            className={`${styles.art} ${styles.photo} ${styles.qualityPhoto}`}
            label={
              lang === "en"
                ? "Quality workflow illustration"
                : "Ilustración del flujo de calidad"
            }
          >
            <Image
              src="/images/manufacturing/quality-production.webp"
              alt={copy.quality.alt}
              fill
              sizes="(max-width: 840px) 100vw, 50vw"
            />
            <div className={styles.qualityProcess}>
              <strong>
                {lang === "en"
                  ? "From defect to closure"
                  : "Del defecto al cierre"}
              </strong>
              <div className={styles.qualityProcessSteps}>
                {copy.quality.stages.map((stage) => (
                  <span key={stage}>{stage}</span>
                ))}
              </div>
            </div>
            <span className={styles.artNote}>{copy.quality.caption}</span>
          </AnimatedArt>
        }
      />

      <section
        className={styles.connections}
        aria-labelledby="connections-title"
      >
        <div className={styles.shell}>
          <h2 id="connections-title">
            <AccentHeading
              text={copy.connections.title}
              accent={copy.connections.titleAccent}
            />
          </h2>
          <p>{copy.connections.text}</p>
          <div className={styles.connectionGrid}>
            <article className={styles.connection}>
              <div className={styles.connectionVisual}>
                <Image
                  src="/images/manufacturing/warehouse-worker.webp"
                  alt=""
                  fill
                  sizes="(max-width: 840px) 100vw, 33vw"
                />
              </div>
              <h3>{copy.connections.cards[0].title}</h3>
              <p>{copy.connections.cards[0].text}</p>
              <SiteLink
                className={styles.inlineLink}
                href={solution("/solutions")}
              >
                {copy.connections.cards[0].link}
                <ArrowUpRight size={16} aria-hidden="true" />
              </SiteLink>
            </article>
            <article className={styles.connection}>
              <div className={styles.connectionVisual}>
                <div className={styles.connectionRecord}>
                  <span className={styles.qualifiedBadge}>
                    {lang === "en" ? "Qualified" : "Cualificada"}
                  </span>
                  <strong>
                    {lang === "en" ? "Torque tightening" : "Apriete de par"}
                  </strong>
                  <span>
                    {lang === "en"
                      ? "Level 3 · Independent"
                      : "Nivel 3 · Autónoma"}
                  </span>
                  <hr />
                  <small>
                    {lang === "en"
                      ? "Training record and practical sign-off"
                      : "Registro de formación y evaluación práctica"}
                  </small>
                </div>
              </div>
              <h3>{copy.connections.cards[1].title}</h3>
              <p>{copy.connections.cards[1].text}</p>
              <a className={styles.inlineLink} href="#competency">
                {copy.connections.cards[1].link}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
            <article className={styles.connection}>
              <div className={styles.connectionVisual}>
                <div className={styles.connectionRecord}>
                  <strong>
                    {lang === "en" ? "Equipment TW-03" : "Equipo TW-03"}
                  </strong>
                  <span>
                    {lang === "en" ? "Torque wrench" : "Llave dinamométrica"}
                  </span>
                  <hr />
                  <small className={styles.calibrationDue}>
                    {lang === "en"
                      ? "Calibration due · Review required"
                      : "Calibración vencida · Requiere revisión"}
                  </small>
                </div>
              </div>
              <h3>{copy.connections.cards[2].title}</h3>
              <p>{copy.connections.cards[2].text}</p>
              <SiteLink
                className={styles.inlineLink}
                href={solution("/solutions/digitise-paperwork")}
              >
                {copy.connections.cards[2].link}
                <ArrowUpRight size={16} aria-hidden="true" />
              </SiteLink>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.faq} aria-labelledby="faq-title">
        <div className={`${styles.shell} ${styles.faqGrid}`}>
          <div>
            <h2 id="faq-title">{copy.faq.title}</h2>
            <p>{copy.faq.intro}</p>
          </div>
          <div>
            {copy.faq.items.map((item) => (
              <details key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedResourceLinks lang={lang} ids={["manufacturing-processes-to-automate","digital-production-traceability","digitise-non-conformance-management"]}/>
      <section className={styles.cta} id="contact" aria-labelledby="cta-title">
        <div className={styles.shell}>
          <h2 id="cta-title">{copy.cta.title}</h2>
          <p>{copy.cta.text}</p>
          <div className={styles.heroActions}>
            <SiteLink
              className={`${styles.pill} ${styles.light}`}
              href={contactHref}
            >
              {copy.cta.primary}
              <span aria-hidden="true">↗</span>
            </SiteLink>
            <SiteLink
              className={`${styles.pill} ${styles.ghost}`}
              href={localePath(lang, "/demos")}
            >
              {copy.cta.secondary}
              <span aria-hidden="true">↗</span>
            </SiteLink>
          </div>
        </div>
      </section>
    </main>
  );
}
