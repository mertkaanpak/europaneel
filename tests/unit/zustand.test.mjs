// Unit-Tests Konfigurator-Zustand (_build/src/konfigurator/state.js, katalog.js) mit dem echten, verschleierten Preiskern.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import * as S from '../../_build/src/konfigurator/state.js';
import * as KAT from '../../_build/src/konfigurator/katalog.js';
import { grundriss, isometrie } from '../../_build/src/konfigurator/plan2d.js';

const ROOT = path.resolve(import.meta.dirname, '../..');
const win = { location: { hostname: 'www.europaneel.de' }, document: { documentElement: { setAttribute() {} } } };
win.self = win; win.top = win; win.window = win;
vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/calc.js'), 'utf8'), vm.createContext(win));
const K = win.EPKalk;
const N = (o) => S.normalisiere(o, K);
const nb = (s) => s.replace(/ /g, ' ');

test('parseMass: Dezimalkomma, Dezimalpunkt, Einheiten, Unsinn', () => {
  assert.equal(S.parseMass('3,20'), 3.2); assert.equal(S.parseMass('3.20'), 3.2); assert.equal(S.parseMass(' 2,5 m '), 2.5);
  assert.equal(S.parseMass('250cm'), 2.5); assert.equal(S.parseMass('2500 mm'), 2.5); assert.equal(S.parseMass('1.234,5'), 1234.5);
  assert.equal(S.parseMass('3,333'), 3.33); assert.equal(S.parseMass(4), 4);
  for (const bad of ['', 'abc', '3,2,1', '-2', '1e3', '3 x 2']) assert.ok(Number.isNaN(S.parseMass(bad)), bad);
});

test('Standardzustand: eine Kühlzelle 3,00 × 2,50 × 2,10 m, Preis textgleich zum Preiskern', () => {
  const s = N(undefined); const p = S.preisPositionen(s, K);
  assert.equal(s.zellen.length, 1); assert.equal(p.ok, true); assert.equal(p.multi, false);
  assert.equal(nb(p.gesamtText), '2.842,00 €');
  assert.equal(p.gesamtText, K.preis({ typ: 'normal', boden: false, L: 3, B: 2.5, H: 2.1, tuer: 'd090190' }).gesamtText);
});

test('Normalisierung: Grenzen, unbekannte Werte, manipulierte Eingaben', () => {
  const s = N({ art: 'hack', zellen: [{ typ: 'x', L: -5, B: 9999, tuer: 'nix', tuerWand: 'q', tuerPos: 7, anschlag: 'z', temp: '<script>' }], hStufe: 99, paneel: '150', zub: ['rampe', 'licht', 'x'], liefer: 'q', kaelte: 'q', __proto__: { boese: 1 }, extra: 1 });
  assert.equal(s.art, 'normal'); assert.equal(s.zellen[0].L, KAT.LIMITS.min); assert.equal(s.zellen[0].B, KAT.LIMITS.max);
  assert.equal(s.zellen[0].tuer, 'd090190'); assert.equal(s.zellen[0].tuerWand, 'v'); assert.equal(s.zellen[0].tuerPos, 1); assert.equal(s.zellen[0].anschlag, 'r');
  assert.equal(s.zellen[0].temp, ''); assert.equal(s.hStufe, 5); assert.equal(s.paneel, 'auto'); assert.deepEqual(s.zub, ['licht']);
  assert.equal(s.liefer, 'montage'); assert.equal(s.kaelte, 'beratung'); assert.equal('extra' in s, false);
  assert.deepEqual(Object.keys(s).sort(), Object.keys(S.STANDARD).sort());
});

test('Tiefkühlzelle hat immer Boden; Höhe folgt dem Boden (2,10 ↔ 2,20)', () => {
  const s = N({ art: 'tief', zellen: [{ typ: 'normal', boden: false }] });
  assert.equal(s.zellen[0].typ, 'tief'); assert.equal(s.zellen[0].boden, true);
  assert.equal(S.hoehe(s.zellen[0], s, K), 2.2);
  const o = N({ art: 'normal', zellen: [{ boden: false }], hStufe: 2 }); assert.equal(S.hoehe(o.zellen[0], o, K), 3.1);
  const m = N({ art: 'normal', zellen: [{ boden: true }], hStufe: 2 }); assert.equal(S.hoehe(m.zellen[0], m, K), 3.2);
});

test('Kombizelle: genau ein Kühl- und ein Tiefkühlbereich; Mehrzellig: 2 bis 4 Zellen', () => {
  const k = N({ art: 'kombi' }); assert.deepEqual(k.zellen.map((z) => z.typ), ['normal', 'tief']); assert.equal(k.zellen[1].boden, true);
  const m = N({ art: 'mehr' }); assert.equal(m.zellen.length, 2);
  const viel = N({ art: 'mehr', zellen: Array.from({ length: 9 }, () => ({})) }); assert.equal(viel.zellen.length, KAT.MAX_ZELLEN);
  const zurueck = N({ ...viel, art: 'normal' }); assert.equal(zurueck.zellen.length, 1);
});

