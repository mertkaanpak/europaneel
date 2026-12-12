// Ergebnis-Darstellung der Planungshilfen als HTML-Text. Wird zweimal verwendet: beim Erzeugen der Seiten (Startwerte stehen
// schon im HTML, dadurch keine Layout-Verschiebung und ein Ergebnis auch ohne JavaScript) und im Browser bei jeder Eingabe.
// Es fließen nur Zahlen aus logik.js und feste Texte ein, keine freien Texteingaben des Besuchers.

export function fmt(n, d = 2) {
  const [g, k] = Math.abs(n).toFixed(d).split('.');
  return (n < 0 ? '−' : '') + g.replace(/\B(?=(\d{3})+(?!\d))/g, '.') + (k ? ',' + k : '');
}
const m = (n) => fmt(n, 2) + ' m';
export const uFmt = (u) => fmt(u, Math.round(u * 1000) % 10 ? 3 : 2); // 0,20 · 0,25 · 0,175
export const GEOMETRIE = 'Nur Platzgeometrie. Verdampfer, Stützen, Türschwenkbereich, Fluchtwege und Lasten nicht berücksichtigt. Vor Bestellung Aufmaß und Transportweg prüfen.';
export const U_HINWEIS = 'Typische Richtwerte für PUR/PIR-Sandwichpaneele dieser Stärke, kein Herstellerwert. Maßgeblich ist das Datenblatt des gelieferten Paneels.';
const temp = (n) => (n > 0 ? '+' : '') + fmt(n, Number.isInteger(n) ? 0 : 1) + ' °C';
const spanne = (a, b, d = 0, einheit = '') => (fmt(a, d) === fmt(b, d) ? `rund ${fmt(a, d)}${einheit}` : `rund ${fmt(a, d)} bis ${fmt(b, d)}${einheit}`);
const zeilen = (rows) => `<dl class="tool__dl">${rows.filter(Boolean).map(([k, v]) => `<div><dt>${k}</dt><dd class="tnum">${v}</dd></div>`).join('')}</dl>`;
const hinweis = (t, art = 'info') => `<p class="tool__hint tool__hint--${art}">${t}</p>`;
export const FEHLER = '<p class="tool__leer" data-leer>Bitte prüfen Sie die markierten Eingaben. Das Ergebnis erscheint, sobald alle Angaben im zulässigen Bereich liegen.</p>';

/* ------------------------------------------------------------------ Größenfinder */
export function ergebnisGroesse(r) {
  if (!r.ok) return FEHLER;
  const gross = r.hinweise.includes('gross');
  return `<p class="tool__kicker">Rechnerisches Ergebnis</p>
<p class="tool__big tnum" data-wert="aussen">${fmt(r.aussenL, 1)} × ${fmt(r.aussenB, 1)} m</p>
<p class="tool__sub">Außenmaß Länge × Breite für den Konfigurator, je Seite auf volle 10 cm aufgerundet</p>
${hinweis(`<b>Nur Platzgeometrie.</b> ${GEOMETRIE.replace('Nur Platzgeometrie. ', '')}`, 'warnung').replace('<p ', '<p data-geometrie ')}
${zeilen([
    ['Benötigtes Innenmaß', `${m(r.innenL)} × ${m(r.innenB)}`],
    ['Grundfläche innen', `${fmt(r.innenFlaeche, 2)} m²`],
    ['Paneelstärke in der Rechnung', `${r.mm} mm je Seite`],
    ['Grundfläche außen', `${fmt(r.aussenFlaeche, 2)} m²`],
  ])}
<p class="tool__weg"><b>Rechenweg:</b> ${r.schritte.join('. ')}. Außenmaß = Innenmaß + 2 × ${r.mm} mm.</p>
${gross ? hinweis('Mindestens eine Seite ist länger als 30 m. Das ist ein Fall für die persönliche Planung.', 'warnung') : ''}
${r.hinweise.includes('planung') ? hinweis('Ab 12 m Seitenlänge empfehlen wir die persönliche Planung. Sie können die Maße trotzdem im Konfigurator ansehen.') : ''}
${r.hinweise.includes('klein') ? hinweis('Der Konfigurator beginnt bei 0,50 m je Seite. Kleinere Maße werden dort auf 0,50 m gesetzt.') : ''}
<p class="tool__cta"><a class="btn btn--primary" href="${r.link}" data-tool-link>${gross ? 'Projekt anfragen' : 'Mit diesen Maßen konfigurieren'}</a></p>
<p class="tool__fine" data-geometrie-knopf><b>Nur Platzgeometrie:</b> Vor Bestellung Aufmaß und Transportweg prüfen. Höhe, Tür, Boden und Paneelstärke wählen Sie im Konfigurator, die endgültigen Maße legen wir beim Aufmaß fest.</p>`;
}

