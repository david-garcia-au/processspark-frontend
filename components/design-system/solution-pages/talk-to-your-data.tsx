import { Database, Lock, MessageCircleQuestion, Ruler } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Sarah", t("before the 9:00 meeting", "antes de la reunión de las 9:00"), "workflow"],
    [t("Late jobs, last month", "Trabajos con retraso, mes pasado"),
      [t("Waiting for parts", "Esperando piezas"), "9", "attention"],
      [t("Machine down", "Máquina parada"), "4", "info"],
      [t("Other", "Otros"), "2", "info"]],
    [t("It’s the parts, not the people", "Son las piezas, no las personas"), t("Sarah can open all 15 jobs.", "Sarah puede abrir los 15 trabajos."), "success"],
    "sarah", t("*Why were we late* so often *last month*?", "*¿Por qué nos retrasamos* tanto *el mes pasado*?"))} />;
}

function BehindTheNumber({ lang }: VisualProps) {
  const t = translator(lang);
  const machines: [string, number, boolean][] = [["CNC-07", 11, true], ["TR-200", 6, false], ["CNC-02", 4, false], [t("Oven 1", "Horno 1"), 2, false]];
  return (
    <Exhibit
      title={t("Twenty-three breakdowns. Eleven were the same machine.", "Veintitrés averías. Once fueron de la misma máquina.")}
      description={t("Each dot is a real job you can open. An answer you can’t check is only an opinion.", "Cada punto es un trabajo real que puedes abrir. Una respuesta que no se puede comprobar es solo una opinión.")}
    >
      <div className="sv-sheet cp-dots">
        <p className="cp-ask"><Portrait name="matt" /><q>{t("Which machine stopped most this quarter?", "¿Qué máquina se paró más este trimestre?")}</q></p>
        <dl>
          {machines.map(([name, count, top]) => (
            <div key={name} data-top={top}><dt>{name}</dt><dd><span aria-hidden="true">{Array.from({ length: count }, (_, i) => <i key={i} />)}</span><strong>{count}</strong></dd></div>
          ))}
        </dl>
        <p className="cp-note">{t("Counted from 23 maintenance jobs, 1 July to 30 September.", "Contado a partir de 23 partes de mantenimiento, del 1 de julio al 30 de septiembre.")}</p>
      </div>
    </Exhibit>
  );
}

