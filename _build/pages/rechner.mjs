// Planungshilfen unter /rechner/: Größenfinder, Paneelstärken-Berater, Wärmestrom- und Stromkostenrechner, Kältetechnik-Berater.
// Rechenlogik: _build/src/tools/logik.js (getestet in tests/unit/tools.test.mjs), Darstellung: _build/src/tools/ansicht.js.
// Die Startergebnisse werden hier beim Erzeugen der Seite mit derselben Logik berechnet und stehen im HTML.
// Grundsatz: keine Preise, keine Aggregat- oder Verbrauchsangaben von Europaneel. Gerechnet wird nur mit den Eingaben
// des Besuchers und mit typischen Richtwerten, die als solche gekennzeichnet sind (kein Herstellerwert, kein Datenblatt belegt).
// Rollen (SEO): Ratgeber erklärt, Rechner schätzt, Leistungsseite verkauft. Erklärtexte stehen deshalb im Ratgeber, hier nur kurz.
import { pageHero, secHead, faq, related, ctaBand, note, icon, linkArrow, cmp } from '../lib.mjs';
import { groesse, paneel, huelle, stromkosten, kaelte, U_WERTE, U_MITTE } from '../src/tools/logik.js';
import { ergebnisGroesse, ergebnisPaneel, ergebnisHuelle, ergebnisStrom, ergebnisKaelte, fmt, uFmt, GEOMETRIE, U_HINWEIS } from '../src/tools/ansicht.js';

const UPD = '2026-12-12';
const BASIS = [['Planungshilfen', '/rechner/']];

/* ---------- Formular-Bausteine ---------- */
const zahl = (id, name, label, o = {}) => `<div class="field" data-feld="${name}"><label for="${id}">${label}${o.unit ? ` <span class="unit">${o.unit}</span>` : ''}</label><input class="input tnum" id="${id}" name="${name}" type="text" inputmode="decimal" autocomplete="off" value="${o.value ?? ''}"${o.attrs ? ' ' + o.attrs : ''}${o.ph ? ` placeholder="${o.ph}"` : ''} aria-describedby="${id}-e${o.hint ? ` ${id}-h` : ''}">${o.hint ? `<span class="hint" id="${id}-h">${o.hint}</span>` : ''}<span class="err" id="${id}-e">${o.err}</span></div>`;
const wahl = (name, legend, opts, o = {}) => `<fieldset class="field" data-feld="${name}"><legend>${legend}</legend><div class="choices">${opts.map(([v, l, c]) => `<label class="choice"><input type="radio" name="${name}" value="${v}"${c ? ' checked' : ''}><span>${l}</span></label>`).join('')}</div>${o.hint ? `<span class="hint">${o.hint}</span>` : ''}</fieldset>`;
const auswahl = (id, name, label, opts, o = {}) => `<div class="field" data-feld="${name}"><label for="${id}">${label}</label><select class="select" id="${id}" name="${name}">${opts.map(([v, l, c]) => `<option value="${v}"${c ? ' selected' : ''}>${l}</option>`).join('')}</select>${o.hint ? `<span class="hint">${o.hint}</span>` : ''}</div>`;
const fuss = (text) => `<div class="tool__foot"><p>${text}</p><button type="reset" class="btn btn--outline btn--sm">Zurücksetzen</button></div>`;
const werkzeug = (art, ziel, formHtml, ergebnisHtml, label) => `<div class="tool">
  <form class="tool__form" data-tool="${art}" data-ziel="${ziel}" novalidate aria-label="${label}">${formHtml}</form>
  <div class="tool__out" id="${ziel}" role="region" aria-live="polite" aria-label="Ergebnis: ${label}">${ergebnisHtml}</div>
</div>
<noscript><p class="note mt-m">Ohne JavaScript sehen Sie das Ergebnis für die Startwerte. Für eigene Werte aktivieren Sie bitte JavaScript oder rufen Sie uns an.</p></noscript>`;
const annahmen = (links, rechts) => `<div class="annahmen" data-reveal><div><h3>Darauf beruht die Rechnung</h3><ul>${links.map((t) => `<li>${t}</li>`).join('')}</ul></div><div><h3>Das kann das Werkzeug nicht</h3><ul>${rechts.map((t) => `<li>${t}</li>`).join('')}</ul></div></div>`;
const PANEEL_OPT = [['80', '80 mm'], ['100', '100 mm', true], ['120', '120 mm']];
const hero = (o) => pageHero({ eyebrow: o.eyebrow, title: o.title, lead: o.lead, ctas: false, after: `<p class="mt-m">${linkArrow('Alle Planungshilfen', '/rechner/')}</p>` });

