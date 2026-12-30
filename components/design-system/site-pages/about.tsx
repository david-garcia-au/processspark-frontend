import { getDictionary } from "@/lib/i18n";
import { readyPhones, site } from "@/lib/site";
import { translator } from "../solution-pages/kit";
import { siteRoute } from "../architecture";
import { PageFrame } from "../page-frame";
import { EditorialList, Hero } from "../sections";
import { scene, StoryScene } from "../story-scene";
import { heroActions, PageSection, Statement, type PageProps } from "./shared";

export function AboutPage({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  const { pillars } = getDictionary(lang).aboutPage;
  const areas: [string, string][] = [
    [pillars.manufacturing, t("Machine shops, assembly lines and plants that never stop.", "Talleres, líneas de montaje y plantas que nunca paran.")],
    [pillars.medical, t("Where every part needs a record behind it.", "Donde cada pieza necesita un registro detrás.")],
    [pillars.critical, t("Where “we think it’s fine” isn’t an answer.", "Donde «creemos que está bien» no es una respuesta.")],
    [pillars.vision, t("Teaching a camera to spot what a tired eye misses.", "Enseñar a una cámara a ver lo que un ojo cansado no ve.")],
    [pillars.cloud, t("Keeping data safe, separate and easy to get back.", "Datos seguros, separados y fáciles de recuperar.")],
  ];
  return (
    <PageFrame lang={lang} theme={theme} page="about" path="/about">
      <Hero variant="wide" tone="dark"
        title={t("We know the shop floor. We also write the software.", "Conocemos la planta. Y también hacemos el software.")}
        description={t(
          "More than 40 years of combined experience in manufacturing, process engineering and IT, working from Australia and Spain.",
          "Más de 40 años de experiencia combinada en fabricación, ingeniería de procesos y tecnología, desde España y Australia.")}
        actions={heroActions(lang, { label: t("How we work", "Cómo trabajamos"), href: "#how" })}
        visual={<StoryScene large story={scene(
          [t("A first call", "Una primera llamada"), t("15 minutes", "15 minutos"), "workflow"],
          [t("What we’d tell you", "Lo que te diríamos"),
            [t("Reading the emails", "Leer los correos"), t("AI can help", "La IA ayuda"), "success"],
            [t("Applying the discount", "Aplicar el descuento"), t("A rule is enough", "Basta una regla"), "info"],
            [t("Agreeing the price", "Acordar el precio"), t("Keep your person", "Déjalo a tu gente"), "attention"]],
          [t("You leave with an answer", "Te vas con una respuesta"), t("Even when it’s “don’t buy anything”.", "Aunque sea «no compres nada»."), "success"],
          "matt", t("We *lose half of Monday* to quotes. *Can AI fix that*?", "*Perdemos medio lunes* con las ofertas. *¿Lo arregla la IA*?"))} />} />
      <PageSection title={t("Forty years, five kinds of work.", "Cuarenta años, cinco tipos de trabajo.")}
        description={t("Different industries, same lesson: the people doing the job already know what’s wrong with it. Our part is to listen, and then build something they’ll use.", "Sectores distintos y una misma lección: quien hace el trabajo ya sabe qué falla. Lo nuestro es escuchar y crear algo que vayan a usar.")}>
        <dl className="pg-areas">{areas.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
      </PageSection>
      <EditorialList id="how" tone="tint" layout="columns" columns={4} title={t("How we work.", "Cómo trabajamos.")}
        items={[
          { title: t("We watch first", "Primero miramos"), description: t("We ask to see the job as it’s done, not as the manual says it is.", "Pedimos ver el trabajo como se hace, no como dice el manual.") },
          { title: t("We start small", "Empezamos por poco"), description: t("One team, one quarter. You can stop when the pilot ends.", "Un equipo, un trimestre. Al acabar el piloto puedes parar.") },
          { title: t("A person decides", "Decide una persona"), description: t("AI reads, compares and prepares. Your people approve.", "La IA lee, compara y prepara. Tu gente aprueba.") },
          { title: t("We’ll say no", "Sabemos decir que no"), description: t("If another product suits you better, we’ll tell you which.", "Si otro producto te conviene más, te diremos cuál.") },
        ]} />
      <PageSection title={t("Two places. One team.", "Dos lugares. Un equipo.")}>
        <ul className="pg-places">
          {readyPhones().map((phone) => <li key={phone.region}><h3>{phone.label[lang]}</h3><a href={`tel:${phone.tel}`}>{phone.display}</a></li>)}
          <li><h3>{t("Anywhere else", "Desde cualquier lugar")}</h3><a href={`mailto:${site.email}`}>{site.email}</a></li>
        </ul>
        <p className="pg-after"><a className="psds-text-link" href={siteRoute(lang, "/services")}>{t("See what we can do for you", "Mira qué podemos hacer por ti")}</a></p>
      </PageSection>
      <Statement lang={lang} title={t("You know the problem.", "Tú conoces el problema.")} accent={t("Tell us about it.", "Cuéntanoslo.")} />
    </PageFrame>
  );
}
