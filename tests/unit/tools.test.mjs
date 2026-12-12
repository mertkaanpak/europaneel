// Unit-Tests der Planungshilfen (Rechenlogik und Ergebnisdarstellung). Aufruf: npm test
// Geprüft wird auch, dass die Werkzeuge keine Preise, keine Aggregatdaten und keine Verbrauchs-Pauschalen ausgeben.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { zahl, groesse, paneel, huelle, stromkosten, kaelte, U_WERTE, U_MITTE, STAERKEN, BEREICHE, EUROPALETTE } from '../../_build/src/tools/logik.js';
import { fmt, ergebnisGroesse, ergebnisPaneel, ergebnisHuelle, ergebnisStrom, ergebnisKaelte, FEHLER, STROM_LEER, KAELTE_LEER } from '../../_build/src/tools/ansicht.js';

const ROOT = path.resolve(import.meta.dirname, '../..');
const nah = (a, b, t = 1e-9) => assert.ok(Math.abs(a - b) <= t, `${a} ≠ ${b}`);

test('Zahleneingabe: Komma, Punkt, Einheiten, Minuszeichen, Unsinn', () => {
  assert.equal(zahl('2,5'), 2.5); assert.equal(zahl('2.5'), 2.5); assert.equal(zahl(' 3 m'), 3); assert.equal(zahl('-18'), -18); assert.equal(zahl('−18 °C'), -18);
  assert.equal(zahl('+4'), 4); assert.equal(zahl(',5'), 0.5); assert.equal(zahl(7), 7); assert.equal(zahl('1,2 kW'), 1.2);
  for (const x of ['', 'abc', '1,2,3', '1e5', '<b>', '2 x 3', null, undefined, NaN, Infinity]) assert.ok(Number.isNaN(zahl(x)), String(x));
});

test('Zahlenformat deutsch: Tausenderpunkt, Dezimalkomma, Minus', () => {
  assert.equal(fmt(1234.5, 2), '1.234,50'); assert.equal(fmt(0.2, 2), '0,20'); assert.equal(fmt(6132, 0), '6.132'); assert.equal(fmt(-18, 0), '−18'); assert.equal(fmt(1234567.891, 1), '1.234.567,9');
});

test('Grundlagen stimmen mit den veröffentlichten Richtwerten der Website überein', () => {
  assert.deepEqual(STAERKEN, [80, 100, 120]);
  assert.deepEqual(U_WERTE, { 80: [0.23, 0.27], 100: [0.18, 0.22], 120: [0.17, 0.18] });
  assert.deepEqual(BEREICHE.plus.ueblich, [60, 100]); assert.deepEqual(BEREICHE.tk.ueblich, [100, 150]);
  assert.deepEqual(EUROPALETTE, { l: 1.2, b: 0.8 });
  // dieselben Zahlen stehen in den Seitenquellen (Sandwichpaneele-Tabelle und Ratgeber Paneelstärke)
  const sp = fs.readFileSync(path.join(ROOT, '_build/pages/sandwichpaneele.mjs'), 'utf8');
  for (const [mm, a, b] of [[80, '0,23', '0,27'], [100, '0,18', '0,22'], [120, '0,17', '0,18']]) assert.ok(sp.includes(`['${mm} mm', 'ca. ${a}–${b} W/(m²·K)']`), `U-Wert ${mm} mm in der Paneel-Tabelle`);
  const rg = fs.readFileSync(path.join(ROOT, '_build/pages/ratgeber.mjs'), 'utf8');
  assert.ok(rg.includes("['Pluskühlung, ca. 0 bis +8 °C', '60–100 mm'")); assert.ok(rg.includes("['Tiefkühlung, ca. −18 bis −25 °C', '100–150 mm'"));
});

