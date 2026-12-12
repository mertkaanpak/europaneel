// Cross-Browser-Prüfung mit Playwright: Firefox und WebKit (Safari-Motor), Chrome als Vergleich.
// Die Browser liegen im Arbeitsordner: PLAYWRIGHT_BROWSERS_PATH=_work/pw-browsers
//   node node_modules/playwright-core/cli.js install firefox webkit
//   node tests/tools/cross-browser.mjs            → docs/CROSS-BROWSER.md, Bilder in docs/screens/cross-browser/
// Fremde Server sind blockiert, formsubmit.co wird nie erreicht. WebKit unter Windows ist nicht Safari auf macOS/iOS:
// gleicher Motor, aber andere Schriften, kein Apple-WebGL, keine iOS-Besonderheiten.
import fs from 'node:fs';
import path from 'node:path';
import { start } from '../../_build/serve.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
process.env.PLAYWRIGHT_BROWSERS_PATH ||= path.join(ROOT, '_work/pw-browsers');
const { chromium, firefox, webkit } = await import('playwright-core'); // erst nach dem Setzen des Browser-Ordners laden
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const MOTOREN = { chrome: () => chromium.launch({ executablePath: CHROME, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), firefox: () => firefox.launch(), webkit: () => webkit.launch() };
const wahl = process.argv.slice(2).filter((a) => MOTOREN[a]); const liste = wahl.length ? wahl : ['chrome', 'firefox', 'webkit'];
const SITEMAP = [...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(new RegExp('<loc>https?://[^/]+([^<]*)</loc>', 'g'))].map((m) => m[1]);
const SEITEN = [...SITEMAP, '/danke.html', '/impressum/', '/datenschutz/', '/agb/'];
const BREITEN = { desktop: { width: 1440, height: 900 }, mobil: { width: 390, height: 844 } };
const shots = path.join(ROOT, 'docs/screens/cross-browser'); fs.mkdirSync(shots, { recursive: true });
const port = 8950 + Math.floor(Math.random() * 40); const srv = await start(port); const base = `http://127.0.0.1:${port}`;
const erg = {};

for (const name of liste) {
  const r = erg[name] = { version: '', seiten: 0, fehler: [], pruef: [], start: Date.now() };
  let browser;
  try { browser = await MOTOREN[name](); } catch (err) { r.nichtStartbar = String(err.message || err).split('\n')[0].slice(0, 300); console.log(name, 'NICHT STARTBAR', r.nichtStartbar); continue; }
  r.version = browser.version();
  const ok = (titel, wert, detail = '') => { r.pruef.push({ titel, ok: !!wert, detail: String(detail).slice(0, 200) }); console.log(`${name}: ${wert ? 'ok  ' : 'FEHL'} ${titel}${detail ? ' · ' + detail : ''}`); };
  const versuch = async (titel, fn) => { try { const d = await fn(); ok(titel, d !== false, typeof d === 'string' ? d : ''); } catch (err) { ok(titel, false, String(err.message || err).split('\n')[0]); } };
  async function seite(breite, opts = {}) {
    const v = BREITEN[breite];
    const ctx = await browser.newContext({ viewport: v, locale: 'de-DE', ...(name !== 'firefox' && breite === 'mobil' ? { isMobile: true, hasTouch: true, deviceScaleFactor: 2 } : {}), ...opts });
    await ctx.route('**/*', (route) => { const u = route.request().url(); if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return route.continue(); if (u.includes('formsubmit.co')) return route.fulfill({ status: 200, contentType: 'text/html', body: 'TEST-ATTRAPPE' }); return route.abort(); });
    const p = await ctx.newPage(); p.errors = [];
    p.on('pageerror', (e) => p.errors.push(String(e).slice(0, 200)));
    p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED|ERR_BLOCKED|net::|NS_ERROR|NS_BINDING|Failed to load resource|blocked|access control checks|Skipped ViewTransition/i.test(m.text())) p.errors.push(m.text().slice(0, 200)); });
    return p;
  }

  /* 1) Alle Seiten in zwei Breiten: Konsole, Überlauf, H1, Bilder, Einblendungen */
  for (const breite of Object.keys(BREITEN)) {
    const p = await seite(breite);
    for (const s of SEITEN) {
      p.errors.length = 0;
      try {
        await p.goto(base + s, { waitUntil: 'load', timeout: 30000 });
        if (s === '/kalkulator.html') await p.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
        await p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 500) { scrollTo(0, y); await new Promise((q) => setTimeout(q, 50)); } scrollTo(0, document.documentElement.scrollHeight); await new Promise((q) => setTimeout(q, 1600)); });
        const d = await p.evaluate(() => { const de = document.documentElement; return { ueber: de.scrollWidth - de.clientWidth, h1: document.querySelectorAll('h1').length, kaputt: [...document.images].filter((i) => i.complete && i.naturalWidth === 0 && !i.src.startsWith('data:')).length, versteckt: [...document.querySelectorAll('main [data-reveal]')].filter((el) => el.offsetParent && +getComputedStyle(el).opacity < 0.5).length }; });
        if (d.ueber > 1) r.fehler.push(`${s} ${breite}: Überlauf ${d.ueber}px`);
        if (d.h1 !== 1) r.fehler.push(`${s} ${breite}: ${d.h1} H1`);
        if (d.kaputt) r.fehler.push(`${s} ${breite}: ${d.kaputt} Bilder fehlen`);
        if (d.versteckt) r.fehler.push(`${s} ${breite}: ${d.versteckt} Elemente unsichtbar`);
        if (p.errors.length) r.fehler.push(`${s} ${breite}: Konsole ${p.errors.join(' | ')}`);
      } catch (err) { r.fehler.push(`${s} ${breite}: ${String(err.message || err).split('\n')[0].slice(0, 160)}`); }
      r.seiten++;
    }
    await p.context().close();
  }
  ok(`${SEITEN.length} Seiten × 2 Breiten ohne Konsolenfehler, Überlauf, fehlende Bilder`, r.fehler.length === 0, r.fehler.slice(0, 3).join(' ; '));

  /* 2) Navigation */
  await versuch('Mega-Menü öffnet per Klick und schließt mit Esc', async () => {
    const p = await seite('desktop'); await p.goto(base + '/', { waitUntil: 'load' });
    await p.click('.nav__item[data-menu] .nav__btn'); await p.waitForTimeout(600);
    const offen = await p.evaluate(() => { const m = document.querySelector('#m-sol'); const b = m.getBoundingClientRect(); return b.height > 100 && +getComputedStyle(m).opacity > 0.9; });
    await p.screenshot({ path: path.join(shots, `${name}-menue-1440.jpg`), type: 'jpeg', quality: 80 });
    await p.keyboard.press('Escape'); await p.waitForTimeout(500);
    const zu = await p.evaluate(() => document.querySelector('.nav__item[data-menu] .nav__btn').getAttribute('aria-expanded') === 'false');
    await p.context().close(); return offen && zu;
  });
  await versuch('Mobilmenü öffnet und schließt, Kontaktleiste erscheint nach dem Scrollen', async () => {
    const p = await seite('mobil'); await p.goto(base + '/', { waitUntil: 'load' });
    await p.click('.hdr__burger'); await p.waitForTimeout(500);
    const offen = await p.evaluate(() => !document.querySelector('#mnav').hidden);
    await p.screenshot({ path: path.join(shots, `${name}-mobilmenue-390.jpg`), type: 'jpeg', quality: 80 });
    await p.click('.hdr__burger'); await p.waitForTimeout(600);
    const zu = await p.evaluate(() => document.querySelector('#mnav').hidden);
    await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(700);
    const leiste = await p.evaluate(() => { const b = document.querySelector('.mobile-contact'); return !!b && getComputedStyle(b).visibility !== 'hidden' && b.getBoundingClientRect().top < innerHeight; });
    await p.context().close(); return offen && zu && leiste;
  });

  /* 3) Galerie */
  await versuch('Referenzen: Filter und Lightbox (Öffnen, Weiter, Esc)', async () => {
    const p = await seite('desktop'); await p.goto(base + '/referenzen/', { waitUntil: 'load' });
    const alle = await p.locator('[data-gal] .ztile:visible').count();
    const knopf = p.locator('[data-gfilter] button[data-f]:not([data-f="alle"])').first(); await knopf.click(); await p.waitForTimeout(500);
    const gefiltert = await p.locator('[data-gal] .ztile:visible').count();
    await p.locator('[data-gfilter] button[data-f="alle"]').click(); await p.waitForTimeout(300);
    await p.locator('[data-gal] .ztile:visible').first().click(); await p.waitForTimeout(600);
    const offen = await p.evaluate(() => { const d = document.querySelector('dialog.lightbox'); return !!d && d.open; });
    await p.screenshot({ path: path.join(shots, `${name}-lightbox-1440.jpg`), type: 'jpeg', quality: 80 });
    await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300); await p.keyboard.press('Escape'); await p.waitForTimeout(400);
    const zu = await p.evaluate(() => !document.querySelector('dialog.lightbox').open);
    await p.context().close(); if (!(gefiltert > 0 && gefiltert < alle && offen && zu)) throw new Error(`alle ${alle}, gefiltert ${gefiltert}, offen ${offen}, zu ${zu}`); return true;
  });

  /* 4) Konfigurator */
  for (const breite of ['desktop', 'mobil']) {
    const p = await seite(breite); const w = BREITEN[breite].width;
    try {
      await p.goto(base + '/kalkulator.html', { waitUntil: 'load' }); await p.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
      const preis = () => p.evaluate(() => document.querySelector('.kfg__price [data-preis]').textContent.replace(/\u00a0/g, ' '));
      ok(`Konfigurator ${breite}: Startpreis 2.842,00 €`, (await preis()).includes('2.842,00'), await preis());
      await p.waitForFunction(() => document.querySelector('[data-view="3d"]').dataset.modus !== 'laedt', null, { timeout: 30000 }).catch(() => {});
      const modus = await p.evaluate(() => document.querySelector('[data-view="3d"]').dataset.modus);
      r['modus3d_' + breite] = modus;
      ok(`Konfigurator ${breite}: Ansicht steht (3D oder 2D-Ersatz)`, ['3d', 'ersatz', 'wartet'].includes(modus), `Modus „${modus}“`);
      await p.waitForTimeout(800); await p.screenshot({ path: path.join(shots, `${name}-konfigurator-3d-${w}.jpg`), type: 'jpeg', quality: 80 });
      await p.evaluate(() => { window.EPKonfig.setze({ art: 'tief' }); window.EPKonfig.setzeZelle(0, { L: 4, B: 3 }); });
      const erwartet = await p.evaluate(() => window.EPKonfig.preis().gesamtText.replace(/\u00a0/g, ' '));
      ok(`Konfigurator ${breite}: Preis der Oberfläche = Preiskern nach Änderung (Tiefkühlzelle 4 × 3 m)`, (await preis()).includes(erwartet.replace(' €', '')), `${await preis()} / ${erwartet}`);
      await p.click('[data-ansicht="plan"]'); await p.waitForTimeout(500);
      ok(`Konfigurator ${breite}: Grundriss wird gezeichnet`, await p.evaluate(() => !!document.querySelector('[data-plan] svg') && document.querySelector('[data-plan] svg').getBoundingClientRect().height > 100));
      await p.screenshot({ path: path.join(shots, `${name}-konfigurator-grundriss-${w}.jpg`), type: 'jpeg', quality: 80 });
      if (breite === 'desktop') { // Tür per Tastatur verschieben
        const vor = await p.evaluate(() => window.EPKonfig.zustand().zellen[0].tuerPos);
        await p.focus('[data-griff]'); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(200);
        ok('Konfigurator desktop: Tür im Grundriss per Pfeiltaste verschiebbar', (await p.evaluate(() => window.EPKonfig.zustand().zellen[0].tuerPos)) !== vor);
      }
      for (let i = 0; i < 4; i++) { await p.click('.kfg__price [data-akt="weiter"]'); await p.waitForTimeout(350); }
      ok(`Konfigurator ${breite}: mit „Weiter“ bis zur Übersicht`, (await p.evaluate(() => window.EPKonfig.schritt())) === 'abschluss', await p.evaluate(() => window.EPKonfig.schritt()));
      await p.screenshot({ path: path.join(shots, `${name}-konfigurator-uebersicht-${w}.jpg`), type: 'jpeg', quality: 80 });
      ok(`Konfigurator ${breite}: Preisleiste ohne Überlappung (Preis, Schaltflächen)`, await p.evaluate(() => { const a = document.querySelector('.kpreis__w').getBoundingClientRect(); return [...document.querySelectorAll('.kfg__price button')].filter((b) => b.offsetParent).every((b) => { const r = b.getBoundingClientRect(); return r.left >= a.right - 1 || r.right <= a.left + 1; }); }));
      const pdf = await p.evaluate(async () => { try { const x = await window.EPKonfig.pdfTest(); return x ? 'ok' : 'leer'; } catch (err) { return 'Fehler: ' + err.message; } });
      ok(`Konfigurator ${breite}: PDF wird im Browser erzeugt`, pdf === 'ok', pdf);
      const link = await p.evaluate(() => window.EPKonfig.link());
      const q = await p.context().newPage(); await q.goto(link, { waitUntil: 'load' }); await q.waitForFunction(() => window.EPKonfig, null, { timeout: 15000 });
      ok(`Konfigurator ${breite}: teilbarer Link stellt die Konfiguration her`, await q.evaluate(() => { const z = window.EPKonfig.zustand(); return z.art === 'tief' && z.zellen[0].L === 4 && z.zellen[0].B === 3; })); await q.close();
      await p.click('[data-akt="anfrage"]'); await p.waitForTimeout(500);
      ok(`Konfigurator ${breite}: Anfrage-Dialog öffnet mit Konfigurationsnummer`, await p.evaluate(() => { const d = document.querySelector('#kfgAnfrage'); return d.open && /^EP-\d{6}-/.test(document.querySelector('[data-anfrage-nr]').textContent); }));
      await p.screenshot({ path: path.join(shots, `${name}-konfigurator-anfrage-${w}.jpg`), type: 'jpeg', quality: 80 });
      await p.click('#kfgForm button[type=submit]'); await p.waitForTimeout(300);
      ok(`Konfigurator ${breite}: leeres Formular wird nicht gesendet (Pflichtfelder)`, await p.evaluate(() => document.querySelector('#kfgAnfrage').open && location.pathname === '/kalkulator.html'));
      ok(`Konfigurator ${breite}: keine Konsolenfehler`, p.errors.length === 0, p.errors.join(' | '));
    } catch (err) { ok(`Konfigurator ${breite}: Ablauf`, false, String(err.message || err).split('\n')[0]); }
    await p.context().close();
  }

  /* 5) Kontaktformular und Planungshilfen */
  await versuch('Kontaktformular: Pflichtfelder greifen, Karte lädt erst nach Zustimmung', async () => {
    const p = await seite('desktop'); await p.goto(base + '/kontakt.html', { waitUntil: 'load' });
    const ohne = await p.evaluate(() => document.querySelectorAll('iframe').length);
    await p.locator('form[data-form="kontakt"] button[type=submit]').click(); await p.waitForTimeout(300);
    const bleibt = await p.evaluate(() => location.pathname === '/kontakt.html');
    await p.context().close(); return ohne === 0 && bleibt;
  });
  if (SITEMAP.includes('/rechner/kuehlzelle-groesse/')) {
    await versuch('Planungshilfen: Größenfinder rechnet bei Eingabe neu, Kältetechnik-Berater zeigt eine Tendenz', async () => {
      const p = await seite('mobil'); await p.goto(base + '/rechner/kuehlzelle-groesse/', { waitUntil: 'load' });
      await p.waitForSelector('form[data-tool][data-bereit]'); const vor = await p.textContent('[data-wert="aussen"]');
      await p.fill('#gf-rm', '12'); await p.waitForTimeout(200); const nach = await p.textContent('[data-wert="aussen"]');
      await p.screenshot({ path: path.join(shots, `${name}-groessenfinder-390.jpg`), type: 'jpeg', quality: 80 });
      await p.goto(base + '/rechner/kaeltetechnik/', { waitUntil: 'load' }); await p.waitForSelector('form[data-tool][data-bereit]');
      for (const [n, v] of [['raum', 'kritisch'], ['leise', 'nein'], ['bedarf', 'klein'], ['montage', 'egal']]) await p.locator(`label.choice:has(input[name="${n}"][value="${v}"])`).click(); // Klick auf die sichtbare Beschriftung, wie ein Besucher
      await p.waitForTimeout(200); const t = await p.getAttribute('[data-wert="tendenz"]', 'data-tendenz');
      const sauber = p.errors.length === 0; await p.context().close(); return vor !== nach && t === 'split' && sauber;
    });
  }
  // Korrekturrunde 5: Mobil-Ansichten aus der Teamprüfung
  await versuch('Mobil 390 px: 3D-Steuerleiste vollständig sichtbar, nichts abgeschnitten, kein Wischen', async () => {
    const p = await seite('mobil'); await p.goto(base + '/kalkulator.html', { waitUntil: 'load' }); await p.waitForFunction(() => window.EPKonfig, null, { timeout: 20000 });
    await p.waitForFunction(() => document.querySelector('[data-view="3d"]').dataset.modus !== 'laedt', null, { timeout: 30000 }).catch(() => {});
    const d = await p.evaluate(() => { const bar = document.querySelector('.kview__bar'), vw = document.documentElement.clientWidth; const c = [...bar.querySelectorAll('.kchip')].filter((x) => x.offsetParent).map((x) => x.getBoundingClientRect()); const bild = document.querySelector('.kview__canvas').getBoundingClientRect(); return { n: c.length, modus: document.querySelector('[data-view="3d"]').dataset.modus, aussen: c.filter((b) => b.left < 0 || b.right > vw + 0.5).length, zeilen: new Set(c.map((b) => Math.round(b.top))).size, wischen: bar.scrollWidth > bar.clientWidth + 1, ueberBild: bar.getBoundingClientRect().top < bild.bottom - 1 }; });
    await p.locator('.kview__bar').scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(shots, `${name}-3d-steuerung-390.jpg`), type: 'jpeg', quality: 80 });
    await p.context().close(); const soll = d.modus === '3d' ? 9 : 1;
    return d.n === soll && d.aussen === 0 && !d.wischen && !d.ueberBild && d.zeilen <= 2 ? `${d.n} Schaltflächen in ${d.zeilen} Zeilen, Modus „${d.modus}“` : false;
  });
  await versuch('Mobil 390 und 320 px: Vergleichstabellen als Karten, keine Spalte außerhalb des Bildschirms', async () => {
    let karten = 0;
    for (const v of [{ width: 390, height: 844 }, { width: 320, height: 640 }]) {
      const p = await seite('mobil', { viewport: v });
      for (const s of ['/sandwichpaneele/', '/kaelteaggregate/', '/kuehlhaustueren/', '/rechner/paneelstaerke/', '/ratgeber/monoblock-oder-split/']) {
        await p.goto(base + s, { waitUntil: 'load' });
        const d = await p.evaluate(() => { const vw = document.documentElement.clientWidth; const z = [...document.querySelectorAll('main .table-wrap td')].filter((c) => c.offsetParent); return { n: z.length, aussen: z.filter((c) => { const b = c.getBoundingClientRect(); return b.right > vw + 1 || b.left < -1 || b.width === 0; }).length, wischen: [...document.querySelectorAll('main .table-wrap')].some((w) => w.scrollWidth > w.clientWidth + 1), namen: z.filter((c) => c.dataset.l).every((c) => getComputedStyle(c, '::before').content.length > 2), seite: document.documentElement.scrollWidth - vw }; });
        if (!d.n || d.aussen || d.wischen || !d.namen || d.seite > 1) throw new Error(`${s} bei ${v.width}: ${JSON.stringify(d)}`); karten += d.n;
        if (s === '/sandwichpaneele/' && v.width === 390) { await p.locator('main .table-wrap').first().scrollIntoViewIfNeeded(); await p.screenshot({ path: path.join(shots, `${name}-tabelle-karten-390.jpg`), type: 'jpeg', quality: 80 }); }
      }
      await p.context().close();
    }
    return `${karten} Zellen geprüft`;
  });
  await versuch('Mobil 320 px: Leistungsseiten und Übersicht der Planungshilfen ohne Überlauf und ohne abgeschnittenen Kopfbereich', async () => {
    const p = await seite('mobil', { viewport: { width: 320, height: 640 } });
    for (const s of ['/kuehlzellen/', '/tiefkuehlzellen/', '/sandwichpaneele/', '/branchen/lebensmittelhandel-hofladen/', '/rechner/', '/kontakt.html']) {
      await p.goto(base + s, { waitUntil: 'load' });
      const d = await p.evaluate(() => { const vw = document.documentElement.clientWidth; return { seite: document.documentElement.scrollWidth - vw, breit: [...document.querySelectorAll('main :is(h1, p, .btn, .btn-row, table, .eyebrow)')].filter((el) => { const b = el.getBoundingClientRect(); return b.width > 0 && b.right > vw + 1 && !el.closest('[hidden],.sr-only,.table-wrap'); }).length }; });
      if (d.seite > 1 || d.breit) throw new Error(`${s}: ${JSON.stringify(d)}`);
    }
    await p.context().close(); return true;
  });
  await versuch('Tiefkühlung mit 80 mm: Sonderfall-Hinweis mit Bestätigung, Preis unverändert', async () => {
    const p = await seite('desktop'); await p.goto(base + '/kalkulator.html?typ=tief', { waitUntil: 'load' }); await p.waitForFunction(() => window.EPKonfig, null, { timeout: 20000 });
    await p.evaluate(() => { window.EPKonfig.setze({ paneel: '100' }); window.EPKonfig.geheZu('masse'); }); const preis = () => p.evaluate(() => document.querySelector('.kfg__price [data-preis]').textContent);
    const p100 = await preis(); await p.evaluate(() => window.EPKonfig.setze({ paneel: '80' })); await p.waitForTimeout(200);
    const sichtbar = await p.locator('.ksonder').isVisible(); await p.locator('input[name="tk80ok"]').check(); const okk = await p.evaluate(() => window.EPKonfig.zustand().tk80ok);
    const p80 = await preis(); const sauber = p.errors.length === 0; await p.context().close(); return sichtbar && okk && p100 === p80 && sauber ? p80 : false;
  });
  r.dauer = Math.round((Date.now() - r.start) / 1000);
  await browser.close();
}
srv.close();
fs.mkdirSync(path.join(ROOT, '_work'), { recursive: true }); fs.writeFileSync(path.join(ROOT, '_work/cross-browser.json'), JSON.stringify(erg, null, 1));

