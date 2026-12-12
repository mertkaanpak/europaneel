import { icon, fig, serviceHero, benefits, konfigBand, refTiles, feature, secHead, spec, cmp, points, checks, faq, related, ctaBand, note, linkArrow, chipRow, btn } from '../lib.mjs';

// Leistungsseite Sandwichpaneele (Kühlraumpaneele, Wand- und Dachpaneele im Einzelverkauf), Aufbau 3.1 wie /kuehlzellen/.
// Belegt: Einzelverkauf Wand- und Dachpaneele in 40, 60, 80, 100, 120 mm (Vorgabe 11.12.2026), Lager und Abholung in Bottrop.
// Nicht belegt und deshalb nicht genannt: Deckbreite, Preise, Lagerbestand je Stärke. Die Bestellliste rechnet nur laufende Meter.

// Schnittgrafik eines Sandwichpaneels: schematisch, nicht maßstäblich. Linien zeichnen sich beim Erreichen ein (CSS .draw).
const DRAWING = `<figure class="draw" data-reveal>
<svg viewBox="0 0 700 300" style="font-size:17px" role="img" aria-label="Schematischer Schnitt durch ein Sandwichpaneel: zwei Deckschichten aus beschichtetem Stahlblech, dazwischen der Dämmkern, am Rand der Nut-Feder-Stoß zum nächsten Paneel. Die Paneelstärke beträgt 40 bis 120 mm.">
<rect class="d-core" x="70" y="92" width="430" height="116"/>
<rect class="d-fill" x="500" y="92" width="58" height="116"/>
<path class="d-thin" d="M500 92v30h20v56h-20v30"/>
<path class="d-line" d="M70 88h488"/><path class="d-line" d="M70 92h488"/>
<path class="d-line" d="M70 208h488"/><path class="d-line" d="M70 212h488"/>
<path class="d-line" d="M70 88v124"/>
<path class="d-thin" d="M558 88v124" stroke-dasharray="5 5"/>
<path class="d-dim" d="M44 88v124M36 88h16M36 212h16"/>
<path class="d-thin" d="M160 88V46"/><path class="d-thin" d="M400 212v44"/><path class="d-thin" d="M520 150h56"/>
<text x="168" y="44" style="font-size:17px">Deckschicht: beschichtetes Stahlblech</text>
<text class="d-b" x="190" y="156" style="font-size:18px">Dämmkern PUR / PIR</text>
<text x="408" y="268" style="font-size:17px">Innenseite: glatt, abwaschbar</text>
<text x="584" y="144" style="font-size:17px">Nut-Feder-</text><text x="584" y="166" style="font-size:17px">Stoß</text>
<text class="d-r" x="24" y="242" style="font-size:17px">40 bis 120 mm</text>
<text class="d-r" x="24" y="72" style="font-size:17px">Paneelstärke</text>
</svg>
<figcaption><b>Abb. 02</b><span>Schematischer Schnitt, nicht maßstäblich.</span></figcaption></figure>`;