test('Größenfinder, Regale: einseitig, beidseitig, U-Form, Außenmaß mit Paneelstärke auf 10 cm aufgerundet', () => {
  const a = groesse({ modus: 'regal', regalMeter: '6', regalTiefe: '0,5', gang: '0,9', anordnung: 'einseitig', paneel: '100' });
  assert.equal(a.ok, true); nah(a.innenL, 6); nah(a.innenB, 1.4); nah(a.aussenL, 6.2); nah(a.aussenB, 1.6); nah(a.innenFlaeche, 8.4);
  const b = groesse({ modus: 'regal', regalMeter: '6', regalTiefe: '0,5', gang: '0,9', anordnung: 'beidseitig', paneel: '100' });
  nah(b.innenL, 3); nah(b.innenB, 1.9); nah(b.aussenL, 3.2); nah(b.aussenB, 2.1);
  assert.equal(b.link, '/kalkulator.html?typ=normal&L=3.2&B=2.1');
  const u = groesse({ modus: 'regal', regalMeter: '6', regalTiefe: '0,5', gang: '0,9', anordnung: 'u', paneel: '80', typ: 'tief' });
  nah(u.innenL, 2.55); nah(u.innenB, 1.9); nah(u.aussenL, 2.8); nah(u.aussenB, 2.1); // 2,55 + 0,16 = 2,71 → 2,8
  assert.equal(u.link, '/kalkulator.html?typ=tief&L=2.8&B=2.1');
  // Paneelstärke wirkt nur auf das Außenmaß
  const p120 = groesse({ modus: 'regal', regalMeter: '6', regalTiefe: '0,5', gang: '0,9', anordnung: 'beidseitig', paneel: '120' });
  nah(p120.innenL, b.innenL); nah(p120.aussenL, 3.3); nah(p120.aussenB, 2.2);
  // genau auf dem Raster wird nicht weiter aufgerundet
  const r = groesse({ modus: 'regal', regalMeter: '5,6', regalTiefe: '0,5', gang: '1', anordnung: 'beidseitig', paneel: '100' });
  nah(r.aussenL, 3); nah(r.aussenB, 2.2);
});

test('Größenfinder, Europaletten: Reihen, Abstände, Gang', () => {
  const p = groesse({ modus: 'palette', anzahl: '4', reihen: '1', abstand: '0,1', rangier: '1,6', paneel: '100' });
  nah(p.innenL, 4 * 0.8 + 5 * 0.1); nah(p.innenB, 1.2 + 0.1 + 1.6); nah(p.aussenL, 3.9); nah(p.aussenB, 3.1);
  const z = groesse({ modus: 'palette', anzahl: '5', reihen: '2', abstand: '0', rangier: '2', paneel: '80' });
  nah(z.innenL, 3 * 0.8); nah(z.innenB, 2 * 1.2 + 2); nah(z.aussenL, 2.6); nah(z.aussenB, 4.6);
});

test('Größenfinder: Grenzen, Fehler, Hinweise und Link bleiben im Rahmen des Konfigurators', () => {
  assert.deepEqual(groesse({ modus: 'regal', regalMeter: 'x', regalTiefe: '9', gang: '' }).fehler, ['regalMeter', 'regalTiefe', 'gang']);
  assert.deepEqual(groesse({ modus: 'palette', anzahl: '0', abstand: '-1', rangier: 'a' }).fehler, ['anzahl', 'abstand', 'rangier']);
  const lang = groesse({ modus: 'regal', regalMeter: '26', regalTiefe: '0,5', gang: '1', anordnung: 'beidseitig' });
  assert.deepEqual(lang.hinweise, ['planung']); assert.match(lang.link, /^\/kalkulator\.html\?typ=normal&L=13\.2&B=2\.2$/);
  const riesig = groesse({ modus: 'regal', regalMeter: '100', regalTiefe: '0,5', gang: '1', anordnung: 'einseitig' });
  assert.deepEqual(riesig.hinweise, ['gross']); assert.equal(riesig.link, '/kontakt.html?projekt=kuehlhaus#anfrage');
  // unbekannte Auswahlwerte fallen auf feste Werte zurück, der Link enthält nie freie Eingaben
  const boese = groesse({ modus: 'regal', regalMeter: '6', regalTiefe: '0,5', gang: '0,9', anordnung: '<script>', paneel: '"><img>', typ: 'javascript:alert(1)' });
  assert.equal(boese.ok, true); assert.equal(boese.mm, 100); assert.match(boese.link, /^\/kalkulator\.html\?typ=normal&L=\d+\.\d&B=\d+\.\d$/);
});

