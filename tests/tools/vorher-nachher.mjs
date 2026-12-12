// Vorher/Nachher-Screenshots aller Hauptseiten (Desktop 1440, Tablet 768, Mobil 390) und der Konfigurator-Ansichten.
// „Vorher“ = veröffentlichter Stand origin/main (a6dbd88), wird einmalig nach _work/vorher entpackt:
//   git archive a6dbd88 | tar -x -C _work/vorher
// Aufruf: node tests/tools/vorher-nachher.mjs [vorher] [nachher] [konfig] [mobil] [review]
//   → docs/screens/vorher, docs/screens/nachher (erster Bildschirm je Seite), docs/screens/konfigurator,
//     mit „review“ zusätzlich ganze Seiten nach _work/review (zur Sichtprüfung, nicht versioniert).
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { execSync } from 'node:child_process';
import { chromium } from 'playwright-core';
import { start } from '../../_build/serve.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ALT = 'a6dbd88';
const arg = process.argv.slice(2); const will = (k) => !arg.length || arg.includes(k);
const SEITEN = [['start', '/'], ['kuehlzellen', '/kuehlzellen/'], ['tiefkuehlzellen', '/tiefkuehlzellen/'], ['kuehlhausbau', '/kuehlhausbau/'], ['sandwichpaneele', '/sandwichpaneele/'], ['kuehlhaustueren', '/kuehlhaustueren/'], ['kaelteaggregate', '/kaelteaggregate/'], ['montage', '/kuehlzellen-montage/'], ['branchen', '/branchen/'], ['branche-gastronomie', '/branchen/gastronomie/'], ['referenzen', '/referenzen/'], ['ratgeber', '/ratgeber/'], ['ratgeber-kosten', '/ratgeber/kuehlzelle-kosten/'], ['unternehmen', '/unternehmen/'], ['kontakt', '/kontakt.html'], ['konfigurator', '/kalkulator.html']];
const NEU = [['planungshilfen', '/rechner/'], ['groessenfinder', '/rechner/kuehlzelle-groesse/'], ['paneelberater', '/rechner/paneelstaerke/'], ['stromrechner', '/rechner/kuehlzelle-stromverbrauch/'], ['kaelteberater', '/rechner/kaeltetechnik/']].filter(([, p]) => fs.existsSync(path.join(ROOT, p, 'index.html')));
const BREITEN = [[1440, 900], [768, 1024], [390, 844]];
const jpg = { type: 'jpeg', quality: 78 };
const dir = (d) => { const p = path.join(ROOT, d); fs.mkdirSync(p, { recursive: true }); return p; };

// Kleiner Server für den alten Stand (gleiche Regeln wie GitHub Pages: Ordner → index.html, /seite → seite.html)
function alterServer(root, port) {
  const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', ico: 'image/x-icon', woff2: 'font/woff2', json: 'application/json', webmanifest: 'application/manifest+json' };
  return new Promise((ok) => { const s = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname); if (p.includes('..')) { res.writeHead(404); return res.end(); }
    let f = path.join(root, p); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f) && fs.existsSync(f + '.html')) f += '.html';
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end('404'); }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f).slice(1).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res);
  }); s.listen(port, '127.0.0.1', () => ok(s)); });
}
const browser = await chromium.launch({ executablePath: CHROME, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
async function kontext(w, h, base, extra = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: w < 600, hasTouch: w < 600, locale: 'de-DE', reducedMotion: 'reduce', acceptDownloads: true, ...extra });
  await ctx.route('**/*', (r) => { const u = r.request().url(); return u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:') || u.startsWith('file:') ? r.continue() : r.abort(); });
  return ctx;
}
async function laden(page, url) {
  await page.goto(url, { waitUntil: 'load' });
  await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 35)); } await Promise.all([...document.images].map((i) => (i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 3000); })))); scrollTo(0, 0); await new Promise((r) => setTimeout(r, 300)); });
}