export default {
  path: '/sandwichpaneele/',
  title: 'Kühlraumpaneele: Sandwichpaneele ab Lager | Europaneel',
  description: 'Kühlraumpaneele für Kühlzellen und Kühlhäuser: Wand- und Dachpaneele in 40 bis 120 mm ab Lager Bottrop. Bestellliste online zusammenstellen.',
  updated: '2026-12-12',
  crumbs: [['Sandwichpaneele', '/sandwichpaneele/']],
  service: { name: 'Sandwichpaneele für Kühlräume', type: 'Lieferung von Sandwichpaneelen für Kühlzellen und Kühlhäuser' },
  ogPhoto: 'europaneel-lager-bottrop',
  render() {
    return `${serviceHero({
      eyebrow: 'Isolierpaneele · Kühlhauspaneele',
      title: 'Kühlraumpaneele: Sandwichpaneele für Kühlzellen und Kühlhäuser',
      lead: 'Sandwichpaneele sind das Grundmaterial jeder Kühlzelle: zwei beschichtete Deckschichten mit einem Dämmkern dazwischen. Wand- und Dachpaneele erhalten Sie bei uns auch einzeln, für Ihr Projekt mit Montage, zur Lieferung oder zur Abholung in Bottrop.',
      photo: 'europaneel-lager-bottrop', cap: 'Paneellager der Europaneel GmbH in Bottrop', pos: 'center 30%',
      primaryHref: '/kalkulator.html?modus=paneele', primaryLabel: 'Paneel-Bestellliste starten',
      secondaryHref: '/kontakt.html?projekt=paneele#anfrage',
      facts: [
        ['Einzelverkauf', 'Wandpaneele und Dachpaneele'],
        ['Stärken', '40, 60, 80, 100 und 120 mm'],
        ['Lager', 'Bottrop, Lieferung oder Abholung'],
        ['Oberflächen in Projekten', 'u. a. Weiß und Anthrazit'],
      ],
    })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Paneele vom Kühlraumbauer', text: 'Wir verbauen die Paneele selbst. Deshalb wissen wir, worauf es bei Stärke, Länge und Oberfläche ankommt.' })}
  ${benefits([
    ['warehouse', 'Ab Lager Bottrop', 'Viele Stärken, Formate und Oberflächen halten wir am Lager vor. Was aktuell verfügbar ist, nennen wir Ihnen mit dem Angebot.'],
    ['layers', 'Wand- und Dachpaneele', 'Im Einzelverkauf erhalten Sie Wandpaneele und Dachpaneele in fünf Stärken von 40 bis 120 mm.'],
    ['clipboard-list', 'Bestellliste online', 'Sie tragen je Position Typ, Stärke, Länge und Stückzahl ein. Die laufenden Meter rechnet die Liste sofort aus.'],
    ['truck', 'Lieferung oder Abholung', 'Wir liefern an Ihre Adresse, oder Sie holen die Paneele an unserem Lager am Rhein-Herne-Kanal ab.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="aufbau-t">
  <div class="container split split--center">
    <div data-reveal>
      <p class="eyebrow">Aufbau</p>
      <h2 id="aufbau-t">So ist ein Kühlhauspaneel aufgebaut</h2>
      <div class="prose mt-m">
        <p>Ein Sandwichpaneel verbindet zwei dünne Deckschichten, meist beschichtetes Stahlblech, über einen geschäumten Dämmkern zu einem steifen, leichten Bauteil. Die Dämmwirkung kommt fast vollständig aus dem Kern. Die Deckschichten liefern Stabilität und eine glatte, abwaschbare Oberfläche.</p>
        <p>An den Längsseiten greifen die Paneele über Nut und Feder ineinander und werden mit Verschlüssen zusammengezogen. So entsteht eine geschlossene Hülle mit wenigen Wärmebrücken, die sich auch wieder demontieren und erweitern lässt.</p>
      </div>
    </div>
    ${DRAWING}
  </div>
</section>

<section class="sec" aria-labelledby="sortiment-t"><div class="container">
  ${secHead({ eyebrow: 'Sortiment', id: 'sortiment-t', title: 'Wandpaneele und Dachpaneele im Einzelverkauf', text: 'Beide Typen gibt es in denselben fünf Stärken. Preise nennen wir im Angebot.' })}
  ${feature({ photo: 'kuehlzelle-anthrazit-schiebetuer', eyebrow: 'Wandpaneele', title: 'Wandpaneele für Kühlzellen, Kühlräume und Trennwände', tag: 'h3', id: 'wandpaneele', n: 3, cap: 'Wandpaneele in Anthrazit mit weißer Schiebetür',
    html: `<p>Wandpaneele bilden die senkrechte Hülle einer Kühlzelle und trennen Temperaturzonen innerhalb einer Anlage. Welche Stärke passt, hängt von Solltemperatur und Umgebung ab.</p>
    ${chipRow(['40 mm', '60 mm', '80 mm', '100 mm', '120 mm'], 'Stärken der Wandpaneele')}
    <div class="btn-row">${btn('Wandpaneele in die Bestellliste', '/kalkulator.html?modus=paneele', { variant: 'dark' })}</div>` })}
  ${feature({ photo: 'kuehlzellen-schiebetueren-halle', flip: true, eyebrow: 'Dachpaneele', title: 'Dachpaneele als oberer Abschluss', tag: 'h3', id: 'dachpaneele', pos: 'center 25%', n: 4, cap: 'Zwei Kühlzellen in einer Halle, oben mit Paneelen geschlossen',
    html: `<p>Dachpaneele schließen die Zelle nach oben. Auch sie erhalten Sie einzeln, in den Stärken 40 bis 120 mm. In der Bestellliste wählen Sie je Position zwischen Wandpaneel und Dachpaneel.</p>
    ${chipRow(['40 mm', '60 mm', '80 mm', '100 mm', '120 mm'], 'Stärken der Dachpaneele')}
    <p>Sie planen eine komplette Zelle? Für <a href="/kuehlzellen/">Kühlzellen</a> stehen 80, 100 und 120 mm zur Wahl. Der Richtpreis im Konfigurator bezieht sich auf 100 mm.</p>
    <div class="btn-row">${btn('Dachpaneele in die Bestellliste', '/kalkulator.html?modus=paneele', { variant: 'dark' })}</div>` })}
</div></section>

${konfigBand({
      title: 'Paneele als Bestellliste zusammenstellen.', href: '/kalkulator.html?modus=paneele', label: 'Paneel-Bestellliste starten',
      text: 'Tragen Sie je Position Typ, Stärke, Länge in Metern und Stückzahl ein. Die Liste zeigt die Summe der laufenden Meter als Tabelle. Sie senden sie als Anfrage oder speichern sie als PDF, wir melden uns mit dem Angebot.',
      facts: ['Wandpaneel oder Dachpaneel je Position', 'Stärken 40 bis 120 mm', 'Summe der laufenden Meter', 'Preise nennen wir im Angebot'],
      presetLabel: 'So geht es weiter',
      presets: [
        ['Paneel-Bestellliste', 'Positionen mit Länge und Stückzahl', '/kalkulator.html?modus=paneele'],
        ['Komplette Kühlzelle', 'Zelle mit Tür konfigurieren, Richtpreis sofort', '/kalkulator.html?typ=normal'],
        ['Individuelle Anfrage', 'Sondermaße, Oberflächen, große Mengen', '/kontakt.html?projekt=paneele#anfrage'],
      ],
    })}

<section class="sec" aria-labelledby="kern-t">
  <div class="container">
    ${secHead({ eyebrow: 'Technik: Dämmkern', id: 'kern-t', title: 'PUR, PIR oder Mineralwolle?', text: 'Der Kern bestimmt Dämmwirkung und Brandverhalten. Maßgeblich sind immer die Angaben im Datenblatt des konkreten Paneels.' })}
    <div data-reveal>${cmp(['Kern', 'Wärmeleitfähigkeit λ', 'Brandverhalten (Paneel)', 'Typischer Einsatz'], [
      ['PUR (Polyurethan)', 'ca. 0,022–0,025 W/(m·K)', 'je nach Produkt etwa Euroklasse E bis B', 'häufigster Kern für Kühl- und Tiefkühlzellen'],
      ['PIR (Polyisocyanurat)', 'etwas besser als PUR', 'bis B-s1,d0, verkohlt statt zu schmelzen', 'bei erhöhten Brandschutzanforderungen'],
      ['Mineralwolle', 'ca. 0,039 W/(m·K)', 'A2-s1,d0 (nichtbrennbar)', 'Brandabschnitte, Trennwände mit Feuerwiderstand'],
    ], { label: 'Vergleich der Dämmkerne', note: 'Typische Richtwerte je Dämmkern, kein Herstellerwert; je nach Produkt abweichend. Maßgeblich ist das Datenblatt des gelieferten Paneels. Für den gleichen U-Wert muss ein Mineralwollpaneel deutlich dicker sein als ein PUR- oder PIR-Paneel.' })}</div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="staerke-t">
  <div class="container split">
    <div data-reveal>
      <p class="eyebrow">Technik: Paneelstärke</p>
      <h2 id="staerke-t">Stärke und U-Wert</h2>
      <p class="lead mt-s">Je größer der Temperaturunterschied zwischen innen und außen, desto dicker das Paneel. Der U-Wert zeigt, wie viel Wärme pro Quadratmeter und Kelvin durch das Bauteil dringt. Kleiner ist besser.</p>
      <p class="mt-m">${linkArrow('Welche Stärke für welche Temperatur? Zum Ratgeber', '/ratgeber/paneelstaerke-kuehlzelle/')}</p>
      <p class="mt-s">${linkArrow('Stärken vergleichen: Paneelstärken-Berater', '/rechner/paneelstaerke/')}</p>
    </div>
    <div data-reveal data-reveal-d="1">${cmp(['Paneelstärke', 'U-Wert (typischer Richtwert)'], [
      ['80 mm', 'ca. 0,23–0,27 W/(m²·K)'],
      ['100 mm', 'ca. 0,18–0,22 W/(m²·K)'],
      ['120 mm', 'ca. 0,17–0,18 W/(m²·K)'],
      ['150 mm', 'ca. 0,12–0,15 W/(m²·K)'],
    ], { label: 'Paneelstärke und U-Wert', note: 'Typische Richtwerte für PUR/PIR-Sandwichpaneele dieser Stärke, kein Herstellerwert; maßgeblich ist das Datenblatt des gelieferten Paneels. Die Werte unterscheiden sich je nach Kern, Fugenausbildung und Berechnungsmethode. Die Tabelle dient der Einordnung. Im Einzelverkauf führen wir 40 bis 120 mm.' })}</div>
  </div>
</section>

<section class="sec" aria-labelledby="hyg-t">
  <div class="container split split--rev">
    <div>${secHead({ eyebrow: 'Oberfläche und Hygiene', id: 'hyg-t', title: 'Oberflächen für den Lebensmittelbereich', stack: true, text: 'Nach dem EU-Lebensmittelhygienerecht müssen Wände und Böden in Lebensmittelbetrieben leicht zu reinigen, wasserundurchlässig und abriebfest sein.' })}
      ${fig('kuehlzelle-anthrazit-fliesenboden', { n: 5, cap: 'Anthrazitfarbene Paneele in einem gefliesten Innenraum', reveal: true, sizes: '(min-width: 1024px) 480px, 100vw' })}</div>
    <div data-reveal>${points([
      ['Glatte, beschichtete Deckschichten', 'Beschichtete Stahlbleche sind glatt und abwaschbar. Für den Lebensmittelbereich gibt es Beschichtungen, die für den Kontakt mit Lebensmitteln geeignet sind.'],
      ['Feuchte und nasse Bereiche', 'Wo regelmäßig nass gereinigt wird oder Wasser auf den Oberflächen steht, empfehlen Hersteller robustere Oberflächen wie Edelstahl.'],
      ['Ecken und Übergänge', 'Gerundete Innenecken und Hohlkehlen am Boden erleichtern die Reinigung und vermeiden Schmutzecken.'],
      ['HACCP liegt beim Betreiber', 'HACCP ist das Eigenkontrollsystem des Lebensmittelbetriebs. Die Zelle unterstützt es mit reinigungsfreundlichen Flächen und einer stabilen Temperatur.'],
    ])}</div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="einsatz-t"><div class="container">
  ${secHead({ eyebrow: 'Anwendungen', id: 'einsatz-t', title: 'Wofür Kühlraumpaneele eingesetzt werden', text: 'Als Material für Ihr eigenes Vorhaben oder als Teil einer Zelle, die wir planen und montieren.' })}
  <ul class="uses" data-reveal>
    <li>${icon('snowflake')}<b><a href="/kuehlzellen/">Kühlzellen</a></b><span>Wände, Decke und auf Wunsch Boden einer Zelle für die Pluskühlung.</span></li>
    <li>${icon('thermometer-snowflake')}<b><a href="/tiefkuehlzellen/">Tiefkühlzellen</a></b><span>Stärkere Dämmung und isolierter Boden für den Minusbereich.</span></li>
    <li>${icon('warehouse')}<b><a href="/kuehlhausbau/">Kühlhäuser und Kühllager</a></b><span>Hülle und Trennwände mehrzelliger Anlagen in Hallen.</span></li>
    <li>${icon('layout-grid')}<b>Trennwände und Erweiterungen</b><span>Zusätzliche Zonen oder die Ergänzung einer bestehenden Zelle, je nach baulicher Situation.</span></li>
  </ul>
</div></section>

<section class="sec" aria-labelledby="anfrage-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'Anfrage', id: 'anfrage-t', title: 'Paneele anfragen: Das brauchen wir', stack: true, text: 'Für Material ohne Montage genauso wie für komplette Zellen.' })}
      <div data-reveal>${note('Bestellliste', '<p>Typ, Stärke, Länge und Stückzahl können Sie direkt in der <a href="/kalkulator.html?modus=paneele">Paneel-Bestellliste</a> eintragen. Flächen weisen wir dort nicht aus, wir rechnen in laufenden Metern.</p>', '', 'clipboard-list')}</div></div>
    <div data-reveal>${checks([
      'Einsatz: Kühlung, Tiefkühlung oder Trennwand, oder direkt die gewünschte Stärke',
      'Wandpaneel oder Dachpaneel',
      'Längen und Stückzahl oder die Maße der geplanten Zelle',
      'Gewünschte Oberfläche bzw. Farbe',
      'Lieferung an Ihre Adresse oder Abholung in Bottrop',
      'Gewünschter Termin',
    ])}</div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="ref-t"><div class="container">
  ${secHead({ eyebrow: 'Referenzen', id: 'ref-t', title: 'Paneele in unseren Projekten', text: 'Echte Fotos aus Lager und Montagepraxis.' })}
  ${refTiles([
    ['kuehlanlage-rot-praxis', 'Anlage mit roten Paneelen', 'Mehrteilige Kühlanlage in einer Halle.'],
    ['kuehlanlage-dunkel-praxis', 'Dunkle Paneele', 'Kühlzelle unter einem Glasdach.'],
    ['kuehlzelle-tuerreihe-praxis', 'Weiße Paneele', 'Kühlzelle mit mehreren Türen.'],
  ], { start: 6 })}
  <p class="mt-l" data-reveal>${btn('Alle Referenzen ansehen', '/referenzen/', { variant: 'outline' })}</p>
</div></section>

<section class="sec" aria-labelledby="faq-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen zu Sandwichpaneelen', stack: true })}</div>
    ${faq([
      { q: 'Welche Paneelstärke brauche ich?', a: '<p>Das hängt von der Solltemperatur und den Vorgaben des Paneelherstellers ab: Für Tiefkühlung sind deutlich dickere Paneele nötig als für Pluskühlung. Eine Übersicht mit U-Werten finden Sie im Ratgeber <a href="/ratgeber/paneelstaerke-kuehlzelle/">Paneelstärke</a>.</p>' },
      { q: 'Welche Stärken gibt es im Einzelverkauf?', a: '<p>Wandpaneele und Dachpaneele erhalten Sie in 40, 60, 80, 100 und 120 mm. Ihre Positionen stellen Sie in der <a href="/kalkulator.html?modus=paneele">Paneel-Bestellliste</a> zusammen.</p>' },
      { q: 'Gibt es auch Dachpaneele?', a: 'Ja. Dachpaneele führen wir in denselben Stärken wie Wandpaneele, von 40 bis 120 mm. In der Bestellliste wählen Sie den Typ je Position.' },
      { q: 'Kann ich Paneele ohne Montage kaufen?', a: 'Ja. Sie können Paneele zur Lieferung bestellen oder direkt an unserem Lager in Bottrop abholen.' },
      { q: 'Was kosten Sandwichpaneele?', a: 'Die Preise nennen wir im Angebot. Sie hängen von Typ, Stärke, Länge, Menge und Oberfläche ab. Senden Sie uns Ihre Bestellliste, wir melden uns mit Verfügbarkeit und Preis.' },
      { q: 'Was ist besser: PUR oder PIR?', a: 'Beide dämmen sehr gut. PIR-Paneele erreichen ein besseres Brandverhalten und kommen daher bei höheren Brandschutzanforderungen zum Einsatz. Welcher Kern sinnvoll ist, hängt vom Projekt und den Vorgaben vor Ort ab.' },
      { q: 'Welche Farben sind möglich?', a: 'In unseren Projekten setzen wir unter anderem weiße und anthrazitfarbene Paneele ein. Die aktuell verfügbaren Oberflächen nennen wir Ihnen mit dem Angebot.' },
    ])}
  </div>
</section>

<section class="sec--sm"><div class="container">${related([
  { href: '/ratgeber/paneelstaerke-kuehlzelle/', tag: 'Ratgeber', title: 'Welche Paneelstärke?', text: 'Stärke, U-Wert und Kernmaterial.' },
  { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Komplett geplant und montiert.' },
  { href: '/kuehlhausbau/', tag: 'Projekte', title: 'Kühlhausbau', text: 'Paneele für mehrzellige Anlagen.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Stärkere Dämmung und isolierter Boden.' },
  { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlraumtüren ab Lager', text: 'Dreh- und Schiebetüren in vielen Formaten.' },
  { href: '/ratgeber/kuehlraum-bauen/', tag: 'Ratgeber', title: 'Kühlraum bauen', text: 'Raum dämmen oder Kühlzelle aus Paneelen?' },
])}</div></section>

${ctaBand({ lead: 'secondary', secondaryHref: '/kontakt.html?projekt=paneele#anfrage', primaryHref: '/kalkulator.html?modus=paneele', title: 'Paneele für Ihr Projekt anfragen', text: 'Nennen Sie uns Typ, Stärke, Mengen und Oberfläche oder die Maße Ihrer Zelle. Wir melden uns mit Verfügbarkeit und Angebot.' })}`;
  },
};