/* ------------------------------------------------------------------ Paneelstärken-Berater */
const BEREICH_TEXT = {
  plus: ['Pluskühlung', 'Üblich sind in diesem Bereich 60 bis 100 mm. Europaneel bietet Kühlzellen in 80, 100 und 120 mm an.'],
  tk: ['Tiefkühlung', 'Üblich sind in diesem Bereich 100 bis 150 mm. Bei Europaneel liegen 100 und 120 mm in diesem Bereich. 80 mm reichen für den Tiefkühlbereich in der Regel nicht aus.'],
  tiefer: ['Unter −25 °C', 'Für Temperaturen unter −25 °C gibt es keinen allgemeinen Richtwert. Die Stärke richtet sich nach der Freigabe des Paneelherstellers und wird im Einzelfall technisch geprüft.'],
  zwischen: ['Zwischen Plus- und Tiefkühlung', 'Ihre Temperatur liegt zwischen den beiden üblichen Bereichen. Die veröffentlichten Richtwerte decken das nicht ab. Wir legen die Stärke im Angebot fest.'],
  warm: ['Über +8 °C', 'Ihre Temperatur liegt oberhalb der üblichen Pluskühlung. Die veröffentlichten Richtwerte decken das nicht ab. Wir legen die Stärke im Angebot fest.'],
};
const LAGE = { ueblich: 'im üblichen Bereich', darunter: 'unter dem üblichen Bereich', darueber: 'über dem üblichen Bereich, mehr Dämmung', pruefen: 'nach Prüfung im Angebot' };
export function ergebnisPaneel(r) {
  if (!r.ok) return FEHLER;
  const [titel, text] = BEREICH_TEXT[r.bereich];
  return `<p class="tool__kicker">Einordnung</p>
<p class="tool__big" data-wert="bereich">${titel}</p>
<p class="tool__sub">Solltemperatur ${temp(r.soll)}, Umgebung ${temp(r.umgebung)}${r.keinGefaelle ? '' : `, Temperaturdifferenz ${fmt(r.dT, Number.isInteger(r.dT) ? 0 : 1)} K`}</p>
<p class="tool__text">${text}</p>
${r.keinGefaelle ? hinweis('Die Umgebung ist nicht wärmer als die Zelle. Ein Wärmestrom von außen nach innen lässt sich so nicht berechnen.', 'warnung') : ''}
<div class="table-wrap table-wrap--karten"><table class="cmp tool__tab"><caption class="sr-only">Paneelstärken im Vergleich</caption>
<thead><tr><th scope="col">Stärke</th><th scope="col">Einordnung</th><th scope="col">U-Wert, typischer Richtwert</th><th scope="col">Wärmestrom je m²</th></tr></thead>
<tbody>${r.staerken.map((s) => `<tr data-mm="${s.mm}" data-lage="${s.lage}"><th scope="row" class="tnum">${s.mm} mm</th><td data-l="Einordnung">${LAGE[s.lage]}</td><td class="tnum" data-l="U-Wert, typischer Richtwert">${fmt(s.u[0], 2)} bis ${fmt(s.u[1], 2)} W/(m²·K)</td><td class="tnum" data-l="Wärmestrom je m²">${s.wm2 ? `${fmt(s.wm2[0], 1)} bis ${fmt(s.wm2[1], 1)} W` : '–'}</td></tr>`).join('')}</tbody></table></div>
<p class="tool__cta"><a class="btn btn--primary" href="/kalkulator.html?typ=${r.soll < 0 ? 'tief' : 'normal'}" data-tool-link>Paneelstärke im Konfigurator wählen</a></p>
<p class="tool__fine">Orientierung, keine Auslegung. ${U_HINWEIS} Welche Stärke für welche Temperatur zugelassen ist, legt der Paneelhersteller fest. Der Richtpreis im Konfigurator bezieht sich auf 100 mm.</p>`;
}

