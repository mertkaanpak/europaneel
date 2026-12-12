// Seitengenerator europaneel.de – erzeugt fertiges HTML (GitHub Pages liefert es 1:1 aus).
// Aufruf: node _build/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { ROOT, USED_ICONS, SPRITE_V, setCtx, renderDocument } from './lib.mjs';
import { SITE, REDIRECTS } from './site.config.mjs';

const t0 = Date.now();
const hash = (buf) => crypto.createHash('md5').update(buf).digest('hex').slice(0, 8);
const read = (p) => fs.readFileSync(path.join(ROOT, p));
// EP_OUT (nur Tests): schreibt alle erzeugten Dateien in einen anderen Ordner, z. B. _work/wa-aus, statt in das Projekt.
const ZIEL = process.env.EP_OUT ? path.resolve(process.env.EP_OUT) : ROOT;
const write = (p, s) => { fs.mkdirSync(path.dirname(path.join(ZIEL, p)), { recursive: true }); fs.writeFileSync(path.join(ZIEL, p), s); };
const outFile = (p) => (p.endsWith('/') ? p.slice(1) + 'index.html' : p.slice(1));

/* 0) CSS minifizieren (Quelle bleibt lesbar; ausgeliefert wird *.min.css) */
function minifyCss(css) {
  return css.replace(/\/\*[\s\S]*?\*\//g, '')   // Kommentare
    .replace(/\s+/g, ' ')                      // Leerraum zusammenfassen
    .replace(/\s*([{};,>])\s*/g, '$1')         // Leerzeichen an Trennzeichen (nicht an ':' – Nachfahren-Selektor!)
    .replace(/;}/g, '}').trim() + '\n';
}
for (const f of ['assets/css/site.css', 'assets/css/calc.css']) {
  const src = read(f).toString();
  write(f.replace(/\.css$/, '.min.css'), `/* (c) Europaneel GmbH – erzeugt aus ${path.basename(f)} */\n` + minifyCss(src));
}

/* 1) Asset-Versionen (Cache-Busting – GitHub Pages cacht fest 10 Minuten) */
const V = {};
for (const a of ['assets/css/site.min.css', 'assets/css/calc.min.css', 'assets/js/main.js', 'assets/js/calc.js', 'assets/js/konfig/app.js', 'assets/js/tools.js']) {
  if (fs.existsSync(path.join(ROOT, a))) V[a] = hash(read(a));
}

/* 2) Seiten laden & rendern */
const dir = path.join(ROOT, '_build/pages');
const files = fs.readdirSync(dir).filter((f) => f.endsWith('.mjs')).sort();
const pages = [];
for (const f of files) {
  const mod = await import(pathToFileURL(path.join(dir, f)).href);
  for (const page of [].concat(mod.default)) pages.push(page);
}
const rendered = [];
for (const page of pages) {
  const ctx = { page, preloads: [], faqItems: [], consent: false, crumbsDone: false, lightbox: false };
  setCtx(ctx);
  const main = await page.render();
  setCtx(null);
  rendered.push({ page, html: renderDocument(page, main, ctx, V) });
}

/* 3) Icon-Sprite aus tatsächlich verwendeten Icons */
const symbols = [...USED_ICONS].sort().map((name) => {
  const svg = fs.readFileSync(path.join(ROOT, '_build/icons', `${name}.svg`), 'utf8');
  const vb = (svg.match(/viewBox="([^"]+)"/) || [, '0 0 24 24'])[1];
  const inner = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/\s*\n\s*/g, '');
  const attrs = name === 'whatsapp' ? ' fill="currentColor" stroke="none"' : '';
  return `<symbol id="i-${name}" viewBox="${vb}"${attrs}>${inner}</symbol>`;
});
const sprite = `<svg xmlns="http://www.w3.org/2000/svg"><!-- Icons: Lucide (ISC, https://lucide.dev/license)${USED_ICONS.has('whatsapp') ? ' · WhatsApp-Logo: Simple Icons (CC0)' : ''} -->${symbols.join('')}</svg>\n`;
write('assets/icons.svg', sprite);
const spriteV = hash(sprite);

