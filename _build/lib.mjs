// Bausteine & Layout für den Seitengenerator.
// Seiten-Module importieren die Helfer und rufen sie in render() auf;
// der Build setzt vorher den aktuellen Seitenkontext (CUR).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, CTA, NAV, FOOTER } from './site.config.mjs';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const IMAGES = JSON.parse(fs.readFileSync(path.join(ROOT, '_build/images.json'), 'utf8'));
export const USED_ICONS = new Set();
export const SPRITE_V = '__SPRITE_V__';
let CUR = null;
export const setCtx = (c) => { CUR = c; };

export const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (h) => String(h).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const abs = (p) => SITE.url + p;

/* ---------------------------------------------------------------- Basis */
export function icon(name, cls = '') {
  USED_ICONS.add(name);
  return `<svg class="icon${cls ? ' ' + cls : ''}" aria-hidden="true" focusable="false"><use href="/assets/icons.svg?v=${SPRITE_V}#i-${name}"></use></svg>`;
}
const ARROW = () => icon('arrow-right', 'icon--arrow');

export function pic(slug, o = {}) {
  const m = IMAGES.photos[slug];
  if (!m) throw new Error(`Bild unbekannt: ${slug}`);
  const sizes = o.sizes || '(min-width: 1240px) 620px, (min-width: 1024px) 50vw, 100vw';
  const set = (ext) => m.widths.map((w) => `/assets/img/${slug}-${w}.${ext} ${w}w`).join(', ');
  const fallbackW = m.widths.includes(1200) ? 1200 : m.widths[m.widths.length - 1];
  const alt = o.alt ?? m.alt;
  if (o.eager && CUR) CUR.preloads.push(`<link rel="preload" as="image" type="image/avif" imagesrcset="${set('avif')}" imagesizes="${sizes}" fetchpriority="high">`);
  return `<picture><source type="image/avif" srcset="${set('avif')}" sizes="${sizes}"><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">`
    + `<img src="/assets/img/${slug}-${fallbackW}.webp" width="${m.width}" height="${m.height}" alt="${esc(alt)}"${o.eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async"${o.cls ? ` class="${o.cls}"` : ''}${o.pos ? ` style="object-position:${o.pos}"` : ''}></picture>`;
}
export const imgSrc = (slug, w = 1600) => {
  const m = IMAGES.photos[slug]; const width = m.widths.includes(w) ? w : m.widths[m.widths.length - 1];
  return `/assets/img/${slug}-${width}.webp`;
};
export const imgAlt = (slug) => IMAGES.photos[slug].alt;

export function fig(slug, o = {}) {
  const ratio = o.ratio || '43';
  const cap = o.cap ? `<figcaption>${o.n ? `<b>Abb. ${String(o.n).padStart(2, '0')}</b>` : ''}<span>${o.cap}</span></figcaption>` : '';
  return `<figure class="fig fig--${ratio}${o.cls ? ' ' + o.cls : ''}"${o.reveal ? ' data-reveal' : ''}><div class="fig__frame">${o.corners ? '<span class="corners" aria-hidden="true"></span>' : ''}<div class="fig__img">${pic(slug, o)}</div></div>${cap}</figure>`;
}

export function btn(label, href, o = {}) {
  const v = o.variant || 'primary';
  const ic = o.icon === false ? '' : (o.icon ? icon(o.icon) : ARROW());
  return `<a class="btn btn--${v}${o.size ? ' btn--' + o.size : ''}${o.block ? ' btn--block' : ''}" href="${href}"${o.attrs ? ' ' + o.attrs : ''}>${o.iconLeft ? icon(o.iconLeft) : ''}${label}${o.iconLeft ? '' : ic}</a>`;
}
export const linkArrow = (label, href) => `<a class="link-arrow" href="${href}">${label}${icon('arrow-right')}</a>`;

/* WhatsApp: zentral über SITE.whatsappAktiv schaltbar. Seiten verwenden nur diese Helfer.
   waLink(label?, { cls, fill }) → fertiger Link oder '' · waText(mit, ohne?) → Textvariante je Schalter */
export const WA = !!SITE.whatsappAktiv;
export const waLink = (label = 'WhatsApp', o = {}) => (WA ? `<a${o.cls ? ` class="${o.cls}"` : ''} href="${SITE.whatsapp}" target="_blank" rel="noopener"${o.aria ? ` aria-label="${esc(o.aria)}"` : ''}>${icon('whatsapp', 'icon--fill')}${label}</a>` : '');
export const waText = (mit, ohne = '') => (WA ? mit : ohne);
export const WA_HREF = WA ? SITE.whatsapp : ''; // Adresse für eigene Bausteine (Kontaktkarte), leer bei abgeschaltetem Schalter

/* CTA-System: ① konfigurieren · ② anfragen · ③ anrufen */
export function ctas(o = {}) {
  const parts = [];
  const p1 = btn(CTA.primary.label, o.primaryHref || CTA.primary.href, { variant: o.lead === 'secondary' ? (o.dark ? 'ghost-light' : 'outline') : 'primary', icon: o.lead === 'secondary' ? false : undefined });
  const p2 = btn(CTA.secondary.label, o.secondaryHref || CTA.secondary.href, { variant: o.lead === 'secondary' ? 'primary' : (o.dark ? 'ghost-light' : 'outline'), icon: o.lead === 'secondary' ? undefined : false });
  if (o.lead === 'secondary') { if (o.secondary !== false) parts.push(p2); if (o.primary !== false) parts.push(p1); }
  else { if (o.primary !== false) parts.push(p1); if (o.secondary !== false) parts.push(p2); }
  if (o.tel) parts.push(`<a class="tel-line" href="${SITE.phone.href}">${icon('phone')}${CTA.tertiary.label}: ${SITE.phone.display}</a>`);
  return `<div class="btn-row">${parts.join('')}</div>`;
}

export function secHead(o) {
  const t = o.tag || 'h2';
  const id = o.id ? ` id="${o.id}"` : '';
  return `<header class="sec-head${o.stack ? ' sec-head--stack' : ''}" data-reveal><div>${o.eyebrow ? `<p class="eyebrow">${o.eyebrow}</p>` : ''}<${t}${id}>${o.title}</${t}></div>${o.text ? `<p>${o.text}</p>` : ''}</header>`;
}

