import { Fragment } from "react";
import { FileText, Layers3, Mail, Workflow, type LucideIcon } from "lucide-react";
import { Portrait, type PortraitName } from "./portrait";
import type { IllustrationIcon, IllustrationRowTone, IllustrationStatus } from "./product-illustration";
import "./story-scene.css";

type Row = [label: string, value: string, tone?: IllustrationRowTone];
export type Story = {
  source: { label: string; value: string; icon: IllustrationIcon };
  title: string;
  rows: Row[];
  outcome: { title: string; description: string; status: IllustrationStatus };
  /** What someone said or wrote. Wrap the words that matter in *asterisks*. */
  say: string;
  who: PortraitName;
};

export function scene(
  source: [label: string, value: string, icon: IllustrationIcon],
  panel: [title: string, ...rows: Row[]],
  outcome: [title: string, description: string, status: IllustrationStatus],
  who: PortraitName,
  say: string,
): Story {
  const [title, ...rows] = panel;
  return {
    source: { label: source[0], value: source[1], icon: source[2] },
    title, rows, say, who,
    outcome: { title: outcome[0], description: outcome[1], status: outcome[2] },
  };
}

const icons: Record<IllustrationIcon, LucideIcon> = { mail: Mail, document: FileText, workflow: Workflow, layers: Layers3 };

/** Someone's words behind, what the system made of them in front, and the
 * person who takes it from there. */
export function StoryScene({ story, large = false }: { story: Story; large?: boolean }) {
  const Icon = icons[story.source.icon];
  return (
    <div className="sv-story" data-large={large}>
      <div className="sv-story-said">
        <p className="sv-story-from"><Icon size={18} aria-hidden="true" /><span><strong>{story.source.label}</strong>, {story.source.value}</span></p>
        <p>{story.say.split(/\*(.+?)\*/).map((part, i) => i % 2 ? <mark key={i}>{part}</mark> : <Fragment key={i}>{part}</Fragment>)}</p>
      </div>
      <div className="sv-story-made">
        <p className="sv-story-title">{story.title}</p>
        <dl>{story.rows.map(([label, value, tone]) => <div key={label}><dt>{label}</dt><dd data-alert={tone === "attention"}>{value}</dd></div>)}</dl>
        <div className="sv-story-end"><Portrait name={story.who} /><p><strong>{story.outcome.title}</strong>{story.outcome.description}</p></div>
      </div>
    </div>
  );
}
