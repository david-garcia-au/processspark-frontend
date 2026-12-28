import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ContactSection, ContactPreview } from "./sections";
import { copy, type Lang } from "./examples";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang) => ({ title: copy(lang).contactTitle, description: copy(lang).contactDescription, tone: "dark" as const, children: null });
const meta = {
  title: "Sections/ContactSection",
  component: ContactSection,
  tags: ["autodocs"],
  args: argsFor("en"),
  argTypes: { children: { control: false } },
} satisfies Meta<typeof ContactSection>;
export default meta;
type Story = StoryObj<typeof meta>;
function View({ lang, args }: { lang: Lang; args: ComponentProps<typeof ContactSection> }) {
  const c = copy(lang);
  return (
    <ContactSection {...args}>
      <ContactPreview labels={c.contactLabels} />
    </ContactSection>
  );
}
export const English: Story = { args: argsFor("en"), render: (args) => <View lang="en" args={args} /> };
export const Spanish: Story = { args: argsFor("es"), render: (args) => <View lang="es" args={args} /> };
export const Localized: Story = {
  render: (_args, ctx) => (
    <View lang={ctx.globals.locale === "es" ? "es" : "en"} args={argsFor(ctx.globals.locale === "es" ? "es" : "en")} />
  ),
};
