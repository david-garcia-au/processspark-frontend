import { translator } from "../solution-pages/kit";
import { serviceEntries } from "../architecture";
import { PageFrame } from "../page-frame";
import { EditorialList, FAQSection, Hero } from "../sections";
import { scene, StoryScene } from "../story-scene";
import { heroActions, PageSection, SayingsIndex, Statement, type PageProps, type Question } from "./shared";
import type { Locale } from "@/lib/i18n";

const sayings: Record<string, { say: [string, string]; note: [string, string] }> = {
  "ai-consulting": { say: ["Everyone says we should use AI. For what, exactly?", "Todos dicen que usemos IA. ¿Para qué, exactamente?"],
    note: ["We look at the work and tell you where AI helps, where a simple rule is enough and what to leave alone.", "Miramos el trabajo y te decimos dónde ayuda la IA, dónde basta una regla y qué es mejor no tocar."] },
  implementation: { say: ["The last software we bought is still in the box.", "El último programa que compramos sigue sin usarse."],
    note: ["One team, one quarter, your own data. Then you decide whether to carry on.", "Un equipo, un trimestre y tus propios datos. Después decides si sigues."] },
  integration: { say: ["We type the same order into three systems.", "Escribimos el mismo pedido en tres programas."],
    note: ["We connect the systems you want to keep, so an order is entered once.", "Conectamos los sistemas que quieres conservar para escribir cada pedido una sola vez."] },
  "custom-software": { say: ["It all runs on one spreadsheet. Don’t touch it.", "Todo depende de una hoja de cálculo. No la toques."],
    note: ["We build the tool your business really uses, with its history and its odd rules.", "Creamos la herramienta que tu empresa usa de verdad, con su historia y sus reglas raras."] },
};

export function servicesFaq(lang: Locale): Question[] {
  const t = translator(lang);
  return [
    { question: t("What does the first call cost?", "¿Cuánto cuesta la primera llamada?"), answer: t("Nothing. It takes 15 minutes, and if we can’t help we’ll say so.", "Nada. Dura 15 minutos y, si no podemos ayudarte, te lo diremos.") },
    { question: t("How much is a project?", "¿Cuánto cuesta un proyecto?"), answer: t("It depends on the work, so we don’t publish a price that would be wrong for you. You agree the scope and the price in writing before anything starts.", "Depende del trabajo, así que no publicamos un precio que no te serviría. Acuerdas el alcance y el precio por escrito antes de empezar.") },
    { question: t("Do we need an IT department?", "¿Necesitamos un departamento de informática?"), answer: t("No. We need someone who knows how the work is done and an hour or two of their week.", "No. Necesitamos a alguien que sepa cómo se hace el trabajo y una o dos horas suyas por semana.") },
    { question: t("Do you work with companies in the US?", "¿Trabajáis con empresas de toda España?"), answer: t("Yes, remotely. We work from Australia and Spain, so we agree meeting times that suit your day.", "Sí. Trabajamos desde España y Australia, y casi todo se puede hacer a distancia.") },
    ...(lang === "en-us" ? [{ question: "What should I bring to a discovery call?", answer: "The call is free. Bring a walkthrough of one recent job, with sensitive details removed. Show us where someone had to rekey data, wait for approval or track down a missing document." }] : []),
  ];
}

export function ServicesHub({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  const text = (pair: [string, string]) => pair[lang === "es" ? 1 : 0];
  return (
    <PageFrame lang={lang} theme={theme} page="services" path="/services">
      <Hero variant="wide" tone="dark"
        title={lang === "en-us" ? "Bring us one slow workflow." : t("Bring us the job nobody wants to do.", "Tráenos el trabajo que nadie quiere hacer.")}
        description={lang === "en-us" ? "Show us a recent order, invoice or service ticket. We’ll help you decide what to automate, what to connect and where a person should review the work." : t(
          "AI automation services for SMEs: consulting, implementation, systems integration and custom software. We start small and measure what changed.",
          "Servicios de automatización con IA para pymes: consultoría, implantación, integración de sistemas y software a medida. Empezamos por algo pequeño y medimos el cambio.")}
        actions={heroActions(lang, { label: t("See the four services", "Ver los cuatro servicios"), href: "#services" })}
        visual={<StoryScene large story={scene(
          ["Sarah", t("first call, 15 minutes", "primera llamada, 15 minutos"), "workflow"],
          [t("What we agreed to try", "Lo que acordamos probar"),
            [t("One job", "Un trabajo"), t("Weekly timesheets", "Hojas de horas"), "info"],
            [t("One team", "Un equipo"), t("Nine people", "Nueve personas"), "info"],
            [t("Friday work today", "Los viernes, hoy"), t("5 hours", "5 horas"), "attention"]],
          [t("We measure it again in 12 weeks", "Lo medimos otra vez en 12 semanas"), t("Then Sarah decides.", "Y entonces decide Sarah."), "neutral"],
          "sarah", t("I spend *every Friday* typing up *timesheets*. I didn’t train for this.", "Paso *todos los viernes* pasando *hojas de horas*. No estudié para esto."))} />} />
      <PageSection id="services" title={t("Four ways we can help.", "Cuatro formas de ayudarte.")}
        description={t("They often run one after another. Begin wherever you are now.", "Suelen ir una detrás de otra. Empieza desde donde estés.")}>
        <SayingsIndex lang={lang} groups={[
          { title: t("Plan and start", "Planificar y empezar"), entries: serviceEntries.slice(0, 2) },
          { title: t("Connect and build", "Conectar y crear"), entries: serviceEntries.slice(2) },
        ].map((group) => ({ title: group.title, rows: group.entries.map((entry) => ({ say: text(sayings[entry.id].say), note: text(sayings[entry.id].note), name: text(entry.name), path: entry.path! })) }))} />
      </PageSection>
      <Statement lang={lang} title={t("You shouldn’t have to bet the year on it.", "No deberías jugarte el año entero.")} accent={t("Try it with one team first.", "Pruébalo antes con un equipo.")} />
      <EditorialList id="promises" tone="tint" layout="columns" columns={4} title={t("What you can hold us to.", "Lo que puedes exigirnos.")}
        items={[
          { title: t("The first call is free", "La primera llamada es gratis"), description: t("Fifteen minutes to see whether there’s a job worth fixing.", "Quince minutos para ver si hay un trabajo que valga la pena arreglar.") },
          { title: t("One team, one quarter", "Un equipo, un trimestre"), description: t("That’s the pilot. You can stop when it ends.", "Ese es el piloto. Al terminar, puedes parar.") },
          { title: t("Price before work", "El precio, antes"), description: t("You approve the scope and the price before we start.", "Apruebas el alcance y el precio antes de empezar.") },
          { title: t("An honest no", "Un no sincero"), description: t("If another product suits you better, we’ll recommend it.", "Si otro producto te conviene más, te lo recomendaremos.") },
        ]} />
      <FAQSection id="faq" layout="centered" tone="light" title={t("Before you call", "Antes de llamar")} items={servicesFaq(lang)} />
    </PageFrame>
  );
}
