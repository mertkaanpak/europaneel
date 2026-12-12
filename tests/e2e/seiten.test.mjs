// Seitenweite Browser-Tests (echtes Chrome, lokaler Server, fremde Server blockiert):
// jede Seite der Sitemap plus Danke- und Fehlerseite in drei Breiten: Konsole, Überlauf, H1, Bilder, sichtbare Inhalte,
// Barrierefreiheit (axe-core, WCAG 2.2 A/AA), dazu alle internen Links, Galerie, Navigation und SEO-Metadaten.
// Ergebnis zusätzlich als Bericht in _work/seiten-bericht.json (Grundlage für docs/ABSCHLUSSBERICHT.md).
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { env } from './_helper.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const AXE = fs.readFileSync(path.join(ROOT, 'node_modules/axe-core/axe.min.js'), 'utf8');
const SITEMAP = [...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/www\.europaneel\.de([^<]+)<\/loc>/g)].map((m) => m[1]);
const SEITEN = [...SITEMAP, '/danke.html', '/404.html', '/impressum/', '/datenschutz/', '/agb/'].filter((v, i, a) => a.indexOf(v) === i);
const BREITEN = ['desktop', 'tablet', 'mobil'];
const bericht = { seiten: {}, links: 0, zeit: new Date().toISOString() };
let e;
before(async () => { e = await env({}); });
after(async () => { fs.mkdirSync(path.join(ROOT, '_work'), { recursive: true }); fs.writeFileSync(path.join(ROOT, '_work/seiten-bericht.json'), JSON.stringify(bericht, null, 1)); await e.close(); });

// Scrollt in Schritten bis zum Seitenende und bleibt dort stehen: alles, was dann im oder über dem Sichtfeld liegt, muss sichtbar sein.
async function durchscrollen(p) {
  await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 450) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 60)); } scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 250)); });
}

for (const breite of BREITEN) {
  test(`Alle ${SEITEN.length} Seiten bei ${breite}: Konsole, Fremdserver, Überlauf, H1, Bilder, Sichtbarkeit`, async () => {
    const p = await e.page(breite, { reducedMotion: breite === 'tablet' ? 'reduce' : 'no-preference' }); const fehler = [];
    for (const s of SEITEN) {
      p.errors.length = 0; const n0 = e.external.length;
      const resp = await p.goto(e.base + s, { waitUntil: 'load' });
      if (s !== '/404.html' && resp.status() !== 200) fehler.push(`${s}: Status ${resp.status()}`);
      if (s === '/kalkulator.html') await p.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
      await durchscrollen(p);
      if (breite !== 'tablet') await p.waitForTimeout(900); // Einblend-Animationen abwarten
      const r = await p.evaluate(() => {
        const de = document.documentElement; const vw = de.clientWidth;
        const breit = [...document.querySelectorAll('body *')].filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.right > vw + 1 && !el.closest('.table-wrap,.gfilter,.mnav,.mega,.drop,[hidden],dialog,.kfg__views,.kfg__stage,.sr-only,.skip,.glow,.kp__stage') && getComputedStyle(el).position !== 'fixed'; }).slice(0, 3).map((el) => el.tagName + '.' + String(el.className).slice(0, 40));
        const versteckt = [...document.querySelectorAll('main [data-reveal], main .rv')].filter((el) => el.offsetParent && getComputedStyle(el).opacity === '0').length;
        return {
          ueberlauf: de.scrollWidth - vw, breit, h1: document.querySelectorAll('h1').length,
          bilderKaputt: [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && !i.src.startsWith('data:')).map((i) => i.getAttribute('src')),
          versteckt, titel: document.title,
        };
      });
      if (r.ueberlauf > 1) fehler.push(`${s}: horizontaler Überlauf ${r.ueberlauf}px (${r.breit.join(', ')})`);
      if (r.h1 !== 1) fehler.push(`${s}: ${r.h1} H1`);
      if (r.bilderKaputt.length) fehler.push(`${s}: Bilder fehlen ${r.bilderKaputt.join(', ')}`);
      if (r.versteckt) fehler.push(`${s}: ${r.versteckt} Elemente bleiben unsichtbar`);
      if (p.errors.length) fehler.push(`${s}: Konsole ${p.errors.join(' | ')}`);
      if (e.external.length !== n0) fehler.push(`${s}: Fremdserver ${e.external.slice(n0).map((x) => x.url).join(', ')}`);
      (bericht.seiten[s] ||= {})[breite] = { ueberlauf: r.ueberlauf, h1: r.h1, konsole: p.errors.length, fremd: e.external.length - n0 };
    }
    await p.context().close();
    assert.deepEqual(fehler, []);
  });
}

