import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SiteFooter, SiteConsent } from "./site-chrome";

const meta = {
  title: "Foundations/Footer",
  component: SiteFooter,
  parameters: { siteChrome: true },
  args: { lang: "en" },
  render: (args) => (
    <>
      <SiteConsent lang={args.lang} />
      <SiteFooter {...args} />
    </>
  ),
} satisfies Meta<typeof SiteFooter>;
export default meta;
type Story = StoryObj<typeof meta>;

export const English: Story = { args: { lang: "en" } };
export const Spanish: Story = { args: { lang: "es" } };
export const Localized: Story = {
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
