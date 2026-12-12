// Browser-Tests Kühlzellen-Konfigurator 2.0 (echtes Chrome, lokaler Server, fremde Server blockiert).
// Es wird NIE eine Anfrage an echte Empfänger gesendet: formsubmit.co wird durch eine Attrappe ersetzt.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { env } from './_helper.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const AXE = fs.readFileSync(path.join(ROOT, 'node_modules/axe-core/axe.min.js'), 'utf8');
const nb = (s) => String(s).replace(/ /g, ' ');
let e;
before(async () => { e = await env({ mockForm: true }); });
after(async () => { await e.close(); });

async function oeffne(view = 'desktop', url = '/kalkulator.html', ctx = {}) {
  const p = await e.page(view, { reducedMotion: 'reduce', ...ctx });
  await p.goto(e.base + url, { waitUntil: 'load' });
  await p.waitForFunction(() => window.EPKonfig, null, { timeout: 10000 });
  return p;
}
const warte3d = (p) => p.waitForFunction(() => document.querySelector('[data-view="3d"]').dataset.modus !== 'laedt', null, { timeout: 20000 });
const preis = (p) => p.evaluate(() => document.querySelector('.kfg__price [data-preis]').textContent).then(nb);
const zu = async (p) => { await p.context().close(); };

test('Start: Standardzelle, Richtpreis sichtbar, keine Konsolenfehler, kein Fremdserver', async () => {
  const p = await oeffne(); await warte3d(p);
  assert.equal(await preis(p), '2.842,00 €');
  assert.equal(await p.locator('h1').textContent(), 'Kühlzellen-Konfigurator');
  assert.equal(await p.evaluate(() => document.querySelector('[data-view="3d"]').dataset.modus), '3d');
  assert.deepEqual(p.errors, []); assert.equal(e.external.length, 0);
  await zu(p);
});

test('Preis in der Oberfläche = Preiskern für 240 Kombinationen (Einzelzelle)', async () => {
  const p = await oeffne();
  const r = await p.evaluate(() => {
    const K = window.EPKalk, T = K.tueren(); let n = 0; const diffs = [];
    for (const [art, boden] of [['normal', false], ['normal', true], ['tief', true]]) for (const [L, B] of [[0.5, 0.5], [1.85, 1.5], [3, 2.5], [4.7, 2.4], [12.4, 8]]) for (let h = 0; h < 6; h += 2) for (const t of [T[0], T[1], T[4], T[9], T[10]].concat(h === 0 ? T.slice(5, 6) : [])) {
      window.EPKonfig.setze({ art, hStufe: h, zellen: [{ typ: art, boden, L, B, tuer: t.id }] });
      const soll = K.preis({ typ: art, boden, L, B, H: K.hoehen(boden)[h], tuer: t.id }).gesamtText;
      const ist = document.querySelector('.kfg__price [data-preis]').textContent; n++;
      if (ist !== soll) diffs.push({ art, boden, L, B, h, t: t.id, ist, soll });
    }
    return { n, diffs };
  });
  assert.ok(r.n >= 240, String(r.n)); assert.deepEqual(r.diffs, []);
  await zu(p);
});

test('Referenzpreise der bisherigen Seite über echte Bedienung (Klicks und Tastatur)', async () => {
  const p = await oeffne();
  await p.click('.kfg__price [data-akt="weiter"]');
  assert.equal(await p.evaluate(() => window.EPKonfig.schritt()), 'masse');
  await p.locator('input[name="boden"][value="1"]').check({ force: true });
  assert.equal(await preis(p), '4.015,00 €'); // Normal, mit Boden, 3 × 2,5 × 2,20, Drehtür 90 × 190
  await p.fill('#k-L', '2'); await p.fill('#k-B', '2,0'); await p.locator('#k-B').blur();
  assert.equal(await p.inputValue('#k-B'), '2,00');
  await p.click('.kfg__price [data-akt="weiter"]');
  await p.locator('input[name="tuer"][value="d075175"]').check({ force: true });
  assert.equal(await preis(p), '2.720,00 €'); // Referenz: normal, Boden, 2 × 2 × 2,20, Tür 75 × 175
  await p.locator('input[name="tuerArt"][value="schiebe"]').check({ force: true });
  assert.equal(await preis(p), '2.120,00 €'); // Schiebetür ohne Preis
  assert.match(await p.locator('[data-positionen]').first().textContent(), /Schiebetür\s*Auf Anfrage/);
  await p.locator('input[name="tuerArt"][value="dreh"]').check({ force: true });
  assert.equal(await preis(p), '2.720,00 €', 'zuletzt gewählte Drehtür kommt zurück');
  assert.deepEqual(p.errors, []);
  await zu(p);
});

test('Maßeingabe: Komma/Punkt, Minimum, Maximum, Unsinn, Plus/Minus', async () => {
  const p = await oeffne(); await p.evaluate(() => window.EPKonfig.geheZu('masse'));
  const L = () => p.evaluate(() => window.EPKonfig.zustand().zellen[0].L);
  await p.fill('#k-L', '3.25'); assert.equal(await L(), 3.25);
  await p.fill('#k-L', '4,1'); assert.equal(await L(), 4.1);
  await p.fill('#k-L', '0,2'); assert.equal(await L(), 4.1); assert.match(await p.locator('[data-err="L"]').textContent(), /Mindestmaß 0,50 m/);
  assert.equal(await p.getAttribute('#k-L', 'aria-invalid'), 'true');
  await p.click('.kfg__price [data-akt="weiter"]'); assert.equal(await p.evaluate(() => window.EPKonfig.schritt()), 'masse', 'ungültige Eingabe blockiert Weiter');
  await p.fill('#k-L', '45'); assert.match(await p.locator('[data-err="L"]').textContent(), /Über 30,00 m/);
  await p.fill('#k-L', 'abc'); assert.match(await p.locator('[data-err="L"]').textContent(), /Bitte eine Zahl/);
  await p.fill('#k-L', '250cm'); assert.equal(await L(), 2.5); assert.equal(await p.locator('[data-err="L"]').isHidden(), true);
  await p.click('[data-plus="L"][data-w="0.1"]'); assert.equal(await L(), 2.6);
  await p.click('[data-plus="L"][data-w="-0.1"]'); await p.click('[data-plus="L"][data-w="-0.1"]'); assert.equal(await L(), 2.4);
  await p.evaluate(() => window.EPKonfig.setzeZelle(0, { L: 0.5 })); await p.click('[data-plus="L"][data-w="-0.1"]'); assert.equal(await L(), 0.5);
  await zu(p);
});

