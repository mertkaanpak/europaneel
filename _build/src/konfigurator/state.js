// Zustand des Konfigurators: Standardwerte, Normalisierung, abgeleitete Werte, Plausibilität,
// Zusammenfassung, Preispositionen, Speicherung (nur lokal, ohne personenbezogene Daten) und teilbarer Link.
// Diese Datei enthält KEINE Preise. Preise kommen über den Preiskern (kern = window.EPKalk).
//
// Modell: Eine Anlage besteht aus 1 bis 4 Zellen in einer Reihe (von links nach rechts, vorne bündig).
// Jede Zelle hat eigene Außenmaße, Kühlart, Boden und Tür. Die Höhenstufe gilt für die ganze Anlage.
// Jede Zelle wird für den Richtpreis wie eine frei stehende Einzelzelle gerechnet (unveränderte Preisformel).
import { ARTEN, ZELLTYPEN, MAX_ZELLEN, PANEELE, PANEEL_DARSTELLUNG_MM, RICHTPREIS_MM, PL_TYPEN, PL_STAERKEN, PL_GRENZEN, KAELTE, ZUBEHOER, LIEFERUNG, NUTZUNG, WAENDE, AUFSTELLORT, STROM, OEFFNUNG, LIMITS } from './katalog.js';

export const STORAGE_KEY = 'ep_konfig_v3';

export const ZELLE_STD = Object.freeze({ typ: 'normal', boden: false, L: 3, B: 2.5, tuer: 'd090190', tuerWand: 'v', tuerPos: 0.5, anschlag: 'r', temp: '' });
export const STANDARD = Object.freeze({
  art: 'normal', nutzung: '',
  zellen: [ZELLE_STD], hStufe: 0, paneel: 'auto',
  weitere: 0, kaelte: 'beratung', ort: '', strom: '', oeffnung: '',
  zub: [], liefer: 'montage',
  pl: [],
  tk80ok: false, // Sonderfall 80 mm im Tiefkühlbereich: Besucher hat „Bitte im Angebot prüfen lassen“ bestätigt (keine Preiswirkung)
});
export const PL_STD = Object.freeze({ t: 'wand', mm: 80, l: 3, n: 1 });

export const fmt = (n, d = 2) => Number(n).toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
export const m = (n) => fmt(n, 2) + ' m';
const has = (list, id) => list.some((x) => x.id === id);
const lab = (list, id) => (list.find((x) => x.id === id) || {}).label || '';
const r2 = (v) => Math.round(v * 100) / 100;

/** Eingabetext (Komma oder Punkt, optional "m"/"cm"/"mm") → Meter als Zahl oder NaN. */
export function parseMass(text) {
  if (typeof text === 'number') return text;
  let s = String(text ?? '').trim().toLowerCase().replace(/\s+/g, '');
  if (!s) return NaN;
  let faktor = 1;
  if (s.endsWith('cm')) { faktor = 0.01; s = s.slice(0, -2); } else if (s.endsWith('mm')) { faktor = 0.001; s = s.slice(0, -2); } else if (s.endsWith('m')) s = s.slice(0, -1);
  if (/^\d{1,3}(\.\d{3})+,\d+$/.test(s)) s = s.replace(/\./g, ''); // 1.234,5
  s = s.replace(',', '.');
  if (!/^\d*\.?\d+$|^\d+\.$/.test(s)) return NaN;
  return r2(parseFloat(s) * faktor); // auf Zentimeter
}

export const modus = (s) => (s.art === 'paneele' ? 'paneele' : 'zelle');
export const mehrzellig = (s) => modus(s) === 'zelle' && s.zellen.length > 1;

function normZelle(roh, kern, vorgabe = {}) {
  const z = { ...ZELLE_STD, ...(roh && typeof roh === 'object' ? roh : {}), ...vorgabe };
  if (!has(ZELLTYPEN, z.typ)) z.typ = 'normal';
  z.boden = z.typ === 'tief' ? true : !!z.boden;
  for (const k of ['L', 'B']) {
    let v = typeof z[k] === 'number' ? z[k] : parseMass(z[k]);
    if (!isFinite(v)) v = ZELLE_STD[k];
    z[k] = Math.min(LIMITS.max, Math.max(LIMITS.min, r2(v)));
  }
  if (!kern.tueren().some((t) => t.id === z.tuer)) z.tuer = ZELLE_STD.tuer;
  if (!has(WAENDE, z.tuerWand)) z.tuerWand = 'v';
  z.tuerPos = Number(z.tuerPos); if (!isFinite(z.tuerPos)) z.tuerPos = 0.5; z.tuerPos = Math.min(1, Math.max(0, z.tuerPos));
  z.anschlag = z.anschlag === 'l' ? 'l' : 'r';
  z.temp = String(z.temp ?? '').replace(/[^0-9+\-−,. ]/g, '').slice(0, 6);
  const out = {}; for (const k of Object.keys(ZELLE_STD)) out[k] = z[k];
  return out;
}

