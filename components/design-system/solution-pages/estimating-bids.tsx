import { isSpanish } from "@/lib/i18n/config";
import { Archive, Hammer, ListTodo, Scale } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

const m = (lang: Locale, n: number) => translator(lang)(`A$${n.toLocaleString("en-US")}`, `${n.toLocaleString("de-DE")} €`);

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    [t("Corrigan Mining", "Corrigan Mining"), t("drawing attached", "plano adjunto"), "mail"],
    [t("First draft", "Primer borrador"),
      [t("Similar jobs found", "Trabajos parecidos"), "3", "success"],
      [t("Draft price", "Precio en borrador"), m(lang, 4930), "info"],
      [t("Assumptions to check", "Supuestos por comprobar"), "2", "attention"]],
    [t("Sarah decides the price", "Sarah decide el precio"), t("She changes the steel cost first.", "Primero cambia el coste del acero."), "neutral"],
    "sarah", t("Can you price a *3.2 metre support frame*? We need it *by Thursday*.", "¿Podéis presupuestar un *bastidor de 3,2 metros*? Lo necesitamos *para el jueves*."))} />;
}

function PastJobs({ lang }: VisualProps) {
  const t = translator(lang);
  const d = (n: string) => isSpanish(lang) || lang === "pt-br" ? n.replace(".", ",") : n;
  const jobs = [
    { size: 2.4, price: 3900, note: t("March, painted", "Marzo, pintado") },
    { size: 3.0, price: 4650, note: t("July, painted", "Julio, pintado") },
    { size: 3.6, price: 5480, note: t("October, galvanised", "Octubre, galvanizado") },
  ];
  const x = (size: number) => `${((size - 2.1) / 1.8) * 100}%`;
  return (
    <Exhibit
      title={t("You’ve priced this before. Three times.", "Ya has presupuestado esto. Tres veces.")}
      description={t("The answer is often in an old folder. It finds the jobs closest to the new one, so your estimator starts from real costs instead of a blank page.", "La respuesta suele estar en una carpeta antigua. El sistema encuentra los trabajos más parecidos para que no empieces con una hoja en blanco.")}
    >
      <div className="sv-sheet cp-scale">
        <ol>
          {jobs.map((job) => (
            <li key={job.size} style={{ left: x(job.size) }}><strong>{m(lang, job.price)}</strong><span>{d(job.size.toFixed(1))} m</span><small>{job.note}</small></li>
          ))}
          <li data-new="true" style={{ left: x(3.2) }}><strong>{m(lang, 4930)}</strong><span>{t("New: 3.2 m", "Nuevo: 3,2 m")}</span></li>
        </ol>
        <div className="cp-assume">
          <p><strong>{t("What the draft assumes", "Lo que da por hecho el borrador")}</strong></p>
          <ul>
            <li>{t("Painted, not galvanised. The drawing doesn’t say.", "Pintado, no galvanizado. El plano no lo indica.")}</li>
            <li>{t("Steel at July’s price. It has gone up since.", "Acero a precio de julio. Desde entonces ha subido.")}</li>
          </ul>
          <p className="sv-owner"><Portrait name="sarah" />{t("Sarah calls the customer about the finish.", "Sarah llama al cliente para confirmar el acabado.")}</p>
        </div>
      </div>
    </Exhibit>
  );
}