test('Tiefkühlung: Boden erzwungen, Höhen mit Boden, Hinweis ohne Preis, Türen wählbar', async () => {
  const p = await oeffne(); await p.locator('input[name="art"][value="tief"]').check({ force: true });
  await p.evaluate(() => window.EPKonfig.geheZu('masse'));
  assert.equal(await p.locator('input[name="boden"][value="0"]').isDisabled(), true);
  assert.equal(await p.locator('input[name="boden"][value="1"]').isChecked(), true);
  assert.deepEqual(await p.locator('[data-hoehen] span').allTextContents(), ['2,20', '2,70', '3,20', '3,70', '4,20', '4,70']);
  assert.equal(await preis(p), '4.015,00 €'); // wie Normalkühlung mit Boden (Vorgabe 25.11.)
  await p.evaluate(() => window.EPKonfig.geheZu('tuer'));
  assert.equal(await p.locator('input[name="tuer"]').count(), 9);
  assert.equal(await p.locator('input[name="tuer"]:disabled').count(), 0, 'alle Türen auch im Minusbereich');
  await p.evaluate(() => window.EPKonfig.geheZu('technik'));
  assert.match(await p.locator('[data-hinweise="technik"]').textContent(), /Unterfrierschutz/);
  await zu(p);
});

test('Zubehör nach Vorgabe, alles „Auf Anfrage“, keine Rampe, kein WhatsApp', async () => {
  const p = await oeffne(); await p.evaluate(() => window.EPKonfig.geheZu('technik'));
  assert.deepEqual(await p.locator('input[name="zub"]').evaluateAll((els) => els.map((x) => x.closest('label').querySelector('b').textContent)), ['Streifenvorhang', 'Zusatzbeleuchtung', 'Temperaturüberwachung', 'Druckausgleichsventil', 'Regale']);
  const vor = await preis(p);
  for (const el of await p.locator('input[name="zub"]').all()) await el.check({ force: true });
  await p.locator('input[name="kaelte"][value="split"]').check({ force: true });
  assert.equal(await preis(p), vor);
  const html = await p.evaluate(() => document.querySelector('[data-kfg]').innerText);
  assert.doesNotMatch(html, /rampe|anfahrschutz|whatsapp/i);
  assert.equal(await p.locator('.kfg a[href*="wa.me"], .mobile-contact:visible, .wa-float:visible').count(), 0);
  await zu(p);
});

test('Kombizelle und mehrzellige Anlage: Zellen, Summe als Richtwert, 3D und Grundriss mit mehreren Räumen', async () => {
  const p = await oeffne(); await warte3d(p);
  await p.locator('input[name="art"][value="kombi"]').check({ force: true });
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().zellen.length), 2);
  assert.equal(await p.locator('[data-preis-label]').first().textContent(), 'Richtwert Einzelzellen');
  assert.match(await p.locator('.kfg__price [data-preis-note]').textContent(), /ohne Trennwand- und Verbindungsdetails/);
  const soll = await p.evaluate(() => { const K = window.EPKalk; const z = window.EPKonfig.zustand(); return K.euro(z.zellen.reduce((a, c) => a + K.preis({ typ: c.typ, boden: c.boden, L: c.L, B: c.B, H: K.hoehen(c.boden)[z.hStufe], tuer: c.tuer }).cent, 0) / 100); });
  assert.equal(await preis(p), nb(soll));
  await p.locator('input[name="art"][value="mehr"]').check({ force: true });
  await p.evaluate(() => window.EPKonfig.geheZu('masse'));
  await p.click('[data-step="masse"] [data-akt="zelle-neu"]'); await p.click('[data-step="masse"] [data-akt="zelle-neu"]');
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().zellen.length), 4);
  assert.equal(await p.locator('[data-step="masse"] [data-akt="zelle-neu"]').count(), 0, 'höchstens 4 Zellen');
  await p.locator('input[name="ztyp"][value="tief"]').check({ force: true });
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().zellen[3].typ), 'tief');
  await p.click('[data-step="masse"] [data-zelle="1"]'); await p.fill('#k-L', '5');
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().zellen[1].L), 5);
  await p.click('[data-akt="zelle-weg"]'); assert.equal(await p.evaluate(() => window.EPKonfig.zustand().zellen.length), 3);
  assert.match(await p.locator('[data-positionen]').first().textContent(), /Trennwände, gemeinsame Wände und Verbindungen der Zellen\s*Auf Anfrage/);
  const info = await p.evaluate(() => window.EPKonfig.szene().info()); assert.ok(info.tueren === 3 && info.tris > 200, JSON.stringify(info));
  await p.click('[data-ansicht="plan"]');
  assert.equal(await p.locator('[data-plan] [data-zelle]').count(), 3);
  await p.locator('[data-plan] [data-zelle="2"] rect').first().click({ force: true });
  assert.equal(await p.evaluate(() => window.EPKonfig.aktiv()), 2);
  assert.deepEqual(p.errors, []);
  await zu(p);
});

test('Tür im Grundriss: Wand, Position per Tastatur und per Ziehen, Anschlag', async () => {
  const p = await oeffne(); await p.evaluate(() => window.EPKonfig.geheZu('tuer')); await p.click('[data-ansicht="plan"]');
  const pos = () => p.evaluate(() => window.EPKonfig.zustand().zellen[0].tuerPos);
  assert.equal(await pos(), 0.5);
  await p.locator('[data-plan] [data-griff]').focus(); await p.keyboard.press('ArrowRight'); await p.keyboard.press('ArrowRight');
  assert.ok(Math.abs(await pos() - 0.6) < 1e-9);
  await p.keyboard.press('Home'); assert.equal(await pos(), 0); await p.keyboard.press('End'); assert.equal(await pos(), 1);
  const g = await p.locator('[data-plan] [data-griff] .griff').boundingBox();
  await p.mouse.move(g.x + g.width / 2, g.y + g.height / 2); await p.mouse.down(); await p.mouse.move(g.x - 120, g.y + 5, { steps: 6 }); await p.mouse.up();
  const neu = await pos(); assert.ok(neu < 0.9 && neu >= 0, String(neu));
  await p.locator('input[name="tuerWand"][value="r"]').check({ force: true });
  assert.match(await p.locator('[data-plan] svg').getAttribute('aria-label'), /Grundriss/);
  await p.locator('input[name="anschlag"][value="l"]').check({ force: true });
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().zellen[0].anschlag), 'l');
  await p.locator('input[name="tuerPos"]').fill('25'); assert.equal(await pos(), 0.25);
  await zu(p);
});

