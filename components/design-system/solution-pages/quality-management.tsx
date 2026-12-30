import { Camera, ClipboardCheck, SearchCheck, ShieldAlert } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

/** The scratches and their causes come from lib/ncr-demo.ts. */
function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Maria", t("CNC-07, line 3", "CNC-07, línea 3"), "document"],
    ["NCR-0587",
      [t("Part", "Pieza"), t("VB-50 valve body", "Cuerpo de válvula VB-50"), "info"],
      [t("Affected", "Afectadas"), t("2 in a row", "2 seguidas"), "attention"],
      [t("Held for testing", "Retenidas para prueba"), t("Last 40 bodies", "Últimos 40 cuerpos"), "attention"]],
    [t("None of them left the plant", "Ninguna salió de la planta"), t("Maria stopped the line at 10:14.", "Maria paró la línea a las 10:14."), "success"],
    "zoe", t("There’s *a scratch* on the sealing face. *Same as the one before*.", "Hay *un arañazo* en la superficie de cierre. *Igual que en la anterior*."))} />;
}

function SameScratch({ lang }: VisualProps) {
  const t = translator(lang);
  const events = [
    { when: t("Aug 2025", "Ago 2025"), id: "NCR-0233", cause: t("Worn clamp jaw", "Mordaza desgastada") },
    { when: t("Jan 2026", "Ene 2026"), id: "NCR-0371", cause: t("Stacked without caps", "Apilados sin tapones") },
    { when: t("Mar 2026", "Mar 2026"), id: "NCR-0412", cause: t("Chip trapped in the fixture", "Viruta en el utillaje") },
    { when: t("Today", "Hoy"), id: "NCR-0587", cause: t("Look at the fixture first", "Mira primero el utillaje"), now: true },
  ];
  return (
    <Exhibit
      title={t("This scratch has happened before. The record remembers.", "Este arañazo ya ha pasado antes. El registro se acuerda.")}
      description={t("Similar reports appear while you write the new one. You start with what caused it last time instead of starting again.", "Los informes parecidos aparecen mientras escribes el nuevo. Empiezas por lo que lo causó la última vez, en lugar de empezar de cero.")}
    >
      <ol className="cp-repeat">
        {events.map((e) => <li key={e.id} data-now={e.now}><span>{e.when}</span><strong>{e.cause}</strong><small>{e.id}</small></li>)}
      </ol>
      <p className="sv-owner sv-after"><Portrait name="matt" />{t("Matt checks the fixture. There’s a chip in it.", "Matt revisa el utillaje. Hay una viruta.")}</p>
    </Exhibit>
  );
}

