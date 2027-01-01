import { translator } from "../solution-pages/kit";
import { type ProblemPageId } from "@/lib/catalogue";
import type { Locale } from "@/lib/i18n";
import { phrases } from "@/lib/i18n/br-phrases";
import { problemGuides } from "@/lib/i18n/problem-guides";
import { pageSeo } from "@/lib/seo-pages";
import { siteRoute } from "../architecture";
import { PageFrame } from "../page-frame";
import { FAQSection, FeatureShowcase, Hero, ProcessSteps } from "../sections";
import { scene, StoryScene, type Story } from "../story-scene";
import { getProblemCopy } from "./problem-copy";
import { problemSolution } from "./problems-hub";
import { heroActions, pageName, PageSection, Statement, type PageProps } from "./shared";

type Moments = { before: Story; after: Story; second: string };
/** pt-br problem copy and guides are English, so every string is looked up in the phrase table. */
function inPortuguese<T>(lang: Locale, value: T): T {
  if (lang !== "pt-br") return value;
  if (typeof value === "string") return (phrases[value] ?? value) as T;
  if (Array.isArray(value)) return value.map((item) => inPortuguese(lang, item)) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, inPortuguese(lang, item)])) as T;
  return value;
}

/** The moment the problem shows itself, and the same moment once it is fixed. */
function moments(lang: Locale): Record<ProblemPageId, Moments> {
  const t = translator(lang);
  return {
    "retyping-paper": {
      second: "/solutions/invoice-bookkeeping",
      before: scene([t("Delivery note", "Albarán"), t("page 1 of 46", "página 1 de 46"), "document"],
        [t("The same number, typed again", "El mismo número, otra vez a mano"), [t("On the paper", "En el papel"), "PO-4417", "info"], [t("In the spreadsheet", "En la hoja"), "PO-4471", "attention"], [t("Who noticed", "Quién lo vio"), t("Nobody", "Nadie"), "attention"]],
        [t("Two digits swapped", "Dos cifras cambiadas"), t("Marta finds out on payday.", "Marta se entera el día del pago."), "attention"], "marta",
        t("*Forty-six* of these *every week*. My eyes hurt.", "*Cuarenta y seis* como este *cada semana*. Me duelen los ojos.")),
      after: scene([t("Delivery note", "Albarán"), t("scanned at 9:02", "escaneado a las 9:02"), "document"],
        [t("Read and compared with the order", "Leído y comparado con el pedido"), [t("Order number", "Pedido"), "PO-4417", "success"], [t("Lines that match", "Líneas que coinciden"), t("6 of 7", "6 de 7"), "success"], [t("Hard to read", "Difícil de leer"), t("1 quantity", "1 cantidad"), "attention"]],
        [t("One number to check", "Un número por comprobar"), t("The scan opens beside it.", "El escaneo se abre al lado."), "success"], "marta",
        t("Is that *a 1 or a 7*?", "*¿Eso es un 1 o un 7*?")),
    },
    "spreadsheet-few-people": {
      second: "/services/custom-software",
      before: scene(["Sarah", t("ten minutes before a meeting", "diez minutos antes de una reunión"), "workflow"],
        ["Jobs_FINAL_v7.xlsx", [t("Tabs", "Pestañas"), "31", "info"], [t("People who understand it", "Personas que lo entienden"), "1", "attention"], [t("Where he is", "Dónde está"), t("On holiday", "De vacaciones"), "attention"]],
        [t("Sarah goes in without the figure", "Sarah entra sin la cifra"), t("Someone will send it later.", "Ya se la enviarán."), "attention"], "sarah",
        t("How many jobs are *still open*? *Don’t touch the yellow cells*.", "¿Cuántos trabajos siguen *abiertos*? *No toques las celdas amarillas*.")),
      after: scene(["Sarah", t("the same meeting", "la misma reunión"), "workflow"],
        [t("Open jobs", "Trabajos abiertos"), [t("Waiting for parts", "Esperando piezas"), "9", "attention"], [t("Waiting for us", "Esperándonos"), "4", "info"], [t("Counted from", "Contados desde"), t("13 job records", "13 partes"), "success"]],
        [t("She can open every one", "Puede abrirlos todos"), t("Nobody had to come back from holiday.", "Nadie ha tenido que volver de vacaciones."), "success"], "sarah",
        t("How many jobs are *still open*, and *why*?", "¿Cuántos trabajos siguen *abiertos* y *por qué*?")),
    },
    "know-how-in-heads": {
      second: "/solutions/training-skills",
      before: scene(["Tom", t("third call to Dave", "tercera llamada a Paco"), "layers"],
        [t("Everything we know about press 2", "Todo lo que sabemos de la prensa 2"), [t("In the manual", "En el manual"), t("Some of it", "Una parte"), "info"], [t("In a notebook", "En una libreta"), t("Some of it", "Una parte"), "attention"], [t("In Dave’s head", "En la cabeza de Paco"), t("The rest", "El resto"), "attention"]],
        [t("Dave retires in June", "Paco se jubila en junio"), t("Tom has started taking notes.", "Tom ha empezado a tomar notas."), "attention"], "john",
        t("*Dave isn’t answering*. He’s *the only one who knows*.", "*Paco no contesta*. Es *el único que lo sabe*.")),
      after: scene(["Tom", t("July, press 2", "julio, prensa 2"), "layers"],
        [t("From Dave’s own job notes", "De las notas del propio Paco"), [t("Same fault", "Mismo fallo"), t("3 times", "3 veces"), "info"], [t("What worked", "Lo que funcionó"), t("Bleed the valve", "Purgar la válvula"), "success"], [t("Written", "Escrito"), t("12 February", "12 de febrero"), "info"]],
        [t("Fixed before the coffee went cold", "Arreglado antes de enfriarse el café"), t("Dave is fishing.", "Paco está pescando."), "success"], "john",
        t("What did *Dave* do when *press 2 lost pressure*?", "¿Qué hacía *Paco* cuando *la prensa 2 perdía presión*?")),
    },
    "forms-not-filled": {
      second: "/solutions/quality-management",
      before: scene([t("Weekly checklist", "Lista semanal"), t("found in a van", "encontrada en una furgoneta"), "document"],
        [t("What’s missing", "Lo que falta"), [t("Date", "Fecha"), "?", "attention"], [t("Machine", "Máquina"), t("“the big one”", "«la grande»"), "attention"], [t("Signature", "Firma"), t("Coffee", "Café"), "attention"]],
        [t("The audit is on Thursday", "La auditoría es el jueves"), t("Someone will have to guess.", "Alguien tendrá que adivinar."), "attention"], "john",
        t("I’ll *fill them all in* on *Friday*.", "*Los relleno todos* el *viernes*.")),
      after: scene(["John", t("beside the machine", "junto a la máquina"), "document"],
        [t("Filled in for him", "Relleno solo"), [t("Date and time", "Fecha y hora"), t("Monday, 7:42", "Lunes, 7:42"), "success"], [t("Machine", "Máquina"), "TR-200", "success"], [t("Left for John", "Le queda a John"), t("2 answers", "2 respuestas"), "info"]],
        [t("Done before he walks away", "Hecho antes de irse"), t("With a photo.", "Y con foto."), "success"], "john",
        t("*Guards secure?* *No*. Took a photo.", "*¿Protecciones firmes?* *No*. Va una foto.")),
    },
    "invoice-mismatch": {
      second: "/solutions/purchasing",
      before: scene([t("Supplier invoice", "Factura de proveedor"), t("already paid", "ya pagada"), "document"],
        [t("Three weeks later", "Tres semanas después"), [t("Ordered", "Pedidas"), "20", "info"], [t("Delivered", "Entregadas"), "20", "info"], [t("Paid for", "Pagadas"), "24", "attention"]],
        [t("Now it’s your job to ask for it back", "Ahora te toca reclamarlo"), t("They promise a credit note.", "Prometen un abono."), "attention"], "marta",
        t("It *looked fine*. There were *sixty more to check*.", "*Parecía correcta*. Quedaban *sesenta por revisar*.")),
      after: scene([t("Supplier invoice", "Factura de proveedor"), t("before payment", "antes de pagar"), "document"],
        [t("Compared with order PO-3318", "Comparada con el pedido PO-3318"), [t("Ordered", "Pedidas"), "20", "success"], [t("Delivered", "Entregadas"), "20", "success"], [t("Billed", "Facturadas"), "24", "attention"]],
        [t("On hold until they answer", "Retenida hasta que respondan"), t("The other 37 moved on.", "Las otras 37 siguieron."), "attention"], "marta",
        t("You’ve billed *24 lights*. We *received 20*.", "Habéis facturado *24 luminarias*. *Recibimos 20*.")),
    },
    "chasing-suppliers": {
      second: "/solutions/contractor-portal",
      before: scene(["Tom", t("fourth email", "cuarto correo"), "mail"],
        [t("Certificate for Corvex Steel", "Certificado de Corvex Steel"), [t("Asked", "Pedido"), t("4 times", "4 veces"), "attention"], [t("Received", "Recibido"), t("The wrong one", "El que no era"), "attention"], [t("Material", "Material"), t("In quarantine", "En cuarentena"), "attention"]],
        [t("The steel is here. Nobody can use it.", "El acero está aquí. Nadie puede usarlo."), t("Production is waiting too.", "Producción también espera."), "attention"], "john",
        t("*Following up again*… could you *resend the certificate*?", "*Insisto de nuevo*… ¿podéis *reenviar el certificado*?")),
      after: scene(["Corvex Steel", t("their own list", "su propia lista"), "mail"],
        [t("What you still need from them", "Lo que falta por su parte"), [t("Insurance", "Seguro"), t("Valid to May", "Válido hasta mayo"), "success"], ["ISO 9001", t("Valid", "Válido"), "success"], [t("Material certificate", "Certificado de material"), t("Uploaded today", "Subido hoy"), "success"]],
        [t("Tom releases the steel", "Tom libera el acero"), t("He hasn’t written a single email.", "No ha escrito ni un correo."), "success"], "john",
        t("We can see *what’s missing*. *Uploading it now*.", "Vemos *lo que falta*. *Lo subimos ahora*.")),
    },
    "slow-quotes": {
      second: "/solutions/email-automation",
      before: scene(["Anna", t("Thursday, second request", "jueves, segunda solicitud"), "mail"],
        [t("Where her quote is", "Dónde está su oferta"), [t("Arrived", "Llegó"), t("Monday", "El lunes"), "info"], [t("Time spent on it", "Tiempo dedicado"), "25 min", "info"], [t("Time waiting", "Tiempo esperando"), t("3 days", "3 días"), "attention"]],
        [t("Anna has three other suppliers", "Anna tiene otros tres proveedores"), t("One of them replied on Tuesday.", "Uno respondió el martes."), "attention"], "matt",
        t("*Any news* on that price? I *need to order this week*.", "*¿Se sabe algo* del precio? *Tengo que pedir esta semana*.")),
      after: scene(["Anna", t("Monday, 9:12 am", "lunes, 9:12"), "mail"],
        [t("Draft ready at 9:14", "Borrador listo a las 9:14"), [t("Item found", "Artículo"), "BV-SS-50", "success"], [t("Her price", "Su precio"), t("List less 12%", "Tarifa menos 12 %"), "success"], [t("Delivery date", "Entrega"), t("Matt to confirm", "La confirma Matt"), "attention"]],
        [t("Sent before ten", "Enviada antes de las diez"), t("Matt read every line first.", "Matt leyó antes cada línea."), "success"], "matt",
        t("We need *40 ball valves, DN50*. *Best price*?", "Necesitamos *40 válvulas de bola DN50*. *¿Mejor precio*?")),
    },
    "machine-stops": {
      second: "/industries/equipment-maintenance",
      before: scene([t("Line 3", "Línea 3"), t("Tuesday, 10:40", "martes, 10:40"), "layers"],
        [t("The last hour, looking back", "La última hora, mirando atrás"), ["9:40", t("Normal", "Normal"), "success"], ["10:05", t("Warmer than usual", "Más caliente"), "attention"], ["10:40", t("Stopped", "Parada"), "attention"]],
        [t("The warning was there for 35 minutes", "El aviso estuvo ahí 35 minutos"), t("Nobody was looking.", "Nadie estaba mirando."), "attention"], "matt",
        t("It’s *just stopped*. It was *fine a minute ago*.", "*Se acaba de parar*. *Hace un minuto iba bien*.")),
      after: scene([t("Line 3", "Línea 3"), t("Tuesday, 10:05", "martes, 10:05"), "layers"],
        [t("Bearing temperature", "Temperatura del rodamiento"), [t("Now", "Ahora"), "78 °C", "attention"], [t("Normal, up to", "Normal, hasta"), "70 °C", "info"], [t("Told", "Avisado"), "John", "success"]],
        [t("John slows it down and has a look", "John baja el ritmo y la revisa"), t("The planned stop is at noon.", "La parada será a mediodía."), "success"], "john",
        t("*Line 3 is running hot*. Can you *take a look*?", "*La línea 3 se calienta*. *¿Puedes mirarla*?")),
    },
  };
}