async function satz(name, base, seiten, ziel, review) {
  for (const [w, h] of BREITEN) {
    const ctx = await kontext(w, h, base); const page = await ctx.newPage();
    for (const [n, p] of seiten) {
      try {
        await laden(page, base + p);
        if (p === '/kalkulator.html' && name === 'nachher') { await page.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 }); await page.waitForFunction(() => document.querySelector('[data-view="3d"]').dataset.modus !== 'laedt', null, { timeout: 30000 }).catch(() => {}); await page.waitForTimeout(700); }
        await page.screenshot({ path: path.join(ziel, `${n}-${w}.jpg`), ...jpg });
        if (review && (w === 1440 || w === 390)) await page.screenshot({ path: path.join(review, `${n}-${w}.jpg`), fullPage: true, type: 'jpeg', quality: 60 });
        console.log(name, n, w);
      } catch (err) { console.log('FEHLER', name, n, w, String(err.message).split('\n')[0]); }
    }
    await ctx.close();
  }
}

if (will('vorher')) {
  const alt = path.join(ROOT, '_work/vorher');
  if (!fs.existsSync(path.join(alt, 'index.html'))) { fs.mkdirSync(alt, { recursive: true }); execSync(`git archive ${ALT} | tar -x -C _work/vorher`, { cwd: ROOT, shell: 'bash' }); }
  const srv = await alterServer(alt, 8961); await satz('vorher', 'http://127.0.0.1:8961', SEITEN, dir('docs/screens/vorher'), will('review') && arg.length ? dir('_work/review/vorher') : null); srv.close();
}
const port = 8962; const srv = await start(port); const base = `http://127.0.0.1:${port}`;
if (will('nachher')) await satz('nachher', base, [...SEITEN, ...NEU], dir('docs/screens/nachher'), arg.includes('review') ? dir('_work/review/nachher') : null);