/* 4) Seiten schreiben */
// Content-Security-Policy als Meta-Element (GitHub Pages erlaubt keine eigenen Antwort-Header): Skripte nur von der eigenen
// Adresse, die wenigen Inline-Skripte sind über ihren SHA-256-Wert freigegeben (kein 'unsafe-inline', kein eval).
// Erlaubt bleiben nur die bereits eingebundenen Dienste: Formularversand (formsubmit.co), Google Maps nach Zustimmung,
// optional die Statistik, falls in site.config.mjs eine Mess-ID hinterlegt wird.
function mitCsp(html) {
  const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => `'sha256-${crypto.createHash('sha256').update(m[1], 'utf8').digest('base64')}'`);
  const ga = SITE.ga4 ? ' https://www.googletagmanager.com' : '';
  const csp = [
    "default-src 'self'",
    `script-src 'self'${hashes.length ? ' ' + [...new Set(hashes)].join(' ') : ''}${ga}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob:${SITE.ga4 ? ' https://*.google-analytics.com https://www.googletagmanager.com' : ''}`,
    "font-src 'self'",
    `connect-src 'self'${SITE.ga4 ? ' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com' : ''}`,
    'frame-src https://maps.google.com https://www.google.com',
    `form-action 'self' https://formsubmit.co ${SITE.url}`,
    "base-uri 'self'", "object-src 'none'", "worker-src 'self' blob:",
  ].join('; ');
  return html.replace('<meta charset="utf-8">', `<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${csp}">`);
}
const out = new Map();
for (const r of rendered) {
  const html = mitCsp(r.html.replaceAll(SPRITE_V, spriteV));
  const file = outFile(r.page.path);
  write(file, html);
  out.set(file, { ...r, html });
}

/* 5) Weiterleitungen (Meta-Refresh + Canonical) */
for (const rd of REDIRECTS) {
  const target = SITE.url + rd.to;
  write(rd.from, `<!DOCTYPE html>
<html lang="de"><head><meta charset="utf-8">
<title>Weitergeleitet: ${rd.title} | Europaneel</title>
<link rel="canonical" href="${target}">
<meta http-equiv="refresh" content="0; url=${rd.to}">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>location.replace(${JSON.stringify(rd.to)} + location.hash);</script>
</head><body><p>Diese Seite ist umgezogen: <a href="${rd.to}">${rd.title}</a></p></body></html>
`);
}

/* 6) Sitemap, robots.txt, Manifest, Jekyll-Konfiguration */
const indexable = pages.filter((p) => p.robots !== 'noindex' && p.sitemap !== false);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexable.map((p) => `  <url><loc>${SITE.url}${p.path}</loc><lastmod>${p.updated}</lastmod></url>`).join('\n')}
</urlset>
`);
// KI-Bots: Training komplett gesperrt; KI-Suche/Assistenten nur ohne Kalkulator und Programmcode
const AI_TRAINING = ['GPTBot', 'ClaudeBot', 'anthropic-ai', 'Claude-Web', 'CCBot', 'Google-Extended', 'Applebot-Extended', 'Bytespider',
  'meta-externalagent', 'FacebookBot', 'Diffbot', 'cohere-ai', 'cohere-training-data-crawler', 'AI2Bot', 'Ai2Bot-Dolma', 'Amazonbot',
  'Omgilibot', 'Timpibot', 'ImagesiftBot', 'img2dataset', 'PanguBot'];
const AI_SEARCH = ['OAI-SearchBot', 'ChatGPT-User', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'DuckAssistBot', 'MistralAI-User', 'YouBot'];
write('robots.txt', `# europaneel.de – Suchmaschinen sind willkommen.
# Nutzungsvorbehalt nach § 44b UrhG / Art. 4 Richtlinie (EU) 2019/790: Text- und Data-Mining,
# insbesondere das Training von KI-Systemen, ist nicht gestattet.

# KI-Training: kein Zugriff
${AI_TRAINING.map((a) => `User-agent: ${a}`).join('\n')}
Disallow: /

# KI-Suche und KI-Assistenten: Inhalte ja, Kalkulator und Programmcode nein
${AI_SEARCH.map((a) => `User-agent: ${a}`).join('\n')}
Disallow: /kalkulator.html
Disallow: /kalkulator
Disallow: /assets/js/

# Suchmaschinen (Google, Bing …)
User-agent: *
Allow: /