test('Barrierefreiheit (axe-core, WCAG 2.2 A/AA) auf allen Seiten, Desktop und Mobil', async () => {
  const fehler = [];
  for (const breite of ['desktop', 'mobil']) {
    const p = await e.page(breite, { reducedMotion: 'reduce' });
    for (const s of SEITEN) {
      await p.goto(e.base + s, { waitUntil: 'load' }); await p.evaluate(AXE); // über die Testschnittstelle, weil die Content-Security-Policy eingeschleuste Inline-Skripte blockiert
      const v = await p.evaluate(async () => { const x = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } }); return x.violations.map((y) => `${y.id} (${y.impact}): ${y.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' ; ')}`); });
      (bericht.seiten[s] ||= {})['axe_' + breite] = v.length;
      for (const x of v) fehler.push(`${s} [${breite}] ${x}`);
    }
    await p.context().close();
  }
  assert.deepEqual(fehler, []);
});

test('Interne Links und Dateien: jede verlinkte Adresse antwortet mit 200, Anker existieren', async () => {
  const p = await e.page('desktop'); const ziele = new Map(); const fehler = [];
  for (const s of SEITEN) {
    await p.goto(e.base + s, { waitUntil: 'domcontentloaded' });
    const hrefs = await p.evaluate(() => [...document.querySelectorAll('a[href], link[href], script[src], img[src], source[srcset]')].flatMap((el) => (el.getAttribute('srcset') ? el.getAttribute('srcset').split(',').map((x) => x.trim().split(' ')[0]) : [el.getAttribute('href') || el.getAttribute('src')])));
    for (const h of hrefs) if (h && h.startsWith('/') && !h.startsWith('//')) { if (!ziele.has(h)) ziele.set(h, s); }
  }
  const ids = new Map();
  for (const [h, von] of ziele) {
    const [pfad, anker] = h.split('#');
    const r = await p.request.get(e.base + pfad);
    if (r.status() !== 200) { fehler.push(`${h} (von ${von}): Status ${r.status()}`); continue; }
    if (anker && !/^(k|filter)=/.test(anker)) {
      const key = pfad.split('?')[0];
      if (!ids.has(key)) ids.set(key, new Set([...(await r.text()).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
      if (!ids.get(key).has(anker)) fehler.push(`${h} (von ${von}): Anker fehlt`);
    }
  }
  bericht.links = ziele.size; await p.context().close();
  assert.ok(ziele.size > 150, `nur ${ziele.size} Ziele gefunden`); assert.deepEqual(fehler, []);
});

test('Referenzen: Filter, Zähler, Lightbox mit Tastatur und Wischgeste, nur echte Fotos', async () => {
  const p = await e.page('desktop', { reducedMotion: 'reduce' });
  await p.goto(e.base + '/referenzen/', { waitUntil: 'load' });
  const alle = await p.locator('[data-gal] .ztile').count(); assert.ok(alle >= 16);
  const quellen = await p.evaluate(() => [...document.querySelectorAll('[data-gal] [data-lb]')].map((b) => b.dataset.lb));
  const echte = Object.keys(JSON.parse(fs.readFileSync(path.join(ROOT, '_build/images.json'), 'utf8')).photos);
  for (const q of quellen) assert.ok(echte.some((slug) => q.startsWith(`/assets/img/${slug}-`)), `kein freigegebenes Foto: ${q}`);
  await p.click('[data-gfilter] [data-f="schiebe"]');
  const sichtbar = await p.locator('[data-gal] .ztile:visible').count(); assert.ok(sichtbar > 0 && sichtbar < alle);
  assert.equal(await p.locator('[data-gcount]').textContent(), `${sichtbar} Fotos`);
  assert.equal(await p.locator('[data-f="schiebe"]').getAttribute('aria-pressed'), 'true'); assert.match(p.url(), /#filter=schiebe$/);
  await p.locator('[data-gal] .ztile:visible button').first().click();
  assert.equal(await p.locator('#lightbox').evaluate((d) => d.open), true);
  assert.equal(await p.locator('.lightbox__count').textContent(), `Bild 1 von ${sichtbar}`);
  const b1 = await p.locator('#lightbox img').getAttribute('src'); await p.keyboard.press('ArrowRight');
  assert.equal(await p.locator('.lightbox__count').textContent(), `Bild 2 von ${sichtbar}`); assert.notEqual(await p.locator('#lightbox img').getAttribute('src'), b1);
  assert.ok((await p.locator('#lightbox img').getAttribute('alt')).length > 10);
  const box = await p.locator('.lightbox__stage').boundingBox(); // Wischgeste nach rechts: vorheriges Bild
  await p.mouse.move(box.x + box.width / 2 - 100, box.y + box.height / 2); await p.mouse.down(); await p.mouse.move(box.x + box.width / 2 + 100, box.y + box.height / 2, { steps: 4 }); await p.mouse.up();
  assert.equal(await p.locator('.lightbox__count').textContent(), `Bild 1 von ${sichtbar}`);
  await p.keyboard.press('Escape'); assert.equal(await p.locator('#lightbox').evaluate((d) => d.open), false);
  assert.equal(await p.evaluate(() => document.activeElement.hasAttribute('data-lb')), true, 'Fokus kehrt zur Kachel zurück');
  await p.click('[data-gfilter] [data-f="alle"]'); assert.equal(await p.locator('[data-gal] .ztile:visible').count(), alle);
  await p.goto(e.base + '/referenzen/#filter=standort', { waitUntil: 'load' }); await p.reload();
  assert.equal(await p.locator('[data-gal] .ztile:visible').count(), 3);
  assert.deepEqual(p.errors, []); await p.context().close();
});

test('Navigation: Mega-Menü per Tastatur, Mobilmenü, Leistungs-Hero mit Konfigurator-CTA auf jeder Leistungsseite', async () => {
  const p = await e.page('desktop', { reducedMotion: 'reduce' });
  await p.goto(e.base + '/kuehlzellen/', { waitUntil: 'load' });
  await p.locator('.nav__btn').first().focus(); await p.keyboard.press('Enter');
  assert.equal(await p.locator('.nav__btn').first().getAttribute('aria-expanded'), 'true'); assert.equal(await p.locator('#m-sol').isVisible(), true);
  await p.keyboard.press('Escape'); assert.equal(await p.locator('.nav__btn').first().getAttribute('aria-expanded'), 'false');
  for (const s of ['/kuehlzellen/', '/tiefkuehlzellen/', '/kuehlhausbau/', '/sandwichpaneele/', '/kuehlhaustueren/', '/kaelteaggregate/', '/kuehlzellen-montage/', '/branchen/', '/branchen/gastronomie/', '/branchen/metzgerei/', '/branchen/baeckerei-konditorei/', '/branchen/lebensmittelhandel-hofladen/']) {
    await p.goto(e.base + s, { waitUntil: 'domcontentloaded' });
    assert.equal(await p.locator('.shero h1').count(), 1, `${s}: Leistungs-Hero`);
    assert.ok(await p.locator('.shero a[href^="/kalkulator.html"]').count() >= 1, `${s}: Konfigurator-CTA im Hero`);
    assert.ok(await p.locator('.shero__media img').evaluate((i) => i.currentSrc.includes('/assets/img/')), `${s}: echtes Foto im Hero`);
    assert.ok(await p.locator('main .faq details').count() >= 3, `${s}: FAQ`);
    assert.ok(await p.locator('main a[href^="/kalkulator.html"]').count() >= 2, `${s}: CTA zum Konfigurator`);
    assert.doesNotMatch(await p.locator('main').innerText(), /Rampe|Anfahrschutz|\d\s?€/, `${s}: keine Rampe, keine Preise`);
  }
  await p.context().close();
  const m = await e.page('mobil', { reducedMotion: 'reduce' });
  await m.goto(e.base + '/tiefkuehlzellen/', { waitUntil: 'load' });
  await m.click('.hdr__burger'); assert.equal(await m.locator('#mnav').isVisible(), true);
  await m.keyboard.press('Escape'); await m.waitForTimeout(350); assert.equal(await m.locator('#mnav').isVisible(), false);
  await m.evaluate(() => scrollTo(0, 900)); await m.waitForTimeout(300);
  const bar = await m.locator('.mobile-contact').boundingBox(); assert.ok(bar && bar.height >= 48 && bar.y + bar.height <= 844 + 1, 'mobile Kontaktleiste sichtbar am unteren Rand');
  for (const a of await m.locator('.mobile-contact a').all()) { const b = await a.boundingBox(); assert.ok(b.height >= 44 && b.width >= 44, 'Touch-Ziel mindestens 44 px'); }
  await m.context().close();
});

test('SEO je Seite: Title, Description, Canonical, Open Graph, Brotkrumen, strukturierte Daten', async () => {
  const titel = new Set(); const fehler = [];
  for (const s of SITEMAP) {
    const html = fs.readFileSync(path.join(ROOT, s.endsWith('/') ? s.slice(1) + 'index.html' : s.slice(1)), 'utf8');
    const t = (html.match(/<title>([^<]+)<\/title>/) || [])[1] || ''; const d = (html.match(/<meta name="description" content="([^"]+)"/) || [])[1] || '';
    if (!t || titel.has(t)) fehler.push(`${s}: Title fehlt oder doppelt`); titel.add(t);
    if (t.replace(/&amp;/g, '&').length > 65) fehler.push(`${s}: Title ${t.length} Zeichen`);
    if (d.length < 90 || d.replace(/&amp;/g, '&').length > 160) fehler.push(`${s}: Description ${d.length} Zeichen`);
    if (!html.includes(`<link rel="canonical" href="https://www.europaneel.de${s}">`)) fehler.push(`${s}: Canonical`);
    if (!html.includes(`<meta property="og:url" content="https://www.europaneel.de${s}">`) || !/<meta property="og:image" content="https:\/\/www\.europaneel\.de\/assets\/img\/[^"]+\.jpg">/.test(html)) fehler.push(`${s}: Open Graph`);
    const og = (html.match(/og:image" content="https:\/\/www\.europaneel\.de([^"]+)"/) || [])[1]; if (og && !fs.existsSync(path.join(ROOT, og))) fehler.push(`${s}: Vorschaubild fehlt ${og}`);
    const ld = JSON.parse((html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || '{}'); const typen = (ld['@graph'] || []).map((n) => n['@type']);
    for (const typ of ['LocalBusiness', 'WebSite']) if (!typen.includes(typ)) fehler.push(`${s}: Schema ${typ} fehlt`);
    if (s !== '/' && (!typen.includes('BreadcrumbList') || !/aria-label="Brotkrumen"/.test(html))) fehler.push(`${s}: Brotkrumen`);
    if (/"@type":"(AggregateRating|Review|Offer|Product)"/.test(html)) fehler.push(`${s}: unbelegtes Schema (Bewertung/Produkt/Angebot)`);
    const faq = (ld['@graph'] || []).find((n) => n['@type'] === 'FAQPage'); if (faq) for (const q of faq.mainEntity) if (!html.includes('<summary>' + q.name.slice(0, 20).replace(/&/g, '&amp;'))) { fehler.push(`${s}: FAQ-Schema ohne sichtbare Frage „${q.name}“`); break; }
    if (!/<meta name="robots" content="index, follow/.test(html)) fehler.push(`${s}: robots`);
  }
  const robots = fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8'); assert.match(robots, /Sitemap: https:\/\/www\.europaneel\.de\/sitemap\.xml/);
  for (const s of ['danke.html', '404.html']) assert.match(fs.readFileSync(path.join(ROOT, s), 'utf8'), /<meta name="robots" content="noindex/);
  assert.deepEqual(fehler, []);
});
