import { BookOpen, FileCheck2, MessagesSquare, Trash2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["John", t("standing at the press", "delante de la prensa"), "layers"],
    [t("Found in your own documents", "Encontrado en tus documentos"),
      [t("Press manual", "Manual de la prensa"), t("Page 84", "Página 84"), "info"],
      [t("Job 2291", "Parte 2291"), t("14 August", "14 de agosto"), "info"],
      [t("Fixed it last time", "Lo que funcionó"), t("Clean the sensor", "Limpiar el sensor"), "success"]],
    [t("Running again", "En marcha otra vez"), t("Nobody had to ring Dave.", "Nadie ha tenido que llamar a Paco."), "success"],
    "john", t("The press is showing *E530*. *What did we do last time*?", "La prensa marca *E530*. *¿Qué hicimos la última vez*?"))} />;
}

function TwoSources({ lang }: VisualProps) {
  const t = translator(lang);
  return (
    <Exhibit
      title={t("The manual says what it means. Your team knows what fixes it.", "El manual dice qué significa. Tu equipo sabe cómo se arregla.")}
      description={t("One answer, from two places. Each line is tied to the page or the job it came from, so you can check before you touch anything.", "Una respuesta, de dos sitios. Cada línea está unida a su página o a su parte, para que lo compruebes antes de tocar nada.")}
    >
      <div className="cp-sources">
        <article className="cp-source"><header>{t("Press manual, page 84", "Manual de la prensa, página 84")}</header><p>{t("E529 Oil temperature high", "E529 Temperatura de aceite alta")}</p><p><mark>{t("E530 Ram position signal lost", "E530 Señal de posición perdida")}<sup>1</sup></mark></p><p>{t("E531 Door interlock open", "E531 Enclavamiento abierto")}</p></article>
        <div className="cp-answer">
          <p>{t("E530 means the press has lost the ram position signal.", "E530 significa que la prensa ha perdido la señal de posición.")}<sup>1</sup></p>
          <p>{t("Last time, cleaning the sensor and refitting its plug fixed it.", "La última vez se arregló limpiando el sensor y volviendo a colocar el conector.")}<sup>2</sup></p>
          <small>{t("Isolate the press before you open the guard.", "Aísla la prensa antes de abrir la protección.")}</small>
        </div>
        <article className="cp-source"><header>{t("Job 2291, 14 August", "Parte 2291, 14 de agosto")}</header><p>{t("Press stopped, E530.", "Prensa parada, E530.")}</p><p><mark>{t("Sensor covered in oil. Cleaned it, plug was loose.", "Sensor lleno de aceite. Limpio, conector suelto.")}<sup>2</sup></mark></p><p className="sv-owner"><Portrait name="john" />{t("Written by John", "Escrito por John")}</p></article>
      </div>
    </Exhibit>
  );
}

