import { translator } from "../solution-pages/kit";
import { siteRoute, solutionGroups, tailoredSolutions } from "../architecture";
import { homepageContent } from "../homepage-content";
import { PageFrame } from "../page-frame";
import { FAQSection, Hero, VisualCards } from "../sections";
import { scene, StoryScene } from "../story-scene";
import { heroActions, PageSection, SayingsIndex, Statement, type PageProps, type Question } from "./shared";
import type { Locale } from "@/lib/i18n";

/** What a customer says just before they need each solution. */
const sayings: Record<string, [en: string, es: string]> = {
  "quotes-rfqs": ["The customer needed that quote yesterday.", "El cliente necesitaba esa oferta ayer."],
  "estimating-bids": ["We’ve built one like this. What did it cost?", "Ya hicimos uno parecido. ¿Cuánto costó?"],
  "crm-manufacturers": ["Did anyone ever call them back?", "¿Alguien les devolvió la llamada?"],
  "email-automation": ["That email’s been sitting there since Tuesday.", "Ese correo lleva ahí desde el martes."],
  "social-media": ["Who has the Instagram password?", "¿Quién tiene la contraseña de Instagram?"],
  "customer-portal": ["They’re on the phone asking where their order is. Again.", "Otra vez al teléfono, preguntando por su pedido."],
  "invoice-bookkeeping": ["We ordered twenty. Why does this say twenty-four?", "Pedimos veinte. ¿Por qué pone veinticuatro?"],
  purchasing: ["The job’s ready to start and the parts aren’t here.", "El trabajo está listo y las piezas no han llegado."],
  "supplier-portal": ["Has our invoice been paid yet?", "¿Han pagado ya nuestra factura?"],
  "contractor-portal": ["He’s at the gate and his insurance ran out in March.", "Está en la puerta y su seguro caducó en marzo."],
  "production-tracking": ["Which machine is job 4471 on?", "¿En qué máquina está el trabajo 4471?"],
  "quality-management": ["Didn’t we fix this in January?", "¿Esto no lo arreglamos en enero?"],
  "iso-9001": ["The auditor’s coming on Thursday.", "La auditora viene el jueves."],
  "digitise-paperwork": ["I can’t read what he wrote.", "No entiendo lo que ha escrito."],
  "job-management": ["We finished three weeks ago and still haven’t invoiced.", "Acabamos hace tres semanas y sigue sin facturar."],
  "sensors-iot": ["It was fine until it stopped.", "Iba bien hasta que se paró."],
  "training-skills": ["Who else can run that machine?", "¿Quién más puede llevar esa máquina?"],
  "time-attendance": ["I’m still waiting for two timesheets.", "Todavía me faltan dos hojas de horas."],
  "health-safety": ["I told someone about that cable.", "Ya avisé a alguien de ese cable."],
  "employee-service-desk": ["How many days off do I have left?", "¿Cuántos días de vacaciones me quedan?"],
  "talk-to-your-documents": ["Ask Dave. Dave’s on holiday.", "Pregúntale a Paco. Paco está de vacaciones."],
  "talk-to-your-data": ["Can someone pull that report for me by lunch?", "¿Alguien me saca ese informe antes de comer?"],
};

export function solutionsFaq(lang: Locale): Question[] {
  const t = translator(lang);
  return [
    { question: t("Where should we start?", "¿Por dónde empezamos?"), answer: t("With the sentence you hear most often. If two sound equally familiar, choose the one with more waiting in it.", "Por la frase que más oyes. Si dos te suenan igual, elige aquella en la que más se espera.") },
    { question: t("Can we buy just one?", "¿Podemos contratar solo una?"), answer: t("Yes. Each one works by itself. They share the same records if you add another later.", "Sí. Cada una funciona sola. Si más adelante añades otra, comparten los mismos datos.") },
    { question: t("Which ones are tailored to us?", "¿Cuáles se hacen a medida?"), answer: t("The customer, supplier and contractor portals, estimating, and machine monitoring. They depend on your systems, your rules and your equipment, so we build each one for you. The scope and the price are agreed before we start.", "Los portales de clientes, proveedores y contratistas, los presupuestos a medida y la monitorización de equipos. Dependen de tus programas, tus reglas y tus máquinas, así que creamos cada uno para ti. El alcance y el precio se acuerdan antes de empezar.") },
    { question: t("What if another product suits us better?", "¿Y si otro producto nos conviene más?"), answer: t("We’ll tell you, and tell you which one.", "Te lo diremos, y te diremos cuál.") },
    ...(lang === "en-us" ? [{ question: "Which workflow should we automate first?", answer: "Pick a recent delay and trace it back one step. If a quote sat for days waiting on a price lookup, start with quoting. If a bill stalled over missing parts, start with receiving and invoice matching." }] : []),
  ];
}