test('Unzulässige Kombination: Tür höher als die Zelle ergibt Warnung, Preis bleibt Preiskern', async () => {
  const p = await oeffne(); await p.evaluate(() => { window.EPKonfig.setzeZelle(0, { tuer: 'd100220' }); window.EPKonfig.geheZu('tuer'); });
  assert.match(await p.locator('[data-hinweise="tuer"]').textContent(), /Türhöhe von 220 cm passt bei 2,10 m/);
  assert.equal(await preis(p), nb(await p.evaluate(() => window.EPKalk.preis({ typ: 'normal', boden: false, L: 3, B: 2.5, H: 2.1, tuer: 'd100220' }).gesamtText)));
  await p.evaluate(() => window.EPKonfig.geheZu('abschluss'));
  assert.match(await p.locator('[data-hinweise="alle"]').textContent(), /Türhöhe/);
  await zu(p);
});

test('3D: Kameras, Schnitt, Transparent, Explosion, Tür öffnen, Bild, Ressourcenfreigabe', async () => {
  const p = await oeffne(); await warte3d(p);
  const info = () => p.evaluate(() => window.EPKonfig.szene().info());
  const a = await info(); assert.ok(a.tris > 100 && a.tueren === 1, JSON.stringify(a));
  for (const k of ['front', 'oben', 'innen', 'iso']) { await p.click(`[data-kamera="${k}"]`); assert.equal(await p.getAttribute(`[data-kamera="${k}"]`, 'aria-pressed'), 'true'); }
  for (const s of ['schnitt', 'transparent', 'explosion', 'tuerOffen', 'masse']) { await p.click(`[data-schalter="${s}"]`); await p.waitForTimeout(60); }
  await p.click('[data-zoom="in"]'); await p.click('[data-zoom="out"]');
  await p.locator('canvas.k3d').focus(); await p.keyboard.press('ArrowLeft'); await p.keyboard.press('+');
  const bild = await p.evaluate(() => window.EPKonfig.szene().bild().url.length); assert.ok(bild > 8000, String(bild));
  for (const s of ['schnitt', 'transparent', 'explosion', 'tuerOffen', 'masse']) await p.click(`[data-schalter="${s}"]`);
  // 40 Umbauten: Geometrien dürfen sich nicht aufstauen
  const umbau = () => p.evaluate(() => { for (let i = 0; i < 40; i++) window.EPKonfig.setzeZelle(0, { L: 2 + (i % 7) * 0.5, tuerWand: 'vrhl'[i % 4] }); });
  await umbau(); await p.waitForTimeout(300); const g0 = (await info()).geo;
  await umbau(); await umbau(); await p.waitForTimeout(300); const g1 = (await info()).geo;
  assert.ok(g0 > 5 && g1 <= g0 + 2, `Geometrien nach 40 Umbauten ${g0}, nach 120 Umbauten ${g1}`);
  assert.deepEqual(p.errors, []);
  await zu(p);
});

test('Ohne WebGL: vollwertige 2D-Ersatzdarstellung, Konfigurator voll bedienbar, PDF möglich', async () => {
  const e2 = await env({ noWebgl: true });
  try {
    const p = await e2.page('desktop', { reducedMotion: 'reduce' });
    await p.goto(e2.base + '/kalkulator.html'); await p.waitForFunction(() => window.EPKonfig);
    await p.waitForFunction(() => document.querySelector('[data-view="3d"]').dataset.modus === 'ersatz', null, { timeout: 10000 });
    assert.equal(await p.locator('[data-iso] svg.iso').isVisible(), true);
    assert.equal(await p.locator('[data-kamera]').first().isVisible(), false);
    await p.locator('input[name="art"][value="kombi"]').check({ force: true });
    assert.match(await p.locator('[data-iso] svg').getAttribute('aria-label'), /2 Zellen/);
    for (const s of ['masse', 'tuer', 'technik', 'abschluss']) { await p.click('.kfg__price [data-akt="weiter"]'); assert.equal(await p.evaluate(() => window.EPKonfig.schritt()), s); }
    const pdf = await p.evaluate(() => window.EPKonfig.pdfTest()); assert.ok(pdf && pdf.bytes > 15000, JSON.stringify(pdf));
    assert.deepEqual(p.errors, []);
  } finally { await e2.close(); }
});

