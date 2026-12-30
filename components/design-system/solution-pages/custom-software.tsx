import { FileSpreadsheet, ListChecks, MousePointerClick, UserRound } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./service-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Liam", t("keeper of the planning sheet", "guardián de la hoja de planificación"), "document"],
    [t("The same plan, rebuilt", "El mismo plan, rehecho"),
      [t("The rules", "Las reglas"), t("Written down", "Por escrito"), "success"],
      [t("Who can change it", "Quién puede cambiarlo"), t("Planners only", "Solo planificación"), "info"],
      [t("Who changed it last", "Quién lo cambió"), "Sarah, 9:14", "info"]],
    [t("Anyone can plan the week", "Cualquiera planifica la semana"), t("Even when Liam is on holiday.", "También cuando Liam está de vacaciones."), "success"],
    "matt", t("Don’t touch *column Q*. It *breaks everything*.", "No toques la *columna Q*. *Se rompe todo*."))} />;
}

function OldSpreadsheet({ lang }: VisualProps) {
  const t = translator(lang);
  const rows = [
    ["Harbour Water", "6", t("12 Apr", "12 abr"), "0.85"],
    ["Westline", "3", t("ASK LIAM", "PREGUNTAR A LIAM"), "1.10"],
    ["Brookvale Foods", "12", t("9 Apr", "9 abr"), "#REF!"],
    ["Hillcrest Water", "8", t("soon", "pronto"), "#REF!"],
  ];
  const notes = [
    [t("Column Q", "La columna Q"), t("A number Liam worked out in 2019. Nobody else knows how.", "Un número que Liam calculó en 2019. Nadie más sabe cómo.")],
    [t("“Ask Liam”", "«Preguntar a Liam»"), t("A person is part of the formula. He’s away next week.", "Una persona forma parte de la fórmula. La semana que viene no está.")],
    [t("Seven versions", "Siete versiones"), t("Two people changed different ones on the same morning.", "Dos personas cambiaron versiones distintas la misma mañana.")],
  ];
  return (
    <Exhibit
      title={t("It started as a spreadsheet. Now it runs the business.", "Empezó siendo una hoja de cálculo. Ahora dirige la empresa.")}
      description={t("It works, until someone sorts the wrong column. We turn it into simple software that keeps the rules and drops the risk.", "Funciona, hasta que alguien ordena la columna equivocada. La convertimos en un programa sencillo que mantiene las reglas y elimina el riesgo.")}
    >
      <div className="sp-book">
        <div className="sp-grid">
          <p className="sp-grid-name">{t("Planning_v7_FINAL_Liam.xlsx", "Planificacion_v7_FINAL_Liam.xlsx")}</p>
          <table>
            <thead><tr><th aria-hidden="true" /><th scope="col">A</th><th scope="col" data-hide="true">D</th><th scope="col">H</th><th scope="col" data-col="q">Q</th></tr></thead>
            <tbody>
              {rows.map(([customer, qty, date, q], i) => (
                <tr key={customer}><th scope="row">{i + 41}</th><td>{customer}</td><td data-hide="true">{qty}</td><td>{date}</td><td data-col="q" data-broken={q.startsWith("#")}>{lang === "es" ? q.replace(".", ",") : q}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="sp-grid-tabs" aria-hidden="true"><span>{t("Plan", "Plan")}</span><span>{t("Plan (2)", "Plan (2)")}</span><span>{t("OLD do not use", "ANTIGUA no usar")}</span><span>{t("Liam test", "Prueba Liam")}</span></p>
        </div>
        <ul className="sp-notes">{notes.map(([title, text]) => <li key={title}><strong>{title}</strong>{text}</li>)}</ul>
      </div>
    </Exhibit>
  );
}

export function customSoftware(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/services/custom-software",
    seo: {
      title: t("Custom Software for Small Business", "Desarrollo de software a medida"),
      description: t(
        "Custom software development for small businesses. Replace the spreadsheet only one person understands with a simple web application built around how you work.",
        "Desarrollo de software a medida y aplicaciones web para pymes. Sustituye la hoja de cálculo que solo entiende una persona por un programa sencillo."),
    },
    hero: {
      title: t("Replace the spreadsheet only one person understands.", "Sustituye la hoja de cálculo que solo entiende una persona."),
      description: t(
        "Custom software development for small businesses. We build web applications around the way you work, and only when nothing off the shelf fits.",
        "Desarrollo de software a medida para pymes. Creamos aplicaciones web adaptadas a tu forma de trabajar, solo cuando no existe algo que encaje."),
      visual: Hero,
    },
    exhibit: OldSpreadsheet,
    statement: {
      title: t("The way you work is worth keeping.", "Tu forma de trabajar merece conservarse."),
      accent: t("The workarounds aren’t.", "Los apaños, no."),
    },
    tabs: {
      title: t("Small software, for a real job.", "Programas pequeños para trabajos reales."),
      description: t("Most of the time you need one good screen, not a new system.", "Casi siempre necesitas una buena pantalla, no un sistema nuevo."),
      items: [
        {
          label: t("Web apps", "Aplicaciones web"), title: t("Give one job a proper home.", "Dale a una tarea su propio sitio."),
          description: t("A tool that opens in a browser, asks for what it needs and tells people when something is missing.", "Una herramienta que se abre en el navegador, pide lo que necesita y avisa cuando falta algo."),
          illustration: scene(
            ["Sarah", t("operations manager", "directora de operaciones"), "document"],
            [t("Week plan", "Plan semanal"), [t("Jobs planned", "Trabajos planificados"), t("9 of 10", "9 de 10"), "success"], [t("Missing", "Falta"), t("A delivery date", "Una fecha"), "attention"], [t("Last change", "Último cambio"), t("Today, 9:14", "Hoy, 9:14"), "info"]],
            [t("One date to confirm", "Una fecha por confirmar"), t("Sarah doesn’t need to ask Liam.", "Sarah no tiene que preguntar a Liam."), "attention"],
            "sarah", t("Is this the *latest version*, or is it the one *Liam emailed*?", "¿Es la *última versión* o la que *envió Liam*?")),
        },
        {
          label: t("Dashboards", "Paneles"), title: t("Get Monday’s numbers on Monday.", "Ten las cifras del lunes el lunes."),
          description: t("Bring figures from different places into one view your team can trust, without someone rebuilding the report each week.", "Reúne cifras de distintos sitios en una vista fiable, sin que nadie rehaga el informe cada semana."),
          illustration: scene(
            ["Sarah", t("Monday meeting", "reunión del lunes"), "mail"],
            [t("Last week", "La semana pasada"), [t("Orders shipped", "Pedidos enviados"), "31", "success"], [t("Late", "Con retraso"), "2", "attention"], [t("Quotes waiting", "Ofertas pendientes"), "4", "info"]],
            [t("Talk about the two late ones", "Hablemos de los dos retrasos"), t("Not about whose number is right.", "No de qué cifra es la correcta."), "neutral"],
            "sarah", t("Why do *these two reports* give me *different numbers*?", "¿Por qué *estos dos informes* dan *cifras distintas*?")),
        },
        {
          label: t("Portals and forms", "Portales y formularios"), title: t("Let people outside send you the right thing.", "Que quien está fuera te envíe lo correcto."),
          description: t("A page for customers, suppliers or contractors that checks what they upload before it reaches you.", "Una página para clientes, proveedores o contratistas que comprueba lo que suben antes de que te llegue."),
          illustration: scene(
            [t("Contractor", "Contratista"), t("starting Monday", "empieza el lunes"), "mail"],
            [t("What we need", "Lo que necesitamos"), [t("Insurance", "Seguro"), t("Expired", "Caducado"), "attention"], [t("Licence", "Permiso"), t("Valid", "Vigente"), "success"], [t("Induction", "Acogida"), t("Done", "Hecha"), "success"]],
            [t("They know what to send", "Sabe qué debe enviar"), t("Before anyone has to chase.", "Antes de que nadie lo reclame."), "attention"],
            "sarah", t("I sent you *the insurance*. *Didn’t you get it?*", "Os envié *el seguro*. *¿No os llegó?*")),
        },
      ],
    },
    start: {
      title: t("Send us the spreadsheet.", "Envíanos la hoja de cálculo."),
      description: t("It’s the best description of what you need that anyone will ever write.", "Es la mejor descripción de lo que necesitas."),
      image: { src: "/images/manufacturing-traveller.webp", alt: t("Operator completing a paper job sheet at a machine", "Operario rellenando una hoja de trabajo junto a una máquina") },
      items: [
        { icon: FileSpreadsheet, title: t("Show us the file", "Enséñanos el archivo"), description: t("Including the tabs you’re not proud of.", "También las pestañas que no enseñas.") },
        { icon: UserRound, title: t("Bring its keeper", "Trae a quien la cuida"), description: t("The rules are in their head.", "Las reglas están en su cabeza.") },
        { icon: ListChecks, title: t("Write the rules", "Escribe las reglas"), description: t("In plain words, before any code.", "Con palabras sencillas, antes del código.") },
        { icon: MousePointerClick, title: t("Try one screen", "Prueba una pantalla"), description: t("Use it for a week, then decide.", "Úsala una semana y decide.") },
      ],
    },
    fit: {
      title: t("For work that no product quite fits.", "Para trabajos que ningún producto resuelve."),
      description: t("If something ready-made does the job, buy that. We’ll tell you when it does, including when it’s ours.", "Si ya existe algo que lo resuelve, cómpralo. Te lo diremos, también cuando sea nuestro."),
      bullets: [
        t("Screens designed with the people who will use them.", "Pantallas diseñadas con quienes las van a usar."),
        t("It can share information with the ProcessSpark platform and your other systems.", "Puede compartir datos con la plataforma ProcessSpark y tus otros programas."),
        t("We agree how it is hosted and looked after before we build it.", "Antes de crearlo acordamos dónde se aloja y quién lo mantiene."),
      ],
      scene: scene(
        ["Sarah", t("first call", "primera llamada"), "mail"],
        [t("Do you need custom software?", "¿Necesitas software a medida?"), [t("Leave requests", "Vacaciones"), t("Use the platform", "Usa la plataforma"), "info"], [t("Bookkeeping", "Contabilidad"), t("Keep what you have", "Sigue con lo que tienes"), "info"], [t("Your planning rules", "Tus reglas de planificación"), t("Build this", "Crear esto"), "success"]],
        [t("One thing to build", "Una sola cosa que crear"), t("Not three.", "No tres."), "success"],
        "sarah", t("Can you build us *everything* in *one system*?", "¿Podéis hacernos *todo* en *un solo sistema*?")),
    },
    related: {
      title: t("Before you build anything.", "Antes de crear nada."),
      description: t("There may already be a quicker answer.", "Quizá ya exista una respuesta más rápida."),
      items: [
        { title: t("Job management", "Gestión de trabajos"), description: t("Plan people and days without a spreadsheet.", "Planifica personas y días sin hoja de cálculo."), path: "/solutions/job-management" },
        { title: t("Digital forms", "Formularios digitales"), description: t("Turn a paper form into a web form yourself.", "Convierte tú mismo un formulario en papel."), path: "/solutions/digitise-paperwork" },
        { title: t("Systems integration", "Integración de sistemas"), description: t("Connect what you have before adding more.", "Conecta lo que tienes antes de añadir más."), path: "/services/integration" },
      ],
    },
    faq: [
      { question: t("When does custom software make sense?", "¿Cuándo tiene sentido el software a medida?"), answer: t("When the way you do something sets you apart, or when a ready-made product would force you into workarounds. If neither is true, buying is usually better.", "Cuando tu forma de hacer algo te diferencia, o cuando un producto estándar te obligaría a hacer apaños. Si no es así, suele ser mejor comprar.") },
      { question: t("How much does it cost?", "¿Cuánto cuesta?"), answer: t("It depends on how many screens, rules and connections it needs. We agree the scope and price before starting, and suggest the smallest version that’s useful.", "Depende de las pantallas, reglas y conexiones. Acordamos el alcance y el precio antes de empezar y proponemos la versión útil más pequeña.") },
      { question: t("Can it work with our other systems?", "¿Puede funcionar con nuestros otros programas?"), answer: t("Usually. We check what each one allows before we design anything.", "Normalmente sí. Comprobamos qué permite cada uno antes de diseñar nada.") },
      { question: t("What happens to our old spreadsheet?", "¿Qué pasa con nuestra hoja de cálculo?"), answer: t("Its data comes across and the file stays as it was. You can keep both for a while and compare them.", "Sus datos se trasladan y el archivo queda como estaba. Puedes mantener ambos un tiempo y compararlos.") },
    ],
  };
}
