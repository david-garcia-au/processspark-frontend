import { translator } from "../solution-pages/kit";
import { isProblemPageId, problem, problemsByGroup, type ProblemId } from "@/lib/catalogue";
import { phrases } from "@/lib/i18n/br-phrases";
import { pageSeo } from "@/lib/seo-pages";
import { PageFrame } from "../page-frame";
import { Hero } from "../sections";
import { scene, StoryScene } from "../story-scene";
import { heroActions, pageName, PageSection, SayingsIndex, Statement, type PageProps } from "./shared";

/** Problems that now have a closer answer than the catalogue's first product. */
const answers: Partial<Record<ProblemId, string>> = {
  "repeat-faults": "/solutions/quality-management",
  "workforce-records": "/solutions/training-skills",
  "leaver-knowledge": "/solutions/talk-to-your-documents",
};
export const problemSolution = (id: ProblemId) => answers[id] ?? `/solutions/${problem("en", id).products[0]}`;

/** Catalogue copy is English for pt-br, so it is looked up in the phrase table. */
const brText = (lang: PageProps["lang"], text: string) => (lang === "pt-br" ? phrases[text] ?? text : text);
export function ProblemsHub({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  const groups = problemsByGroup(lang).groups.map((group) => ({
    title: brText(lang, group.heading),
    rows: group.problemIds.map((id) => {
      const item = problem(lang, id);
      const path = problemSolution(id);
      return {
        id, say: brText(lang, item.statement), note: brText(lang, item.change), name: pageName(lang, path), path,
        ...(isProblemPageId(id) ? { more: { label: `${t("Read the guide", "Lee la guía")}: ${pageSeo(lang, `/problems/${id}`).title}`, path: `/problems/${id}` } } : {}),
      };
    }),
  }));
  return (
    <PageFrame lang={lang} theme={theme} page="problems" path="/problems">
      <Hero variant="wide" tone="dark"
        title={lang === "en-us" ? "Which of these 20 delays costs you time?" : t("Twenty things people say before they call us.", "Veinte cosas que nos dicen antes de llamarnos.")}
        description={lang === "en-us" ? "A quote waits for pricing. A crew leaves without a signed checklist. Find a familiar problem and see what your team can change first." : t(
          "Business process automation examples from real working days. Find the sentence your team keeps repeating and see what could change.",
          "Ejemplos de automatización de procesos del día a día. Encuentra la frase que repite tu equipo y mira qué podría cambiar.")}
        actions={heroActions(lang, { label: t("See all twenty", "Ver las veinte"), href: "#problems" })}
        visual={<StoryScene large story={scene(
          ["Marta", t("Friday, 5:20 pm", "viernes, 17:20"), "document"],
          [t("What it cost this week", "Lo que ha costado esta semana"),
            [t("Delivery notes typed", "Albaranes pasados a mano"), "46", "info"],
            [t("Time", "Tiempo"), t("4 hours", "4 horas"), "attention"],
            [t("Typing mistakes", "Errores al teclear"), "3", "attention"]],
          [t("This one can go first", "Este puede ser el primero"), t("It happens every week.", "Pasa todas las semanas."), "neutral"],
          "marta", t("I’m *typing in* what someone else *already typed*.", "Estoy *escribiendo* lo que otra persona *ya escribió*."))} />} />
      <PageSection id="problems" title={t("Does one of these sound like you?", "¿Te suena alguna de estas?")}
        description={lang === "en-us" ? "Pick a situation from your last shift or service call. Follow the link to see a practical first step and what to measure." : t("On the left, the problem as people describe it. On the right, what changes and where to read more.", "A la izquierda, el problema tal como nos lo cuentan. A la derecha, qué cambia y dónde leer más.")}>
        <SayingsIndex lang={lang} groups={groups} />
      </PageSection>
      <Statement lang={lang} title={t("Yours isn’t here?", "¿El tuyo no está?")} accent={t("It’s probably a cousin of one that is.", "Seguro que es pariente de alguno.")} />
    </PageFrame>
  );
}