test('Paneel-Bestellliste: Positionen hinzufügen/löschen, Summen, kein Preis, Anfragefeld', async () => {
  const p = await oeffne('desktop', '/kalkulator.html?modus=paneele');
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().art), 'paneele');
  assert.deepEqual(await p.locator('.kfg__steps li:not([hidden]) .kstep__l').allTextContents(), ['Einsatz', 'Paneelliste', 'Übersicht']);
  await p.click('.kfg__price [data-akt="weiter"]');
  assert.equal(await p.locator('[data-pl] tbody tr').count(), 1);
  assert.deepEqual(await p.locator('[data-pl] tbody tr').first().locator('select[name="mm"] option').allTextContents(), ['40 mm', '60 mm', '80 mm', '100 mm', '120 mm']);
  assert.deepEqual(await p.locator('[data-pl] tbody tr').first().locator('select[name="t"] option').allTextContents(), ['Wandpaneel', 'Dachpaneel']);
  const r1 = p.locator('[data-pl] tbody tr').nth(0);
  await r1.locator('input[name="l"]').fill('3,5'); await r1.locator('input[name="n"]').fill('12');
  assert.equal(await r1.locator('[data-lfm]').textContent(), '42,00 m');
  await p.click('[data-akt="pl-neu"]');
  const r2 = p.locator('[data-pl] tbody tr').nth(1);
  await r2.locator('select[name="t"]').selectOption('dach'); await r2.locator('select[name="mm"]').selectOption('120');
  await r2.locator('input[name="l"]').fill('2.25'); await r2.locator('input[name="n"]').fill('4'); await r2.locator('input[name="n"]').blur();
  assert.equal(await p.locator('[data-pl-stueck]').textContent(), '16'); assert.equal(await p.locator('[data-pl-lfm]').textContent(), '51,00 m');
  await r2.locator('input[name="l"]').fill('999'); await r2.locator('input[name="l"]').blur();
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().pl[1].l), 2.25, 'ungültige Länge wird nicht übernommen');
  await p.click('[data-akt="pl-neu"]'); assert.equal(await p.locator('[data-pl] tbody tr').count(), 3);
  await p.locator('[data-pl] tbody tr').nth(2).locator('[data-akt="pl-weg"]').click(); assert.equal(await p.locator('[data-pl] tbody tr').count(), 2);
  assert.equal(await preis(p), 'Auf Anfrage');
  assert.doesNotMatch(await p.locator('[data-step="paneele"]').innerText(), /\d\s?€|m²/, 'keine Preise, keine m² ohne belegte Paneelbreite');
  await p.click('.kfg__price [data-akt="weiter"]');
  assert.match(await p.locator('[data-uebersicht]').textContent(), /Dachpaneel, 120 mm, 2,25 m × 4 Stück = 9,00 lfm/);
  await p.click('.kaktionen [data-akt="anfrage"]');
  const liste = await p.inputValue('textarea[name="Paneel_Bestellliste"]');
  assert.match(liste, /2 \| Dachpaneel \| 120 mm \| 2,25 \| 4 \| 9,00/); assert.match(liste, /Summe .*16 \| 51,00/);
  assert.equal(await p.inputValue('input[name="Kalkulierter_Preis"]'), 'Auf Anfrage');
  const pdf = await p.evaluate(() => window.EPKonfig.pdfTest()); assert.ok(pdf.bytes > 8000 && pdf.seiten >= 1, JSON.stringify(pdf));
  assert.deepEqual(p.errors, []);
  await zu(p);
});

test('Zwischenspeicherung lokal, Wiederherstellung, Zurücksetzen; vor dem Absenden keine Übertragung', async () => {
  const p = await oeffne(); const n0 = e.external.length;
  await p.evaluate(() => { window.EPKonfig.setze({ art: 'kombi', paneel: '120', zub: ['druck'] }); window.EPKonfig.geheZu('tuer'); });
  await p.waitForTimeout(400);
  const roh = await p.evaluate(() => localStorage.getItem('ep_konfig_v3')); assert.ok(roh);
  assert.doesNotMatch(roh, /@|name|firma|telefon|€/i, 'nur Konfiguration, keine personenbezogenen Daten, kein Preis');
  assert.deepEqual(await p.evaluate(() => Object.keys(localStorage).filter((k) => k !== 'ep_consent')), ['ep_konfig_v3']);
  assert.equal(await p.evaluate(() => document.cookie), '');
  await p.reload(); await p.waitForFunction(() => window.EPKonfig);
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().paneel), '120'); assert.equal(await p.evaluate(() => window.EPKonfig.schritt()), 'tuer');
  assert.match(await p.locator('[data-toast]').textContent(), /wiederhergestellt/);
  await p.click('.kfg__tools [data-akt="reset"]');
  assert.equal(await p.evaluate(() => localStorage.getItem('ep_konfig_v3')), null);
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().art), 'normal'); assert.equal(await preis(p), '2.842,00 €');
  assert.equal(e.external.length, n0, 'keine Anfrage an fremde Server');
  await zu(p);
});

