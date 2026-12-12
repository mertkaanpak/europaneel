// Rechenlogik der Planungshilfen (Größenfinder, Paneelstärken-Berater, Wärmestrom/Stromkosten, Kältetechnik-Berater).
// Reine Funktionen ohne Oberfläche, getestet in tests/unit/tools.test.mjs.
// Grundsatz: Es wird nur gerechnet, was sich aus den Eingaben des Besuchers und aus bereits auf der Website
// veröffentlichten Richtwerten ergibt. Keine Preise, keine Aggregatdaten, keine Verbrauchs-Pauschalen.

/** Typische Richtwerte des U-Werts in W/(m²·K) für PUR/PIR-Sandwichpaneele je Paneelstärke: dieselben Zahlen wie die Tabelle
 *  auf /sandwichpaneele/. KEIN Herstellerwert und im Projekt nicht durch ein Datenblatt belegt (Korrekturrunde 5, 12.12.2026):
 *  Maßgeblich ist immer das Datenblatt des gelieferten Paneels. Nur die Stärken der Kühlzellen (80/100/120 mm). */
export const U_WERTE = Object.freeze({ 80: [0.23, 0.27], 100: [0.18, 0.22], 120: [0.17, 0.18] });
/** Annahmewert des Stromrechners je Stärke: Mittelwert der jeweiligen Richtwert-Spanne (sichtbar und vom Besucher änderbar). */
export const U_MITTE = Object.freeze(Object.fromEntries(Object.entries(U_WERTE).map(([mm, [a, b]]) => [mm, Math.round((a + b) / 2 * 1000) / 1000])));
export const STAERKEN = Object.freeze([80, 100, 120]);
/** Übliche Paneelstärken nach Temperaturbereich: dieselben Richtwerte wie der Ratgeber /ratgeber/paneelstaerke-kuehlzelle/. */
export const BEREICHE = Object.freeze({
  plus: { von: 0, bis: 8, ueblich: [60, 100], label: 'Pluskühlung, ca. 0 bis +8 °C' },
  tk: { von: -25, bis: -18, ueblich: [100, 150], label: 'Tiefkühlung, ca. −18 bis −25 °C' },
});
/** Europalette, Grundmaß 1.200 × 800 mm. */
export const EUROPALETTE = Object.freeze({ l: 1.2, b: 0.8 });
/** Eingabegrenzen des Konfigurators (Außenmaß je Seite), siehe _build/src/konfigurator/katalog.js. */
export const AUSSEN = Object.freeze({ min: 0.5, max: 30, planung: 12 });

/** Liest eine Zahl mit Komma oder Punkt („2,5“, „2.5“, „ 3 m“). Ungültig → NaN. */
export function zahl(text) {
  if (typeof text === 'number') return Number.isFinite(text) ? text : NaN;
  const t = String(text ?? '').trim().replace(/\s+/g, '').replace(/(m|°c|k|kw|h|ct|%)$/i, '').replace(/−/g, '-');
  if (!/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(t)) return NaN;
  return Number(t.replace(',', '.'));
}
const r2 = (n) => Math.round(n * 100) / 100;
const auf10cm = (n) => Math.ceil(Math.round(n * 1000) / 100 - 1e-9) / 10; // auf volle 10 cm aufrunden (Rechenungenauigkeit abgefangen)
const zwischen = (n, a, b) => Number.isFinite(n) && n >= a && n <= b;

/* ------------------------------------------------------------------ Größenfinder */
/**
 * Ermittelt aus dem Platzbedarf innen ein Außenmaß für den Konfigurator.
 * modus 'regal': regalMeter (benötigte Regallänge in m), regalTiefe, gang, anordnung 'einseitig' | 'beidseitig' | 'u'
 * modus 'palette': anzahl (Europaletten, eine Lage), reihen 1 | 2, abstand (zwischen Paletten und zur Wand), gang
 * paneel: 80 | 100 | 120 (mm). Außenmaß = Innenmaß + 2 × Paneelstärke, je Seite auf volle 10 cm aufgerundet.
 */