/** Bringt einen beliebigen (auch manipulierten) Zustand in einen gültigen. */
export function normalisiere(roh, kern) {
  const s = { ...STANDARD, ...(roh && typeof roh === 'object' ? roh : {}) };
  if (!has(ARTEN, s.art)) s.art = 'normal';
  if (!has(NUTZUNG, s.nutzung)) s.nutzung = '';
  let zellen = (Array.isArray(s.zellen) && s.zellen.length ? s.zellen : [ZELLE_STD]).slice(0, MAX_ZELLEN).map((z) => normZelle(z, kern));
  if (s.art === 'normal' || s.art === 'tief') zellen = [normZelle(zellen[0], kern, { typ: s.art })];
  else if (s.art === 'kombi') {
    // genau ein Kühl- und ein Tiefkühlbereich
    const a = zellen[0], b = zellen[1] || { ...a, L: Math.max(LIMITS.min, Math.min(a.L, 2)) };
    if (a.typ === b.typ) { zellen = [normZelle(a, kern, { typ: 'normal' }), normZelle(b, kern, { typ: 'tief' })]; } else zellen = [a, normZelle(b, kern)];
  } else if (s.art === 'mehr') {
    if (zellen.length < 2) zellen.push(normZelle({ ...zellen[0] }, kern));
  }
  s.zellen = zellen;
  s.hStufe = Math.min(kern.hoehen(true).length - 1, Math.max(0, parseInt(s.hStufe, 10) || 0));
  s.paneel = has(PANEELE, String(s.paneel)) ? String(s.paneel) : 'auto';
  // Bestätigung gilt nur, solange der Sonderfall besteht (Tiefkühlbereich und 80 mm)
  s.tk80ok = (s.tk80ok === true || s.tk80ok === 'true') && s.paneel === '80' && zellen.some((z) => z.typ === 'tief');
  s.weitere = Math.min(4, Math.max(0, parseInt(s.weitere, 10) || 0));
  if (!has(KAELTE, s.kaelte)) s.kaelte = 'beratung';
  if (!has(AUFSTELLORT, s.ort)) s.ort = '';
  if (!has(STROM, s.strom)) s.strom = '';
  if (!has(OEFFNUNG, s.oeffnung)) s.oeffnung = '';
  s.zub = Array.isArray(s.zub) ? ZUBEHOER.filter((z) => s.zub.includes(z.id)).map((z) => z.id) : [];
  if (!has(LIEFERUNG, s.liefer)) s.liefer = 'montage';
  s.pl = (Array.isArray(s.pl) ? s.pl : []).slice(0, PL_GRENZEN.maxPos).map(normPosition);
  if (s.art === 'paneele' && !s.pl.length) s.pl = [{ ...PL_STD }];
  if (s.art === 'paneele' && s.liefer === 'montage') s.liefer = 'lieferung'; // Paneele im Einzelverkauf: Lieferung oder Abholung
  const out = {}; for (const k of Object.keys(STANDARD)) out[k] = s[k]; // nur bekannte Schlüssel
  return out;
}
export function normPosition(p) {
  const o = { ...PL_STD, ...(p && typeof p === 'object' ? p : {}) };
  let l = typeof o.l === 'number' ? o.l : parseMass(o.l); if (!isFinite(l)) l = PL_STD.l;
  return {
    t: has(PL_TYPEN, o.t) ? o.t : 'wand',
    mm: PL_STAERKEN.includes(Number(o.mm)) ? Number(o.mm) : PL_STD.mm,
    l: Math.min(PL_GRENZEN.maxL, Math.max(PL_GRENZEN.minL, r2(l))),
    n: Math.min(PL_GRENZEN.maxN, Math.max(1, parseInt(o.n, 10) || 1)),
  };
}

/** Höhe einer Zelle: Höhenstufe der Anlage, je nach Boden (2,10 ↔ 2,20 m usw.). */
export const hoehe = (z, s, kern) => kern.hoehen(z.boden)[s.hStufe];