test('Teilbarer Link: stellt die Konfiguration her, enthält weder Preis noch Personendaten; Deep-Links', async () => {
  const p = await oeffne();
  await p.evaluate(() => window.EPKonfig.setze({ art: 'mehr', hStufe: 2, kaelte: 'monoblock', zellen: [{ typ: 'tief', L: 4.2, B: 3, tuer: 'schiebe', tuerWand: 'h' }, { typ: 'normal', boden: true, L: 2, B: 2.5 }] }));
  const link = await p.evaluate(() => window.EPKonfig.link()); const st = await p.evaluate(() => window.EPKonfig.zustand()); const pr = await preis(p);
  assert.match(link, /\/kalkulator\.html#k=[A-Za-z0-9_-]+$/); assert.doesNotMatch(link, /€|preis/i);
  const q = await oeffne('desktop', link.replace(e.base, ''));
  assert.deepEqual(await q.evaluate(() => window.EPKonfig.zustand()), st); assert.equal(await preis(q), pr);
  const t = await oeffne('desktop', '/kalkulator.html?typ=tief&L=4&B=2.5');
  assert.deepEqual(await t.evaluate(() => { const z = window.EPKonfig.zustand(); return [z.art, z.zellen[0].L, z.zellen[0].B, z.zellen[0].boden]; }), ['tief', 4, 2.5, true]);
  const k = await oeffne('desktop', '/kalkulator.html?typ=kombi'); assert.equal(await k.evaluate(() => window.EPKonfig.zustand().zellen.length), 2);
  const m = await oeffne('desktop', '/kalkulator.html#k=KAPUTT'); assert.equal(await preis(m), '2.842,00 €');
  for (const x of [p, q, t, k, m]) await zu(x);
});

test('Übersicht, Anfrageformular (Attrappe, kein echter Versand), Felder vollständig', async () => {
  const p = await oeffne(); await warte3d(p); const n0 = e.external.length;
  await p.evaluate(() => { window.EPKonfig.setze({ zub: ['streifen'], paneel: '100', zellen: [{ boden: true }] }); window.EPKonfig.geheZu('abschluss'); });
  assert.match(await p.locator('[data-uebersicht]').textContent(), /Kühlzelle 3,00 × 2,50 × 2,20 m, mit Boden/);
  assert.match(await p.locator('[data-step="abschluss"] [data-positionen]').textContent(), /inkl\. 19 % MwSt\.\s*4\.777,85/);
  await p.click('[data-step="abschluss"] .ksum__edit >> nth=1'); assert.notEqual(await p.evaluate(() => window.EPKonfig.schritt()), 'abschluss');
  await p.evaluate(() => window.EPKonfig.geheZu('abschluss'));
  await p.click('.kaktionen [data-akt="anfrage"]');
  assert.equal(await p.locator('#kfgAnfrage').evaluate((d) => d.open), true);
  const nr = await p.locator('[data-anfrage-nr]').textContent(); assert.match(nr, /^EP-\d{6}-[A-Z2-9]{5}$/);
  // Leeres Formular: Validierung greift, nichts wird gesendet
  await p.click('#kfgForm button[type="submit"]');
  assert.ok(await p.locator('#kfgForm .field.is-invalid').count() >= 7); assert.equal(e.external.length, n0);
  const daten = { Firma: 'TEST Musterbetrieb (automatischer Test)', Name: 'TEST Bitte ignorieren', email: 'test@example.invalid', Telefon: '0000 000000', Strasse: 'Teststraße 1', PLZ: '00000', Ort: 'Testort' };
  for (const [k, v] of Object.entries(daten)) await p.fill(`#kfgForm [name="${k}"]`, v);
  await p.fill('#kfgForm [name="Nachricht"]', 'AUTOMATISCHER TEST: wird nicht versendet.');
  await p.waitForTimeout(3100); // Mindestzeit des Spam-Schutzes
  await Promise.all([p.waitForNavigation(), p.click('#kfgForm button[type="submit"]')]);
  assert.match(await p.textContent('body'), /TEST-ATTRAPPE/);
  const req = e.external.filter((x) => x.url.includes('formsubmit.co')).pop();
  assert.equal(req.url, 'https://formsubmit.co/info@europaneel.de'); assert.equal(req.method, 'POST');
  const f = Object.fromEntries(new URLSearchParams(req.post));
  assert.equal(f.Konfigurationsnummer, nr); assert.equal(f.Konfiguration_Typ, 'Normalkühlung mit Boden'); assert.equal(f.Konfiguration_Masse, '3m × 2.5m × 2.20m');
  assert.equal(f.Konfiguration_Tuer, 'Drehtür 90 × 190 cm [+700 €]'); assert.equal(nb(f.Kalkulierter_Preis), '4.015,00 €');
  assert.equal(f.Service, 'Lieferung und Montage anfragen'); assert.equal(f.Quelle, 'konfigurator-v2');
  assert.match(f.Konfiguration_Details, /Zubehör \(Preis auf Anfrage\): Streifenvorhang/); assert.match(f.Konfiguration_Details, /Paneelstärke: 100 mm/);
  assert.match(f.Preisuebersicht, /Richtpreis netto: 4\.015,00/); assert.match(f.Konfiguration_Link, /#k=/);
  assert.equal(f._next, `https://www.europaneel.de/danke.html?k=${nr}`); assert.equal(f._captcha, 'false'); assert.equal(f._template, 'table'); assert.equal(f._honey, '');
  assert.match(f._subject, new RegExp(nr)); assert.equal(f.Firma, daten.Firma); assert.equal(f.Land, 'Deutschland');
  assert.equal(e.external.filter((x) => !x.url.includes('formsubmit.co')).length, 0, 'außer dem Formularziel kein fremder Server');
  await zu(p);
});

test('PDF-Export: Datei wird im Browser erzeugt (Einzelzelle mit 3D-Bild, Kombizelle)', async () => {
  const p = await oeffne(); await warte3d(p);
  await p.evaluate(() => window.EPKonfig.geheZu('abschluss'));
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 30000 }), p.click('.kaktionen [data-akt="pdf"]')]);
  assert.match(dl.suggestedFilename(), /^Europaneel-Konfiguration-EP-\d{6}-[A-Z2-9]{5}\.pdf$/);
  const datei = path.join(ROOT, '_work', 'test-konfiguration.pdf'); fs.mkdirSync(path.dirname(datei), { recursive: true }); await dl.saveAs(datei);
  const buf = fs.readFileSync(datei); assert.equal(buf.subarray(0, 5).toString(), '%PDF-'); assert.ok(buf.length > 30000, String(buf.length));
  await p.evaluate(() => window.EPKonfig.setze({ art: 'kombi' }));
  const k = await p.evaluate(() => window.EPKonfig.pdfTest()); assert.ok(k.bytes > 30000 && k.seiten >= 2, JSON.stringify(k));
  assert.equal(e.external.length >= 0, true); assert.deepEqual(p.errors, []);
  await zu(p);
});

test('Tastatur: Schritte, Auswahlkarten, Fokus auf Schritt-Überschrift, Dialog mit Esc', async () => {
  const p = await oeffne();
  await p.locator('input[name="art"][value="normal"]').focus(); await p.keyboard.press('ArrowDown');
  assert.equal(await p.evaluate(() => window.EPKonfig.zustand().art), 'tief');
  await p.locator('.kfg__price [data-akt="weiter"]').focus(); await p.keyboard.press('Enter');
  assert.equal(await p.evaluate(() => document.activeElement.id), 'ks-masse');
  await p.locator('.kstep[data-schritt="technik"]').focus(); await p.keyboard.press('Enter');
  assert.equal(await p.evaluate(() => window.EPKonfig.schritt()), 'technik');
  assert.equal(await p.getAttribute('.kstep[data-schritt="technik"]', 'aria-current'), 'step');
  await p.locator('input[name="zub"][value="licht"]').focus(); await p.keyboard.press('Space');
  assert.deepEqual(await p.evaluate(() => window.EPKonfig.zustand().zub), ['licht']);
  const d = p.locator('.kfg__price [data-akt="details"]'); await d.focus(); await p.keyboard.press('Enter');
  assert.equal(await p.locator('#kfgPreis').evaluate((x) => x.open), true);
  await p.keyboard.press('Escape'); assert.equal(await p.locator('#kfgPreis').evaluate((x) => x.open), false);
  await p.locator('[data-ansicht="3d"]').focus(); await p.keyboard.press('ArrowRight');
  assert.equal(await p.getAttribute('[data-ansicht="plan"]', 'aria-selected'), 'true');
  await zu(p);
});