export function SolutionsHub({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  const { industries } = homepageContent(lang);
  const text = (pair: [string, string]) => t(...pair);
  const groups = solutionGroups.slice(0, 5).map((group) => ({
    title: text(group.heading),
    rows: group.entries.map((entry) => ({ say: text(sayings[entry.id]), name: text(entry.name), path: entry.path!, note: tailoredSolutions.has(entry.id) ? t("Built for your company", "Hecho para tu empresa") : undefined })),
  }));
  return (
    <PageFrame lang={lang} theme={theme} page="solutions" path="/solutions">
      <Hero variant="wide" tone="dark"
        title={lang === "en-us" ? "What held up work this week?" : t("Which of these did you hear this week?", "¿Cuál de estas has oído esta semana?")}
        description={lang === "en-us" ? "An RFQ sat in the inbox. A vendor billed for parts you never received. Find the workflow that helps your team catch it next time." : t(
          "Business operations software for SMEs: practical solutions for sales, finance, production, people and data. You only need one to begin.",
          "Software de gestión empresarial para pymes: soluciones prácticas para ventas, finanzas, producción, personas y datos. Para empezar basta con una.")}
        actions={heroActions(lang, { label: t("Find your sentence", "Encuentra tu frase"), href: "#all" })}
        visual={<StoryScene large story={scene(
          ["Ben", t("Monday, 8:05 am", "lunes, 8:05"), "workflow"],
          [t("What was behind it", "Lo que había detrás"),
            [t("Quotes waiting", "Ofertas en espera"), "11", "attention"],
            [t("Oldest", "La más antigua"), t("6 days", "6 días"), "attention"],
            [t("Where they wait", "Dónde esperan"), t("Price lookup", "Buscar precios"), "info"]],
          [t("Start with quotes", "Empieza por las ofertas"), t("The rest can wait a quarter.", "El resto puede esperar un trimestre."), "neutral"],
          "matt", t("We’re *not short of work*. We’re *short of time to quote it*.", "*No nos falta trabajo*. *Nos falta tiempo para presupuestarlo*."))} />} />
      <PageSection id="all" title={t("Find your sentence.", "Encuentra tu frase.")}
        description={t("Every one of these is a job that somebody does by hand today. Follow the one that made you smile.", "Detrás de cada una hay un trabajo que hoy alguien hace a mano. Sigue la que te haya hecho sonreír.")}>
        <SayingsIndex lang={lang} groups={groups} />
      </PageSection>
      <VisualCards id="industries" columns={3} variant="image-first" tone="tint" items={industries.items}
        title={t("Or start from your kind of business.", "O empieza por tu tipo de empresa.")}
        description={t("The same solutions, in the order your industry usually needs them.", "Las mismas soluciones, en el orden en que tu sector suele necesitarlas.")}
        actions={[{ label: t("See all industries", "Ver todos los sectores"), href: siteRoute(lang, "/industries") }]} />
      <Statement lang={lang} title={t("Not on the list?", "¿No está en la lista?")} accent={t("Say it to us in your own words.", "Cuéntanoslo con tus palabras.")} />
      <FAQSection id="faq" layout="centered" tone="tint" title={t("Before you choose", "Antes de elegir")} items={solutionsFaq(lang)} />
    </PageFrame>
  );
}