export function groesse(e) {
  const fehler = [];
  const mm = STAERKEN.includes(Number(e.paneel)) ? Number(e.paneel) : 100;
  let innenL, innenB; const schritte = [];
  if (e.modus === 'palette') {
    const n = Math.floor(zahl(e.anzahl)), reihen = Number(e.reihen) === 2 ? 2 : 1, a = zahl(e.abstand), g = zahl(e.rangier);
    if (!zwischen(n, 1, 60)) fehler.push('anzahl');
    if (!zwischen(a, 0, 1)) fehler.push('abstand');
    if (!zwischen(g, 0, 5)) fehler.push('rangier');
    if (fehler.length) return { ok: false, fehler };
    const jeReihe = Math.ceil(n / reihen);
    innenL = jeReihe * EUROPALETTE.b + (jeReihe + 1) * a;
    innenB = reihen * (EUROPALETTE.l + a) + g;
    schritte.push(`${jeReihe} Palette${jeReihe > 1 ? 'n' : ''} je Reihe × 0,80 m + ${jeReihe + 1} Abstände`, `${reihen} Reihe${reihen > 1 ? 'n' : ''} × (1,20 m + Abstand) + Gang`);
  } else {
    const rm = zahl(e.regalMeter), t = zahl(e.regalTiefe), g = zahl(e.gang);
    const an = ['einseitig', 'beidseitig', 'u'].includes(e.anordnung) ? e.anordnung : 'einseitig';
    if (!zwischen(rm, 0.5, 200)) fehler.push('regalMeter');
    if (!zwischen(t, 0.2, 1.5)) fehler.push('regalTiefe');
    if (!zwischen(g, 0.5, 5)) fehler.push('gang');
    if (fehler.length) return { ok: false, fehler };
    if (an === 'einseitig') { innenL = rm; innenB = t + g; schritte.push('Länge = Regallänge', 'Breite = Regaltiefe + Gang'); }
    else if (an === 'beidseitig') { innenL = rm / 2; innenB = 2 * t + g; schritte.push('Länge = Regallänge ÷ 2', 'Breite = 2 × Regaltiefe + Gang'); }
    else { innenL = Math.max((rm - g) / 2, t); innenB = 2 * t + g; schritte.push('Länge = (Regallänge − Regal an der Rückwand) ÷ 2', 'Breite = 2 × Regaltiefe + Gang, Rückwandregal so breit wie der Gang'); }
  }
  innenL = r2(innenL); innenB = r2(innenB);
  const d = mm / 1000;
  const aussenL = auf10cm(innenL + 2 * d), aussenB = auf10cm(innenB + 2 * d);
  const hinweise = [];
  if (aussenL > AUSSEN.max || aussenB > AUSSEN.max) hinweise.push('gross');
  else if (aussenL > AUSSEN.planung || aussenB > AUSSEN.planung) hinweise.push('planung');
  if (aussenL < AUSSEN.min || aussenB < AUSSEN.min) hinweise.push('klein');
  const L = Math.min(AUSSEN.max, Math.max(AUSSEN.min, aussenL)), B = Math.min(AUSSEN.max, Math.max(AUSSEN.min, aussenB));
  const typ = e.typ === 'tief' ? 'tief' : 'normal';
  return {
    ok: true, fehler, mm, innenL, innenB, innenFlaeche: r2(innenL * innenB), aussenL, aussenB, aussenFlaeche: r2(aussenL * aussenB), schritte, hinweise,
    link: hinweise.includes('gross') ? '/kontakt.html?projekt=kuehlhaus#anfrage' : `/kalkulator.html?typ=${typ}&L=${L.toFixed(1)}&B=${B.toFixed(1)}`,
  };
}