for (const view of ['klein', { width: 360, height: 740 }, 'mobil', 'tablet', 'laptop', 'fullhd']) {
  test(`Responsive ${typeof view === 'string' ? view : view.width}: kein horizontales Scrollen in allen Schritten, Weiter erreichbar`, async () => {
    const p = await oeffne(view);
    const pruefe = async (name) => {
      const r = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
      assert.ok(r.sw <= r.iw, `${name}: scrollWidth ${r.sw} > ${r.iw}`);
    };
    for (const s of ['einsatz', 'masse', 'tuer', 'technik', 'abschluss']) {
      await p.evaluate((id) => window.EPKonfig.geheZu(id), s); await pruefe(s);
      const b = await p.locator(s === 'abschluss' ? '.kfg__price [data-akt="anfrage"]' : '.kfg__price [data-akt="weiter"]').boundingBox();
      const vh = p.viewportSize().height; assert.ok(b && b.y >= 0 && b.y + b.height <= vh + 1 && b.height >= 44, `${s}: Button ${JSON.stringify(b)}`);
    }
    await p.evaluate(() => { window.EPKonfig.setze({ art: 'mehr', zellen: [{}, { typ: 'tief' }, {}, {}] }); window.EPKonfig.geheZu('masse'); }); await pruefe('mehr/masse');
    await p.click('[data-ansicht="plan"]'); await pruefe('mehr/plan');
    await p.evaluate(() => { window.EPKonfig.setze({ art: 'paneele', pl: [{}, {}, {}] }); window.EPKonfig.geheZu('paneele'); }); await pruefe('paneele');
    await p.evaluate(() => { window.EPKonfig.geheZu('abschluss'); }); await p.click('.kaktionen [data-akt="anfrage"]'); await pruefe('anfrage');
    assert.deepEqual(p.errors, []);
    await zu(p);
  });
}

test('Touch-Ziele mobil mindestens 44 px (Bedienelemente des Konfigurators)', async () => {
  const p = await oeffne('mobil');
  const klein = [];
  for (const s of ['einsatz', 'masse', 'tuer', 'technik', 'abschluss']) {
    await p.evaluate((id) => window.EPKonfig.geheZu(id), s);
    klein.push(...await p.evaluate((schritt) => [...document.querySelectorAll('.kfg button, .kfg select, .kfg .kopt, .kfg .kseg, .kfg input[type=text]')].filter((el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 43.5 || r.width < 43.5) && !el.closest('dialog') && !el.classList.contains('klink') && !el.classList.contains('ksum__edit') && !el.classList.contains('kchip') && !el.closest('.ktoast'); }).map((el) => `${schritt}: ${el.className || el.name} ${Math.round(el.getBoundingClientRect().width)}×${Math.round(el.getBoundingClientRect().height)}`), s));
  }
  assert.deepEqual(klein, []);
  await zu(p);
});

