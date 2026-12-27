import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactSection, ContactPreview } from "./sections";
import { copy, type Lang } from "./examples";
const meta = {
  title: "Sections/ContactSection",
  component: ContactSection,
  tags: ["autodocs"],
  args: {
    title: "Find your first win.",
    description: "Tell us about your business challenge.",
    children: null,
  },
} satisfies Meta<typeof ContactSection>;
export default meta;
type Story = StoryObj<typeof meta>;
function View({ lang }: { lang: Lang }) {
  const c = copy(lang);
  return (
    <ContactSection title={c.contactTitle} description={c.contactDescription}>
      <ContactPreview labels={c.contactLabels} />
    </ContactSection>
  );
}
export const English: Story = { render: () => <View lang="en" /> };
export const Spanish: Story = { render: () => <View lang="es" /> };
export const Localized: Story = {
  render: (_args, ctx) => (
    <View lang={ctx.globals.locale === "es" ? "es" : "en"} />
  ),
};
