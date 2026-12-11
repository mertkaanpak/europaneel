import { icon, serviceHero, benefits, konfigBand, refTiles, feature, secHead, spec, cmp, checks, steps, faq, related, ctaBand, note, linkArrow, chipRow, btn } from '../lib.mjs';

// Leistungsseite Kühlzellen (Pluskühlung). Aufbau aller Leistungsseiten 3.1:
// Hero mit echtem Foto und Eckdaten → Vorteile → Technik/Aufbau → Entscheidungen → Konfigurator-Band
// → Anwendungen → Ablauf → Referenzen → FAQ → interne Links → CTA.
// Fakten nur aus dem Bestand, dem Faktenblatt und den Vorgaben der Geschäftsführung (11.12.2026). Keine Preise auf dieser Seite.

export default {
  path: '/kuehlzellen/',
  title: 'Kühlzellen nach Maß: planen, liefern, montieren | Europaneel',
  description: 'Kühlzelle nach Maß kaufen: mit oder ohne Boden, Dreh- oder Schiebetür, Kältetechnik und Montage bundesweit. Richtpreis sofort im Konfigurator berechnen.',
  updated: '2026-12-11',
  crumbs: [['Kühlzellen', '/kuehlzellen/']],
  service: { name: 'Kühlzellen nach Maß', type: 'Planung, Lieferung und Montage von Kühlzellen' },
  ogPhoto: 'kuehlzelle-anthrazit-fliesenboden',
  render() {
    return `${serviceHero({
      eyebrow: 'Pluskühlung · begehbare Kühlzellen',
      title: 'Kühlzellen nach Maß für Gewerbe und Lebensmittelbetriebe',
      lead: 'Von der kompakten Zelle für die Gastronomieküche bis zum mehrzelligen Kühlraum im Lager: Wir planen Abmessungen, Boden, Paneelstärke, Türen und Kältetechnik passend zu Temperatur und Nutzung und montieren deutschlandweit.',
      photo: 'kuehlzelle-anthrazit-fliesenboden', cap: 'Kühlzelle mit anthrazitfarbenen Paneelen und Schiebetür',
      primaryHref: '/kalkulator.html?typ=normal',
      facts: [
        ['Bauweise', 'Modular aus Sandwichpaneelen'],
        ['Boden', 'Mit Bodenelement oder auf vorhandenem Boden'],
        ['Raumhöhen im Konfigurator', '2,10 bis 4,70 m in 50-cm-Schritten'],
        ['Türen ab Lager', '9 Drehtür- und 14 Schiebetürformate'],
      ],
    })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Eine Kühlzelle, die zu Ihrem Raum passt', text: 'Seit 2009 planen und montieren wir Kühlzellen für Gewerbekunden. Was Sie davon haben:' })}
  ${benefits([
    ['pencil-ruler', 'Maßanfertigung statt Katalog', 'Länge, Breite und Höhe richten sich nach Ihrem Raum. Türposition und Anschlag legen wir nach Ihren Laufwegen fest.'],
    ['ruler-dimension-line', 'Richtpreis vor der Anfrage', 'Der Konfigurator zeigt sofort einen Netto-Richtpreis für Paneele und Tür. So wissen Sie früh, in welcher Größenordnung Ihr Projekt liegt.'],
    ['warehouse', 'Material ab Lager Bottrop', 'Paneele und Türen halten wir am Lager vor. Lieferung und Montage sind in der Regel innerhalb von 1–2 Wochen möglich.'],
    ['handshake', 'Zelle und Kältetechnik aus einer Hand', 'Beratung, Aufmaß, Lieferung, Montage und auf Wunsch das passende Kälteaggregat: ein Ansprechpartner bis zur Übergabe.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="was-t">
  <div class="container split">
    <div data-reveal>
      <p class="eyebrow">Aufbau und Technik</p>
      <h2 id="was-t">Was eine Kühlzelle ausmacht</h2>
      <div class="prose mt-m">
        <p>Eine Kühlzelle ist ein begehbarer Kühlraum aus vorgefertigten <a href="/sandwichpaneele/">Sandwichpaneelen</a>: Zwei beschichtete Deckschichten umschließen einen Dämmkern, die Elemente werden an den Stößen dicht miteinander verbunden. Wände und Decke bilden so eine geschlossene, gedämmte Hülle, auf Wunsch mit eigenem Bodenelement.</p>
        <p>Die Temperatur hält ein <a href="/kaelteaggregate/">Kälteaggregat</a>, das auf Volumen, Solltemperatur und Aufstellort abgestimmt ist. Weil die Zelle modular aufgebaut ist, lässt sie sich exakt an Raum und Abläufe anpassen. Eine spätere Erweiterung ist je nach baulicher Situation grundsätzlich möglich.</p>
        <p>Die Begriffe <strong>Kühlzelle</strong> und <strong>Kühlraum</strong> werden im Alltag oft gleich verwendet. Gemeint ist in beiden Fällen ein gedämmter, gekühlter Raum, bei der Kühlzelle als eigenständige Paneelkonstruktion. Welche Variante für ein bestehendes Gebäude sinnvoll ist, erklären wir im Ratgeber <a href="/ratgeber/kuehlraum-bauen/">Kühlraum bauen</a>.</p>
      </div>
    </div>
    <div data-reveal data-reveal-d="1">${spec([
      ['Hülle', 'Sandwichpaneele für Wände und Decke, optional Boden'],
      ['Kühlbereich', 'Pluskühlung. Für den Minusbereich siehe <a href="/tiefkuehlzellen/">Tiefkühlzellen</a>'],
      ['Paneelstärke', '80, 100 oder 120 mm, abgestimmt auf Temperatur und Umgebung'],
      ['Boden', 'Isoliertes Bodenelement inkl. Siebdruckplatte oder Aufstellung auf vorhandenem, ebenem Boden'],
      ['Raumhöhen (Konfigurator)', 'ohne Boden 2,10–4,60 m · mit Boden 2,20–4,70 m'],
      ['Grundfläche', 'nach Ihren Wunschmaßen, alle Größen möglich'],
      ['Türen', 'Drehtüren 75 × 175 bis 120 × 220 cm, Schiebetüren für breite Öffnungen; Anschlag links oder rechts, mit oder ohne Schwelle'],
      ['Kältetechnik', 'Huckepack-, Monoblock- oder Split-Aggregat'],
      ['Leistung', 'Beratung, Aufmaß, Lieferung, Montage oder Selbstabholung in Bottrop'],
    ], 'Kühlzelle im Überblick')}</div>
  </div>
</section>

<section class="sec" aria-labelledby="ent-t"><div class="container">
  ${secHead({ eyebrow: 'Konfiguration', id: 'ent-t', title: 'Vier Entscheidungen bestimmen Ihre Kühlzelle', text: 'Boden, Paneelstärke, Tür und Kältetechnik legen fest, wie gut die Zelle zu Ware, Raum und Arbeitsalltag passt.' })}
  ${feature({ photo: 'kuehlzelle-drehtuer-kompakt', eyebrow: 'Entscheidung 1', title: 'Mit oder ohne Boden?', tag: 'h3', pos: 'center 70%', n: 2, cap: 'Kompakte Zelle mit Bodenelement und Drehtür',
    html: `<p><strong>Ohne Bodenelement</strong> stehen die Wände in Bodenprofilen direkt auf dem vorhandenen Hallen- oder Küchenboden. Der Zugang ist ebenerdig und damit ideal für Rollwagen. Voraussetzung ist ein ebener, tragfähiger Untergrund.</p>
    <p><strong>Mit Bodenelement</strong> schließt ein isolierter Boden mit Siebdruckplatte als Lauffläche die Dämmhülle nach unten. Der Zugang erfolgt über eine Schwelle.</p>
    <p>Bei Pluskühlung sind beide Varianten möglich. Für <a href="/tiefkuehlzellen/">Tiefkühlzellen</a> ist ein isolierter Boden immer vorgesehen.</p>` })}
  ${feature({ photo: 'europaneel-lager-bottrop', flip: true, eyebrow: 'Entscheidung 2', title: 'Welche Paneelstärke?', tag: 'h3', pos: 'center 28%', n: 3, cap: 'Paneellager der Europaneel GmbH in Bottrop',
    html: `<p>Für Kühlzellen stehen drei Paneelstärken zur Wahl. Welche sinnvoll ist, hängt von der Solltemperatur und von der Umgebung ab, in der die Zelle steht.</p>
    ${chipRow(['80 mm', '100 mm', '120 mm'], 'Paneelstärken für Kühlzellen')}
    <p>Der Richtpreis im Konfigurator bezieht sich auf 100 mm. Für 80 mm bzw. 120 mm kann sich der Preis ändern, das Angebot erstellen wir nach Prüfung.</p>
    <div class="btn-row">${linkArrow('Ratgeber Paneelstärke', '/ratgeber/paneelstaerke-kuehlzelle/')}${linkArrow('Sandwichpaneele im Überblick', '/sandwichpaneele/')}</div>` })}
  <div class="grid g-2 mt-xl">
    <article class="card" data-reveal><span class="card__icon">${icon('door-open')}</span><p class="sol__tag">Entscheidung 3</p><h3>Drehtür oder Schiebetür</h3><p>Drehtüren eignen sich für kleinere Zellen und Personenverkehr. Für breite Öffnungen, Rollwagen und Hubwagen ist eine Schiebetür oft die bessere Wahl. Wir führen beide Bauarten in gängigen Formaten ab Lager, mit Anschlag links oder rechts, mit oder ohne Schwelle.</p><div class="btn-row">${linkArrow('Kühlhaustüren', '/kuehlhaustueren/')}${linkArrow('Ratgeber: Tür planen', '/ratgeber/kuehlraumtuer-planen/')}</div></article>
    <article class="card" data-reveal data-reveal-d="1"><span class="card__icon">${icon('fan')}</span><p class="sol__tag">Entscheidung 4</p><h3>Huckepack, Monoblock oder Split</h3><p>Steckerfertige Aggregate geben ihre Abwärme an den Aufstellraum ab und sind schnell in Betrieb. Bei großem Kältebedarf oder warmen Räumen kann eine Split-Lösung mit außen aufgestelltem Verflüssigungssatz sinnvoller sein.</p><div class="btn-row">${linkArrow('Kälteaggregate', '/kaelteaggregate/')}${linkArrow('Ratgeber: Monoblock oder Split', '/ratgeber/monoblock-oder-split/')}</div></article>
  </div>
  <div class="mt-l" data-reveal>${note('Zubehör auf Anfrage', '<p>Im Konfigurator können Sie zusätzlich Streifenvorhang, Zusatzbeleuchtung, Temperaturüberwachung, Druckausgleichsventil und Regale vormerken. Diese Positionen nennen wir im Angebot.</p>', '', 'clipboard-list')}</div>
</div></section>

${konfigBand({ title: 'Ihre Kühlzelle in Minuten geplant.', href: '/kalkulator.html?typ=normal' })}

<section class="sec" aria-labelledby="temp-t">
  <div class="container split">
    <div data-reveal>
      <p class="eyebrow">Temperatur</p>
      <h2 id="temp-t">Die Ware bestimmt die Temperatur</h2>
      <p class="lead mt-s">Für viele Lebensmittel schreibt das Lebensmittelrecht Höchsttemperaturen vor. Sie gelten für die Ware selbst. Die Raumtemperatur der Zelle wird deshalb in der Praxis darunter eingestellt.</p>
      <p class="mt-m">Lagern Sie unterschiedliche Produkte, lohnt sich oft eine Aufteilung in mehrere Zellen oder eine Kombination aus Kühl- und <a href="/tiefkuehlzellen/">Tiefkühlzelle</a>. Beides können Sie im Konfigurator als Kombizelle oder mehrzellige Anlage zusammenstellen.</p>
    </div>
    <div data-reveal data-reveal-d="1">${cmp(['Ware', 'Höchsttemperatur der Ware', 'Grundlage'], [
      ['Fleisch (Huftiere)', '+7 °C', 'VO (EG) 853/2004'],
      ['Geflügel', '+4 °C', 'VO (EG) 853/2004'],
      ['Hackfleisch', '+2 °C (Kerntemperatur)', 'VO (EG) 853/2004'],
      ['Konsummilch', '+8 °C', 'DIN 10508 (Norm)'],
      ['Tiefkühlware', '−18 °C oder kälter', 'TLMV § 2'],
    ], { label: 'Lagertemperaturen ausgewählter Lebensmittel', note: 'Auszug, ohne Gewähr; maßgeblich sind die jeweils geltenden Vorschriften. Weitere Werte für Fleisch und Wurst im Bereich <a href="/branchen/metzgerei/">Metzgerei</a>.' })}</div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="einsatz-t"><div class="container">
  ${secHead({ eyebrow: 'Anwendungen', id: 'einsatz-t', title: 'Wo unsere Kühlzellen im Einsatz sind', text: 'Jede Branche stellt eigene Anforderungen an Temperatur, Hygiene und Warenfluss. Die Zelle planen wir danach.' })}
  <ul class="uses" data-reveal>
    <li>${icon('chef-hat')}<b><a href="/branchen/gastronomie/">Gastronomie und Hotel</a></b><span>Kühlzellen neben der Küche, für Frischware, Getränke und vorbereitete Speisen.</span></li>
    <li>${icon('beef')}<b><a href="/branchen/metzgerei/">Metzgerei und Fleischerei</a></b><span>Kühlräume für Fleisch, Wurst und Zubereitungen mit getrennten Temperaturbereichen.</span></li>
    <li>${icon('croissant')}<b><a href="/branchen/baeckerei-konditorei/">Bäckerei und Konditorei</a></b><span>Kühlung für Füllungen und Sahne, ergänzt durch Tiefkühlung für Teiglinge.</span></li>
    <li>${icon('store')}<b><a href="/branchen/lebensmittelhandel-hofladen/">Lebensmittelhandel und Hofladen</a></b><span>Lagerkühlung hinter der Verkaufsfläche, für Obst, Gemüse und Molkereiprodukte.</span></li>
    <li>${icon('factory')}<b><a href="/branchen/#produktion">Lebensmittelproduktion</a></b><span>Kühlräume für Rohware, Zwischen- und Fertigprodukte.</span></li>
    <li>${icon('forklift')}<b><a href="/branchen/#logistik">Logistik und Lager</a></b><span>Größere Zellen mit Schiebetüren, siehe auch <a href="/kuehlhausbau/">Kühlhausbau</a>.</span></li>
  </ul>
</div></section>

<section class="sec" aria-labelledby="plan-t">
  <div class="container split split--rev">
    <div data-reveal>
      <p class="eyebrow">Vorbereitung</p>
      <h2 id="plan-t">Was wir für Planung und Angebot wissen müssen</h2>
      <p class="lead mt-s">Je vollständiger diese Punkte geklärt sind, desto genauer wird das Angebot und desto reibungsloser die Montage.</p>
      <div class="mt-m">${checks([
        'Gewünschte Innen- oder Außenmaße und die verfügbare Raumhöhe',
        'Welche Ware gelagert wird und welche Temperatur nötig ist',
        'Untergrund: eben, tragfähig, mit oder ohne Bodenelement',
        'Türposition, Anschlagseite und benötigte Durchgangsbreite',
        'Aufstellort des Aggregats und Abführung der Abwärme',
        'Stromanschluss und Zugangsweg für die Paneele',
      ])}</div>
      <div class="btn-row mt-m">${linkArrow('Ausführliche Planungs-Checkliste', '/ratgeber/kuehlzelle-planen/')}${linkArrow('Häufige Fehler vermeiden', '/ratgeber/kuehlzelle-fehler-vermeiden/')}</div>
    </div>
    <div data-reveal data-reveal-d="1">
      <h3 class="eyebrow" id="ablauf-t">Kühlzelle kaufen: So läuft es ab</h3>
      <ol class="points">
        <li><div><h3>Richtpreis oder Anfrage</h3><p>Mit dem <a href="/kalkulator.html">Kühlzellen-Konfigurator</a> erhalten Sie in wenigen Schritten einen Netto-Richtpreis. Oder Sie schildern uns Ihr Projekt direkt.</p></div></li>
        <li><div><h3>Beratung und Aufmaß</h3><p>Wir klären Temperatur, Boden, Tür und Kältetechnik und nehmen die Maße vor Ort oder anhand Ihrer Angaben auf.</p></div></li>
        <li><div><h3>Schriftliches Angebot</h3><p>Alle Positionen transparent: Zelle, Tür, Aggregat, Lieferung und Montage.</p></div></li>
        <li><div><h3>Lieferung und Montage</h3><p>Lieferung ab Bottrop, fachgerechter Aufbau. Übliche Zellengrößen stehen meist an einem Tag. ${linkArrow('Planung und Montage', '/kuehlzellen-montage/')}</p></div></li>
      </ol>
    </div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="ref-t"><div class="container">
  ${secHead({ eyebrow: 'Referenzen', id: 'ref-t', title: 'Kühlzellen aus unserer Montagepraxis', text: 'Echte Projekte statt Renderings. Weitere Einblicke finden Sie auf der Referenzseite.' })}
  ${refTiles([
    ['kuehlzelle-offene-tuer-praxis', 'Kühlzelle mit geöffneter Tür', 'Weiße Zelle in einer Halle.'],
    ['kuehlzelle-anthrazit-schiebetuer', 'Zelle in Anthrazit mit Schiebetür', 'Dunkle Paneele, weiße Kühlhaus-Schiebetür.'],
    ['kuehlzellen-schiebetueren-halle', 'Zwei Zellen mit Schiebetüren', 'Große weiße Zellen in einer Industriehalle.'],
  ], { start: 4 })}
  <p class="mt-l" data-reveal>${btn('Alle Referenzen ansehen', '/referenzen/', { variant: 'outline' })}</p>
</div></section>

<section class="sec" aria-labelledby="faq-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen zu Kühlzellen', stack: true })}</div>
    ${faq([
      { q: 'Was kostet eine Kühlzelle?', a: '<p>Der Preis hängt vor allem von Größe, Boden, Tür und Kältetechnik ab. Einen Netto-Richtpreis für Paneele und Tür zeigt Ihnen unser <a href="/kalkulator.html">Kühlzellen-Konfigurator</a> sofort. Kälteaggregat, Lieferung und Montage bieten wir separat an. Welche Posten im Detail zusammenkommen, erklärt der Ratgeber <a href="/ratgeber/kuehlzelle-kosten/">Was kostet eine Kühlzelle?</a></p>' },
      { q: 'Brauche ich einen Boden für meine Kühlzelle?', a: 'Bei Pluskühlung ist beides möglich: ohne Bodenelement auf einem ebenen, tragfähigen Untergrund oder mit isoliertem Bodenelement inklusive Siebdruckplatte. Für Tiefkühlung sehen wir immer einen isolierten Boden vor.' },
      { q: 'Welche Paneelstärken gibt es für Kühlzellen?', a: '<p>Für Kühlzellen bieten wir 80, 100 und 120 mm an. Der Richtpreis im Konfigurator bezieht sich auf 100 mm. Welche Stärke zu Temperatur und Umgebung passt, klären wir im Angebot. Hintergründe im Ratgeber <a href="/ratgeber/paneelstaerke-kuehlzelle/">Paneelstärke</a>.</p>' },
      { q: 'Wie lange dauert die Montage?', a: 'In den meisten Fällen montieren wir eine Kühlzelle an einem Tag. Größere Anlagen planen wir individuell.' },
      { q: 'Kann eine Kühlzelle später erweitert werden?', a: 'Grundsätzlich ja, abhängig von der vorhandenen Zelle und den baulichen Gegebenheiten. Wir sehen uns die Situation an und beraten Sie ehrlich.' },
      { q: 'Kühlzelle oder Kühlraum: Was ist der Unterschied?', a: '<p>Im Alltag meinen beide Begriffe einen gedämmten, gekühlten Raum. Eine Kühlzelle ist eine eigenständige Konstruktion aus Sandwichpaneelen, die in einen vorhandenen Raum oder eine Halle gestellt wird. Mehr dazu im Ratgeber <a href="/ratgeber/kuehlraum-bauen/">Kühlraum bauen</a>.</p>' },
      { q: 'Liefert Europaneel auch außerhalb Deutschlands?', a: 'Ja. Neben ganz Deutschland sind wir auch in Nachbarländern wie Österreich, der Schweiz und den Niederlanden tätig.' },
    ])}
  </div>
</section>

<section class="sec--sm"><div class="container">${related([
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Mit isoliertem Boden und Tiefkühltür.' },
  { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlhaustüren ab Lager', text: 'Dreh- und Schiebetüren in vielen Formaten.' },
  { href: '/ratgeber/kuehlzelle-kosten/', tag: 'Ratgeber', title: 'Was kostet eine Kühlzelle?', text: 'Preisfaktoren und Richtpreis im Überblick.' },
  { href: '/kuehlzellen-montage/', tag: 'Service', title: 'Planung & Montage', text: 'Aufmaß, Lieferung und Aufbau.' },
  { href: '/kuehlhausbau/', tag: 'Projekte', title: 'Kühlhausbau', text: 'Mehrere Zellen und Kühllager als Gesamtprojekt.' },
  { href: '/ratgeber/paneelstaerke-kuehlzelle/', tag: 'Ratgeber', title: 'Welche Paneelstärke?', text: 'Dämmstärke und U-Wert nach Temperatur.' },
])}</div></section>

${ctaBand()}`;
  },
};
