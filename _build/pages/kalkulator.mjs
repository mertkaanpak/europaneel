// Kühlzellen-Konfigurator 2.0 (URL bleibt /kalkulator.html).
// Oberfläche: _build/src/konfigurator/app.js → assets/js/konfig/app.js. Preise: nur assets/js/calc.js (Preiskern).
// Formular: unveränderte Infrastruktur (formsubmit.co → info@), bisherige Feldnamen bleiben erhalten, neue kommen dazu.
import { icon, secHead, faq, related, heroCrumbs, btn } from '../lib.mjs';
import { SITE } from '../site.config.mjs';
import { ARTEN, GROSSPROJEKT, ZELLTYPEN, BEISPIELE, NUTZUNG, PANEELE, WAENDE, KAELTE, AUFSTELLORT, STROM, OEFFNUNG, ZUBEHOER, LIEFERUNG, SCHRITTE } from '../src/konfigurator/katalog.js';

const f = (id, label, input, req = true) => `<div class="field"><label for="${id}">${label}${req ? ' <span class="req" aria-hidden="true">*</span>' : ''}</label>${input}${req ? `<span class="err">Bitte ausfüllen.</span>` : ''}</div>`;
const i = (id, name, type, ac, extra = '') => `<input class="input" id="${id}" name="${name}" type="${type}" required aria-required="true" autocomplete="${ac}"${extra}>`;
const opts = (list) => list.map((o) => `<option value="${o.id}">${o.label}</option>`).join('');
const karte = (name, o, extra = '') => `<label class="kopt"><input type="radio" name="${name}" value="${o.id}"${extra}><span class="kopt__body">${o.icon ? icon(o.icon) : ''}<b>${o.label}</b><small>${o.sub}</small></span></label>`;
const seg = (name, list) => list.map((o) => `<label class="kseg"><input type="radio" name="${name}" value="${o.id}"><span>${o.label}</span></label>`).join('');
const mass = (k, label) => `<div class="kfeld"><label for="k-${k}">${label} <span class="unit">außen, in m</span></label>
  <div class="kmass"><button type="button" class="kmass__b" data-plus="${k}" data-w="-0.1" aria-label="${label} um 10 cm verringern">${icon('minus')}</button><input class="input tnum" id="k-${k}" name="${k}" type="text" inputmode="decimal" autocomplete="off" aria-describedby="k-${k}-e" value=""><button type="button" class="kmass__b" data-plus="${k}" data-w="0.1" aria-label="${label} um 10 cm vergrößern">${icon('plus')}</button></div>
  <input class="krange" type="range" name="${k}" min="0.5" max="12" step="0.1" aria-label="${label} mit Schieberegler einstellen" tabindex="-1">
  <p class="kfeld__err" id="k-${k}-e" data-err="${k}" role="alert" hidden></p></div>`;
const kopf = (id, sub) => { const s = SCHRITTE.find((x) => x.id === id); return `<header class="kstepkopf"><p class="kstepkopf__nr">Schritt</p><h2 id="ks-${id}">${s.titel}</h2><p>${sub}</p></header>`; };
const zellen = () => '<div data-zellen hidden></div>';
const lieferKarten = (list, name = 'liefer') => list.map((l) => karte(name, l)).join('');

