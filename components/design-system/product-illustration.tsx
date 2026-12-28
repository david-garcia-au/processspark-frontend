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
import type { ImageAsset } from "./sections";
import "./product-illustration.css";

export type IllustrationIcon = "mail" | "document" | "workflow" | "layers";
export type IllustrationStatus = "success" | "attention" | "neutral";
export type IllustrationScene = {
  title: string;
  source: { label: string; value: string; icon: IllustrationIcon };
  panel: { title: string; rows: { label: string; value: string }[] };
  outcome: { title: string; description: string; status: IllustrationStatus };
  caption: string;
  /** Evidence for the marketing illustration; not rendered on the customer-facing card. */
  reference?: ImageAsset;
};
const icons: Record<IllustrationIcon, LucideIcon> = {
  mail: Mail,
  document: FileText,
  workflow: Workflow,
  layers: Layers3,
};

/** An original marketing composition, not an interactive SaaS screen.
 * Keep content grounded in the provided product reference. Illustrative data only.
 */
export function ProductIllustration({
  scene,
  photo,
  compact = false,
}: {
  scene: IllustrationScene;
  photo?: ImageAsset;
  compact?: boolean;
}) {
  const Icon = icons[scene.source.icon];
  const OutcomeIcon =
    scene.outcome.status === "attention"
      ? CircleAlert
      : scene.outcome.status === "success"
        ? Check
        : ArrowRight;
  return (
    <figure
      className="psds-illustration"
      data-photo={!!photo}
      data-compact={compact}
    >
      <div className="psds-illustration-stage">
        {photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="psds-illustration-photo"
            src={photo.src}
            alt={photo.alt}
            loading="lazy"
          />
        )}
        <div className="psds-illustration-composition">
          {!compact && (
            <div className="psds-illustration-source">
              <span className="psds-illustration-icon">
                <Icon size={21} aria-hidden="true" />
              </span>
              <div>
                <span>{scene.source.label}</span>
                <strong>{scene.source.value}</strong>
              </div>
            </div>
          )}
          {!compact && (
            <div className="psds-illustration-connector" aria-hidden="true">
              <ArrowDownRight size={20} />
            </div>
          )}
          <div className="psds-illustration-panel">
            <div className="psds-illustration-panel-heading">
              <span className="psds-illustration-dot" />
              {scene.panel.title}
            </div>
            <dl>
              {scene.panel.rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div
            className="psds-illustration-outcome"
            data-status={scene.outcome.status}
          >
            <span className="psds-illustration-icon">
              <OutcomeIcon size={22} aria-hidden="true" />
            </span>
            <div>
              <strong>{scene.outcome.title}</strong>
              <span>{scene.outcome.description}</span>
            </div>
          </div>
        </div>
      </div>
      <figcaption>{scene.caption}</figcaption>
    </figure>
  );
}