/* ================================================================== 1 Größenfinder */
const G_START = { modus: 'regal', regalMeter: '6', regalTiefe: '0,5', gang: '0,9', anordnung: 'beidseitig', anzahl: '4', reihen: '1', abstand: '0,1', rangier: '1,6', paneel: '100', typ: 'normal' };
const groessenfinder = {
  path: '/rechner/kuehlzelle-groesse/',
  title: 'Größenfinder: Wie groß muss die Kühlzelle sein? | Europaneel',
  description: 'Kühlzelle richtig dimensionieren: Regallänge oder Europaletten eingeben, Innen- und Außenmaß berechnen und die Maße in den Konfigurator übernehmen.',
  updated: UPD, crumbs: [...BASIS, ['Größenfinder', '/rechner/kuehlzelle-groesse/']], js: ['tools.js'], bodyClass: 'page-tool', ogPhoto: 'kuehlzelle-offene-tuer-praxis',
  render: () => `${hero({ eyebrow: 'Planungshilfe', title: 'Größenfinder: Wie groß muss die Kühlzelle sein?', lead: 'Sie wissen, wie viele Regalmeter oder Paletten hineinpassen müssen. Der Größenfinder rechnet daraus das Innenmaß und das Außenmaß, das Sie in den Konfigurator übernehmen.' })}
<section class="sec" aria-labelledby="gf-t"><div class="container">
  ${werkzeug('groesse', 'gf-out', `<h2 id="gf-t">Platzbedarf eingeben</h2>
    ${wahl('modus', 'Was soll in die Zelle?', [['regal', 'Regale', true], ['palette', 'Europaletten']])}
    <div class="tool__grp" data-wenn="modus=regal">
      ${zahl('gf-rm', 'regalMeter', 'Benötigte Regallänge', { unit: 'in m', value: G_START.regalMeter, err: 'Bitte 0,5 bis 200 m eingeben.', hint: 'Summe aller Regale, in einer Ebene gemessen' })}
      <div class="tool__row">
        ${zahl('gf-rt', 'regalTiefe', 'Regaltiefe', { unit: 'in m', value: G_START.regalTiefe, err: 'Bitte 0,2 bis 1,5 m eingeben.' })}
        ${zahl('gf-g', 'gang', 'Gangbreite', { unit: 'in m', value: G_START.gang, err: 'Bitte 0,5 bis 5 m eingeben.' })}
      </div>
      ${wahl('anordnung', 'Anordnung der Regale', [['einseitig', 'an einer Längswand'], ['beidseitig', 'an beiden Längswänden', true], ['u', 'U-Form mit Rückwand']])}
    </div>
    <div class="tool__grp" data-wenn="modus=palette" hidden>
      <div class="tool__row">
        ${zahl('gf-n', 'anzahl', 'Anzahl Europaletten', { unit: 'Stück', value: G_START.anzahl, err: 'Bitte 1 bis 60 eingeben.', hint: '1,20 × 0,80 m, eine Lage' })}
        ${auswahl('gf-r', 'reihen', 'Reihen', [['1', 'eine Reihe', true], ['2', 'zwei Reihen, Gang in der Mitte']])}
      </div>
      <div class="tool__row">
        ${zahl('gf-a', 'abstand', 'Abstand zu Wand und Nachbarpalette', { unit: 'in m', value: G_START.abstand, err: 'Bitte 0 bis 1 m eingeben.' })}
        ${zahl('gf-pg', 'rangier', 'Gang- und Rangierbreite', { unit: 'in m', value: '1,6', err: 'Bitte 0 bis 5 m eingeben.' })}
      </div>
    </div>
    <div class="tool__row">
      ${auswahl('gf-p', 'paneel', 'Paneelstärke für die Rechnung', PANEEL_OPT, { hint: 'Außenmaß = Innenmaß + 2 × Stärke' })}
      ${auswahl('gf-typ', 'typ', 'Kühlart', [['normal', 'Kühlzelle (Plus)', true], ['tief', 'Tiefkühlzelle']])}
    </div>
    ${fuss(`Regaltiefe, Gangbreite und Abstände sind Beispielwerte. Bitte tragen Sie Ihre eigenen Maße ein. ${GEOMETRIE}`)}`,
  ergebnisGroesse(groesse(G_START)), 'Größenfinder')}
</div></section>
<section class="sec sec--surface" aria-labelledby="gf-a"><div class="container">
  ${secHead({ eyebrow: 'Transparenz', id: 'gf-a', title: 'So rechnet der Größenfinder', text: 'Reine Platzgeometrie aus Ihren Angaben. Es fließen keine Annahmen von uns über Ihre Ware oder Ihre Abläufe ein. Vor einer Bestellung stehen deshalb immer Aufmaß und die Prüfung des Transportwegs.' })}
  ${annahmen([
    'Regale: Die Regallänge wird auf eine oder beide Längswände verteilt. Die Breite ergibt sich aus Regaltiefe und Gang.',
    'Europaletten: Grundmaß 1,20 × 0,80 m, quer zur Wand gestellt, eine Lage, mit Ihrem Abstand ringsum.',
    'Außenmaß = Innenmaß plus zweimal die gewählte Paneelstärke, je Seite auf volle 10 cm aufgerundet. So rechnet auch der Konfigurator die Innenmaße.',
    'Regaltiefe, Gangbreite und Abstand sind Beispielwerte zum Start und keine Empfehlung.',
  ], [
    'Die Höhe bestimmen: Sie wählen sie im Konfigurator aus den verfügbaren Paneelhöhen.',
    'Platz für Verdampfer, Stützen, Türschwenkbereich oder Fluchtwege einplanen. Das klären wir beim Aufmaß.',
    'Lasten berücksichtigen: Kühllast, Tragfähigkeit von Regalen, Boden und Untergrund.',
    'Den Transport- und Einbringweg prüfen: Türbreiten, Kurven, Treppen.',
    'Das Aufmaß vor Ort ersetzen. Verbindlich sind die Maße im schriftlichen Angebot.',
  ])}
</div></section>
<section class="sec" aria-labelledby="gf-f"><div class="container container--narrow">
  ${secHead({ eyebrow: 'Fragen', id: 'gf-f', title: 'Häufige Fragen zur Größe', stack: true })}
  ${faq([
    { q: 'Gebe ich im Konfigurator Innen- oder Außenmaße ein?', a: 'Außenmaße. Das nutzbare Innenmaß ist je Richtung um die doppelte Paneelstärke kleiner. Der Größenfinder rechnet deshalb vom Innenmaß auf das Außenmaß um.' },
    { q: 'Wie hoch sollte die Zelle sein?', a: 'Die Höhe hängt von Regalen, Ware und dem Raum ab, in dem die Zelle steht. Im Konfigurator wählen Sie aus den verfügbaren Paneelhöhen: ohne Boden 2,10 bis 4,60 m, mit Boden 2,20 bis 4,70 m in 50-cm-Schritten.' },
    { q: 'Was ist, wenn die Zelle größer als 12 m wird?', a: '<p>Ab 12 m Seitenlänge empfehlen wir die persönliche Planung. Größere Kühlhäuser und mehrzellige Anlagen planen wir im Projekt, siehe <a href="/kuehlhausbau/">Kühlhausbau</a>.</p>' },
  ])}
</div></section>
<section class="sec--sm"><div class="container">${related([
    { href: '/ratgeber/kuehlzelle-planen/', tag: 'Ratgeber', title: 'Kühlzelle planen', text: 'Maße, Boden, Tür und Technik in der richtigen Reihenfolge.' },
    { href: '/rechner/paneelstaerke/', tag: 'Planungshilfe', title: 'Paneelstärken-Berater', text: 'Welche Stärke zur Temperatur passt.' },
    { href: '/kalkulator.html', tag: 'Konfigurator', title: 'Kühlzellen-Konfigurator', text: '3D-Ansicht, Grundriss und Netto-Richtpreis.' },
  ])}</div></section>
${ctaBand()}`,
};