test('Paneelstärken-Berater: Bereiche nach den veröffentlichten Richtwerten', () => {
  const plus = paneel({ soll: '4', umgebung: '25' });
  assert.equal(plus.bereich, 'plus'); assert.equal(plus.dT, 21);
  assert.deepEqual(plus.staerken.map((s) => s.lage), ['ueblich', 'ueblich', 'darueber']);
  nah(plus.staerken[1].wm2[0], 0.18 * 21, 0.006); nah(plus.staerken[1].wm2[1], 0.22 * 21, 0.006);
  const tk = paneel({ soll: '-20', umgebung: '20' });
  assert.equal(tk.bereich, 'tk'); assert.equal(tk.dT, 40);
  assert.deepEqual(tk.staerken.map((s) => s.lage), ['darunter', 'ueblich', 'ueblich']);
  nah(tk.staerken[1].wm2[0], 7.2); nah(tk.staerken[1].wm2[1], 8.8); // entspricht dem Rechenbeispiel im Ratgeber (U 0,20 × 40 K = 8 W)
  for (const [soll, b] of [['8', 'plus'], ['0', 'plus'], ['-0,5', 'zwischen'], ['-17', 'zwischen'], ['-18', 'tk'], ['-25', 'tk'], ['-26', 'tiefer'], ['9', 'warm'], ['12', 'warm']]) assert.equal(paneel({ soll, umgebung: '25' }).bereich, b, soll);
  for (const b of ['zwischen', 'tiefer', 'warm']) assert.ok(paneel({ soll: { zwischen: '-5', tiefer: '-30', warm: '12' }[b], umgebung: '25' }).staerken.every((s) => s.lage === 'pruefen'), `${b}: keine Einordnung außerhalb der Richtwerte`);
  assert.equal(paneel({ soll: '10', umgebung: '5' }).keinGefaelle, true); assert.equal(paneel({ soll: '10', umgebung: '5' }).staerken[0].wm2, null);
  assert.deepEqual(paneel({ soll: '-50', umgebung: '60' }).fehler, ['soll', 'umgebung']);
});

test('Wärmestrom durch die Hülle: Q = U × A × ΔT, Boden nur mit Bodenelement, Leistungszahl optional', () => {
  const h = huelle({ L: '3', B: '2,5', H: '2,2', paneel: '100', boden: 'ja', soll: '4', umgebung: '25' });
  const A = 2 * (3 + 2.5) * 2.2 + 2 * 3 * 2.5; nah(h.A, A, 0.006); assert.equal(h.dT, 21);
  assert.deepEqual(h.watt, [Math.round(0.18 * A * 21), Math.round(0.22 * A * 21)]);
  nah(h.kwhTag[0], h.watt[0] * 24 / 1000, 0.006); assert.equal(h.strom, null);
  const ohne = huelle({ L: '3', B: '2,5', H: '2,2', paneel: '100', boden: 'nein', soll: '4', umgebung: '25' });
  nah(ohne.A, A - 7.5, 0.006); assert.equal(ohne.flaechen.boden, 0); assert.ok(ohne.watt[0] < h.watt[0]);
  const cop = huelle({ L: '3', B: '2,5', H: '2,2', paneel: '100', boden: 'ja', soll: '4', umgebung: '25', cop: '2,5' });
  nah(cop.strom.kwhTag[0], cop.kwhTag[0] / 2.5, 0.006); assert.equal(cop.strom.kwhJahr[1], Math.round(cop.kwhTag[1] / 2.5 * 365));
  // dickeres Paneel, kleinerer Wärmestrom; größere Differenz, größerer Wärmestrom
  const d80 = huelle({ L: '3', B: '2,5', H: '2,2', paneel: '80', boden: 'ja', soll: '4', umgebung: '25' }), d120 = huelle({ L: '3', B: '2,5', H: '2,2', paneel: '120', boden: 'ja', soll: '4', umgebung: '25' });
  assert.ok(d80.watt[0] > h.watt[0] && h.watt[1] > d120.watt[1]);
  assert.ok(huelle({ L: '3', B: '2,5', H: '2,2', paneel: '100', boden: 'ja', soll: '-20', umgebung: '25' }).watt[0] > h.watt[0]);
  assert.equal(huelle({ L: '3', B: '2,5', H: '2,2', paneel: '100', soll: '10', umgebung: '5' }).keinGefaelle, true);
  assert.deepEqual(huelle({ L: '0', B: '99', H: '1', paneel: '60', soll: 'x', umgebung: '', cop: '20' }).fehler, ['L', 'B', 'H', 'soll', 'umgebung', 'paneel', 'cop']);
});