if (will('konfig')) {
  const ziel = dir('docs/screens/konfigurator');
  for (const [w, h] of BREITEN) {
    const ctx = await kontext(w, h, base); const p = await ctx.newPage();
    const shot = async (n, o = {}) => { await p.waitForTimeout(350); await p.screenshot({ path: path.join(ziel, `${n}-${w}.jpg`), ...jpg, ...o }); console.log('konfig', n, w); };
    const oben = async (sel) => p.evaluate((s) => { const el = document.querySelector(s); const y = el.getBoundingClientRect().top + scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr'), 10) || 70) - 10; scrollTo(0, Math.max(0, y)); }, sel);
    await p.goto(base + '/kalkulator.html?beispiel=kombi', { waitUntil: 'load' }); await p.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
    await p.evaluate(() => { try { localStorage.clear(); } catch (e) { /* egal */ } });
    await p.goto(base + '/kalkulator.html', { waitUntil: 'load' }); await p.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
    await p.waitForFunction(() => document.querySelector('[data-view="3d"]').dataset.modus === '3d', null, { timeout: 30000 }).catch(() => console.log('3D nicht geladen', w));
    await p.evaluate(() => { window.EPKonfig.setzeZelle(0, { L: 4, B: 3, boden: true }); window.EPKonfig.geheZu('masse'); });
    await oben('.kfg__top'); await shot('01-3d-ansicht');
    await p.click('[data-schalter="tuerOffen"]').catch(() => {}); await p.click('[data-schalter="transparent"]').catch(() => {}); await p.waitForTimeout(900); await shot('02-3d-tuer-offen-transparent');
    await p.click('[data-schalter="tuerOffen"]').catch(() => {}); await p.click('[data-schalter="transparent"]').catch(() => {});
    await p.click('[data-ansicht="plan"]'); await p.evaluate(() => window.EPKonfig.geheZu('tuer')); await oben('.kfg__top'); await shot('03-grundriss');
    // Kombizelle: 3D mit zwei Räumen
    await p.evaluate(() => { window.EPKonfig.setze({ art: 'kombi' }); window.EPKonfig.geheZu('masse'); }); await p.click('[data-ansicht="3d"]'); await p.waitForTimeout(900); await oben('.kfg__top'); await shot('04-kombizelle-3d');
    await p.click('[data-ansicht="plan"]'); await shot('05-kombizelle-grundriss'); await p.click('[data-ansicht="3d"]');
    // Preisleiste und Preisdetails
    await p.evaluate(() => { window.EPKonfig.setze({ art: 'normal' }); window.EPKonfig.setzeZelle(0, { L: 4, B: 3, boden: true }); window.EPKonfig.geheZu('technik'); }); await oben('.kfg__panel');
    await p.locator('.kfg__price').screenshot({ path: path.join(ziel, `06-preisleiste-${w}.jpg`), ...jpg }); console.log('konfig', '06-preisleiste', w);
    await p.click('[data-akt="details"]').catch(() => {}); await shot('07-preisdetails'); await p.keyboard.press('Escape');
    // Übersicht und Anfrage
    await p.evaluate(() => window.EPKonfig.geheZu('abschluss')); await oben('.kfg__panel'); await shot('08-uebersicht');
    await p.click('[data-akt="anfrage"]'); await shot('09-anfrage'); await p.keyboard.press('Escape');
    // PDF: erzeugen, speichern, erste Seite als Bild
    if (w === 1440) {
      await p.evaluate(() => window.EPKonfig.geheZu('abschluss')); await p.waitForTimeout(300);
      const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 30000 }), p.click('.kaktionen [data-akt="pdf"]')]);
      const pdf = path.join(ROOT, '_work/vorschau-konfiguration.pdf'); await dl.saveAs(pdf); console.log('PDF', fs.statSync(pdf).size, 'Bytes');
    }
    // Paneel-Bestellliste
    await p.goto(base + '/kalkulator.html?modus=paneele', { waitUntil: 'load' }); await p.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
    await p.evaluate(() => { window.EPKonfig.setze({ pl: [{ t: 'wand', mm: 100, l: 3, n: 12 }, { t: 'wand', mm: 80, l: 2.5, n: 8 }, { t: 'dach', mm: 100, l: 4, n: 6 }, { t: 'dach', mm: 60, l: 3.2, n: 4 }] }); const s = [...document.querySelectorAll('.kstep')].filter((b) => !b.parentNode.hidden).map((b) => b.dataset.schritt); window.EPKonfig.geheZu(s[1] || s[0]); });
    await p.waitForTimeout(300); if (!(await p.locator('[data-pl]').isVisible())) await p.evaluate(() => { const s = [...document.querySelectorAll('.kstep')].filter((b) => !b.parentNode.hidden).map((b) => b.dataset.schritt); for (const id of s) { window.EPKonfig.geheZu(id); if (document.querySelector('[data-pl]').offsetParent) break; } });
    await oben('[data-pl]'); await p.evaluate(() => scrollBy(0, -120)); await shot('10-paneel-bestellliste');
    await p.evaluate(() => window.EPKonfig.geheZu('abschluss')); await oben('.kfg__panel'); await shot('11-paneel-uebersicht');
    await ctx.close();
  }
  // PDF-Vorschau: das erzeugte PDF im PDF-Betrachter von Chrome öffnen und abbilden
  const pdf = path.join(ROOT, '_work/vorschau-konfiguration.pdf');
  if (fs.existsSync(pdf)) {
    try {
      const ctx = await browser.newContext({ viewport: { width: 1000, height: 1400 } }); const p = await ctx.newPage();
      await p.goto('file:///' + pdf.replace(/\\/g, '/') + '#toolbar=0&navpanes=0&view=FitH', { waitUntil: 'load' }); await p.waitForTimeout(3500);
      await p.screenshot({ path: path.join(ziel, '12-pdf-vorschau-seite-1.jpg'), ...jpg }); console.log('konfig', '12-pdf-vorschau');
      await p.goto('about:blank'); await p.goto('file:///' + pdf.replace(/\\/g, '/') + '#page=2&toolbar=0&navpanes=0&view=FitH', { waitUntil: 'load' }); await p.waitForTimeout(3500);
      await p.screenshot({ path: path.join(ziel, '13-pdf-vorschau-seite-2.jpg'), ...jpg }); console.log('konfig', '13-pdf-vorschau');
      await ctx.close();
    } catch (err) { console.log('PDF-Vorschau nicht abbildbar:', String(err.message).split('\n')[0]); }
  }
}

