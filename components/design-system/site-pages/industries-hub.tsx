import { translator } from "../solution-pages/kit";
import { siteRoute } from "../architecture";
import { PageFrame } from "../page-frame";
import { FAQSection, FeatureShowcase, Hero } from "../sections";
import { scene, StoryScene } from "../story-scene";
import { heroActions, Statement, type PageProps, type Question } from "./shared";
import type { Locale } from "@/lib/i18n";

export function industriesFaq(lang: Locale): Question[] {
  const t = translator(lang);
  return [
    { question: t("We’re not in any of these. Can you still help?", "No somos de ninguno de estos sectores. ¿Podéis ayudarnos?"), answer: t("Probably. If your day runs on email, spreadsheets and paper, the problems are much the same. Tell us about one and we’ll be straight with you.", "Seguramente. Si tu día depende del correo, las hojas de cálculo y el papel, los problemas se parecen mucho. Cuéntanos uno y te responderemos con sinceridad.") },
    { question: t("Is this for SMEs?", "¿Es para pymes?"), answer: t("Yes, especially when work passes between several teams, because that’s where things get lost. If an off-the-shelf product would cost you less and do enough, we’ll say so.", "Sí, sobre todo cuando el trabajo pasa por varios equipos, porque ahí es donde se pierden las cosas. Si un producto estándar te cuesta menos y es suficiente, te lo diremos.") },
    ...(lang === "en-us" ? [{ question: "Can a manufacturer use the field service tools too?", answer: "Yes. A shop that also services equipment can start with production tracking and add field inspections for its service crews. We’ll map where the two teams need to share information." }] : []),
  ];
}

