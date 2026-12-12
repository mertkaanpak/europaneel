// Browser-Tests der Planungshilfen unter /rechner/ (echtes Chrome, lokaler Server, fremde Server blockiert).
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { env } from './_helper.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const AXE = fs.readFileSync(path.join(ROOT, 'node_modules/axe-core/axe.min.js'), 'utf8');
const SEITEN = ['/rechner/', '/rechner/kuehlzelle-groesse/', '/rechner/paneelstaerke/', '/rechner/kuehlzelle-stromverbrauch/', '/rechner/kaeltetechnik/'];
let e;
before(async () => { e = await env({}); });
after(async () => { await e.close(); });
async function oeffne(pfad, view = 'desktop', ctx = {}) {
  const p = await e.page(view, { reducedMotion: 'reduce', ...ctx });
  await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((x) => { if (!x.hadRecentInput) window.__cls += x.value; })).observe({ type: 'layout-shift', buffered: true }); });
  await p.goto(e.base + pfad, { waitUntil: 'load' });
  if (pfad.startsWith('/rechner/') && pfad !== '/rechner/') await p.waitForSelector('form[data-tool][data-bereit]');
  return p;
}
const text = (p, sel) => p.locator(sel).first().textContent();

test('Größenfinder: rechnet bei jeder Eingabe, Komma und Punkt, Regale und Paletten, Übergabe an den Konfigurator', async () => {
  const p = await oeffne('/rechner/kuehlzelle-groesse/');
  assert.equal(await text(p, '[data-wert="aussen"]'), '3,2 × 2,1 m');
  await p.fill('#gf-rm', '12'); assert.equal(await text(p, '[data-wert="aussen"]'), '6,2 × 2,1 m');
  await p.fill('#gf-rt', '0.6'); assert.equal(await text(p, '[data-wert="aussen"]'), '6,2 × 2,3 m');
  await p.locator('label.choice:has(input[name="anordnung"][value="einseitig"])').click(); assert.equal(await text(p, '[data-wert="aussen"]'), '12,2 × 1,7 m');
  assert.match(await text(p, '#gf-out'), /Ab 12 m Seitenlänge empfehlen wir die persönliche Planung/);
  await p.selectOption('#gf-p', '120'); assert.equal(await text(p, '[data-wert="aussen"]'), '12,3 × 1,8 m');
  // ungültige Eingabe: Feld markiert, verständlicher Hinweis, kein altes Ergebnis
  await p.fill('#gf-rm', 'abc');
  assert.equal(await p.evaluate(() => document.querySelector('[data-feld="regalMeter"]').classList.contains('is-invalid')), true);
  assert.equal(await p.getAttribute('#gf-rm', 'aria-invalid'), 'true');
  assert.match(await text(p, '#gf-out'), /Bitte prüfen Sie die markierten Eingaben/); assert.equal(await p.locator('[data-wert="aussen"]').count(), 0);
  // Paletten
  await p.locator('label.choice:has(input[name="modus"][value="palette"])').click();
  assert.equal(await p.locator('#gf-n').isVisible(), true); assert.equal(await p.locator('#gf-rm').isVisible(), false);
  assert.equal(await text(p, '[data-wert="aussen"]'), '4,0 × 3,2 m'); // 4 Paletten, 120 mm
  await p.selectOption('#gf-typ', 'tief');
  const link = await p.getAttribute('[data-tool-link]', 'href'); assert.equal(link, '/kalkulator.html?typ=tief&L=4.0&B=3.2');
  // Zurücksetzen stellt die Startwerte her
  await p.click('button[type="reset"]'); await p.waitForTimeout(100); assert.equal(await text(p, '[data-wert="aussen"]'), '3,2 × 2,1 m');
  // Übergabe: der Konfigurator startet mit genau diesen Maßen
  await p.locator('label.choice:has(input[name="modus"][value="palette"])').click(); await p.selectOption('#gf-typ', 'tief');
  await Promise.all([p.waitForURL(/kalkulator\.html/), p.click('[data-tool-link]')]);
  await p.waitForFunction(() => window.EPKonfig, null, { timeout: 10000 });
  const z = await p.evaluate(() => window.EPKonfig.zustand());
  assert.equal(z.art, 'tief'); assert.equal(z.zellen[0].L, 3.9); assert.equal(z.zellen[0].B, 3.1); assert.equal(z.zellen[0].boden, true);
  assert.deepEqual(p.errors, []); await p.context().close();
});