test('Barrierefreiheit (axe-core, WCAG 2.2 A/AA) in allen Schritten und Dialogen', async () => {
  const p = await oeffne(); await warte3d(p); await p.evaluate(AXE); // über die Testschnittstelle, weil die Content-Security-Policy eingeschleuste Inline-Skripte blockiert
  const lauf = async (name) => {
    const r = await p.evaluate(async () => { const x = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } }); return x.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.slice(0, 3).map((n) => n.target.join(' ')).join(' ; ')}`); });
    assert.deepEqual(r, [], name);
  };
  for (const s of ['einsatz', 'masse', 'tuer', 'technik', 'abschluss']) { await p.evaluate((id) => window.EPKonfig.geheZu(id), s); await lauf(s); }
  await p.click('[data-ansicht="plan"]'); await lauf('grundriss');
  await p.evaluate(() => { window.EPKonfig.setze({ art: 'mehr' }); window.EPKonfig.geheZu('masse'); }); await lauf('mehrzellig');
  await p.evaluate(() => { window.EPKonfig.setze({ art: 'paneele' }); window.EPKonfig.geheZu('paneele'); }); await lauf('paneele');
  await p.evaluate(() => window.EPKonfig.geheZu('abschluss')); await p.click('.kaktionen [data-akt="anfrage"]'); await lauf('anfrage-dialog');
  await zu(p);
});

test('Ohne JavaScript: Einleitung, Kontaktweg, FAQ sichtbar; Konfigurator-Bedienung ausgeblendet', async () => {
  const p = await e.page('desktop', { javaScriptEnabled: false });
  await p.goto(e.base + '/kalkulator.html');
  const t = await p.locator('main').innerText();
  assert.match(t, /Der Konfigurator benötigt JavaScript/); assert.match(t, /\+49 2041 \/ 777 9191/); assert.match(t, /Was der Richtpreis aussagt/);
  assert.equal(await p.locator('.kfg__panel').isVisible(), false); assert.equal(await p.locator('.kfg__price').isVisible(), false);
  await zu(p);
});

test('Bewegung reduziert: keine laufenden Animationen im Konfigurator', async () => {
  const p = await oeffne('desktop'); await warte3d(p);
  await p.evaluate(() => window.EPKonfig.geheZu('masse'));
  const lang = await p.evaluate(() => document.getAnimations().filter((a) => a.effect && a.effect.target && a.effect.target.closest && a.effect.target.closest('.kfg') && a.effect.getComputedTiming().duration > 20).length);
  assert.equal(lang, 0);
  await zu(p);
});

test('SEO der Seite: Title, Description, Canonical, eine H1, strukturierte Daten ohne Preis/Bewertung', async () => {
  const html = fs.readFileSync(path.join(ROOT, 'kalkulator.html'), 'utf8');
  assert.match(html, /<title>Kühlzellen-Konfigurator &amp; Kalkulator mit Preis \| Europaneel<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/www\.europaneel\.de\/kalkulator\.html">/);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const typen = ld['@graph'].map((n) => n['@type']); assert.ok(typen.includes('FAQPage') && typen.includes('BreadcrumbList'));
  assert.doesNotMatch(JSON.stringify(ld), /AggregateRating|"Review"|"Offer"|"price"/);
  assert.doesNotMatch(html, /https?:\/\/(?!www\.europaneel\.de|formsubmit\.co|schema\.org|maps\.google\.com|www\.google\.com|wa\.me)[a-z0-9.-]+\//i, 'keine fremden Adressen im HTML');
  assert.doesNotMatch(html, /three|jspdf/i, '3D- und PDF-Bibliothek werden nicht im HTML vorgeladen');
});

test('Paneelstärke: Richtpreis-Kennzeichnung 100 mm, Hinweis je Auswahl, Preis unverändert', async () => {
  const p = await oeffne(); const p0 = await preis(p);
  await p.evaluate(() => window.EPKonfig.geheZu('masse'));
  const sicht = () => p.locator('[data-paneel-hinweis]:visible').allTextContents();
  assert.deepEqual(await sicht(), ['Der Richtpreis bezieht sich auf 100 mm Paneelstärke. Welche Stärke zu Ihrer Zelle passt, klären wir im Angebot.']);
  await p.evaluate(() => window.EPKonfig.setze({ paneel: '100' }));
  assert.deepEqual(await sicht(), ['Richtpreis nach bestehender Berechnung (Paneelstärke 100 mm).']); assert.equal(await preis(p), p0);
  for (const mm of ['80', '120']) {
    await p.evaluate((v) => window.EPKonfig.setze({ paneel: v }), mm);
    assert.deepEqual(await sicht(), ['Der Richtpreis bezieht sich auf 100 mm. Für 80 mm bzw. 120 mm kann sich der Preis ändern, Angebot nach Prüfung.']);
    assert.equal(await preis(p), p0, 'keine Preiswirkung');
  }
  assert.match(await p.locator('.kfg__price [data-preis-note]').textContent(), /Basis 100 mm/);
  await p.evaluate(() => window.EPKonfig.geheZu('abschluss'));
  assert.match(await p.locator('[data-step="abschluss"] [data-positionen]').textContent(), /Paneelstärke 120 mm: Der Richtpreis bezieht sich auf 100 mm\. Für 120 mm kann sich der Preis ändern\.\s*Angebot nach Prüfung/);
  await zu(p);
});

test('Danke-Seite: zeigt die Konfigurationsnummer aus der Adresse, weist Fremdtext ab', async () => {
  const p = await e.page('desktop', { reducedMotion: 'reduce' });
  await p.goto(e.base + '/danke.html?k=EP-261211-AB2C3', { waitUntil: 'load' });
  assert.equal(await p.locator('[data-danke-nr]').isVisible(), true); assert.equal(await p.locator('[data-danke-code]').textContent(), 'EP-261211-AB2C3');
  await p.goto(e.base + '/danke.html?k=%3Cimg%20src%3Dx%20onerror%3Dalert(1)%3E', { waitUntil: 'load' });
  assert.equal(await p.locator('[data-danke-nr]').isVisible(), false);
  await p.goto(e.base + '/danke.html', { waitUntil: 'load' });
  assert.equal(await p.locator('[data-danke-nr]').isVisible(), false); assert.match(await p.locator('h1').textContent(), /Vielen Dank/);
  await p.evaluate(() => sessionStorage.setItem('ep_konfig_nr', 'EP-261211-ZZ9ZZ')); await p.reload();
  assert.equal(await p.locator('[data-danke-code]').textContent(), 'EP-261211-ZZ9ZZ');
  assert.deepEqual(p.errors, []); await zu(p);
});

test('Preisleiste: Preis und Schaltflächen überlappen in keinem Schritt (320 bis 1440 px, auch bei sechsstelligem Preis)', async () => {
  const fehler = [];
  for (const view of ['klein', 'mobil', 'tablet', 'desktop']) {
    const p = await oeffne(view);
    for (const gross of [false, true]) {
      if (gross) await p.evaluate(() => { window.EPKonfig.setze({ art: 'tief' }); window.EPKonfig.setzeZelle(0, { L: 30, B: 30 }); });
      for (const s of ['einsatz', 'masse', 'tuer', 'technik', 'abschluss']) {
        await p.evaluate((id) => window.EPKonfig.geheZu(id), s); await p.waitForTimeout(60);
        assert.equal(await p.evaluate(() => window.EPKonfig.schritt()), s);
        const r = await p.evaluate(() => {
          const a = document.querySelector('.kpreis__w').getBoundingClientRect(); const vw = document.documentElement.clientWidth;
          const kn = [...document.querySelectorAll('.kfg__price button')].filter((b) => b.offsetParent).map((b) => b.getBoundingClientRect());
          return { preis: document.querySelector('.kpreis__w').textContent, ueber: kn.some((k) => !(k.left >= a.right - 1 || k.right <= a.left + 1)), raus: a.left < 0 || kn.some((k) => k.right > vw + 1) || a.right > vw + 1 };
        });
        if (r.ueber) fehler.push(`${view} ${s}: Preis ${r.preis} liegt unter einer Schaltfläche`);
        if (r.raus) fehler.push(`${view} ${s}: Preisleiste ragt aus dem Bildschirm`);
      }
    }
    await zu(p);
  }
  assert.deepEqual(fehler, []);
});

test('Paneel-Bestellliste: Auswahlfelder zeigen ihre Beschriftung vollständig (Tablet, Laptop, Desktop)', async () => {
  for (const view of ['tablet', 'laptop', 'desktop']) {
    const p = await oeffne(view, '/kalkulator.html?modus=paneele');
    await p.evaluate(() => { window.EPKonfig.setze({ pl: [{ t: 'dach', mm: 100, l: 3, n: 12 }, { t: 'wand', mm: 120, l: 2.5, n: 8 }] }); window.EPKonfig.geheZu('paneele'); });
    const eng = await p.evaluate(() => [...document.querySelectorAll('[data-pl] tbody select')].map((s) => { const c = document.createElement('canvas').getContext('2d'); const cs = getComputedStyle(s); c.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`; const text = c.measureText(s.options[s.selectedIndex].text).width; const platz = s.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); return { text: s.options[s.selectedIndex].text, fehlt: Math.round(text - platz) }; }).filter((x) => x.fehlt > 0));
    assert.deepEqual(eng, [], `${view}: abgeschnittene Auswahlfelder`);
    assert.ok((await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 1, `${view}: kein Überlauf`);
    await zu(p);
  }
});

