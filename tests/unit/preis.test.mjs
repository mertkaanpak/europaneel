// Unit-Tests Preiskern (assets/js/calc.js, verschleiert; lesbare Quelle liegt nur lokal vor).
// Die Referenzwerte wurden am 11.12.2026 mit der BISHERIGEN Online-Logik (Stand a6dbd88) erzeugt,
// nicht mit dem neuen Kern. Sie dürfen sich nur ändern, wenn die Geschäftsführung Preise ändert.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '../..');
function ladeKern(hostname = 'www.europaneel.de', framed = false) {
  const win = { location: { hostname }, document: { documentElement: { setAttribute() {} } } };
  win.self = win; win.top = framed ? {} : win; win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'assets/js/calc.js'), 'utf8'), ctx);
  return win.EPKalk;
}
const K = ladeKern();
const REFERENZEN = [{"typ":"normal","boden":false,"L":3,"B":2.5,"H":2.1,"tuer":"d090190","erwartet":"2.842,00 €"},{"typ":"normal","boden":true,"L":3,"B":2.5,"H":2.2,"tuer":"d090190","erwartet":"4.015,00 €"},{"typ":"tief","boden":true,"L":3,"B":2.5,"H":2.2,"tuer":"d090190","erwartet":"4.015,00 €"},{"typ":"normal","boden":false,"L":2,"B":2,"H":2.1,"tuer":"keine","erwartet":"1.456,00 €"},{"typ":"normal","boden":true,"L":2,"B":2,"H":2.2,"tuer":"d075175","erwartet":"2.720,00 €"},{"typ":"tief","boden":true,"L":4,"B":3,"H":2.7,"tuer":"d120220","erwartet":"6.285,00 €"},{"typ":"normal","boden":false,"L":6,"B":4,"H":3.1,"tuer":"schiebe","erwartet":"6.020,00 €"},{"typ":"normal","boden":true,"L":1.85,"B":1.5,"H":2.2,"tuer":"d075190","erwartet":"2.290,50 €"},{"typ":"tief","boden":true,"L":2.35,"B":3.33,"H":2.2,"tuer":"d080190","erwartet":"4.089,50 €"},{"typ":"normal","boden":false,"L":12.4,"B":8,"H":4.6,"tuer":"d120200","erwartet":"21.031,60 €"},{"typ":"normal","boden":true,"L":0.5,"B":0.5,"H":2.2,"tuer":"keine","erwartet":"380,00 €"},{"typ":"tief","boden":true,"L":7.25,"B":3.15,"H":3.7,"tuer":"d100200","erwartet":"11.189,50 €"},{"typ":"normal","boden":false,"L":4.7,"B":2.4,"H":2.6,"tuer":"d110190","erwartet":"4.124,00 €"},{"typ":"normal","boden":true,"L":10,"B":6.6,"H":4.2,"tuer":"d100220","erwartet":"24.558,00 €"}];

test('Referenzkonfigurationen: textgleich zur bisherigen Online-Logik', () => {
  for (const r of REFERENZEN) {
    const p = K.preis(r);
    assert.equal(p.ok, true);
    assert.equal(p.gesamtText.replace(/\u00a0/g, ' '), r.erwartet.replace(/\u00a0/g, ' '), JSON.stringify(r));
  }
});

test('Positionen ergeben exakt die Summe (Cent)', () => {
  for (const r of REFERENZEN) { const p = K.preis(r); assert.equal(p.huelleCent + p.tuerCent, p.cent); }
});

test('Tiefkühlung kostet wie Normalkühlung mit Boden und hat immer Boden', () => {
  for (const [L, B, H] of [[3, 2.5, 2.2], [5, 4, 3.2], [1.2, 0.9, 2.7]]) {
    const a = K.preis({ typ: 'tief', boden: false, L, B, H, tuer: 'd090190' });
    const b = K.preis({ typ: 'normal', boden: true, L, B, H, tuer: 'd090190' });
    assert.equal(a.cent, b.cent); assert.equal(a.hatBoden, true);
  }
});

test('Türen: 11 Einträge, Reihenfolge und Texte wie bisher, Schiebetür ohne Preis', () => {
  const t = K.tueren();
  assert.equal(t.length, 11);
  assert.equal(t[0].label, 'Keine Tür [0 €]');
  assert.equal(t[10].label, 'Schiebetür (Auf Anfrage)');
  assert.equal(t[10].anfrage, true);
  assert.deepEqual([...t].slice(1, 10).map((x) => x.preis), [600, 630, 650, 700, 750, 850, 900, 950, 1050]);
  const ohne = K.preis({ typ: 'normal', boden: false, L: 3, B: 2, H: 2.1, tuer: 'keine' });
  const schiebe = K.preis({ typ: 'normal', boden: false, L: 3, B: 2, H: 2.1, tuer: 'schiebe' });
  assert.equal(schiebe.cent, ohne.cent); assert.equal(schiebe.tuerText, 'Auf Anfrage');
});

test('Höhenlisten wie bisher', () => {
  assert.deepEqual([...K.hoehen(false)], [2.1, 2.6, 3.1, 3.6, 4.1, 4.6]);
  assert.deepEqual([...K.hoehen(true)], [2.2, 2.7, 3.2, 3.7, 4.2, 4.7]);
});

test('Unbekannte Tür-ID zählt als keine Tür, leere Maße ergeben 0', () => {
  assert.equal(K.preis({ typ: 'normal', boden: false, L: 3, B: 2, H: 2.1, tuer: 'gibtsnicht' }).tuerCent, 0);
  assert.equal(K.preis({ typ: 'normal', boden: false, L: '', B: '', H: 2.1, tuer: 'keine' }).cent, 0);
});

test('Lizenzsperre: fremde Domain und fremder Rahmen erhalten keinen Preis', () => {
  assert.equal(ladeKern('boese-kopie.example').preis(REFERENZEN[0]).ok, false);
  assert.equal(ladeKern('www.europaneel.de', true).preis(REFERENZEN[0]).ok, false);
  assert.equal(ladeKern('127.0.0.1').preis(REFERENZEN[0]).ok, true);
});