/* ------------------------------------------------------------------ Paneelstärken-Berater */
/** Ordnet die Solltemperatur einem Bereich zu und stellt die Stärken 80/100/120 mm mit dem Wärmestrom je m² gegenüber. */
export function paneel(e) {
  const soll = zahl(e.soll), umg = zahl(e.umgebung); const fehler = [];
  if (!zwischen(soll, -40, 20)) fehler.push('soll');
  if (!zwischen(umg, -10, 45)) fehler.push('umgebung');
  if (fehler.length) return { ok: false, fehler };
  const dT = r2(umg - soll);
  let bereich;
  if (soll < BEREICHE.tk.von) bereich = 'tiefer';
  else if (soll <= BEREICHE.tk.bis) bereich = 'tk';
  else if (soll < BEREICHE.plus.von) bereich = 'zwischen';
  else if (soll <= BEREICHE.plus.bis) bereich = 'plus';
  else bereich = 'warm';
  const ueblich = bereich === 'plus' ? BEREICHE.plus.ueblich : bereich === 'tk' ? BEREICHE.tk.ueblich : null;
  const staerken = STAERKEN.map((mm) => {
    const [u0, u1] = U_WERTE[mm];
    // Einordnung nur gegen die veröffentlichten Richtwerte; unter −18 °C gilt zusätzlich die Aussage „in der Regel dicker als 80 mm“
    let lage = 'pruefen';
    if (ueblich) lage = mm < ueblich[0] ? 'darunter' : mm > ueblich[1] ? 'darueber' : 'ueblich';
    return { mm, u: [u0, u1], wm2: dT > 0 ? [r2(u0 * dT), r2(u1 * dT)] : null, lage };
  });
  return { ok: true, fehler, soll, umgebung: umg, dT, bereich, ueblich, staerken, keinGefaelle: dT <= 0 };
}

/* ------------------------------------------------------------------ Wärmestrom durch die Hülle und Stromkosten */
/**
 * Wärmestrom durch Wände, Decke und (mit Bodenelement) Boden: Q = U × A × ΔT, gerechnet mit den Außenmaßen.
 * Ohne Bodenelement wird der Boden nicht mitgerechnet. Nicht enthalten: Türöffnungen, Ware, Fugen, Abtauung, Lüfter, Licht.
 * uwert: sichtbarer Annahmewert in W/(m²·K). Leer oder gleich dem Mittelwert der Richtwert-Spanne → Ergebnis als Schätzbereich
 * über die ganze Spanne. Eigener Wert (z. B. aus dem Datenblatt) → Ergebnis mit genau diesem Wert, Spanne nur zum Vergleich.
 * Optional cop (Leistungszahl laut Datenblatt): rechnet den Wärmestrom der Hülle in einen Stromanteil um.
 */
export function huelle(e) {
  const L = zahl(e.L), B = zahl(e.B), H = zahl(e.H), soll = zahl(e.soll), umg = zahl(e.umgebung); const fehler = [];
  const mm = Number(e.paneel);
  if (!zwischen(L, AUSSEN.min, AUSSEN.max)) fehler.push('L');
  if (!zwischen(B, AUSSEN.min, AUSSEN.max)) fehler.push('B');
  if (!zwischen(H, 1.8, 6)) fehler.push('H');
  if (!zwischen(soll, -40, 20)) fehler.push('soll');
  if (!zwischen(umg, -10, 45)) fehler.push('umgebung');
  if (!STAERKEN.includes(mm)) fehler.push('paneel');
  const copText = String(e.cop ?? '').trim(); const cop = copText === '' ? null : zahl(copText);
  if (cop !== null && !zwischen(cop, 0.5, 8)) fehler.push('cop');
  const uText = String(e.uwert ?? '').trim(); const uEin = uText === '' ? null : zahl(uText);
  if (uEin !== null && !zwischen(uEin, 0.05, 1)) fehler.push('uwert');
  if (fehler.length) return { ok: false, fehler };
  const boden = e.boden === true || e.boden === '1' || e.boden === 'ja';
  const waende = 2 * (L + B) * H, decke = L * B, bodenFl = boden ? L * B : 0;
  const A = r2(waende + decke + bodenFl), dT = r2(umg - soll);
  if (dT <= 0) return { ok: true, fehler, A, dT, boden, mm, keinGefaelle: true };
  const [u0, u1] = U_WERTE[mm]; const mitte = U_MITTE[mm];
  const uAnnahme = uEin === null ? mitte : uEin; const uEigen = Math.abs(uAnnahme - mitte) > 1e-9;
  const spanne = uEigen ? [uAnnahme, uAnnahme] : [u0, u1];
  const watt = spanne.map((u) => Math.round(u * A * dT));
  const wattRichtwert = [Math.round(u0 * A * dT), Math.round(u1 * A * dT)], wattAnnahme = Math.round(uAnnahme * A * dT);
  const kwhTag = watt.map((w) => r2(w * 24 / 1000));
  const strom = cop ? { cop, kwhTag: kwhTag.map((k) => r2(k / cop)), kwhJahr: kwhTag.map((k) => Math.round(k / cop * 365)) } : null;
  return { ok: true, fehler, A, flaechen: { waende: r2(waende), decke: r2(decke), boden: r2(bodenFl) }, dT, boden, mm, u: [u0, u1], uAnnahme, uEigen, watt, wattAnnahme, wattRichtwert, kwhTag, strom, keinGefaelle: false };
}

