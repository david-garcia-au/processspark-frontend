import type { Locale } from "@/lib/i18n";
import { translator } from "../solution-pages/kit";
import { PageFrame } from "../page-frame";
import { EditorialList, FAQSection, Hero } from "../sections";
import { scene, StoryScene } from "../story-scene";
import { heroActions, PageSection, Statement, type PageProps, type Question } from "./shared";

export function securityFaq(lang: Locale): Question[] {
  const t = translator(lang);
  return [
    { question: t("Where is our data kept?", "¿Dónde se guardan nuestros datos?"), answer: t("On Amazon Web Services. We confirm the hosting region for your company before you start.", "En Amazon Web Services. Confirmamos la región de alojamiento de tu empresa antes de empezar.") },
    { question: t("Can we restore data ourselves?", "¿Podemos restaurar los datos nosotros?"), answer: t("Not yet. Our team does it when you ask. How long it takes depends on how much has to be recovered.", "Todavía no. Lo hace nuestro equipo cuando lo pides. El tiempo depende de cuánto haya que recuperar.") },
    { question: t("What happens to our data when AI is used?", "¿Qué pasa con nuestros datos cuando se usa IA?"), answer: t("For each job we agree what information the AI needs, how it is processed, where it is hosted and who reviews the result.", "Para cada tarea acordamos qué información necesita la IA, cómo se procesa, dónde se aloja y quién revisa el resultado.") },
    { question: t("Do you hold ISO 27001 or SOC 2 certification?", "¿Tenéis certificación ISO 27001 o SOC 2?"), answer: t("No, we don’t hold either today. If you need specific controls, tell us and we’ll answer them one by one.", "No, hoy no tenemos ninguna de las dos. Si necesitas controles concretos, dínoslo y te responderemos uno a uno.") },
  ];
}

export function SecurityPage({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  return (
    <PageFrame lang={lang} theme={theme} page="resources" path="/resources/cybersecurity">
      <Hero variant="wide" tone="dark"
        title={t("Somebody will press the wrong button.", "Alguien pulsará el botón equivocado.")}
        description={t(
          "ProcessSpark keeps your business data separate, encrypted and recoverable. If something is deleted by mistake, we can take you back to the second before.",
          "ProcessSpark mantiene los datos de tu empresa separados, cifrados y recuperables. Si algo se borra por error, podemos volver al segundo anterior.")}
        actions={heroActions(lang, { label: t("See how it works", "Mira cómo funciona"), href: "#recovery" })}
        visual={<StoryScene large story={scene(
          ["Grace", t("Tuesday, 10:43 am", "martes, 10:43"), "document"],
          [t("Customer prices", "Precios de clientes"),
            [t("Overwritten at", "Sobrescritos a las"), "10:42:07", "attention"],
            [t("Prices changed", "Precios cambiados"), t("1,214", "1.214"), "attention"],
            [t("Restored to", "Restaurados a las"), "10:42:06", "success"]],
          [t("As if it never happened", "Como si no hubiera pasado"), t("Our team restored it when Grace asked.", "Nuestro equipo los restauró cuando Grace lo pidió."), "success"],
          "marta", t("I’ve *imported last year’s price list* *over this year’s*.", "He *importado la tarifa del año pasado* *encima de la de este año*."))} />} />
      <PageSection id="recovery" title={t("Any second of the last 35 days.", "Cualquier segundo de los últimos 35 días.")}
        description={t("Changes are recorded as they happen. Tell us when it went wrong and our team restores your data to the moment before.", "Los cambios se registran a medida que ocurren. Dinos cuándo se torció y nuestro equipo restaura tus datos al momento anterior.")}>
        <div className="pg-days" role="img" aria-label={t("35 days, with the day of the mistake marked", "35 días, con el día del error señalado")}>
          {Array.from({ length: 35 }, (_, i) => <i key={i} data-mark={i === 27} />)}
        </div>
        <div className="pg-days-key"><p><strong>{t("35 days ago", "Hace 35 días")}</strong></p><p><strong>{t("The import, 10:42:07", "La importación, 10:42:07")}</strong>{t("You go back to 10:42:06.", "Vuelves a las 10:42:06.")}</p><p><strong>{t("Today", "Hoy")}</strong></p></div>
      </PageSection>
      <EditorialList tone="tint" layout="columns" columns={3} title={t("Three things we do before you need them.", "Tres cosas que hacemos antes de que las necesites.")}
        items={[
          { title: t("Know who’s coming in", "Saber quién entra"), description: t("Everyone signs in with their own account. Anyone who can work from outside the company needs a second step. Our own administrators use single sign-on, with no long-lived passwords or keys.", "Cada persona entra con su cuenta. Quien puede trabajar desde fuera de la empresa necesita un segundo paso. Nuestros administradores usan inicio de sesión único, sin contraseñas ni claves de larga duración.") },
          { title: t("Keep companies apart", "Separar a cada empresa"), description: t("Your data is separated from other customers’ at the database level. It is encrypted when it travels and when it is stored.", "Tus datos están separados de los de otros clientes en la propia base de datos. Se cifran cuando viajan y cuando se guardan.") },
          { title: t("Protect what matters most", "Proteger lo más importante"), description: t("The main tables can’t be deleted by accident, and every change of the last 35 days can be undone on request.", "Las tablas principales no se pueden borrar por accidente y cualquier cambio de los últimos 35 días se puede deshacer si lo pides.") },
        ]} />
      <Statement lang={lang} title={t("Got a security questionnaire?", "¿Tienes un cuestionario de seguridad?")} accent={t("Send it over.", "Envíanoslo.")} />
      <FAQSection id="faq" layout="centered" tone="tint" title={t("What people ask us", "Lo que nos preguntan")} items={securityFaq(lang)} />
    </PageFrame>
  );
}