/** Wand-Geometrie einer Zelle im Grundriss der Anlage (x nach rechts, y nach unten, Vorderseite unten).
 *  start = linke Ecke von außen gesehen, d = Laufrichtung, n = Normale nach außen. */
export function wand(id, z) {
  const { x0, y0, L, B } = z;
  return {
    v: { start: [x0, y0 + B], d: [1, 0], n: [0, 1], len: L },
    r: { start: [x0 + L, y0 + B], d: [0, -1], n: [1, 0], len: B },
    h: { start: [x0 + L, y0], d: [-1, 0], n: [0, -1], len: L },
    l: { start: [x0, y0], d: [0, 1], n: [-1, 0], len: B },
  }[id];
}

/** Abgeleitete Werte (Darstellung): Paneelstärke, Lage der Zellen, Innenmaße, Flächen, Türgeometrie. */
export function ableiten(s, kern) {
  const p = PANEELE.find((x) => x.id === s.paneel);
  const tMm = p.mm || PANEEL_DARSTELLUNG_MM; const t = tMm / 1000;
  const multi = s.zellen.length > 1;
  const maxB = Math.max(...s.zellen.map((z) => z.B));
  let x = 0;
  const zellen = s.zellen.map((z, i) => {
    const H = hoehe(z, s, kern);
    const innen = { L: Math.max(0, z.L - 2 * t), B: Math.max(0, z.B - 2 * t), H: Math.max(0, H - (z.boden ? 2 * t : t)) };
    const tuer = kern.tuer(z.tuer);
    const wandLen = z.tuerWand === 'v' || z.tuerWand === 'h' ? z.L : z.B;
    const tw = tuer.art === 'keine' ? 0 : (tuer.b ? tuer.b / 100 : 1.2); // Schiebetür: Darstellung mit 1,20 m (Maß auf Anfrage)
    const th = tuer.art === 'keine' ? 0 : (tuer.h ? tuer.h / 100 : 2.0);
    const rand = t + 0.12; // Darstellungsrand: Paneelstärke + Zarge
    const frei = Math.max(0, wandLen - 2 * rand - tw);
    const typLabel = lab(ZELLTYPEN, z.typ);
    const o = {
      ...z, i, H, x0: x, y0: maxB - z.B, innen, tuerObj: tuer, tw, th, wandLen, rand, frei,
      tuerMitte: rand + tw / 2 + frei * z.tuerPos, // Abstand Türmitte von der linken Wandecke (von außen gesehen)
      passtBreite: tuer.art === 'keine' || wandLen - 2 * rand >= tw,
      passtHoehe: tuer.art === 'keine' || !tuer.h || th <= innen.H + 1e-9,
      zurNachbarzelle: multi && tuer.art !== 'keine' && ((z.tuerWand === 'r' && i < s.zellen.length - 1) || (z.tuerWand === 'l' && i > 0)),
      grundflaeche: z.L * z.B, volumen: z.L * z.B * H, innenVolumen: innen.L * innen.B * innen.H,
      name: multi ? `Zelle ${i + 1}` : ZELLTYPEN.find((y) => y.id === z.typ).lang,
      titel: multi ? `Zelle ${i + 1} (${typLabel})` : ZELLTYPEN.find((y) => y.id === z.typ).lang,
    };
    x += z.L;
    return o;
  });
  return {
    tMm, t, paneelGewaehlt: !!p.mm, multi, zellen,
    gesL: x, maxB, maxH: Math.max(...zellen.map((z) => z.H)),
    grundflaeche: zellen.reduce((a, z) => a + z.grundflaeche, 0), volumen: zellen.reduce((a, z) => a + z.volumen, 0),
    hatTief: zellen.some((z) => z.typ === 'tief'), hatBoden: zellen.some((z) => z.boden), ohneBoden: zellen.some((z) => !z.boden),
  };
}

/** Kennzahlen der Paneel-Bestellliste. Ohne belegte Paneelbreite nur Stück und laufende Meter. */
export function plSummen(s) {
  let stueck = 0, lfm = 0;
  const pos = s.pl.map((p, i) => { const sum = r2(p.l * p.n); stueck += p.n; lfm += sum; return { ...p, i, nr: i + 1, typ: lab(PL_TYPEN, p.t), lfm: sum }; });
  return { pos, stueck, lfm: r2(lfm) };
}