export function IndustriesHub({ lang = "en", theme }: PageProps) {
  const t = translator(lang);
  return (
    <PageFrame lang={lang} theme={theme} page="industries" path="/industries">
      <Hero variant="wide" tone="dark"
        title={lang === "en-us" ? "What’s waiting on your desk?" : t("We know what your Monday looks like.", "Sabemos cómo son tus lunes.")}
        description={lang === "en-us" ? "A rush order, a service call or a stack of client receipts? See how teams in your industry get that work moving." : t(
          "Process automation by industry: software for manufacturers, equipment maintenance companies and accounting firms.",
          "Automatización de procesos por sector: software para fábricas, empresas de mantenimiento y asesorías.")}
        actions={heroActions(lang, { label: t("Find your industry", "Encuentra tu sector"), href: "#manufacturing" })}
        visual={<StoryScene large story={scene(
          [t("Three phones", "Tres teléfonos"), t("Monday, 8:30 am", "lunes, 8:30"), "workflow"],
          [t("Three businesses, one morning", "Tres empresas, una mañana"),
            [t("The factory", "La fábrica"), t("“Where’s my order?”", "«¿Y mi pedido?»"), "info"],
            [t("The service company", "El servicio técnico"), t("“It’s stopped again.”", "«Se ha vuelto a parar.»"), "attention"],
            [t("The accountant", "La asesoría"), t("“Which invoices?”", "«¿Qué facturas?»"), "info"]],
          [t("All three answers are already written down", "Las tres respuestas ya están escritas"), t("Somebody just has to find them.", "Solo falta encontrarlas."), "neutral"],
          "marta", t("*Can I call you back?* I need to *ask someone*.", "*¿Te llamo luego?* Tengo que *preguntárselo a alguien*."))} />} />
      <FeatureShowcase id="manufacturing" title={t("Manufacturing", "Fabricación")}
        description={t("Orders come in by email, jobs move on paper, and the person who knows where everything is has gone to lunch.", "Los pedidos llegan por correo, los trabajos se mueven en papel y quien sabe dónde está todo se ha ido a comer.")}
        bullets={[t("Quotes out the same day, checked by your team", "Ofertas el mismo día, revisadas por tu equipo"), t("Every job visible without walking the floor", "Cada trabajo a la vista, sin recorrer la planta"), t("Defects recorded, held and followed up", "Defectos registrados, retenidos y con seguimiento")]}
        visual={<StoryScene story={scene(
          [t("Harbour Water", "Harbour Water"), t("on the phone", "por teléfono"), "workflow"],
          [t("Job for 6 pump skids", "Orden de 6 equipos de bombeo"), [t("Finished", "Terminados"), "3", "success"], [t("On the bench", "En el puesto"), "2", "info"], [t("On hold", "Retenido"), "1", "attention"]],
          [t("Sarah answers on the first call", "Sarah responde a la primera"), t("Five on Friday, one to confirm.", "Cinco el viernes y uno por confirmar."), "success"],
          "sarah", t("Will *all six* be ready *by Friday*?", "¿Estarán *los seis* *el viernes*?"))} />}
        actions={[{ label: t("Explore manufacturing", "Explorar fabricación"), href: siteRoute(lang, "/industries/manufacturing") }]} />
      <FeatureShowcase id="equipment-maintenance" tone="tint" reverse title={t("Equipment maintenance", "Mantenimiento de equipos")}
        description={t("Your technicians know the machines. The office knows the contracts. The customer only knows it’s broken.", "Tus técnicos conocen las máquinas. La oficina conoce los contratos. El cliente solo sabe que no funciona.")}
        bullets={[t("The machine’s history on the technician’s phone", "El historial de la máquina en el móvil del técnico"), t("Preventive visits booked before they are late", "Revisiones preventivas reservadas a tiempo"), t("The invoice ready when the job is", "La factura lista cuando acaba el trabajo")]}
        visual={<StoryScene story={scene(
          ["Liam", t("Lift 2, City Hospital", "Ascensor 2, hospital"), "layers"],
          [t("Last three visits", "Últimas tres visitas"), [t("January", "Enero"), t("Door sensor", "Sensor de puerta"), "info"], [t("March", "Marzo"), t("Door sensor", "Sensor de puerta"), "attention"], [t("Today", "Hoy"), t("Door sensor?", "¿Sensor de puerta?"), "attention"]],
          [t("Liam checks the wiring instead", "Liam revisa el cableado"), t("The sensor was never the fault.", "El sensor nunca fue el problema."), "success"],
          "matt", t("The *doors won’t close*. It’s *the same as last time*.", "*Las puertas no cierran*. *Igual que la última vez*."))} />}
        actions={[{ label: t("Explore equipment maintenance", "Explorar mantenimiento"), href: siteRoute(lang, "/industries/equipment-maintenance") }]} />
      <FeatureShowcase id="accounting-firms" title={t("Accounting firms", "Asesorías y despachos")}
        description={t("The numbers are the easy part. Getting them from the client before the deadline is the job.", "Los números son lo fácil. Lo difícil es que el cliente los envíe antes del plazo.")}
        bullets={[t("Each client sees exactly what’s missing", "Cada cliente ve exactamente qué le falta"), t("Invoices read and ready to check", "Facturas leídas y listas para revisar"), t("Nothing posted until you approve it", "Nada se contabiliza sin tu aprobación")]}
        visual={<StoryScene story={scene(
          ["Peak Cycles", t("two days before the deadline", "dos días antes del plazo"), "mail"],
          [t("What they still owe", "Lo que falta"), [t("Sales", "Ventas"), t("Received", "Recibidas"), "success"], [t("Purchases", "Compras"), t("Received", "Recibidas"), "success"], [t("Fuel receipts", "Tiques de gasolina"), t("Missing", "Faltan"), "attention"]],
          [t("They arrive in ten minutes", "Llegan en diez minutos"), t("Marta asked for the right thing.", "Marta pidió lo que hacía falta."), "success"],
          "marta", t("I *thought I’d sent* you *everything*?", "*¿No te lo había* enviado *todo*?"))} />}
        actions={[{ label: t("Explore accounting", "Explorar asesorías"), href: siteRoute(lang, "/industries/accounting-firms") }]} />
      <Statement lang={lang} title={t("Different trade?", "¿Otro oficio?")} accent={t("Same paperwork, we expect.", "El mismo papeleo, seguramente.")} />
      <FAQSection id="faq" layout="centered" tone="tint" title={t("Is this for us?", "¿Es para nosotros?")} items={industriesFaq(lang)} />
    </PageFrame>
  );
}
