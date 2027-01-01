// Mexican vocabulary for shared Spanish copy. Match whole words, including accents.
const vocabulary: Record<string, string> = {
  "pedidos de compra": "órdenes de compra", "pedido de compra": "orden de compra",
  "los pedidos de compra": "las órdenes de compra", "el pedido de compra": "la orden de compra",
  "un pedido de compra": "una orden de compra", "del pedido de compra": "de la orden de compra",
  "al pedido de compra": "a la orden de compra", "ofertas": "cotizaciones", "oferta": "cotización",
  "albarán": "documento de entrega", "albaranes": "documentos de entrega",
  "ordenadores": "equipos de cómputo", "ordenador": "equipo de cómputo",
  "móvil": "celular", "móviles": "celulares", "formación": "capacitación",
  "costes": "costos", "coste": "costo", "fichaje": "registro de asistencia",
  "fichajes": "registros de asistencia", "fichar": "registrar la asistencia",
  "monitorización": "monitoreo", "monitorizar": "monitorear", "plantilla de personal": "personal",
  "ofertas y presupuestos": "cotizaciones", "presupuestos y estimaciones": "cotizaciones y estimaciones",
  "software de presupuestos": "sistema de cotizaciones", "solicitud de presupuesto": "solicitud de cotización",
  "pedir presupuesto": "pedir una cotización", "presupuestos y licitaciones": "estimaciones y licitaciones",
  "presupuestar": "cotizar", "presupuestos a medida": "estimaciones a medida",
  "ofertaste": "cotizaste", "ofertado": "cotizado", "ofertó": "cotizó",
  "vuestro": "su", "vuestra": "su", "vosotros": "ustedes", "podéis": "pueden",
  "tenéis": "tienen", "mantenéis": "dan mantenimiento a", "habéis": "han", "confirmáis": "confirman",
  "sabéis": "saben", "compráis": "compran", "recibís": "reciben", "discutís": "discuten",
  "pedís": "piden", "enviadnos": "envíennos", "rogamos nos sirváis": "por favor envíen",
  "trabajáis con empresas de toda españa": "trabajan con empresas en México",
  "pedido de compra autorizado": "orden de compra autorizada",
  "un abono de": "una nota de crédito por", "presupuestos comerciales": "cotizaciones",
};
const pattern = new RegExp('(?<![\\p{L}\\d])(' + Object.keys(vocabulary).sort((a,b) => b.length-a.length).join('|') + ')(?![\\p{L}\\d])', 'giu');

export function mx(text: string): string {
  if (/^(?:https?:|mailto:|tel:|[/#])|^\S+\.(?:pdf|webp|png|jpg|svg)$/i.test(text)) return text;
  // Example documents only. Keep unit prices and recalculate the example totals.
  const example = text.replace("IVA (21 %)", "IVA (16 %)")
    .replace("1.374,91 €", "1.047,55 €").replace("7.922,11 €", "7.594,75 €")
    .replace("14.527,26 €", "13.926,96 €").replace("1.943,26 €", "1.862,96 €")
    .replace(/(\d[\d.]*(?:,\d{2})?)\s*€/g, (_, amount: string) => {
      const [whole, fraction] = amount.split(",");
      return "$" + whole.replaceAll(".", ",") + (fraction ? "." + fraction : "");
    });
  return example.replace(pattern, (word) => {
    const value = vocabulary[word.toLowerCase()];
    if (word === word.toUpperCase()) return value.toUpperCase();
    return word[0] === word[0].toUpperCase() ? value[0].toUpperCase() + value.slice(1) : value;
  });
}

export function toMX<T>(value: T): T {
  if (typeof value === "string") return mx(value) as T;
  if (Array.isArray(value)) return value.map(toMX) as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype && !("$$typeof" in value)) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, toMX(item)])) as T;
  }
  return value;
}
