import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteNavigation, SiteFooter, SiteConsent } from "./site-chrome";

const meta = {
  title: "Foundations/Navigation",
  component: SiteNavigation,
  parameters: { siteChrome: true },
  tags: ["autodocs"],
  args: { lang: "en" },
} satisfies Meta<typeof SiteNavigation>;
export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
export const Localized: Story = {
  render: (_args, ctx) => (
    <SiteNavigation lang={ctx.globals.locale === "es" ? "es" : "en"} />
  ),
};
// Preserve the existing story link; Footer has its own stories too.
export const FooterPreview: Story = {
  render: (_args, ctx) => {
    const lang = ctx.globals.locale === "es" ? "es" : "en";
    return (
      <>
        <SiteConsent lang={lang} />
        <SiteFooter lang={lang} />
      </>
    );
  },
};