Sitemap: ${SITE.url}/sitemap.xml
`);
// llms.txt: kurze, sachliche Übersicht für KI-Assistenten (nur Fakten aus der Konfiguration, keine Versprechen).
// Abgestimmt mit robots.txt: Was dort für KI-Suche und KI-Assistenten gesperrt ist (Konfigurator), wird hier nicht als Seite gelistet.
const KI_GESPERRT = ['/kalkulator.html', '/kalkulator', '/assets/js/'];
write('llms.txt', `# ${SITE.legalName}

> Kühlzellen, Tiefkühlzellen, Kühlhausbau, Sandwichpaneele, Kühlraumtüren und Kälteaggregate für Gewerbekunden. Firmensitz mit Lager in ${SITE.address.zip} ${SITE.address.city} (${SITE.address.street}), Lieferung und Montage bundesweit. Kühlraumbau ${SITE.facts.years.value}.

Hinweise: Preise nennt die Website nur als unverbindlichen Netto-Richtpreis im Kühlzellen-Konfigurator (Paneele und Tür, bezogen auf 100 mm Paneelstärke). Kältetechnik, Lieferung, Montage und Zubehör werden angeboten. Verbindlich ist nur das schriftliche Angebot. Kontakt: ${SITE.phone.display}, ${SITE.email}, ${SITE.hours.text}. Nutzungsvorbehalt nach § 44b UrhG: kein Text- und Data-Mining, kein KI-Training.

## Seiten
${indexable.filter((p) => !KI_GESPERRT.some((g) => p.path.startsWith(g))).map((p) => `- [${p.title.replace(/ [|] Europaneel$/, '')}](${SITE.url}${p.path}): ${p.description}`).join('\n')}
`);
// Maschinenlesbarer TDM-Vorbehalt (W3C TDMRep)
write('.well-known/tdmrep.json', JSON.stringify([{ location: '/', 'tdm-reservation': 1 }], null, 2) + '\n');
write('site.webmanifest', JSON.stringify({
  name: 'Europaneel GmbH – Kühlzellen & Kühlraumbau', short_name: 'Europaneel', lang: 'de', start_url: '/', display: 'browser',
  background_color: '#ffffff', theme_color: '#16191f',
  icons: [{ src: '/assets/img/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: '/assets/img/icon-512.png', sizes: '512x512', type: 'image/png' }],
}, null, 2) + '\n');
write('_config.yml', `# GitHub Pages: Die Seiten sind fertiges HTML (erzeugt mit node _build/build.mjs).\n# Jekyll liefert nur aus. Interne Ordner werden nie veröffentlicht.\ninclude:\n  - .well-known\nexclude:\n  - _build\n  - _intern\n  - docs\n  - tests\n  - _work\n  - "*.md"\n  - package.json\n  - package-lock.json\n  - node_modules\n`);