export function estimatingBids(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/estimating-bids",
    hero: {
      title: t("Start every estimate from a job you’ve already done.", "Empieza cada presupuesto con un trabajo que ya hiciste."),
      description: t(
        "AI estimating software for work with no price list. It finds similar jobs, drafts the numbers and lists what it assumed. Your estimator decides.",
        "Presupuestos con IA para trabajos sin tarifa. Encuentra trabajos parecidos, prepara las cifras y enumera lo que ha supuesto. Tú decides."),
      visual: Hero,
    },
    exhibit: PastJobs,
    statement: {
      title: t("Your estimator’s judgement wins the work.", "El criterio de quien presupuesta gana el trabajo."),
      accent: t("Don’t spend it on searching.", "No lo gastes en buscar."),
    },
    tabs: {
      title: t("Get to the hard part sooner.", "Llega antes a lo difícil."),
      description: t("The searching and the adding up come first. The thinking stays with you.", "Buscar y sumar va primero. Pensar sigue siendo cosa tuya."),
      items: [
        {
          label: t("Find", "Buscar"), title: t("Find the job you half remember.", "Encuentra ese trabajo que recuerdas a medias."),
          description: t("Search past work by what it was, not by file name. See the quantities, the hours and what it really cost.", "Busca trabajos por lo que eran, no por el nombre del archivo. Ves las cantidades, las horas y lo que costó de verdad."),
          illustration: scene(
            ["Sarah", t("estimator today", "hoy presupuesta"), "document"],
            [t("Closest match", "El más parecido"), [t("Frame, 3.0 m", "Bastidor, 3,0 m"), t("July", "Julio"), "success"], [t("Quoted hours", "Horas ofertadas"), "26", "info"], [t("Actual hours", "Horas reales"), "31", "attention"]],
            [t("It took five hours more", "Llevó cinco horas más"), t("This time, Sarah allows for it.", "Esta vez, Sarah lo tiene en cuenta."), "attention"],
            "sarah", t("Didn’t we do *something like this* for *Corrigan*?", "¿No hicimos *algo parecido* para *Corrigan*?")),
        },
        {
          label: t("Draft", "Preparar"), title: t("See what the number rests on.", "Mira en qué se apoya la cifra."),
          description: t("Each line shows the past job it came from. Anything the drawing doesn’t answer is listed as an assumption, not hidden.", "Cada línea muestra de qué trabajo sale. Lo que el plano no aclara aparece como supuesto, no se esconde."),
          illustration: scene(
            [t("Drawing", "Plano"), "CF-3200", "document"],
            [t("Draft estimate", "Presupuesto en borrador"), [t("Steel", "Acero"), m(lang, 1840), "info"], [t("Workshop, 29 h", "Taller, 29 h"), m(lang, 2610), "info"], [t("Finish", "Acabado"), t("Assumed", "Supuesto"), "attention"]],
            [t("One thing to ask", "Una pregunta pendiente"), t("Painted or galvanised?", "¿Pintado o galvanizado?"), "attention"],
            "sarah", t("*Finish to be confirmed*. Otherwise as per *the last one*.", "*Acabado por confirmar*. El resto, como *el anterior*.")),
        },
        {
          label: t("Decide", "Decidir"), title: t("Change anything. It’s your price.", "Cambia lo que quieras. Es tu precio."),
          description: t("Adjust hours, margins and materials before anything goes to the customer. The draft is a starting point, never an answer.", "Ajusta horas, márgenes y materiales antes de enviar nada. El borrador es un punto de partida, nunca una respuesta."),
          illustration: scene(
            ["Sarah", t("before sending", "antes de enviar"), "workflow"],
            [t("Her changes", "Sus cambios"), [t("Steel price", "Precio del acero"), "+6%", "attention"], [t("Hours", "Horas"), "+2", "attention"], [t("Delivery", "Entrega"), t("Three weeks", "Tres semanas"), "info"]],
            [t("Ready to send", "Listo para enviar"), t("With Sarah’s name on it.", "Con el nombre de Sarah."), "success"],
            "sarah", t("Good start. But *steel has gone up*, and they *always want it early*.", "Buen comienzo. Pero *el acero ha subido* y *siempre lo quieren antes*.")),
        },
      ],
    },
    start: {
      title: t("Start with one kind of job.", "Empieza con un tipo de trabajo."),
      description: t("Draft estimates for jobs you’ve finished and compare them with what your estimator wrote.", "Prepara presupuestos de trabajos terminados y compáralos con los que hizo tu equipo."),
      scene: scene(
        ["Sarah", t("testing it", "haciendo la prueba"), "document"],
        [t("Ten finished jobs", "Diez trabajos terminados"), [t("Close to her figure", "Cerca de su cifra"), "7", "success"], [t("Too low", "Por debajo"), "2", "attention"], [t("No similar job", "Sin trabajo parecido"), "1", "info"]],
        [t("Find out why two were low", "Averiguar por qué dos quedaron cortos"), t("Both had site work.", "Los dos incluían trabajo en obra."), "attention"],
        "sarah", t("Show me *the ones it got wrong*.", "Enséñame *los que ha fallado*.")),
      items: [
        { icon: Hammer, title: t("Pick a job type", "Elige un tipo"), description: t("One you quote often.", "Uno que presupuestes a menudo.") },
        { icon: Archive, title: t("Gather past jobs", "Reúne trabajos"), description: t("With their real costs.", "Con sus costes reales.") },
        { icon: ListTodo, title: t("List your rules", "Escribe tus reglas"), description: t("Margins, rates and minimums.", "Márgenes, tarifas y mínimos.") },
        { icon: Scale, title: t("Compare", "Compara"), description: t("The draft against your own figure.", "El borrador con tu propia cifra.") },
      ],
    },
    fit: {
      title: t("For work where every price is built, not looked up.", "Para trabajos cuyo precio se construye, no se consulta."),
      description: t("Fabrication, construction, trades and engineering projects. If you sell from a price list, our quoting software is the better fit.", "Fabricación, construcción, oficios e ingeniería. Si vendes con tarifa, te encaja mejor nuestro software de ofertas."),
      bullets: [
        t("It needs past jobs with usable cost records.", "Necesita trabajos anteriores con costes registrados."),
        t("Built for your company, from your own past jobs and pricing rules.", "Hecho para tu empresa, con tus trabajos anteriores y tus reglas de precios."),
        t("It doesn’t measure drawings. Quantities come from you or from past jobs.", "No mide planos. Las cantidades salen de ti o de trabajos anteriores."),
      ],
      image: { src: "/images/measure-results.webp", alt: t("Printed figures being checked with a calculator", "Cifras impresas revisadas con una calculadora") },
    },
    related: {
      title: t("Either side of the estimate.", "Antes y después del presupuesto."),
      description: t("Where the request comes from and where the job goes.", "De dónde llega la solicitud y adónde va el trabajo."),
      items: [
        { title: t("Quoting software", "Ofertas y presupuestos"), description: t("For work priced from a list with discounts.", "Para trabajos con tarifa y descuentos."), path: "/solutions/quotes-rfqs" },
        { title: t("CRM for manufacturers", "CRM para pymes industriales"), description: t("Follow up the bids you’ve sent.", "Haz seguimiento de lo que has enviado."), path: "/solutions/crm-manufacturers" },
        { title: t("Job management", "Gestión de trabajos"), description: t("Plan the job when you win it.", "Planifica el trabajo cuando lo ganes."), path: "/solutions/job-management" },
      ],
    },
    faq: [
      { question: t("Can AI estimate a job on its own?", "¿Puede la IA presupuestar sola?"), answer: t("It can prepare a first draft from work you’ve done before. It doesn’t know your workload, the site or the customer, so your estimator has to finish it.", "Puede preparar un primer borrador a partir de trabajos anteriores. No conoce tu carga de trabajo, la obra ni al cliente, así que alguien de tu equipo debe terminarlo.") },
      { question: t("Is this an off-the-shelf product?", "¿Es un producto estándar?"), answer: t("No. No two companies price work the same way. We set it up with your past jobs, your costs and your rules, and test it on estimates you’ve already sent. We agree the price before we start.", "No. Cada empresa calcula sus precios a su manera. Lo preparamos con tus trabajos anteriores, tus costes y tus reglas, y lo probamos con presupuestos que ya enviaste. Acordamos el precio antes de empezar.") },
      { question: t("What if our records are messy?", "¿Y si nuestros registros están desordenados?"), answer: t("Most are. We look at a sample first and tell you whether there is enough to start with.", "Suelen estarlo. Miramos primero una muestra y te decimos si hay suficiente para empezar.") },
      { question: t("How is this different from quoting software?", "¿En qué se diferencia del software de ofertas?"), answer: t("Quoting software looks prices up in a list. Estimating builds a price from hours, materials and experience.", "El software de ofertas busca precios en una tarifa. Presupuestar es construir un precio con horas, materiales y experiencia.") },
      { question: t("Will it help us respond to tenders?", "¿Sirve para licitaciones?"), answer: t("It can help with the price and with finding similar past work. The written response still needs your team.", "Ayuda con el precio y a encontrar trabajos parecidos. La memoria y la documentación siguen siendo cosa de tu equipo.") },
    ],
  };
}
