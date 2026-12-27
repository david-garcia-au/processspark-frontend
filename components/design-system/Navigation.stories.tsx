import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation, Footer } from "./sections";
import { copy, navigation, type Lang } from "./examples";
const meta = {
  title: "Foundations/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  args: {
    homeHref: "#top",
    items: navigation("en"),
    action: copy("en").actions[0],
  },
} satisfies Meta<typeof Navigation>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = {
  args: { items: navigation("en"), action: copy("en").actions[0] },
};
export const Spanish: Story = {
  args: { items: navigation("es"), action: copy("es").actions[0] },
};
export const Localized: Story = {
  render: (_a, c) => {
    const lang: Lang = c.globals.locale === "es" ? "es" : "en";
    return (
      <Navigation
        homeHref="#top"
        items={navigation(lang)}
        action={copy(lang).actions[0]}
      />
    );
  },
};
export const FooterPreview: Story = {
  render: (_a, ctx) => {
    const c = copy(ctx.globals.locale === "es" ? "es" : "en");
    return (
      <Footer
        description={c.homeDescription}
        links={c.actions}
        copyright="ProcessSpark"
      />
    );
  },
};