/* 7) Qualitätsprüfung */
const errors = [], warns = [];
const titles = new Map(), descs = new Map();
const exists = (rel) => out.has(rel) || fs.existsSync(path.join(ROOT, rel)) || REDIRECTS.some((r) => r.from === rel);
const idsOf = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const [file, { page, html }] of out) {
  const tag = `[${page.path}]`;
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) errors.push(`${tag} ${h1}× <h1> (erwartet: genau 1)`);
  if (page.robots !== 'noindex') {
    if (titles.has(page.title)) errors.push(`${tag} doppelter Title (auch ${titles.get(page.title)})`); else titles.set(page.title, page.path);
    if (descs.has(page.description)) errors.push(`${tag} doppelte Description`); else descs.set(page.description, page.path);
    if (page.title.length > 65 || page.title.length < 25) warns.push(`${tag} Title-Länge ${page.title.length}`);
    if (page.description.length > 160 || page.description.length < 90) warns.push(`${tag} Description-Länge ${page.description.length}`);
    if (!html.includes('rel="canonical"')) errors.push(`${tag} kein Canonical`);
  }
  // Überschriften: keine übersprungene Ebene (h2 → h4), nur im Inhaltsbereich
  { const mainHtml = (html.match(/<main[\s\S]*?<\/main>/) || [''])[0]; let prev = 0;
    for (const m of mainHtml.matchAll(/<h([1-6])[\s>]/g)) { const l = +m[1]; if (prev && l > prev + 1) { warns.push(`${tag} Überschriften springen von h${prev} auf h${l}`); break; } prev = l; } }
  if (/[a-zäöüß] – [a-zäöüßA-ZÄÖÜ]/.test(html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<title>[\s\S]*?<\/title>/, '').replace(/(content|alt|aria-label|data-cap|data-alt|data-title)="[^"]*"/g, '')) && !['/impressum/', '/agb/', '/datenschutz/'].includes(page.path)) warns.push(`${tag} Gedankenstrich im Fließtext`);
  if (/[Rr]ampe|Anfahrschutz/.test(html)) errors.push(`${tag} enthält „Rampe“ oder „Anfahrschutz“ (wird nicht angeboten)`);
  for (const bad of ['CONTENT_REQUIRED', 'TODO', 'lorem', 'undefined', 'NaN', '[object Object]']) if (html.includes(bad)) errors.push(`${tag} enthält „${bad}“`);
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\balt="/.test(m[0])) errors.push(`${tag} <img> ohne alt`);
    if (!/\bwidth="/.test(m[0]) || !/\bheight="/.test(m[0])) errors.push(`${tag} <img> ohne width/height: ${m[0].slice(0, 80)}`);
  }
  const ids = idsOf(html);
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const u = m[1];
    if (u.startsWith('#')) { if (u.length > 1 && !ids.has(u.slice(1))) errors.push(`${tag} Anker fehlt: ${u}`); continue; }
    if (!u.startsWith('/') || u.startsWith('//')) continue;
    const [p, frag] = u.split('#'); const clean = p.split('?')[0];
    const rel = clean.endsWith('/') ? clean.slice(1) + 'index.html' : clean.slice(1);
    if (REDIRECTS.some((r) => r.from === rel)) errors.push(`${tag} interner Link auf weitergeleitete Adresse: ${u}`);
    if (clean.endsWith('/index.html') || clean === '/kontakt' || clean === '/kalkulator') errors.push(`${tag} interner Link auf Nebenform statt Hauptform: ${u}`);
    if (!exists(rel)) errors.push(`${tag} Ziel fehlt: ${u}`);
    else if (frag && out.has(rel) && !idsOf(out.get(rel).html).has(frag)) errors.push(`${tag} Anker fehlt auf Zielseite: ${u}`);
  }
  for (const m of html.matchAll(/(?:srcset|imagesrcset)="([^"]+)"/g)) for (const part of m[1].split(',')) {
    const u = part.trim().split(' ')[0]; if (u.startsWith('/') && !exists(u.slice(1))) errors.push(`${tag} Bild fehlt: ${u}`);
  }
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(m[1]); } catch (e) { errors.push(`${tag} JSON-LD ungültig: ${e.message}`); } }
}
// Interne Verlinkung: Jede Seite der Sitemap soll aus dem Inhaltsbereich (<main>) von mindestens drei anderen Seiten verlinkt sein.
const mainLinks = new Map();
for (const [, { page, html }] of out) {
  const main = (html.match(/<main[\s\S]*?<\/main>/) || [''])[0];
  mainLinks.set(page.path, new Set([...main.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/g)].map((m) => m[1])));
}
for (const p of indexable) {
  const n = [...mainLinks].filter(([from, set]) => from !== p.path && set.has(p.path)).length;
  if (n < 3) warns.push(`[${p.path}] nur ${n} Seite(n) verlinken aus dem Inhalt hierher (Ziel: mindestens 3)`);
}
// Sitemap: keine weitergeleiteten Adressen
for (const p of indexable) if (REDIRECTS.some((r) => '/' + r.from === p.path)) errors.push(`Sitemap enthält weitergeleitete Adresse: ${p.path}`);
for (const name of USED_ICONS) if (!fs.existsSync(path.join(ROOT, '_build/icons', `${name}.svg`))) errors.push(`Icon fehlt: ${name}`);

console.log(`Build: ${out.size} Seiten, ${REDIRECTS.length} Weiterleitungen, ${USED_ICONS.size} Icons, Sitemap ${indexable.length} URLs – ${Date.now() - t0} ms`);
if (warns.length) { console.log(`\nHinweise (${warns.length}):`); warns.forEach((w) => console.log('  · ' + w)); }
const uniq = [...new Set(errors)];
if (uniq.length) { console.log(`\nFEHLER (${uniq.length}):`); uniq.forEach((e) => console.log('  ✗ ' + e)); process.exitCode = 1; }
else console.log('\nPrüfung: keine Fehler ✓');