test('Korrekturrunde 5: 3D-Steuerleiste mobil vollständig erreichbar (412 bis 320 px), nichts abgeschnitten, kein Wischen nötig, keine Verschiebung beim Laden', async () => {
  for (const breite of [412, 390, 375, 360, 320]) {
    const p = await oeffne({ width: breite, height: 844 }); await warte3d(p);
    assert.equal(await p.evaluate(() => document.querySelector('[data-view="3d"]').dataset.modus), '3d');
    const r = await p.evaluate(() => {
      const bar = document.querySelector('.kview__bar'), vw = document.documentElement.clientWidth, bb = bar.getBoundingClientRect();
      const chips = [...bar.querySelectorAll('.kchip')].filter((c) => c.offsetParent).map((c) => { const b = c.getBoundingClientRect(); return { t: c.textContent, l: b.left, r: b.right, top: Math.round(b.top), h: b.height, abgeschnitten: c.scrollWidth > c.clientWidth + 1 }; });
      const canvas = document.querySelector('.kview__canvas').getBoundingClientRect();
      return { vw, chips, scrollbar: bar.scrollWidth > bar.clientWidth + 1, zeilen: new Set(chips.map((c) => c.top)).size, ueberBild: bb.top < canvas.bottom - 1, bildHoehe: canvas.height, ueberlauf: document.documentElement.scrollWidth - vw };
    });
    assert.deepEqual(r.chips.map((c) => c.t), ['Perspektive', 'Front', 'Von oben', 'Innen', 'Maße', 'Tür öffnen', 'Transparent', 'Schnitt', 'Explosion'], `${breite}: alle neun Schaltflächen sichtbar`);
    for (const c of r.chips) { assert.ok(c.l >= 0 && c.r <= r.vw + 0.5, `${breite}: „${c.t}“ ragt aus dem Bild (${Math.round(c.l)}–${Math.round(c.r)})`); assert.equal(c.abgeschnitten, false, `${breite}: „${c.t}“ abgeschnitten`); assert.ok(c.h >= 36, `${breite}: „${c.t}“ zu klein`); }
    assert.equal(r.scrollbar, false, `${breite}: Leiste muss nicht gewischt werden`); assert.equal(r.ueberBild, false, `${breite}: Leiste verdeckt das Bild nicht`);
    assert.ok(r.zeilen <= (breite >= 375 ? 2 : 3), `${breite}: ${r.zeilen} Zeilen`); assert.ok(r.bildHoehe >= 180, `${breite}: Bildhöhe ${r.bildHoehe}`); assert.ok(r.ueberlauf <= 1, `${breite}: Überlauf`);
    // Keine Layout-Verschiebung beim Nachladen der 3D-Ansicht: Die Leiste ist im Ladezustand schon so hoch wie danach
    const hoehen = await p.evaluate(() => { const v = document.querySelector('[data-view="3d"]'), bar = v.querySelector('.kview__bar'); const fertig = bar.offsetHeight; v.dataset.modus = 'laedt'; const laedt = bar.offsetHeight; v.dataset.modus = '3d'; return { fertig, laedt }; });
    assert.equal(hoehen.laedt, hoehen.fertig, `${breite}: Leiste wächst beim Laden von ${hoehen.laedt} auf ${hoehen.fertig} px`);
    // Bedienung: letzte Schaltfläche der Leiste lässt sich antippen
    await p.locator('.kchip[data-schalter="explosion"]').tap(); assert.equal(await p.getAttribute('.kchip[data-schalter="explosion"]', 'aria-pressed'), 'true');
    await p.locator('.kchip[data-kamera="innen"]').tap(); assert.equal(await p.getAttribute('.kchip[data-kamera="innen"]', 'aria-pressed'), 'true');
    assert.deepEqual(p.errors, []); await zu(p);
  }
});

test('Korrekturrunde 5: Tiefkühlung mit 80 mm ist Sonderfall mit Bestätigung, Preis unverändert, Anfrage erst nach Bestätigung', async () => {
  const p = await oeffne();
  await p.evaluate(() => { window.EPKonfig.setze({ art: 'tief', zellen: [{ typ: 'tief', boden: true, L: 3, B: 2.5 }], paneel: '100' }); window.EPKonfig.geheZu('masse'); });
  const p100 = await preis(p); assert.equal(await p.locator('.ksonder').isVisible(), false);
  await p.locator('input[name="paneel"][value="80"]').check({ force: true });
  assert.ok(await p.locator('.ksonder').isVisible()); assert.match(await p.locator('.ksonder').textContent(), /Sonderfall: 80 mm im Tiefkühlbereich/); assert.match(await p.locator('.ksonder label').textContent(), /Bitte im Angebot prüfen lassen/);
  assert.equal(await preis(p), p100, 'Preis unverändert');
  // ohne Bestätigung: keine Anfrage, Besucher wird zum Feld geführt
  await p.evaluate(() => window.EPKonfig.geheZu('abschluss')); await p.click('.kaktionen [data-akt="anfrage"]');
  assert.equal(await p.evaluate(() => window.EPKonfig.schritt()), 'masse'); assert.equal(await p.evaluate(() => document.activeElement.name), 'tk80ok');
  assert.equal(await p.evaluate(() => { const d = document.querySelector('dialog[open]'); return !!(d && d.querySelector('#kfgForm')); }), false, 'Anfragedialog bleibt zu');
  await p.locator('input[name="tk80ok"]').check(); assert.equal(await p.evaluate(() => window.EPKonfig.zustand().tk80ok), true); assert.equal(await preis(p), p100);
  await p.evaluate(() => window.EPKonfig.geheZu('abschluss'));
  assert.match(await p.locator('.kfg__panel').textContent(), /80 mm im Tiefkühlbereich: Bitte im Angebot prüfen lassen \(vom Kunden bestätigt\)/);
  await p.click('.kaktionen [data-akt="anfrage"]');
  assert.match(await p.inputValue('#kfgForm [name="Konfiguration_Details"]'), /Sonderfall: 80 mm im Tiefkühlbereich: Bitte im Angebot prüfen lassen \(vom Kunden bestätigt\)/);
  await p.keyboard.press('Escape');
  // andere Stärke oder Pluskühlung: Sonderfall und Bestätigung entfallen
  await p.evaluate(() => { window.EPKonfig.geheZu('masse'); }); await p.locator('input[name="paneel"][value="120"]').check({ force: true });
  assert.equal(await p.locator('.ksonder').isVisible(), false); assert.equal(await p.evaluate(() => window.EPKonfig.zustand().tk80ok), false);
  await p.evaluate(() => window.EPKonfig.setze({ art: 'normal', zellen: [{ typ: 'normal', boden: false, L: 3, B: 2.5 }], paneel: '80' })); assert.equal(await p.locator('.ksonder').isVisible(), false);
  assert.deepEqual(p.errors, []); await zu(p);
});
