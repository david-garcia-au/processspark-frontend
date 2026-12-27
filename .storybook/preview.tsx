import type { Preview } from "@storybook/nextjs-vite";
import "@fontsource-variable/manrope";
import { DesignTheme, type Theme } from "../components/design-system/sections";
import "../components/design-system/design-system.css";

const preview: Preview = {
  globalTypes: {
    brand: {
      description: "Brand theme",
      toolbar: {
        title: "Brand",
        icon: "paintbrush",
        items: [
          { value: "processspark", title: "ProcessSpark" },
          { value: "industrial", title: "Industrial client" },
          { value: "services", title: "Services client" },
        ],
        dynamicTitle: true,
      },
    },
    locale: {
      description: "Preview language",
      toolbar: {
        title: "Language",
        icon: "globe",
        items: [
          { value: "en", title: "English" },
          { value: "es", title: "Español" },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { brand: "processspark", locale: "en" },
  decorators: [
    (Story, context) => (
      <DesignTheme
        theme={context.globals.brand as Theme}
        lang={context.globals.locale}
      >
        <Story />
      </DesignTheme>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    viewport: {
      options: {
        desktop: {
          name: "Desktop",
          styles: { width: "1440px", height: "900px" },
        },
        laptop: {
          name: "13-inch laptop",
          styles: { width: "1280px", height: "720px" },
        },
        tablet: {
          name: "Tablet",
          styles: { width: "768px", height: "1024px" },
        },
        mobile: { name: "Mobile", styles: { width: "390px", height: "844px" } },
        smallMobile: {
          name: "Small mobile",
          styles: { width: "320px", height: "700px" },
        },
      },
    },
    a11y: { test: "todo" },
    controls: { expanded: true },
    docs: { codePanel: true },
  },
};
export default preview;