test('Stromkosten: nur aus den Angaben des Besuchers, ohne Vorgabewerte', () => {
  const s = stromkosten({ kw: '1,2', stunden: '14', preis: '30' });
  assert.equal(s.kwhTag, 16.8); assert.equal(s.kwhJahr, 6132); assert.equal(s.euroJahr, 1839.6); assert.equal(s.euroMonat, 153.3);
  const ohnePreis = stromkosten({ kw: '0,8', stunden: '10', preis: '' });
  assert.equal(ohnePreis.ok, true); assert.equal(ohnePreis.kwhJahr, 2920); assert.equal(ohnePreis.euroJahr, null);
  assert.deepEqual(stromkosten({}).fehler, ['kw', 'stunden']);
  assert.deepEqual(stromkosten({ kw: '0', stunden: '25', preis: '0' }).fehler, ['kw', 'stunden', 'preis']);
});

test('Kältetechnik-Berater: Tendenz folgt den Aussagen der Website, Zielkonflikte werden benannt', () => {
  const k = (raum, leise, bedarf, montage) => kaelte({ raum, leise, bedarf, montage });
  assert.equal(k('belueftet', 'nein', 'klein', 'einfach').tendenz, 'steckerfertig');
  assert.equal(k('belueftet', 'nein', 'klein', 'egal').tendenz, 'steckerfertig');
  assert.equal(k('kritisch', 'nein', 'klein', 'egal').tendenz, 'split');
  assert.equal(k('belueftet', 'ja', 'klein', 'egal').tendenz, 'split');
  assert.equal(k('belueftet', 'nein', 'gross', 'egal').tendenz, 'split');
  assert.deepEqual(k('kritisch', 'ja', 'gross', 'egal').fuerSplit, ['raum', 'leise', 'bedarf']);
  const konflikt = k('kritisch', 'nein', 'klein', 'einfach');
  assert.equal(konflikt.tendenz, 'abwaegen'); assert.ok(konflikt.pruefen.includes('konflikt')); assert.ok(konflikt.fuerStecker.includes('montage'));
  assert.ok(k('aussen', 'nein', 'klein', 'einfach').pruefen.includes('aussen'));
  assert.deepEqual(kaelte({}).fehler, ['raum', 'bedarf', 'montage', 'leise']);
  assert.deepEqual(kaelte({ raum: '<img>', leise: 'vielleicht', bedarf: 'riesig', montage: 'x' }).fehler, ['raum', 'bedarf', 'montage', 'leise']);
  // vollständig: alle 24 Kombinationen ergeben eine der drei Tendenzen
  for (const r of ['belueftet', 'kritisch', 'aussen']) for (const l of ['ja', 'nein']) for (const b of ['klein', 'gross']) for (const m of ['einfach', 'egal']) assert.ok(['steckerfertig', 'split', 'abwaegen'].includes(k(r, l, b, m).tendenz));
});

test('Ergebnisdarstellung: als Schätzwert, Tendenz oder rechnerisch gekennzeichnet, ohne Preise und Gerätedaten', () => {
  const alle = [
    ergebnisGroesse(groesse({ modus: 'regal', regalMeter: '6', regalTiefe: '0,5', gang: '0,9', anordnung: 'beidseitig', paneel: '100' })),
    ergebnisGroesse(groesse({ modus: 'palette', anzahl: '4', reihen: '1', abstand: '0,1', rangier: '1,6', paneel: '100' })),
    ...['4', '-20', '-5', '-30', '12'].map((soll) => ergebnisPaneel(paneel({ soll, umgebung: '25' }))),
    ergebnisHuelle(huelle({ L: '3', B: '2,5', H: '2,2', paneel: '100', boden: 'ja', soll: '4', umgebung: '25', cop: '2,5' })),
    ergebnisStrom(stromkosten({ kw: '1,2', stunden: '14', preis: '30' })),
    ...[['belueftet', 'nein', 'klein', 'einfach'], ['kritisch', 'ja', 'gross', 'egal'], ['kritisch', 'nein', 'klein', 'einfach'], ['aussen', 'nein', 'klein', 'egal']].map(([raum, leise, bedarf, montage]) => ergebnisKaelte(kaelte({ raum, leise, bedarf, montage }))),
  ];
  for (const html of alle) {
    assert.match(html, /Rechnerisches Ergebnis|Einordnung|Schätzwert|Schätzbereich|Tendenz, keine Auslegung/, 'Kennzeichnung fehlt');
    assert.doesNotMatch(html, /<script|onerror|javascript:/i);
    assert.doesNotMatch(html, /Rampe|Anfahrschutz|WhatsApp|garantier|zertifiziert nach|Lieferzeit/i);
    assert.doesNotMatch(html, /\bR290\b|\bR134a\b|Kälteleistung von|kW Kälteleistung/i, 'keine Gerätedaten');
  }
  // Euro erscheint nur im Stromkostenrechner und nur aus dem eingegebenen Strompreis
  assert.equal(alle.filter((h) => h.includes('€')).length, 1);
  assert.doesNotMatch(ergebnisStrom(stromkosten({ kw: '1,2', stunden: '14', preis: '' })), /€/);
  assert.match(ergebnisHuelle(huelle({ L: '3', B: '2,5', H: '2,2', paneel: '100', boden: 'ja', soll: '4', umgebung: '25' })), /Nicht enthalten:.*Türöffnungen.*kein Stromverbrauch/s);
  assert.match(ergebnisStrom(stromkosten({ kw: '1,2', stunden: '14', preis: '30' })), /6\.132 kWh pro Jahr/);
  assert.match(ergebnisGroesse(groesse({ modus: 'regal', regalMeter: '6', regalTiefe: '0,5', gang: '0,9', anordnung: 'beidseitig', paneel: '100' })), /3,2 × 2,1 m/);
  // Leer- und Fehlerzustände
  assert.equal(ergebnisGroesse(groesse({ modus: 'regal' })), FEHLER);
  assert.equal(ergebnisStrom({ ...stromkosten({}), leer: true }), STROM_LEER);
  assert.equal(ergebnisKaelte(kaelte({})), KAELTE_LEER);
});