/** Plausibilitätsprüfung: liefert Hinweise. art: 'warnung' | 'info'. feld ordnet den Hinweis einem Schritt zu. Preise bleiben unberührt. */
export function pruefe(s, kern) {
  const h = [];
  if (modus(s) === 'paneele') {
    h.push({ art: 'info', feld: 'paneele', text: 'Preise für Sandwichpaneele nennen wir im Angebot. Zuschnitt, Oberfläche und Zubehör stimmen wir mit Ihnen ab.' });
    return h;
  }
  const a = ableiten(s, kern);
  for (const z of a.zellen) {
    const pre = a.multi ? `${z.name}: ` : '';
    if (z.L >= LIMITS.gross || z.B >= LIMITS.gross) h.push({ art: 'info', feld: 'masse', z: z.i, text: `${pre}Bei dieser Größe empfehlen wir eine persönliche Planung. Der Richtpreis bleibt eine erste Orientierung für die Paneelhülle.` });
    if (z.innen.L < 0.3 || z.innen.B < 0.3) h.push({ art: 'warnung', feld: 'masse', z: z.i, text: `${pre}Bei diesen Außenmaßen bleibt innen kaum nutzbarer Raum. Bitte prüfen Sie Länge und Breite.` });
    if (!z.passtBreite) h.push({ art: 'warnung', feld: 'tuer', z: z.i, text: `${pre}Die gewählte Tür ist für diese Wand mit ${m(z.wandLen)} voraussichtlich zu breit. Bitte eine kleinere Tür oder eine andere Wand wählen. Wir prüfen den Einbau im Angebot.` });
    if (!z.passtHoehe) h.push({ art: 'warnung', feld: 'tuer', z: z.i, text: `${pre}Die Türhöhe von ${z.tuerObj.h} cm passt bei ${m(z.H)} Außenhöhe voraussichtlich nicht. Bitte eine niedrigere Tür oder eine größere Höhe wählen. Wir prüfen den Einbau im Angebot.` });
    if (z.zurNachbarzelle) h.push({ art: 'info', feld: 'tuer', z: z.i, text: `${pre}Die Tür liegt an der Wand zur Nachbarzelle und wird als Verbindungstür geplant. Die Ausführung prüfen wir im Angebot.` });
    if (z.tuer === 'keine') h.push({ art: 'info', feld: 'tuer', z: z.i, text: `${pre}Ohne Tür kalkuliert. Bitte beschreiben Sie in der Anfrage, wie der Zugang gelöst wird.` });
    const temp = parseFloat(String(z.temp).replace('−', '-').replace(',', '.'));
    if (isFinite(temp)) {
      if (z.typ === 'normal' && temp < 0) h.push({ art: 'warnung', feld: 'masse', z: z.i, text: `${pre}Temperaturen unter 0 °C gehören in den Tiefkühlbereich. Bitte Tiefkühlen wählen oder die Temperatur prüfen.` });
      if (z.typ === 'tief' && temp > 0) h.push({ art: 'warnung', feld: 'masse', z: z.i, text: `${pre}Für Temperaturen über 0 °C genügt in der Regel eine Kühlzelle (Pluskühlung).` });
      if (temp < -25) h.push({ art: 'info', feld: 'masse', z: z.i, text: `${pre}Temperaturen unter −25 °C prüfen wir technisch gesondert.` });
    }
  }
  if (a.hatTief && s.paneel === '80') h.push({ art: 'warnung', feld: 'masse', sonderfall: 'tk80', text: `Sonderfall: 80 mm im Tiefkühlbereich. Für den Tiefkühlbereich sind in der Regel dickere Paneele als 80 mm nötig. Ob 80 mm infrage kommen, hängt von Temperatur, Aufstellort und dem gelieferten Paneel ab. ${s.tk80ok ? 'Prüfung im Angebot ist vorgemerkt.' : 'Bitte im Angebot prüfen lassen.'}` });
  if (a.ohneBoden) h.push({ art: 'info', feld: 'masse', text: 'Ohne Bodenelement steht die Zelle auf Ihrem vorhandenen Boden. Er sollte eben und tragfähig sein.' });
  if (a.hatTief) h.push({ art: 'info', feld: 'technik', text: 'Tiefkühlbereich: Türrahmenheizung, Druckausgleich, Unterfrierschutz und Sicherheitseinrichtungen prüfen wir technisch im Angebot. Sie sind im Richtpreis nicht enthalten.' });
  if (a.multi) h.push({ art: 'info', feld: 'masse', text: 'Mehrzellige Anlage: Jede Zelle wird mit eigenen Wänden dargestellt und für den Richtwert einzeln gerechnet. Gemeinsame Trennwände und Verbindungen planen wir im Angebot.' });
  return h;
}

