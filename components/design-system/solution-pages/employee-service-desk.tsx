import { BookOpen, ListChecks, ShieldCheck, UserRoundCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["John", t("night shift, 2:10 am", "turno de noche, 2:10"), "mail"],
    [t("Answered from your leave policy", "Respondido con tu política de permisos"),
      [t("Leave left", "Días disponibles"), "11", "success"],
      [t("Notice needed", "Preaviso"), t("2 weeks", "2 semanas"), "info"],
      [t("Source", "Fuente"), t("Policy, page 3", "Política, página 3"), "info"]],
    [t("John books it before his break ends", "John lo pide antes de acabar el descanso"), t("Anna is asleep. Good.", "Anna está durmiendo. Mejor."), "success"],
    "john", t("*How many days off* do I have left? I want *a week in May*.", "*¿Cuántos días* me quedan? Quiero *una semana en mayo*."))} />;
}

function EightQuestions({ lang }: VisualProps) {
  const t = translator(lang);
  const items: [string, string, boolean][] = [
    [t("Where’s my payslip?", "¿Dónde está mi nómina?"), t("Link sent", "Enlace enviado"), false],
    [t("How do I reset my password?", "¿Cómo cambio la contraseña?"), t("Four steps", "Cuatro pasos"), false],
    [t("Is Monday a holiday at our site?", "¿El lunes es festivo en nuestro centro?"), t("Yes, in Madrid", "Sí, en Madrid"), false],
    [t("I think my pay is wrong.", "Creo que mi nómina está mal."), t("Anna calls him", "Anna le llama"), true],
    [t("Who approves new gloves?", "¿Quién aprueba los guantes nuevos?"), "Matt", false],
    [t("How do I claim my parking?", "¿Cómo paso el parking?"), t("Form opened", "Formulario abierto"), false],
    [t("The printer says no toner.", "La impresora no tiene tóner."), t("Ticket raised", "Aviso creado"), false],
    [t("I need to change my hours. It’s personal.", "Necesito cambiar mi horario. Es personal."), t("Anna, in private", "Anna, en privado"), true],
  ];
  return (
    <Exhibit
      title={t("Eight questions before lunch. Two needed Anna.", "Ocho preguntas antes de comer. Dos necesitaban a Anna.")}
      description={t("Everyday questions get an answer from your own policies. The ones that need a person go to a person, straight away.", "Las dudas de siempre se responden con tus propias normas. Las que necesitan a una persona llegan a esa persona, sin rodeos.")}
    >
      <ul className="cp-questions">
        {items.map(([q, a, person]) => <li key={q} data-person={person}><q>{q}</q><strong>{person && <Portrait name="sarah" />}{a}</strong></li>)}
      </ul>
    </Exhibit>
  );
}

