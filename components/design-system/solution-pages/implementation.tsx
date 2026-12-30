import { CalendarCheck, Database, Ruler, UsersRound } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./service-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Sarah", t("operations manager", "directora de operaciones"), "mail"],
    [t("Before the next team joins", "Antes de sumar otro equipo"),
      [t("Your real data", "Tus datos reales"), t("Loaded", "Cargados"), "success"],
      [t("Used every day", "Uso diario"), t("3 weeks so far", "3 semanas"), "success"],
      [t("The old spreadsheet", "La hoja de cálculo"), t("Still open", "Sigue abierta"), "attention"]],
    [t("Not yet. One more week.", "Todavía no. Una semana más."), t("Sarah decides when the next team starts.", "Sarah decide cuándo empieza el siguiente equipo."), "attention"],
    "sarah", t("Last time, everyone was *back on the spreadsheet* within *a month*.", "La última vez, todos *volvieron a la hoja de cálculo* en *un mes*."))} />;
}

function PilotPlan({ lang }: VisualProps) {
  const t = translator(lang);
  const choices = [
    [t("Carry on", "Seguir"), t("Bring in the next team.", "Suma al siguiente equipo.")],
    [t("Change it", "Cambiarlo"), t("Fix what got in the way.", "Corrige lo que estorbaba.")],
    [t("Stop", "Parar"), t("And keep what you learned.", "Y quédate con lo aprendido.")],
  ];
  return (
    <Exhibit
      title={t("One team. One quarter. Then you decide.", "Un equipo. Un trimestre. Después decides tú.")}
      description={t("A pilot is long enough to become a habit and small enough to stop. We agree what success looks like before it starts.", "Un piloto dura lo suficiente para crear un hábito y es lo bastante pequeño para poder parar. Antes de empezar acordamos qué es un buen resultado.")}
    >
      <div className="sp-pilot">
        <div><h3>{t("Call", "Llamada")}</h3><p>{t("15 minutes. You tell us where it hurts.", "15 minutos. Nos cuentas dónde duele.")}</p></div>
        <div><h3>{t("Agree", "Acuerdo")}</h3><p>{t("One process, one measure and who approves what.", "Un proceso, una medida y quién aprueba qué.")}</p></div>
        <div className="sp-pilot-main">
          <div><h3>{t("The pilot", "El piloto")}</h3><p>{t("Your team does real work with real data. The old way stays available until they stop needing it.", "Tu equipo trabaja con datos reales. El método anterior sigue disponible hasta que deje de hacer falta.")}</p></div>
          <span className="sp-weeks" role="img" aria-label={t("Thirteen weeks", "Trece semanas")}>{Array.from({ length: 13 }, (_, i) => <i key={i} data-done={i < 3} />)}</span>
        </div>
        <div className="sp-choice">{choices.map(([title, text]) => <p key={title}><strong>{title}</strong>{text}</p>)}</div>
      </div>
    </Exhibit>
  );
}

