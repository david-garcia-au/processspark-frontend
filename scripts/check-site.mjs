// Crawls a running build and fails if a menu entry is duplicated, a link is
// broken, or a page is missing what search engines need.
// Usage: npm run build && npm start, then: npm run check:site [http://localhost:3000]
const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const problems = [];
const pages = new Map();

const decode = (text) => text.replace(/&#x27;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, "&");
const all = (html, pattern) => [...html.matchAll(pattern)].map((match) => decode(match[1]));
const normal = (href) => {
  const url = new URL(href, base);
  if (url.hostname === "www.processspark.com") return url.pathname;
  return url.origin === base ? url.pathname : undefined;
};

async function load(path) {
  if (pages.has(path)) return pages.get(path);
  const response = await fetch(base + path, { redirect: "manual" });
  const type = response.headers.get("content-type") ?? "";
  const page = { status: response.status, html: type.includes("html") ? await response.text() : undefined };
  pages.set(path, page);
  return page;
}

const languages = ["en", "en-us", "es", "es-mx", "pt-br"];
const homes = languages.map((lang) => `/${lang}`);
for (const lang of languages) {
  const { html } = await load(`/${lang}`);
  const header = html.slice(html.indexOf("data-site-nav"), html.indexOf("</header>"));
  const seen = new Map();
  for (const [, href, label] of header.matchAll(/<a[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gs)) {
    const text = decode(label.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim());
    const path = normal(href.split("#")[0] || `/${lang}`);
    if (!path || homes.includes(path)) continue; // logo, language and contact button
    if (href.includes("#")) problems.push(`Menu (${lang}): "${text}" only jumps to a section: ${href}`);
    // The phone menu repeats the desktop one, so compare names, not copies.
    if (!seen.has(path)) seen.set(path, new Set());
    seen.get(path).add(text);
  }
  console.log(`\nMenu (${lang}): ${seen.size} pages`);
  for (const [path, names] of seen) {
    const { status } = await load(path);
    console.log(`  ${status}  ${path.padEnd(42)} ${[...names].join("  |  ")}`);
    if (names.size > 1) problems.push(`Menu (${lang}): ${path} is listed twice, as ${[...names].join(" and ")}`);
    if (status !== 200) problems.push(`Menu (${lang}): ${path} answers ${status}`);
  }
}

const queue = [...homes];
const visited = new Set();
const ids = new Map();
const anchors = [];
while (queue.length) {
  const path = queue.shift();
  if (visited.has(path)) continue;
  visited.add(path);
  const { status, html } = await load(path);
  if (status !== 200) problems.push(`${path} answers ${status}`);
  if (!html || status !== 200) continue;
  ids.set(path, new Set(all(html, /\sid="([^"]+)"/g)));
  for (const href of all(html, /<a[^>]*\shref="([^"]+)"/g)) {
    if (/^(mailto|tel):/.test(href)) continue;
    const target = href.startsWith("#") ? path : normal(href);
    if (!target) continue;
    const hash = href.split("#")[1];
    if (hash) anchors.push([path, target, hash]);
    queue.push(target);
  }
}
for (const [from, to, hash] of anchors) {
  if (hash === "top" || (to.endsWith("/demos") && to !== from)) continue; // demos open by name
  if (ids.has(to) && !ids.get(to).has(hash)) problems.push(`${from} links to a missing section: ${to}#${hash}`);
}

const sitemap = all(await (await fetch(`${base}/sitemap.xml`)).text(), /<loc>([^<]+)<\/loc>/g).map(normal);
const brazil = sitemap.filter(p => p === "/pt-br" || p.startsWith("/pt-br/"));
const english = sitemap.filter(p => p === "/en" || p.startsWith("/en/"));
for (const path of english) {
  if (!brazil.includes("/pt-br" + path.slice(3))) problems.push(path + ": no Portuguese counterpart");
}
for (const path of brazil) {
  const { html } = await load(path);
  if (!html?.includes('lang="pt-BR"') || (path !== "/pt-br/privacy" && !html.includes("Solicitar uma conversa")) || !html.includes("pt_BR"))
    problems.push(path + ": check Portuguese metadata and contact form");
}
// Ad landing pages are translated too, but remain outside the organic sitemap.
const adsBR = ["contractor-portal", "customer-portal", "digitise-paperwork", "employee-service-desk",
  "estimating-bids", "invoice-bookkeeping", "quotes-rfqs", "sensors-iot", "supplier-portal",
  "talk-to-your-data", "talk-to-your-documents"].map(id => "/pt-br/lp/" + id);
// Ignore copy length and generated IDs. Check section order, heading levels,
// form placement and illustration components against the global template.
function layoutSignature(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] ?? "";
  return [...main.matchAll(/<(section|article|h[123]|form|img)\b([^>]*)>/gi)]
    .map(([, tag, attrs]) => tag + ":" + (attrs.match(/class="([^"]*)"/)?.[1] ?? "")).join("|");
}
const sharedBrazil = new Set(["", "/industries", "/services", "/privacy", "/demos", "/solutions/quality-management"]);
for (const suffix of sharedBrazil) {
  const original = layoutSignature((await load("/en" + suffix)).html ?? "");
  const translated = layoutSignature((await load("/pt-br" + suffix)).html ?? "");
  if (!original || original !== translated) problems.push("/pt-br" + suffix + ": template differs from English");
}
for (const path of [...brazil, ...adsBR]) {
  const { status, html } = await load(path);
  if (status !== 200 || !html?.includes('lang="pt-BR"')) {
    problems.push(path + ": missing Portuguese version");
    continue;
  }
  if (adsBR.includes(path) && (sitemap.includes(path) ||
    !/<meta name="robots" content="[^"]*noindex/.test(html) ||
    !html.includes('rel="canonical" href="https://www.processspark.com' + path + '"')))
    problems.push(path + ": incorrect advertising metadata");
  const visible = html.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ");
  if (/\b(?:book a (?:free|call)|see it in action|your team|our team|let.s talk|learn more|start with one|the customer|en esta página|ver todas las|solicitar una|política de privacidad|enviar solicitud)\b/i.test(visible))
    problems.push(path + ": check untranslated text");
  if (!html.includes('href="/pt-br/privacy"') || html.includes('href="/downloads/processspark-overview.pdf"'))
    problems.push(path + ": check local privacy and download links");
}

const titles = new Map();
const descriptions = new Map();
const pairs = new Map();
for (const path of sitemap) {
  const { status, html } = await load(path);
  if (status !== 200) { problems.push(`Sitemap: ${path} answers ${status}`); continue; }
  if (!visited.has(path)) problems.push(`${path} is in the sitemap but nothing links to it`);
  const [title] = all(html, /<title>([^<]*)<\/title>/g);
  const [description = ""] = all(html, /<meta name="description" content="([^"]*)"/g);
  const [canonical = ""] = all(html, /<link rel="canonical" href="([^"]+)"/g);
  const h1 = all(html, /<h1([^>]*)>/g).length;
  if (title.length > 60) problems.push(`${path}: title has ${title.length} characters`);
  if (description.length < 70 || description.length > 160) problems.push(`${path}: description has ${description.length} characters`);
  if (h1 !== 1) problems.push(`${path}: ${h1} main headings`);
  if (normal(canonical) !== path) problems.push(`${path}: canonical is ${canonical}`);
  const versions = new Map([...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((match) => [match[1], normal(match[2])]));
  if (!versions.has("pt-BR")) problems.push(path + ": missing Portuguese alternate");
  if (path.startsWith("/pt-br") && /href="\/en\/privacy"/.test(html) && path !== "/pt-br/privacy")
    problems.push(path + ": English privacy link");
  if (versions.size < 3) problems.push(`${path}: language versions missing`);
  if (![...versions.values()].includes(path)) problems.push(`${path}: does not list itself as a version`);
  pairs.set(path, versions);
  for (const [map, value, name] of [[titles, title, "title"], [descriptions, description, "description"]]) {
    if (map.has(value)) problems.push(`${path} and ${map.get(value)} share a ${name}`);
    map.set(value, path);
  }
  for (const json of [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]) JSON.parse(json[1]);
}