export function employeeServiceDesk(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/employee-service-desk",
    hero: {
      title: t("Stop answering the same question every day.", "Deja de responder la misma pregunta cada día."),
      description: t(
        "HR help desk software for busy HR teams. Staff get answers about leave, payroll and IT from your own policies, and a person when they need one.",
        "Un asistente con IA para RR. HH. e informática. Tu equipo resuelve dudas de vacaciones, nóminas y contraseñas, y habla con alguien si lo necesita."),
      visual: Hero,
    },
    exhibit: EightQuestions,
    demo: {
      title: t("Ask as if it were your first week.", "Pregunta como si fuera tu primera semana."),
      description: t("Try leave, payslips or a password, and see when it hands over to Anna.", "Prueba con vacaciones, nóminas o contraseñas y mira cuándo pasa la pregunta a Anna."),
    },
    statement: {
      title: t("Nobody minds being asked once.", "A nadie le molesta que le pregunten una vez."),
      accent: t("It’s the fortieth time that hurts.", "Lo que cansa es la número cuarenta."),
    },
    tabs: {
      title: t("HR, IT and the questions in between.", "RR. HH., informática y todo lo de en medio."),
      description: t("People don’t know which department to ask. They shouldn’t have to.", "La gente no sabe a qué departamento preguntar. Y no debería hacerle falta."),
      items: [
        {
          label: t("HR", "RR. HH."), title: t("Give everyone the same correct answer.", "Da a todos la misma respuesta correcta."),
          description: t("Leave, expenses and shift rules come from the approved policy, including the differences between sites.", "Vacaciones, gastos y turnos salen de la norma aprobada, con las diferencias entre centros."),
          illustration: scene(
            ["Zoe", t("joined on Monday", "empezó el lunes"), "mail"],
            [t("Your first week", "Tu primera semana"), [t("Payroll form", "Datos de nómina"), t("Due Friday", "Para el viernes"), "attention"], [t("Safety training", "Formación en seguridad"), t("Booked", "Reservada"), "success"], [t("Locker", "Taquilla"), "114", "info"]],
            [t("Zoe knows what to do next", "Zoe sabe qué viene ahora"), t("She didn’t have to ask twice.", "No tuvo que preguntar dos veces."), "success"],
            "zoe", t("Is there *anything I still need to fill in*?", "¿*Me falta algo por rellenar*?")),
        },
        {
          label: t("IT", "IT"), title: t("Fix the easy ones. Ticket the rest.", "Resuelve lo fácil. Abre aviso para el resto."),
          description: t("Common steps are answered at once. Anything else becomes a request with the details already filled in.", "Los pasos habituales se responden al momento. Lo demás se convierte en un aviso con los datos ya rellenos."),
          illustration: scene(
            ["Tom", t("dispatch office", "expediciones"), "layers"],
            [t("New request", "Nuevo aviso"), [t("Device", "Equipo"), t("Label printer 2", "Impresora 2"), "info"], [t("Tried", "Ya probado"), t("Restart, new roll", "Reinicio, rollo nuevo"), "info"], [t("Blocking", "Bloquea"), t("Dispatch", "Envíos"), "attention"]],
            [t("IT starts at step three", "Informática empieza en el paso tres"), t("Nobody asks if it’s plugged in.", "Nadie pregunta si está enchufada."), "success"],
            "john", t("The label printer’s *dead* and *the truck’s here at four*.", "La impresora *no va* y *el camión llega a las cuatro*.")),
        },
        {
          label: t("Personal matters", "Temas personales"), title: t("Know when to step aside.", "Saber cuándo apartarse."),
          description: t("Pay disputes, health and anything sensitive go to a person you name. The assistant doesn’t try to handle them.", "Las quejas de nómina, la salud y los temas delicados van a la persona que tú elijas. El asistente no intenta resolverlos."),
          illustration: scene(
            [t("Private question", "Consulta privada"), t("9:12 am", "9:12"), "mail"],
            [t("Passed to Anna", "Pasada a Anna"), [t("Answered by AI", "Respondida por IA"), t("No", "No"), "info"], [t("Who can see it", "Quién la ve"), t("Only Anna", "Solo Anna"), "success"], [t("She replies", "Responde"), t("This morning", "Esta mañana"), "success"]],
            [t("They talk at eleven", "Hablan a las once"), t("Some things need a door that closes.", "Hay cosas que piden cerrar la puerta."), "success"],
            "sarah", t("My mum’s ill. *Can I change my shifts* for a while?", "Mi madre está enferma. *¿Puedo cambiar turnos* un tiempo?")),
        },
      ],
    },
    start: {
      title: t("Start with the ten questions Anna is tired of.", "Empieza por las diez preguntas que tienen harta a Anna."),
      description: t("They’re probably in her sent folder already.", "Seguramente ya están en su bandeja de enviados."),
      image: { src: "/images/demo-anna.webp", alt: t("People manager at her desk", "Responsable de personas en su mesa") },
      items: [
        { icon: ListChecks, title: t("List the ten", "Haz la lista"), description: t("Real wording, not policy wording.", "Con las palabras de la gente.") },
        { icon: BookOpen, title: t("Check the policies", "Revisa las normas"), description: t("Is the one online the right one?", "¿La que hay publicada es la buena?") },
        { icon: UserRoundCheck, title: t("Name the people", "Pon nombres"), description: t("Who takes over, and for what.", "Quién se encarga y de qué.") },
        { icon: ShieldCheck, title: t("Agree what stays private", "Acuerda qué es privado"), description: t("Before anyone asks anything.", "Antes de que nadie pregunte.") },
      ],
    },
    fit: {
      title: t("For companies where HR is one person.", "Para empresas donde RR. HH. es una persona."),
      description: t("Especially if half your team works shifts, on site or away from a desk.", "Sobre todo si medio equipo trabaja a turnos, fuera o lejos de un escritorio."),
      bullets: [
        t("It works on a phone, at any hour.", "Funciona en el móvil y a cualquier hora."),
        t("Answers show the policy they came from.", "Las respuestas muestran la norma de origen."),
        t("It doesn’t give legal or medical advice, or make decisions about people.", "No da consejos legales ni médicos, ni decide sobre las personas."),
      ],
      image: { src: "/images/warehouse-manager.webp", alt: t("Warehouse worker checking the shelves", "Trabajadora de almacén revisando las estanterías") },
    },
    related: {
      title: t("More help for a small people team.", "Más ayuda para un equipo pequeño."),
      description: t("Take the routine off Anna’s desk.", "Quítale la rutina a Anna."),
      items: [
        { title: t("Time and attendance", "Control horario"), description: t("Shifts, clock-ins and leave.", "Turnos, fichajes y ausencias."), path: "/solutions/time-attendance" },
        { title: t("Training and skills", "Formación"), description: t("Who is trained, and what expires next.", "Quién está formado y qué caduca."), path: "/solutions/training-skills" },
        { title: t("Talk to your documents", "Habla con tus documentos"), description: t("The same help for manuals and repairs.", "La misma ayuda para manuales y averías."), path: "/solutions/talk-to-your-documents" },
      ],
    },
    faq: [
      { question: t("What is an employee service desk?", "¿Qué es un asistente para empleados?"), answer: t("It’s one place where staff ask about HR, payroll and IT. Common questions are answered from your policies and the rest go to the right person.", "Es un único lugar donde preguntar sobre RR. HH., nóminas e informática. Las dudas habituales se responden con tus normas y el resto llega a la persona adecuada.") },
      { question: t("Will it make up a policy?", "¿Puede inventarse una norma?"), answer: t("It answers from the documents you approve and shows which one it used. If there isn’t one, it says so and passes the question on.", "Responde con los documentos que apruebas y muestra cuál ha usado. Si no hay ninguno, lo dice y pasa la pregunta.") },
      { question: t("Can managers read what staff ask?", "¿Los jefes ven lo que preguntan?"), answer: t("You decide who can see questions, and staff should be told. Private topics can be limited to one named person.", "Tú decides quién puede verlas, y hay que informar al equipo. Los temas privados pueden limitarse a una sola persona.") },
      { question: t("Does it work with Microsoft Teams?", "¿Funciona con Microsoft Teams?"), answer: t("It can be connected if your team already lives there. Otherwise it opens in a browser.", "Se puede conectar si tu equipo ya lo usa. Si no, se abre en el navegador.") },
    ],
  };
}