/* ------------------------------------------------------------------ Wärmestrom durch die Hülle */
export function ergebnisHuelle(r) {
  if (!r.ok) return FEHLER;
  if (r.keinGefaelle) return `<p class="tool__kicker">Schätzwert</p>${hinweis('Die Umgebung ist nicht wärmer als die Zelle. Ein Wärmestrom von außen nach innen lässt sich so nicht berechnen.', 'warnung')}`;
  return `<p class="tool__kicker">${r.uEigen ? 'Schätzwert mit Ihrem U-Wert, nur die Hülle' : 'Schätzbereich, nur die Hülle'}</p>
<p class="tool__big tnum" data-wert="watt">${spanne(r.watt[0], r.watt[1], 0, ' W')}</p>
<p class="tool__sub">Wärme, die dauerhaft durch Wände, Decke${r.boden ? ' und Boden' : ''} in die Zelle fließt</p>
${zeilen([
    ['Wärme je Tag', `${spanne(r.kwhTag[0], r.kwhTag[1], 1, ' kWh')} (Wärme, nicht Strom)`],
    ['Gerechnete Hüllfläche', `${fmt(r.A, 1)} m² (Wände ${fmt(r.flaechen.waende, 1)}, Decke ${fmt(r.flaechen.decke, 1)}${r.boden ? `, Boden ${fmt(r.flaechen.boden, 1)}` : ''})`],
    ['Temperaturdifferenz', `${fmt(r.dT, Number.isInteger(r.dT) ? 0 : 1)} K`],
    ['Angenommener U-Wert', r.uEigen ? `${uFmt(r.uAnnahme)} W/(m²·K) (Ihre Eingabe)` : `${uFmt(r.uAnnahme)} W/(m²·K) (Annahme, änderbar)`],
    !r.uEigen && ['Mit dem Annahmewert gerechnet', `rund ${fmt(r.wattAnnahme, 0)} W`],
    [r.uEigen ? `Zum Vergleich: typische Richtwerte bei ${r.mm} mm` : `Schätzbereich aus typischen Richtwerten bei ${r.mm} mm`, `${fmt(r.u[0], 2)} bis ${fmt(r.u[1], 2)} W/(m²·K)${r.uEigen ? `, ${spanne(r.wattRichtwert[0], r.wattRichtwert[1], 0, ' W')}` : ''}`],
    r.strom && ['Stromanteil der Hülle je Tag', `${spanne(r.strom.kwhTag[0], r.strom.kwhTag[1], 1, ' kWh')} bei Leistungszahl ${fmt(r.strom.cop, 1)}`],
    r.strom && ['Stromanteil der Hülle je Jahr', spanne(r.strom.kwhJahr[0], r.strom.kwhJahr[1], 0, ' kWh')],
  ])}
<p class="tool__weg"><b>Rechenweg:</b> Wärmestrom = U-Wert × Hüllfläche × Temperaturdifferenz. ${r.boden ? '' : 'Ohne Bodenelement wird der Boden nicht mitgerechnet. '}Gerechnet wird mit den Außenmaßen.</p>
<p class="tool__fine" data-u-hinweis>${r.uEigen ? 'Sie rechnen mit einem eigenen U-Wert. Maßgeblich ist das Datenblatt des gelieferten Paneels.' : `Der U-Wert ist eine Annahme: ${U_HINWEIS.charAt(0).toLowerCase() + U_HINWEIS.slice(1)}`}</p>
${hinweis('<b>Nicht enthalten:</b> Türöffnungen, warm eingebrachte Ware, Fugen und Tür, Abtauung, Lüfter und Beleuchtung. Der tatsächliche Kältebedarf liegt deshalb höher. Das Ergebnis ist kein Stromverbrauch und keine Auslegung.', 'warnung')}`;
}

/* ------------------------------------------------------------------ Stromkosten aus Aggregatdaten */
export const STROM_LEER = '<p class="tool__leer" data-leer>Tragen Sie Leistungsaufnahme und Laufzeit ein. Beide Werte nennt Ihnen der Kältefachbetrieb oder das Datenblatt des Aggregats, die Laufzeit zeigt auch ein Zwischenzähler.</p>';
export function ergebnisStrom(r) {
  if (!r.ok) return r.fehler.length && r.leer ? STROM_LEER : FEHLER;
  return `<p class="tool__kicker">Schätzwert aus Ihren Angaben</p>
<p class="tool__big tnum" data-wert="kwhJahr">${fmt(r.kwhJahr, 0)} kWh pro Jahr</p>
<p class="tool__sub">${fmt(r.kwhTag, 1)} kWh pro Tag</p>
${zeilen([
    r.euroJahr !== null && ['Stromkosten pro Jahr', `${fmt(r.euroJahr, 2)} €`],
    r.euroMonat !== null && ['Stromkosten pro Monat', `${fmt(r.euroMonat, 2)} €`],
  ])}
<p class="tool__weg"><b>Rechenweg:</b> Leistungsaufnahme × Laufzeit je Tag × 365 Tage${r.euroJahr !== null ? ' × Strompreis' : ''}.</p>
<p class="tool__fine">Das Ergebnis ist so genau wie Ihre Angaben. Die Laufzeit schwankt mit Jahreszeit, Türöffnungen und Warenmenge. Europaneel nennt keinen Verbrauch, bevor die Kältetechnik für Ihren Fall ausgelegt ist.</p>`;
}