export function implementation(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/services/implementation",
    seo: {
      title: t("Software Implementation Services", "Implantación de software para pymes"),
      description: t(
        "Software implementation for small businesses. Start with one team, bring your data across, train people on real work and measure the result before you expand.",
        "Implantación de software para pymes. Empieza con un equipo, trae tus datos, forma a las personas con trabajo real y mide el resultado antes de ampliar."),
    },
    hero: {
      title: t("Software your team still uses three months later.", "Un software que tu equipo sigue usando tres meses después."),
      description: t(
        "Implementation that starts with one team and their real work. You can lead it, share it with us or hand it over.",
        "Una implantación que empieza con un equipo y su trabajo real. Puedes dirigirla tú, compartirla con nosotros o dejarla en nuestras manos."),
      visual: Hero,
    },
    exhibit: PilotPlan,
    statement: {
      title: t("Your people have a business to run.", "Tu equipo tiene una empresa que sacar adelante."),
      accent: t("The new system has to fit around it.", "El nuevo sistema tiene que adaptarse."),
    },
    tabs: {
      title: t("Choose how much you want to do.", "Elige cuánto quieres hacer tú."),
      description: t("Same platform, three ways to get it running.", "La misma plataforma, tres formas de ponerla en marcha."),
      items: [
        {
          label: t("You lead", "La diriges tú"), title: t("Set it up yourself.", "Configúrala tú."),
          description: t("Create your own forms, workflows and rules. A good choice if someone on your team enjoys this kind of work and has time for it.", "Crea tus formularios, flujos y reglas. Buena opción si alguien de tu equipo disfruta con esto y tiene tiempo."),
          illustration: scene(
            ["Priya", t("HR and training", "RR. HH. y formación"), "workflow"],
            [t("Who does what", "Quién hace qué"), [t("Set-up", "Configuración"), t("Your team", "Tu equipo"), "info"], [t("Moving the data", "Traer los datos"), t("Your team", "Tu equipo"), "info"], [t("Training people", "Formar al equipo"), t("Your team", "Tu equipo"), "info"]],
            [t("Priya’s first form is live", "El primer formulario ya funciona"), t("Built from the paper one.", "Creado a partir del de papel."), "success"],
            "marta", t("I know *our forms* better than anyone. *Let me try*.", "Conozco *nuestros formularios* mejor que nadie. *Déjame probar*.")),
        },
        {
          label: t("We share it", "La compartimos"), title: t("Build it with us.", "Constrúyela con nosotros."),
          description: t("You know the work and we know the platform. We divide the set-up, move the data together and leave your team able to change things later.", "Tú conoces el trabajo y nosotros la plataforma. Repartimos la configuración, traemos los datos juntos y tu equipo aprende a cambiar cosas después."),
          illustration: scene(
            ["Ben", t("production supervisor", "jefe de producción"), "document"],
            [t("Who does what", "Quién hace qué"), [t("Steps and checks", "Pasos y controles"), "Ben", "info"], [t("Moving the data", "Traer los datos"), t("Together", "Juntos"), "success"], [t("Workflows", "Flujos de trabajo"), "ProcessSpark", "info"]],
            [t("First job on the bench", "Primera orden en el puesto"), t("Ben can change the next one himself.", "Ben ya puede cambiar la siguiente."), "success"],
            "matt", t("I’ll explain *how we build it*. You show me *where it goes*.", "Yo explico *cómo lo montamos*. Tú me enseñas *dónde va*.")),
        },
        {
          label: t("We lead", "La dirigimos"), title: t("Hand it over to us.", "Déjala en nuestras manos."),
          description: t("We study your process, design the set-up and bring your data across. Your team tests it and says what needs to change.", "Estudiamos tu proceso, diseñamos la configuración y traemos tus datos. Tu equipo la prueba y dice qué hay que cambiar."),
          illustration: scene(
            ["Sarah", t("busy season", "temporada alta"), "mail"],
            [t("Who does what", "Quién hace qué"), [t("Set-up", "Configuración"), "ProcessSpark", "success"], [t("Moving the data", "Traer los datos"), "ProcessSpark", "success"], [t("Testing it", "Probarla"), t("Your team", "Tu equipo"), "attention"]],
            [t("Two hours to test it", "Dos horas para probarla"), t("Sarah lists what needs changing.", "Sarah apunta lo que hay que cambiar."), "neutral"],
            "sarah", t("We *don’t have time* to set this up. Just *don’t surprise us*.", "*No tenemos tiempo* para configurarlo. Pero *sin sorpresas*.")),
        },
      ],
    },
    start: {
      title: t("What makes a pilot work.", "Qué hace que un piloto funcione."),
      description: t("Four things to settle before anyone gets a login.", "Cuatro cosas que acordar antes de crear el primer usuario."),
      image: { src: "/images/demo-anna.webp", alt: t("Operations manager at her desk beside the factory floor", "Directora de operaciones en su mesa junto a la planta") },
      items: [
        { icon: UsersRound, title: t("A team that wants it", "Un equipo con ganas"), description: t("Start where the problem hurts most.", "Empieza donde más duele el problema.") },
        { icon: Database, title: t("Their real data", "Sus datos reales"), description: t("Nobody learns from sample customers.", "Nadie aprende con clientes de ejemplo.") },
        { icon: Ruler, title: t("One measure", "Una medida"), description: t("Taken before you start.", "Tomada antes de empezar.") },
        { icon: CalendarCheck, title: t("A date to decide", "Una fecha para decidir"), description: t("So it doesn’t drift.", "Para que no se alargue.") },
      ],
    },
    fit: {
      title: t("For teams that have been through this before.", "Para equipos que ya han pasado por esto."),
      description: t("If your last system was bought for everyone and used by no one, start smaller this time.", "Si vuestro último sistema se compró para todos y no lo usó nadie, esta vez empezad por algo más pequeño."),
      bullets: [
        t("You don’t have to use every module.", "No tienes que usar todos los módulos."),
        t("Data handling and approvals are agreed at the start.", "El tratamiento de los datos y las aprobaciones se acuerdan al principio."),
        t("After the pilot we can train more people and keep it running.", "Después del piloto podemos formar a más personas y mantenerlo en marcha."),
      ],
      scene: scene(
        ["Liam", t("warehouse coordinator", "coordinador de almacén"), "workflow"],
        [t("What we changed", "Lo que cambiamos"), [t("Fields on the form", "Campos del formulario"), t("14, now 6", "14, ahora 6"), "success"], [t("Screen", "Pantalla"), t("Tablet by the dock", "Tableta en el muelle"), "success"], [t("Paper copy", "Copia en papel"), t("Gone", "Eliminada"), "success"]],
        [t("Liam uses it every day", "Liam lo usa cada día"), t("Because it’s quicker than paper.", "Porque es más rápido que el papel."), "success"],
        "matt", t("It asks me *fourteen questions*. I’ve got a *truck waiting*.", "Me hace *catorce preguntas*. Tengo *un camión esperando*.")),
    },
    related: {
      title: t("Around the implementation.", "Alrededor de la implantación."),
      description: t("Other help you may need to get started.", "Otra ayuda que puedes necesitar para empezar."),
      items: [
        { title: t("AI consulting and automation", "Consultoría de IA y automatización"), description: t("Not sure which process to choose? Start here.", "¿No sabes qué proceso elegir? Empieza aquí."), path: "/services/ai-consulting" },
        { title: t("Systems integration", "Integración de sistemas"), description: t("Connect the pilot to the software you’re keeping.", "Conecta el piloto con los programas que mantienes."), path: "/services/integration" },
        { title: t("Training and skills", "Formación y competencias"), description: t("Teach the new process and record who has learned it.", "Enseña el nuevo proceso y registra quién lo ha aprendido."), path: "/solutions/training-skills" },
      ],
    },
    faq: [
      { question: t("How long does it take?", "¿Cuánto tarda?"), answer: t("We plan the pilot as one team for one quarter. Set-up time depends on your data and how many steps the process has, so we agree the dates with you first.", "Planificamos el piloto con un equipo durante un trimestre. La configuración depende de tus datos y de los pasos del proceso, así que acordamos las fechas contigo.") },
      { question: t("Can you move our existing data?", "¿Podéis traer nuestros datos?"), answer: t("Usually, yes. We look at your spreadsheets or current system and agree what is worth bringing. Old records nobody opens can often stay where they are.", "Normalmente sí. Revisamos tus hojas de cálculo o tu sistema actual y acordamos qué merece la pena traer. Los registros que nadie abre suelen poder quedarse donde están.") },
      { question: t("Do we have to stop using our current system?", "¿Tenemos que dejar el sistema actual?"), answer: t("Not on day one. Your team can use both during the pilot, and we agree when to switch the old one off.", "No desde el primer día. Tu equipo puede usar ambos durante el piloto y acordamos cuándo apagar el antiguo.") },
      { question: t("What happens if the pilot doesn’t work?", "¿Qué pasa si el piloto no funciona?"), answer: t("You can change it or stop. That is why it involves one team and has a date for the decision.", "Puedes cambiarlo o parar. Por eso participa un solo equipo y hay una fecha para decidir.") },
    ],
  };
}