test('Paneelstärken-Berater: Bereiche, Tabelle, Hinweise außerhalb der Richtwerte', async () => {
  const p = await oeffne('/rechner/paneelstaerke/');
  assert.equal(await text(p, '[data-wert="bereich"]'), 'Pluskühlung');
  assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#pb-out tbody tr')].map((r) => r.dataset.mm + ':' + r.dataset.lage)), ['80:ueblich', '100:ueblich', '120:darueber']);
  await p.fill('#pb-s', '-20'); await p.fill('#pb-u', '20');
  assert.equal(await text(p, '[data-wert="bereich"]'), 'Tiefkühlung'); assert.match(await text(p, '#pb-out'), /Temperaturdifferenz 40 K/); assert.match(await text(p, '#pb-out'), /80 mm reichen für den Tiefkühlbereich in der Regel nicht aus/);
  assert.match(await text(p, '#pb-out tbody tr[data-mm="100"]'), /7,2 bis 8,8 W/);
  assert.equal(await p.getAttribute('[data-tool-link]', 'href'), '/kalkulator.html?typ=tief');
  await p.fill('#pb-s', '-30'); assert.equal(await text(p, '[data-wert="bereich"]'), 'Unter −25 °C'); assert.match(await text(p, '#pb-out'), /technisch geprüft/);
  await p.fill('#pb-s', '-5'); assert.match(await text(p, '#pb-out'), /Richtwerte decken das nicht ab/);
  await p.fill('#pb-s', '10'); await p.fill('#pb-u', '5'); assert.match(await text(p, '#pb-out'), /nicht wärmer als die Zelle/);
  await p.fill('#pb-s', '99'); assert.match(await text(p, '#pb-out'), /Bitte prüfen Sie die markierten Eingaben/);
  assert.deepEqual(p.errors, []); await p.context().close();
});

test('Stromverbrauchsrechner: Schätzwert der Hülle, Stromkosten nur aus eigenen Angaben, Annahmen sichtbar', async () => {
  const p = await oeffne('/rechner/kuehlzelle-stromverbrauch/');
  assert.equal(await text(p, '#sr-out1 [data-wert="watt"]'), 'rund 148 bis 181 W');
  assert.match(await text(p, '#sr-out1'), /Schätzbereich, nur die Hülle/); assert.match(await text(p, '#sr-out1'), /Nicht enthalten:/); assert.match(await text(p, '#sr-out1'), /kein Stromverbrauch und keine Auslegung/);
  await p.locator('label.choice:has(input[name="boden"][value="nein"])').click();
  assert.equal(await text(p, '#sr-out1 [data-wert="watt"]'), 'rund 120 bis 146 W'); assert.match(await text(p, '#sr-out1'), /Ohne Bodenelement wird der Boden nicht mitgerechnet/);
  await p.selectOption('#sr-p', '120'); assert.equal(await text(p, '#sr-out1 [data-wert="watt"]'), 'rund 113 bis 120 W');
  assert.equal(await p.locator('#sr-out1').getByText('Stromanteil der Hülle je Jahr').count(), 0, 'ohne Leistungszahl kein Stromanteil');
  await p.fill('#sr-c', '2,5'); assert.match(await text(p, '#sr-out1'), /Stromanteil der Hülle je Jahr/); assert.match(await text(p, '#sr-out1'), /bei Leistungszahl 2,5/);
  // Teil 2: leer, bis der Besucher eigene Werte einträgt
  assert.match(await text(p, '#sr-out2'), /Tragen Sie Leistungsaufnahme und Laufzeit ein/);
  for (const id of ['#sr-kw', '#sr-st', '#sr-pr']) assert.equal(await p.inputValue(id), '', `${id} ohne Vorgabe`);
  await p.fill('#sr-kw', '1,2'); await p.fill('#sr-st', '14');
  assert.equal(await text(p, '#sr-out2 [data-wert="kwhJahr"]'), '6.132 kWh pro Jahr'); assert.equal((await text(p, '#sr-out2')).includes('€'), false);
  await p.fill('#sr-pr', '30'); assert.match(await text(p, '#sr-out2'), /1\.839,60 €/); assert.match(await text(p, '#sr-out2'), /153,30 €/); assert.match(await text(p, '#sr-out2'), /Schätzwert aus Ihren Angaben/);
  await p.fill('#sr-st', '30'); assert.match(await text(p, '#sr-out2'), /Bitte prüfen Sie die markierten Eingaben/);
  // Annahmen stehen auf der Seite
  const seite = await p.evaluate(() => document.querySelector('main').textContent);
  for (const t of ['Annahmen und Grenzen', 'U-Wert × Hüllfläche × Temperaturdifferenz', 'kein Herstellerwert', 'Maßgeblich ist das Datenblatt des gelieferten Paneels', 'Einen Verbrauch zusagen. Alle Ergebnisse sind Schätzwerte']) assert.ok(seite.includes(t), t);
  assert.deepEqual(p.errors, []); await p.context().close();
});

