import { CalendarClock, FileText, ListChecks, UserRoundCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";

function Level({ value, label }: { value: number; label: string }) {
  return (
    <span className="sv-level" role="img" aria-label={label}>
      {[1, 2, 3, 4].map((n) => <i key={n} data-on={n <= value} />)}
    </span>
  );
}

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return (
    <div className="sv-gate">
      <p className="sv-gate-step">
        <span>{t("Next step on the pump skid", "Siguiente paso del equipo de bombeo")}</span>
        <strong>{t("Fit motor", "Montar motor")}</strong>
        <span>{t("Needs ", "Requiere ")}<mark>{t("torque tightening, level 3", "apriete de par, nivel 3")}</mark></span>
      </p>
      <div className="sv-gate-person" data-open="false">
        <p><strong>Dylan Hart</strong><Level value={1} label={t("Level 1 of 4", "Nivel 1 de 4")} /></p>
        <p>{t("The step stays closed. He needs level 3.", "El paso no se abre. Necesita el nivel 3.")}</p>
      </div>
      <div className="sv-gate-person" data-open="true">
        <Portrait name="zoe" />
        <div>
          <p><strong>Zoe Ferrari</strong><Level value={3} label={t("Level 3 of 4", "Nivel 3 de 4")} /></p>
          <p>{t("Passed the exam. Ben watched her do it. The step opens.", "Aprobó el examen y Ben la vio hacerlo. El paso se abre.")}</p>
        </div>
      </div>
    </div>
  );
}

type Cell = { level: number; note?: "expiring" | "expired" };
const people: { name: string; skills: Cell[]; can: boolean }[] = [
  { name: "Zoe Ferrari", skills: [{ level: 3 }, { level: 2 }, { level: 1 }], can: true },
  { name: "Sarah Mitchell", skills: [{ level: 4 }, { level: 3 }, { level: 1 }], can: true },
  { name: "Noah Patel", skills: [{ level: 3, note: "expiring" }, { level: 2 }, { level: 1 }], can: true },
  { name: "Dylan Hart", skills: [{ level: 1 }, { level: 0 }, { level: 1, note: "expired" }], can: false },
];

