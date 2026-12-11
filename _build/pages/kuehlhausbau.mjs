import { icon, serviceHero, benefits, konfigBand, refTiles, feature, secHead, spec, points, steps, checks, faq, related, ctaBand, linkArrow, btn } from '../lib.mjs';

// Leistungsseite Kühlhausbau (mehrzellige Anlagen, Kühllager), Aufbau 3.1 wie /kuehlzellen/.
// Großprojekte führen zuerst zur Anfrage, der Konfigurator bildet Kombizellen und bis zu vier Zellen in einer Reihe ab.
// Fakten aus dem Bestand und den Vorgaben der Geschäftsführung (11.12.2026). Keine Preise, keine Zusagen zu Tragfähigkeit oder Normerfüllung.

export default {
  path: '/kuehlhausbau/',
  title: 'Kühlhausbau: Kühlhäuser planen & bauen lassen | Europaneel',
  description: 'Kühlhausbau für Industrie, Logistik und Lebensmittelbetriebe: mehrzellige Kühlanlagen und Kühllager in Hallen, geplant, geliefert und montiert.',
  updated: '2026-12-11',
  crumbs: [['Kühlhausbau', '/kuehlhausbau/']],
  service: { name: 'Kühlhausbau', type: 'Planung und Bau von Kühlhäusern und mehrzelligen Kühlanlagen' },
  ogPhoto: 'kuehlanlage-monoblock-aggregate',
  render() {
    return `${serviceHero({
      lead2nd: true,
      eyebrow: 'Kühlhausbau · Kühlraumbau',
      title: 'Kühlhausbau: Kühlanlagen und Kühllager als Gesamtprojekt',
      lead: 'Wenn eine einzelne Zelle nicht reicht: Wir planen mehrzellige Kühlanlagen und Kühllager in bestehenden Hallen, mit getrennten Temperaturzonen, Schiebetüren für den Warenfluss und abgestimmter Kältetechnik.',
      photo: 'kuehlanlage-monoblock-aggregate', cap: 'Mehrzellige Kühlanlage mit Aggregaten und Schiebetüren',
      secondaryHref: '/kontakt.html?projekt=kuehlhaus#anfrage', secondaryLabel: 'Großprojekt anfragen',
      primaryHref: '/kalkulator.html?typ=mehr', primaryLabel: 'Mehrzellige Anlage konfigurieren',
      facts: [
        ['Projektart', 'Mehrzellige Anlagen, Kühllager'],
        ['Schiebetüren ab Lager', 'bis 250 × 250 und 190 × 300 cm'],
        ['Temperaturzonen', 'Plus- und Minusbereiche kombinierbar'],
        ['Einsatz', 'Neubau, Umbau, Erweiterung'],
      ],
    })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Ein Kühlhaus, das zu Halle und Warenfluss passt', text: 'Seit 2009 planen und montieren wir Kühlräume für Gewerbekunden. Bei größeren Anlagen zählt vor allem die Planung.' })}
  ${benefits([
    ['pencil-ruler', 'Individuell geplant', 'Zellenaufteilung, Temperaturzonen und Türpositionen richten sich nach Ihrer Halle, Ihrer Ware und Ihren Wegen.'],
    ['handshake', 'Ein Ansprechpartner', 'Bedarf, Aufmaß, Angebot, Lieferung und Montage aus einer Hand. Auf Wunsch mit der passenden Kältetechnik.'],
    ['warehouse', 'Paneele und Türen ab Lager', 'Sandwichpaneele und Kühlhaustüren halten wir am Lager in Bottrop vor, darunter große Schiebetürformate für breite Öffnungen.'],
    ['layout-grid', 'Erweiterbar gebaut', 'Die Paneelbauweise ist modular. Bestehende Kühlräume lassen sich je nach baulicher Situation um zusätzliche Zellen ergänzen.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="wann-t"><div class="container">
  ${feature({ photo: 'kuehlanlage-mehrzellig-hochformat', eyebrow: 'Einordnung', title: 'Wann aus der Kühlzelle ein Kühlhaus wird', tag: 'h2', id: 'wann-t', pos: 'center 60%', n: 2, cap: 'Langgestreckte Anlage mit drei Schiebetüren in einer Industriehalle',
    html: `<p>Technisch besteht ein Kühlhaus aus denselben Bausteinen wie eine Kühlzelle: <a href="/sandwichpaneele/">Sandwichpaneele</a>, <a href="/kuehlhaustueren/">Kühlhaustüren</a> und <a href="/kaelteaggregate/">Kältetechnik</a>. Der Unterschied liegt in der Planung. Mehrere Zellen teilen sich Wände, Temperaturzonen müssen sauber getrennt werden, und der Warenfluss mit Rollwagen, Hubwagen oder Stapler bestimmt Türen und Wege.</p>
    <p>Typische Projekte sind Kühllager in bestehenden Hallen, Anlagen mit getrennten Bereichen für Frischware und Tiefkühlware oder die Erweiterung eines vorhandenen Kühlraums um zusätzliche Zellen. Die Grundentscheidung zwischen Raumausbau und Paneelzelle erläutert der Ratgeber <a href="/ratgeber/kuehlraum-bauen/">Kühlraum bauen</a>.</p>
    <div class="btn-row">${linkArrow('Einzelne Kühlzelle statt Anlage? Kühlzellen ansehen', '/kuehlzellen/')}</div>` })}
</div></section>

<section class="sec" aria-labelledby="plan-t">
  <div class="container split split--rev">
    <div>${secHead({ eyebrow: 'Planung und Technik', id: 'plan-t', title: 'Fünf Themen, die ein Kühlhausprojekt entscheiden', text: 'Je größer die Anlage, desto teurer werden Planungsfehler im Betrieb. Diese Punkte klären wir vor dem Angebot.', stack: true })}
      <div data-reveal>${spec([
        ['Hülle', 'Sandwichpaneele für Wände, Decken und Trennwände'],
        ['Temperaturzonen', 'Kühl- und Tiefkühlbereiche in einer Anlage kombinierbar'],
        ['Türen', 'Schiebetüren für breite Öffnungen, Drehtüren für Personenzugänge, alle auch für den Tiefkühlbereich lieferbar'],
        ['Kältetechnik', 'Huckepack, Monoblock oder Split, abgestimmt auf die Anlage'],
        ['Leistung', 'Beratung, Aufmaß, Planung, Lieferung und Montage'],
      ], 'Kühlhaus im Überblick')}</div></div>
    <div data-reveal>${points([
      ['Warenfluss und Zonen', 'Welche Ware wird bei welcher Temperatur gelagert, wie oft wird ein- und ausgelagert, und welche Bereiche müssen getrennt sein? Daraus ergeben sich Zellenaufteilung und Türpositionen.'],
      ['Boden und Lasten', 'Paletten, Hubwagen und Stapler belasten den Boden. Bei Tiefkühlbereichen auf einer Bodenplatte muss zudem verhindert werden, dass Frost in den Untergrund zieht, sonst drohen Hebungen. Dafür sind Bodendämmung und gegebenenfalls eine Unterfrierschutzheizung vorzusehen. Lasten und Aufbau prüfen wir im Projekt.'],
      ['Türen und Verkehrswege', 'Schiebetüren eignen sich für breite Öffnungen und Fahrzeugverkehr, Drehtüren für Personenzugänge. Bei häufigen Öffnungen reduzieren Streifenvorhänge die Kälteverluste.'],
      ['Kältetechnik und Abwärme', 'Bei hohem Kältebedarf arbeiten oft Split-Anlagen mit außen aufgestelltem Verflüssigungssatz. Kältemittel richten sich nach der F-Gase-Verordnung (EU) 2024/573.'],
      ['Sicherheit', 'Türen müssen sich nach DIN 8986 jederzeit von innen öffnen lassen. Je nach Größe und Temperatur sind Notruf, Beleuchtung und Alarmeinrichtungen vorzusehen. Was für Ihre Anlage gilt, klären wir in der Planung.'],
    ])}</div>
  </div>
</section>

${konfigBand({
      title: 'Kombizelle oder Zellenreihe online vorplanen.', href: '/kalkulator.html?typ=mehr', label: 'Mehrzellige Anlage konfigurieren',
      text: 'Für Anlagen mit bis zu vier Zellen in einer Reihe zeigt der Konfigurator Maße, Türen und Grundriss. Er nennt die Summe der Einzelzellen als Richtwert, ohne Trennwand- und Verbindungsdetails. Größere Kühlhäuser und Kühllager planen wir persönlich.',
      facts: ['Kühl- und Tiefkühlbereich kombinierbar', 'Zwei bis vier Zellen in einer Reihe', 'Richtwert: Summe der Einzelzellen', 'Trennwände und Verbindungen im Angebot'],
      presetLabel: 'Startpunkte im Konfigurator',
      presets: [
        ['Kombizelle', 'Kühlen und Tiefkühlen nebeneinander', '/kalkulator.html?beispiel=kombi'],
        ['Mehrzellige Anlage', 'Zwei bis vier Zellen in einer Reihe', '/kalkulator.html?typ=mehr'],
        ['Kühlhaus oder Kühllager', 'Persönliche Planung anfragen', '/kontakt.html?projekt=kuehlhaus#anfrage'],
      ],
    })}

<section class="sec" aria-labelledby="einsatz-t"><div class="container">
  ${secHead({ eyebrow: 'Anwendungen', id: 'einsatz-t', title: 'Wofür wir Kühlhäuser und Kühllager bauen', text: 'Von der Anlage mit zwei Temperaturzonen bis zum Kühllager in der Halle.' })}
  <ul class="uses" data-reveal>
    <li>${icon('forklift')}<b><a href="/branchen/#logistik">Logistik und Lager</a></b><span>Kühllager in bestehenden Hallen, mit Schiebetüren für den Warenfluss.</span></li>
    <li>${icon('factory')}<b><a href="/branchen/#produktion">Lebensmittelproduktion</a></b><span>Getrennte Kühlräume für Rohware, Zwischen- und Fertigprodukte.</span></li>
    <li>${icon('store')}<b><a href="/branchen/lebensmittelhandel-hofladen/">Lebensmittelhandel</a></b><span>Lagerkühlung mit Kühl- und Tiefkühlbereich hinter der Verkaufsfläche.</span></li>
    <li>${icon('beef')}<b><a href="/branchen/metzgerei/">Metzgerei und Fleischerei</a></b><span>Mehrere Kühlräume mit unterschiedlichen Temperaturen.</span></li>
    <li>${icon('utensils')}<b><a href="/branchen/#catering">Catering und Großküchen</a></b><span>Getrennte Kühlzonen für Rohware und Fertiges.</span></li>
    <li>${icon('thermometer-snowflake')}<b><a href="/tiefkuehlzellen/">Tiefkühlbereiche</a></b><span>Minusbereiche mit isoliertem Boden als Teil der Anlage.</span></li>
  </ul>
</div></section>

<section class="sec sec--surface" aria-labelledby="proj-t"><div class="container">
  ${secHead({ eyebrow: 'Referenzen', id: 'proj-t', title: 'Kühlanlagen aus unserer Montagepraxis', text: 'Mehrzellige Anlagen in Industriehallen, mit Schiebetüren und montierten Aggregaten.' })}
  ${refTiles([
    ['kuehlanlage-mehrzellig-montage', 'Montagephase', 'Die Zellen stehen, die Schiebetüren sind geöffnet.'],
    ['kuehlanlage-aggregat-schiebetueren', 'Front mit Kälteaggregat', 'Zwei Schiebetüren und ein Aggregat an der Zellenwand.'],
    ['kuehlanlage-rot-praxis', 'Anlage mit roten Paneelen', 'Mehrteilige Kühlanlage in einer Halle.'],
  ], { start: 3 })}
  <p class="mt-l" data-reveal>${btn('Alle Referenzen ansehen', '/referenzen/', { variant: 'outline' })}</p>
</div></section>

<section class="sec" aria-labelledby="ablauf-t">
  <div class="container">
    ${secHead({ eyebrow: 'Ablauf', id: 'ablauf-t', title: 'Vom Bedarf bis zur betriebsbereiten Anlage', text: 'Größere Projekte planen wir individuell, mit einem festen Ansprechpartner.' })}
    ${steps([
      ['Bedarf und Bestand', 'Ware, Temperaturen, Mengen, Abläufe und die vorhandene Halle: telefonisch und vor Ort.'],
      ['Aufmaß und Planung', 'Zellenaufteilung, Türen, Kältetechnik und Anschlüsse werden festgelegt.'],
      ['Angebot', 'Schriftlich und transparent mit allen Positionen, von Paneelen bis Montage.'],
      ['Lieferung und Montage', 'Lieferung ab Bottrop und fachgerechter Aufbau der Anlage.'],
    ])}
    <div class="split mt-xl">
      <div data-reveal><h3>Hilfreich für ein schnelles Angebot</h3><p class="mt-s">Je mehr davon vorliegt, desto genauer können wir planen.</p></div>
      <div data-reveal data-reveal-d="1">${checks(['Grundriss, Skizze oder Fotos des Aufstellorts', 'Ungefähre Maße und verfügbare Raumhöhe', 'Ware und gewünschte Temperatur je Bereich', 'Standort und Wunschtermin'])}
      <p class="mt-m">${linkArrow('Planung und Montage im Detail', '/kuehlzellen-montage/')}</p></div>
    </div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="faq-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen zum Kühlhausbau', stack: true })}</div>
    ${faq([
      { q: 'Was ist der Unterschied zwischen Kühlzelle und Kühlhaus?', a: 'Beide bestehen aus gedämmten Paneelen, Türen und Kältetechnik. Ein Kühlhaus umfasst meist mehrere Zellen oder größere Volumina mit getrennten Temperaturzonen und einem auf Paletten oder Fahrzeuge ausgelegten Warenfluss.' },
      { q: 'Kann ein Kühlhaus in einer bestehenden Halle gebaut werden?', a: 'Ja, das ist ein typischer Fall. Entscheidend sind Raumhöhe, Bodenbeschaffenheit, Zufahrten und der Platz für die Kältetechnik. Wir sehen uns die Halle vor Ort an.' },
      { q: 'Kann ich eine mehrzellige Anlage online konfigurieren?', a: '<p>Ja, für Kombizellen und Anlagen mit bis zu vier Zellen in einer Reihe. Der <a href="/kalkulator.html?typ=mehr">Konfigurator</a> zeigt die Summe der Einzelzellen als Richtwert, ohne Trennwand- und Verbindungsdetails. Diese kalkulieren wir im Angebot. Größere Kühlhäuser planen wir persönlich.</p>' },
      { q: 'Welche Türen eignen sich für Hubwagen und Stapler?', a: '<p>Für Fahrzeugverkehr sind Schiebetüren mit ausreichender Breite die übliche Lösung. Am Lager führen wir Schiebetüren unter anderem in 250 × 250 cm und 190 × 300 cm. Alle Formate unter <a href="/kuehlhaustueren/">Kühlhaustüren</a>.</p>' },
      { q: 'Liefert Europaneel auch die Kältetechnik?', a: 'Ja. Wir bieten Kälteaggregate in den Bauformen Huckepack, Monoblock und Split an und stimmen sie auf die Anlage ab.' },
      { q: 'Wie lange dauert ein Kühlhausprojekt?', a: 'Das hängt von Größe und Umfang ab. Größere Projekte planen wir individuell und nennen Ihnen mit dem Angebot einen realistischen Zeitrahmen.' },
    ])}
  </div>
</section>

<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen-montage/', tag: 'Service', title: 'Planung & Montage', text: 'Aufmaß, Lieferung und Aufbau.' },
  { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Schiebetüren ab Lager', text: 'Formate für breite Öffnungen.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Boden, Tür und Druckausgleich.' },
  { href: '/sandwichpaneele/', tag: 'Komponenten', title: 'Sandwichpaneele', text: 'Isolierpaneele ab Lager Bottrop.' },
  { href: '/ratgeber/kuehlzelle-planen/', tag: 'Ratgeber', title: 'Kühlzelle planen: Checkliste', text: 'Was vor dem Aufmaß geklärt sein sollte.' },
  { href: '/branchen/', tag: 'Branchen', title: 'Kühlräume nach Branche', text: 'Anforderungen von Gastronomie bis Handel.' },
])}</div></section>

${ctaBand({ lead: 'secondary', secondaryHref: '/kontakt.html?projekt=kuehlhaus#anfrage', primaryHref: '/kalkulator.html?typ=mehr', title: 'Sie planen ein Kühlhaus oder eine mehrzellige Anlage?', text: 'Schildern Sie uns Ware, Temperaturen und Halle. Wir melden uns für Beratung und Aufmaß. Für einzelne Zellen und Zellenreihen sehen Sie den Richtpreis direkt im Konfigurator.' })}`;
  },
};