export function talkToYourData(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/talk-to-your-data",
    hero: {
      title: t("Ask the question. Skip the spreadsheet.", "Haz la pregunta. Sáltate la hoja de cálculo."),
      description: t(
        "AI data analysis for small businesses. Ask about jobs, stock or sales in plain words, and see the records behind each answer.",
        "Análisis de datos con IA para pymes. Pregunta por trabajos, stock o ventas con tus palabras y consulta los registros de cada respuesta."),
      visual: Hero,
    },
    exhibit: BehindTheNumber,
    demo: {
      title: t("Ask the example company something.", "Pregunta algo a la empresa de ejemplo."),
      description: t("Pick a question and look at the records behind the answer.", "Elige una pregunta y mira los registros de la respuesta."),
    },
    statement: {
      title: t("The answer is in there somewhere.", "La respuesta está ahí, en algún sitio."),
      accent: t("You shouldn’t need an analyst to get it out.", "No deberías necesitar un analista para sacarla."),
    },
    tabs: {
      title: t("Three questions nobody has time to answer.", "Tres preguntas que nadie tiene tiempo de responder."),
      description: t("They come up in every Monday meeting. Now they can be settled there.", "Salen en todas las reuniones del lunes. Ahora se pueden resolver allí mismo."),
      items: [
        {
          label: t("Operations", "Operaciones"), title: t("What is holding us up?", "¿Qué nos está frenando?"),
          description: t("Ask about late jobs, waiting parts or repeat faults without joining three exports together.", "Pregunta por retrasos, piezas pendientes o fallos repetidos sin tener que cruzar tres archivos."),
          illustration: scene(
            ["Grace", t("Monday meeting", "reunión del lunes"), "workflow"],
            [t("Waiting right now", "En espera ahora"), [t("For a customer reply", "Respuesta del cliente"), "6", "attention"], [t("For parts", "Piezas"), "4", "attention"], [t("For us", "Nosotros"), "1", "success"]],
            [t("Six calls to make", "Seis llamadas que hacer"), t("Grace has the list.", "Grace tiene la lista."), "attention"],
            "marta", t("What’s *open*, and *who are we waiting for*?", "¿Qué hay *abierto* y *a quién estamos esperando*?")),
        },
        {
          label: t("Sales", "Ventas"), title: t("Who used to buy and stopped?", "¿Quién compraba y dejó de hacerlo?"),
          description: t("Find the quiet customers while it still makes sense to ring them.", "Encuentra a los clientes que se han callado mientras aún tiene sentido llamarlos."),
          illustration: scene(
            ["Marta", t("sales", "ventas"), "document"],
            [t("No order for 90 days", "Sin pedidos en 90 días"), [t("Regular buyers", "Compradores habituales"), "5", "attention"], [t("Had a late delivery", "Tuvieron un retraso"), "3", "attention"], [t("Average order", "Pedido medio"), t("A$4,200", "4.200 €"), "info"]],
            [t("Marta calls three of them", "Marta llama a tres"), t("She knows what to say sorry for.", "Sabe por qué pedir disculpas."), "neutral"],
            "marta", t("Which customers *bought last year* and *not since spring*?", "¿Qué clientes *compraron el año pasado* y *no desde primavera*?")),
        },
        {
          label: t("Stock", "Stock"), title: t("What is going to run out?", "¿Qué se va a acabar?"),
          description: t("Compare what you have with what the coming jobs need. You decide what to order.", "Compara lo que tienes con lo que piden los próximos trabajos. Tú decides qué comprar."),
          illustration: scene(
            ["Tom", t("stores", "almacén"), "layers"],
            [t("Needed next week", "Necesario la semana que viene"), [t("50 mm seals", "Juntas de 50 mm"), t("12 of 40", "12 de 40"), "attention"], [t("Bearings", "Rodamientos"), t("Enough", "Suficientes"), "success"], [t("Filter kits", "Kits de filtro"), t("Enough", "Suficientes"), "success"]],
            [t("Tom orders today", "Tom pide hoy"), t("Not on the morning of the job.", "No la mañana del trabajo."), "success"],
            "john", t("Will we *run out of anything* *next week*?", "*¿Nos va a faltar* algo *la semana que viene*?")),
        },
      ],
    },
    start: {
      title: t("Start with one number you argue about.", "Empieza por un número que siempre discutís."),
      description: t("Agree what it means, connect the system it lives in and check it against what you already know.", "Acuerda qué significa, conecta el sistema donde está y compáralo con lo que ya sabes."),
      image: { src: "/images/workflow.webp", alt: t("Team discussing a process at a whiteboard", "Equipo hablando de un proceso ante una pizarra") },
      items: [
        { icon: MessageCircleQuestion, title: t("Write five questions", "Escribe cinco preguntas"), description: t("The ones you ask each week.", "Las de cada semana.") },
        { icon: Ruler, title: t("Agree what “late” means", "Acuerda qué es «tarde»"), description: t("Sales and production may differ.", "Ventas y producción quizá no coincidan.") },
        { icon: Database, title: t("Connect one source", "Conecta una fuente"), description: t("The one people trust most.", "La que más confianza da.") },
        { icon: Lock, title: t("Decide who sees what", "Decide quién ve qué"), description: t("Margins aren’t for everyone.", "Los márgenes no son para todos.") },
      ],
    },
    fit: {
      title: t("For companies with plenty of data and few answers.", "Para empresas con muchos datos y pocas respuestas."),
      description: t("You already record the work. You just can’t get a straight answer out of it.", "Ya registras el trabajo. Solo te falta sacar una respuesta clara."),
      bullets: [
        t("Every answer shows the dates and records it used.", "Cada respuesta muestra las fechas y registros que ha usado."),
        t("If the data isn’t there, it says so.", "Si el dato no existe, lo dice."),
        t("Bad records still give bad answers. Expect to clean up a few first.", "Los malos registros dan malas respuestas. Cuenta con limpiar algunos antes."),
      ],
      image: { src: "/images/demo-matt.webp", alt: t("Manager working at his laptop", "Responsable trabajando con su portátil") },
    },
    related: {
      title: t("Where the answers come from.", "De dónde salen las respuestas."),
      description: t("Good answers need good records.", "Las buenas respuestas necesitan buenos registros."),
      items: [
        { title: t("Talk to your documents", "Habla con tus documentos"), description: t("For answers written in manuals and reports.", "Para respuestas que están en manuales e informes."), path: "/solutions/talk-to-your-documents" },
        { title: t("Job management", "Partes de trabajo"), description: t("Keep the times, parts and photos of each job.", "Guarda horas, piezas y fotos de cada trabajo."), path: "/solutions/job-management" },
        { title: t("System integration", "Integración de sistemas"), description: t("Bring data over from the tools you keep.", "Trae datos de las herramientas que conservas."), path: "/services/integration" },
      ],
    },
    faq: [
      { question: t("How can a small business use AI for data analysis?", "¿Cómo puede una pyme usar IA para analizar datos?"), answer: t("Start with questions you already ask each week, such as which jobs ran late and why. The assistant looks in your records, answers and shows which ones it used.", "Empieza por las preguntas de cada semana, como qué trabajos se retrasaron y por qué. El asistente busca en tus registros, responde y muestra cuáles ha usado.") },
      { question: t("How do I know the answer is right?", "¿Cómo sé que la respuesta es correcta?"), answer: t("Open the records behind it. We also compare the first answers with figures you already trust before anyone relies on them.", "Abre los registros en que se basa. Además, comparamos las primeras respuestas con cifras en las que ya confías.") },
      { question: t("Does it replace our dashboards?", "¿Sustituye nuestros cuadros de mando?"), answer: t("Not if they work. A dashboard is good for the numbers you always watch. This is for the question that came up this morning.", "No, si funcionan. Un cuadro de mando sirve para lo que miras siempre. Esto es para la pregunta que ha surgido esta mañana.") },
      { question: t("Can everyone ask about everything?", "¿Todos pueden preguntar por todo?"), answer: t("No. People only get answers from records they are allowed to see.", "No. Cada persona solo recibe respuestas de los registros que puede ver.") },
    ],
  };
}
