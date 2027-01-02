import type { ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import type { Theme } from "./sections";
import { AboutPage } from "./site-pages/about";
import { DemosPage } from "./site-pages/demos-page";
import { IndustriesHub } from "./site-pages/industries-hub";
import { PartnersPage } from "./site-pages/partners";
import { PlatformPage } from "./site-pages/platform";
import { PricingPage } from "./site-pages/pricing";
import { PrivacyPage } from "./site-pages/privacy";
import { ProblemsHub } from "./site-pages/problems-hub";
import { ArticlesPage, DownloadsPage, ResourcesHub } from "./site-pages/resources";
import { SecurityPage } from "./site-pages/security";
import { ServicesHub } from "./site-pages/services-hub";
import { SolutionsHub } from "./site-pages/solutions-hub";
import type { PageProps } from "./site-pages/shared";

/** Story names set the URLs that solution-pages/paths.ts links to. */
const meta = {
  title: "Page templates/Site pages",
  parameters: { layout: "fullscreen", siteChrome: true },
} satisfies Meta;
export default meta;
type Story = StoryObj<PageProps>;
const story = (Page: ComponentType<PageProps>, lang: "en" | "es"): Story => ({ render: (_, ctx) => <Page lang={lang} theme={ctx.globals.brand as Theme} /> });

export const PlatformEnglish = story(PlatformPage, "en");
export const PlatformSpanish = story(PlatformPage, "es");
export const PricingEnglish = story(PricingPage, "en");
export const PricingSpanish = story(PricingPage, "es");
export const SolutionsEnglish = story(SolutionsHub, "en");
export const SolutionsSpanish = story(SolutionsHub, "es");
export const ServicesEnglish = story(ServicesHub, "en");
export const ServicesSpanish = story(ServicesHub, "es");
export const IndustriesEnglish = story(IndustriesHub, "en");
export const IndustriesSpanish = story(IndustriesHub, "es");
export const ProblemsEnglish = story(ProblemsHub, "en");
export const ProblemsSpanish = story(ProblemsHub, "es");
export const ResourcesEnglish = story(ResourcesHub, "en");
export const ResourcesSpanish = story(ResourcesHub, "es");
export const ArticlesEnglish = story(ArticlesPage, "en");
export const ArticlesSpanish = story(ArticlesPage, "es");
export const DownloadsEnglish = story(DownloadsPage, "en");
export const DownloadsSpanish = story(DownloadsPage, "es");
export const DemosEnglish = story(DemosPage, "en");
export const DemosSpanish = story(DemosPage, "es");
export const SecurityEnglish = story(SecurityPage, "en");
export const SecuritySpanish = story(SecurityPage, "es");
export const AboutEnglish = story(AboutPage, "en");
export const AboutSpanish = story(AboutPage, "es");
export const PartnersEnglish = story(PartnersPage, "en");
export const PartnersSpanish = story(PartnersPage, "es");
export const PrivacyEnglish = story(PrivacyPage, "en");
export const PrivacySpanish = story(PrivacyPage, "es");