/* ================================================================== 2 Paneelstärken-Berater */
const P_START = { soll: '4', umgebung: '25' };
const paneelberater = {
  path: '/rechner/paneelstaerke/',
  title: 'Paneelstärken-Berater: 80, 100 oder 120 mm? | Europaneel',
  description: 'Paneelstärke für Kühl- und Tiefkühlzellen einordnen: Solltemperatur und Umgebung eingeben, übliche Stärken und Wärmestrom je Quadratmeter vergleichen.',
  updated: UPD, crumbs: [...BASIS, ['Paneelstärken-Berater', '/rechner/paneelstaerke/']], js: ['tools.js'], bodyClass: 'page-tool', ogPhoto: 'europaneel-lager-bottrop',
  render: () => `${hero({ eyebrow: 'Planungshilfe', title: 'Paneelstärken-Berater: 80, 100 oder 120 mm?', lead: 'Geben Sie Solltemperatur und Umgebung ein. Der Berater ordnet Ihre Temperatur den üblichen Paneelstärken zu und rechnet mit typischen Richtwerten aus, wie viel Wärme je Quadratmeter durch 80, 100 und 120 mm fließt.' })}
<section class="sec" aria-labelledby="pb-t"><div class="container">
  ${werkzeug('paneel', 'pb-out', `<h2 id="pb-t">Temperaturen eingeben</h2>
    <div class="tool__row">
      ${zahl('pb-s', 'soll', 'Solltemperatur in der Zelle', { unit: 'in °C', value: P_START.soll, err: 'Bitte −40 bis +20 °C eingeben.', hint: 'Tiefkühlung zum Beispiel −18' })}
      ${zahl('pb-u', 'umgebung', 'Temperatur am Aufstellort', { unit: 'in °C', value: P_START.umgebung, err: 'Bitte −10 bis +45 °C eingeben.', hint: 'wärmster Fall, zum Beispiel im Sommer' })}
    </div>
    <p>Gerechnet wird mit der Differenz beider Temperaturen. Warum sie zählt und was der U-Wert aussagt, erklärt der <a href="/ratgeber/paneelstaerke-kuehlzelle/">Ratgeber Paneelstärke</a>.</p>
    ${fuss('Die Startwerte sind ein Beispiel. Bitte tragen Sie Ihre eigenen Temperaturen ein.')}`,
  ergebnisPaneel(paneel(P_START)), 'Paneelstärken-Berater')}
</div></section>
<section class="sec sec--surface" aria-labelledby="pb-a"><div class="container">
  ${secHead({ eyebrow: 'Transparenz', id: 'pb-a', title: 'So ordnet der Berater ein', text: 'Die Einordnung folgt den üblichen Orientierungswerten aus unserem Ratgeber. Sie ist eine Orientierung und keine Auslegung.' })}
  ${annahmen([
    'Übliche Stärken: Pluskühlung (ca. 0 bis +8 °C) 60 bis 100 mm, Tiefkühlung (ca. −18 bis −25 °C) 100 bis 150 mm. Übliche Orientierungswerte, kein Herstellerwert.',
    `U-Werte als typische Richtwerte: 80 mm ${fmt(U_WERTE[80][0])} bis ${fmt(U_WERTE[80][1])}, 100 mm ${fmt(U_WERTE[100][0])} bis ${fmt(U_WERTE[100][1])}, 120 mm ${fmt(U_WERTE[120][0])} bis ${fmt(U_WERTE[120][1])} W/(m²·K). ${U_HINWEIS}`,
    'Wärmestrom je Quadratmeter = U-Wert × Temperaturdifferenz.',
    'Kühlzellen von Europaneel gibt es mit 80, 100 und 120 mm Paneelstärke. Der Richtpreis im Konfigurator bezieht sich auf 100 mm.',
  ], [
    'Das Datenblatt und die Freigabe des Paneelherstellers ersetzen. Sie legen fest, welcher U-Wert gilt und welche Stärke für welche Temperatur zugelassen ist.',
    'Kondensat, Taupunkt und Fugen beurteilen.',
    'Temperaturen zwischen den üblichen Bereichen oder unter −25 °C einordnen. Dort prüfen wir im Angebot.',
    'Einen Preisunterschied zwischen den Stärken nennen. Den erhalten Sie mit dem Angebot.',
  ])}
</div></section>
<section class="sec" aria-labelledby="pb-f"><div class="container container--narrow">
  ${secHead({ eyebrow: 'Fragen', id: 'pb-f', title: 'Häufige Fragen zur Paneelstärke', stack: true })}
  ${faq([
    { q: 'Warum zeigt der Berater eine Spanne und keinen festen Wert?', a: 'Der U-Wert hängt vom Dämmkern, der Fugenausbildung und der Berechnungsmethode ab. Die Spanne sind typische Richtwerte, kein Herstellerwert. Den maßgeblichen Wert nennt das Datenblatt des gelieferten Paneels.' },
    { q: 'Ist die dickste Stärke immer die beste Wahl?', a: 'Nicht zwingend. Mehr Dämmung senkt den Wärmestrom, kostet aber mehr und verkleinert bei gleichem Außenmaß den Innenraum. Es zählt, was Temperatur und Umgebung verlangen.' },
    { q: 'Welche Stärken gibt es für Paneele im Einzelverkauf?', a: '<p>Sandwichpaneele erhalten Sie als Wand- und Dachpaneel in 40, 60, 80, 100 und 120 mm. Die Positionen stellen Sie in der <a href="/kalkulator.html?modus=paneele">Paneel-Bestellliste</a> zusammen.</p>' },
  ])}
</div></section>
<section class="sec--sm"><div class="container">${related([
    { href: '/ratgeber/paneelstaerke-kuehlzelle/', tag: 'Ratgeber', title: 'Welche Paneelstärke?', text: 'Richtwerte, U-Wert und Kondensat ausführlich erklärt.' },
    { href: '/rechner/kuehlzelle-stromverbrauch/', tag: 'Planungshilfe', title: 'Wärmestrom und Stromkosten', text: 'Die Hülle Ihrer Zelle durchgerechnet.' },
    { href: '/sandwichpaneele/', tag: 'Komponenten', title: 'Sandwichpaneele', text: 'Wand- und Dachpaneele, 40 bis 120 mm.' },
  ])}</div></section>
${ctaBand()}`,
};