// Versions must point at each other, or search engines ignore them.
for (const [path, versions] of pairs) for (const [code, target] of versions) {
  if (code !== "x-default" && ![...(pairs.get(target)?.values() ?? [])].includes(path)) problems.push(`${path} and ${target} do not point at each other`);
}

// Regional Spanish pages without distinct copy share the Spanish canonical.
const mexico = new Set(["", "/industries/equipment-maintenance", "/industries/manufacturing",
  "/solutions/quotes-rfqs", "/solutions/quality-management", "/solutions/training-skills", "/solutions/supplier-portal"]);
for (const path of sitemap.filter(p => p === "/es" || p.startsWith("/es/"))) {
  const suffix = path.slice(3);
  const regional = "/es-mx" + suffix;
  const { status, html } = await load(regional);
  if (status !== 200 || !html?.includes('lang="es-MX"')) {
    problems.push(regional + ": missing Mexican Spanish page");
    continue;
  }
  const expected = mexico.has(suffix) ? regional : path;
  const [canonical = ""] = all(html, /<link rel="canonical" href="([^"]+)"/g);
  if (normal(canonical) !== expected || pairs.has(regional) !== mexico.has(suffix))
    problems.push(regional + ": check Mexican canonical and sitemap");
  if (mexico.has(suffix)) {
    for (const prefix of ["/en", "/en-us", "/es", "/es-mx"]) {
      const links = pairs.get(prefix + suffix);
      if (links?.get("es-MX") !== regional || links?.get("es-ES") !== path)
        problems.push(prefix + suffix + ": incorrect Spanish alternates");
    }
  }
}

