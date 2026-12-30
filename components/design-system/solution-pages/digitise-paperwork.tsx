import { FileText, QrCode, Smartphone, Trash2 } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

/** John's press inspection comes from lib/forms-demo.ts. */
function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    [t("Paper job sheet", "Parte en papel"), t("found on Friday", "encontrado el viernes"), "document"],
    [t("The same job, on a phone", "El mismo trabajo, en el móvil"),
      [t("Time", "Hora"), t("Tuesday, 2:20 pm", "Martes, 14:20"), "success"],
      [t("Photo of the leak", "Foto de la fuga"), t("Attached", "Adjunta"), "success"],
      [t("Follow-up", "Seguimiento"), t("Needs a seal", "Falta una junta"), "attention"]],
    [t("The office already knows", "La oficina ya lo sabe"), t("Marcus is still on site.", "Marcus todavía está allí."), "success"],
    "john", t("Pump *leaking a bit*. *Will check next time*.", "La bomba *pierde un poco*. *Lo miro la próxima vez*."))} />;
}

function FormFilled({ lang }: VisualProps) {
  const t = translator(lang);
  const auto: [string, string, string][] = [
    [t("Machine", "Máquina"), t("TR-200 press", "Prensa TR-200"), t("From the QR code", "Del código QR")],
    [t("Place", "Lugar"), t("Plant 2, line 3", "Planta 2, línea 3"), t("From the QR code", "Del código QR")],
    [t("Inspector", "Inspector"), "John Hale", t("From his login", "De su usuario")],
    [t("Date and time", "Fecha y hora"), t("Monday, 7:42", "Lunes, 7:42"), t("Automatic", "Automático")],
  ];
  return (
    <Exhibit
      title={t("Six fields. John only filled in two.", "Seis campos. John solo ha rellenado dos.")}
      description={t("People finish short forms. The machine, the place, the name and the time fill themselves in, so the only thing left is what John saw.", "Los formularios cortos se terminan. La máquina, el lugar, el nombre y la hora se rellenan solos, y solo queda lo que ha visto John.")}
    >
      <div className="cp-form">
        <dl className="cp-auto">{auto.map(([a, b, c]) => <div key={a}><dt>{a}</dt><dd>{b}<small>{c}</small></dd></div>)}</dl>
        <div className="cp-manual">
          <p><span>{t("Are the guards secure?", "¿Están firmes las protecciones?")}</span><strong>No</strong></p>
          <p><span>{t("What did you find?", "¿Qué has encontrado?")}</span><strong>{t("Bracket loose on the left side.", "Soporte suelto en el lado izquierdo.")}</strong></p>
          <p className="sv-owner"><Portrait name="john" />{t("Done in under a minute. A repair job is raised.", "Hecho en menos de un minuto. Se crea la reparación.")}</p>
        </div>
      </div>
    </Exhibit>
  );
}