/** Sonderfall: mindestens ein Tiefkühlbereich und 80 mm Paneelstärke gewählt. Preis und Rechenlogik bleiben unberührt. */
export const istTk80 = (s) => s.paneel === '80' && s.zellen.some((z) => z.typ === 'tief');

const artText = (s) => lab(ARTEN, s.art);

/** Zusammenfassung als Zeilen [Gruppe, Bezeichnung, Wert, Schritt]. Grundlage für Übersicht, Anfrage und PDF. */
export function zusammenfassung(s, kern) {
  const z = [];
  if (modus(s) === 'paneele') {
    const pl = plSummen(s);
    z.push(['Anfrage', 'Art', 'Sandwichpaneele (Einzelverkauf)', 'einsatz']);
    for (const p of pl.pos) z.push(['Paneel-Bestellliste', `Pos. ${p.nr}`, `${p.typ}, ${p.mm} mm, ${fmt(p.l)} m × ${p.n} Stück = ${fmt(p.lfm)} lfm`, 'paneele']);
    z.push(['Paneel-Bestellliste', 'Summe', `${pl.stueck} Stück, ${fmt(pl.lfm)} laufende Meter`, 'paneele']);
    z.push(['Lieferung', 'Lieferung', lab(LIEFERUNG, s.liefer) + (s.liefer === 'abholung' ? '' : ' (Auf Anfrage)'), 'paneele']);
    return z;
  }
  const a = ableiten(s, kern);
  z.push(['Anlage', 'Art', artText(s) + (a.multi ? ` (${a.zellen.length} Zellen)` : ''), 'einsatz']);
  if (s.nutzung) z.push(['Anlage', 'Einsatzbereich', lab(NUTZUNG, s.nutzung), 'einsatz']);
  if (a.multi) z.push(['Anlage', 'Gesamtmaß außen (Reihe)', `${fmt(a.gesL)} × ${fmt(a.maxB)} × ${fmt(a.maxH)} m, Grundfläche ${fmt(a.grundflaeche)} m²`, 'masse']);
  for (const c of a.zellen) {
    const g = a.multi ? c.titel : 'Zelle';
    if (a.multi) z.push([g, 'Kühlart', lab(ZELLTYPEN, c.typ), 'masse']);
    if (c.temp) z.push([g, 'Gewünschte Temperatur', `${c.temp} °C`, 'masse']);
    z.push([g, 'Außenmaße (L × B × H)', `${fmt(c.L)} × ${fmt(c.B)} × ${fmt(c.H)} m`, 'masse']);
    z.push([g, 'Grundfläche / Volumen (außen)', `${fmt(c.grundflaeche)} m² / ${fmt(c.volumen)} m³`, 'masse']);
    if (a.paneelGewaehlt) z.push([g, `Innenmaße rechnerisch bei ${a.tMm} mm`, `ca. ${fmt(c.innen.L)} × ${fmt(c.innen.B)} × ${fmt(c.innen.H)} m (ca. ${fmt(c.innenVolumen, 1)} m³)`, 'masse']);
    z.push([g, 'Boden', c.boden ? 'Mit Boden (isoliert, mit Siebdruckplatte)' : 'Ohne Boden (Aufstellung auf vorhandenem Boden)', 'masse']);
    z.push([g, 'Tür', c.tuerObj.kurz + (c.tuerObj.anfrage ? ' (Auf Anfrage)' : ''), 'tuer']);
    if (c.tuerObj.art !== 'keine') {
      z.push([g, 'Türposition', `Wand ${lab(WAENDE, c.tuerWand).toLowerCase()}${c.zurNachbarzelle ? ' (zur Nachbarzelle)' : ''}, Türmitte ca. ${fmt(c.tuerMitte)} m von links (von außen gesehen)`, 'tuer']);
      z.push([g, c.tuerObj.art === 'schiebe' ? 'Öffnet nach' : 'Türanschlag (Bänder)', c.anschlag === 'l' ? 'Links' : 'Rechts', 'tuer']);
    }
  }
  z.push(['Aufbau', 'Paneelstärke', !a.paneelGewaehlt ? `Noch offen, Beratung durch Europaneel (Richtpreis bezieht sich auf ${RICHTPREIS_MM} mm)` : a.tMm === RICHTPREIS_MM ? `${RICHTPREIS_MM} mm (Grundlage des Richtpreises)` : `${a.tMm} mm (Richtpreis bezieht sich auf ${RICHTPREIS_MM} mm, Preis kann sich ändern, Angebot nach Prüfung)`, 'masse']);
  if (istTk80(s)) z.push(['Aufbau', 'Sonderfall', `80 mm im Tiefkühlbereich: ${s.tk80ok ? 'Bitte im Angebot prüfen lassen (vom Kunden bestätigt)' : 'Prüfung im Angebot nötig (noch nicht bestätigt)'}`, 'masse']);
  if (s.weitere) z.push(['Aufbau', 'Weitere Türen', `${s.weitere} (Auf Anfrage)`, 'tuer']);
  z.push(['Kältetechnik', 'Kältetechnik', lab(KAELTE, s.kaelte) + (s.kaelte === 'ohne' ? '' : ' (Auf Anfrage)'), 'technik']);
  if (s.ort) z.push(['Kältetechnik', 'Aufstellort der Anlage', lab(AUFSTELLORT, s.ort), 'technik']);
  if (s.strom) z.push(['Kältetechnik', 'Stromanschluss vor Ort', lab(STROM, s.strom), 'technik']);
  if (s.oeffnung) z.push(['Kältetechnik', 'Türöffnungen', lab(OEFFNUNG, s.oeffnung), 'technik']);
  if (s.zub.length) z.push(['Zubehör', 'Zubehör (Preis auf Anfrage)', s.zub.map((id) => lab(ZUBEHOER, id)).join(', '), 'technik']);
  z.push(['Lieferung', 'Lieferung / Montage', lab(LIEFERUNG, s.liefer) + (s.liefer === 'abholung' ? '' : ' (Auf Anfrage)'), 'technik']);
  return z;
}