test('Kältetechnik-Berater: vier Fragen, Tendenz mit Gründen, Zielkonflikt, kein Gerät', async () => {
  const p = await oeffne('/rechner/kaeltetechnik/');
  assert.match(await text(p, '#kb-out'), /Beantworten Sie die vier Fragen/);
  const wahl = async (n, v) => p.locator(`label.choice:has(input[name="${n}"][value="${v}"])`).click();
  await wahl('raum', 'belueftet'); await wahl('leise', 'nein'); await wahl('bedarf', 'klein');
  assert.match(await text(p, '#kb-out'), /Beantworten Sie die vier Fragen/, 'erst nach allen vier Antworten');
  await wahl('montage', 'einfach');
  assert.equal(await p.getAttribute('[data-wert="tendenz"]', 'data-tendenz'), 'steckerfertig'); assert.match(await text(p, '#kb-out'), /Huckepack oder Monoblock/);
  await wahl('raum', 'kritisch'); assert.equal(await p.getAttribute('[data-wert="tendenz"]', 'data-tendenz'), 'abwaegen');
  await wahl('montage', 'egal'); assert.equal(await p.getAttribute('[data-wert="tendenz"]', 'data-tendenz'), 'split'); assert.match(await text(p, '#kb-out'), /Abwärme draußen/);
  await wahl('raum', 'aussen'); await wahl('bedarf', 'gross'); assert.match(await text(p, '#kb-out'), /im Freien/);
  assert.match(await text(p, '#kb-out'), /Tendenz, keine Auslegung/); assert.doesNotMatch(await text(p, '#kb-out'), /\d+\s?kW|R290|Modell/);
  // Tastatur: Antworten mit Pfeiltasten wählbar
  await p.click('button[type="reset"]'); await p.waitForTimeout(100); assert.match(await text(p, '#kb-out'), /Beantworten Sie die vier Fragen/);
  await p.focus('input[name="raum"][value="belueftet"]'); await p.keyboard.press('ArrowDown');
  assert.equal(await p.evaluate(() => document.querySelector('input[name="raum"]:checked').value), 'kritisch');
  assert.deepEqual(p.errors, []); await p.context().close();
});

test('Planungshilfen: Startergebnis ohne JavaScript, keine Layout-Verschiebung, kein Überlauf, keine Übertragung, nichts gespeichert', async () => {
  const n0 = e.external.length;
  for (const view of ['desktop', 'tablet', 'mobil', 'klein']) for (const s of SEITEN) {
    const p = await oeffne(s, view); await p.waitForTimeout(250);
    const r = await p.evaluate(() => ({ ueber: document.documentElement.scrollWidth - document.documentElement.clientWidth, cls: window.__cls, h1: document.querySelectorAll('h1').length, speicher: Object.keys(localStorage).length + Object.keys(sessionStorage).length, klein: [...document.querySelectorAll('main .tool input:not([type=radio]), main .tool select, main .tool button, main .tool .choice span')].filter((el) => el.offsetParent && el.getBoundingClientRect().height < 43.5).length }));
    assert.ok(r.ueber <= 1, `${s} ${view}: Überlauf ${r.ueber}`); assert.ok(r.cls < 0.02, `${s} ${view}: Layout-Verschiebung ${r.cls}`); assert.equal(r.h1, 1);
    assert.equal(r.speicher, 0, `${s}: nichts im Browser gespeichert`); assert.equal(r.klein, 0, `${s} ${view}: Bedienelemente mindestens 44 px`);
    assert.deepEqual(p.errors, []); await p.context().close();
  }
  assert.equal(e.external.length, n0, 'keine Anfrage an fremde Server');
  const ctx = await e.browser.newContext({ javaScriptEnabled: false }); const q = await ctx.newPage();
  await q.goto(e.base + '/rechner/kuehlzelle-groesse/'); assert.equal(await q.locator('[data-wert="aussen"]').textContent(), '3,2 × 2,1 m');
  await q.goto(e.base + '/rechner/kuehlzelle-stromverbrauch/'); assert.equal(await q.locator('#sr-out1 [data-wert="watt"]').textContent(), 'rund 148 bis 181 W');
  assert.match(await q.locator('noscript').first().textContent(), /Ohne JavaScript sehen Sie das Ergebnis für die Startwerte/);
  await ctx.close();
});

