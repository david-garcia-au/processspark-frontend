import type { HomepageContent } from "./homepage-content";
import type { MarketingPageData } from "./marketing-page-template";
import type { SolutionPageSpec } from "./solution-pages/kit";
import { toMX } from "@/lib/i18n/mx";

export function mxHome(shared: HomepageContent): HomepageContent {
  const page = toMX(shared);
  return {
    ...page,
    hero: { ...page.hero, title: "Cotiza más rápido y detecta errores antes de pagar.",
      description: "Automatiza procesos con IA para tu pyme en México. Convierte correos en cotizaciones, compara facturas con órdenes de compra y sigue la producción desde un solo lugar." },
    faq: { ...page.faq, items: [...page.faq.items, {
      question: "¿Puedo empezar con un solo proceso en mi empresa?",
      answer: "Sí. Por ejemplo, prueba con las solicitudes de cotización que llegan por correo. Compara los borradores con tus precios y decide cuándo incorporar las compras o la producción.",
    }] },
  };
}

export function mxQuoting(shared: MarketingPageData): MarketingPageData {
  const page = toMX(shared);
  return {
    ...page,
    hero: { ...page.hero, title: "Del correo a una cotización lista para revisar.",
      description: "Identifica las partidas de cada solicitud, aplica tu lista de precios y los descuentos del cliente. Tu equipo revisa la cotización antes de enviarla." },
    cta: { ...page.cta, title: "¿Cuánto tardas en cotizar?", accent: "Probemos con una solicitud real." },
    faq: { ...page.faq, items: [...page.faq.items, {
      question: "¿Qué pasa si una pieza no aparece en mi lista de precios?",
      answer: "Tu equipo revisa las partidas que no tienen un precio confirmado. Si fabricas una pieza sobre diseño, conviene estimar materiales y horas de trabajo antes de cotizar.",
    }] },
  };
}

type Local = { title: string; description: string; question: string; answer: string };
const pages: Record<string, Local> = {
  "/industries/equipment-maintenance": {
    title: "Cada orden de trabajo con su historial y sus fotos.",
    description: "Asigna el servicio al técnico, consulta las últimas reparaciones y completa el checklist desde el celular, junto al equipo.",
    question: "¿Cómo evito que el técnico vuelva a la oficina por los datos del equipo?",
    answer: "Relaciona cada orden con el equipo y su historial. Antes de la visita, el técnico puede consultar qué se reparó y revisar las instrucciones disponibles.",
  },
  "/solutions/quality-management": {
    title: "Del reporte de no conformidad al cierre verificado.",
    description: "Registra el defecto en planta, identifica el lote y asigna las acciones correctivas. Antes de cerrar el reporte, comprueba que la solución funcionó.",
    question: "¿Cómo documento una no conformidad detectada en la recepción de materiales?",
    answer: "Identifica al proveedor y el lote, adjunta fotos y registra qué piezas quedaron retenidas. Deja constancia de la decisión y del resultado de la verificación.",
  },
  "/solutions/training-skills": {
    title: "¿Quién puede operar esta máquina hoy?",
    description: "Consulta la matriz de habilidades de tu planta. Revisa la capacitación y los certificados vigentes antes de asignar cada estación.",
    question: "¿Qué pasa si un operador todavía necesita supervisión?",
    answer: "Define el nivel que exige la operación. Si el operador no lo alcanza, el sistema puede impedir que inicie ese trabajo desde la estación.",
  },
  "/solutions/supplier-portal": {
    title: "Revisa los documentos antes de comprar.",
    description: "Centraliza el alta de proveedores. Cada proveedor carga sus documentos en el portal y tu equipo revisa qué falta o está por vencer.",
    question: "¿Todos los proveedores tienen que entregar los mismos documentos?",
    answer: "No. Define los requisitos según la categoría. Por ejemplo, puedes solicitar un certificado de calidad a un fabricante y documentación distinta a un proveedor de servicios.",
  },
  "/industries/manufacturing": {
    title: "¿Qué detiene tu orden de producción?",
    description: "Consulta el avance en planta, identifica los materiales que faltan y revisa las inspecciones pendientes antes de comprometer una fecha de entrega.",
    question: "¿Cómo identifico qué productos llevan una pieza de un lote defectuoso?",
    answer: "Registra el lote de cada componente durante el ensamble. Si el proveedor reporta un problema, busca el lote para identificar las unidades que requieren revisión.",
  },
};

export function mxSolution(shared: SolutionPageSpec): SolutionPageSpec {
  const page = toMX(shared);
  const local = pages[page.path];
  if (!local) return page;
  const { title, description, question, answer } = local;
  return { ...page, hero: { ...page.hero, title, description }, faq: [...page.faq, { question, answer }] };
}