/** Preisübersicht je Position. Alles ohne Preisgrundlage: "Auf Anfrage".
 *  Mehrzellige Anlage: Summe der Einzelzellen als Richtwert, Trennwände/Verbindungen auf Anfrage. */
export function preisPositionen(s, kern) {
  const pos = [];
  if (modus(s) === 'paneele') {
    for (const p of plSummen(s).pos) pos.push({ id: 'pl' + p.nr, label: `Pos. ${p.nr}: ${p.typ} ${p.mm} mm, ${fmt(p.l)} m × ${p.n}`, wert: 'Auf Anfrage', anfrage: true });
    pos.push({ id: 'liefer', label: s.liefer === 'abholung' ? 'Abholung in Bottrop' : 'Lieferung', wert: s.liefer === 'abholung' ? 'Ohne Lieferkosten' : 'Auf Anfrage', anfrage: s.liefer !== 'abholung' });
    return { ok: false, multi: false, paneele: true, gesamtText: 'Auf Anfrage', cent: null, positionen: pos, gesperrt: false, zellen: [] };
  }
  const a = ableiten(s, kern);
  let cent = 0, ok = true, gesperrt = false; const zellen = [];
  for (const c of a.zellen) {
    const p = kern.preis({ typ: c.typ, boden: c.boden, L: c.L, B: c.B, H: c.H, tuer: c.tuer });
    if (!p || !p.ok) { ok = false; gesperrt = true; }
    zellen.push(p);
    const pre = a.multi ? `${c.titel}, ${fmt(c.L)} × ${fmt(c.B)} × ${fmt(c.H)} m: ` : '';
    pos.push({ id: `huelle${c.i}`, label: pre + (c.boden ? 'Paneelhülle: Wände, Decke, Boden mit Siebdruckplatte' : 'Paneelhülle: Wände und Decke'), wert: p.ok ? p.huelleText : 'Auf Anfrage', anfrage: !p.ok });
    if (c.tuerObj.art !== 'keine') pos.push({ id: `tuer${c.i}`, label: (a.multi ? `${c.name}: ` : '') + c.tuerObj.kurz, wert: p.ok && !p.tuerAnfrage ? p.tuerText : 'Auf Anfrage', anfrage: !p.ok || p.tuerAnfrage });
    if (p.ok) cent += p.cent;
  }
  if (a.multi) pos.push({ id: 'trenn', label: 'Trennwände, gemeinsame Wände und Verbindungen der Zellen', wert: 'Auf Anfrage', anfrage: true });
  if (s.weitere) pos.push({ id: 'weitere', label: `Weitere Türen (${s.weitere})`, wert: 'Auf Anfrage', anfrage: true });
  if (a.paneelGewaehlt && a.tMm !== RICHTPREIS_MM) pos.push({ id: 'paneel', label: `Paneelstärke ${a.tMm} mm: Der Richtpreis bezieht sich auf ${RICHTPREIS_MM} mm. Für ${a.tMm} mm kann sich der Preis ändern.`, wert: 'Angebot nach Prüfung', anfrage: true });
  if (a.hatTief) pos.push({ id: 'tk', label: 'Tiefkühl-Ausstattung (z. B. Rahmenheizung, Druckausgleich)', wert: 'Auf Anfrage', anfrage: true });
  if (s.zub.length) pos.push({ id: 'zub', label: 'Zubehör: ' + s.zub.map((id) => lab(ZUBEHOER, id)).join(', '), wert: 'Auf Anfrage', anfrage: true });
  if (s.kaelte !== 'ohne') pos.push({ id: 'kaelte', label: 'Kältetechnik' + (s.kaelte === 'beratung' ? '' : ': ' + lab(KAELTE, s.kaelte)), wert: 'Auf Anfrage', anfrage: true });
  if (s.liefer !== 'abholung') pos.push({ id: 'liefer', label: lab(LIEFERUNG, s.liefer), wert: 'Auf Anfrage', anfrage: true });
  else pos.push({ id: 'liefer', label: 'Abholung in Bottrop', wert: 'Ohne Lieferkosten', anfrage: false });
  // Einzelzelle: exakt die Ausgabe des Preiskerns (textgleich zur bisherigen Seite). Mehrzellig: Summe der Cent-Beträge.
  const gesamtText = !ok ? 'Auf Anfrage' : a.multi ? kern.euro(cent / 100) : zellen[0].gesamtText;
  return { ok, multi: a.multi, paneele: false, gesamtText, cent: ok ? cent : null, positionen: pos, gesperrt, zellen };
}

