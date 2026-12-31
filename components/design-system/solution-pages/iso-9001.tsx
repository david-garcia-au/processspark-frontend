import { CalendarCheck, FileText, SearchCheck, UsersRound } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { siteRoute } from "../architecture";
import { StoryScene } from "../story-scene";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    [t("Auditor", "Auditora"), t("Thursday, 9:40 am", "jueves, 9:40"), "document"],
    [t("Unit 0412, motor fitted by Zoe", "Unidad 0412, motor montado por Zoe"),
      [t("Trained", "Formada"), t("Level 3, on the day", "Nivel 3, ese día"), "success"],
      [t("Instructions", "Instrucciones"), t("Revision C", "Revisión C"), "success"],
      [t("Torque wrench", "Llave dinamométrica"), t("Calibrated", "Calibrada"), "success"]],
    [t("Next question", "Siguiente pregunta"), t("Maria never left her chair.", "Maria no se levantó de la silla."), "success"],
    "zoe", t("*Who fitted this motor*, and *was she trained* to do it?", "*¿Quién montó este motor?* ¿Y tenía *formación para hacerlo*?"))} />;
}

/** What an auditor asks, what the platform shows and what it leaves to the
 * customer. Keep it to what the platform does today. */
function AuditorQuestions({ lang }: VisualProps) {
  const t = translator(lang);
  const rows = [
    { ask: t("Was she trained for this job?", "¿Tenía formación para este trabajo?"),
      open: t("Her exam, the practical sign-off and the expiry date. Without the right level, the step doesn’t open.", "Su examen, la prueba práctica firmada y la fecha de caducidad. Sin el nivel necesario, el paso no se abre."),
      yours: t("Decide which skill each job needs.", "Decidir qué competencia exige cada trabajo.") },
    { ask: t("Were they working from the right revision?", "¿Trabajaban con la revisión correcta?"),
      open: t("The revision each job was built to. Once released, it can’t be edited, only replaced by a new one.", "La revisión con la que se fabricó cada trabajo. Una vez publicada no se edita: se sustituye por otra."),
      yours: t("Decide who approves a document.", "Decidir quién aprueba cada documento.") },
    { ask: t("Why do you buy from this supplier?", "¿Por qué compráis a este proveedor?"),
      open: t("The criteria they met and how past orders went. Orders only go to approved suppliers.", "Los criterios que cumplió y cómo fueron sus pedidos. Solo se puede pedir a proveedores aprobados."),
      yours: t("Set the criteria.", "Fijar los criterios.") },
    { ask: t("Is this gauge calibrated?", "¿Está calibrado este instrumento?"),
      open: t("The last calibration, its certificate number and the next due date. The workstation warns when it’s overdue.", "La última calibración, su número de certificado y la próxima fecha. El puesto avisa si está vencida."),
      yours: t("Get it calibrated.", "Llevarlo a calibrar.") },
    { ask: t("What did you do about this defect?", "¿Qué hicisteis con este defecto?"),
      open: t("The report: what was held, the cause, the action and how it was checked.", "El informe: qué se retuvo, la causa, la acción y cómo se comprobó."),
      yours: t("Find the real cause.", "Encontrar la causa de verdad.") },
    { ask: t("Who changed this record?", "¿Quién cambió este registro?"),
      open: t("The person, the time, and the value before and after.", "La persona, la hora y el valor de antes y de después."),
      yours: t("Choose how many years to keep it.", "Elegir cuántos años se conserva.") },
    { ask: t("Can I see your management review?", "¿Puedo ver la revisión por la dirección?"),
      open: t("Not here. We don’t cover internal audits, management review, or your list of risks and opportunities.", "Aquí no. No cubrimos las auditorías internas, la revisión por la dirección ni la lista de riesgos y oportunidades."),
      yours: t("Keep them where they are today.", "Mantenerlos donde están hoy."), none: true },
  ];
  const heads = [t("The auditor asks", "La auditora pregunta"), t("You open", "Tú abres"), t("Still your job", "Sigue siendo cosa tuya")];
  return (
    <Exhibit
      title={t("Seven questions. Six answers on screen.", "Siete preguntas. Seis respuestas en pantalla.")}
      description={t("The seventh stays with you, and we’d sooner say so now than in front of your auditor.", "La séptima se queda contigo, y preferimos decirlo ahora que delante de tu auditora.")}
    >
      <table className="cp-audit">
        <thead><tr>{heads.map((head) => <th scope="col" key={head}>{head}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.ask} data-none={row.none}>
              <th scope="row">{row.ask}</th>
              <td data-label={heads[1]}>{row.open}</td>
              <td data-label={heads[2]}>{row.yours}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="cp-audit-after">{t("Are you the consultant?", "¿Eres su consultor?")} <a href={siteRoute(lang, "/partners")}>{t("See how we work together", "Mira cómo trabajamos juntos")}</a></p>
    </Exhibit>
  );
}

export function iso9001(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/iso-9001",
    hero: {
      title: t("The auditor asks. You open the record.", "La auditora pregunta. Tú abres el registro."),
      description: t(
        "Software that supports ISO 9001 in small manufacturers. Training, suppliers, calibration, production and defects leave their own evidence while people work.",
        "Software para apoyar la ISO 9001 en pymes industriales. Formación, proveedores, calibración, producción y no conformidades dejan su evidencia mientras la gente trabaja."),
      visual: Hero,
    },
    exhibit: AuditorQuestions,
    demo: {
      title: t("See where the evidence comes from.", "Mira de dónde salen las evidencias."),
      description: t("Qualify a new starter, raise a defect or trace a unit back to its parts.", "Forma a alguien nuevo, registra un defecto o sigue una unidad hasta sus piezas."),
    },
    statement: {
      title: t("Nobody should spend October", "Nadie debería pasarse octubre"),
      accent: t("tidying up for November’s audit.", "ordenando papeles para la auditoría de noviembre."),
    },
    tabs: {
      title: t("Good evidence is a side effect of good work.", "La buena evidencia sale sola del trabajo bien hecho."),
      description: t("If somebody has to write it up afterwards, it’s already late.", "Si alguien tiene que escribirlo después, ya llega tarde."),
      items: [
        {
          label: t("Prevent", "Prevenir"), title: t("Stop it before it becomes a finding.", "Páralo antes de que sea un hallazgo."),
          description: t("A step can ask for a skill and a level. A purchase order can only go to an approved supplier. The problem you’d have written up never happens.", "Un paso puede exigir una competencia y un nivel. Un pedido solo puede ir a un proveedor aprobado. El problema que habrías tenido que documentar no llega a ocurrir."),
          illustration: scene(
            ["Dylan", t("at the workstation", "en el puesto"), "workflow"],
            [t("Fit motor", "Montar motor"), [t("Needs", "Requiere"), t("Level 3", "Nivel 3"), "info"], [t("Dylan has", "Dylan tiene"), t("Level 1", "Nivel 1"), "attention"], [t("The step", "El paso"), t("Stays closed", "No se abre"), "success"]],
            [t("Zoe takes this one", "Este lo hace Zoe"), t("Dylan watches and learns.", "Dylan mira y aprende."), "neutral"],
            "matt", t("*Who else* can do it *before lunch*?", "*¿Quién más* puede hacerlo *antes de comer*?")),
        },
        {
          label: t("Trace", "Trazar"), title: t("Go from the finished unit back to the delivery.", "Ve de la unidad acabada a la entrega."),
          description: t("Parts, batches, people and checks are recorded as each step is done. Follow them in either direction.", "Las piezas, los lotes, las personas y los controles se registran en cada paso. Puedes seguirlos en los dos sentidos."),
          illustration: scene(
            ["Maria", t("unit 0412", "unidad 0412"), "document"],
            [t("What went into it", "Qué lleva"), [t("Seals", "Juntas"), "B-2611", "info"], [t("Supplier", "Proveedor"), t("Approved", "Aprobado"), "success"], [t("Pressure test", "Prueba de presión"), t("Passed", "Superada"), "success"]],
            [t("Same batch in 14 units", "Mismo lote en 14 unidades"), t("She has the list.", "Tiene la lista."), "neutral"],
            "zoe", t("*Which other units* got *the same seals*?", "*¿Qué otras unidades* llevan *las mismas juntas*?")),
        },
        {
          label: t("Correct", "Corregir"), title: t("Write the cause down, not just the fix.", "Anota la causa, no solo el arreglo."),
          description: t("Each defect has one report with its cause, action, owner and date. Then somebody checks that the action worked.", "Cada defecto tiene un informe con su causa, acción, responsable y fecha. Después alguien comprueba que la acción ha funcionado."),
          illustration: scene(
            ["NCR-0587", t("scratched sealing face", "superficie arañada"), "document"],
            [t("Why it happened", "Por qué pasó"), [t("Cause", "Causa"), t("Chip in the fixture", "Viruta en el utillaje"), "info"], [t("Owner", "Responsable"), "Ben", "info"], [t("Parts checked since", "Revisadas después"), t("400, no scratches", "400, sin arañazos"), "success"]],
            [t("Closed with proof", "Cerrado con pruebas"), t("Not just closed.", "No solo cerrado."), "success"],
            "zoe", t("*Did it work*? *Show me* the last 400.", "*¿Funcionó?* *Enséñame* las últimas 400.")),
        },
      ],
    },
    start: {
      title: t("Start with the last thing the auditor wrote down.", "Empieza por lo último que anotó la auditora."),
      description: t("You already have a list of what to fix. Most companies don’t need a new quality manual. They need one record that stops going missing.", "Ya tienes una lista de lo que hay que arreglar. La mayoría de las empresas no necesita otro manual de calidad. Necesita que un registro deje de perderse."),
      image: { src: "/images/bottle-inspection.webp", alt: t("Quality inspection on a production line", "Inspección de calidad en una línea de producción") },
      items: [
        { icon: SearchCheck, title: t("Bring your last audit report", "Trae tu último informe de auditoría"), description: t("The findings tell us where to begin.", "Los hallazgos nos dicen por dónde empezar.") },
        { icon: FileText, title: t("Keep your own forms", "Conserva tus formularios"), description: t("ISO 9001 doesn’t give you a template to follow.", "La ISO 9001 no te obliga a usar una plantilla.") },
        { icon: UsersRound, title: t("Include your consultant", "Cuenta con tu consultor"), description: t("They know what your auditor looks for.", "Sabe en qué se fija tu auditor.") },
        { icon: CalendarCheck, title: t("Leave time before the audit", "Deja margen antes de la auditoría"), description: t("Records need a few months of real use.", "Los registros necesitan unos meses de uso real.") },
      ],
    },
    fit: {
      title: t("For manufacturers whose quality system lives in Word and Excel.", "Para fabricantes con el sistema de calidad en Word y Excel."),
      description: t("Useful if you’re certified and tired of the week before the audit, or if a customer has just asked you to get certified.", "Útil si ya tienes el certificado y estás cansado de la semana anterior a la auditoría, o si un cliente te acaba de pedir que te certifiques."),
      bullets: [
        t("Start with training or with defects. You don’t need the whole platform.", "Empieza por la formación o por los defectos. No necesitas toda la plataforma."),
        t("Your procedures stay yours. We set the software up around them.", "Tus procedimientos siguen siendo tuyos. Adaptamos el software a ellos."),
        t("It supports your quality system. It doesn’t certify you, and no software can.", "Apoya tu sistema de calidad. No te certifica: ningún software puede hacerlo."),
      ],
      image: { src: "/images/demo-maria.webp", alt: t("Quality technician with a tablet beside machined parts", "Técnica de calidad con una tableta junto a piezas mecanizadas") },
    },
    related: {
      title: t("Pick the record that worries you most.", "Elige el registro que más te preocupa."),
      description: t("Each of these works by itself.", "Cada uno funciona por separado."),
      items: [
        { title: t("Training and skills matrix", "Formación y competencias"), description: t("Show who was qualified, and when.", "Demuestra quién estaba formado y cuándo."), path: "/solutions/training-skills" },
        { title: t("Non-conformance reports", "No conformidades"), description: t("Follow a defect until the fix is proven.", "Sigue un defecto hasta probar la solución."), path: "/solutions/quality-management" },
        { title: t("Purchase orders and suppliers", "Compras y proveedores"), description: t("Approve suppliers and inspect what arrives.", "Aprueba proveedores e inspecciona lo que llega."), path: "/solutions/purchasing" },
      ],
    },
    faq: [
      { question: t("Will this software get us certified?", "¿Este software nos consigue el certificado?"), answer: t("No. A certification body audits your company and decides. We help you keep the evidence it asks for, and there’s less to prepare when it comes.", "No. Una entidad de certificación audita tu empresa y decide. Nosotros te ayudamos a conservar las evidencias que pide, para que tengas menos que preparar cuando venga.") },
      { question: t("Does ISO 9001 require software?", "¿La ISO 9001 obliga a usar software?"), answer: t("No. It says what you have to control and leaves the how to you. Paper can pass an audit. It just takes longer to find.", "No. Dice qué tienes que controlar y deja el cómo en tus manos. El papel puede pasar una auditoría. Solo se tarda más en encontrarlo.") },
      { question: t("What about the 2026 edition?", "¿Y la edición de 2026?"), answer: t("ISO 9001:2026 was published in September 2026 and certified companies have until 30 September 2029 to move to it. Most of the changes are about leadership, planning and awareness, so they’re work for people more than for software. Our guide explains them one by one.", "La ISO 9001:2026 se publicó en septiembre de 2026 y las empresas certificadas tienen hasta el 30 de septiembre de 2029 para adaptarse. Casi todos los cambios tratan de liderazgo, planificación y toma de conciencia, así que dan más trabajo a las personas que al software. Nuestra guía los explica uno a uno.") },
      { question: t("How long are the records kept?", "¿Cuánto tiempo se guardan los registros?"), answer: t("You choose how long to keep the history of changes, from one to five years. Set it to match your own procedure before you start.", "Tú eliges cuánto se conserva el historial de cambios, de uno a cinco años. Ajústalo a tu procedimiento antes de empezar.") },
      { question: t("Can it replace the quality software we have?", "¿Puede sustituir a nuestro software de calidad?"), answer: t("Perhaps not all of it. We don’t cover internal audits or management review. If your current system does those well, keep it and use ours for the work on the shop floor.", "Quizá no todo. No cubrimos las auditorías internas ni la revisión por la dirección. Si tu sistema actual lo hace bien, consérvalo y usa el nuestro para el trabajo de planta.") },
    ],
  };
}