test('Seiten der Planungshilfen: Startergebnis steht im HTML, Annahmen sichtbar, kein Preis, Sitemap und Menü', () => {
  const seite = (p) => fs.readFileSync(path.join(ROOT, p, 'index.html'), 'utf8');
  const g = seite('rechner/kuehlzelle-groesse'); assert.match(g, /data-wert="aussen">3,2 × 2,1 m</); assert.match(g, /So rechnet der Größenfinder/); assert.doesNotMatch(g, /DIN EN 13698/); assert.match(g, /data-geometrie[ >]/); assert.match(g, /data-geometrie-knopf/); assert.match(g, /Nur Platzgeometrie\. Verdampfer, Stützen, Türschwenkbereich, Fluchtwege und Lasten nicht berücksichtigt\. Vor Bestellung Aufmaß und Transportweg prüfen\./);
  const p = seite('rechner/paneelstaerke'); assert.match(p, /data-wert="bereich">Pluskühlung</); assert.match(p, /Orientierung und keine Auslegung/);
  const s = seite('rechner/kuehlzelle-stromverbrauch'); assert.match(s, /Schätzbereich, nur die Hülle/); assert.match(s, /name="uwert"[^>]*value="0,20"|value="0,20"[^>]*name="uwert"/, 'U-Wert als sichtbarer Annahmewert'); assert.match(s, /kein Herstellerwert/); for (const h of [g, p, s]) assert.doesNotMatch(h, /Datenblättern mehrerer|Herstellerangaben|mit Quelle veröffentlicht/, 'keine Quellenbehauptung'); assert.match(s, /Annahmen und Grenzen/); assert.match(s, /Warum es hier keine Pauschalzahl gibt/);
  assert.doesNotMatch(s.replace(/<script[\s\S]*?<\/script>/g, ''), /value="(0,[0-9]+|[0-9]+)"[^>]*name="(kw|stunden|preis)"|name="(kw|stunden|preis)"[^>]*value="[0-9]/, 'keine Vorgabewerte für Aggregat und Strompreis');
  const k = seite('rechner/kaeltetechnik'); assert.match(k, /Beantworten Sie die vier Fragen/); assert.match(k, /Er wählt kein Gerät aus/); assert.doesNotMatch(k, /type="radio"[^>]*checked/, 'keine Antwort vorausgewählt');
  const hub = seite('rechner'); for (const u of ['/rechner/kuehlzelle-groesse/', '/rechner/paneelstaerke/', '/rechner/kuehlzelle-stromverbrauch/', '/rechner/kaeltetechnik/']) assert.ok(hub.includes(`href="${u}"`), u);
  for (const h of [g, p, s, k, hub]) { const text = h.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<[^>]+>/g, ' '); assert.doesNotMatch(text, /\d\s?€|EUR\b|Rampe|Anfahrschutz/, 'kein Preis, keine Rampe'); }
  const sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8'); for (const u of ['/rechner/', '/rechner/kuehlzelle-groesse/', '/rechner/paneelstaerke/', '/rechner/kuehlzelle-stromverbrauch/', '/rechner/kaeltetechnik/']) assert.ok(sm.includes(`<loc>https://www.europaneel.de${u}</loc>`), `Sitemap ${u}`);
  const start = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'); assert.ok((start.match(/href="\/rechner\/"/g) || []).length >= 3, 'Menü, Mobilmenü und Fuß verlinken die Planungshilfen');
  const rg = seite('ratgeber'); assert.ok(rg.includes('href="/rechner/kaeltetechnik/"'));
  for (const [artikel, ziel] of [['ratgeber/paneelstaerke-kuehlzelle', '/rechner/paneelstaerke/'], ['ratgeber/kuehlzelle-stromverbrauch', '/rechner/kuehlzelle-stromverbrauch/'], ['ratgeber/monoblock-oder-split', '/rechner/kaeltetechnik/'], ['ratgeber/kuehlzelle-planen', '/rechner/kuehlzelle-groesse/']]) assert.ok(seite(artikel).includes(`class="toolband"`) && seite(artikel).includes(`href="${ziel}"`), `${artikel} verweist auf ${ziel}`);
});