/** Werte für die bisherigen Formularfelder (Namen und Format wie auf der alten Seite) plus neue Felder. */
export function anfrageFelder(s, kern) {
  const pp = preisPositionen(s, kern); const zus = zusammenfassung(s, kern);
  const details = zus.map(([g, k, v]) => `${g} | ${k}: ${v}`).join('\n');
  const uebersicht = pp.positionen.map((p) => `${p.label}: ${p.wert}`).join('\n');
  if (modus(s) === 'paneele') {
    const pl = plSummen(s);
    return {
      Konfiguration_Typ: 'Sandwichpaneele (Einzelverkauf)', Konfiguration_Masse: `${pl.stueck} Stück, ${fmt(pl.lfm)} lfm`, Konfiguration_Tuer: 'entfällt', Kalkulierter_Preis: 'Auf Anfrage',
      Konfiguration_Details: details, Preisuebersicht: uebersicht,
      Paneel_Bestellliste: 'Pos | Typ | Stärke | Länge m | Stück | Summe lfm\n' + pl.pos.map((p) => `${p.nr} | ${p.typ} | ${p.mm} mm | ${fmt(p.l)} | ${p.n} | ${fmt(p.lfm)}`).join('\n') + `\nSumme | | | | ${pl.stueck} | ${fmt(pl.lfm)}`,
      Service: s.liefer === 'abholung' ? 'Nur Selbstabholung' : 'Nur Lieferung anfragen',
    };
  }
  const a = ableiten(s, kern);
  const typ = (c) => (c.typ === 'tief' ? 'Tiefkühlung' : 'Normalkühlung') + (c.boden ? ' mit Boden' : ' ohne Boden');
  const mass = (c) => `${c.L}m × ${c.B}m × ${c.H.toFixed(2)}m`;
  return {
    Konfiguration_Typ: a.multi ? `${artText(s)} (${a.zellen.length} Zellen): ` + a.zellen.map((c) => `${c.name} ${typ(c)}`).join('; ') : typ(a.zellen[0]),
    Konfiguration_Masse: a.multi ? a.zellen.map((c) => `${c.name} ${mass(c)}`).join('; ') : mass(a.zellen[0]),
    Konfiguration_Tuer: a.multi ? a.zellen.map((c) => `${c.name} ${c.tuerObj.label}`).join('; ') : a.zellen[0].tuerObj.label,
    Kalkulierter_Preis: !pp.ok ? 'Auf Anfrage' : a.multi ? `${pp.gesamtText} (Summe der Einzelzellen, Richtwert ohne Trennwand- und Verbindungsdetails)` : pp.gesamtText,
    Konfiguration_Details: details,
    Preisuebersicht: uebersicht + (pp.ok ? `\n${a.multi ? 'Summe der Einzelzellen (Richtwert) netto' : 'Richtpreis netto'}: ${pp.gesamtText} (unverbindlich, im Browser berechnet, Richtpreis nach bestehender Berechnung für Paneelstärke ${RICHTPREIS_MM} mm)` : ''),
    Paneel_Bestellliste: '',
    Service: s.liefer === 'abholung' ? 'Nur Selbstabholung' : s.liefer === 'lieferung' ? 'Nur Lieferung anfragen' : 'Lieferung und Montage anfragen',
  };
}

