import type { Locale } from "@/lib/i18n";
import { translator } from "../solution-pages/kit";
import type { ArticleId } from "@/lib/resources/articles";
import { scene, type Story } from "../story-scene";

/** The opening of each guide: a plain answer first, then the moment it matters. */
export function articleOpening(lang: Locale): Record<ArticleId, { lead: string; story: Story }> {
  const t = translator(lang);
  return {
    "automate-rfqs": {
      lead: t("An RFQ is a request for quotation: a customer asks what something costs and when they can have it. Here’s how to answer sooner and still have a person approve every price.",
        "RFQ son las siglas de «request for quotation», una solicitud de oferta: un cliente pregunta cuánto cuesta algo y cuándo puede tenerlo. Aquí explicamos cómo responder antes sin que nadie deje de aprobar los precios."),
      story: scene([t("New RFQ", "Nueva RFQ"), t("Monday, 9:12 am", "lunes, 9:12"), "mail"],
        [t("Can we answer it now?", "¿Podemos responder ya?"), [t("Item", "Artículo"), t("In the catalogue", "En el catálogo"), "success"], [t("Quantity", "Cantidad"), "40", "success"], [t("Delivery date", "Entrega"), t("Not given", "No la indica"), "attention"]],
        [t("One question before the quote", "Una pregunta antes de la oferta"), t("Matt sends it at 9:15.", "Matt la envía a las 9:15."), "attention"], "matt",
        t("Please quote *40 valves, DN50*, *as last time*.", "Pasadme precio de *40 válvulas DN50*, *como la última vez*.")),
    },
    "automate-supplier-invoice-verification": {
      lead: t("Most supplier invoices are right. The work is finding the few that aren’t, before you pay them. This guide shows what to check, in what order, and what to leave to a person.",
        "Casi todas las facturas de proveedores son correctas. El trabajo está en encontrar las que no lo son antes de pagarlas. Esta guía explica qué comprobar, en qué orden y qué dejar en manos de una persona."),
      story: scene([t("Invoice", "Factura"), t("one of 38", "una de 38"), "document"],
        [t("Checked in order", "Comprobada por orden"), [t("Is it a duplicate?", "¿Está duplicada?"), "No", "success"], [t("Do the lines add up?", "¿Suman las líneas?"), t("Yes", "Sí"), "success"], [t("Did it all arrive?", "¿Llegó todo?"), t("4 missing", "Faltan 4"), "attention"]],
        [t("Marta asks before she pays", "Marta pregunta antes de pagar"), t("The other 37 don’t need her.", "Las otras 37 no la necesitan."), "attention"], "marta",
        t("Just *check them all* before *five o’clock*.", "*Revísalas todas* antes de *las cinco*.")),
    },
    "manufacturing-processes-to-automate": {
      lead: t("You don’t need a new ERP to stop copying things by hand. Here are seven jobs around it that you can automate one at a time, starting with the one that annoys people most.",
        "No necesitas un ERP nuevo para dejar de copiar cosas a mano. Estos son siete trabajos que puedes automatizar a su alrededor, de uno en uno, empezando por el que más molesta."),
      story: scene(["Ben", t("walking the floor", "recorriendo la planta"), "workflow"],
        [t("Where the morning went", "Dónde se fue la mañana"), [t("Looking for job sheets", "Buscando partes"), "50 min", "attention"], [t("Copying numbers", "Copiando números"), "35 min", "attention"], [t("Making things", "Fabricando"), t("The rest", "El resto"), "success"]],
        [t("Seven jobs like these", "Siete trabajos como estos"), t("Pick one. Leave the ERP alone.", "Elige uno. Deja el ERP en paz."), "neutral"], "matt",
        t("The ERP *says it’s finished*. *I’m looking at it*. It isn’t.", "El ERP *dice que está acabado*. *Lo estoy viendo*. Y no.")),
    },
    "digitise-non-conformance-management": {
      lead: t("A good non-conformance report lets someone who wasn’t there understand what happened and check that it won’t happen again. Here’s what to write, step by step, with an example.",
        "Un buen informe de no conformidad permite que alguien que no estaba allí entienda qué pasó y compruebe que no volverá a pasar. Aquí tienes qué escribir, paso a paso y con un ejemplo."),
      story: scene(["Maria", t("writing the report", "escribiendo el informe"), "document"],
        [t("The useful version", "La versión útil"), [t("What", "Qué"), t("2 bodies scratched", "2 cuerpos arañados"), "info"], [t("Where", "Dónde"), "CNC-07", "info"], [t("On hold", "Retenidos"), t("Last 40", "Últimos 40"), "attention"]],
        [t("Anyone can act on this", "Cualquiera puede actuar"), t("Even on the night shift.", "Incluso en el turno de noche."), "success"], "zoe",
        t("“*Part defective*.” Is that *all it says*?", "«*Pieza defectuosa*». *¿Solo pone eso*?")),
    },
    "digital-production-traceability": {
      lead: t("Traceability is being able to say which parts went into which product, who worked on it and what was checked. The test is simple: how long would it take you to answer today?",
        "La trazabilidad es poder decir qué piezas lleva cada producto, quién lo hizo y qué se comprobó. La prueba es sencilla: ¿cuánto tardarías hoy en responder?"),
      story: scene([t("Your supplier", "Tu proveedor"), t("bad news", "malas noticias"), "mail"],
        [t("Where batch B-2611 went", "Dónde fue el lote B-2611"), [t("Finished units", "Unidades acabadas"), "14", "info"], [t("Still here", "Siguen aquí"), "9", "success"], [t("Already shipped", "Ya enviadas"), "5", "attention"]],
        [t("Five calls, not five hundred", "Cinco llamadas, no quinientas"), t("Sarah has the serial numbers.", "Sarah tiene los números de serie."), "attention"], "sarah",
        t("We’ve found *a fault in batch B-2611*. *Have you used it*?", "Hemos encontrado *un fallo en el lote B-2611*. *¿Lo habéis usado*?")),
    },
    "digital-maintenance-inspections": {
      lead: t("A preventive maintenance checklist only prevents something if the problem reaches the person who can fix it. This guide shows how to build a digital one that does.",
        "Una lista de mantenimiento preventivo solo previene algo si el problema llega a quien puede arreglarlo. Esta guía explica cómo crear una lista digital que lo consiga."),
      story: scene(["John", t("monthly check, pump 3", "revisión mensual, bomba 3"), "document"],
        [t("Eleven fine, one problem", "Once bien y un problema"), [t("Oil level", "Nivel de aceite"), "OK", "success"], [t("Guards", "Protecciones"), "OK", "success"], [t("Any leaks?", "¿Alguna fuga?"), t("Yes, photo", "Sí, con foto"), "attention"]],
        [t("The repair is booked for Thursday", "La reparación es el jueves"), t("John hasn’t left the pump room yet.", "John aún no ha salido de la sala."), "success"], "john",
        t("*Small leak* at the seal. *Not urgent yet*.", "*Pequeña fuga* en la junta. *Aún no es urgente*.")),
    },
    "ai-business-process-automation-guide": {
      lead: t("Start with a job, not with a tool. This guide helps you choose one, measure it and run a small test, so you decide with your own numbers and not with somebody’s sales pitch.",
        "Empieza por un trabajo, no por una herramienta. Esta guía te ayuda a elegir uno, medirlo y hacer una prueba pequeña, para que decidas con tus números y no con el discurso de un vendedor."),
      story: scene(["Sarah", t("after a conference", "tras un congreso"), "workflow"],
        [t("Three ideas from her team", "Tres ideas de su equipo"), [t("Sort the inbox", "Ordenar el correo"), t("Try it", "Probar"), "success"], [t("Copy totals", "Copiar totales"), t("A rule is enough", "Basta una regla"), "info"], [t("Hire people", "Contratar gente"), t("Leave it to Sarah", "Que lo haga Sarah"), "attention"]],
        [t("One test, one month", "Una prueba, un mes"), t("Then she looks at the numbers.", "Después mira los números."), "neutral"], "sarah",
        t("We *need to do something* with *AI*. Anything.", "*Tenemos que hacer algo* con *IA*. Lo que sea.")),
    },
    "iso-9001-2026-changes": {
      lead: t("ISO 9001 has a new edition. If you’re certified, you have until 30 September 2029 to move to it. Most of what you do today still counts. Here’s what doesn’t, and what to do first.",
        "La ISO 9001 tiene edición nueva. Si ya tienes el certificado, dispones hasta el 30 de septiembre de 2029 para adaptarte. Casi todo lo que haces hoy sigue valiendo. Aquí explicamos lo que cambia y por dónde empezar."),
      story: scene([t("Certification body", "Entidad de certificación"), t("a letter for Maria", "una carta para Maria"), "mail"],
        [t("What she has to change", "Qué tiene que cambiar"), [t("The whole system", "Todo el sistema"), t("No", "No"), "success"], [t("Risks and opportunities", "Riesgos y oportunidades"), t("Separate them", "Separarlos"), "attention"], [t("Planned changes", "Cambios previstos"), t("Check they worked", "Ver si funcionan"), "attention"]],
        [t("It fits on one page", "Cabe en una hoja"), t("She expected a new manual.", "Esperaba otro manual."), "success"], "zoe",
        t("*A new edition*. Do we have to *start again*?", "*Una edición nueva*. ¿Tenemos que *empezar de cero*?")),
    },
  };
}
