// Preisregression: neuer Preiskern (assets/js/calc.js) gegen die bisherige Online-Logik
// (tests/fixtures/calc-legacy.js, unveränderte Datei vom Stand a6dbd88) über ein Raster aller
// Kühlart/Boden/Maß/Höhe/Tür-Kombinationen. Erwartung: 0 Abweichungen (textgleich, also 0 Cent).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { chromium } from 'playwright-core';
import { CHROME } from './_helper.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
test('Preisraster: 0 Cent Abweichung zur bisherigen Online-Logik', async () => {
  // eigener Mini-Server, der auch tests/fixtures ausliefert (der Vorschau-Server sperrt /tests wie GitHub Pages)
  const srv = http.createServer((req, res) => {
    const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    res.writeHead(200, { 'Content-Type': p.endsWith('.js') ? 'text/javascript' : 'text/html; charset=utf-8' }); fs.createReadStream(f).pipe(res);
  });
  await new Promise((ok) => srv.listen(0, '127.0.0.1', ok));
  const browser = await chromium.launch({ executablePath: CHROME });
  try {
    const page = await browser.newPage();
    await page.goto(`http://127.0.0.1:${srv.address().port}/tests/fixtures/kalkulator-legacy.html`);
    const r = await page.evaluate(() => {
      const $ = (id) => document.getElementById(id);
      const K = window.EPKalk, doors = K.tueren();
      const Ls = [0.5, 0.6, 1, 1.5, 1.85, 2, 2.35, 2.5, 3, 3.33, 4, 4.7, 5.5, 6, 7.25, 8, 10, 12.4, 15, 20, 30];
      const Bs = [0.5, 0.9, 1.2, 1.5, 1.75, 2, 2.4, 2.5, 3, 3.15, 4, 5, 6.6, 8, 12];
      const combos = [['normal', false], ['normal', true], ['tief', true]];
      let n = 0; const diffs = []; const refs = [];
      for (const [typ, boden] of combos) {
        window.waehleKuehlung(typ);
        if (typ === 'normal') window.waehleBoden(boden);
        const hs = [...$('inp-hoehe').options].map((o) => o.value);
        const hsNew = K.hoehen(boden);
        if (hs.join() !== hsNew.map((h) => h.toFixed(2)).join()) diffs.push({ typ, boden, hoehenAlt: hs, hoehenNeu: hsNew });
        for (const L of Ls) for (const B of Bs) for (let hi = 0; hi < hs.length; hi++) for (let d = 0; d < doors.length; d++) {
          $('inp-laenge').value = String(L); $('inp-breite').value = String(B); $('inp-hoehe').value = hs[hi]; $('inp-tuer').selectedIndex = d;
          window.berechnePreis();
          const alt = $('preis-ausgabe').textContent;
          const neu = K.preis({ typ, boden, L, B, H: hsNew[hi], tuer: doors[d].id });
          n++;
          if (alt !== neu.gesamtText || neu.huelleCent + neu.tuerCent !== neu.cent) diffs.push({ typ, boden, L, B, H: hs[hi], tuer: doors[d].id, alt, neu: neu.gesamtText });
          if ($('inp-tuer').options[d].text !== doors[d].label) diffs.push({ tuerText: doors[d].label, alt: $('inp-tuer').options[d].text });
        }
      }
      // Eingaben als Text mit Dezimalpunkt (so liefert das alte Zahlenfeld die Werte)
      for (const s of ['2.5', '3.10', '0.5', '4.05']) {
        window.waehleKuehlung('normal'); window.waehleBoden(true);
        $('inp-laenge').value = s; $('inp-breite').value = s; $('inp-hoehe').selectedIndex = 0; $('inp-tuer').selectedIndex = 4; window.berechnePreis();
        const neu = K.preis({ typ: 'normal', boden: true, L: parseFloat(s), B: parseFloat(s), H: 2.2, tuer: 'd090190' });
        n++; if ($('preis-ausgabe').textContent !== neu.gesamtText) diffs.push({ s });
      }
      return { n, diffs: diffs.slice(0, 20), nd: diffs.length };
    });
    console.log(`Preisraster: ${r.n} Kombinationen geprüft, ${r.nd} Abweichungen`);
    assert.equal(r.nd, 0, JSON.stringify(r.diffs, null, 1));
    assert.ok(r.n > 50000);
  } finally { await browser.close(); srv.close(); }
});