test('Korrekturrunde 5: U-Wert als sichtbare Annahme (Mittelwert der Spanne), Ergebnis als Schätzbereich, eigener Wert rechnet exakt', () => {
  assert.deepEqual({ ...U_MITTE }, { 80: 0.25, 100: 0.2, 120: 0.175 });
  for (const mm of [80, 100, 120]) assert.ok(Math.abs(U_MITTE[mm] - (U_WERTE[mm][0] + U_WERTE[mm][1]) / 2) < 1e-9, 'Mittelwert, keine neue Zahl');
  const basis = { L: '3', B: '2,5', H: '2,2', paneel: '100', boden: 'ja', soll: '4', umgebung: '25' };
  const ohne = huelle(basis), std = huelle({ ...basis, uwert: '0,20' }), eigen = huelle({ ...basis, uwert: '0,3' });
  // Standardwert oder leer: Schätzbereich über die ganze Spanne, identisch zur bisherigen Rechnung (148 bis 181 W)
  assert.deepEqual(ohne.watt, [148, 181]); assert.deepEqual(std.watt, ohne.watt); assert.equal(std.uEigen, false); assert.equal(std.uAnnahme, 0.2); assert.equal(std.wattAnnahme, Math.round(0.2 * ohne.A * 21));
  // eigener Wert: genau damit gerechnet, Richtwert-Spanne nur zum Vergleich
  assert.equal(eigen.uEigen, true); assert.deepEqual(eigen.watt, [Math.round(0.3 * ohne.A * 21), Math.round(0.3 * ohne.A * 21)]); assert.deepEqual(eigen.wattRichtwert, [148, 181]);
  assert.deepEqual(huelle({ ...basis, uwert: '5' }).fehler, ['uwert']); assert.deepEqual(huelle({ ...basis, uwert: 'abc' }).fehler, ['uwert']);
  const a = ergebnisHuelle(std), b = ergebnisHuelle(eigen);
  assert.match(a, /Schätzbereich, nur die Hülle/); assert.match(a, /0,20 W\/\(m²·K\) \(Annahme, änderbar\)/); assert.match(a, /kein Herstellerwert/); assert.match(a, /Datenblatt des gelieferten Paneels/);
  assert.match(b, /Schätzwert mit Ihrem U-Wert/); assert.match(b, /0,30 W\/\(m²·K\) \(Ihre Eingabe\)/);
  assert.match(ergebnisPaneel(paneel({ soll: '4', umgebung: '25' })), /kein Herstellerwert/);
  const gf = ergebnisGroesse(groesse({ modus: 'regal', regalMeter: '6', regalTiefe: '0,5', gang: '0,9', anordnung: 'beidseitig', paneel: '100' }));
  assert.match(gf, /Nur Platzgeometrie\.<\/b> Verdampfer, Stützen, Türschwenkbereich, Fluchtwege und Lasten nicht berücksichtigt\. Vor Bestellung Aufmaß und Transportweg prüfen\./);
  assert.ok(gf.indexOf('data-geometrie-knopf') > gf.indexOf('data-tool-link'), 'Hinweis direkt am Übergabe-Button');
});
