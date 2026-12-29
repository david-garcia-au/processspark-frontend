import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EditorialList } from "./sections";
import { Factory, GraduationCap, ScanLine, ShieldCheck } from "lucide-react";

const meta = {
  title: "Sections/EditorialList",
  component: EditorialList,
  tags: ["autodocs"],
  args: {
    title: "Connect the work that keeps production moving.",
    items: [
      { title: "Production management", description: "Track progress, materials and labour.", link: { label: "Explore manufacturing", href: "/en/industries/manufacturing" } },
      { title: "Training and competency", description: "Check the qualifications required for each operation.", link: { label: "Explore competency", href: "/en/industries/manufacturing#competency" } },
      { title: "Product traceability", description: "Trace components and material batches through production.", link: { label: "Explore traceability", href: "/en/industries/manufacturing#traceability" } },
    ],
  },
} satisfies Meta<typeof EditorialList>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Rows: Story = { args: { layout: "rows" } };
export const Columns: Story = { args: { layout: "columns", columns: 3, tone: "tint" } };
export const Navigation: Story = {
  args: { layout: "navigation", columns: 4, title: "From incoming enquiries to the finished product.",
    items: [
      { title: "Production management", icon: <Factory />, link: { label: "Production", href: "/en/industries/manufacturing#production" } },
      { title: "Training and competency", icon: <GraduationCap />, link: { label: "Competency", href: "/en/industries/manufacturing#competency" } },
      { title: "Product traceability", icon: <ScanLine />, link: { label: "Traceability", href: "/en/industries/manufacturing#traceability" } },
      { title: "Quality and non-conformance", icon: <ShieldCheck />, link: { label: "Quality", href: "/en/industries/manufacturing#quality" } },
    ],
  },
};