test('Mehrzellige Anlage: Summe = Summe der einzeln gerechneten Zellen, Trennwände auf Anfrage', () => {
  const s = N({ art: 'mehr', hStufe: 1, zellen: [{ typ: 'normal', boden: false, L: 4, B: 3, tuer: 'd100200' }, { typ: 'tief', L: 3, B: 3, tuer: 'schiebe' }, { typ: 'normal', boden: true, L: 2.5, B: 2.5, tuer: 'keine' }] });
  const p = S.preisPositionen(s, K);
  const einzeln = [K.preis({ typ: 'normal', boden: false, L: 4, B: 3, H: 2.6, tuer: 'd100200' }), K.preis({ typ: 'tief', boden: true, L: 3, B: 3, H: 2.7, tuer: 'schiebe' }), K.preis({ typ: 'normal', boden: true, L: 2.5, B: 2.5, H: 2.7, tuer: 'keine' })];
  assert.equal(p.ok, true); assert.equal(p.multi, true);
  assert.equal(p.cent, einzeln.reduce((a, x) => a + x.cent, 0));
  assert.equal(p.gesamtText, K.euro(p.cent / 100));
  const trenn = p.positionen.find((x) => x.id === 'trenn'); assert.ok(trenn && trenn.anfrage && trenn.wert === 'Auf Anfrage');
  assert.equal(p.positionen.find((x) => x.id === 'tuer1').wert, 'Auf Anfrage'); // Schiebetür
  assert.equal(p.positionen.find((x) => x.id === 'huelle0').wert, einzeln[0].huelleText);
  const f = S.anfrageFelder(s, K); assert.match(f.Kalkulierter_Preis, /Summe der Einzelzellen, Richtwert ohne Trennwand/);
});

test('Optionen ohne Preisgrundlage ändern den Richtpreis nie', () => {
  const basis = S.preisPositionen(N({}), K).cent;
  for (const patch of [{ paneel: '80' }, { paneel: '120' }, { kaelte: 'split' }, { kaelte: 'ohne' }, { zub: KAT.ZUBEHOER.map((z) => z.id) }, { liefer: 'abholung' }, { weitere: 3 }, { nutzung: 'gastro' }, { ort: 'aussen', strom: '400', oeffnung: 'oft' }, { zellen: [{ temp: '+4', tuerWand: 'h', tuerPos: 0.1, anschlag: 'l' }] }]) {
    const p = S.preisPositionen(N(patch), K); assert.equal(p.cent, basis, JSON.stringify(patch));
    for (const pos of p.positionen) if (!/^(huelle|tuer)\d$/.test(pos.id) && pos.id !== 'liefer') assert.equal(pos.anfrage, true, pos.id);
  }
});

test('Katalog nach Vorgabe 11.12.2026: Zubehör, Paneelstärken, keine Rampe', () => {
  assert.deepEqual(KAT.ZUBEHOER.map((z) => z.id), ['streifen', 'licht', 'tempu', 'druck', 'regal']);
  assert.deepEqual(KAT.PANEELE.map((p) => p.mm), [null, 80, 100, 120]);
  assert.deepEqual(KAT.PL_STAERKEN, [40, 60, 80, 100, 120]);
  assert.deepEqual(KAT.PL_TYPEN.map((t) => t.id), ['wand', 'dach']);
  const alles = JSON.stringify(KAT) + fs.readFileSync(path.join(ROOT, '_build/src/konfigurator/state.js'), 'utf8') + fs.readFileSync(path.join(ROOT, '_build/pages/kalkulator.mjs'), 'utf8');
  assert.equal(/rampe|anfahrschutz|whatsapp/i.test(alles.replace(/Keine Rampe, kein Anfahrschutz\./, '')), false);
  assert.equal(/\d\s?(€|EUR)/.test(JSON.stringify(KAT)), false, 'Katalog enthält keine Preise');
});