// Commercial pages have independent US copy. A missing usSeo entry would
// silently drop a page from both the sitemap and every locale's alternates.
for (const path of sitemap) {
  if (!/^\/en\/(platform|partners|industries|solutions|services|problems)(\/|$)/.test(path)) continue;
  const suffix = path.slice(3);
  const usPath = "/en-us" + suffix;
  const expected = { en: path, "en-US": usPath, "es-ES": "/es" + suffix, "x-default": path };
  for (const variant of new Set(Object.values(expected))) {
    if (!pairs.has(variant)) {
      problems.push(`${variant}: missing commercial page in sitemap`);
      continue;
    }
    for (const [code, target] of Object.entries(expected)) {
      if (pairs.get(variant).get(code) !== target) problems.push(`${variant}: expected ${code} alternate at ${target}`);
    }
  }
}

// Check rendered pages (including regional versions not in the sitemap).
// Keep code, identifiers and locale-independent URL slugs out of the checks.
const englishTerms = {
  en: /\b(?:SMBs?|partner program|galvanized)\b/gi,
  "en-us": /\b(?:SMEs?|programme|galvanised|expiry|new starters?|on holiday|pass mark|delivery dockets?|recognise|enquir(?:y|ies)|sit it and sign off the practical)\b/gi,
};
for (const path of visited) {
  const locale = path.split("/")[1];
  if (locale !== "en" && locale !== "en-us") continue;
  const { html, status } = await load(path);
  if (status !== 200 || !html) continue;
  const clean = html.replace(/<script(?![^>]*application\/ld\+json)[^>]*>.*?<\/script>|<style[^>]*>.*?<\/style>/gis, " ");
  const copy = [
    clean.replace(/<[^>]+>/g, " "),
    ...all(clean, /(?:content|alt|aria-label|placeholder)="([^"]*)"/g),
  ].join(" ").replace(/https?:\/\/[^\s"]+/g, "").replace(/\s+/g, " ");
  const found = new Set(copy.match(englishTerms[locale]) ?? []);
  if (found.size) problems.push(`${path}: check ${locale} wording: ${[...found].join(", ")}`);
}

// US pages: only those with their own copy compete in search, and none may
// keep wording Americans do not use.
const foreign = /A\$|\bGST\b|\bVAT\b|SWMS|\b\w*(?:igit|rgan|ptim|ecogn|riorit|tandard|ustom)is(?:e|ed|es|ing|ation)\b|\b(?:labour|colour|favour|catalogue|centre|metre|licence|cheque|enquir\w+|payslips?|judgement|harbour|cancelled|labelled|spanner|tyres?|lorry|fortnight|whilst|mum|tenders?|aluminium)\b|\b\d{1,2} (?:January|February|March|April|May|June|July|August|September|October|November|December)\b/gi;
const listed = new Set(sitemap);
let usPages = 0;
for (const path of visited) {
  if (path !== "/en-us" && !path.startsWith("/en-us/")) continue;
  const { status, html } = await load(path);
  if (status !== 200 || !html || path.endsWith("/privacy")) continue;
  usPages++;
  const [canonical = ""] = all(html, /<link rel="canonical" href="([^"]+)"/g);
  const expected = listed.has(path) ? path : path.replace("/en-us", "/en");
  if (normal(canonical) !== expected) problems.push(`${path}: search engines should use ${expected}, not ${canonical}`);
  const text = html.replace(/<(script|style)[^>]*>.*?<\/\1>/gs, " ").replace(/<[^>]+>/g, " ") + all(html, /<meta name="description" content="([^"]*)"/g).join(" ");
  const found = [...new Set((text.match(foreign) ?? []).map((word) => word.toLowerCase()))];
  if (found.length) problems.push(`${path}: not American: ${found.join(", ")}`);
}
console.log(`\nUS pages: ${usPages}, of which ${sitemap.filter((path) => path.startsWith("/en-us")).length} are offered to search engines.`);

console.log(`\nPages in sitemap: ${sitemap.length}. Addresses crawled: ${visited.size}.`);
console.log(problems.length ? `\n${problems.length} problems:\n- ${[...new Set(problems)].join("\n- ")}` : "\nNo problems found.");
process.exit(problems.length ? 1 : 0);