/* ================================================================== 3 Wärmestrom und Stromkosten */
const H_START = { L: '3', B: '2,5', H: '2,2', paneel: '100', uwert: uFmt(U_MITTE[100]), boden: 'ja', soll: '4', umgebung: '25', cop: '' };
const stromrechner = {
  path: '/rechner/kuehlzelle-stromverbrauch/',
  title: 'Stromverbrauch Kühlzelle berechnen: Schätzwert | Europaneel',
  description: 'Stromverbrauchsrechner für Kühlzellen mit offenen Annahmen: Wärmestrom durch die Hülle als Schätzbereich, Stromkosten aus den Daten Ihres Aggregats.',
  updated: UPD, crumbs: [...BASIS, ['Stromverbrauchsrechner', '/rechner/kuehlzelle-stromverbrauch/']], js: ['tools.js'], bodyClass: 'page-tool', ogPhoto: 'kuehlanlage-gruen-praxis',
  render: () => `${hero({ eyebrow: 'Planungshilfe', title: 'Stromverbrauch einer Kühlzelle abschätzen', lead: 'Zwei Rechnungen mit offenen Annahmen: Wie viel Wärme fließt durch die Hülle Ihrer Zelle, und was kostet der Betrieb, wenn Sie die Daten Ihres Aggregats kennen. Beides sind Schätzwerte, keine Zusagen.' })}
<section class="sec--sm" aria-label="Einordnung"><div class="container container--narrow">${note('Warum es hier keine Pauschalzahl gibt', '<p>Der Stromverbrauch hängt von Temperatur, Umgebung, Türöffnungen, Ware und Aggregat ab. Europaneel nennt deshalb keinen Verbrauch je Kubikmeter. Dieser Rechner zeigt, was sich aus Ihren eigenen Angaben nachvollziehbar ausrechnen lässt, und sagt dazu, was fehlt.</p>', 'red', 'info')}</div></section>
<section class="sec" aria-labelledby="sr-t1" style="padding-top:0"><div class="container">
  ${werkzeug('huelle', 'sr-out1', `<h2 id="sr-t1">1. Wärmestrom durch die Hülle</h2>
    <div class="tool__row">
      ${zahl('sr-l', 'L', 'Länge außen', { unit: 'in m', value: H_START.L, err: 'Bitte 0,5 bis 30 m eingeben.' })}
      ${zahl('sr-b', 'B', 'Breite außen', { unit: 'in m', value: H_START.B, err: 'Bitte 0,5 bis 30 m eingeben.' })}
    </div>
    <div class="tool__row">
      ${zahl('sr-h', 'H', 'Höhe außen', { unit: 'in m', value: H_START.H, err: 'Bitte 1,8 bis 6 m eingeben.' })}
      ${auswahl('sr-p', 'paneel', 'Paneelstärke', PANEEL_OPT)}
    </div>
    ${zahl('sr-uw', 'uwert', 'Angenommener U-Wert', { unit: 'in W/(m²·K), änderbar', value: H_START.uwert, attrs: `data-standard-von="paneel" data-standard='${JSON.stringify(Object.fromEntries(Object.entries(U_MITTE).map(([mm, u]) => [mm, uFmt(u)])))}'`, err: 'Bitte 0,05 bis 1 eingeben oder leer lassen.', hint: 'Annahme: Mittelwert typischer Richtwerte für PUR/PIR-Sandwichpaneele dieser Stärke, kein Herstellerwert. Kennen Sie das Datenblatt Ihres Paneels, tragen Sie dessen Wert ein.' })}
    ${wahl('boden', 'Bodenelement', [['ja', 'mit gedämmtem Boden', true], ['nein', 'ohne Bodenelement']], { hint: 'Ohne Bodenelement wird der Boden nicht mitgerechnet.' })}
    <div class="tool__row">
      ${zahl('sr-s', 'soll', 'Solltemperatur', { unit: 'in °C', value: H_START.soll, err: 'Bitte −40 bis +20 °C eingeben.' })}
      ${zahl('sr-u', 'umgebung', 'Umgebungstemperatur', { unit: 'in °C', value: H_START.umgebung, err: 'Bitte −10 bis +45 °C eingeben.' })}
    </div>
    ${zahl('sr-c', 'cop', 'Leistungszahl des Aggregats, falls bekannt', { unit: 'optional', ph: 'laut Datenblatt', err: 'Bitte 0,5 bis 8 eingeben oder leer lassen.', hint: 'Verhältnis von Kälteleistung zu Stromaufnahme (COP oder EER). Damit wird der Wärmestrom in einen Stromanteil umgerechnet.' })}
    ${fuss('Die Startwerte sind ein Beispiel. Bitte tragen Sie Ihre eigenen Werte ein.')}`,
  ergebnisHuelle(huelle(H_START)), 'Wärmestrom durch die Hülle')}
</div></section>
<section class="sec sec--surface" aria-labelledby="sr-t2"><div class="container">
  ${werkzeug('strom', 'sr-out2', `<h2 id="sr-t2">2. Stromkosten aus den Daten Ihres Aggregats</h2>
    <p>Diese Rechnung braucht zwei Werte, die nur Ihr Aggregat liefert. Wir setzen bewusst keine Vorgabe ein.</p>
    <div class="tool__row">
      ${zahl('sr-kw', 'kw', 'Elektrische Leistungsaufnahme', { unit: 'in kW', ph: 'laut Typenschild', err: 'Bitte 0,05 bis 200 kW eingeben.' })}
      ${zahl('sr-st', 'stunden', 'Laufzeit des Verdichters je Tag', { unit: 'in Stunden', ph: 'gemessen oder genannt', err: 'Bitte 0,1 bis 24 Stunden eingeben.' })}
    </div>
    ${zahl('sr-pr', 'preis', 'Ihr Strompreis', { unit: 'in Cent je kWh, optional', ph: 'laut Stromrechnung', err: 'Bitte 1 bis 200 Cent eingeben oder leer lassen.' })}
    ${fuss('Ohne Strompreis sehen Sie nur die Kilowattstunden.')}`,
  ergebnisStrom({ ...stromkosten({}), leer: true }), 'Stromkosten aus Aggregatdaten')}
</div></section>
<section class="sec" aria-labelledby="sr-a"><div class="container">
  ${secHead({ eyebrow: 'Transparenz', id: 'sr-a', title: 'Annahmen und Grenzen', text: 'Alle Annahmen stehen hier offen. Was nicht belegt ist, rechnet das Werkzeug nicht.' })}
  ${annahmen([
    'Wärmestrom durch die Hülle = U-Wert × Hüllfläche × Temperaturdifferenz, rund um die Uhr.',
    `U-Wert als sichtbare Annahme: Voreingestellt ist der Mittelwert der typischen Richtwerte je Paneelstärke (80 mm ${fmt(U_WERTE[80][0])} bis ${fmt(U_WERTE[80][1])}, 100 mm ${fmt(U_WERTE[100][0])} bis ${fmt(U_WERTE[100][1])}, 120 mm ${fmt(U_WERTE[120][0])} bis ${fmt(U_WERTE[120][1])} W/(m²·K)). ${U_HINWEIS} Sie können den Wert ändern.`,
    'Mit dem voreingestellten Annahmewert erscheint das Ergebnis als Schätzbereich über die ganze Spanne. Mit einem eigenen U-Wert wird genau damit gerechnet.',
    'Hüllfläche aus den Außenmaßen: vier Wände, Decke und mit Bodenelement auch der Boden.',
    'Stromanteil der Hülle nur, wenn Sie die Leistungszahl Ihres Aggregats eintragen: Wärme geteilt durch Leistungszahl.',
    'Stromkosten = Leistungsaufnahme × Laufzeit je Tag × 365 Tage × Ihr Strompreis.',
  ], [
    'Türöffnungen, warm eingebrachte Ware, Fugen und die Tür selbst berücksichtigen. Sie gehören zu den größten Wärmeeinträgen.',
    'Abtauung, Rahmenheizung, Lüfter und Beleuchtung einrechnen.',
    'Den Wärmeeintrag über einen ungedämmten Boden berechnen.',
    'Die Laufzeit Ihres Aggregats vorhersagen oder ein Aggregat auslegen. Dafür brauchen wir Ihre Angaben im Angebot.',
    'Den U-Wert Ihres Paneels kennen. Ohne Datenblatt bleibt er eine Annahme.',
    'Einen Verbrauch zusagen. Alle Ergebnisse sind Schätzwerte.',
  ])}
</div></section>
<section class="sec sec--surface" aria-labelledby="sr-f"><div class="container container--narrow">
  ${secHead({ eyebrow: 'Fragen', id: 'sr-f', title: 'Häufige Fragen zum Stromverbrauch', stack: true })}
  ${faq([
    { q: 'Ist der Wärmestrom durch die Hülle mein Stromverbrauch?', a: 'Nein. Er ist nur der Teil der Wärme, der durch Wände, Decke und Boden kommt. Hinzu kommen Türöffnungen, Ware, Abtauung und weitere Verbraucher. Außerdem braucht ein Aggregat weniger Strom, als es Wärme abführt. Wie viel weniger, sagt die Leistungszahl im Datenblatt.' },
    { q: 'Woher bekomme ich Leistungsaufnahme und Laufzeit?', a: 'Die Leistungsaufnahme steht auf dem Typenschild oder im Datenblatt des Aggregats. Die tatsächliche Laufzeit zeigt ein Zwischenzähler oder die Regelung, oder der Kältefachbetrieb nennt sie Ihnen.' },
    { q: 'Wie komme ich zu einer belastbaren Aussage?', a: '<p>Über die Auslegung der Kältetechnik für Ihren Fall. Dafür brauchen wir Maße, Solltemperatur, Ware, Türöffnungen und Aufstellort. Diese Angaben können Sie im <a href="/kalkulator.html">Konfigurator</a> zusammen mit der Zelle erfassen.</p>' },
  ])}
</div></section>
<section class="sec--sm"><div class="container">${related([
    { href: '/ratgeber/kuehlzelle-stromverbrauch/', tag: 'Ratgeber', title: 'Wie viel Strom braucht eine Kühlzelle?', text: 'Die fünf Wege, auf denen Wärme in die Zelle gelangt.' },
    { href: '/rechner/paneelstaerke/', tag: 'Planungshilfe', title: 'Paneelstärken-Berater', text: '80, 100 und 120 mm im Vergleich.' },
    { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Bauformen, Abwärme und Auslegung.' },
  ])}</div></section>
${ctaBand()}`,
};