/** Stromkosten aus den Daten des Aggregats: Leistungsaufnahme (kW) × Laufzeit (h/Tag) × 365 × Strompreis (ct/kWh). */
export function stromkosten(e) {
  const kw = zahl(e.kw), h = zahl(e.stunden), ct = zahl(e.preis); const fehler = [];
  if (!zwischen(kw, 0.05, 200)) fehler.push('kw');
  if (!zwischen(h, 0.1, 24)) fehler.push('stunden');
  const preisLeer = String(e.preis ?? '').trim() === '';
  if (!preisLeer && !zwischen(ct, 1, 200)) fehler.push('preis');
  if (fehler.length) return { ok: false, fehler };
  const kwhTag = r2(kw * h), kwhJahr = Math.round(kw * h * 365);
  return { ok: true, fehler, kwhTag, kwhJahr, euroJahr: preisLeer ? null : Math.round(kw * h * 365 * ct) / 100, euroMonat: preisLeer ? null : Math.round(kw * h * 365 * ct / 12) / 100 };
}

/* ------------------------------------------------------------------ Kältetechnik-Berater */
/**
 * Tendenz zur Bauform aus vier Fragen. Grundlage sind ausschließlich die Aussagen der Seiten /kaelteaggregate/ und
 * /ratgeber/monoblock-oder-split/: steckerfertige Geräte (Huckepack, Monoblock) für kleinere und mittlere Zellen, Abwärme
 * in den Aufstellraum; Split bei großem Kältebedarf, warmen Aufstellräumen oder wenn die Abwärme nach draußen soll bzw.
 * es leise sein muss. Keine Leistungs- oder Modellangabe: Die Auslegung erfolgt im Angebot.
 * raum: 'belueftet' | 'kritisch' | 'aussen' · leise: bool · bedarf: 'klein' | 'gross' · montage: 'einfach' | 'egal'
 */
export function kaelte(e) {
  const fehler = [];
  if (!['belueftet', 'kritisch', 'aussen'].includes(e.raum)) fehler.push('raum');
  if (!['klein', 'gross'].includes(e.bedarf)) fehler.push('bedarf');
  if (!['einfach', 'egal'].includes(e.montage)) fehler.push('montage');
  if (!['ja', 'nein'].includes(e.leise)) fehler.push('leise');
  if (fehler.length) return { ok: false, fehler };
  const fuerSplit = [], fuerStecker = [], pruefen = [];
  if (e.raum === 'kritisch') fuerSplit.push('raum');
  if (e.leise === 'ja') fuerSplit.push('leise');
  if (e.bedarf === 'gross') fuerSplit.push('bedarf');
  if (e.bedarf === 'klein') fuerStecker.push('bedarf');
  if (e.raum === 'belueftet') fuerStecker.push('raum');
  if (e.montage === 'einfach') fuerStecker.push('montage');
  if (e.raum === 'aussen') pruefen.push('aussen');
  let tendenz;
  if (fuerSplit.length && e.montage === 'einfach') { tendenz = 'abwaegen'; pruefen.push('konflikt'); }
  else if (fuerSplit.length) tendenz = 'split';
  else tendenz = 'steckerfertig';
  return { ok: true, fehler, tendenz, fuerSplit, fuerStecker, pruefen };
}
