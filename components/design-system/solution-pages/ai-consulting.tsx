import { ClipboardList, MessagesSquare, Ruler, TestTube } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./service-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    [t("Owner", "Gerente"), t("small manufacturer", "pequeña empresa industrial"), "mail"],
    [t("What we looked at together", "Lo que vimos juntos"),
      [t("Reading quote requests", "Leer solicitudes de oferta"), t("AI helps", "La IA ayuda"), "success"],
      [t("Certificate reminders", "Avisos de certificados"), t("A simple rule", "Una regla sencilla"), "info"],
      [t("Pricing a new customer", "Precio a un cliente nuevo"), t("Stays with Matt", "Decide Matt"), "attention"]],
    [t("Start with quote requests", "Empezar por las ofertas"), t("Matt tests it on last month’s emails.", "Matt lo prueba con los correos del mes pasado."), "success"],
    "matt", t("Everyone says we need *AI*. *Where would we even start?*", "Todos dicen que necesitamos *IA*. *¿Por dónde empezamos?*"))} />;
}

/** 0 = a person, 1 = a rule, 2 = AI. */
function TaskTrack({ lang }: VisualProps) {
  const t = translator(lang);
  const stops = [t("A person", "Una persona"), t("A simple rule", "Una regla sencilla"), t("AI", "IA")];
  const tasks: [task: string, stop: number, why: string][] = [
    [t("Read the quote requests in sales@", "Leer las solicitudes que llegan a ventas@"), 2, t("Every customer writes it differently.", "Cada cliente lo escribe a su manera.")],
    [t("Find one answer in a 300-page manual", "Encontrar un dato en un manual de 300 páginas"), 2, t("It can read all of it and show you the page.", "Puede leerlo entero y enseñarte la página.")],
    [t("Compare an invoice with its order", "Comparar una factura con su pedido"), 1, t("Once it’s read, it’s arithmetic.", "Una vez leída, es aritmética.")],
    [t("Warn us before a certificate expires", "Avisar antes de que caduque un certificado"), 1, t("It’s a date. You don’t need AI for a date.", "Es una fecha. Para eso no hace falta IA.")],
    [t("Tell a customer their job will be late", "Decirle a un cliente que habrá retraso"), 0, t("They should hear it from someone they know.", "Debe oírlo de alguien que conoce.")],
  ];
  return (
    <Exhibit
      title={t("Five jobs. Only two of them need AI.", "Cinco tareas. Solo dos necesitan IA.")}
      description={t("We go through the work with you and sort it honestly. Some jobs need AI, some need a simple rule and some should stay with your people.", "Repasamos el trabajo contigo y lo clasificamos con honestidad. Unas tareas necesitan IA, otras una regla sencilla y otras deben seguir en manos de tu equipo.")}
    >
      <div className="sv-sheet">
        <p className="sp-track-head"><span>{t("The job", "La tarea")}</span><span className="sp-stops">{stops.map((stop) => <span key={stop}>{stop}</span>)}</span><span>{t("Why", "Por qué")}</span></p>
        <ul className="sp-track">
          {tasks.map(([task, stop, why]) => (
            <li key={task}>
              <strong>{task}</strong>
              <span className="sp-line" role="img" aria-label={stops[stop]}>{stops.map((label, i) => <i key={label} data-stop={i} data-on={i === stop} />)}</span>
              <p>{why}</p>
            </li>
          ))}
        </ul>
      </div>
    </Exhibit>
  );
}