test('Paneel-Bestellliste: Summen, Grenzen, kein Preis, Tabelle für die Anfrage', () => {
  const s = N({ art: 'paneele', pl: [{ t: 'wand', mm: 80, l: 3, n: 12 }, { t: 'dach', mm: 100, l: '4,5', n: 6 }, { t: 'quatsch', mm: 55, l: 999, n: -3 }] });
  const pl = S.plSummen(s);
  assert.equal(pl.stueck, 19); assert.equal(pl.lfm, 36 + 27 + 30);
  assert.deepEqual(s.pl[2], { t: 'wand', mm: 80, l: 30, n: 1 });
  const p = S.preisPositionen(s, K); assert.equal(p.ok, false); assert.equal(p.cent, null); assert.ok(p.positionen.every((x) => !/\d,\d\d\s€/.test(x.wert)));
  const f = S.anfrageFelder(s, K); assert.equal(f.Kalkulierter_Preis, 'Auf Anfrage'); assert.match(f.Paneel_Bestellliste, /1 \| Wandpaneel \| 80 mm \| 3,00 \| 12 \| 36,00/); assert.match(f.Paneel_Bestellliste, /Summe .* 19 \| 93,00/);
  assert.equal(N({ art: 'paneele' }).pl.length, 1); assert.equal(N({ art: 'paneele', liefer: 'montage' }).liefer, 'lieferung');
  assert.equal(N({ art: 'paneele', pl: Array.from({ length: 80 }, () => ({})) }).pl.length, KAT.PL_GRENZEN.maxPos);
});

test('Anfragefelder Einzelzelle: bisherige Namen und Format', () => {
  const f = S.anfrageFelder(N({ zellen: [{ boden: true, L: 3, B: 2.5, tuer: 'd090190' }] }), K);
  assert.equal(f.Konfiguration_Typ, 'Normalkühlung mit Boden'); assert.equal(f.Konfiguration_Masse, '3m × 2.5m × 2.20m');
  assert.equal(f.Konfiguration_Tuer, 'Drehtür 90 × 190 cm [+700 €]'); assert.equal(nb(f.Kalkulierter_Preis), '4.015,00 €');
  assert.equal(f.Service, 'Lieferung und Montage anfragen');
});

test('Plausibilität: Tür zu breit/zu hoch, Temperatur, Tiefkühlung mit 80 mm, Nachbarwand', () => {
  const t = (o) => S.pruefe(N(o), K).map((h) => h.text).join(' | ');
  assert.match(t({ zellen: [{ L: 0.9, B: 2, tuer: 'd120200' }] }), /zu breit/);
  assert.match(t({ zellen: [{ L: 3, B: 2, tuer: 'd100220' }] }), /Türhöhe von 220 cm/);
  assert.doesNotMatch(t({ zellen: [{ L: 3, B: 2, tuer: 'd100220' }], hStufe: 1 }), /Türhöhe/);
  assert.match(t({ zellen: [{ temp: '-18' }] }), /Tiefkühlbereich/);
  assert.match(t({ art: 'tief', paneel: '80' }), /dickere Paneele/);
  assert.match(t({ art: 'kombi', zellen: [{ tuerWand: 'r' }, {}] }), /Verbindungstür/);
  assert.match(t({ art: 'tief' }), /Unterfrierschutz/);
  assert.equal(S.pruefe(N({}), K).some((h) => h.art === 'fehler'), false);
});

test('Innenmaß nur bei gewählter Paneelstärke', () => {
  const ohne = S.zusammenfassung(N({}), K).map((z) => z[1]).join('|'); assert.doesNotMatch(ohne, /Innenmaße/);
  const mit = S.zusammenfassung(N({ paneel: '100' }), K).find((z) => /Innenmaße/.test(z[1]));
  assert.equal(mit[2], 'ca. 2,80 × 2,30 × 2,00 m (ca. 12,9 m³)');
});

