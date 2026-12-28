/** Candidate marketing content, independent of Storybook. Reuse these objects on
 * the real website after approval. Links are preview anchors for now. */
import { illustration } from "./illustration-content";
import type { IllustrationScene } from "./product-illustration";
import { copy, type Lang } from "./examples";
import type { Action, CardItem, ShowcaseTab } from "./sections";

export function marketingContent(lang: Lang) {
  const es = lang === "es";
  const c = copy(lang);
  const contact: Action = {
    label: es ? "Cuéntanos tu caso" : "Tell us about your process",
    href: "#contact",
  };
  const explore: Action = {
    label: es
      ? "Explorar automatización de ofertas"
      : "Explore quotation automation",
    href: "#demo",
  };
  const quote = {
    title: es
      ? "Prepara ofertas más rápido y gana más oportunidades."
      : "Send quotations faster and win more business.",
    description: es
      ? "Convierte las solicitudes de tus clientes en ofertas listas para revisar. La IA identifica productos, comprueba precios y prepara el borrador para que tu equipo se centre en vender."
      : "Turn incoming customer enquiries into ready-to-review quotations. AI identifies products, checks prices and prepares the quote, so your team can focus on selling.",
    illustration: illustration("quotation", lang),
    actions: [explore],
  };
  const tabs: ShowcaseTab[] = [
    { label: es ? "Ventas" : "Sales", ...quote },
    ...c.tabs.slice(1).map((tab, i) => ({
      ...tab,
      image: undefined,
      illustration: illustration(
        (["invoice", "quality", "production", "paperwork"] as const)[i],
        lang,
      ),
      actions: [
        { label: es ? "Ver solución" : "Explore solution", href: "#demo" },
      ],
    })),
  ];
  const contextualTabs: ShowcaseTab[] = [
    {
      ...tabs[3],
      label: es ? "Responsables de producción" : "Production managers",
      photo: {
        src: "/images/demo-john.webp",
        alt: es
          ? "Responsable de producción con tableta en el taller"
          : "Production manager with a tablet on the shop floor",
      },
    },
    {
      ...tabs[2],
      label: es ? "Responsables de calidad" : "Quality managers",
      photo: {
        src: "/images/demo-maria.webp",
        alt: es
          ? "Técnica comprobando información en una tableta"
          : "Quality technician reviewing information on a tablet",
      },
    },
    {
      ...tabs[4],
      label: es ? "Equipos de operaciones" : "Operations teams",
      photo: {
        src: "/images/warehouse-manager.webp",
        alt: es
          ? "Responsable de almacén con formulario en papel"
          : "Warehouse manager with a paper form",
      },
    },
  ];
  const modeRows = es
    ? [
        {
          heading: "Tu equipo configura",
          rows: [
            { label: "Formularios", value: "Tu equipo" },
            { label: "Reglas y flujos", value: "Tu equipo" },
          ],
          outcome: "Tú marcas el ritmo",
          detail: "Control de la configuración.",
        },
        {
          heading: "Configuración compartida",
          rows: [
            { label: "Tu proceso", value: "Tu equipo" },
            { label: "Orientación", value: "ProcessSpark" },
          ],
          outcome: "Avanzamos juntos",
          detail: "Apoyo durante la configuración.",
        },
        {
          heading: "Implantación gestionada",
          rows: [
            { label: "Diseño y configuración", value: "ProcessSpark" },
            { label: "Validación", value: "Tu equipo" },
          ],
          outcome: "Nos ocupamos de la técnica",
          detail: "Con tu participación en la validación.",
        },
      ]
    : [
        {
          heading: "Your team configures",
          rows: [
            { label: "Forms", value: "Your team" },
            { label: "Rules and workflows", value: "Your team" },
          ],
          outcome: "Work at your own pace",
          detail: "You control the configuration.",
        },
        {
          heading: "Configure together",
          rows: [
            { label: "Your process", value: "Your team" },
            { label: "Guidance", value: "ProcessSpark" },
          ],
          outcome: "Build with our support",
          detail: "Guidance as you configure.",
        },
        {
          heading: "Managed implementation",
          rows: [
            { label: "Design and setup", value: "ProcessSpark" },
            { label: "Validation", value: "Your team" },
          ],
          outcome: "We handle the technical work",
          detail: "Your team validates the result.",
        },
      ];
  const modes = c.implementation.map((mode, i): CardItem => {
    const m = modeRows[i];
    const scene: IllustrationScene = {
      title: mode.title,
      source: { label: "", value: "", icon: "workflow" },
      panel: { title: m.heading, rows: m.rows },
      outcome: { title: m.outcome, description: m.detail, status: "neutral" },
      caption: es ? "Ejemplo de modalidad" : "Implementation model example",
    };
    return { ...mode, illustration: scene };
  });
  return {
    quote,
    contact,
    tabs,
    contextualTabs,
    modes,
    tabsTitle: es
      ? "Simplifica el trabajo de toda tu empresa."
      : "Simplify work across your business.",
    rolesTitle: es
      ? "Ayuda a cada equipo a centrarse en lo importante."
      : "Help each team focus on the work that matters.",
    implementationTitle: c.implementationTitle,
    invoice: {
      title: c.invoiceTitle,
      description: c.invoiceDescription,
      illustration: illustration("invoice", lang),
      items: es
        ? [
            {
              title: "Lectura automática",
              description: "Extrae los datos de la factura.",
            },
            {
              title: "Comprobación de importes",
              description: "Detecta discrepancias antes de aprobar.",
            },
            {
              title: "Revisión de incidencias",
              description: "Centra la atención en las excepciones.",
            },
            {
              title: "Flujos de aprobación",
              description: "Mantén el control de cada decisión.",
            },
          ]
        : [
            {
              title: "Automatic extraction",
              description: "Read the key information from invoices.",
            },
            {
              title: "Amount validation",
              description: "Flag discrepancies before approval.",
            },
            {
              title: "Exception review",
              description: "Focus your attention on what needs checking.",
            },
            {
              title: "Approval workflows",
              description: "Keep your team in control of decisions.",
            },
          ],
      actions: [contact],
    },
    banner: {
      title: es
        ? "Empieza por un proceso. Mejora el resto a tu ritmo."
        : "Start with one process. Improve the rest at your pace.",
      description: es
        ? "Muéstranos dónde pierde tiempo tu equipo. Identificamos qué pasos se pueden simplificar y cuáles deben seguir bajo control humano."
        : "Show us where your team loses time. We’ll help identify what can be simplified and what should remain under human control.",
      illustration: illustration("paperwork", lang),
      actions: [contact],
    },
    grid: {
      title: es ? "¿Qué podemos automatizar?" : "What can we automate?",
      items: c.useCases.map((item) => ({
        ...item,
        link: {
          label: es ? "Ver solución" : "Explore solution",
          href: "#demo",
        },
      })),
    },
  };
}
