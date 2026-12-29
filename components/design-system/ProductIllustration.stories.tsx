import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  ProductIllustration, IllustrationCanvas, IllustrationSourceCard,
  IllustrationDetailCard, IllustrationOutcomeCard, IndustryIllustration,
} from "./product-illustration";
import { ProductVisual } from "./sections";
import { illustration, industryIllustration, type SceneKey } from "./illustration-content";
import type { Lang } from "./examples";
const meta = {
  title: "Marketing assets/Product illustrations",
  component: ProductIllustration,
  parameters: { layout: "fullscreen" },
  args: { scene: illustration("invoice", "en") },
} satisfies Meta<typeof ProductIllustration>;
export default meta;
type Story = StoryObj<typeof meta>;
const story = (key: SceneKey): Story => ({
  render: (_args, ctx) => (
    <div className="psds-shell psds-section" style={{ maxWidth: 780 }}>
      <ProductIllustration
        scene={illustration(key, ctx.globals.locale === "es" ? "es" : "en")}
      />
    </div>
  ),
});
export const Quotations = story("quotation");
export const Invoices = story("invoice");
export const Production = story("production");
export const NonConformance = story("quality");
export const DigitalPaperwork = story("paperwork");
export const EmailAutomation = story("email");
export const SkillsAndTraining = story("training");
export const IndustryVignettes: Story = {
  render: (_args, ctx) => {
    const lang: Lang = ctx.globals.locale === "es" ? "es" : "en";
    return <div className="psds-shell psds-section"><div className="psds-grid" data-columns="3">
      {(["manufacturing", "maintenance", "accounting"] as const).map(key =>
        <IndustryIllustration key={key} {...industryIllustration(key, lang)} />
      )}
    </div></div>;
  },
};
export const EditableInvoice: Story = {
  args: { scene: illustration("invoice", "en") },
  render: (args) => (
    <div className="psds-shell psds-section" style={{ maxWidth: 780 }}>
      <ProductIllustration {...args} />
    </div>
  ),
};
export const CompactStack: Story = {
  args: { scene: illustration("invoice", "en"), layout: "stack" },
  render: (args) => (
    <div className="psds-shell psds-section" style={{ maxWidth: 410 }}>
      <ProductIllustration {...args} />
    </div>
  ),
};
export const SideBySide: Story = {
  render: (_args, ctx) => {
    const scene = illustration("invoice", ctx.globals.locale === "es" ? "es" : "en");
    return (
      <div className="psds-shell psds-section" style={{ maxWidth: 700 }}>
        <IllustrationCanvas>
          <div className="psds-illustration-arrangement">
            <IllustrationSourceCard {...scene.source} />
            <IllustrationDetailCard {...scene.panel} />
            <IllustrationOutcomeCard {...scene.outcome} />
          </div>
        </IllustrationCanvas>
      </div>
    );
  },
};
export const ScreenshotComparison: Story = {
  render: (_args, ctx) => {
    const lang: Lang = ctx.globals.locale === "es" ? "es" : "en";
    const scene = illustration("invoice", lang);
    return (
      <div className="psds-section psds-shell">
        <h2 style={{ marginBottom: 24 }}>
          {lang === "es"
            ? "Captura real y vista comercial"
            : "Actual screenshot and marketing illustration"}
        </h2>
        <div className="psds-split">
          <div>
            {scene.reference && (
              <ProductVisual image={scene.reference} />
            )}
          </div>
          <ProductIllustration scene={scene} />
        </div>
      </div>
    );
  },
};
