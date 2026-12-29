import {
  ArrowDownRight,
  ArrowRight,
  Check,
  CircleAlert,
  FileText,
  Mail,
  Layers3,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import type { ImageAsset } from "./sections";
import "./product-illustration.css";

export type IllustrationIcon = "mail" | "document" | "workflow" | "layers";
export type IllustrationStatus = "success" | "attention" | "neutral";
export type IllustrationPalette = "blue" | "peach" | "mint" | "violet" | "aqua";
export type IllustrationRowTone = "success" | "attention" | "info" | "violet" | "teal";
export type ReviewerPortrait = ImageAsset & { position?: string; crop?: string };
export type IllustrationScene = {
  title: string;
  palette?: IllustrationPalette;
  source: { label: string; value: string; icon: IllustrationIcon; tone?: IllustrationPalette };
  panel: { title: string; tone?: IllustrationPalette; rows: { label: string; value: string; tone?: IllustrationRowTone }[] };
  outcome: { title: string; description: string; status: IllustrationStatus; portrait?: ReviewerPortrait };
  metrics?: IllustrationMetricsData;
  /** Evidence for the marketing illustration; not rendered on the customer-facing card. */
  reference?: ImageAsset;
};
const icons: Record<IllustrationIcon, LucideIcon> = {
  mail: Mail,
  document: FileText,
  workflow: Workflow,
  layers: Layers3,
};

/** Independent, content-sized marketing UI fragments (not application controls). */
export function IllustrationSourceCard({ label, value, icon, tone = "blue" }: IllustrationScene["source"]) {
  const Icon = icons[icon];
  return (
    <div className="psds-illustration-source psds-illustration-fragment" data-icon={icon} data-palette={tone}>
      <span className="psds-illustration-icon">
        <Icon size={18} aria-hidden="true" />
      </span>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
      </div>
    </div>
  );
}

export function IllustrationDetailCard({ title, rows, tone = "blue" }: IllustrationScene["panel"]) {
  return (
    <div className="psds-illustration-panel psds-illustration-fragment" data-palette={tone}>
      <div className="psds-illustration-panel-heading">
        <span className="psds-illustration-dot" aria-hidden="true" />
        {title}
      </div>
      <dl>
        {rows.map((row) => (
          <div key={row.label}>
            <dt>{row.label}</dt>
            <dd data-value-tone={row.tone}>{row.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function IllustrationOutcomeCard({ title, description, status, portrait }: IllustrationScene["outcome"]) {
  const Icon = status === "attention" ? CircleAlert : status === "success" ? Check : ArrowRight;
  return (
    <div className="psds-illustration-outcome psds-illustration-fragment" data-status={status}>
      {portrait ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="psds-illustration-reviewer" src={portrait.src} alt={portrait.alt} style={{ objectPosition: portrait.position, objectViewBox: portrait.crop }} loading="lazy" />
      ) : (
        <span className="psds-illustration-icon">
          <Icon size={19} aria-hidden="true" />
        </span>
      )}
      <div>
        <strong>{title}</strong>
        <span>{description}</span>
      </div>
    </div>
  );
}

export type IllustrationMetricsData = { title: string; items: { label: string; value: string; tone: IllustrationRowTone }[] };
export function IllustrationMetrics({ title, items }: IllustrationMetricsData) {
  return <div className="psds-illustration-metrics psds-illustration-fragment">
    <strong>{title}</strong>
    <dl>{items.map(item => <div key={item.label} data-value-tone={item.tone}><dt>{item.label}</dt><dd>{item.value}</dd></div>)}</dl>
  </div>;
}

export function IllustrationConnector() {
  return (
    <div className="psds-illustration-connector" aria-hidden="true">
      <ArrowDownRight size={16} />
    </div>
  );
}

export function IllustrationCanvas({
  children, photo, compact = false, presentation = "floating", palette = "blue",
}: {
  children: ReactNode;
  palette?: IllustrationPalette;
  photo?: ImageAsset;
  compact?: boolean;
  presentation?: "floating" | "framed";
}) {
  return (
    <figure className="psds-illustration" data-photo={!!photo} data-palette={palette} data-compact={compact} data-presentation={photo ? "framed" : presentation}>
      <div className="psds-illustration-stage">
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="psds-illustration-photo" src={photo.src} alt={photo.alt} loading="lazy" />
        )}
        {children}
      </div>
    </figure>
  );
}

/** Standard preset assembled from independent fragments. Custom scenes may
 * place the same fragments anywhere in their own layout or IllustrationCanvas.
 */
export function ProductIllustration({
  scene, photo, compact = false, presentation = compact ? "floating" : "framed", layout = "offset",
}: {
  scene: IllustrationScene;
  photo?: ImageAsset;
  compact?: boolean;
  presentation?: "floating" | "framed";
  layout?: "offset" | "stack";
}) {
  return (
    <IllustrationCanvas photo={photo} compact={compact} presentation={presentation} palette={scene.palette}>
      <div className="psds-illustration-composition" data-layout={layout}>
        {!compact && <IllustrationSourceCard {...scene.source} />}
        {!compact && <IllustrationConnector />}
        <IllustrationDetailCard {...scene.panel} />
        <IllustrationOutcomeCard {...scene.outcome} portrait={compact || photo ? undefined : scene.outcome.portrait} />
        {!compact && scene.metrics && <IllustrationMetrics {...scene.metrics} />}
      </div>
    </IllustrationCanvas>
  );
}

/** Cross-business hero composition. These independent cards are different
 * examples, not sequential steps in a single workflow. */
export type IllustrationOverviewData = {
  panels: IllustrationScene["panel"][];
  outcome: IllustrationScene["outcome"];
};
export function IllustrationOverview({ panels, outcome }: IllustrationOverviewData) {
  return (
    <IllustrationCanvas>
      <div className="psds-illustration-overview">
        {panels.map((panel) => <IllustrationDetailCard key={panel.title} {...panel} />)}
        <IllustrationOutcomeCard {...outcome} />
      </div>
    </IllustrationCanvas>
  );
}

/** Compact people-led product vignette for industry marketing cards. */
export type IndustryIllustrationData = {
  palette: IllustrationPalette;
  role: string;
  portrait: ReviewerPortrait;
  panel: IllustrationScene["panel"];
  outcome: IllustrationScene["outcome"];
};
export function IndustryIllustration({ palette, role, portrait, panel, outcome }: IndustryIllustrationData) {
  return <div className="psds-industry-art">
    <IllustrationCanvas palette={palette} presentation="framed">
      <div className="psds-industry-scene">
        <div className="psds-industry-person">
          {/* Existing contextual demo photography; not a customer testimonial. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={portrait.src} alt={portrait.alt} loading="lazy" style={{ objectPosition: portrait.position, objectViewBox: portrait.crop }} />
          <span>{role}</span>
        </div>
        <IllustrationDetailCard {...panel} />
        <IllustrationOutcomeCard {...outcome} />
      </div>
    </IllustrationCanvas>
  </div>;
}
