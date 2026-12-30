import { CalendarDays, Clock, FolderKanban, UserRoundCheck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { Portrait } from "../portrait";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";

const WORKED = 5.7, PLANNED = 7.6;

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  const radius = 88, length = 2 * Math.PI * radius;
  return (
    <div className="sv-clock">
      <svg viewBox="0 0 200 200" role="img" aria-label={t("5 hours 42 minutes worked of 7 hours 36 minutes planned", "5 horas 42 minutos trabajados de 7 horas 36 minutos previstos")}>
        <circle cx="100" cy="100" r={radius} />
        <circle cx="100" cy="100" r={radius} data-worked="true" strokeDasharray={`${(length * WORKED) / PLANNED} ${length}`} transform="rotate(-90 100 100)" />
        <text x="100" y="106" textAnchor="middle">5:42</text>
        <text x="100" y="132" textAnchor="middle" data-small="true">{t("worked today", "trabajadas hoy")}</text>
      </svg>
      <div>
        <p className="sv-owner"><Portrait name="john" />{t("Marcus is clocked in", "Marcus ha fichado")}</p>
        <dl>
          <div><dt>Harbour Water</dt><dd>3:30</dd></div>
          <div><dt>Westline</dt><dd>1:45</dd></div>
          <div><dt>{t("Travel", "Desplazamiento")}</dt><dd>0:27</dd></div>
        </dl>
        <p className="sv-buttons" aria-hidden="true"><span>{t("Break", "Pausa")}</span><span data-primary="true">{t("Clock out", "Fichar salida")}</span></p>
      </div>
    </div>
  );
}

const week = [
  { name: "Marcus Reid", planned: 38, worked: 38 },
  { name: "Zoe Ferrari", planned: 38, worked: 37.5 },
  { name: "Liam O’Brien", planned: 38, worked: 38.5 },
  { name: "Noah Patel", planned: 38, worked: 44.5, flagged: true },
  { name: "Mia Chen", planned: 24, worked: 24 },
];
const SCALE = 48;

function TeamWeek({ lang }: VisualProps) {
  const t = translator(lang);
  const n = (value: number) => value.toLocaleString(lang === "es" ? "es-ES" : "en-AU");
  return (
    <Exhibit
      title={t("Four timesheets look right. One needs a question.", "Cuatro partes de horas cuadran. Uno merece una pregunta.")}
      description={t("See planned and worked hours side by side, approve the ones that match and open the one that doesn’t.", "Compara las horas previstas con las trabajadas, aprueba las que cuadran y abre la que no.")}
    >
      <div className="sv-sheet">
        <ul className="sv-week">
          {week.map((person) => {
            const diff = person.worked - person.planned;
            return (
              <li key={person.name} data-flagged={person.flagged}>
                <strong>{person.name}</strong>
                <span className="sv-bar" aria-hidden="true">
                  <i style={{ width: `${(Math.min(person.worked, person.planned) / SCALE) * 100}%` }} />
                  {diff > 1 && <i data-extra="true" style={{ width: `${(diff / SCALE) * 100}%` }} />}
                  <b style={{ left: `${(person.planned / SCALE) * 100}%` }} />
                </span>
                <span className="sv-hours">{n(person.worked)} h<small>{diff === 0 ? t("as planned", "según lo previsto") : `${diff > 0 ? "+" : "−"}${n(Math.abs(diff))} h`}</small></span>
              </li>
            );
          })}
        </ul>
        <div className="sv-week-answer">
          <p><strong>{t("Noah’s note, Saturday", "Nota de Noah, sábado")}</strong>{t("“Called out to Harbour Water. Pump seal failed, six and a half hours.”", "«Aviso urgente en Harbour Water. Falló la junta de la bomba, seis horas y media.»")}</p>
          <p className="sv-owner"><Portrait name="sarah" />{t("Sarah approves all five.", "Sarah aprueba los cinco.")}</p>
        </div>
        <p className="sv-key"><span data-key="planned">{t("Planned hours", "Horas previstas")}</span><span data-key="worked">{t("Worked", "Trabajadas")}</span><span data-key="extra">{t("Over plan", "Por encima")}</span></p>
      </div>
    </Exhibit>
  );
}

