import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TrustEvidence } from "./sections";
import { copy, type Lang } from "./examples";
import type { ComponentProps } from "react";
const argsFor = (lang: Lang): ComponentProps<typeof TrustEvidence> => {
  const c = copy(lang);
  return { title: c.trustTitle, description: c.trustDescription, items: c.trust };
};
const meta = {
  title: "Sections/TrustEvidence",
  component: TrustEvidence,
  tags: ["autodocs"],
  args: argsFor("en"),
} satisfies Meta<typeof TrustEvidence>;
export default meta;
type Story = StoryObj<typeof meta>;
export const English: Story = { args: argsFor("en") };
export const Spanish: Story = { args: argsFor("es") };
export const Variant: Story = { args: { ...argsFor("en"), tone: "light" } };
export const Localized: Story = {
  render: (_args, context) => (
    <TrustEvidence
      {...argsFor(context.globals.locale === "es" ? "es" : "en")}
    />
  ),
};