export default {
  path: '/kalkulator.html',
  title: 'Kühlzellen-Konfigurator & Kalkulator mit Preis | Europaneel',
  description: 'Kühlzelle in 3D konfigurieren und Netto-Richtpreis sofort sehen, ohne Registrierung: Maße, Boden, Tür und Kältetechnik wählen, als PDF sichern, anfragen.',
  updated: '2026-12-12',
  pageType: 'WebPage',
  crumbs: [['Kühlzellen-Konfigurator', '/kalkulator.html']],
  css: ['calc.css'],
  js: ['calc.js'],
  modules: ['konfig/app.js'],
  noWa: true,
  bodyClass: 'page-calc',
  render() {
    return `<section class="kfg-head" aria-labelledby="page-t">
  ${heroCrumbs()}
  <div class="kfg-wrap kfg-head__in">
    <div><p class="eyebrow">Online-Konfigurator · ohne Registrierung</p>
    <h1 id="page-t">Kühlzellen-Konfigurator</h1></div>
    <p class="kfg-head__lead">Planen Sie Kühlzelle, Tiefkühlzelle oder mehrzellige Anlage in 3D. Der Kalkulator zeigt sofort den Netto-Richtpreis für Paneele und Tür. Am Ende senden Sie die Konfiguration als Anfrage oder sichern sie als PDF.</p>
  </div>
</section>

<section class="kfg" id="konfigurator" aria-label="Kühlzellen-Konfigurator" data-kfg>
  <noscript><div class="kfg-wrap"><p class="khint khint--warnung">Der Konfigurator benötigt JavaScript. Sie erreichen uns auch direkt: <a href="/kontakt.html">Projekt anfragen</a> oder telefonisch unter <a href="${SITE.phone.href}">${SITE.phone.display}</a>.</p></div></noscript>
  <div class="kfg-wrap kfg-js">
    <div class="kfg__top">
      <nav class="kfg__steps" aria-label="Schritte des Konfigurators"><ol>
        ${SCHRITTE.map((s, n) => `<li${s.modi.includes('zelle') ? '' : ' hidden'}><button type="button" class="kstep${n === 0 ? ' is-aktiv' : ''}" data-schritt="${s.id}"><span class="kstep__n">${n + 1}</span><span class="kstep__l">${s.label}</span></button></li>`).join('')}
      </ol><div class="kfg__fort" aria-hidden="true"><i></i></div><p class="kfg__jetzt" aria-hidden="true" data-text="schrittJetzt">Schritt 1 von ${SCHRITTE.filter((s) => s.modi.includes('zelle')).length}: ${SCHRITTE[0].label}</p></nav>
      <div class="kfg__tools">
        <button type="button" class="ktool" data-akt="link" aria-label="Link kopieren">${icon('link')}<span>Link kopieren</span></button>
        <button type="button" class="ktool" data-akt="reset" aria-label="Zurücksetzen">${icon('rotate-ccw')}<span>Zurücksetzen</span></button>
      </div>
    </div>

    <div class="kfg__main">
      <div class="kfg__stage">
        <div class="kfg__viz">
          <div class="kfg__tabs" role="tablist" aria-label="Darstellung">
            <button type="button" role="tab" class="ktab is-aktiv" data-ansicht="3d" aria-selected="true" aria-controls="kv-3d" id="kt-3d">${icon('box')}3D-Ansicht</button>
            <button type="button" role="tab" class="ktab" data-ansicht="plan" aria-selected="false" aria-controls="kv-plan" id="kt-plan" tabindex="-1">${icon('scan-line')}Grundriss</button>
          </div>
          <div class="kview" id="kv-3d" role="tabpanel" aria-labelledby="kt-3d" data-view="3d" data-modus="laedt">
            <div class="kview__canvas" data-canvas></div>
            <div class="kview__iso" data-iso></div>
            <p class="kview__status" data-status-laedt>3D-Ansicht wird geladen …</p>
            <p class="kview__status kview__status--btn" data-status-wartet><button type="button" class="btn btn--dark btn--sm" data-akt="lade3d">3D-Ansicht laden</button></p>
            <div class="kview__zoom" data-nur3d><button type="button" class="kzoom" data-zoom="in" aria-label="Vergrößern">${icon('plus')}</button><button type="button" class="kzoom" data-zoom="out" aria-label="Verkleinern">${icon('minus')}</button></div>
            <div class="kview__bar" role="toolbar" aria-label="Ansicht steuern">
              <div class="kview__grp" data-nur3d>
                <button type="button" class="kchip" data-kamera="iso" aria-pressed="true">Perspektive</button>
                <button type="button" class="kchip" data-kamera="front" aria-pressed="false">Front</button>
                <button type="button" class="kchip" data-kamera="oben" aria-pressed="false">Von oben</button>
                <button type="button" class="kchip" data-kamera="innen" aria-pressed="false">Innen</button>
              </div>
              <div class="kview__grp">
                <button type="button" class="kchip" data-schalter="masse" aria-pressed="true">Maße</button>
                <button type="button" class="kchip" data-schalter="tuerOffen" aria-pressed="false" data-nur3d>Tür öffnen</button>
                <button type="button" class="kchip" data-schalter="transparent" aria-pressed="false" data-nur3d>Transparent</button>
                <button type="button" class="kchip" data-schalter="schnitt" aria-pressed="false" data-nur3d>Schnitt</button>
                <button type="button" class="kchip" data-schalter="explosion" aria-pressed="false" data-nur3d>Explosion</button>
              </div>
            </div>
          </div>
          <div class="kview kview--plan" id="kv-plan" role="tabpanel" aria-labelledby="kt-plan" data-view="plan" hidden>
            <div class="kview__plan" data-plan></div>
            <p class="kview__tipp">${icon('move-horizontal')}<span>Tür am roten Punkt verschieben. Mit der Tastatur: Punkt anwählen, dann Pfeiltasten.<span data-wenn="multi=true"> Zelle anklicken, um sie zu bearbeiten.</span></span></p>
          </div>
        </div>
        <dl class="kfg__stats">
          <div><dt data-text="aussenLabel">Außenmaße L × B × H</dt><dd class="tnum" data-text="aussen">–</dd></div>
          <div><dt>Grundfläche</dt><dd class="tnum" data-text="flaeche">–</dd></div>
          <div><dt>Volumen außen</dt><dd class="tnum" data-text="volumen">–</dd></div>
          <div><dt data-text="innenStatLabel">Innenmaße rechnerisch</dt><dd class="tnum" data-text="innenStat">–</dd></div>
        </dl>
        <p class="kfg__disc">Visualisierung zur Orientierung, keine Fertigungszeichnung. Fugenbild, Zargen und Aggregate sind schematisch dargestellt.</p>
      </div>

      <div class="kfg__panel">
        <p class="sr-only" aria-live="polite" data-live></p>
        <div class="ktoast" data-toast role="status" hidden></div>
        <span data-ic-trash hidden>${icon('trash-2')}</span>

        <section class="kstepsec" data-step="einsatz" aria-labelledby="ks-einsatz">
          ${kopf('einsatz', 'Wählen Sie, was Sie planen möchten. Alle Angaben können Sie später ändern.')}
          <fieldset class="kgrp"><legend>Ich plane</legend><div class="kopts kopts--2">
            ${ARTEN.map((t) => karte('art', t)).join('')}
            <a class="kopt kopt--link" href="${GROSSPROJEKT.href}"><span class="kopt__body">${icon(GROSSPROJEKT.icon)}<b>${GROSSPROJEKT.label}</b><small>${GROSSPROJEKT.sub}</small><span class="kopt__go">Projekt anfragen${icon('arrow-right')}</span></span></a>
          </div></fieldset>
          <div class="kgrp" data-wenn="art=kombi|mehr"><p class="khint khint--info">Bei mehreren Zellen sehen Sie die Summe der Einzelzellen als Richtwert. Trennwände, gemeinsame Wände und Verbindungen kalkulieren wir im Angebot.</p></div>
          <div class="kgrp" data-wenn="art=paneele"><p class="khint khint--info">Sie stellen eine Bestellliste für Wand- und Dachpaneele zusammen (40 bis 120 mm). Die Preise nennen wir im Angebot. Mehr zu den Paneelen: <a href="/sandwichpaneele/">Sandwichpaneele</a>.</p></div>
          <div class="kgrp" data-wenn="modus=zelle"><p class="kgrp__t" id="kb-t">Mit einem Beispiel starten <span class="kgrp__opt">optional</span></p><div class="kbsp" role="group" aria-labelledby="kb-t">
            ${BEISPIELE.map((b) => `<button type="button" class="kbsp__b" data-beispiel="${b.id}"><b>${b.label}</b><small>${b.text}</small></button>`).join('')}
          </div></div>
          <div class="kgrp"><div class="kfeld"><label for="k-nutzung">Einsatzbereich <span class="kgrp__opt">optional</span></label><select class="select" id="k-nutzung" name="nutzung">${opts(NUTZUNG)}</select></div></div>
        </section>

        <section class="kstepsec" data-step="masse" aria-labelledby="ks-masse" hidden>
          ${kopf('masse', 'Sie geben Außenmaße ein. Die Höhe wählen Sie aus den verfügbaren Paneelhöhen.')}
          ${zellen()}
          <div class="kzbox">
            <p class="kzbox__t" data-wenn="multi=true"><b data-text="zelleName"></b><button type="button" class="klink" data-akt="zelle-weg" data-wenn="kannWeg=true">Zelle entfernen</button></p>
            <fieldset class="kgrp" data-wenn="mehr=true"><legend>Kühlart dieser Zelle</legend><div class="ksegs">${seg('ztyp', ZELLTYPEN)}</div></fieldset>
            <fieldset class="kgrp"><legend>Boden</legend><div class="kopts kopts--2">
              <label class="kopt"><input type="radio" name="boden" value="1"><span class="kopt__body">${icon('layers')}<b>Mit Boden</b><small>Isoliertes Bodenelement mit Siebdruckplatte</small></span></label>
              <label class="kopt"><input type="radio" name="boden" value="0"><span class="kopt__body">${icon('move-horizontal')}<b>Ohne Boden</b><small>Aufstellung auf vorhandenem Boden, ebenerdiger Zugang</small></span></label>
            </div><p class="kfeld__hint" data-wenn="tk=true">Im Tiefkühlbereich ist der isolierte Boden immer dabei.</p></fieldset>
            <div class="kgrp kgrp--2">${mass('L', 'Länge')}${mass('B', 'Breite')}</div>
            <div class="kgrp"><div class="kfeld kfeld--kurz"><label for="k-temp">Gewünschte Temperatur <span class="kgrp__opt">optional</span></label><div class="keinheit"><input class="input tnum" id="k-temp" name="temp" type="text" inputmode="text" maxlength="6" placeholder="z. B. +4" autocomplete="off" aria-describedby="k-temp-h"><span>°C</span></div><p class="kfeld__hint" id="k-temp-h">Fließt in die Auslegung der Kältetechnik ein und ändert den Richtpreis nicht.</p></div></div>
          </div>
          <fieldset class="kgrp"><legend>Höhe <span class="unit">außen, in m</span> <span class="kgrp__opt" data-wenn="multi=true">gilt für alle Zellen</span></legend><div class="ksegs ksegs--wrap" data-hoehen></div><p class="kfeld__hint" data-text="hoeheHinweis" data-wenn="gemischt=true"></p></fieldset>
          <fieldset class="kgrp"><legend>Paneelstärke <span class="kgrp__opt">Richtpreis gilt für 100 mm</span></legend><div class="ksegs ksegs--wrap">${seg('paneel', PANEELE)}</div>
            <p class="khint khint--info" data-wenn="paneel=100" data-paneel-hinweis>Richtpreis nach bestehender Berechnung (Paneelstärke 100 mm).</p>
            <p class="khint khint--info" data-wenn="paneel=80|120" data-paneel-hinweis>Der Richtpreis bezieht sich auf 100 mm. Für 80 mm bzw. 120 mm kann sich der Preis ändern, Angebot nach Prüfung.</p>
            <p class="khint khint--info" data-wenn="paneel=auto" data-paneel-hinweis>Der Richtpreis bezieht sich auf 100 mm Paneelstärke. Welche Stärke zu Ihrer Zelle passt, klären wir im Angebot.</p>
            <div class="khint khint--warnung ksonder" data-wenn="tk80=true" hidden><p><b>Sonderfall: 80 mm im Tiefkühlbereich.</b> Für den Tiefkühlbereich sind in der Regel dickere Paneele als 80 mm nötig. Ob 80 mm für Ihre Temperatur und Ihren Aufstellort infrage kommen, muss im Angebot geprüft werden. Der Richtpreis ändert sich dadurch nicht.</p>
              <label class="kcheck"><input type="checkbox" name="tk80ok"><span>Bitte im Angebot prüfen lassen</span></label></div>
            <p class="kfeld__hint">Die Auswahl verändert die Berechnung nicht. Welche Stärke passt, hängt von Temperatur und Umgebung ab. <a href="/ratgeber/paneelstaerke-kuehlzelle/" target="_blank" rel="noopener">Ratgeber Paneelstärke</a></p></fieldset>
          <dl class="kinfo">
            <div><dt>Innenmaße rechnerisch</dt><dd class="tnum" data-text="innen"></dd></div>
            <div><dt>Innenvolumen</dt><dd class="tnum" data-text="innenVol"></dd></div>
            <div><dt>Paneelstärke</dt><dd class="tnum" data-text="paneelMm"></dd></div>
          </dl>
          <p class="kfeld__hint">Innenmaß = Außenmaß minus Paneelstärke je Seite. Unverbindlich, die genauen Maße klären wir beim Aufmaß.</p>
          <div data-hinweise="masse"></div>
        </section>

        <section class="kstepsec" data-step="tuer" aria-labelledby="ks-tuer" hidden>
          ${kopf('tuer', 'Drehtüren haben einen festen Aufpreis, Schiebetüren bieten wir auf Anfrage an. Alle Türen sind auch für den Tiefkühlbereich lieferbar.')}
          ${zellen()}
          <div class="kzbox">
            <p class="kzbox__t" data-wenn="multi=true"><b data-text="zelleName"></b></p>
            <fieldset class="kgrp"><legend>Türart</legend><div class="ksegs">
              <label class="kseg"><input type="radio" name="tuerArt" value="dreh"><span>Drehtür</span></label>
              <label class="kseg"><input type="radio" name="tuerArt" value="schiebe"><span>Schiebetür</span></label>
              <label class="kseg"><input type="radio" name="tuerArt" value="keine"><span>Keine Tür</span></label>
            </div></fieldset>
            <fieldset class="kgrp" data-wenn="tuerArt=dreh"><legend>Türgröße</legend><div class="kopts kopts--liste" data-tuerliste></div></fieldset>
            <div class="kgrp" data-wenn="tuerArt=schiebe"><p class="khint khint--info">Schiebetüren gibt es in vielen Formaten, zum Beispiel für Rollwagen und Paletten. Größe und Preis klären wir im Angebot. <a href="/kuehlhaustueren/" target="_blank" rel="noopener">Verfügbare Formate ansehen</a></p></div>
            <div data-wenn="hatTuer=true">
              <fieldset class="kgrp"><legend>Wand</legend><div class="ksegs">${seg('tuerWand', WAENDE)}</div></fieldset>
              <div class="kgrp"><div class="kfeld"><label for="k-tp">Position auf der Wand</label><input class="krange krange--frei" id="k-tp" type="range" name="tuerPos" min="0" max="100" step="1"><p class="kfeld__hint tnum">Türmitte <span data-text="tuerMitte"></span> (von außen gesehen). Im Grundriss können Sie die Tür auch direkt verschieben.</p></div></div>
              <fieldset class="kgrp"><legend data-text="anschlagTitel">Türanschlag</legend><div class="ksegs"><label class="kseg"><input type="radio" name="anschlag" value="l"><span>Links</span></label><label class="kseg"><input type="radio" name="anschlag" value="r"><span>Rechts</span></label></div></fieldset>
            </div>
            <div data-hinweise="tuer"></div>
          </div>
          <div class="kgrp"><div class="kfeld kfeld--kurz"><label for="k-weitere">Weitere Türen <span class="kgrp__opt">Auf Anfrage</span></label><select class="select" id="k-weitere" name="weitere"><option value="0">Keine weitere Tür</option><option value="1">1 weitere Tür</option><option value="2">2 weitere Türen</option><option value="3">3 weitere Türen</option></select></div></div>
          <p class="kfeld__hint">Position und Anschlag sind Angaben für das Angebot. Die genaue Lage legen wir beim Aufmaß fest.</p>
        </section>

        <section class="kstepsec" data-step="technik" aria-labelledby="ks-technik" hidden>
          ${kopf('technik', 'Kältetechnik, Zubehör und Lieferung kalkulieren wir im Angebot. Ihre Angaben helfen uns bei der Auslegung und ändern den Richtpreis nicht.')}
          <fieldset class="kgrp"><legend>Kältetechnik <span class="kgrp__opt">Auf Anfrage</span></legend><div class="kopts kopts--liste">${KAELTE.map((k) => karte('kaelte', k)).join('')}</div>
            <p class="kfeld__hint">Welches Aggregat passt, hängt von Volumen, Temperatur, Ware und Aufstellort ab. Wir legen es im Angebot aus. <a href="/kaelteaggregate/" target="_blank" rel="noopener">Bauformen im Vergleich</a></p></fieldset>
          <div class="kgrp kgrp--3" data-wenn="kaelte=beratung|huckepack|monoblock|split">
            <div class="kfeld"><label for="k-ort">Aufstellort der Anlage</label><select class="select" id="k-ort" name="ort">${opts(AUFSTELLORT)}</select></div>
            <div class="kfeld"><label for="k-strom">Strom vor Ort</label><select class="select" id="k-strom" name="strom">${opts(STROM)}</select></div>
            <div class="kfeld"><label for="k-oeff">Türöffnungen</label><select class="select" id="k-oeff" name="oeffnung">${opts(OEFFNUNG)}</select></div>
          </div>
          <fieldset class="kgrp"><legend>Zubehör <span class="kgrp__opt">Preis auf Anfrage</span></legend><div class="kopts kopts--2">
            ${ZUBEHOER.map((z) => `<label class="kopt kopt--check"><input type="checkbox" name="zub" value="${z.id}"><span class="kopt__body">${icon(z.icon)}<b>${z.label}</b><small>${z.sub}</small></span></label>`).join('')}
          </div></fieldset>
          <div data-hinweise="technik"></div>
          <fieldset class="kgrp"><legend>Lieferung und Montage</legend><div class="kopts kopts--liste">${lieferKarten(LIEFERUNG)}</div></fieldset>
        </section>

        <section class="kstepsec" data-step="paneele" aria-labelledby="ks-paneele" hidden>
          ${kopf('paneele', 'Tragen Sie je Position Typ, Stärke, Länge und Stückzahl ein. Die laufenden Meter rechnen wir sofort aus.')}
          <div class="kpl" data-pl>
            <table class="kpl__t"><caption class="sr-only">Paneel-Bestellliste</caption>
              <thead><tr><th scope="col">Pos.</th><th scope="col">Typ</th><th scope="col">Stärke</th><th scope="col">Länge in m</th><th scope="col">Stück</th><th scope="col" class="kpl__sum">Summe lfm</th><th scope="col"><span class="sr-only">Löschen</span></th></tr></thead>
              <tbody></tbody>
              <tfoot><tr><th scope="row" colspan="4">Summe</th><td class="tnum" data-l="Stück gesamt" data-pl-stueck>0</td><td class="kpl__sum tnum" data-l="Laufende Meter gesamt" data-pl-lfm>0</td><td></td></tr></tfoot>
            </table>
          </div>
          <div class="kpl__foot"><button type="button" class="btn btn--outline btn--sm" data-akt="pl-neu">${icon('plus')}Position hinzufügen</button><p class="kfeld__hint">lfm = laufende Meter (Länge × Stück). Preise nennen wir im Angebot.</p></div>
          <div data-hinweise="paneele"></div>
          <fieldset class="kgrp"><legend>Lieferung</legend><div class="kopts kopts--2">${lieferKarten(LIEFERUNG.filter((l) => l.id !== 'montage'), 'lieferPl')}</div></fieldset>
          <p class="kfeld__hint">Wand- und Dachpaneele im Überblick: <a href="/sandwichpaneele/" target="_blank" rel="noopener">Sandwichpaneele von Europaneel</a></p>
        </section>

        <section class="kstepsec" data-step="abschluss" aria-labelledby="ks-abschluss" hidden>
          ${kopf('abschluss', 'Prüfen Sie Ihre Angaben. Danach senden Sie die Anfrage oder sichern die Konfiguration als PDF.')}
          <div data-hinweise="alle"></div>
          <div class="kuebersicht" data-uebersicht></div>
          <section class="ksum ksum--preis"><header><h3>Preisübersicht</h3></header><dl class="kposl" data-positionen></dl>
            <p class="kfeld__hint">Der Richtpreis ist eine unverbindliche Orientierung und kein Angebot. Er wird in Ihrem Browser berechnet. Verbindlich ist das schriftliche Angebot, in dem wir alle Positionen prüfen.</p></section>
          <div class="kaktionen">
            <button type="button" class="btn btn--primary btn--block" data-akt="anfrage">${icon('send')}Angebot anfordern</button>
            <div class="kaktionen__row">
              <button type="button" class="btn btn--outline" data-akt="pdf">${icon('download')}PDF herunterladen</button>
              <button type="button" class="btn btn--outline" data-akt="link">${icon('link')}Link kopieren</button>
              <button type="button" class="btn btn--outline" data-akt="drucken">${icon('printer')}Drucken</button>
            </div>
          </div>
        </section>
      </div>
    </div>
  </div>

  <div class="kfg__price kfg-js" role="region" aria-label="Richtpreis und Navigation">
    <div class="kfg-wrap kfg__price-in">
      <div class="kpreis"><span class="kpreis__l"><span data-preis-label>Richtpreis</span> <small data-text="schrittNr"></small></span><b class="kpreis__w tnum" data-preis>–</b><span class="kpreis__n" data-preis-note>netto, zzgl. MwSt.</span></div>
      <button type="button" class="kpreis__d" data-akt="details" aria-label="Preisdetails">${icon('list-checks')}<span>Preisdetails</span></button>
      <div class="kfg__nav">
        <button type="button" class="btn btn--ghost-light" data-akt="zurueck" hidden>${icon('chevron-left')}<span>Zurück</span></button>
        <button type="button" class="btn btn--primary" data-akt="weiter"><span data-weiter-label>Weiter</span><span class="kweiter-kurz">Weiter</span>${icon('arrow-right')}</button>
        <button type="button" class="btn btn--primary" data-akt="anfrage" hidden>${icon('send')}<span class="kanfrage-lang">Angebot anfordern</span><span class="kanfrage-kurz">Anfragen</span></button>
      </div>
    </div>
  </div>

  <dialog class="dlg" id="kfgPreis" aria-labelledby="kp-t">
    <div class="dlg__head"><h2 id="kp-t">Preisübersicht</h2><button class="dlg__close" type="button" data-akt="schliessen" aria-label="Schließen">${icon('x')}</button></div>
    <div class="dlg__body">
      <dl class="kposl" data-positionen></dl>
      <div class="incl incl--calc mt-m">
        <div class="yes"><h3>Im Richtpreis enthalten</h3><ul><li>${icon('check')}Sandwichpaneele für Wände und Decke (Richtpreis für 100 mm Paneelstärke)</li><li>${icon('check')}Boden mit Siebdruckplatte, falls gewählt</li><li>${icon('check')}Gewählte Drehtür</li></ul></div>
        <div class="no"><h3>Separat im Angebot</h3><ul><li>${icon('minus')}Kältetechnik</li><li>${icon('minus')}Lieferung und Montage</li><li>${icon('minus')}Schiebetür und Zubehör</li><li>${icon('minus')}Paneelstärke 80 oder 120 mm: Preis kann sich ändern, Angebot nach Prüfung</li><li>${icon('minus')}Trennwände und Verbindungen bei mehreren Zellen</li></ul></div>
      </div>
      <p class="kfeld__hint mt-m">Alle Preise netto in Euro für Gewerbekunden, zzgl. gesetzlicher Mehrwertsteuer. Der Richtpreis wird in Ihrem Browser berechnet und ist kein verbindliches Angebot. Europaneel prüft jede Anfrage und erstellt ein schriftliches Angebot.</p>
    </div>
  </dialog>

  <dialog class="dlg" id="kfgAnfrage" aria-labelledby="req-t">
    <div class="dlg__head"><h2 id="req-t">Angebot anfordern</h2><button class="dlg__close" type="button" data-akt="schliessen" aria-label="Schließen">${icon('x')}</button></div>
    <div class="dlg__body">
      <p class="muted">Ihre Konfiguration wird vollständig übernommen. Bitte ergänzen Sie Ihre Kontaktdaten. Wir melden uns mit einem schriftlichen Angebot.</p>
      <div class="req-cfg"><p class="req-cfg__t">${icon('clipboard-check')}Konfiguration <b data-anfrage-nr></b></p><dl data-anfrage-kurz></dl></div>
      <form class="mt-m" id="kfgForm" action="https://formsubmit.co/${SITE.email}" method="POST" data-validate data-form="kalkulator" data-track-submit="quote_request">
        <input type="hidden" name="_subject" value="Neue Kalkulator-Anfrage (europaneel.de)">
        <input type="hidden" name="_next" value="${SITE.url}/danke.html">
        <input type="hidden" name="_captcha" value="false">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="Konfigurationsnummer">
        <input type="hidden" name="Konfiguration_Typ">
        <input type="hidden" name="Konfiguration_Masse">
        <input type="hidden" name="Konfiguration_Tuer">
        <input type="hidden" name="Kalkulierter_Preis">
        <input type="hidden" name="Service">
        <textarea name="Konfiguration_Details" hidden></textarea>
        <textarea name="Preisuebersicht" hidden></textarea>
        <textarea name="Paneel_Bestellliste" hidden></textarea>
        <input type="hidden" name="Konfiguration_Link">
        <input type="hidden" name="Quelle">
        <div class="honeypot" aria-hidden="true"><label for="hp-company">Company</label><input id="hp-company" type="text" name="_honey" tabindex="-1" autocomplete="off"></div>
        <div class="form-grid">
          ${f('r-firma', 'Firma', i('r-firma', 'Firma', 'text', 'organization'))}
          ${f('r-name', 'Ansprechpartner', i('r-name', 'Name', 'text', 'name'))}
          ${f('r-email', 'E-Mail', i('r-email', 'email', 'email', 'email'))}
          ${f('r-tel', 'Telefon', i('r-tel', 'Telefon', 'tel', 'tel'))}
          ${f('r-str', 'Straße und Hausnummer', i('r-str', 'Strasse', 'text', 'street-address'))}
          ${f('r-plz', 'PLZ', i('r-plz', 'PLZ', 'text', 'postal-code', ' inputmode="numeric"'))}
          ${f('r-ort', 'Ort', i('r-ort', 'Ort', 'text', 'address-level2'))}
          ${f('r-land', 'Land', i('r-land', 'Land', 'text', 'country-name', ' value="Deutschland"'))}
          <div class="field full"><label for="r-termin">Wunschtermin</label><input class="input" id="r-termin" name="Wunschtermin" type="text" autocomplete="off" placeholder="z. B. KW 8 oder ab März"></div>
          <div class="field full"><label for="r-msg">Anmerkungen</label><textarea class="textarea" id="r-msg" name="Nachricht" rows="3" placeholder="z. B. Ware, Besonderheiten vor Ort, Einbringweg"></textarea></div>
        </div>
        <div class="form-foot">
          <p class="form-legal">Ihre Angaben verwenden wir zur Bearbeitung der Anfrage, siehe <a href="/datenschutz/">Datenschutzerklärung</a>.</p>
          <button class="btn btn--primary" type="submit">Kostenlos anfragen${icon('send')}</button>
        </div>
      </form>
    </div>
  </dialog>
  <p class="kfg-wrap calc-legal">© Europaneel GmbH, Kühlzellen-Konfigurator. Urheberrechtlich geschützt, Nutzung ausschließlich auf europaneel.de. Nachbau, Einbettung, automatisierte Abfragen und Verwendung für KI-Training sind untersagt.</p>
</section>

<section class="sec" aria-labelledby="how-t">
  <div class="container">
    ${secHead({ eyebrow: 'So funktioniert es', id: 'how-t', title: 'In wenigen Schritten zur geplanten Kühlzelle', text: 'Der Konfigurator führt Sie von der Kühlart bis zur fertigen Übersicht. Sie sehen jede Änderung sofort im 3D-Modell, im Grundriss und im Richtpreis.' })}
    <ol class="steps" data-reveal>
      <li><div><h3>Einsatz und Maße</h3><p>Kühlzelle, Tiefkühlzelle, Kombizelle oder mehrzellige Anlage wählen, Außenmaße eingeben, Boden und Paneelstärke festlegen.</p></div></li>
      <li><div><h3>Türen platzieren</h3><p>Türgröße wählen, Wand und Position bestimmen, Anschlag festlegen. Im Grundriss verschieben Sie die Tür direkt.</p></div></li>
      <li><div><h3>Technik und Zubehör</h3><p>Wünsche zu Kältetechnik, Zubehör und Lieferung angeben. Diese Positionen kalkulieren wir im Angebot.</p></div></li>
      <li><div><h3>Übersicht, PDF, Anfrage</h3><p>Konfiguration prüfen, als PDF sichern, per Link teilen oder direkt als Anfrage senden.</p></div></li>
    </ol>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="rp-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'Richtpreis', id: 'rp-t', title: 'Was der Richtpreis aussagt', stack: true, text: 'Der Konfigurator berechnet die Kosten der gedämmten Hülle aus Wandfläche, Decke und gegebenenfalls Boden, dazu die gewählte Drehtür. Er ersetzt kein Angebot, gibt Ihnen aber eine erste Größenordnung.' })}
      <div class="btn-row mt-m">${btn('Projekt direkt anfragen', '/kontakt.html', { variant: 'outline', icon: false })}</div></div>
    ${faq([
      { q: 'Welche Kosten kommen zum Richtpreis hinzu?', a: '<p>Kältetechnik, Lieferung, Montage, Schiebetüren und Zubehör kommen im Angebot hinzu. Der Richtpreis bezieht sich auf 100 mm Paneelstärke; für 80 mm bzw. 120 mm kann sich der Preis ändern. Wie sich die Gesamtkosten zusammensetzen, erklärt der Ratgeber <a href="/ratgeber/kuehlzelle-kosten/">Was kostet eine Kühlzelle?</a> Zu den laufenden Kosten lesen Sie <a href="/ratgeber/kuehlzelle-stromverbrauch/">Wie viel Strom braucht eine Kühlzelle?</a></p>' },
      { q: 'Ist der Richtpreis verbindlich?', a: 'Nein. Der Richtpreis wird in Ihrem Browser berechnet und dient der Orientierung. Verbindlich ist nur das schriftliche Angebot, für das wir Maße, Ausführung und Einbausituation prüfen.' },
      { q: 'Kann ich eine Kombizelle oder eine Anlage mit mehreren Zellen planen?', a: '<p>Ja. Wählen Sie „Kombizelle“ für einen Kühl- und einen Tiefkühlbereich oder „Mehrzellige Anlage“ für zwei bis vier Zellen in einer Reihe. Der Konfigurator zeigt die Summe der Einzelzellen als Richtwert. Trennwände, gemeinsame Wände und Verbindungen kalkulieren wir im Angebot. Größere Kühlhäuser planen wir persönlich, siehe <a href="/kuehlhausbau/">Kühlhausbau</a>.</p>' },
      { q: 'Warum gibt es nur bestimmte Höhen?', a: 'Die Höhen entsprechen den verfügbaren Paneelhöhen: ohne Boden 2,10 bis 4,60 m, mit Boden 2,20 bis 4,70 m in 50-cm-Schritten. Andere Maße sind auf Anfrage möglich.' },
      { q: 'Welche Paneelstärken kann ich wählen?', a: '<p>Für Kühlzellen stehen 80, 100 und 120 mm zur Wahl. Der Richtpreis bezieht sich auf 100 mm. Für 80 mm bzw. 120 mm bleibt die Berechnung im Konfigurator unverändert, der Preis kann sich aber ändern: Das Angebot erstellen wir nach Prüfung. Sandwichpaneele im Einzelverkauf gibt es als Wand- und Dachpaneel in 40, 60, 80, 100 und 120 mm: Dafür stellen Sie im Konfigurator eine <a href="/kalkulator.html?modus=paneele">Paneel-Bestellliste</a> zusammen.</p>' },
      { q: 'Kann ich eine Schiebetür wählen?', a: '<p>Ja. Wählen Sie im Schritt „Türen“ die Schiebetür, dann berücksichtigen wir sie im Angebot. Größe und Preis klären wir mit Ihnen. Die verfügbaren Formate finden Sie unter <a href="/kuehlhaustueren/">Kühlhaustüren</a>.</p>' },
      { q: 'Wie genau ist die 3D-Ansicht?', a: 'Die 3D-Ansicht und der Grundriss zeigen Ihre Maße, die Türposition und den Aufbau zur Orientierung. Sie sind keine Fertigungszeichnung. Details wie Fugenbild, Zargen und Aggregat sind schematisch dargestellt und werden beim Aufmaß festgelegt.' },
      { q: 'Werden meine Eingaben gespeichert?', a: 'Ihre Konfiguration wird nur in Ihrem eigenen Browser zwischengespeichert, damit Sie später weitermachen können. Über „Zurücksetzen“ löschen Sie diesen Zwischenstand. An uns wird nichts übertragen, bevor Sie das Anfrageformular absenden.' },
    ], { name: 'calcfaq' })}
  </div>
</section>

<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Aufbau, Boden, Tür und Temperatur.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Was im Minusbereich anders ist.' },
  { href: '/ratgeber/kuehlzelle-planen/', tag: 'Ratgeber', title: 'Kühlzelle planen', text: 'Checkliste vor dem Aufmaß.' },
])}</div></section>`;
  },
};
