import { ArrowRight } from "lucide-react";
import { translator } from "../solution-pages/kit";
import { localized, platformModules, siteRoute } from "../architecture";
import { DemoShowcase } from "../demo-showcase";
import { demoPlacements } from "../demo-placement";
import { PageFrame } from "../page-frame";
import { Portrait, type PortraitName } from "../portrait";
import { FAQSection, Hero } from "../sections";
import { scene, StoryScene } from "../story-scene";
import { heroActions, PageSection, Statement, type PageProps, type Question } from "./shared";
import type { Locale } from "@/lib/i18n";

export function platformFaq(lang: Locale): Question[] {
  const t = translator(lang);
  return [
    { question: t("Do we have to use all of it?", "¿Tenemos que usarla entera?"), answer: t("No. Most companies start with one part, such as quotes or training, and add others when it has earned its place.", "No. Lo habitual es empezar por una parte, como ofertas o formación, y añadir otras cuando haya demostrado que sirve.") },
    { question: t("Is it an ERP?", "¿Es un ERP?"), answer: t("It does some of the same jobs, but it isn’t meant to replace your accounting. Many customers keep their ERP and use this for the work around it.", "Hace parte de lo mismo, pero no pretende sustituir tu contabilidad. Puedes mantener tu ERP y usar esto para el trabajo que hay alrededor.") },
    { question: t("Can it connect to our existing software?", "¿Se conecta con nuestro software actual?"), answer: t("Often, yes. We look at each system and tell you what can be connected before you commit to anything.", "A menudo, sí. Revisamos cada sistema y te decimos qué se puede conectar antes de que te comprometas a nada.") },
    { question: t("Who sets it up?", "¿Quién la configura?"), answer: t("You can, we can, or we do it together. It depends on how much time your team has.", "Podéis hacerlo vosotros, nosotros o juntos. Depende del tiempo que tenga tu equipo.") },
    ...(lang === "en-us" ? [{ question: "Can we start with just one workflow?", answer: "Yes. For example, start by tracking customer POs. Add purchasing or production when those teams are ready to work from the same records." }] : []),
  ];
}

export function PlatformPage({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  const steps: [PortraitName, string, string, string][] = [
    ["matt", "Matt", t("Quote accepted", "Oferta aceptada"), t("The order opens itself.", "El pedido se abre solo.")],
    ["john", "Tom", t("Seals ordered", "Juntas pedidas"), t("The job said how many.", "El trabajo decía cuántas.")],
    ["zoe", "Zoe", t("40 built and checked", "40 montadas y revisadas"), t("Each with its own serial number.", "Cada una con su número de serie.")],
    ["sarah", "Sarah", t("Customer told", "Cliente avisado"), t("They leave on Thursday’s truck.", "Salen en el camión del jueves.")],
    ["marta", "Marta", t("Invoice sent", "Factura enviada"), t("She didn’t have to ask anyone.", "No ha tenido que preguntar a nadie.")],
  ];
  return (
    <PageFrame lang={lang} theme={theme} page="platform" path="/platform">
      <Hero variant="wide" tone="dark"
        title={lang === "en-us" ? "One order. One record across teams." : t("Enter it once. Everyone works from it.", "Escríbelo una vez. Todos trabajan con ello.")}
        description={lang === "en-us" ? "Sales enters the PO once. Purchasing sees what to buy, the shop sees what to build, and quality can check the same order before it ships." : t(
          "A business management platform for SMEs. Sales, purchasing, production, quality and people share the same records, so nobody has to ask twice.",
          "Una plataforma de gestión para pymes. Ventas, compras, producción, calidad y personas comparten los mismos datos, y nadie tiene que preguntar dos veces.")}
        actions={heroActions(lang, { label: t("See it in action", "Míralo en acción"), href: "#interactive-demos" })}
        visual={<StoryScene large story={scene(
          ["Anna", "Tandrel Packaging", "mail"],
          [t("Order PO-4471, already in", "Pedido PO-4471, ya registrado"),
            [t("Purchasing", "Compras"), t("Seals to order", "Pedir juntas"), "attention"],
            [t("Production", "Producción"), t("Job planned", "Trabajo planificado"), "success"],
            [t("Finance", "Finanzas"), t("Terms agreed", "Condiciones acordadas"), "success"]],
          [t("Three teams started from one email", "Tres equipos empezaron con un correo"), t("Matt only approved it.", "Matt solo lo aprobó."), "success"],
          "matt", t("Please go ahead with *the 40 valves*. Our order is *PO-4471*.", "Adelante con *las 40 válvulas*. Nuestro pedido es el *PO-4471*."))} />} />

      <PageSection id="one-order" title={t("One order. Five people. Nobody typed it twice.", "Un pedido. Cinco personas. Nadie lo ha escrito dos veces.")}
        description={t("Follow PO-4471 through the company. Each person adds their part and passes it on with everything that came before.", "Sigue el pedido PO-4471 por la empresa. Cada persona añade su parte y lo pasa con todo lo anterior.")}>
        <div className="pg-order">
          <p className="pg-order-no">PO-4471</p>
          <ol>
            {steps.map(([face, name, what, why], i) => (
              <li key={name + i}><Portrait name={face} /><p><span>{name}</span><strong>{what}</strong>{why}</p></li>
            ))}
          </ol>
        </div>
      </PageSection>

      <PageSection id="modules" tone="tint" title={t("Fifteen parts. Turn on the ones you need.", "Quince partes. Activa las que necesites.")}
        description={t("They share customers, products, people and permissions, so the second one is quicker to start than the first.", "Comparten clientes, productos, personas y permisos. La segunda se pone en marcha antes que la primera.")}>
        <ul className="pg-modules">
          {platformModules.map((module) => (
            <li key={module.id} id={"module-" + module.id}>
              <a href={siteRoute(lang, module.path!)}><strong>{localized(lang, module.name)}<ArrowRight size={18} aria-hidden="true" /></strong><span>{localized(lang, module.description!)}</span></a>
            </li>
          ))}
        </ul>
      </PageSection>

      <DemoShowcase lang={lang} ids={demoPlacements.platform} libraryHref={siteRoute(lang, "/demos")}
        title={t("Pass a job from one team to the next.", "Pasa un trabajo de un equipo a otro.")}
        description={t("Choose a purchase, a new project, a factory job or a new starter.", "Elige una compra, un proyecto, una orden de fabricación o una incorporación.")} />
      <Statement lang={lang} title={t("You don’t need to change everything.", "No tienes que cambiarlo todo.")} accent={t("Change the part that hurts.", "Cambia la parte que duele.")} />
      <FAQSection id="faq" layout="centered" tone="tint" title={t("Before you ask for a quote", "Antes de pedir presupuesto")} items={platformFaq(lang)} />
    </PageFrame>
  );
}