export function digitisePaperwork(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/digitise-paperwork",
    hero: {
      title: t("Fill it in once, where the work happens.", "Rellénalo una vez, donde ocurre el trabajo."),
      description: t(
        "Digital forms software for inspections, checklists and job sheets. Your team fills them in on any device, and nobody types them up later.",
        "Formularios digitales para inspecciones, listas de control y partes de trabajo. Tu equipo los rellena en cualquier dispositivo y nadie los pasa después."),
      visual: Hero,
    },
    exhibit: FormFilled,
    demo: {
      title: t("Fill in a form the way your team would.", "Rellena un formulario como lo haría tu equipo."),
      description: t("Choose a defect report, a press inspection or a hazard notice.", "Elige un informe de defecto, una inspección de prensa o un aviso de riesgo."),
    },
    statement: {
      title: t("Nobody became a technician to do paperwork.", "Nadie se hizo técnico para rellenar papeles."),
      accent: t("Make it the quickest part of the job.", "Que sea lo más rápido del trabajo."),
    },
    tabs: {
      title: t("Three ways to leave the paper behind.", "Tres formas de dejar atrás el papel."),
      description: t("New forms, old forms and the paper other people still send you.", "Formularios nuevos, los de siempre y el papel que aún te envían otros."),
      items: [
        {
          label: t("Convert a form", "Convertir"), title: t("Keep the form your team already knows.", "Conserva el formulario que tu equipo ya conoce."),
          description: t("Upload the blank paper form. Its labels, tick boxes and tables become fields you can move, change or remove.", "Sube el formulario en blanco. Sus etiquetas, casillas y tablas se convierten en campos que puedes mover, cambiar o quitar."),
          illustration: scene(
            ["Priya", t("scanning the old form", "escaneando el formulario"), "document"],
            [t("Weekly pump check", "Revisión semanal de bombas"), [t("Tick boxes found", "Casillas encontradas"), "12", "success"], [t("Tables", "Tablas"), "1", "success"], [t("Fields nobody uses", "Campos que nadie usa"), "5", "attention"]],
            [t("Priya removes the five", "Priya quita los cinco"), t("The new form is shorter.", "El nuevo formulario es más corto."), "success"],
            "marta", t("*Fax number?* We haven’t had a fax *since 2009*.", "*¿Número de fax?* No tenemos fax *desde 2009*.")),
        },
        {
          label: t("Read old forms", "Leer los antiguos"), title: t("Get the value out of the filing cabinet.", "Aprovecha lo que hay en el archivador."),
          description: t("Scan completed forms and have them read into records. You check each value beside the original before it counts.", "Escanea los formularios rellenos y conviértelos en registros. Compruebas cada valor junto al original antes de darlo por bueno."),
          illustration: scene(
            [t("Filing cabinet", "Archivador"), t("service reports, 2024", "partes de 2024"), "document"],
            [t("Read from handwriting", "Leído de la letra"), [t("Pressure", "Presión"), t("6.2 bar", "6,2 bar"), "success"], [t("Technician", "Técnico"), "L. Tran", "success"], [t("Date", "Fecha"), t("3 or 8 May?", "¿3 u 8 de mayo?"), "attention"]],
            [t("One date to check", "Una fecha por comprobar"), t("Sarah looks at the scan.", "Sarah mira el escaneo."), "attention"],
            "sarah", t("Pressure *6.2*, all OK. *L. Tran, 3/5*.", "Presión *6,2*, todo bien. *L. Tran, 3/5*.")),
        },
        {
          label: t("Follow up", "Seguimiento"), title: t("Turn a “no” into a job for someone.", "Convierte un «no» en una tarea para alguien."),
          description: t("A failed check can start the next step: a repair, a non-conformance report or an alert to the right person.", "Un control fallido puede iniciar el siguiente paso: una reparación, una no conformidad o un aviso a la persona adecuada."),
          illustration: scene(
            ["John", t("press inspection", "inspección de la prensa"), "document"],
            [t("What happened next", "Lo que pasó después"), [t("Repair job", "Reparación"), "MJ-1182", "info"], [t("Given to", "Asignada a"), t("Maintenance", "Mantenimiento"), "info"], [t("Due", "Para"), t("Today", "Hoy"), "attention"]],
            [t("Fixed before the next shift", "Arreglado antes del siguiente turno"), t("The photo was attached.", "La foto iba adjunta."), "success"],
            "john", t("*Guards secure?* *No*. Bracket is loose.", "*¿Protecciones firmes?* *No*. Hay un soporte suelto.")),
        },
      ],
    },
    start: {
      title: t("Start with the form people hate most.", "Empieza por el formulario que más odian."),
      description: t("If you can make that one quick, the rest will be easy to sell to the team.", "Si consigues que ese sea rápido, el equipo aceptará los demás."),
      image: { src: "/images/problems-capture.webp", alt: t("Printed form beside a laptop", "Formulario impreso junto a un portátil") },
      items: [
        { icon: FileText, title: t("Bring the paper one", "Trae el de papel"), description: t("Coffee stains and all.", "Con sus manchas de café.") },
        { icon: Trash2, title: t("Cut what nobody reads", "Quita lo que nadie lee"), description: t("Ask who uses each answer.", "Pregunta quién usa cada respuesta.") },
        { icon: QrCode, title: t("Label the machines", "Etiqueta las máquinas"), description: t("A QR code fills in the details.", "Un código QR rellena los datos.") },
        { icon: Smartphone, title: t("Try it on site", "Pruébalo en planta"), description: t("With gloves, noise and poor signal.", "Con guantes, ruido y poca cobertura.") },
      ],
    },
    fit: {
      title: t("For teams that write it down twice.", "Para equipos que lo escriben dos veces."),
      description: t("Once on a clipboard, and again in a spreadsheet on Friday afternoon.", "Una vez en la carpeta y otra en una hoja de cálculo el viernes por la tarde."),
      bullets: [
        t("Old records keep the version of the form they were filled in on.", "Los registros antiguos conservan la versión del formulario con la que se rellenaron."),
        t("You see the original scan beside every value that was read.", "Ves el escaneo original junto a cada valor leído."),
        t("Working without a signal needs testing at your site before you rely on it.", "El uso sin cobertura debe probarse en tu centro antes de confiar en él."),
      ],
      image: { src: "/images/copy-by-hand.webp", alt: t("Copying details from a printed certificate by hand", "Persona copiando a mano los datos de un certificado") },
    },
    related: {
      title: t("What good records make possible.", "Lo que permiten unos buenos registros."),
      description: t("Once it’s written down properly, you can use it.", "Cuando está bien anotado, puedes usarlo."),
      items: [
        { title: t("Non-conformance reports", "No conformidades"), description: t("Follow a defect through to a checked fix.", "Sigue un defecto hasta comprobar la solución."), path: "/solutions/quality-management" },
        { title: t("AI knowledge base", "Base de conocimiento con IA"), description: t("Ask what happened last time.", "Pregunta qué pasó la última vez."), path: "/solutions/talk-to-your-documents" },
        { title: t("Health and safety", "Seguridad laboral"), description: t("Hazards, method statements and toolbox talks.", "Riesgos, procedimientos y charlas."), path: "/solutions/health-safety" },
      ],
    },
    faq: [
      { question: t("What is digital forms software?", "¿Qué es un formulario digital?"), answer: t("It replaces paper forms with ones you fill in on a phone, tablet or computer. The answers arrive as data, so nobody has to type them again.", "Es un formulario que se rellena en el móvil, la tableta o el ordenador. Las respuestas llegan como datos, así que nadie tiene que volver a escribirlas.") },
      { question: t("Can we build forms ourselves?", "¿Podemos crear los formularios nosotros?"), answer: t("Yes. Start from your paper form, from a standard one or from a blank page. You don’t need to write code.", "Sí. Puedes partir de tu formulario en papel, de uno estándar o de cero. No hace falta programar.") },
      { question: t("Can it read handwriting?", "¿Lee la letra manuscrita?"), answer: t("Often, but not always. That’s why each value waits for someone to check it against the scan.", "A menudo, pero no siempre. Por eso cada valor espera a que alguien lo compare con el escaneo.") },
      { question: t("Do technicians need an app?", "¿Los técnicos necesitan una aplicación?"), answer: t("No. The forms open in the browser on the device they already carry.", "No. Los formularios se abren en el navegador del dispositivo que ya llevan.") },
    ],
  };
}