test('Planungshilfen: Barrierefreiheit (axe-core, WCAG 2.2 A/AA) mit Start- und Ergebniszustand, Desktop und Mobil', async () => {
  const fehler = [];
  for (const view of ['desktop', 'mobil']) for (const s of SEITEN) {
    const p = await oeffne(s, view);
    if (s.includes('kaeltetechnik')) for (const [n, v] of [['raum', 'kritisch'], ['leise', 'ja'], ['bedarf', 'gross'], ['montage', 'einfach']]) await p.locator(`label.choice:has(input[name="${n}"][value="${v}"])`).click();
    if (s.includes('stromverbrauch')) { await p.fill('#sr-kw', '1,2'); await p.fill('#sr-st', '14'); await p.fill('#sr-pr', '30'); await p.fill('#sr-c', '99'); }
    await p.evaluate(AXE);
    const r = await p.evaluate(async () => (await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } })).violations.map((v) => `${v.id}: ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`));
    for (const x of r) fehler.push(`${s} ${view}: ${x}`);
    await p.context().close();
  }
  assert.deepEqual(fehler, []);
});

test('Planungshilfen: Einbindung in Menü, Mobilmenü, Fuß, Ratgeber und Leistungsseiten', async () => {
  const p = await oeffne('/', 'desktop');
  await p.click('.nav__item[data-menu] .nav__btn'); await p.waitForTimeout(400);
  assert.equal(await p.locator('#m-sol a[href="/rechner/"]').isVisible(), true, 'im Mega-Menü');
  assert.ok(await p.locator('.ftr a[href="/rechner/"]').count() >= 1, 'im Fuß');
  await p.context().close();
  const m = await oeffne('/', 'mobil'); await m.click('.hdr__burger'); await m.waitForTimeout(400);
  assert.ok(await m.locator('#mnav a[href="/rechner/"]').count() >= 1, 'im Mobilmenü'); await m.context().close();
  const q = await oeffne('/rechner/', 'desktop');
  for (const [seite, ziel] of [['/ratgeber/', '/rechner/kuehlzelle-groesse/'], ['/ratgeber/paneelstaerke-kuehlzelle/', '/rechner/paneelstaerke/'], ['/ratgeber/kuehlzelle-stromverbrauch/', '/rechner/kuehlzelle-stromverbrauch/'], ['/ratgeber/monoblock-oder-split/', '/rechner/kaeltetechnik/'], ['/ratgeber/kuehlzelle-planen/', '/rechner/kuehlzelle-groesse/'], ['/kaelteaggregate/', '/rechner/kaeltetechnik/'], ['/sandwichpaneele/', '/rechner/paneelstaerke/'], ['/kuehlzellen/', '/rechner/paneelstaerke/']]) {
    await q.goto(e.base + seite, { waitUntil: 'domcontentloaded' }); assert.ok(await q.locator(`main a[href="${ziel}"]`).count() >= 1, `${seite} verlinkt ${ziel}`);
  }
  await q.goto(e.base + '/rechner/', { waitUntil: 'load' }); await q.click('.tool-card >> nth=3'); await q.waitForURL(/kaeltetechnik/);
  assert.equal(await q.locator('.crumbs a[href="/rechner/"]').count(), 1, 'Brotkrume zurück zur Übersicht');
  await q.context().close();
});