/** Kurzer Titel der Konfiguration (Übersicht, PDF). */
export function titel(s, kern) {
  if (modus(s) === 'paneele') { const pl = plSummen(s); return `Sandwichpaneele: ${pl.pos.length} ${pl.pos.length === 1 ? 'Position' : 'Positionen'}, ${fmt(pl.lfm)} lfm`; }
  const a = ableiten(s, kern);
  if (!a.multi) { const c = a.zellen[0]; return `${c.titel} ${fmt(c.L)} × ${fmt(c.B)} × ${fmt(c.H)} m, ${c.boden ? 'mit Boden' : 'ohne Boden'}`; }
  return `${artText(s)}: ${a.zellen.map((c) => `${lab(ZELLTYPEN, c.typ)} ${fmt(c.L)} × ${fmt(c.B)} m`).join(' + ')}, Höhe ${a.hatBoden && a.ohneBoden ? fmt(Math.min(...a.zellen.map((c) => c.H))) + ' / ' : ''}${fmt(a.maxH)} m`;
}

/* ---------- Teilbarer Link: nur Konfigurationsparameter, keine Preise, keine personenbezogenen Daten ---------- */
const ZK = ['typ', 'boden', 'L', 'B', 'tuer', 'tuerWand', 'tuerPos', 'anschlag', 'temp'];
export function kodiere(s) {
  const o = [3, s.art, s.nutzung, s.zellen.map((z) => ZK.map((k) => (k === 'boden' ? (z.boden ? 1 : 0) : k === 'tuerPos' ? r2(z.tuerPos) : z[k]))), s.hStufe, s.paneel, s.weitere, s.kaelte, s.ort, s.strom, s.oeffnung, s.zub, s.liefer, s.pl.map((p) => [p.t, p.mm, p.l, p.n])];
  return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
export function dekodiere(text) {
  try {
    const b = String(text).replace(/-/g, '+').replace(/_/g, '/');
    const o = JSON.parse(decodeURIComponent(escape(atob(b))));
    if (!Array.isArray(o) || o[0] !== 3 || !Array.isArray(o[3])) return null;
    return {
      art: o[1], nutzung: o[2],
      zellen: o[3].slice(0, MAX_ZELLEN).map((arr) => { const z = {}; ZK.forEach((k, i) => { if (Array.isArray(arr) && arr[i] !== undefined) z[k] = k === 'boden' ? !!arr[i] : arr[i]; }); return z; }),
      hStufe: o[4], paneel: o[5], weitere: o[6], kaelte: o[7], ort: o[8], strom: o[9], oeffnung: o[10], zub: o[11], liefer: o[12],
      pl: Array.isArray(o[13]) ? o[13].map((p) => (Array.isArray(p) ? { t: p[0], mm: p[1], l: p[2], n: p[3] } : null)).filter(Boolean) : [],
    };
  } catch (e) { return null; }
}

/** Konfigurationsnummer: im Browser erzeugt (Datum + Zufall), praktisch eindeutig. Enthält keine personenbezogenen Daten. */
export function konfigNummer(datum = new Date(), zufall = Math.random) {
  const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let r = ''; for (let i = 0; i < 5; i++) r += abc[Math.floor(zufall() * abc.length)];
  const p = (n) => String(n).padStart(2, '0');
  return `EP-${String(datum.getFullYear()).slice(2)}${p(datum.getMonth() + 1)}${p(datum.getDate())}-${r}`;
}

export function speichere(s, schritt) { try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ s, schritt, t: Date.now() })); return true; } catch (e) { return false; } }
export function lade() { try { const o = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null'); return o && o.s ? o : null; } catch (e) { return null; } }
export function loesche() { try { localStorage.removeItem(STORAGE_KEY); localStorage.removeItem('ep_konfig_v2'); } catch (e) { /* egal */ } }
