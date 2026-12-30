import { ClipboardPen, MapPin, Mic, Signature } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";

/** The handrail notice comes from the hazard-reporting demo. */
function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  const moments: { time: string; title: string; text: string; who: "matt" | "john"; state: string }[] = [
    { time: "10:42", who: "matt", state: "open", title: t("Loose handrail, level 2", "Barandilla suelta, planta 2"), text: t("Liam tapes off the area and reports it.", "Liam acordona la zona y da el aviso.") },
    { time: "11:20", who: "john", state: "fix", title: t("Refixed and load tested", "Fijada y probada con carga"), text: t("Ben records the repair and closes the notice.", "Ben anota el arreglo y cierra el aviso.") },
  ];
  return (
    <ol className="sv-notice">
      {moments.map((m) => (
        <li key={m.time} data-state={m.state}>
          <time>{m.time}</time>
          <div><Portrait name={m.who} /><p><strong>{m.title}</strong>{m.text}</p></div>
        </li>
      ))}
      <li className="sv-notice-end"><strong>{t("Closed in 38 minutes.", "Cerrado en 38 minutos.")}</strong>{t("Nobody was hurt.", "Nadie resultó herido.")}</li>
    </ol>
  );
}

function WorkMethod({ lang }: VisualProps) {
  const t = translator(lang);
  const high = t("High", "Alto"), low = t("Low", "Bajo"), medium = t("Medium", "Medio");
  const steps = [
    [t("Isolate the conveyor", "Aislar la cinta"), t("It starts while someone is working on it", "Arranca con alguien trabajando"), high, t("Lock out the drive and test for power", "Bloquear el accionamiento y comprobar que no hay tensión"), low],
    [t("Lift out the old drive", "Retirar el accionamiento"), t("The load drops or swings", "La carga cae o se balancea"), high, t("Rated chain hoist, area kept clear", "Polipasto certificado y zona despejada"), low],
    [t("Refit the guards", "Volver a montar las protecciones"), t("Hands caught in moving parts", "Atrapamiento de manos"), medium, t("Guards on before power returns", "Protecciones puestas antes de dar tensión"), low],
  ];
  const heads = [t("Step", "Paso"), t("What could go wrong", "Qué puede salir mal"), t("Risk before", "Riesgo antes"), t("What we do about it", "Qué hacemos"), t("Risk after", "Riesgo después")];
  return (
    <Exhibit
      title={t("The steps, the hazards and the names. On one page.", "Los pasos, los riesgos y los nombres. En una página.")}
      description={t("Prepare a safe work method statement for the job, then have each person sign that they have read and understood it. No clipboard to find later.", "Prepara el procedimiento de trabajo seguro y pide a cada persona que firme que lo ha leído y entendido. Sin carpetas que buscar después.")}
    >
      <div className="sv-sheet">
        <p className="sv-sheet-title"><strong>{t("SWMS-014, Westline conveyor upgrade", "Procedimiento 014, mejora de la cinta de Westline")}</strong><span>{t("Active", "Activo")}</span></p>
        <div className="sv-scroll" tabIndex={0} role="region" aria-label={t("Safe work method statement", "Procedimiento de trabajo seguro")}>
          <table className="sv-swms">
            <thead><tr>{heads.map((head) => <th scope="col" key={head}>{head}</th>)}</tr></thead>
            <tbody>
              {steps.map(([step, hazard, before, control, after]) => (
                <tr key={step}>
                  <th scope="row">{step}</th><td>{hazard}</td><td><span className="sv-risk" data-level={before === high ? "high" : "medium"}>{before}</span></td><td>{control}</td><td><span className="sv-risk" data-level="low">{after}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="sv-signatures" aria-label={t("Signed by", "Firmado por")}>
          {["Liam O’Brien", "Marcus Reid", "Noah Patel"].map((name) => <li key={name}><span>{name}</span>{t("Signed 6 April, 7:05 am", "Firmado el 6 de abril, 7:05")}</li>)}
        </ul>
      </div>
    </Exhibit>
  );
}

export function healthSafety(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/health-safety",
    seo: {
      title: t("Safety Management Software and SWMS", "Software PRL para pymes"),
      description: t(
        "Safety management software for site and factory teams. Report hazards, prepare SWMS, run toolbox talks and keep every signature, in one place and on any device.",
        "Software PRL para pymes. Avisa de riesgos, prepara procedimientos de trabajo, registra charlas de seguridad y guarda cada firma desde cualquier dispositivo."),
    },
    hero: {
      title: t("Spot it. Report\u00a0it. Fix it before anyone gets hurt.", "Lo ves. Avisas. Se arregla antes de que alguien se haga daño."),
      description: t(
        "Safety management software that anyone on site can use. Hazard reports, SWMS and toolbox talks stay with the job, and you can see what is still open.",
        "Un software de prevención que cualquiera puede usar en obra o en planta. Los avisos, los procedimientos y las charlas se guardan con el trabajo, y ves qué sigue abierto."),
      visual: Hero,
    },
    exhibit: WorkMethod,
    demo: {
      title: t("Report the loose handrail.", "Avisa de la barandilla suelta."),
      description: t("See what Liam enters on site and what Ben does with it.", "Mira qué anota Liam en obra y qué hace Ben con el aviso."),
    },
    statement: {
      title: t("Your team sees the hazards first.", "Tu equipo ve los riesgos antes que nadie."),
      accent: t("Make it easy to speak up.", "Pónselo fácil para avisar."),
    },
    tabs: {
      title: t("Safety records people will finish.", "Registros de seguridad que se completan."),
      description: t("Short forms, filled in where the work happens, by the person who was there.", "Formularios cortos, completados donde ocurre el trabajo y por quien estaba allí."),
      items: [
        {
          label: t("Report a hazard", "Avisar de un riesgo"), title: t("Make reporting easier than walking past.", "Que avisar sea más fácil que pasar de largo."),
          description: t("Say where it is, how serious it looks and what you did straight away. Add a photo. The history shows each change until it is closed.", "Indica dónde está, qué gravedad tiene y qué hiciste al momento. Añade una foto. El historial muestra cada cambio hasta que se cierra."),
          illustration: scene(
            ["Liam", t("risk notice RN-005", "aviso RN-005"), "document"],
            [t("Loose handrail", "Barandilla suelta"), [t("Where", "Dónde"), t("Level 2", "Planta 2"), "info"], [t("How serious", "Gravedad"), t("Medium", "Media"), "attention"], [t("Done so far", "Hecho ya"), t("Taped off", "Acordonada"), "success"]],
            [t("Waiting for Ben", "Pendiente de Ben"), t("Open since 10:42.", "Abierto desde las 10:42."), "attention"],
            "john", t("The *handrail is loose* at the top of the stairs. *I’ve taped it off*.", "La *barandilla está suelta* al final de la escalera. *He acordonado la zona*.")),
        },
        {
          label: t("Toolbox talks", "Charlas de seguridad"), title: t("Run the talk. Skip the writing up.", "Da la charla. Olvídate de redactar el acta."),
          description: t("Record the meeting once everyone taking part has agreed. The transcript is added to the record, next to the topics, the actions and the names.", "Graba la reunión cuando todos los participantes hayan dado su consentimiento. La transcripción se añade al registro, con los temas, las acciones y los nombres."),
          illustration: scene(
            ["Ben", t("toolbox talk", "charla de seguridad"), "document"],
            [t("This morning", "Esta mañana"), [t("Length", "Duración"), "11 min", "info"], [t("Attended", "Asistentes"), t("5 signed", "5 firmas"), "success"], [t("Actions", "Acciones"), "2", "attention"]],
            [t("Transcript ready", "Transcripción lista"), t("Saved with the project.", "Guardada con el proyecto."), "success"],
            "john", t("Nobody goes under the drive while it’s *on the hoist*. *Liam*, you’re watching the area.", "Nadie pasa por debajo mientras el motor esté *en el polipasto*. *Liam*, tú vigilas la zona.")),
        },
        {
          label: t("Use your own forms", "Usar tus formularios"), title: t("Keep the form your client already accepts.", "Mantén el formulario que tu cliente ya acepta."),
          description: t("Upload your blank paper form and turn it into a web form. Give a project its own version when the principal contractor asks for one.", "Sube tu formulario en papel y conviértelo en un formulario web. Dale a un proyecto su propia versión cuando el contratista principal la pida."),
          illustration: scene(
            ["Sarah", t("operations manager", "directora de operaciones"), "document"],
            [t("Fields found", "Campos encontrados"), [t("Job steps", "Pasos del trabajo"), t("Table", "Tabla"), "info"], [t("Equipment", "Equipos de protección"), t("Tick boxes", "Casillas"), "info"], [t("Signatures", "Firmas"), t("Sign-off", "Firma"), "info"]],
            [t("Check it, then use it", "Revísalo y úsalo"), t("Old records keep their old form.", "Los registros antiguos conservan el suyo."), "neutral"],
            "sarah", t("Our client only accepts *this form*. We’ve used it *for years*.", "Nuestro cliente solo acepta *este formulario*. Lo usamos *desde hace años*.")),
        },
      ],
    },
    start: {
      title: t("Start with hazard reports.", "Empieza por los avisos de riesgo."),
      description: t("They take the least training and show you the most in the first month.", "Son lo más fácil de aprender y lo que más te enseña durante el primer mes."),
      image: { src: "/images/demo-john.webp", alt: t("Site supervisor in high-visibility clothing holding a tablet", "Responsable con ropa de alta visibilidad y una tableta") },
      items: [
        { icon: MapPin, title: t("Choose one site", "Elige un centro"), description: t("And the people who work there.", "Y las personas que trabajan allí.") },
        { icon: ClipboardPen, title: t("Bring your forms", "Trae tus formularios"), description: t("Or start with the standard ones.", "O empieza con los estándar.") },
        { icon: Mic, title: t("Hold one talk", "Da una charla"), description: t("Record it and check the transcript.", "Grábala y revisa la transcripción.") },
        { icon: Signature, title: t("Collect signatures", "Recoge las firmas"), description: t("With the name and the date.", "Con el nombre y la fecha.") },
      ],
    },
    fit: {
      title: t("For crews that move between sites.", "Para equipos que cambian de lugar de trabajo."),
      description: t("Useful for installers, maintenance teams and factories that need their safety paperwork to follow the job.", "Útil para instaladores, equipos de mantenimiento y fábricas que necesitan que la documentación acompañe al trabajo."),
      bullets: [
        t("Works in the browser on a phone, tablet or computer.", "Funciona en el navegador del móvil, la tableta o el ordenador."),
        t("Each project keeps its own notices, statements and talks.", "Cada proyecto guarda sus avisos, procedimientos y charlas."),
        t("It keeps the records. Your safety adviser still decides what the law requires.", "Guarda los registros. Tu servicio de prevención sigue decidiendo qué exige la ley."),
      ],
      scene: scene(
        [t("Client", "Cliente"), t("before work starts", "antes de empezar"), "mail"],
        ["Eastern Creek DC", [t("Method statement", "Procedimiento"), t("3 signed", "3 firmas"), "success"], [t("Toolbox talk", "Charla"), t("5 signed", "5 firmas"), "success"], [t("Open risk notices", "Avisos abiertos"), t("None", "Ninguno"), "success"]],
        [t("It’s all with the job", "Todo está con el trabajo"), t("Sarah doesn’t have to go looking.", "Sarah no tiene que buscarlo."), "success"],
        "sarah", t("Can you send me the *signed method statement* and *this week’s talk*?", "¿Me envías el *procedimiento firmado* y la *charla de esta semana*?")),
    },
    related: {
      title: t("Safety touches every job.", "La seguridad está en cada trabajo."),
      description: t("These records sit beside the work they protect.", "Estos registros acompañan al trabajo que protegen."),
      items: [
        { title: t("Training and skills", "Formación y competencias"), description: t("See whose induction or licence is about to run out.", "Mira a quién le va a caducar la acogida o el carné."), path: "/solutions/training-skills" },
        { title: t("Contractor management", "CAE y contratistas"), description: t("Check insurance and licences before contractors arrive.", "Comprueba seguros y permisos antes de que lleguen los contratistas."), path: "/solutions/contractor-portal" },
        { title: t("Digital forms", "Formularios digitales"), description: t("Turn other paper checklists into forms.", "Convierte otras listas en papel en formularios."), path: "/solutions/digitise-paperwork" },
      ],
    },
    faq: [
      { question: t("What is a SWMS?", "¿Qué es un software PRL?"), answer: t("A safe work method statement sets out the steps of a high-risk job, the hazards in each step and how they are controlled. It is required for high-risk construction work in Australia. In the US, a job hazard analysis does a similar job.", "Es una herramienta para gestionar la prevención de riesgos laborales: avisos, procedimientos, formación y firmas. ProcessSpark reúne esos registros y los vincula a cada trabajo.") },
      { question: t("Do workers need their own login?", "¿Cada trabajador necesita un usuario?"), answer: t("People who report hazards or sign do so under their own name, so they need a login. We help you set up the roles so they only see what they need.", "Quien avisa de un riesgo o firma lo hace con su nombre, así que necesita un usuario. Te ayudamos a configurar los permisos para que solo vea lo necesario.") },
      { question: t("Can we record a toolbox talk without telling people?", "¿Se puede grabar una charla sin avisar?"), answer: t("No. Everyone taking part has to accept the recording consent first, and they can withdraw it.", "No. Todos los participantes deben aceptar antes el consentimiento de grabación, y pueden retirarlo.") },
      { question: t("Does this make us compliant?", "¿Con esto cumplimos la normativa?"), answer: t("Software can’t do that on its own. It helps you keep complete, dated records. What you must record depends on your work and where you do it.", "Un programa no puede garantizarlo por sí solo. Te ayuda a guardar registros completos y con fecha. Lo que debes registrar depende de tu actividad y del lugar.") },
    ],
  };
}