export const facts = (rows, cls = '') => `<dl class="facts ${cls}" data-reveal>${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
export const checks = (items) => `<ul class="checks">${items.map((t) => `<li>${icon('circle-check')}<span>${t}</span></li>`).join('')}</ul>`;
export const points = (items) => `<ol class="points">${items.map(([h, p]) => `<li><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol>`;
export const steps = (items) => `<ol class="steps" data-reveal>${items.map(([h, p]) => `<li><div><h3>${h}</h3><p>${p}</p></div></li>`).join('')}</ol>`;
export const note = (label, html, v = '', ic = 'info') => `<aside class="note${v ? ' note--' + v : ''}"><p class="note__label">${icon(ic)}${label}</p>${html.startsWith('<') ? html : `<p>${html}</p>`}</aside>`;
export const chip = (t, v = '') => `<span class="chip${v ? ' chip--' + v : ''}">${t}</span>`;

export function spec(rows, caption) {
  return `<table class="spec">${caption ? `<caption>${caption}</caption>` : ''}<tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join('')}</tbody></table>`;
}
/* Vergleichstabelle. Unter 600 px wird jede Zeile zu einer Karte (CSS), der Spaltenname steht dann über jedem Wert (data-l). */
export function cmp(head, rows, o = {}) {
  return `<div class="table-wrap table-wrap--karten"${o.label ? ` role="region" aria-label="${esc(o.label)}" tabindex="0"` : ''}><table class="cmp">${o.caption ? `<caption class="sr-only">${o.caption}</caption>` : ''}<thead><tr>${head.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr><th scope="row">${r[0]}</th>${r.slice(1).map((c, i) => `<td${strip(head[i + 1] || '') ? ` data-l="${esc(strip(head[i + 1]))}"` : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${o.note ? `<p class="table-note">${o.note}</p>` : ''}`;
}

/* FAQ – sichtbar als details/summary, automatisch als FAQPage-Schema */
export function faq(items, o = {}) {
  if (CUR && o.schema !== false) CUR.faqItems.push(...items);
  const name = o.name || 'faq';
  return `<div class="faq" data-reveal>${items.map((it) => `<details name="${name}"><summary>${it.q}${icon('plus')}</summary><div class="faq__a">${it.a.startsWith('<') ? it.a : `<p>${it.a}</p>`}</div></details>`).join('')}</div>`;
}

export function related(items, title = 'Weiterführend') {
  return `<nav class="related" aria-label="${esc(title)}">${items.map((r) => `<a href="${r.href}"><small>${r.tag}</small><b>${r.title}${icon('arrow-up-right')}</b>${r.text ? `<span>${r.text}</span>` : ''}</a>`).join('')}</nav>`;
}

export function ctaBand(o = {}) {
  const title = o.title || 'Ihre Kühlzelle: in wenigen Minuten zum Richtpreis.';
  const text = o.text || 'Konfigurieren Sie Maße, Boden und Tür online und sehen Sie sofort einen Netto-Richtpreis, ohne Registrierung. Oder schildern Sie uns Ihr Projekt, wir melden uns mit einem schriftlichen Angebot.';
  return `<section class="cta-band" aria-labelledby="cta-t" data-track-pos="cta-band" data-glow><div class="container cta-band__in"><div data-reveal><h2 id="cta-t">${title}</h2><p>${text}</p></div>`
    + `<div class="cta-band__act" data-reveal data-reveal-d="1">${o.lead === 'secondary'
      ? btn(CTA.secondary.label, o.secondaryHref || CTA.secondary.href, { variant: 'primary' }) + btn(CTA.primary.label, o.primaryHref || CTA.primary.href, { variant: 'ghost-light', icon: false })
      : btn(CTA.primary.label, o.primaryHref || CTA.primary.href, { variant: 'primary' }) + btn(CTA.secondary.label, o.secondaryHref || CTA.secondary.href, { variant: 'ghost-light', icon: false })}`
    + `<p class="cta-band__direct"><a href="${SITE.phone.href}">${icon('phone')}${SITE.phone.display}</a>${waLink('WhatsApp')}</p>`
    + `<p class="cta-band__hours">${SITE.hours.text} · Beratung für Gewerbekunden</p></div></div></section>`;
}

export function mobileContactBar(page = {}) {
  // Anrufen · (WhatsApp, nur bei eingeschaltetem Schalter) · Angebot · Konfigurator. Auf body.page-calc per CSS ausgeblendet (dort führt die Preisleiste).
  return `<nav class="mobile-contact" aria-label="Schneller Kontakt" data-track-pos="mobile-bar"><a href="${SITE.phone.href}" aria-label="Anrufen: ${SITE.phone.display}">${icon('phone')}<span>Anrufen</span></a>${page.noWa ? '' : waLink('', { cls: 'mobile-contact__wa', aria: 'Per WhatsApp schreiben' })}<a href="${CTA.secondary.href}">${icon('file-text')}<span>Angebot</span></a><a class="mobile-contact__main" href="${CTA.primary.href}">${icon('ruler-dimension-line')}<span>Konfigurieren</span></a></nav>`;
}

export function mapBlock(title = 'Standort der Europaneel GmbH in Bottrop') {
  if (CUR) CUR.consent = true;
  return `<div class="map-ph" data-consent-required data-src="${SITE.mapsEmbed}" data-title="${esc(title)}"><div>${icon('map')}<p>Die Karte wird von Google Maps geladen, aber erst nach Ihrer Zustimmung.</p>`
    + `<div class="btn-row" style="justify-content:center"><button class="btn btn--dark btn--sm" type="button" data-consent="all">Karte laden</button><a class="btn btn--outline btn--sm" href="${SITE.mapsLink}" target="_blank" rel="noopener">In Google Maps öffnen${icon('arrow-up-right')}</a></div></div></div>`;
}

export function heroCrumbs() {
  if (!CUR || !CUR.page) return '';
  CUR.crumbsDone = true;
  return renderCrumbs(CUR.page);
}

export function pageHero(o) {
  const crumbs = CUR && CUR.page ? renderCrumbs(CUR.page) : '';
  if (CUR) CUR.crumbsDone = true;
  const media = o.photo ? fig(o.photo, { n: 1, cap: o.cap, eager: true, corners: true, ratio: o.ratio || '43', pos: o.pos, alt: o.alt, sizes: '(min-width: 1240px) 620px, (min-width: 1024px) 50vw, 100vw' }) : (o.aside || '');
  return `<section class="phero blueprint" aria-labelledby="page-t">${crumbs}<div class="container"><div class="phero__grid${o.photo ? '' : o.aside ? ' phero__grid--aside' : ' phero__grid--text'}"><div>`
    + `${o.eyebrow ? `<p class="eyebrow">${o.eyebrow}</p>` : ''}<h1 id="page-t">${o.title}</h1>${o.lead ? `<p class="lead">${o.lead}</p>` : ''}`
    + `${o.ctas === false ? '' : ctas(o.ctas || {})}${o.after || ''}</div>${media}</div></div></section>`;
}

/* Ratgeber-Artikel: Fließtext + Inhaltsverzeichnis (h2 mit id) + Lesezeit */
export function readingTime(html) {
  return Math.max(1, Math.round(strip(html).split(' ').length / 200));
}
export function articleBody(html, o = {}) {
  const toc = [...html.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => [m[1], strip(m[2])]);
  return `<section class="sec--sm"><div class="container article">
<div class="prose" data-article>${html}</div>
<aside class="toc" aria-label="Inhaltsverzeichnis"><b>Inhalt</b><ol>${toc.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol>
${o.asideCta === false ? '' : `<a class="mega__tool toc__tool" href="${CTA.primary.href}"><span><span class="eyebrow">Online-Tool</span><b>${CTA.primary.tool}</b><small>Maße wählen, Netto-Richtpreis sofort sehen. Ohne Registrierung.</small></span><span class="link-arrow">${CTA.primary.label}${icon('arrow-right')}</span></a>`}</aside>
</div></section>`;
}

export const napHtml = () => `<address class="nap">${SITE.legalName}<br>${SITE.address.street}<br>${SITE.address.zip} ${SITE.address.city}, ${SITE.address.countryName}</address>`;

/* ------------------------------------------------- Bausteine Designsystem 3.0 */

/* Foto-Kachel: großes echtes Foto, Text auf dunklem Verlauf am Fuß.
   photoCard({ href, photo, title, tag?, text?, more?, frost?, pos?, sizes?, alt?, d? })
   frost: true = Frost-Blau als Akzent (nur Tiefkühl-Bezug) · d = Staffelung des Einblendens (1–4) */
export function photoCard(o) {
  return `<a class="pcard${o.frost ? ' pcard--frost' : ''}" href="${o.href}" data-reveal${o.d ? ` data-reveal-d="${o.d}"` : ''}><div class="pcard__img">${pic(o.photo, { sizes: o.sizes || '(min-width: 1024px) 33vw, 100vw', pos: o.pos, alt: o.alt })}</div>`
    + `<div class="pcard__body">${o.tag ? `<p class="pcard__tag">${o.tag}</p>` : ''}<h3>${o.title}</h3>${o.text ? `<p>${o.text}</p>` : ''}<span class="pcard__more">${o.more || `${o.title} ansehen`}${icon('arrow-right')}</span></div></a>`;
}

/* Bild-Text-Zeile für Produkt- und Leistungsabschnitte (Foto links oder rechts).
   feature({ photo, title, html, eyebrow?, id?, tag?='h3', flip?, cap?, n?, ratio?='43', pos?, sizes?, alt? })
   html = fertiger Inhalt unter der Überschrift (Absätze, chips(), checks(), Links) */
export function feature(o) {
  const t = o.tag || 'h3';
  return `<div class="feature${o.flip ? ' feature--flip' : ''}"><div class="feature__text" data-reveal>${o.eyebrow ? `<p class="eyebrow">${o.eyebrow}</p>` : ''}<${t}${o.id ? ` id="${o.id}"` : ''}>${o.title}</${t}>${o.html}</div>`
    + fig(o.photo, { n: o.n, cap: o.cap, ratio: o.ratio || '43', pos: o.pos, alt: o.alt, reveal: true, zoom: true, sizes: o.sizes || '(min-width: 1024px) 620px, 100vw' }) + `</div>`;
}

/* Kleine Karte mit Foto oben (Komponenten, Leistungen). mediaCard({ href, photo, title, text, more?, pos?, d? }) */
export function mediaCard(o) {
  return `<a class="mcard" href="${o.href}" data-reveal${o.d ? ` data-reveal-d="${o.d}"` : ''}><div class="mcard__img">${pic(o.photo, { sizes: o.sizes || '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw', pos: o.pos, alt: o.alt })}</div><div class="mcard__body"><h3>${o.title}</h3><p>${o.text}</p><span class="link-arrow">${o.more || 'Mehr erfahren'}${icon('arrow-right')}</span></div></a>`;
}

/* Maß-Chips, z. B. Paneelstärken. chipRow(['40 mm', …], 'Beschriftung für Screenreader') */
export const chipRow = (items, label) => `<ul class="chip-row"${label ? ` aria-label="${esc(label)}"` : ''}>${items.map((t) => `<li class="tnum">${t}</li>`).join('')}</ul>`;

/* Kennzahlen-Leiste: zeigt ausschließlich bestätigte Werte aus SITE.facts (confirmed: true).
   factBar({ dark? }) · Zählanimation nur für „1.000+“ (data-count), alles andere steht sofort */
export function factBar(o = {}) {
  const F = SITE.facts, ok = (k) => F[k] && F[k].confirmed;
  const rows = [
    ok('years') && ['Erfahrung', `Kühlraumbau <b>${F.years.value}</b>`],
    ok('installed') && ['Montiert', `<b data-count="1000" data-suffix="+">${F.installed.value}</b> Kühlzellen`],
    ok('delivery') && ['Lieferung &amp; Montage', `in der Regel <b>1–2</b> Wochen`],
    ok('area') && ['Einsatzgebiet', `<b>${F.area.value}</b>`],
  ].filter(Boolean);
  return `<dl class="proof${o.dark === false ? ' proof--light' : ''}" aria-label="Eckdaten">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
}

/* Konfigurator-Vorschau: zwei Regler (Länge, Breite) und Kühlen/Tiefkühlen verändern eine isometrische
   SVG-Zelle mit Maßlinien; der Button führt mit den gewählten Maßen per Deep-Link in den Konfigurator.
   Ohne JavaScript: statische Grafik und Link. Kein Preis, keine Berechnung außer Grundfläche (L × B).
   konfigPreview({ L?=3, B?=2.5, typ?='normal'|'tief' }) · je Seite höchstens einmal verwenden */
const kpGeom = function (L, B) {
  var H = 2.3, c = 0.866, s = Math.min(70, 440 / ((L + B) * c), 262 / ((L + B) * 0.5 + H));
  var ox = 280 - (L - B) * c * s / 2, oy = 172 + H * s / 2 - (L + B) * s / 4;
  var P = function (p) { return (ox + (p[0] - p[1]) * c * s).toFixed(1) + ',' + (oy + (p[0] + p[1]) * 0.5 * s - (p[2] || 0) * s).toFixed(1); };
  var poly = function (a) { return a.map(P).join(' '); };
  var seg = function (a, b) { return 'M' + P(a) + 'L' + P(b); };
  var i, g = '', o = 0.5, x = Math.min(Math.max(0.4, L / 2 - 0.45), L - 1.3), X = Math.ceil(L) + 1, Y = Math.ceil(B) + 1;
  for (i = -1; i <= X; i++) g += seg([i, -1], [i, Y]);
  for (i = -1; i <= Y; i++) g += seg([-1, i], [X, i]);
  return {
    grid: { d: g },
    sh: { points: poly([[0.25, B], [L + 0.25, B + 0.5], [L + 0.5, B + 0.25], [L, 0.25]]) },
    l: { points: poly([[0, B], [L, B], [L, B, H], [0, B, H]]) },
    r: { points: poly([[L, 0], [L, B], [L, B, H], [L, 0, H]]) },
    t: { points: poly([[0, 0, H], [L, 0, H], [L, B, H], [0, B, H]]) },
    fl: { d: seg([0, B, 0.12], [L, B, 0.12]) + seg([L, B, 0.12], [L, 0, 0.12]) },
    door: { points: poly([[x, B], [x + 0.9, B], [x + 0.9, B, 1.95], [x, B, 1.95]]) },
    dh: { d: seg([x + 0.76, B, 0.95], [x + 0.76, B, 1.2]) },
    dim: { d: seg([0, B + o], [L, B + o]) + seg([0, B + 0.12], [0, B + o + 0.18]) + seg([L, B + 0.12], [L, B + o + 0.18]) + seg([L + o, 0], [L + o, B]) + seg([L + 0.12, 0], [L + o + 0.18, 0]) + seg([L + 0.12, B], [L + o + 0.18, B]) },
    tl: { transform: 'translate(' + P([L / 2, B + o + 0.42]) + ') rotate(30)' },
    tb: { transform: 'translate(' + P([L + o + 0.42, B / 2]) + ') rotate(-30)' }
  };
};
const kpClient = function (G) {
  var r = document.currentScript.parentNode, q = function (s) { return r.querySelector(s); };
  var f = function (n) { return n.toFixed(1).replace('.', ','); };
  var upd = function () {
    var L = +q('[name=kpL]').value, B = +q('[name=kpB]').value, tk = q('[name=kpT]:checked').value === 'tief', g = G(L, B), k, a, e;
    for (k in g) { e = q('[data-k=' + k + ']'); for (a in g[k]) e.setAttribute(a, g[k][a]); }
    q('[data-k=tl]').textContent = f(L) + ' m'; q('[data-k=tb]').textContent = f(B) + ' m';
    q('[data-o=L]').textContent = f(L) + ' m'; q('[data-o=B]').textContent = f(B) + ' m';
    q('[data-o=A]').textContent = (L * B).toFixed(2).replace('.', ',') + ' m²';
    r.classList.toggle('kp--tk', tk);
    q('[data-kp-go]').href = '/kalkulator.html?typ=' + (tk ? 'tief' : 'normal') + '&L=' + L + '&B=' + B;
  };
  r.addEventListener('input', upd); upd();
};
export function konfigPreview(o = {}) {
  const L = o.L || 3, B = o.B || 2.5, tk = o.typ === 'tief', g = kpGeom(L, B);
  const at = (k) => Object.entries(g[k]).map(([a, v]) => `${a}="${v}"`).join(' ');
  const de = (n) => n.toFixed(1).replace('.', ',');
  const range = (name, key, label, val, min, max) => `<div class="kp__field"><label for="kp-${key}">${label}<output data-o="${key}" for="kp-${key}" class="tnum">${de(val)} m</output></label><input class="kp__range" id="kp-${key}" name="${name}" type="range" min="${min}" max="${max}" step="0.1" value="${val}"></div>`;
  return `<div class="kp${tk ? ' kp--tk' : ''}" data-track-pos="konfig-vorschau">
<figure class="kp__stage"><svg class="kp__svg" viewBox="0 0 560 380" role="img" aria-label="Schematische Darstellung einer Kühlzelle mit Maßlinien für Länge und Breite"><path class="kp-grid" data-k="grid" ${at('grid')}/><polygon class="kp-sh" data-k="sh" ${at('sh')}/><polygon class="kp-f kp-f--l" data-k="l" ${at('l')}/><polygon class="kp-f kp-f--r" data-k="r" ${at('r')}/><polygon class="kp-f kp-f--t" data-k="t" ${at('t')}/><path class="kp-fl" data-k="fl" ${at('fl')}/><polygon class="kp-door" data-k="door" ${at('door')}/><path class="kp-dh" data-k="dh" ${at('dh')}/><path class="kp-dim" data-k="dim" ${at('dim')}/><text class="kp-txt" data-k="tl" ${at('tl')}>${de(L)} m</text><text class="kp-txt" data-k="tb" ${at('tb')}>${de(B)} m</text></svg>
<figcaption><span>Schematische Darstellung, Raster 1 m</span><span class="kp__tkn">Tiefkühlzelle: mit isoliertem Boden</span></figcaption></figure>
<div class="kp__panel"><fieldset class="kp__seg"><legend class="sr-only">Kühlart</legend><label><input type="radio" name="kpT" value="normal"${tk ? '' : ' checked'}><span>${icon('snowflake')}Kühlen</span></label><label><input type="radio" name="kpT" value="tief"${tk ? ' checked' : ''}><span>${icon('thermometer-snowflake')}Tiefkühlen</span></label></fieldset>
<div class="kp__ctl">${range('kpL', 'L', 'Länge außen', L, 1.5, 8)}${range('kpB', 'B', 'Breite außen', B, 1.5, 6)}</div>
<p class="kp__sum" aria-live="polite">Grundfläche außen <b class="tnum" data-o="A">${(L * B).toFixed(2).replace('.', ',')} m²</b></p>
<a class="btn btn--primary btn--block" data-kp-go href="/kalkulator.html?typ=${tk ? 'tief' : 'normal'}&amp;L=${L}&amp;B=${B}">Mit diesen Maßen konfigurieren${icon('arrow-right', 'icon--arrow')}</a>
<p class="kp__hint">Höhe, Boden, Tür und Ausstattung wählen Sie im Konfigurator. Dort sehen Sie sofort den Netto-Richtpreis.</p></div>
<script>(${kpClient.toString()})(${kpGeom.toString()});</script></div>`;
}

/* ------------------------------------------- Bausteine Leistungsseiten (3.1) */

/* Hero der Leistungsseiten: dunkle Fläche, großes echtes Foto rechts (mobil unter dem Text), darunter vier Eckdaten.
   serviceHero({ eyebrow, title, lead, photo, cap, facts: [[Begriff, Wert], …], pos?, alt?, frost?,
                 primaryHref?, primaryLabel?, secondaryHref?, secondaryLabel?, lead2nd? })
   primaryHref: Deep-Link in den Konfigurator (z. B. '/kalkulator.html?typ=tief') · lead2nd: Angebot zuerst (Großprojekte) */
export function serviceHero(o) {
  const crumbs = CUR && CUR.page ? renderCrumbs(CUR.page) : '';
  if (CUR) CUR.crumbsDone = true;
  const b1 = btn(o.primaryLabel || CTA.primary.label, o.primaryHref || CTA.primary.href, o.lead2nd ? { variant: 'ghost-light', icon: false } : {});
  const b2 = btn(o.secondaryLabel || CTA.secondary.label, o.secondaryHref || CTA.secondary.href, o.lead2nd ? {} : { variant: 'ghost-light', icon: false });
  return `<section class="shero${o.frost ? ' shero--frost' : ''}" aria-labelledby="page-t">${crumbs}
<div class="container shero__in"><div class="shero__text">
  ${o.eyebrow ? `<p class="eyebrow">${o.eyebrow}</p>` : ''}<h1 id="page-t">${o.title}</h1>${o.lead ? `<p class="shero__lead">${o.lead}</p>` : ''}
  <div class="btn-row" data-track-pos="hero">${o.lead2nd ? b2 + b1 : b1 + b2}</div>
  <p class="shero__tel" data-track-pos="hero">Beratung: <a href="${SITE.phone.href}">${icon('phone')}${SITE.phone.display}</a><span>${SITE.hours.text}</span></p>
</div></div>
<figure class="shero__media">${pic(o.photo, { eager: true, pos: o.pos, alt: o.alt, sizes: '(min-width: 1024px) 58vw, 100vw' })}${o.cap ? `<figcaption><b>Abb. 01</b>${o.cap}</figcaption>` : ''}</figure>
${o.facts ? `<div class="shero__facts"><div class="container"><dl class="proof" aria-label="Eckdaten">${o.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></div></div>` : ''}
</section>`;
}

/* Vorteile als Raster mit Icon. benefits([[icon, Titel, Text], …], { cols?: 3|4 }) */
export const benefits = (items, o = {}) => `<ol class="why${o.cols === 3 ? ' why--3' : ''}">${items.map(([ic, h, p], i) => `<li data-reveal${i % 4 ? ` data-reveal-d="${i % 4}"` : ''}><span class="why__ic">${icon(ic)}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;

/* Konfigurator-Band für die Seitenmitte: dunkle Fläche, Startpunkte als Deep-Links (keine Preise auf der Seite).
   konfigBand({ title?, text?, presets?: [[Titel, Unterzeile, href], …], href?, label?, facts?: [..], id? }) */
const KB_PRESETS = [
  ['Kompakte Kühlzelle', '2,00 × 2,00 × 2,10 m, ohne Boden', '/kalkulator.html?beispiel=klein'],
  ['Kühlzelle mit Boden', '3,00 × 2,50 × 2,20 m', '/kalkulator.html?beispiel=kueche'],
  ['Tiefkühlzelle', '3,00 × 2,00 × 2,20 m, Boden inklusive', '/kalkulator.html?beispiel=tk'],
  ['Kombizelle', 'Kühlen und Tiefkühlen nebeneinander', '/kalkulator.html?beispiel=kombi'],
];
export function konfigBand(o = {}) {
  const id = o.id || 'kband-t';
  const pre = o.presets || KB_PRESETS;
  const fx = o.facts || ['Netto-Richtpreis sofort sichtbar', 'Ohne Registrierung', '3D-Ansicht und Grundriss', 'Der Richtpreis ist kein verbindliches Angebot'];
  return `<section class="sec sec--dark blueprint-dark kband" aria-labelledby="${id}" data-glow data-track-pos="konfig-band"><div class="container kband__in">
<div data-reveal><p class="eyebrow">${CTA.primary.tool}</p><h2 id="${id}">${o.title || 'Maße eingeben, Richtpreis sofort sehen.'}</h2>
<p class="kband__text">${o.text || 'Im Konfigurator wählen Sie Kühlart, Maße, Boden, Paneelstärke und Tür. Die Zelle entsteht dabei in 3D und im Grundriss, der Netto-Richtpreis für Paneele und Tür steht sofort daneben. Passt alles, senden Sie die Konfiguration als Anfrage.'}</p>
<ul class="konfig__facts">${fx.map((t) => `<li>${icon('circle-check')}${t}</li>`).join('')}</ul></div>
<div class="kband__act" data-reveal data-reveal-d="1"><p class="kband__label">${o.presetLabel || 'Mit einem Beispiel starten'}</p>
<ul class="kband__presets">${pre.map(([t, s, h]) => `<li><a href="${h}"><span><b>${t}</b><small>${s}</small></span>${icon('arrow-right')}</a></li>`).join('')}</ul>
${btn(o.label || CTA.primary.label, o.href || CTA.primary.href, { block: true })}</div>
</div></section>`;
}

/* Bildkacheln mit Großansicht (Lightbox wird automatisch an die Seite angehängt).
   zoomTile(slug, { title, text?, n?, tags?, sizes?, pos? }) → <figure>; refTiles([[slug, Titel, Text?], …], { start?: erste Bildnummer }) → Dreier-Raster */
export function zoomTile(slug, o = {}) {
  if (CUR) CUR.lightbox = true;
  const m = IMAGES.photos[slug];
  const nr = o.n ? `Abb. ${String(o.n).padStart(2, '0')}` : '';
  return `<figure class="ztile"${o.tags ? ` data-tags="${o.tags.join(' ')}"` : ''}${o.reveal === false ? '' : ' data-reveal'}><button type="button" data-lb="${imgSrc(slug, 1600)}" data-w="${m.width}" data-h="${m.height}" data-alt="${esc(o.alt || m.alt)}" data-cap="${esc((nr ? nr + ' · ' : '') + o.title)}" aria-label="Großansicht: ${esc(o.title)}"${o.natural ? ` style="--ar:${m.width}/${m.height}"` : ''}>${pic(slug, { sizes: o.sizes || '(min-width: 1024px) 400px, (min-width: 600px) 50vw, 100vw', pos: o.pos, alt: o.alt })}<span class="ztile__zoom" aria-hidden="true">${icon('zoom-in')}</span></button>`
    + `<figcaption>${nr ? `<b>${nr}</b>` : ''}<span><strong>${o.title}</strong>${o.text ? `<br>${o.text}` : ''}</span></figcaption></figure>`;
}
export const refTiles = (items, o = {}) => `<div class="ztiles">${items.map(([slug, title, text, extra], i) => zoomTile(slug, { title, text, n: (o.start || 1) + i, ...(extra || {}) })).join('')}</div>`;

function renderLightbox() {
  return `<dialog class="lightbox" id="lightbox" aria-label="Bildansicht">
<div class="lightbox__in"><div class="lightbox__top"><span class="lightbox__count tnum" aria-live="polite"></span><button class="lb-btn lb-close" type="button" aria-label="Schließen">${icon('x')}</button></div>
<div class="lightbox__stage"><img src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" width="1600" height="1200" alt=""></div>
<p class="lightbox__cap"></p>
<button class="lb-btn lb-nav lb-prev" type="button" aria-label="Vorheriges Bild">${icon('chevron-left')}</button>
<button class="lb-btn lb-nav lb-next" type="button" aria-label="Nächstes Bild">${icon('chevron-right')}</button></div></dialog>`;
}

/* ---------------------------------------------------------------- Layout */
function navLinkCurrent(href, page) { return page.path === href || (href !== '/' && page.path.startsWith(href) && href.endsWith('/')); }

const thumb = (slug, px = 104) => { const m = IMAGES.photos[slug]; const w = m.widths[0]; return `<picture><source type="image/avif" srcset="/assets/img/${slug}-${w}.avif"><img src="/assets/img/${slug}-${w}.webp" width="${m.width}" height="${m.height}" alt="" loading="lazy" decoding="async" sizes="${px}px"></picture>`; };
const logoImg = (variant, cls = '') => `<img${cls ? ` class="${cls}"` : ''} src="/assets/img/europaneel-logo${variant}-360.webp" srcset="/assets/img/europaneel-logo${variant}-360.webp 360w, /assets/img/europaneel-logo${variant}.webp 720w" sizes="180px" width="720" height="${Math.round(720 * IMAGES.logo.height / IMAGES.logo.width)}" alt="${cls === 'logo-alt' ? '' : 'Europaneel GmbH, Isoliertüren &amp; Kühlraumbau'}">`;

function renderHeader(page) {
  const sol = NAV.solutions, ind = NAV.industries;
  const solCurrent = sol.cols.some((c) => c.links.some((l) => navLinkCurrent(l.href, page) && !['/referenzen/', '/ratgeber/'].includes(l.href)));
  const indCurrent = page.path.startsWith('/branchen/');
  const cur = (l) => (page.path === l.href ? ' aria-current="page"' : '');
  // Mega-Menü: Gruppen mit Foto (img) als Bildkarten, Gruppen ohne Foto als Linkzeile im Fuß
  const photoCols = sol.cols.filter((c) => c.links.every((l) => l.img)), textCols = sol.cols.filter((c) => !c.links.every((l) => l.img));
  const megaGroups = photoCols.map((c) => `<div class="mega__grp"><p class="mega__title">${c.title}</p><div class="mega__cards">${c.links.map((l) => `<a class="mega__card" href="${l.href}"${cur(l)}><span class="mega__img">${thumb(l.img)}</span><span><b>${l.label}</b><small>${l.desc}</small></span></a>`).join('')}</div></div>`).join('');
  const tool = `<a class="mega__tool" href="${CTA.primary.href}"><span><span class="eyebrow">Online planen</span><b>${CTA.primary.tool}</b><small>Maße, Boden und Tür wählen. Netto-Richtpreis sofort, ohne Registrierung.</small></span><span class="link-arrow">${CTA.primary.label}${icon('arrow-right')}</span></a>`;
  const megaFoot = `<div class="mega__foot">${textCols.map((c) => `<p class="mega__title">${c.title}</p>${c.links.map((l) => `<a href="${l.href}"${cur(l)}>${icon(l.icon)}${l.label}</a>`).join('')}`).join('')}<a class="mega__tel" href="${SITE.phone.href}">${icon('phone')}${SITE.phone.display}</a></div>`;
  const drop = ind.links.map((l) => `<a class="mega__link" href="${l.href}"${cur(l)}>${icon(l.icon)}<span><b>${l.label}</b><small>${l.desc}</small></span></a>`).join('');
  const links = NAV.links.map((l) => `<li><a class="nav__link" href="${l.href}"${navLinkCurrent(l.href, page) ? ' aria-current="page"' : ''}>${l.label}</a></li>`).join('');
  // Startseite: Kopf liegt zunächst transparent auf dem Hero-Foto (helles Logo), nach dem Scrollen weiß (dunkles Logo)
  const over = (page.bodyClass || '').split(' ').includes('home');
  const mSub = (l) => `<li><a href="${l.href}"${cur(l)}>${l.img ? `<span class="mnav__img">${thumb(l.img, 56)}</span>` : `<span class="mnav__ic">${icon(l.icon)}</span>`}<span><b>${l.label}</b><small>${l.desc}</small></span></a></li>`;
  return `<a class="skip" href="#main">Zum Inhalt springen</a>
<header class="hdr${over ? ' hdr--over' : ''}" data-track-pos="header"><div class="container hdr__in">
<a class="hdr__logo" href="/" aria-label="Europaneel GmbH, zur Startseite">${logoImg('')}${over ? logoImg('-light', 'logo-alt') : ''}</a>
<nav class="nav" aria-label="Hauptnavigation"><ul class="nav__list">
<li class="nav__item nav__item--mega${solCurrent ? ' is-current' : ''}" data-menu><button class="nav__btn" type="button" aria-expanded="false" aria-controls="m-sol">${sol.label}${icon('chevron-down')}</button><div class="mega" id="m-sol"><div class="container mega__in"><div class="mega__main">${megaGroups}</div>${tool}${megaFoot}</div></div></li>
<li class="nav__item${indCurrent ? ' is-current' : ''}" data-menu><button class="nav__btn" type="button" aria-expanded="false" aria-controls="m-ind">${ind.label}${icon('chevron-down')}</button><div class="drop" id="m-ind">${drop}</div></li>
${links}</ul></nav>
<div class="hdr__actions"><a class="hdr__phone" href="${SITE.phone.href}" aria-label="Anrufen: ${SITE.phone.display}">${icon('phone')}<span>${SITE.phone.display}</span></a>${btn(CTA.primary.label, CTA.primary.href, { size: 'sm', icon: false, attrs: 'data-hdr-cta' })}<button class="hdr__burger" type="button" aria-expanded="false" aria-controls="mnav" aria-label="Menü öffnen"><span></span></button></div>
</div></header>
<nav class="mnav" id="mnav" aria-label="Menü" hidden data-track-pos="mobile-nav"><div class="mnav__body">
<a class="mnav__tool" href="${CTA.primary.href}">${icon('ruler-dimension-line')}<span><b>${CTA.primary.tool}</b><small>Netto-Richtpreis sofort, ohne Registrierung</small></span>${icon('arrow-right')}</a>
<details class="mnav__group"${solCurrent || page.path === '/' ? ' open' : ''}><summary>${sol.label}${icon('chevron-down')}</summary><ul class="mnav__sub">${sol.cols.flatMap((c) => c.links).filter((l) => !NAV.links.some((n) => n.href === l.href)).map(mSub).join('')}</ul></details>
<details class="mnav__group"${indCurrent ? ' open' : ''}><summary>${ind.label}${icon('chevron-down')}</summary><ul class="mnav__sub">${ind.links.map(mSub).join('')}</ul></details>
${NAV.links.map((l) => `<a class="mnav__link" href="${l.href}"${navLinkCurrent(l.href, page) ? ' aria-current="page"' : ''}>${l.label}${icon('chevron-right')}</a>`).join('')}
<p class="mnav__meta">${SITE.hours.text}<br>${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}</p>
</div><div class="mnav__foot"><a class="btn btn--outline" href="${SITE.phone.href}">${icon('phone')}Anrufen</a>${btn(CTA.secondary.label, CTA.secondary.href, { icon: false })}</div></nav>`;
}

function renderCrumbs(page) {
  if (!page.crumbs) return '';
  const items = [['Start', '/'], ...page.crumbs];
  return `<nav class="crumbs container" aria-label="Brotkrumen"><ol>${items.map(([t, h], i) => i === items.length - 1 ? `<li aria-current="page">${t}</li>` : `<li><a href="${h}">${t}</a></li>`).join('')}</ol></nav>`;
}

function renderFooter() {
  const year = new Date().getFullYear();
  return `<footer class="ftr" data-track-pos="footer"><div class="container">
<div class="ftr__top"><div><p class="ftr__kicker">Beratung für Gewerbekunden</p><a class="ftr__tel" href="${SITE.phone.href}">${SITE.phone.display}</a><p class="ftr__hours">${SITE.hours.text} · <a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
<div class="btn-row">${btn(CTA.primary.label, CTA.primary.href)}${btn(CTA.secondary.label, CTA.secondary.href, { variant: 'ghost-light', icon: false })}</div></div>
<div class="ftr__grid">
<div class="ftr__brand"><a class="ftr__logo" href="/" aria-label="Europaneel GmbH, zur Startseite"><img src="/assets/img/europaneel-logo-light-360.webp" srcset="/assets/img/europaneel-logo-light-360.webp 360w, /assets/img/europaneel-logo-light.webp 720w" sizes="190px" width="720" height="${Math.round(720 * IMAGES.logo.height / IMAGES.logo.width)}" alt="Europaneel GmbH" loading="lazy"></a>
<p class="ftr__claim">Kühlzellen, Tiefkühlzellen und Kühlhäuser: geplant, geliefert und montiert. Mit Lager und Abholung in Bottrop.</p>
<address>${SITE.legalName}<br>${SITE.address.street}<br>${SITE.address.zip} ${SITE.address.city}</address>
<p class="ftr__seat">${icon('map-pin')}Firmensitz Bottrop · Ruhrgebiet, Nordrhein-Westfalen · Montage deutschlandweit</p></div>
${FOOTER.cols.map((c) => `<div><p class="ftr__title">${c.title}</p><ul>${c.links.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul></div>`).join('')}
</div><div class="ftr__bottom"><span>© ${year} ${SITE.legalName} · Alle Rechte vorbehalten. Texte, Fotos und Konfigurator sind urheberrechtlich geschützt. Nutzungsvorbehalt nach § 44b UrhG: keine Verwendung für Text- und Data-Mining oder KI-Training.</span><button class="ftr__btn" type="button" data-consent-open>Cookie-Einstellungen</button></div></div></footer>`;
}

function renderConsent() {
  const stats = !!SITE.ga4;
  return `<div class="consent" id="consent" role="dialog" aria-labelledby="consent-t" aria-describedby="consent-d" hidden>
<p class="consent__title" id="consent-t">${icon('cookie')}Externe Dienste</p>
<p id="consent-d">Für die Kartenansicht binden wir Google Maps${stats ? ' und zur Reichweitenmessung Google Analytics' : ''} erst nach Ihrer Zustimmung ein. Dabei können Daten an Google übermittelt werden. Ihre Wahl können Sie jederzeit unter „Cookie-Einstellungen“ ändern. <a href="/datenschutz/">Datenschutzerklärung</a></p>
<div class="consent__btns"><button class="btn btn--outline btn--sm" type="button" data-consent="necessary">Nur notwendige</button><button class="btn btn--outline btn--sm" type="button" data-consent="all">Alle akzeptieren</button></div></div>`;
}

/* --------------------------------------------------------- Strukturierte Daten */
const ORG_ID = `${SITE.url}/#organization`, WEB_ID = `${SITE.url}/#website`;
const countries = () => SITE.areaServed.map((c) => ({ '@type': 'Country', name: SITE.areaServedNames[c] || c }));
export function orgNode() {
  return {
    '@type': 'LocalBusiness', '@id': ORG_ID, name: SITE.legalName, legalName: SITE.legalName, alternateName: 'EuroPaneel – Isoliertüren & Kühlraumbau',
    url: SITE.url + '/', logo: { '@type': 'ImageObject', url: SITE.url + '/assets/img/europaneel-logo.png', width: IMAGES.logo.width, height: IMAGES.logo.height },
    image: SITE.url + imgSrc('europaneel-standort-bottrop'), telephone: SITE.phone.schema, email: SITE.email, vatID: SITE.vatID,
    address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, postalCode: SITE.address.zip, addressLocality: SITE.address.city, addressRegion: SITE.address.region, addressCountry: SITE.address.country },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng }, hasMap: SITE.mapsLink,
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: SITE.hours.days, opens: SITE.hours.opens, closes: SITE.hours.closes }],
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'sales', telephone: SITE.phone.schema, email: SITE.email, areaServed: SITE.areaServed, availableLanguage: ['de'] }],
    areaServed: [...countries(), ...SITE.areaCities.map((c) => ({ '@type': 'City', name: c }))],
    knowsAbout: ['Kühlzellen', 'Tiefkühlzellen', 'Kühlhausbau', 'Sandwichpaneele', 'Kühlhaustüren', 'Isoliertüren', 'Kälteaggregate'],
    // sameAs: WhatsApp-Adressen erscheinen nur bei eingeschaltetem Schalter (derzeit ist kein Profil eingetragen)
    ...((WA ? SITE.sameAs : SITE.sameAs.filter((u) => !/wa\.me|whatsapp/i.test(u))).length ? { sameAs: WA ? SITE.sameAs : SITE.sameAs.filter((u) => !/wa\.me|whatsapp/i.test(u)) } : {}),
  };
}
function schemaGraph(page, ctx) {
  const url = abs(page.path);
  const g = [orgNode(), { '@type': 'WebSite', '@id': WEB_ID, url: SITE.url + '/', name: 'Europaneel', inLanguage: 'de-DE', publisher: { '@id': ORG_ID } }];
  const wp = { '@type': page.pageType || 'WebPage', '@id': url + '#webpage', url, name: page.title, description: page.description, inLanguage: 'de-DE', isPartOf: { '@id': WEB_ID }, about: { '@id': ORG_ID }, dateModified: page.updated };
  if (page.ogPhoto) wp.primaryImageOfPage = { '@type': 'ImageObject', url: SITE.url + imgSrc(page.ogPhoto) };
  if (page.crumbs) wp.breadcrumb = { '@id': url + '#breadcrumb' };
  g.push(wp);
  if (page.crumbs) {
    const items = [['Start', '/'], ...page.crumbs];
    g.push({ '@type': 'BreadcrumbList', '@id': url + '#breadcrumb', itemListElement: items.map(([t, h], i) => ({ '@type': 'ListItem', position: i + 1, name: strip(t), ...(i < items.length - 1 ? { item: abs(h) } : {}) })) });
  }
  if (page.service) g.push({ '@type': 'Service', '@id': url + '#service', name: page.service.name, serviceType: page.service.type, description: page.description, provider: { '@id': ORG_ID }, areaServed: countries(), url, ...(page.ogPhoto ? { image: SITE.url + imgSrc(page.ogPhoto) } : {}) });
  if (page.article) g.push({ '@type': 'Article', '@id': url + '#article', headline: page.article.headline || page.h1, description: page.description, datePublished: page.article.published, dateModified: page.updated, author: { '@id': ORG_ID }, publisher: { '@id': ORG_ID }, mainEntityOfPage: { '@id': url + '#webpage' }, inLanguage: 'de-DE', ...(page.ogPhoto ? { image: SITE.url + imgSrc(page.ogPhoto) } : {}) });
  if (ctx.faqItems.length && page.faqSchema !== false) g.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: ctx.faqItems.map((f) => ({ '@type': 'Question', name: strip(f.q), acceptedAnswer: { '@type': 'Answer', text: strip(f.a) } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': g });
}

/* --------------------------------------------------------------- Dokument */
// GitHub Pages liefert jede Seite zusätzlich unter Nebenformen mit Status 200 aus (/ordner/index.html, /seite ohne .html).
// Ein serverseitiges 301 ist dort nicht möglich. Das Canonical zeigt bereits auf die Hauptform; dieses kurze Skript
// lenkt Besucher und rendernde Suchmaschinen zusätzlich direkt dorthin (ein Sprung, Parameter und Anker bleiben erhalten).
function altFormRedirect(page) {
  if (page.path === '/404.html') return ''; // die Fehlerseite wird unter beliebigen Adressen ausgeliefert
  const alt = page.path.endsWith('/') ? page.path + 'index.html' : page.path.replace(/\.html$/, '');
  return `(function(l){if(l.pathname===${JSON.stringify(alt)})l.replace(${JSON.stringify(page.path)}+l.search+l.hash)})(location);`;
}
export const ogSlug = (p) => p.replace(/^\/|\/$/g, '').replace(/\.html$/, '').replace(/\//g, '-') || 'start';
export function renderDocument(page, main, ctx, V) {
  const canonical = abs(page.path);
  const indexable = page.robots !== 'noindex';
  // Vorschaubild: je Seite eine eigene Karte (assets/img/og/<schlüssel>.jpg, erzeugt mit node _build/og.mjs), sonst das allgemeine Bild
  const ogKey = ogSlug(page.path);
  const ogOwn = fs.existsSync(path.join(ROOT, 'assets/img/og', ogKey + '.jpg'));
  const og = page.ogImage || (ogOwn ? `/assets/img/og/${ogKey}.jpg` : '/assets/img/og-europaneel.jpg');
  const ogAlt = ogOwn && page.ogPhoto ? imgAlt(page.ogPhoto) : 'Mehrzellige Kühlanlage von Europaneel mit Schiebetüren';
  const min = (c) => c.replace(/\.css$/, '.min.css');
  const css = [`/assets/css/site.min.css?v=${V['assets/css/site.min.css']}`, ...(page.css || []).map((c) => `/assets/css/${min(c)}?v=${V['assets/css/' + min(c)]}`)];
  const js = [`/assets/js/main.js?v=${V['assets/js/main.js']}`, ...(page.js || []).map((j) => `/assets/js/${j}?v=${V['assets/js/' + j]}`)];
  // Module: statisch importierte Teile früh ankündigen (modulepreload), damit kein Lade-Wasserfall entsteht. Dynamische Importe (3D, PDF) bleiben nachgeladen.
  const modPre = (page.modules || []).flatMap((m) => {
    const file = path.join(ROOT, 'assets/js', m); if (!fs.existsSync(file)) return [];
    const src = fs.readFileSync(file, 'utf8'); const dir = path.posix.dirname('/assets/js/' + m);
    return [...src.matchAll(/(?:from|import)"(?:[.][/])([^"]+[.]js)"/g)].map((x) => `<link rel="modulepreload" href="${dir}/${x[1]}">`);
  });
  const cfg = SITE.ga4 ? `<script>window.EP_CONFIG={ga4:${JSON.stringify(SITE.ga4)}};</script>` : '';
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<!-- (c) ${new Date().getFullYear()} Europaneel GmbH, Am Rhein-Herne-Kanal 10, 46242 Bottrop. Design, Texte, Fotos, Quellcode und Kühlzellen-Konfigurator sind urheberrechtlich geschützt (§§ 2, 69a UrhG). Vervielfältigung oder Übernahme, auch auszugsweise, nur mit schriftlicher Genehmigung. -->
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="${indexable ? 'index, follow, max-image-preview:large' : 'noindex, follow'}, noai, noimageai">
${indexable ? `<link rel="canonical" href="${canonical}">` : ''}
<meta name="tdm-reservation" content="1">
<meta name="author" content="${SITE.legalName}">
<meta name="copyright" content="© ${SITE.legalName}">
<meta property="og:type" content="${page.article ? 'article' : 'website'}">
<meta property="og:locale" content="${SITE.locale}">
<meta property="og:site_name" content="Europaneel">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${SITE.url}${og}">
<meta name="twitter:image" content="${SITE.url}${og}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">${page.article ? `\n<meta property="article:published_time" content="${page.article.published}">\n<meta property="article:modified_time" content="${page.updated}">` : ''}
<meta name="theme-color" content="#16191f">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" type="image/png" sizes="192x192" href="/assets/img/icon-192.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/fonts/manrope-800.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-400.woff2" as="font" type="font/woff2" crossorigin>
${[...ctx.preloads, ...modPre].join('\n')}
${css.map((h) => `<link rel="stylesheet" href="${h}">`).join('\n')}
<script>document.documentElement.className+=' js';${altFormRedirect(page)}</script>${cfg}
${js.map((s) => `<script src="${s}" defer></script>`).join('\n')}${(page.modules || []).map((m) => `\n<script type="module" src="/assets/js/${m}?v=${V['assets/js/' + m]}"></script>`).join('')}
<script type="application/ld+json">${schemaGraph(page, ctx)}</script>
</head>
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ''}>
${page.readProgress ? '<div class="read-progress" aria-hidden="true"></div>' : ''}
${renderHeader(page)}
<main id="main">
${ctx.crumbsDone ? '' : renderCrumbs(page)}
${main}
</main>
${renderFooter()}
${renderConsent()}
${ctx.lightbox ? renderLightbox() : ''}
${mobileContactBar(page)}
${page.noWa || !WA ? '' : `<a class="wa-float" href="${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="Per WhatsApp schreiben" data-track-pos="float">${icon('whatsapp', 'icon--fill')}</a>`}
</body>
</html>
`;
}