export function talkToYourDocuments(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/talk-to-your-documents",
    hero: {
      title: t("The answer is on page 84. You don’t have to be.", "La respuesta está en la página 84. Tú no tienes que buscarla."),
      description: t(
        "An AI knowledge base built from your manuals, job notes and procedures. Ask a question and get an answer with the page it came from.",
        "Una base de conocimiento con IA hecha con tus manuales, partes y procedimientos. Pregunta y recibe la respuesta con la página de origen."),
      visual: Hero,
    },
    exhibit: TwoSources,
    demo: {
      title: t("Ask the way you’d ask a colleague.", "Pregunta como a un compañero."),
      description: t("Choose a question and open the source behind the answer.", "Elige una pregunta y abre la fuente de la respuesta."),
    },
    statement: {
      title: t("One day Dave will retire.", "Un día, Paco se jubilará."),
      accent: t("What he knows doesn’t have to go with him.", "Lo que sabe no tiene por qué irse con él."),
    },
    tabs: {
      title: t("For whoever is stuck right now.", "Para quien está atascado ahora mismo."),
      description: t("Same documents, very different questions.", "Los mismos documentos, preguntas muy distintas."),
      items: [
        {
          label: t("Technicians", "Técnicos"), title: t("Find the fault without leaving the machine.", "Encuentra el fallo sin separarte de la máquina."),
          description: t("Ask with the fault code or describe what you hear. The answer brings the manual and earlier repairs together.", "Pregunta con el código o describe lo que oyes. La respuesta reúne el manual y las reparaciones anteriores."),
          illustration: scene(
            ["John", t("rooftop, second visit", "azotea, segunda visita"), "layers"],
            [t("Chiller, unit 2", "Enfriadora, unidad 2"), [t("Manual", "Manual"), t("Section 7.3", "Sección 7.3"), "info"], [t("Similar jobs", "Partes parecidos"), "3", "info"], [t("Part used", "Pieza usada"), t("Flow switch", "Interruptor de caudal"), "success"]],
            [t("He has one in the van", "Lleva uno en la furgoneta"), t("There won’t be a third visit.", "No habrá una tercera visita."), "success"],
            "john", t("It *trips after ten minutes* and there’s *no code*.", "Se *dispara a los diez minutos* y *no da código*.")),
        },
        {
          label: t("Office", "Oficina"), title: t("Answer the customer while they’re on the phone.", "Responde al cliente sin colgar."),
          description: t("Look across contracts, warranties and past letters without asking three people.", "Busca en contratos, garantías y cartas anteriores sin preguntar a tres personas."),
          illustration: scene(
            ["Grace", t("customer on hold", "cliente en espera"), "mail"],
            [t("Service contract, 2024", "Contrato de servicio, 2024"), [t("Clause", "Cláusula"), "4.2", "info"], [t("Seals", "Juntas"), t("Covered", "Incluidas"), "success"], [t("Call-out time", "Desplazamiento"), t("Not covered", "No incluida"), "attention"]],
            [t("Answered in the same call", "Resuelto en la misma llamada"), t("With the clause to point to.", "Y con la cláusula a mano."), "success"],
            "marta", t("*Are the seals covered*, or do we *charge for them*?", "*¿Las juntas están incluidas* o *se cobran*?")),
        },
        {
          label: t("New starters", "Nuevos"), title: t("Let people ask without feeling silly.", "Que puedan preguntar sin apuro."),
          description: t("New colleagues get the approved procedure, not a half-remembered version of it.", "Los nuevos reciben el procedimiento aprobado, no una versión recordada a medias."),
          illustration: scene(
            ["Zoe", t("second week", "segunda semana"), "document"],
            [t("Changeover, line 2", "Cambio de formato, línea 2"), [t("Procedure", "Procedimiento"), t("Version 4", "Versión 4"), "success"], [t("Approved by", "Aprobado por"), "Matt", "success"], [t("Old version", "Versión antigua"), t("Hidden", "Oculta"), "info"]],
            [t("Zoe gets on with it", "Zoe sigue adelante"), t("Matt wasn’t interrupted.", "Matt no fue interrumpido."), "success"],
            "zoe", t("Sorry, *how do I set up* line 2 *again*?", "Perdona, *¿cómo se prepara* la línea 2 *otra vez*?")),
        },
      ],
    },
    start: {
      title: t("Start with one machine or one shelf of manuals.", "Empieza por una máquina o una estantería de manuales."),
      description: t("A small set of documents you trust beats a big folder nobody has cleaned.", "Unos pocos documentos fiables valen más que una carpeta enorme sin ordenar."),
      image: { src: "/images/demo-john.webp", alt: t("Technician beside a press with a tablet", "Técnico junto a una prensa con una tableta") },
      items: [
        { icon: BookOpen, title: t("Choose the documents", "Elige los documentos"), description: t("PDFs, scans, notes and reports.", "PDF, escaneos, notas e informes.") },
        { icon: Trash2, title: t("Remove the old ones", "Quita los antiguos"), description: t("Old procedures give old answers.", "Procedimientos viejos, respuestas viejas.") },
        { icon: MessagesSquare, title: t("Ask real questions", "Haz preguntas reales"), description: t("From your last ten call-outs.", "De tus diez últimas averías.") },
        { icon: FileCheck2, title: t("Let your expert mark them", "Que las corrija tu experto"), description: t("Fix the gaps before you share it.", "Cubre los huecos antes de compartirlo.") },
      ],
    },
    fit: {
      title: t("For teams that keep ringing the same person.", "Para equipos que siempre llaman a la misma persona."),
      description: t("If two or three people hold most of the answers, this is where to begin.", "Si dos o tres personas tienen casi todas las respuestas, empieza por aquí."),
      bullets: [
        t("Every answer links to its source page or job.", "Cada respuesta enlaza con su página o parte."),
        t("When your documents don’t cover it, it says so.", "Si tus documentos no lo cubren, lo dice."),
        t("People only see answers from files they are allowed to open.", "Cada persona solo ve respuestas de los archivos que puede abrir."),
      ],
      image: { src: "/images/boiler-room.webp", alt: t("Technician working in a plant room", "Técnico trabajando en una sala de máquinas") },
    },
    related: {
      title: t("Keep the knowledge growing.", "Que el conocimiento siga creciendo."),
      description: t("Good notes today are the answers next year.", "Las buenas notas de hoy son las respuestas del año que viene."),
      items: [
        { title: t("HR and IT service desk", "Dudas de empleados"), description: t("The same idea for leave, payroll and passwords.", "La misma idea para vacaciones, nóminas y contraseñas."), path: "/solutions/employee-service-desk" },
        { title: t("Digital forms", "Formularios digitales"), description: t("Capture what the technician did, properly.", "Recoge bien lo que hizo el técnico."), path: "/solutions/digitise-paperwork" },
        { title: t("Training and skills", "Formación"), description: t("Show that people have read the procedure.", "Demuestra que han leído el procedimiento."), path: "/solutions/training-skills" },
      ],
    },
    faq: [
      { question: t("What is an AI knowledge base?", "¿Qué es una base de conocimiento con IA?"), answer: t("It’s a place where people ask questions in their own words and get answers written from your company’s documents, with links to the source.", "Es un lugar donde se pregunta con palabras normales y se responde a partir de los documentos de tu empresa, con enlaces a la fuente.") },
      { question: t("How is it different from ChatGPT?", "¿En qué se diferencia de ChatGPT?"), answer: t("A general assistant answers from what it learned on the internet. This one answers from your documents and shows where it looked.", "Un asistente general responde con lo que aprendió en internet. Este responde con tus documentos y enseña dónde ha mirado.") },
      { question: t("Can it get things wrong?", "¿Puede equivocarse?"), answer: t("Yes, which is why the source is always one click away. For safety steps, follow the approved document itself.", "Sí, y por eso la fuente está siempre a un clic. En los pasos de seguridad, sigue el documento aprobado.") },
      { question: t("Does it read scanned manuals?", "¿Lee manuales escaneados?"), answer: t("Yes, if the scan is clear enough to read. We test yours before promising anything.", "Sí, si el escaneo se lee bien. Probamos los tuyos antes de prometer nada.") },
    ],
  };
}