function SkillsMatrix({ lang }: VisualProps) {
  const t = translator(lang);
  const skills = [t("Torque tightening", "Apriete de par"), t("Valve assembly", "Montaje de válvulas"), t("Site induction", "Acogida en planta")];
  const levels = [t("Not trained", "Sin formación"), t("Aware", "Lo conoce"), t("Supervised", "Con supervisión"), t("Independent", "Autónomo"), t("Can train others", "Puede formar")];
  return (
    <Exhibit
      title={t("Who can fit the motor on Monday? You can see it.", "¿Quién puede montar el motor el lunes? Lo ves aquí.")}
      description={t("Everyone’s skills, levels and expiry dates come from their training records. No spreadsheet to update after each course.", "Las competencias, los niveles y las fechas de caducidad salen de los registros de formación. Sin hojas de cálculo que actualizar tras cada curso.")}
    >
      <div className="sv-sheet sv-scroll" tabIndex={0} role="region" aria-label={t("Skills matrix", "Matriz de competencias")}>
        <table className="sv-matrix">
          <thead>
            <tr>
              <th scope="col"><span className="sv-sr">{t("Person", "Persona")}</span></th>
              {skills.map((skill, i) => <th scope="col" key={skill} data-asked={i === 0}>{skill}{i === 0 && <span>{t("Fit motor needs level 3", "Montar el motor exige nivel 3")}</span>}</th>)}
              <th scope="col">{t("Can fit the motor?", "¿Puede montarlo?")}</th>
            </tr>
          </thead>
          <tbody>
            {people.map((person) => (
              <tr key={person.name}>
                <th scope="row">{person.name}</th>
                {person.skills.map((cell, i) => (
                  <td key={skills[i]} data-asked={i === 0} data-note={cell.note}>
                    <Level value={cell.level} label={levels[cell.level]} />
                    <span aria-hidden="true">{cell.note === "expiring" ? t("Expires in 5 days", "Caduca en 5 días") : cell.note === "expired" ? t("Expired", "Caducada") : levels[cell.level]}</span>
                  </td>
                ))}
                <td className="sv-verdict" data-yes={person.can}>{person.can ? (person.skills[0].note ? t("Until Friday", "Hasta el viernes") : t("Yes", "Sí")) : t("Not yet", "Todavía no")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="sv-owner sv-after"><Portrait name="marta" />{t("Priya assigns Noah’s refresher before his record runs out.", "Priya asigna a Noah el curso de repaso antes de que caduque.")}</p>
    </Exhibit>
  );
}

export function trainingSkills(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/training-skills",
    seo: {
      title: t("Training Matrix Software", "Matriz de competencias y formación"),
      description: t(
        "Training matrix software for manufacturers and field teams. See who is trained for each task, draft exams from your own procedures and renew skills before they expire.",
        "Software de formación con matriz de competencias. Consulta quién está formado para cada tarea, crea exámenes con tus procedimientos y renueva a tiempo."),
    },
    hero: {
      title: t("The right training, before the job starts.", "La formación adecuada, antes de empezar el trabajo."),
      description: t(
        "Training matrix software that shows who can do what. When a task needs a skill, people without it can’t open the task.",
        "Una matriz de competencias que muestra quién puede hacer qué. Si una tarea exige una competencia, quien no la tiene no puede abrirla."),
      visual: Hero,
    },
    exhibit: SkillsMatrix,
    demo: {
      title: t("Follow Zoe from new starter to qualified.", "Acompaña a Zoe desde el primer día hasta su cualificación."),
      description: t("Create the exam, sit it and sign off the practical.", "Crea el examen, haz la prueba y firma la práctica."),
    },
    statement: {
      title: t("Your best people hold the know-how.", "Tus mejores empleados tienen el conocimiento."),
      accent: t("Help them pass it on.", "Ayúdales a transmitirlo."),
    },
    tabs: {
      title: t("From procedure to proven skill.", "Del procedimiento a la competencia demostrada."),
      description: t("Every skill has evidence behind it: a test, a practical or a certificate.", "Cada competencia tiene una prueba detrás: un examen, una práctica o un certificado."),
      items: [
        {
          label: t("Write the exam", "Crear el examen"), title: t("Turn a procedure into a test in one sitting.", "Convierte un procedimiento en un examen de una sentada."),
          description: t("AI drafts multiple-choice questions from your own document. You approve, edit or reject each one, and only approved questions are used.", "La IA redacta preguntas tipo test a partir de tu documento. Tú apruebas, corriges o rechazas cada una, y solo se usan las aprobadas."),
          illustration: scene(
            [t("Your procedure", "Tu procedimiento"), t("Torque tightening, rev C", "Apriete de par, rev. C"), "document"],
            [t("Draft questions", "Preguntas en borrador"), [t("Torque for M12 bolts?", "¿Par de los pernos M12?"), t("Approved", "Aprobada"), "success"], [t("When to recalibrate?", "¿Cuándo recalibrar?"), t("Approved", "Aprobada"), "success"], [t("If a bolt fails?", "¿Y si un perno falla?"), t("To review", "Por revisar"), "attention"]],
            [t("Priya reviews every question", "Priya revisa cada pregunta"), t("Then publishes the course.", "Y después publica el curso."), "neutral"],
            "marta", t("Set the wrench to *22 Nm* for M12 bolts. If a bolt fails the check, *stop and call a supervisor*.", "Ajusta la llave a *22 Nm* para pernos M12. Si uno no pasa el control, *para y avisa al responsable*.")),
        },
        {
          label: t("Watch it done", "Verlo hecho"), title: t("A pass mark isn’t enough for hands-on work.", "En el trabajo manual, aprobar no basta."),
          description: t("Someone who can already train others watches the task and signs it off. Their name stays on the record.", "Una persona capacitada para formar observa la tarea y la firma. Su nombre queda en el registro."),
          illustration: scene(
            ["Ben", t("assessor", "evaluador"), "workflow"],
            [t("Practical", "Práctica"), [t("Task", "Tarea"), t("Four M12 bolts", "Cuatro pernos M12"), "info"], [t("Result", "Resultado"), "22 Nm", "success"], [t("Assessed by", "Evaluada por"), "Ben Kowalski", "info"]],
            [t("Level 3, independent", "Nivel 3, autónoma"), t("Valid for 12 months.", "Válida durante 12 meses."), "success"],
            "matt", t("You got *9 out of 10* in the exam. Now *show me* on the rig.", "Has sacado *9 de 10* en el examen. Ahora *enséñamelo* en el banco.")),
        },
        {
          label: t("Renew on time", "Renovar a tiempo"), title: t("Know what expires before it does.", "Entérate antes de que caduque."),
          description: t("Choose how early you want a warning. When it comes, assign the refreshers that are due in one go.", "Elige con cuánta antelación quieres el aviso. Cuando llegue, asigna de una vez los cursos de repaso pendientes."),
          illustration: scene(
            ["Priya", t("training manager", "responsable de formación"), "layers"],
            [t("Refreshers due", "Repasos pendientes"), ["Noah Patel", t("5 days", "5 días"), "attention"], ["Liam O’Brien", t("28 days", "28 días"), "info"], ["Mia Chen", t("54 days", "54 días"), "info"]],
            [t("Assign refreshers now", "Asignar los repasos"), t("They appear in each person’s training.", "Aparecen en la formación de cada uno."), "neutral"],
            "marta", t("Who needs a *refresher* before *Friday*?", "¿Quién necesita un *repaso* antes del *viernes*?")),
        },
        {
          label: t("Show the auditor", "Enseñar al auditor"), title: t("Answer “who was trained?” with a file.", "Responde a «¿quién estaba formado?» con un archivo."),
          description: t("Export the records with how each skill was earned and when it expires. Mistakes are withdrawn with a reason, never deleted.", "Exporta los registros con el origen de cada competencia y su caducidad. Los errores se retiran con un motivo, nunca se borran."),
          illustration: scene(
            [t("Audit request", "Petición de auditoría"), t("Torque tightening", "Apriete de par"), "mail"],
            [t("Evidence on file", "Evidencias registradas"), ["Zoe Ferrari", t("Exam and practical", "Examen y práctica"), "success"], ["Sarah Mitchell", t("External certificate", "Certificado externo"), "success"], ["Noah Patel", t("Exam and practical", "Examen y práctica"), "success"]],
            [t("Exported for audit", "Exportado para auditoría"), t("With dates and assessors.", "Con fechas y evaluadores."), "success"],
            "marta", t("Please show that everyone who tightened these bolts was *trained at the time*.", "Demuestre que quienes apretaron estos pernos estaban *formados en ese momento*.")),
        },
      ],
    },
    start: {
      title: t("Start with the skill you worry about most.", "Empieza por la competencia que más te preocupa."),
      description: t("One procedure and the handful of people who use it is enough to see it work.", "Un procedimiento y las pocas personas que lo usan bastan para comprobar que funciona."),
      scene: scene(
        ["Sarah", t("operations manager", "directora de operaciones"), "workflow"],
        [t("Torque tightening, level 3", "Apriete de par, nivel 3"), [t("Trained", "Formados"), "3", "success"], [t("Exam to sit", "Examen pendiente"), "2", "attention"], [t("Practical to sign", "Práctica por firmar"), "1", "attention"]],
        [t("Three people to go", "Faltan tres personas"), t("You can see who and why.", "Ves quiénes y por qué."), "neutral"],
            "sarah", t("If only *one person* can do it, what happens when *they’re off sick*?", "Si solo *una persona* sabe hacerlo, ¿qué pasa cuando *está de baja*?")),
      items: [
        { icon: FileText, title: t("Upload the procedure", "Sube el procedimiento"), description: t("PDF, Word or text.", "PDF, Word o texto.") },
        { icon: ListChecks, title: t("Approve the questions", "Aprueba las preguntas"), description: t("Keep the ones you’d ask yourself.", "Quédate con las que harías tú.") },
        { icon: UserRoundCheck, title: t("Name an assessor", "Elige quién evalúa"), description: t("Someone who already trains others.", "Alguien que ya forma a los demás.") },
        { icon: CalendarClock, title: t("Set the expiry", "Fija la caducidad"), description: t("And when you want the warnings.", "Y cuándo quieres los avisos.") },
      ],
    },
    fit: {
      title: t("For teams where a mistake costs more than a course.", "Para equipos donde un error cuesta más que un curso."),
      description: t("Useful when you need to prove competence to a customer, an auditor or yourself.", "Útil cuando tienes que demostrar la competencia ante un cliente, un auditor o ante ti mismo."),
      bullets: [
        t("Employees and subcontractors in the same matrix.", "Empleados y subcontratistas en la misma matriz."),
        t("New starters receive their onboarding courses when HR adds them.", "Las nuevas incorporaciones reciben sus cursos cuando RR. HH. las da de alta."),
        t("When a procedure changes, people can be asked to train on it again.", "Si un procedimiento cambia, puedes pedir que se repita la formación."),
      ],
      image: { src: "/images/boiler-room.webp", alt: t("Technician at work in a boiler room", "Técnico trabajando en una sala de calderas") },
    },
    related: {
      title: t("Where the training counts.", "Donde la formación cuenta."),
      description: t("Skills are checked at the moment of the work, not once a year.", "Las competencias se comprueban en el momento del trabajo, no una vez al año."),
      items: [
        { title: t("Production tracking", "Sistema MES y trazabilidad"), description: t("A workstation step can require a skill and level.", "Un paso del puesto puede exigir una competencia y un nivel."), path: "/solutions/production-tracking" },
        { title: t("Job management", "Gestión de trabajos"), description: t("See when someone without the training is assigned to a task.", "Ve cuándo se asigna una tarea a alguien sin la formación."), path: "/solutions/job-management" },
        { title: t("Health and safety", "Seguridad laboral"), description: t("Keep inductions and safety records together.", "Reúne la acogida y los registros de seguridad."), path: "/solutions/health-safety" },
      ],
    },
    faq: [
      { question: t("What is a training matrix?", "¿Qué es una matriz de competencias?"), answer: t("A training or skills matrix shows people on one side and skills on the other, with the level each person holds. Here it is built from training records, so it stays current as people qualify and skills expire.", "Es una tabla con las personas a un lado y las competencias al otro, con el nivel de cada una. Aquí se construye con los registros de formación, así que se actualiza cuando alguien se cualifica o una competencia caduca.") },
      { question: t("Can AI write the exams on its own?", "¿La IA puede crear los exámenes sola?"), answer: t("It drafts the questions from the documents you upload. A person has to approve each question before anyone sees it.", "Redacta las preguntas a partir de los documentos que subes. Una persona debe aprobar cada pregunta antes de que alguien la vea.") },
      { question: t("What about certificates from outside providers?", "¿Y los certificados de centros externos?"), answer: t("Record them with the certificate number, provider and expiry date. They count in the matrix like any other skill.", "Regístralos con su número, el centro y la fecha de caducidad. Cuentan en la matriz como cualquier otra competencia.") },
      { question: t("What are the four levels?", "¿Cuáles son los cuatro niveles?"), answer: t("Aware, supervised, independent and can train others. You decide which level each task needs.", "Lo conoce, con supervisión, autónomo y puede formar a otros. Tú decides qué nivel necesita cada tarea.") },
    ],
  };
}