// Korrekturrunde 5: Ansichten am Smartphone, die in der Teamprüfung bemängelt wurden (3D-Steuerung, Tabellen, 320 px), und neue Hinweise
if (will('mobil')) {
  const ziel = dir('docs/screens/nachher');
  const zu = async (p, sel, dy = -90) => { await p.locator(sel).first().scrollIntoViewIfNeeded(); await p.evaluate(([s, d]) => { const el = document.querySelector(s); scrollTo(0, Math.max(0, el.getBoundingClientRect().top + scrollY + d)); }, [sel, dy]); await p.waitForTimeout(350); };
  for (const w of [390, 360, 320]) {
    const ctx = await kontext(w, w === 320 ? 640 : 844, base); const p = await ctx.newPage();
    const shot = async (n) => { await p.screenshot({ path: path.join(ziel, `${n}-${w}.jpg`), ...jpg }); console.log('mobil', n, w); };
    await p.goto(base + '/kalkulator.html', { waitUntil: 'load' }); await p.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
    await p.waitForFunction(() => document.querySelector('[data-view="3d"]').dataset.modus === '3d', null, { timeout: 30000 }).catch(() => console.log('3D nicht geladen', w));
    await zu(p, '.kfg__views, .kfg__stage', -70); await p.waitForTimeout(600); await shot('konfigurator-3d-steuerung');
    await laden(p, base + '/sandwichpaneele/'); await zu(p, 'main .table-wrap'); await shot('tabelle-karten');
    if (w === 390) {
      await laden(p, base + '/kaelteaggregate/'); await zu(p, 'main .table-wrap'); await shot('tabelle-karten-kaelteaggregate');
      await laden(p, base + '/rechner/paneelstaerke/'); await zu(p, '.tool__tab', -160); await shot('paneelberater-tabelle');
      await laden(p, base + '/rechner/kuehlzelle-groesse/'); await zu(p, '#gf-out', -70); await shot('groessenfinder-hinweis');
      await laden(p, base + '/rechner/kuehlzelle-stromverbrauch/'); await zu(p, '#sr-uw', -140); await shot('stromrechner-uwert-annahme'); await zu(p, '#sr-out1', -70); await shot('stromrechner-schaetzbereich');
      await p.goto(base + '/kalkulator.html?typ=tief', { waitUntil: 'load' }); await p.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
      await p.evaluate(() => { window.EPKonfig.setze({ paneel: '80' }); window.EPKonfig.geheZu('masse'); }); await p.waitForTimeout(500); await zu(p, '.ksonder', -260); await shot('konfigurator-tk-80mm-sonderfall');
    }
    if (w === 320) { await laden(p, base + '/kuehlzellen/'); await shot('kuehlzellen'); await laden(p, base + '/tiefkuehlzellen/'); await zu(p, 'main table.spec'); await shot('tiefkuehlzellen-datentabelle'); await laden(p, base + '/sandwichpaneele/'); await zu(p, 'main .btn-row .btn[href*="modus=paneele"], main .btn-row', -200); await shot('sandwichpaneele-schaltflaechen'); }
    await ctx.close();
  }
  const ctx = await kontext(1440, 900, base); const p = await ctx.newPage();
  await p.goto(base + '/kalkulator.html?typ=tief', { waitUntil: 'load' }); await p.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
  await p.waitForFunction(() => document.querySelector('[data-view="3d"]').dataset.modus === '3d', null, { timeout: 30000 }).catch(() => {});
  await p.evaluate(() => { window.EPKonfig.setze({ paneel: '80' }); window.EPKonfig.geheZu('masse'); }); await p.waitForTimeout(500); await zu(p, '.ksonder', -420); await p.waitForTimeout(600);
  await p.screenshot({ path: path.join(ziel, 'konfigurator-tk-80mm-sonderfall-1440.jpg'), ...jpg }); console.log('mobil', 'tk80', 1440);
  await ctx.close();
}
await browser.close(); srv.close();
process.exit(0);