export function aiConsulting(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/services/ai-consulting",
    seo: {
      title: t("AI Consulting for Small Business", "Consultoría de IA para pymes"),
      description: t(
        "AI consulting and automation services for small businesses. Find out which jobs AI can help with, test one on your own examples and measure the result.",
        "Consultoría de IA y automatización para pymes. Descubre qué tareas puede mejorar la IA, prueba una con tus propios ejemplos y mide el resultado."),
    },
    hero: {
      title: t("Find out where AI helps before you pay for it.", "Descubre dónde ayuda la IA antes de pagarla."),
      description: t(
        "AI consulting for small businesses, from people who have worked in manufacturing, process engineering and IT. If AI isn’t the right tool, we’ll tell you.",
        "Consultoría de IA para pymes, con experiencia en fabricación, ingeniería de procesos y tecnología. Si la IA no es la herramienta adecuada, te lo diremos."),
      visual: Hero,
    },
    exhibit: TaskTrack,
    demo: {
      title: t("Two jobs where AI earns its place.", "Dos tareas en las que la IA aporta valor."),
      description: t("See what it does, and where a person still decides.", "Mira qué hace y dónde sigue decidiendo una persona."),
    },
    statement: {
      title: t("You know which job wastes the most time.", "Tú sabes qué tarea hace perder más tiempo."),
      accent: t("Let’s start there.", "Empecemos por ahí."),
    },
    tabs: {
      title: t("From a hunch to a result you can check.", "De una intuición a un resultado que puedes comprobar."),
      description: t("Small steps, with your own examples, and a chance to stop at each one.", "Pasos pequeños, con tus propios ejemplos, y la opción de parar en cada uno."),
      items: [
        {
          label: t("Show us", "Enséñanoslo"), title: t("Bring the job, not a brief.", "Trae la tarea, no un informe."),
          description: t("A 15-minute call is enough to start. Tell us what gets copied, chased or checked by hand. You don’t need to know anything about AI.", "Basta con una llamada de 15 minutos. Cuéntanos qué se copia, se persigue o se revisa a mano. No hace falta que sepas nada de IA."),
          illustration: scene(
            ["Grace", t("accounts", "contabilidad"), "mail"],
            [t("What we wrote down", "Lo que anotamos"), [t("How often", "Con qué frecuencia"), t("Every day", "Cada día"), "attention"], [t("Who does it", "Quién lo hace"), "Grace", "info"], [t("What goes wrong", "Qué falla"), t("Extra items", "Artículos de más"), "attention"]],
            [t("A good first candidate", "Una buena candidata"), t("Frequent, clear and easy to check.", "Frecuente, clara y fácil de comprobar."), "success"],
            "marta", t("I check *every invoice* against the order, *line by line*. Most of them are fine.", "Reviso *cada factura* con su pedido, *línea a línea*. Casi todas están bien.")),
        },
        {
          label: t("Test it", "Pruébalo"), title: t("Try it on work you’ve already done.", "Pruébalo con trabajo ya hecho."),
          description: t("Use real examples where you know the right answer. You can see how often it’s right, and what it does when it isn’t sure.", "Usa ejemplos reales de los que conoces la respuesta. Verás cuántas veces acierta y qué hace cuando no está segura."),
          illustration: scene(
            ["Matt", t("sales", "ventas"), "document"],
            [t("20 past requests", "20 solicitudes pasadas"), [t("Read correctly", "Leídas bien"), "17", "success"], [t("Asked for help", "Pidió ayuda"), "2", "info"], [t("Got wrong", "Se equivocó"), "1", "attention"]],
            [t("Fix the one it got wrong", "Corregir la que falló"), t("Then Matt runs the test again.", "Después, Matt repite la prueba."), "attention"],
            "matt", t("Give it *last month’s emails*. I know *what we quoted*.", "Dale los *correos del mes pasado*. Sé *lo que ofertamos*.")),
        },
        {
          label: t("Decide", "Decide"), title: t("Agree what “working” means before you start.", "Acuerda qué significa «funciona» antes de empezar."),
          description: t("Pick one number that matters and measure it before and after. If it doesn’t move, you’ve found out cheaply.", "Elige un dato que importe y mídelo antes y después. Si no cambia, lo habrás descubierto sin gastar mucho."),
          illustration: scene(
            ["Sarah", t("before the pilot", "antes del piloto"), "workflow"],
            [t("What we agreed", "Lo que acordamos"), [t("We measure", "Medimos"), t("Time per quote", "Tiempo por oferta"), "info"], [t("For", "Durante"), t("One quarter", "Un trimestre"), "info"], [t("Approval", "Aprobación"), t("Always Matt", "Siempre Matt"), "success"]],
            [t("A clear yes or no", "Un sí o un no claro"), t("Sarah decides what happens next.", "Sarah decide qué pasa después."), "neutral"],
            "sarah", t("I don’t want a *demo*. I want to know if it *saves us time*.", "No quiero una *demo*. Quiero saber si *nos ahorra tiempo*.")),
        },
      ],
    },
    start: {
      title: t("What to bring to the first call.", "Qué traer a la primera llamada."),
      description: t("Nothing polished. The messier the example, the more we learn.", "Nada elaborado. Cuanto más real sea el ejemplo, mejor."),
      image: { src: "/images/workflow.webp", alt: t("Team mapping a process on a whiteboard", "Equipo dibujando un proceso en una pizarra") },
      items: [
        { icon: ClipboardList, title: t("One repeated job", "Una tarea repetida"), description: t("Something done every day or week.", "Algo que se hace cada día o semana.") },
        { icon: MessagesSquare, title: t("The person who does it", "Quien la hace"), description: t("They know where it goes wrong.", "Sabe dónde falla.") },
        { icon: TestTube, title: t("A few real examples", "Algunos ejemplos reales"), description: t("Good ones and awkward ones.", "Fáciles y complicados.") },
        { icon: Ruler, title: t("A number you care about", "Un dato que te importe"), description: t("Time, errors or late replies.", "Tiempo, errores o retrasos.") },
      ],
    },
    fit: {
      title: t("For owners who want advice they can act on.", "Para gerentes que quieren consejos que sirvan."),
      description: t("You’ll leave knowing what to try first, what to leave alone and why.", "Sabrás qué probar primero, qué dejar como está y por qué."),
      bullets: [
        t("We look at your process before we talk about tools.", "Miramos tu proceso antes de hablar de herramientas."),
        t("Important decisions stay with your people.", "Las decisiones importantes siguen en manos de tu equipo."),
        t("We won’t recommend a large project before a small one has worked.", "No recomendamos un proyecto grande hasta que funcione uno pequeño."),
      ],
      scene: scene(
        ["Sarah", t("after the first call", "tras la primera llamada"), "mail"],
        [t("Our advice", "Nuestro consejo"), [t("Quote requests", "Solicitudes de oferta"), t("Try AI", "Probar con IA"), "success"], [t("Stock count", "Recuento de stock"), t("Leave it", "Dejarlo así"), "info"], [t("Late payers", "Clientes morosos"), t("Phone them", "Llamarlos"), "attention"]],
        [t("One job to try", "Una tarea que probar"), t("And two you can forget about.", "Y dos de las que puedes olvidarte."), "success"],
        "sarah", t("Tell me *what not to do* as well.", "Dime también *qué no debo hacer*.")),
    },
    related: {
      title: t("When you’re ready to move.", "Cuando quieras dar el paso."),
      description: t("Advice is only useful if something changes afterwards.", "Un consejo solo sirve si después cambia algo."),
      items: [
        { title: t("Implementation", "Implantación"), description: t("Start with one team and a clear end date.", "Empieza con un equipo y una fecha de fin clara."), path: "/services/implementation" },
        { title: t("AI email automation", "Automatización de correos con IA"), description: t("A common first step for busy inboxes.", "Un primer paso habitual para buzones saturados."), path: "/solutions/email-automation" },
        { title: t("Quoting software", "Ofertas y presupuestos"), description: t("Turn requests into priced drafts.", "Convierte solicitudes en ofertas con precio."), path: "/solutions/quotes-rfqs" },
      ],
    },
    faq: [
      { question: t("What does an AI consultant do for a small business?", "¿Qué hace una consultoría de IA para una pyme?"), answer: t("Looks at how work gets done today, finds the jobs where AI would help and tests one with your own examples. The aim is a decision you can trust, not a long report.", "Observa cómo se trabaja hoy, identifica las tareas en las que la IA ayudaría y prueba una con tus propios ejemplos. El objetivo es una decisión fiable, no un informe largo.") },
      { question: t("Do we need clean data first?", "¿Necesitamos tener los datos ordenados?"), answer: t("Not always. Many useful jobs start from emails, PDFs and forms you already have. If your data does need work, we’ll say so before you commit.", "No siempre. Muchas tareas útiles parten de correos, PDF y formularios que ya tienes. Si hace falta ordenar algo, te lo diremos antes de que decidas.") },
      { question: t("How much does it cost?", "¿Cuánto cuesta?"), answer: t("The discovery call is free. After that it depends on the job and the systems involved, so we agree the scope and price with you before any work starts.", "La primera llamada es gratuita. Después depende de la tarea y de los sistemas, así que acordamos contigo el alcance y el precio antes de empezar.") },
      { question: t("Will AI replace our people?", "¿La IA sustituirá a nuestro equipo?"), answer: t("That isn’t what we look for. We look for repeated work that keeps skilled people from the job you hired them to do.", "No es lo que buscamos. Buscamos trabajo repetitivo que impide a tu equipo hacer aquello para lo que lo contrataste.") },
    ],
  };
}