export function ProblemPage({ lang = "en", theme, id }: PageProps & { id: ProblemPageId }) {
  const t = translator(lang);
  const guide = inPortuguese(lang, problemGuides[lang][id]);
  const copy = inPortuguese(lang, getProblemCopy(lang, id));
  const { before, after, second } = moments(lang)[id];
  const link = (path: string) => ({ label: pageName(lang, path), href: siteRoute(lang, path) });
  return (
    <PageFrame lang={lang} theme={theme} page="problems" path={`/problems/${id}`}>
      <Hero variant="wide" tone="dark" title={copy.heading} description={pageSeo(lang, `/problems/${id}`).description}
        actions={heroActions(lang, { label: t("What to do about it", "Qué puedes hacer"), href: "#fix" })}
        visual={<StoryScene large story={before} />} />
      <PageSection title={guide.diagnosticHeading} description={copy.signs}>
        <ul className="pg-signs">
          {guide.diagnostic.map(([label, what, cost]) => <li key={label}><h3>{label}</h3><p>{what}</p><p className="pg-cost">{cost}</p></li>)}
        </ul>
      </PageSection>
      <FeatureShowcase id="fix" tone="tint" reverse title={copy.fix.title} description={copy.fix.text}
        visual={<StoryScene story={after} />} actions={[link(problemSolution(id)), link(second)]} />
      <ProcessSteps title={t("Three things to do first.", "Tres cosas que hacer primero.")} items={copy.steps.map(([title, description]) => ({ title, description }))} />
      <section className="psds-section" data-tone="tint" aria-label={copy.measure.title}>
        <div className="psds-shell pg-measure"><h2>{copy.measure.title}</h2><p>{copy.measure.text}</p></div>
      </section>
      <Statement lang={lang} title={t("Bring us one real example.", "Tráenos un ejemplo real.")} accent={t("We’ll go through it together.", "Lo vemos juntos.")} />
      <FAQSection id="faq" layout="centered" tone="tint" title={t("Frequently asked questions", "Preguntas frecuentes")} items={guide.questions} />
    </PageFrame>
  );
}