/* ================================================================== 4 Kältetechnik-Berater */
const frage = (name, legend, opts) => `<fieldset class="field" data-feld="${name}"><legend>${legend}</legend><div class="choices">${opts.map(([v, l]) => `<label class="choice"><input type="radio" name="${name}" value="${v}"><span>${l}</span></label>`).join('')}</div></fieldset>`;
const kaelteberater = {
  path: '/rechner/kaeltetechnik/',
  title: 'Kältetechnik-Berater: Monoblock oder Split? | Europaneel',
  description: 'Monoblock, Huckepack oder Split? Vier Fragen zu Aufstellort, Abwärme, Geräusch und Kältebedarf zeigen, welche Bauform zu Ihrer Kühlzelle passt und warum.',
  updated: UPD, crumbs: [...BASIS, ['Kältetechnik-Berater', '/rechner/kaeltetechnik/']], js: ['tools.js'], bodyClass: 'page-tool', ogPhoto: 'kuehlanlage-aggregat-schiebetueren',
  render: () => `${hero({ eyebrow: 'Planungshilfe', title: 'Kältetechnik-Berater: Monoblock, Huckepack oder Split?', lead: 'Vier Fragen zu Aufstellort, Abwärme, Geräusch und Kältebedarf. Der Berater zeigt, welche Bauform zu Ihren Angaben passt, und nennt die Gründe. Er wählt kein Gerät aus.' })}
<section class="sec" aria-labelledby="kb-t"><div class="container">
  ${werkzeug('kaelte', 'kb-out', `<h2 id="kb-t">Vier Fragen</h2>
    <div class="tool-fragen">
    ${frage('raum', '1. Wo steht die Zelle?', [['belueftet', 'In einem großen oder gut belüfteten Raum'], ['kritisch', 'In einem kleinen, warmen oder schlecht belüfteten Raum'], ['aussen', 'Im Freien']])}
    ${frage('leise', '2. Muss es am Aufstellort leise sein?', [['nein', 'Nein, Geräusch ist dort unkritisch'], ['ja', 'Ja, zum Beispiel neben Gastraum oder Verkauf']])}
    ${frage('bedarf', '3. Wie groß ist das Vorhaben?', [['klein', 'Eine kleinere oder mittlere Zelle'], ['gross', 'Großer Kältebedarf, Kühlhaus oder mehrere Zellen']])}
    ${frage('montage', '4. Wie wichtig ist eine einfache Installation?', [['einfach', 'Wichtig: möglichst ohne Kältemittelleitungen vor Ort'], ['egal', 'Nachrangig: Leitungen dürfen verlegt werden']])}
    </div>
    ${fuss('Ihre Antworten bleiben in Ihrem Browser und werden nicht übertragen.')}`,
  ergebnisKaelte(kaelte({})), 'Kältetechnik-Berater')}
</div></section>
<section class="sec sec--surface" aria-labelledby="kb-v"><div class="container">
  ${secHead({ eyebrow: 'Bauformen', id: 'kb-v', title: 'Monoblock, Huckepack und Split kurz erklärt', text: 'Die Kurzfassung zum Vergleichen. Ausführlich erklärt der Ratgeber die drei Bauformen.' })}
  <div data-reveal>${cmp(['', 'Huckepack', 'Monoblock', 'Split'], [
    ['Aufbau', 'steckerfertig, in die Zellenwand eingehängt', 'kompakt, geschlossener Kältekreis ab Werk', 'Verflüssigungssatz außen, Verdampfer in der Zelle'],
    ['Abwärme', 'in den Aufstellraum', 'in den Aufstellraum', 'am Standort des Verflüssigungssatzes'],
    ['Installation', 'gering, keine Kältemittelleitungen vor Ort', 'gering, keine Kältemittelleitungen vor Ort', 'höher, Leitungen nur durch Fachpersonal'],
    ['Typisch für', 'kleinere und mittlere Zellen', 'kleinere und mittlere Zellen', 'viel Kältebedarf, warme Räume, Kühlhäuser'],
  ], { label: 'Vergleich der Aggregat-Bauformen' })}</div>
  <div class="mt-l">${annahmen([
    'Für Split spricht: ein kleiner, warmer oder schlecht belüfteter Aufstellraum, ein leiser Aufstellort, großer Kältebedarf.',
    'Für ein steckerfertiges Gerät spricht: eine kleinere oder mittlere Zelle, ein gut belüfteter Raum, der Wunsch nach einfacher Installation.',
    'Widersprechen sich die Antworten, nennt der Berater beide Seiten und empfiehlt das Gespräch.',
    'Grundlage sind ausschließlich die Aussagen unserer Seiten <a href="/kaelteaggregate/">Kälteaggregate</a> und <a href="/ratgeber/monoblock-oder-split/">Monoblock oder Split?</a>',
  ], [
    'Ein Aggregat, eine Kälteleistung oder ein Kältemittel auswählen. Das Volumen allein reicht dafür nicht.',
    'Zwischen Huckepack und Monoblock entscheiden. Das hängt von Zelle und Einbausituation ab.',
    'Stromanschluss, Kondensatableitung und Leitungswege prüfen.',
    'Die Auslegung im Angebot ersetzen.',
  ])}</div>
</div></section>
<section class="sec" aria-labelledby="kb-f"><div class="container container--narrow">
  ${secHead({ eyebrow: 'Fragen', id: 'kb-f', title: 'Häufige Fragen zur Bauform', stack: true })}
  ${faq([
    { q: 'Nennt der Berater ein konkretes Aggregat?', a: 'Nein. Er zeigt eine Tendenz zur Bauform. Das passende Aggregat nennen wir im schriftlichen Angebot, nachdem Maße, Solltemperatur, Ware, Türöffnungen und Aufstellort bekannt sind.' },
    { q: 'Was ist der Unterschied zwischen Huckepack und Monoblock?', a: 'Beide sind steckerfertig und kommen ohne Kältemittelleitungen vor Ort aus. Das Huckepack-Gerät wird in die Zellenwand eingehängt, der Monoblock ist ein kompaktes Gerät mit werkseitig gefülltem, geschlossenem Kältekreis. Bei beiden bleibt die Abwärme im Aufstellraum.' },
    { q: 'Ist die Kältetechnik im Richtpreis des Konfigurators enthalten?', a: 'Nein. Im Richtpreis stecken Paneele und Tür. Für die Kältetechnik erhalten Sie ein eigenes Angebot.' },
  ])}
</div></section>
<section class="sec--sm"><div class="container">${related([
    { href: '/ratgeber/monoblock-oder-split/', tag: 'Ratgeber', title: 'Monoblock, Huckepack oder Split?', text: 'Die Bauformen ausführlich, mit F-Gase-Verordnung.' },
    { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Unser Angebot für Kühl- und Tiefkühlzellen.' },
    { href: '/rechner/kuehlzelle-stromverbrauch/', tag: 'Planungshilfe', title: 'Wärmestrom und Stromkosten', text: 'Schätzwerte mit offenen Annahmen.' },
  ])}</div></section>
${ctaBand({ lead: 'secondary', secondaryHref: '/kontakt.html?projekt=aggregat#anfrage' })}`,
};