if (!wahl.length) {
  const kopf = { chrome: 'Chrome (Chromium)', firefox: 'Firefox (Gecko)', webkit: 'WebKit (Safari-Motor)' };
  const titel = [...new Set(liste.flatMap((n) => (erg[n].pruef || []).map((x) => x.titel)))];
  const zelle = (n, t) => { const e = erg[n]; if (e.nichtStartbar) return 'ungeprüft'; const x = e.pruef.find((y) => y.titel === t); return !x ? '–' : x.ok ? 'bestanden' : `**Fehler**${x.detail ? ': ' + x.detail.replace(/\|/g, '/') : ''}`; };
  fs.writeFileSync(path.join(ROOT, 'docs/CROSS-BROWSER.md'), `# Cross-Browser-Prüfung

Stand: ${new Date().toLocaleString('de-DE')}. Werkzeug: Playwright ${JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/playwright-core/package.json'), 'utf8')).version}, \`node tests/tools/cross-browser.mjs\`. Lokale Vorschau, fremde Server blockiert.

| Motor | Version | Status | Seitenaufrufe | Dauer |
|---|---|---|---:|---:|
${liste.map((n) => `| ${kopf[n]} | ${erg[n].version || '–'} | ${erg[n].nichtStartbar ? 'nicht startbar: ' + erg[n].nichtStartbar.replace(/\|/g, '/') : erg[n].pruef.every((x) => x.ok) ? 'alle Prüfungen bestanden' : erg[n].pruef.filter((x) => !x.ok).length + ' Prüfung(en) mit Fehler'} | ${erg[n].seiten || 0} | ${erg[n].dauer || 0} s |`).join('\n')}

## Prüfungen

| Prüfung | ${liste.map((n) => kopf[n]).join(' | ')} |
|---|${liste.map(() => '---').join('|')}|
${titel.map((t) => `| ${t} | ${liste.map((n) => zelle(n, t)).join(' | ')} |`).join('\n')}

3D-Ansicht im Konfigurator je Motor (Desktop / Mobil): ${liste.map((n) => `${kopf[n]}: ${erg[n].modus3d_desktop || '–'} / ${erg[n].modus3d_mobil || '–'}`).join(' · ')}. „3d“ = WebGL-Ansicht, „ersatz“ = isometrische 2D-Darstellung, weil der Test-Browser kein WebGL bereitstellt.

${liste.some((n) => (erg[n].fehler || []).length) ? '## Auffälligkeiten je Seite\n\n' + liste.filter((n) => (erg[n].fehler || []).length).map((n) => `**${kopf[n]}**\n\n${erg[n].fehler.map((f) => '- ' + f).join('\n')}`).join('\n\n') + '\n\n' : ''}${fs.existsSync(path.join(ROOT, 'docs/CROSS-BROWSER-NOTIZEN.md')) ? fs.readFileSync(path.join(ROOT, 'docs/CROSS-BROWSER-NOTIZEN.md'), 'utf8') : ''}`);
}
console.log('\nZusammenfassung:', liste.map((n) => `${n}: ${erg[n].nichtStartbar ? 'nicht startbar' : erg[n].pruef.filter((x) => x.ok).length + '/' + erg[n].pruef.length}`).join(', '));
process.exit(0);
