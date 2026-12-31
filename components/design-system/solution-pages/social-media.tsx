import { FolderOpen, KeyRound, MessageCircle, UsersRound } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { StoryScene } from "../story-scene";
import { Exhibit, scene, translator, type SolutionPageSpec, type VisualProps } from "./kit";
import "./core-pages.css";

function Hero({ lang }: VisualProps) {
  const t = translator(lang);
  return <StoryScene large story={scene(
    ["Tom", t("sales, Monday 9:15 am", "ventas, lunes 9:15"), "mail"],
    [t("New post", "Nueva publicación"),
      [t("Post to", "Publicar en"), "LinkedIn, Instagram", "info"],
      [t("Photo", "Foto"), t("From the approved folder", "De la carpeta aprobada"), "success"],
      [t("When", "Cuándo"), t("Tuesday, 9:00 am", "martes, 9:00"), "info"]],
    [t("Scheduled on both", "Programada en las dos"), t("Nobody asked for a password.", "Nadie pidió una contraseña."), "success"],
    "matt", t("The pump station’s finished. *Who has the Instagram password*?", "La estación de bombeo está terminada. *¿Quién tiene la contraseña de Instagram*?"))} />;
}

/** What each network accepts, as the platform checks it today. */
function NetworkRules({ lang }: VisualProps) {
  const t = translator(lang);
  const heads = [t("Network", "Red"), t("What you can post", "Qué puedes publicar"), t("Comments", "Comentarios")];
  const rows = [
    ["LinkedIn", t("Text of up to 3,000 characters, with photos, a video or a PDF.", "Texto de hasta 3.000 caracteres, con fotos, un vídeo o un PDF."), t("Answer them here.", "Los respondes aquí.")],
    ["Instagram", t("A photo or a video, with up to 2,200 characters. If you forget the picture, it tells you before you publish.", "Una foto o un vídeo, con hasta 2.200 caracteres. Si te olvidas de la imagen, te avisa antes de publicar."), t("Answer them here, in public or in private.", "Los respondes aquí, en público o en privado.")],
    ["YouTube", t("One video with its title, thumbnail and playlist. Public, unlisted or private.", "Un vídeo con su título, miniatura y lista de reproducción. Público, oculto o privado."), t("You still answer these on YouTube.", "Estos los sigues respondiendo en YouTube.")],
    [t("Facebook, TikTok, X, Google Business, Threads and Pinterest", "Facebook, TikTok, X, Google Business, Threads y Pinterest"), t("Tell us which ones you use. We connect them for you during setup.", "Dinos cuáles usas. Te las conectamos durante la implantación."), t("It depends on the network.", "Depende de la red.")],
  ];
  return (
    <Exhibit
      title={t("You write it once. Each network has its own rules.", "Lo escribes una vez. Cada red tiene sus reglas.")}
      description={t("You see how the post will look on each one before it goes out.", "Antes de publicar ves cómo quedará en cada una.")}
    >
      <table className="cp-audit">
        <thead><tr>{heads.map((head) => <th scope="col" key={head}>{head}</th>)}</tr></thead>
        <tbody>
          {rows.map(([network, post, comments]) => (
            <tr key={network} data-none={network.includes("TikTok") || undefined}>
              <th scope="row">{network}</th>
              <td data-label={heads[1]}>{post}</td>
              <td data-label={heads[2]}>{comments}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Exhibit>
  );
}

export function socialMedia(lang: Locale): SolutionPageSpec {
  const t = translator(lang);
  return {
    path: "/solutions/social-media",
    hero: {
      title: t("Who has the Instagram password?", "¿Quién tiene la contraseña de Instagram?"),
      description: t(
        "Social media management for companies without a marketing department. Post to LinkedIn, Instagram, YouTube and other networks from one place, and decide who can publish.",
        "Gestión de redes sociales para empresas sin departamento de marketing. Publica en LinkedIn, Instagram, YouTube y otras redes desde un solo sitio y decide quién puede hacerlo."),
      visual: Hero,
    },
    exhibit: NetworkRules,
    demo: {
      title: t("Write a post and answer a customer.", "Escribe una publicación y responde a un cliente."),
      description: t("Connect the accounts, schedule a post for Tuesday and reply to the comment it gets.", "Conecta las cuentas, programa una publicación para el martes y responde al comentario que recibe."),
    },
    statement: {
      title: t("Your best work is on somebody’s phone.", "Tu mejor trabajo está en el móvil de alguien."),
      accent: t("Your customers have never seen it.", "Tus clientes no lo han visto nunca."),
    },
    tabs: {
      title: t("Posting should take five minutes, not five people.", "Publicar debería costar cinco minutos, no cinco personas."),
      description: t("The company keeps control of its accounts, and the people who know the work can talk about it.", "La empresa controla sus cuentas, y quien conoce el trabajo puede contarlo."),
      items: [
        {
          label: t("Control", "Controlar"), title: t("Give people permission, not passwords.", "Da permisos, no contraseñas."),
          description: t("An administrator connects each account once. After that you choose who can publish. When somebody leaves, you close their access and the accounts carry on as before.", "Un administrador conecta cada cuenta una sola vez. Después eliges quién puede publicar. Cuando alguien se va, le quitas el acceso y las cuentas siguen igual."),
          illustration: scene(
            ["Anna", t("administrator", "administradora"), "workflow"],
            [t("Who can publish", "Quién puede publicar"), ["Tom", t("Yes", "Sí"), "success"], ["Maria", t("Yes", "Sí"), "success"], [t("The summer intern", "El becario de verano"), t("Left on Friday", "Se fue el viernes"), "attention"]],
            [t("Access closed", "Acceso cerrado"), t("No passwords to change.", "Sin contraseñas que cambiar."), "success"],
            "sarah", t("The intern *left on Friday*. Does he *still have our LinkedIn*?", "El becario *se fue el viernes*. ¿*Sigue teniendo nuestro LinkedIn*?")),
        },
        {
          label: t("Plan", "Planificar"), title: t("Write three posts on a quiet Friday.", "Escribe tres publicaciones un viernes tranquilo."),
          description: t("Choose the day, the time and the time zone, and the post goes out by itself. Save the unfinished ones as drafts.", "Elige el día, la hora y la zona horaria, y se publica sola. Guarda como borrador las que estén a medias."),
          illustration: scene(
            ["Tom", t("Friday, 4:00 pm", "viernes, 16:00"), "document"],
            [t("Next week", "La semana que viene"), [t("Pump station finished", "Estación terminada"), t("Tue 9:00", "mar 9:00"), "success"], [t("We’re hiring a welder", "Buscamos soldador"), t("Thu 9:00", "jue 9:00"), "success"], [t("Open day", "Puertas abiertas"), t("Draft", "Borrador"), "info"]],
            [t("Two are ready to go", "Dos listas para salir"), t("The third needs a photo.", "A la tercera le falta la foto."), "neutral"],
            "matt", t("We post *three times in one week* and then *nothing until June*.", "Publicamos *tres veces en una semana* y luego *nada hasta junio*.")),
        },
        {
          label: t("Answer", "Responder"), title: t("A comment can be a customer asking for a price.", "Un comentario puede ser un cliente pidiendo precio."),
          description: t("Comments from LinkedIn and Instagram wait in one list until somebody answers them or marks them as done.", "Los comentarios de LinkedIn e Instagram esperan en una lista hasta que alguien los responde o los marca como hechos."),
          illustration: scene(
            ["Anna P.", t("on LinkedIn", "en LinkedIn"), "mail"],
            [t("To answer", "Por responder"), [t("Waiting since", "Espera desde"), t("8:40 am", "8:40"), "attention"], [t("Post", "Publicación"), t("Pump station", "Estación de bombeo"), "info"], [t("Answered by", "Responde"), "Maria", "success"]],
            [t("Answered before coffee", "Respondido antes del café"), t("She’s asked for a visit.", "Ha pedido una visita."), "success"],
            "zoe", t("Great result. Do you *service filtration plants* too?", "Gran resultado. ¿También *mantenéis plantas de filtración*?")),
        },
      ],
    },
    start: {
      title: t("Start with one account and one person who likes writing.", "Empieza con una cuenta y con alguien a quien le guste escribir."),
      description: t("You don’t need a content plan with twelve columns. You need somebody who takes a photo when a job goes well.", "No necesitas un plan de contenidos con doce columnas. Necesitas a alguien que haga una foto cuando un trabajo sale bien."),
      image: { src: "/images/demo-dispatch.webp", alt: t("Finished valves being loaded onto a truck at sunset", "Válvulas terminadas cargándose en un camión al atardecer") },
      items: [
        { icon: KeyRound, title: t("Find out who holds the accounts", "Averigua quién tiene las cuentas"), description: t("It’s often someone who no longer works with you.", "Muchas veces es alguien que ya no trabaja contigo.") },
        { icon: FolderOpen, title: t("Fill one folder with photos", "Llena una carpeta con fotos"), description: t("Posts can be limited to pictures from that folder.", "Puedes limitar las publicaciones a las imágenes de esa carpeta.") },
        { icon: UsersRound, title: t("Choose who can publish", "Elige quién puede publicar"), description: t("Two people is usually enough.", "Suele bastar con dos personas.") },
        { icon: MessageCircle, title: t("Decide who answers", "Decide quién responde"), description: t("A comment left for a week is worse than no post.", "Un comentario sin respuesta una semana es peor que no publicar.") },
      ],
    },
    fit: {
      title: t("For companies where marketing is nobody’s full-time job.", "Para empresas donde nadie se dedica solo al marketing."),
      description: t("Useful if the posts come from sales, the office or the owner, and always at the end of the day.", "Útil si publica ventas, la oficina o el dueño, y siempre al final del día."),
      bullets: [
        t("It’s part of the same platform as your customers and projects, so there’s no extra program to open.", "Está en la misma plataforma que tus clientes y proyectos, así que no hay otro programa que abrir."),
        t("Your people write the posts. We don’t fill your page with text from a robot.", "Las publicaciones las escribe tu gente. No llenamos tu página con textos de un robot."),
        t("Posts and comments live here. Paid ads, WhatsApp or your online shop can be connected as a separate integration.", "Aquí están las publicaciones y los comentarios. Los anuncios, WhatsApp o tu tienda online se pueden conectar como una integración aparte."),
      ],
      scene: scene(
        ["David", t("owner, 7:40 pm", "dueño, 19:40"), "workflow"],
        [t("Social media so far", "Redes sociales hasta hoy"), [t("Photos on his phone", "Fotos en su móvil"), "214", "info"], [t("Posts this year", "Publicaciones este año"), "3", "attention"], [t("Last one", "La última"), t("March", "Marzo"), "attention"]],
        [t("Maria takes it on", "Se encarga Maria"), t("One post a week, on Tuesdays.", "Una publicación a la semana, los martes."), "success"],
        "zoe", t("I’ll post it *tomorrow*. I said that *in March*.", "Lo publico *mañana*. Eso dije *en marzo*.")),
    },
    related: {
      title: t("What happens after they notice you.", "Qué pasa después de que se fijen en ti."),
      description: t("A good post brings questions. These help you answer them.", "Una buena publicación trae preguntas. Esto te ayuda a responderlas."),
      items: [
        { title: t("CRM for manufacturers", "CRM para pymes industriales"), description: t("Keep the new contact and follow up on time.", "Guarda el contacto nuevo y haz seguimiento a tiempo."), path: "/solutions/crm-manufacturers" },
        { title: t("Quoting software", "Ofertas y presupuestos"), description: t("Send the price while they still remember you.", "Envía el precio mientras aún se acuerdan de ti."), path: "/solutions/quotes-rfqs" },
        { title: t("Systems integration", "Integración de sistemas"), description: t("Connect WhatsApp, your shop or your ads.", "Conecta WhatsApp, tu tienda o tus anuncios."), path: "/services/integration" },
      ],
    },
    faq: [
      { question: t("Which networks does it work with?", "¿Con qué redes funciona?"), answer: t("LinkedIn, Instagram and YouTube are ready from the first day. If you use Facebook, TikTok, X, Google Business, Threads or Pinterest, we connect them for you during setup.", "LinkedIn, Instagram y YouTube están listas desde el primer día. Si usas Facebook, TikTok, X, Google Business, Threads o Pinterest, te las conectamos durante la implantación.") },
      { question: t("Do people need the account passwords?", "¿Hace falta dar las contraseñas?"), answer: t("No. An administrator connects each account once, on the network’s own sign-in page. Everyone else uses their ProcessSpark user.", "No. Un administrador conecta cada cuenta una vez, en la página de la propia red. Los demás usan su usuario de ProcessSpark.") },
      { question: t("Can one person write and another approve?", "¿Puede escribir una persona y aprobar otra?"), answer: t("There’s no formal approval step today. People with permission can save a draft for a colleague to check and publish. Without that permission, nobody can write or publish.", "Hoy no hay un paso formal de aprobación. Quien tiene permiso puede guardar un borrador para que otra persona lo revise y lo publique. Sin ese permiso, nadie puede escribir ni publicar.") },
      { question: t("Can we control which photos are used?", "¿Podemos controlar qué fotos se usan?"), answer: t("Yes. You can limit posts to files from one folder. People put the approved pictures there, and nobody uploads one straight from their computer.", "Sí. Puedes limitar las publicaciones a los archivos de una carpeta. Ahí se guardan las imágenes aprobadas y nadie sube una directamente desde su ordenador.") },
      { question: t("Can we use it without the rest of the platform?", "¿Podemos usarlo sin el resto de la plataforma?"), answer: t("You can start with it, but it makes most sense beside the CRM. If social media is all you need, a specialist tool may be a better choice.", "Puedes empezar por aquí, pero tiene más sentido junto al CRM. Si solo necesitas las redes sociales, quizá te convenga más una herramienta especializada.") },
    ],
  };
}