/* ================================================================== Übersicht */
export const WERKZEUGE = [
  { p: groessenfinder, ic: 'ruler-dimension-line', name: 'Größenfinder', text: 'Aus Regalmetern oder Europaletten das Innen- und Außenmaß berechnen und in den Konfigurator übernehmen.', kann: 'Rechnet: Geometrie aus Ihren Maßen', kurz: 'Maße aus Regalmetern oder Paletten' },
  { p: paneelberater, ic: 'layers', name: 'Paneelstärken-Berater', text: 'Solltemperatur und Umgebung eingeben, übliche Stärken sehen und 80, 100 und 120 mm vergleichen.', kann: 'Rechnet: Wärmestrom je m² aus typischen Richtwerten', kurz: '80, 100 oder 120 mm einordnen' },
  { p: stromrechner, ic: 'zap', name: 'Stromverbrauchsrechner', text: 'Wärmestrom durch die Hülle abschätzen und Stromkosten aus den Daten Ihres Aggregats berechnen.', kann: 'Schätzwert, alle Annahmen sichtbar', kurz: 'Wärmestrom und Stromkosten schätzen' },
  { p: kaelteberater, ic: 'fan', name: 'Kältetechnik-Berater', text: 'Vier Fragen zu Aufstellort, Abwärme, Geräusch und Kältebedarf: Monoblock, Huckepack oder Split?', kann: 'Zeigt eine Tendenz, wählt kein Gerät', kurz: 'Monoblock, Huckepack oder Split' },
];
const hub = {
  path: '/rechner/',
  title: 'Rechner und Berater für die Kühlzellen-Planung | Europaneel',
  description: 'Vier Planungshilfen für Kühlzellen: Größenfinder, Paneelstärken-Berater, Stromverbrauchsrechner und Kältetechnik-Berater. Kostenlos, ohne Registrierung.',
  updated: UPD, pageType: 'CollectionPage', crumbs: BASIS, ogPhoto: 'kuehlanlage-mehrzellig-montage',
  render: () => `${pageHero({ eyebrow: 'Planungshilfen', title: 'Rechner und Berater für die Kühlzellen-Planung', lead: 'Vier Werkzeuge für die Fragen vor der Anfrage: Wie groß, welche Paneelstärke, welche Kältetechnik und was fließt an Wärme durch die Hülle. Alle rechnen im Browser, ohne Registrierung, mit offenen Annahmen.', ctas: false,
    aside: `<nav class="tool-quick" aria-label="Die vier Planungshilfen"><ul>${WERKZEUGE.map((w) => `<li><a href="${w.p.path}"><span class="tool-quick__ic">${icon(w.ic)}</span><span><b>${w.name}</b><small>${w.kurz}</small></span>${icon('arrow-right')}</a></li>`).join('')}</ul></nav>`,
    after: `<p class="tool-quick__cta">${linkArrow('Direkt zum Kühlzellen-Konfigurator', '/kalkulator.html')}</p>` })}
<section class="sec" aria-labelledby="rh-t"><div class="container">
  ${secHead({ eyebrow: 'Übersicht', id: 'rh-t', title: 'Vier Planungshilfen', text: 'Jedes Werkzeug sagt dazu, worauf es beruht und was es nicht kann. Preise sehen Sie im Konfigurator, verbindlich ist das schriftliche Angebot.' })}
  <div class="tool-cards">${WERKZEUGE.map((w, i) => `<a class="card card--link tool-card" href="${w.p.path}" data-reveal${i % 2 ? ' data-reveal-d="1"' : ''}><span class="card__icon">${icon(w.ic)}</span><h3>${w.name}</h3><p>${w.text}</p><p class="tool-card__kann">${w.kann}</p><span class="link-arrow">Öffnen${icon('arrow-right')}</span></a>`).join('')}</div>
</div></section>
<section class="sec sec--surface" aria-labelledby="rh-g"><div class="container container--narrow">
  ${secHead({ eyebrow: 'Grundsätze', id: 'rh-g', title: 'Was diese Werkzeuge leisten und was nicht', stack: true })}
  <ul class="checks" data-reveal>
    <li>${icon('circle-check')}<span>Sie rechnen nur mit Ihren Eingaben und mit typischen Richtwerten, die als Annahme gekennzeichnet sind. Herstellerwerte ersetzen sie nicht.</span></li>
    <li>${icon('circle-check')}<span>Jedes Ergebnis ist als rechnerischer Wert, Schätzwert oder Tendenz gekennzeichnet.</span></li>
    <li>${icon('circle-check')}<span>Es werden keine Daten übertragen oder gespeichert.</span></li>
    <li>${icon('circle-check')}<span>Sie ersetzen weder das Aufmaß noch die Auslegung der Kältetechnik noch das schriftliche Angebot.</span></li>
  </ul>
</div></section>
<section class="sec--sm"><div class="container">${related([
    { href: '/kalkulator.html', tag: 'Konfigurator', title: 'Kühlzellen-Konfigurator', text: '3D-Ansicht, Grundriss und Netto-Richtpreis.' },
    { href: '/ratgeber/', tag: 'Wissen', title: 'Ratgeber', text: 'Kosten, Paneelstärke, Türen, Kältetechnik.' },
    { href: '/kuehlzellen-montage/', tag: 'Service', title: 'Planung & Montage', text: 'Aufmaß, Lieferung und Aufbau.' },
  ])}</div></section>
${ctaBand()}`,
};

export default [hub, groessenfinder, paneelberater, stromrechner, kaelteberater];