export function qualityManagement(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/quality-management",
    hero: {
      title: t("Fix the defect. Then make sure it stays fixed.", "Corrige el defecto. Y asegúrate de que no vuelva."),
      description: t(
        "Non-conformance report software for manufacturers. Record what’s wrong, hold the affected parts, find the cause and check that the fix worked.",
        "Software de no conformidades para fabricantes. Registra lo que falla, retén las piezas afectadas, busca la causa y comprueba que la solución funciona."),
      visual: Hero,
    },
    exhibit: SameScratch,
    demo: {
      title: t("Raise the report with Maria.", "Abre el informe con Maria."),
      description: t("Scan the batch, choose the defect and see what has happened before.", "Escanea el lote, elige el defecto y mira qué ha pasado antes."),
    },
    statement: {
      title: t("Your people spot the problem.", "Tu equipo detecta el problema."),
      accent: t("Don’t let it get lost in an email.", "Que no se pierda en un correo."),
    },
    tabs: {
      title: t("From “something’s wrong” to “we checked”.", "De «algo falla» a «lo hemos comprobado»."),
      description: t("Four stages, one owner at a time, and a history nobody has to reconstruct.", "Cuatro etapas, un responsable en cada una y un historial que nadie tiene que reconstruir."),
      items: [
        {
          label: t("Report", "Registrar"), title: t("Report it while you’re looking at it.", "Regístralo mientras lo tienes delante."),
          description: t("Describe the defect, add a photo and link it to the job or the supplier. It takes less time than finding the form.", "Describe el defecto, añade una foto y vincúlalo al trabajo o al proveedor. Se tarda menos que en buscar el formulario."),
          illustration: scene(
            ["Maria", t("quality", "calidad"), "document"],
            [t("New report", "Nuevo informe"), [t("Batch", "Lote"), "B-2611-03", "success"], [t("Photo", "Foto"), t("Attached", "Adjunta"), "success"], [t("Severity", "Gravedad"), t("Major", "Mayor"), "attention"]],
            [t("Production has it", "Producción ya lo tiene"), t("Two minutes after she saw it.", "Dos minutos después de verlo."), "success"],
            "zoe", t("*Two in a row*. I’m *stopping the line*.", "*Dos seguidas*. *Paro la línea*.")),
        },
        {
          label: t("Contain", "Contener"), title: t("Stop it travelling any further.", "Que no llegue más lejos."),
          description: t("Record what is on hold and where it is. Everyone can see which parts must not be used.", "Anota qué está retenido y dónde. Todos ven qué piezas no se pueden usar."),
          illustration: scene(
            ["Ben", t("production", "producción"), "workflow"],
            [t("Affected parts", "Piezas afectadas"), [t("On the line", "En la línea"), t("2, set aside", "2, apartadas"), "attention"], [t("Last 40 bodies", "Últimos 40 cuerpos"), t("On hold", "Retenidos"), "attention"], [t("Shipped", "Enviadas"), "0", "success"]],
            [t("Nothing to recall", "Nada que retirar"), t("It was caught in time.", "Se detectó a tiempo."), "success"],
            "matt", t("*Have any gone out?* That’s all I need *to know first*.", "*¿Ha salido alguna?* Es lo primero que *necesito saber*.")),
        },
        {
          label: t("Find the cause", "Buscar la causa"), title: t("Ask why before you order the fix.", "Pregunta por qué antes de encargar la solución."),
          description: t("Write down the cause and the action, with an owner and a date. Open reports stay visible until someone closes them.", "Anota la causa y la acción, con responsable y fecha. Los informes abiertos siguen a la vista hasta que alguien los cierra."),
          illustration: scene(
            ["Matt", t("weekly review", "revisión semanal"), "document"],
            [t("Why it happened", "Por qué pasó"), [t("Cause", "Causa"), t("Chip in the fixture", "Viruta en el utillaje"), "info"], [t("Action", "Acción"), t("Air blast before clamping", "Soplar antes de amarrar"), "info"], [t("Due", "Fecha"), t("28 November", "28 de noviembre"), "attention"]],
            [t("Ben owns this one", "Se encarga Ben"), t("His name is on it.", "Lleva su nombre."), "neutral"],
            "matt", t("“*Operator error*” isn’t a cause. *What let it happen?*", "«*Error del operario*» no es una causa. *¿Qué lo permitió?*")),
        },
        {
          label: t("Check it worked", "Comprobar"), title: t("Close it when it’s proven, not when it’s done.", "Ciérralo cuando esté demostrado, no cuando esté hecho."),
          description: t("Someone checks the result before the report is closed. The evidence stays with it for the next audit.", "Alguien comprueba el resultado antes de cerrar. Las evidencias quedan ahí para la próxima auditoría."),
          illustration: scene(
            [t("Auditor", "Auditora"), t("six months later", "seis meses después"), "mail"],
            ["NCR-0587", [t("Action done", "Acción hecha"), t("27 November", "27 de noviembre"), "success"], [t("Parts checked since", "Piezas revisadas después"), "400", "info"], [t("Scratches", "Arañazos"), "0", "success"]],
            [t("Maria opens one record", "Maria abre un registro"), t("The question takes a minute.", "La pregunta se resuelve en un minuto."), "success"],
            "zoe", t("*How do you know* the action was *effective*?", "*¿Cómo sabéis* que la acción fue *eficaz*?")),
        },
      ],
    },
    start: {
      title: t("Start with the defect that keeps coming back.", "Empieza por el defecto que siempre vuelve."),
      description: t("You’ll learn more from one stubborn problem than from a hundred closed forms.", "Aprenderás más de un problema testarudo que de cien formularios cerrados."),
      image: { src: "/images/bottle-inspection.webp", alt: t("Quality inspection on a production line", "Inspección de calidad en una línea de producción") },
      items: [
        { icon: Camera, title: t("Use your own form", "Usa tu formulario"), description: t("Or start with the standard one.", "O empieza con el estándar.") },
        { icon: ShieldAlert, title: t("Agree what “hold” means", "Acuerda qué es «retener»"), description: t("Who can release parts, and how.", "Quién libera las piezas y cómo.") },
        { icon: SearchCheck, title: t("Load past reports", "Carga informes antiguos"), description: t("They’re where the patterns are.", "Ahí están los patrones.") },
        { icon: ClipboardCheck, title: t("Name who closes it", "Elige quién cierra"), description: t("Not the person who fixed it.", "Que no sea quien lo arregló.") },
      ],
    },
    fit: {
      title: t("For manufacturers whose quality lives in a spreadsheet.", "Para fabricantes con la calidad en una hoja de cálculo."),
      description: t("Useful if customers ask for evidence, or if the same faults keep returning and nobody can say why.", "Útil si tus clientes piden evidencias o si los mismos fallos vuelven y nadie sabe por qué."),
      bullets: [
        t("Raise a report from a failed delivery inspection, against the supplier.", "Abre un informe al proveedor desde una inspección de entrada fallida."),
        t("A failed check at the workstation holds the unit until someone decides.", "Un control fallido en el puesto retiene la unidad hasta que alguien decide."),
        t("It supports your quality system. It doesn’t certify you to any standard.", "Apoya tu sistema de calidad. No te certifica en ninguna norma."),
      ],
      image: { src: "/images/demo-maria.webp", alt: t("Quality technician with a tablet beside machined parts", "Técnica de calidad con una tableta junto a piezas mecanizadas") },
    },
    related: {
      title: t("Where defects are found.", "Donde se encuentran los defectos."),
      description: t("Quality starts before the report.", "La calidad empieza antes del informe."),
      items: [
        { title: t("Production tracking", "Sistema MES y trazabilidad"), description: t("Find every unit from the same batch.", "Encuentra todas las unidades del mismo lote."), path: "/solutions/production-tracking" },
        { title: t("Purchase orders and suppliers", "Compras y proveedores"), description: t("Inspect parts before they reach the line.", "Inspecciona las piezas antes de usarlas."), path: "/solutions/purchasing" },
        { title: t("Digital forms", "Formularios digitales"), description: t("Build the inspections that find them.", "Crea las inspecciones que los detectan."), path: "/solutions/digitise-paperwork" },
      ],
    },
    faq: [
      { question: t("What is a non-conformance report?", "¿Qué es una no conformidad?"), answer: t("An NCR records something that doesn’t meet a requirement: a part, a delivery or a process. It says what was found, what was done with it, why it happened and how you stopped it happening again.", "Es algo que no cumple un requisito: una pieza, una entrega o un proceso. El informe recoge qué se encontró, qué se hizo, por qué ocurrió y cómo se evitó que se repitiera.") },
      { question: t("What should an NCR include?", "¿Qué debe incluir el informe?"), answer: t("The item and batch, what’s wrong, evidence such as a photo, what is on hold, the cause, the corrective action, who owns it and proof that it worked.", "El artículo y el lote, qué falla, evidencias como una foto, qué está retenido, la causa, la acción correctiva, su responsable y la prueba de que funcionó.") },
      { question: t("Is this a full quality management system?", "¿Es un sistema de gestión de calidad completo?"), answer: t("No. It covers non-conformances and corrective actions, and works beside your training, purchasing and production records. It can sit next to the quality system you already have.", "No. Cubre las no conformidades y las acciones correctivas, y se conecta con formación, compras y producción. Puede convivir con el sistema que ya tienes.") },
      { question: t("Does AI decide whether a part is acceptable?", "¿Decide la IA si una pieza es válida?"), answer: t("No. A person decides whether to rework, scrap or accept it. The record shows who and why.", "No. Una persona decide si se repasa, se desecha o se acepta. El registro muestra quién y por qué.") },
    ],
  };
}