test('Korrekturrunde 5: U-Wert sichtbar und änderbar, folgt der Paneelstärke, eigener Wert rechnet exakt; keine Quellenbehauptung', async () => {
  const p = await oeffne('/rechner/kuehlzelle-stromverbrauch/');
  assert.equal(await p.inputValue('#sr-uw'), '0,20'); assert.ok(await p.locator('#sr-uw').isVisible());
  assert.match(await text(p, '#sr-out1'), /Angenommener U-Wert/); assert.match(await text(p, '#sr-out1'), /0,20 W\/\(m²·K\) \(Annahme, änderbar\)/); assert.match(await text(p, '#sr-out1 [data-u-hinweis]'), /kein Herstellerwert/);
  await p.selectOption('#sr-p', '120'); assert.equal(await p.inputValue('#sr-uw'), '0,175'); assert.equal(await text(p, '#sr-out1 [data-wert="watt"]'), 'rund 140 bis 148 W');
  await p.selectOption('#sr-p', '100'); assert.equal(await p.inputValue('#sr-uw'), '0,20');
  await p.fill('#sr-uw', '0,3'); assert.equal(await text(p, '#sr-out1 [data-wert="watt"]'), 'rund 247 W'); assert.match(await text(p, '#sr-out1'), /Schätzwert mit Ihrem U-Wert/); assert.match(await text(p, '#sr-out1'), /Ihre Eingabe/);
  await p.selectOption('#sr-p', '80'); assert.equal(await p.inputValue('#sr-uw'), '0,3', 'eigener Wert bleibt beim Wechsel der Stärke');
  await p.fill('#sr-uw', '9'); await p.locator('#sr-uw').blur(); assert.match(await text(p, '#sr-out1'), /Bitte prüfen Sie die markierten Eingaben/);
  await p.fill('#sr-uw', ''); assert.equal(await text(p, '#sr-out1 [data-wert="watt"]'), 'rund 189 bis 222 W');
  for (const s of ['/rechner/', '/rechner/paneelstaerke/', '/rechner/kuehlzelle-stromverbrauch/', '/sandwichpaneele/', '/ratgeber/paneelstaerke-kuehlzelle/']) {
    await p.goto(e.base + s); const t = await p.evaluate(() => document.querySelector('main').textContent);
    assert.doesNotMatch(t, /Datenblättern mehrerer|aus Herstellerangaben|mit Quelle veröffentlicht/, s);
    if (s !== '/rechner/') assert.match(t, /kein Herstellerwert/, s);
  }
  assert.deepEqual(p.errors, []); await p.context().close();
});

test('Korrekturrunde 5: Größenfinder nennt die Grenzen direkt am Ergebnis und am Übergabe-Button', async () => {
  for (const view of ['desktop', 'mobil']) {
    const p = await oeffne('/rechner/kuehlzelle-groesse/', view);
    const SATZ = 'Nur Platzgeometrie. Verdampfer, Stützen, Türschwenkbereich, Fluchtwege und Lasten nicht berücksichtigt. Vor Bestellung Aufmaß und Transportweg prüfen.';
    assert.equal((await text(p, '#gf-out [data-geometrie]')).trim(), SATZ);
    assert.match(await text(p, '#gf-out [data-geometrie-knopf]'), /Nur Platzgeometrie: Vor Bestellung Aufmaß und Transportweg prüfen\./);
    const r = await p.evaluate(() => { const b = (s) => document.querySelector(s).getBoundingClientRect(); return { gross: b('#gf-out [data-wert="aussen"]'), hinweis: b('#gf-out [data-geometrie]'), knopf: b('#gf-out [data-tool-link]'), amKnopf: b('#gf-out [data-geometrie-knopf]') }; });
    assert.ok(r.hinweis.top > r.gross.top && r.hinweis.top - r.gross.bottom < 120, 'Hinweis direkt unter dem Ergebnis'); assert.ok(r.amKnopf.top - r.knopf.bottom < 40 && r.amKnopf.top >= r.knopf.bottom, 'Hinweis direkt unter dem Button');
    await p.fill('#gf-rm', '9'); assert.equal((await text(p, '#gf-out [data-geometrie]')).trim(), SATZ, 'bleibt nach neuer Rechnung');
    await p.context().close();
  }
});

test('Korrekturrunde 5: Übersicht zeigt die vier Werkzeuge im ersten Bildschirm (1440 × 900 und 1280 × 720)', async () => {
  for (const view of ['desktop', 'laptop']) {
    const p = await oeffne('/rechner/', view);
    const r = await p.evaluate(() => [...document.querySelectorAll('.phero .tool-quick a')].map((a) => ({ href: a.getAttribute('href'), unten: a.getBoundingClientRect().bottom, sichtbar: a.offsetParent !== null })));
    assert.deepEqual(r.map((x) => x.href), ['/rechner/kuehlzelle-groesse/', '/rechner/paneelstaerke/', '/rechner/kuehlzelle-stromverbrauch/', '/rechner/kaeltetechnik/']);
    for (const x of r) assert.ok(x.sichtbar && x.unten <= (view === 'desktop' ? 900 : 720), `${view}: ${x.href} endet bei ${Math.round(x.unten)} px`);
    await p.context().close();
  }
  const m = await oeffne('/rechner/', 'mobil'); assert.equal(await m.locator('.phero .tool-quick a').count(), 4);
  for (const a of await m.locator('.phero .tool-quick a').all()) assert.ok((await a.boundingBox()).height >= 44);
  await m.context().close();
});