test('Teilbarer Link: verlustfrei, ohne Preis und ohne personenbezogene Daten; Müll wird abgewiesen', () => {
  const s = N({ art: 'mehr', hStufe: 3, paneel: '120', kaelte: 'split', zub: ['druck', 'regal'], liefer: 'abholung', weitere: 2, zellen: [{ typ: 'tief', L: 4.25, B: 3.1, tuer: 'schiebe', tuerWand: 'h', tuerPos: 0.33, anschlag: 'l', temp: '-20' }, { typ: 'normal', boden: true, L: 2, B: 2 }], pl: [{ t: 'dach', mm: 60, l: 2.5, n: 4 }] });
  const code = S.kodiere(s); assert.match(code, /^[A-Za-z0-9_-]+$/);
  assert.deepEqual(N(S.dekodiere(code)), s);
  assert.doesNotMatch(Buffer.from(code.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString(), /€|EUR|preis/i);
  for (const bad of ['', 'abc', '%%%', Buffer.from('{"a":1}').toString('base64'), Buffer.from('[2,"x"]').toString('base64')]) assert.equal(S.dekodiere(bad), null);
});

test('Konfigurationsnummer: Format EP-JJMMTT-XXXXX', () => {
  assert.equal(S.konfigNummer(new Date(2026, 11, 11), () => 0), 'EP-261211-AAAAA');
  const nrs = new Set(Array.from({ length: 500 }, () => S.konfigNummer())); assert.ok(nrs.size > 495);
});

test('Grundriss und Isometrie: gültiges SVG für Einzelzelle, Kombi und 4 Zellen, ohne NaN', () => {
  for (const o of [{}, { art: 'kombi' }, { art: 'tief', zellen: [{ tuer: 'schiebe', tuerWand: 'l' }] }, { zellen: [{ tuer: 'keine', L: 0.5, B: 0.5 }] }, { art: 'mehr', zellen: [{ L: 30, B: 12 }, { B: 0.5, L: 0.5, tuerWand: 'r' }, { typ: 'tief', tuerWand: 'h' }, { tuerWand: 'l' }] }]) {
    for (const svg of [grundriss(N(o), K, { interaktiv: true, aktiv: 0 }), isometrie(N(o), K, {})]) {
      assert.match(svg, /^<svg [^>]*viewBox="[-\d. ]+"[^>]*role="(img|group)"[^>]*aria-label="[^"]+"/); assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
    }
  }
});

test('Richtpreis gilt für 100 mm: Kennzeichnung je Paneelstärke, Betrag identisch (Vorgabe 11.12.2026 b)', () => {
  const basis = S.preisPositionen(N({}), K);
  for (const paneel of ['auto', '80', '100', '120']) {
    const s = N({ paneel }); const pp = S.preisPositionen(s, K);
    assert.equal(pp.cent, basis.cent, `Betrag unverändert bei ${paneel}`); assert.equal(pp.gesamtText, basis.gesamtText);
    const pos = pp.positionen.find((x) => x.id === 'paneel'); const zeile = S.zusammenfassung(s, K).find((z) => z[1] === 'Paneelstärke')[2];
    assert.match(zeile, /100 mm/);
    if (paneel === '80' || paneel === '120') {
      assert.equal(pos.wert, 'Angebot nach Prüfung'); assert.equal(pos.anfrage, true);
      assert.match(pos.label, new RegExp(`Paneelstärke ${paneel} mm: Der Richtpreis bezieht sich auf 100 mm\. Für ${paneel} mm kann sich der Preis ändern\.`));
      assert.doesNotMatch(pos.label + pos.wert, /€|Zuschlag|Abschlag/);
    } else assert.equal(pos, undefined);
    if (paneel === '100') assert.match(zeile, /Grundlage des Richtpreises/);
    assert.match(S.anfrageFelder(s, K).Preisuebersicht, /Paneelstärke 100 mm/);
  }
});

test('Korrekturrunde 5: 80 mm im Tiefkühlbereich ist ein Sonderfall mit Bestätigung, Preis unverändert', () => {
  const tk80 = N({ art: 'tief', paneel: '80' }), tk100 = N({ art: 'tief', paneel: '100' }), plus80 = N({ art: 'normal', paneel: '80' });
  assert.equal(S.istTk80(tk80), true); assert.equal(S.istTk80(tk100), false); assert.equal(S.istTk80(plus80), false);
  // Bestätigung gilt nur, solange der Sonderfall besteht
  assert.equal(N({ art: 'tief', paneel: '80', tk80ok: true }).tk80ok, true);
  assert.equal(N({ art: 'tief', paneel: '100', tk80ok: true }).tk80ok, false);
  assert.equal(N({ art: 'normal', paneel: '80', tk80ok: true }).tk80ok, false);
  const h = S.pruefe(tk80, K).find((x) => x.sonderfall === 'tk80'); assert.ok(h); assert.match(h.text, /Sonderfall: 80 mm im Tiefkühlbereich/); assert.match(h.text, /Bitte im Angebot prüfen lassen/);
  const zeile = (s) => S.zusammenfassung(s, K).find((z) => z[1] === 'Sonderfall');
  assert.match(zeile(tk80)[2], /noch nicht bestätigt/); assert.match(zeile(N({ art: 'tief', paneel: '80', tk80ok: true }))[2], /Bitte im Angebot prüfen lassen \(vom Kunden bestätigt\)/); assert.equal(zeile(tk100), undefined);
  assert.match(S.anfrageFelder(N({ art: 'tief', paneel: '80', tk80ok: true }), K).Konfiguration_Details, /Sonderfall: 80 mm im Tiefkühlbereich/);
  // Preis: 80 mm, 100 mm, bestätigt oder nicht: identisch
  const preis = (s) => S.preisPositionen(s, K).gesamtText ?? JSON.stringify(S.preisPositionen(s, K).positionen);
  assert.equal(preis(tk80), preis(tk100)); assert.equal(preis(N({ art: 'tief', paneel: '80', tk80ok: true })), preis(tk100));
});
