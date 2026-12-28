import type { Preview } from "@storybook/nextjs-vite";
import "@fontsource-variable/manrope";
import { DesignTheme, type Theme } from "../components/design-system/sections";
import "../app/globals.css";
import "../app/transformation.css";
import "../app/media.css";
import "../app/footer.css";
import "../app/language-switcher.css";
import "../app/about.css";
import "../app/solutions.css";
import "../app/focused.css";
import "../app/home.css";
import "../app/journey.css";
import "../app/about-page.css";
import "../app/solutions-page.css";
import "../app/home-rhythm.css";
import "../app/resources-page.css";
import "../app/consent.css";
import "../app/catalogue.css";
import "../app/problem-explorer.css";
import "../app/solution-demo.css";
import "../app/crm-demo.css";
import "../app/quotes-demo.css";
import "../app/flow-demo.css";
import "../app/desk-demo.css";
import "../app/invoice-demo.css";
import "../app/forms-demo.css";
import "../app/ncr-demo.css";
import "../app/data-demo.css";
import "../app/demo-gallery.css";
import "../app/problems-hub.css";
import "../app/home-type.css";
import "../app/product-page.css";
import "../app/landing.css";
import "../app/home-redesign.css";
import "../app/marketing-cta.css";
import "../components/design-system/design-system.css";
import "./site-preview.css";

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
    (Story, context) =>
      context.parameters.siteChrome ? (
        <Story />
      ) : (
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
    nextjs: { appDirectory: true },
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