export function timeAttendance(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/time-attendance",
    seo: {
      title: t("Time and Attendance Software", "Software de control horario"),
      description: t(
        "Time and attendance software for field and factory teams. Clock in, split hours by project, request leave and approve the whole team’s week in one place.",
        "Software de control horario para pymes. Ficha la entrada y la salida, reparte las horas por proyecto, pide vacaciones y aprueba la semana del equipo."),
    },
    hero: {
      title: t("Get the week’s hours without chasing them.", "Las horas de la semana, sin perseguir a nadie."),
      description: t(
        "Time and attendance software for teams on site and on the shop floor. They clock in, split their hours by job and send you the week.",
        "Un software de control horario para equipos en obra y en planta. Fichan, reparten sus horas por trabajo y te envían la semana."),
      visual: Hero,
    },
    exhibit: TeamWeek,
    demo: {
      title: t("Leave works the same way.", "Las vacaciones funcionan igual."),
      description: t("Marcus asks for five days off. See what Sarah checks before she says yes.", "Marcus pide cinco días. Mira qué comprueba Sarah antes de aceptar."),
    },
    statement: {
      title: t("Monday morning is for planning the week.", "El lunes es para planificar la semana."),
      accent: t("Not rebuilding the last one.", "No para reconstruir la anterior."),
    },
    tabs: {
      title: t("Hours you can explain later.", "Horas que podrás explicar después."),
      description: t("To payroll, to a customer or to an inspector.", "A nóminas, a un cliente o a una inspección."),
      items: [
        {
          label: t("Clock in", "Fichar"), title: t("Two taps, wherever the job is.", "Dos toques, esté donde esté el trabajo."),
          description: t("Clock in, take a break and clock out from a browser. If someone leaves the clock running, it shows, and that week can’t be approved until it is fixed.", "Ficha la entrada, la pausa y la salida desde el navegador. Si alguien olvida cerrar, se ve, y esa semana no se puede aprobar hasta corregirlo."),
          illustration: scene(
            ["Marcus Reid", t("Tuesday", "Martes"), "workflow"],
            [t("Today", "Hoy"), [t("Start", "Entrada"), "7:02", "success"], [t("Break", "Pausa"), "0:30", "info"], [t("Finish", "Salida"), "15:08", "success"]],
            [t("7 h 36 min worked", "7 h 36 min trabajadas"), t("As planned.", "Según lo previsto."), "success"],
            "john", t("On site at *Harbour Water*. Started at *7:02*.", "En *Harbour Water*. He empezado a las *7:02*.")),
        },
        {
          label: t("Split by job", "Repartir"), title: t("Find out where the hours went.", "Descubre en qué se fueron las horas."),
          description: t("Put time against projects and the other categories you choose. You can compare it with what was planned for that day.", "Asigna el tiempo a proyectos y a las categorías que elijas. Puedes compararlo con lo previsto para ese día."),
          illustration: scene(
            ["Marcus Reid", t("this week", "esta semana"), "layers"],
            [t("Hours by job", "Horas por trabajo"), ["Harbour Water", "22 h", "info"], ["Westline", "12 h", "info"], [t("Travel", "Desplazamiento"), "4 h", "info"]],
            [t("38 hours, all explained", "38 horas, todas justificadas"), t("Ready to submit.", "Listas para enviar."), "success"],
            "john", t("Three days on *the pumps*, then *Westline* from Thursday.", "Tres días con *las bombas* y en *Westline* desde el jueves.")),
        },
        {
          label: t("Fix a mistake", "Corregir"), title: t("Forgot to clock out? Say so.", "¿Olvidaste fichar la salida? Dilo."),
          description: t("People can correct an entry, with a reason. The manager sees the change and the reason before approving.", "Cada persona puede corregir un registro e indicar el motivo. El responsable ve el cambio y el motivo antes de aprobar."),
          illustration: scene(
            ["Zoe Ferrari", t("correction", "corrección"), "document"],
            [t("Wednesday", "Miércoles"), [t("Before", "Antes"), t("Still running", "Sin cerrar"), "attention"], [t("After", "Después"), "15:30", "success"], [t("Reason", "Motivo"), t("Forgot", "Olvido"), "info"]],
            [t("Visible to Ben", "Visible para Ben"), t("The reason stays on record.", "El motivo queda registrado."), "neutral"],
            "matt", t("I *forgot to clock out*. I left at *half past three*.", "*Olvidé fichar la salida*. Me fui a las *tres y media*.")),
        },
        {
          label: t("Request leave", "Pedir vacaciones"), title: t("Know who is away before you say yes.", "Mira quién falta antes de aceptar."),
          description: t("People see their own balance and send a request. The manager sees the dates, the balance and who else is off, then decides.", "Cada persona ve sus días disponibles y envía la solicitud. El responsable ve las fechas, el saldo y quién más falta, y decide."),
          illustration: scene(
            ["Marcus Reid", t("leave request", "solicitud de vacaciones"), "mail"],
            [t("9 to 13 March", "Del 9 al 13 de marzo"), [t("Days", "Días"), "5", "info"], [t("Left after this", "Quedarían"), t("9.5 days", "9,5 días"), "success"], [t("Also away", "También falta"), t("Nobody", "Nadie"), "success"]],
            [t("Sarah can approve it", "Sarah puede aprobarla"), t("Planned work will show him as away.", "En la planificación aparecerá ausente."), "success"],
            "sarah", t("Family trip, *9 to 13 March*. *My jobs are covered*.", "Viaje familiar, *del 9 al 13 de marzo*. *Mis trabajos están cubiertos*.")),
        },
      ],
    },
    start: {
      title: t("Start with one crew for two weeks.", "Empieza con un equipo durante dos semanas."),
      description: t("Run it beside your current timesheets and compare the totals.", "Úsalo junto a tus partes actuales y compara los totales."),
      scene: scene(
        ["Marcus", t("after the first week", "tras la primera semana"), "workflow"],
        [t("Compared with paper", "Comparado con el papel"), [t("Paper total", "Total en papel"), "190 h", "info"], [t("Clocked total", "Total fichado"), "187.5 h".replace(".", lang === "es" ? "," : "."), "info"], [t("Missing from paper", "Sin anotar en papel"), t("2 breaks", "2 pausas"), "attention"]],
        [t("The difference has a reason", "La diferencia tiene motivo"), t("You can see which day.", "Ves qué día fue."), "neutral"],
            "sarah", t("I’m sure I wrote down *all my hours*. *Didn’t I?*", "Seguro que apunté *todas mis horas*. *¿O no?*")),
      items: [
        { icon: UserRoundCheck, title: t("Add the crew", "Añade al equipo"), description: t("With their usual working hours.", "Con su horario habitual.") },
        { icon: FolderKanban, title: t("List the jobs", "Define los trabajos"), description: t("The ones they can put time against.", "A los que pueden asignar horas.") },
        { icon: Clock, title: t("Clock for a week", "Ficha una semana"), description: t("Then submit it on Friday.", "Y envíala el viernes.") },
        { icon: CalendarDays, title: t("Load the holidays", "Carga los festivos"), description: t("Official dates, by location.", "Los oficiales, por ubicación.") },
      ],
    },
    fit: {
      title: t("For people who aren’t at a desk.", "Para quien no trabaja en una mesa."),
      description: t("A good fit for field crews, workshops and mixed teams who split the day between several jobs.", "Encaja con equipos de campo, talleres y equipos que reparten el día entre varios trabajos."),
      bullets: [
        t("Extra hours can go into an hour bank, with a reason for every adjustment.", "Las horas extra pueden ir a una bolsa de horas, con un motivo en cada ajuste."),
        t("Download an attendance report for any period.", "Descarga un informe de asistencia de cualquier periodo."),
        t("It doesn’t run payroll. It gives payroll approved hours.", "No calcula nóminas. Entrega a nóminas las horas aprobadas."),
      ],
      scene: scene(
        [t("Payroll", "Nóminas"), t("end of the month", "fin de mes"), "mail"],
        [t("Field crew, April", "Equipo de campo, abril"), [t("Weeks approved", "Semanas aprobadas"), t("19 of 20", "19 de 20"), "success"], [t("Hour bank", "Bolsa de horas"), t("+6.5 h", "+6,5 h"), "info"], [t("Still open", "Pendiente"), t("Dylan, last week", "Dylan, última semana"), "attention"]],
        [t("One week to approve", "Una semana por aprobar"), t("Then Sarah downloads the report.", "Después Sarah descarga el informe."), "attention"],
        "sarah", t("Do we have *approved hours* for *everyone*?", "¿Tenemos las *horas aprobadas* de *todo el equipo*?")),
    },
    related: {
      title: t("Make the hours useful twice.", "Aprovecha las horas dos veces."),
      description: t("Once for the pay run and again for the job.", "Una para las nóminas y otra para el trabajo."),
      items: [
        { title: t("Job management", "Gestión de trabajos"), description: t("Plan the days that people clock against.", "Planifica los días en los que se registran las horas."), path: "/solutions/job-management" },
        { title: t("HR help desk", "Portal del empleado"), description: t("Answer questions about leave and policies.", "Resuelve dudas sobre vacaciones y normas internas."), path: "/solutions/employee-service-desk" },
        { title: t("Training and skills", "Formación y competencias"), description: t("Know who is qualified as well as who is available.", "Sabrás quién está cualificado, además de disponible."), path: "/solutions/training-skills" },
      ],
    },
    faq: [
      { question: t("What is time and attendance software?", "¿Qué es un software de control horario?"), answer: t("It records when people start, take breaks and finish, then gives a manager the week to approve. It replaces paper timesheets and the spreadsheet someone types them into.", "Registra cuándo empieza, descansa y termina cada persona, y prepara la semana para que la apruebe un responsable. Sustituye los partes en papel y la hoja de cálculo donde alguien los copia.") },
      { question: t("Can people clock in from their phone?", "¿Se puede fichar desde el móvil?"), answer: t("Yes, from the browser on a phone, tablet or computer. Each person signs in with their own account.", "Sí, desde el navegador del móvil, la tableta o el ordenador. Cada persona entra con su propio usuario.") },
      { question: t("Does it work with our payroll?", "¿Funciona con nuestro programa de nóminas?"), answer: t("You can download hours and attendance as a file. We check the format your payroll needs before you start.", "Puedes descargar las horas y la asistencia en un archivo. Antes de empezar comprobamos el formato que necesita tu programa.") },
      { question: t("What happens if someone forgets to clock out?", "¿Qué pasa si alguien olvida fichar la salida?"), answer: t("The open clock is marked, and the week can’t be approved until it is corrected. The person adds the right time and a reason.", "El registro abierto queda señalado y la semana no se puede aprobar hasta corregirlo. La persona añade la hora correcta y el motivo.") },
    ],
  };
}