/* ------------------------------------------------------------------ Kältetechnik-Berater */
export const KAELTE_LEER = '<p class="tool__leer" data-leer>Beantworten Sie die vier Fragen. Danach sehen Sie, welche Bauform zu Ihren Angaben passt und warum.</p>';
const GRUND_SPLIT = {
  raum: 'Der Aufstellraum ist klein, warm oder schlecht belüftet. Steckerfertige Geräte würden ihn weiter aufheizen. Bei einer Split-Lösung bleibt die Abwärme draußen.',
  leise: 'Am Aufstellort soll es leise sein. Bei einer Split-Lösung steht der Verflüssigungssatz außerhalb.',
  bedarf: 'Großer Kältebedarf, ein Kühlhaus oder mehrere Zellen sind das typische Einsatzfeld für Split-Lösungen.',
};
const GRUND_STECKER = {
  bedarf: 'Für kleinere und mittlere Zellen sind steckerfertige Geräte meist die einfachste Lösung.',
  raum: 'Der Aufstellraum ist groß genug und gut belüftet, die Abwärme kann dort bleiben.',
  montage: 'Sie möchten eine Installation ohne Kältemittelleitungen vor Ort.',
};
export function ergebnisKaelte(r) {
  if (!r.ok) return KAELTE_LEER;
  const kopf = { steckerfertig: ['Steckerfertig: Huckepack oder Monoblock', 'Ihre Angaben sprechen für ein steckerfertiges Gerät. Huckepack-Geräte werden in die Zellenwand eingehängt, Monoblock-Geräte sind kompakte Einheiten mit geschlossenem Kältekreis ab Werk. Welche der beiden Bauformen passt, klären wir im Angebot.'],
    split: ['Split-Lösung', 'Ihre Angaben sprechen für eine Split-Lösung: Der Verflüssigungssatz steht außerhalb, der Verdampfer sitzt in der Zelle. Die Kältemittelleitungen verlegt zertifiziertes Fachpersonal vor Ort.'],
    abwaegen: ['Abwägen: Split oder steckerfertig', 'Ihre Angaben ziehen in zwei Richtungen: Aufstellort, Geräusch oder Kältebedarf sprechen für eine Split-Lösung, der Wunsch nach einfacher Installation für ein steckerfertiges Gerät. Das besprechen wir am besten persönlich.'] }[r.tendenz];
  const liste = (titel, items) => (items.length ? `<p class="tool__lt">${titel}</p><ul class="tool__gruende">${items.map((t) => `<li>${t}</li>`).join('')}</ul>` : '');
  return `<p class="tool__kicker">Tendenz, keine Auslegung</p>
<p class="tool__big" data-wert="tendenz" data-tendenz="${r.tendenz}">${kopf[0]}</p>
<p class="tool__text">${kopf[1]}</p>
${liste('Das spricht für Split', r.fuerSplit.map((k) => GRUND_SPLIT[k]))}
${liste('Das spricht für ein steckerfertiges Gerät', r.fuerStecker.map((k) => GRUND_STECKER[k]))}
${r.pruefen.includes('aussen') ? hinweis('Die Zelle steht im Freien: Ausführung und Aufstellung der Kältetechnik prüfen wir im Angebot.') : ''}
<p class="tool__cta"><a class="btn btn--primary" href="/kalkulator.html" data-tool-link>Zelle konfigurieren und Bauform angeben</a> <a class="btn btn--ghost-light" href="/kontakt.html?projekt=aggregat#anfrage">Kältetechnik anfragen</a></p>
<p class="tool__fine">Kälteleistung und Gerät nennt erst die Auslegung: Dafür brauchen wir Maße, Solltemperatur, Ware, Türöffnungen und Aufstellort. Das Volumen allein reicht nicht.</p>`;
}
