import { translator } from "../solution-pages/kit";
import { PageFrame } from "../page-frame";
import { Hero } from "../sections";
import { DemoLibrary } from "./demos";
import { PageSection, Statement, type PageProps } from "./shared";

export function DemosPage({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  return (
    <PageFrame lang={lang} theme={theme} page="demos" path="/demos">
      <Hero variant="compact" tone="dark" title={t("Try it before anyone calls you.", "Pruébalo antes de que nadie te llame.")}
        description={t("Fifteen interactive software demos of real tasks. The companies are made up. The problems aren’t.", "Quince demos interactivas de tareas reales. Las empresas son inventadas. Los problemas, no.")} />
      <PageSection title={t("Pick a job and press run.", "Elige un trabajo y ponlo en marcha.")}><DemoLibrary lang={lang} /></PageSection>
      <Statement lang={lang} title={t("It’s better with your own data.", "Mejor con tus propios datos.")} accent={t("Send us one example.", "Envíanos un ejemplo.")} />
    </PageFrame>
  );
}
