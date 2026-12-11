import { icon, fig, serviceHero, benefits, konfigBand, refTiles, secHead, spec, cmp, points, checks, faq, related, ctaBand, note, linkArrow, chipRow, btn } from '../lib.mjs';

// Leistungsseite Tiefkühlzellen (Minusbereich), Aufbau 3.1 wie /kuehlzellen/.
// Fakten aus dem Bestand und den Vorgaben der Geschäftsführung (11.12.2026). Keine Preise, keine Zusagen zu Normerfüllung oder Kälteleistung.

export default {
  path: '/tiefkuehlzellen/',
  title: 'Tiefkühlzellen nach Maß für Gewerbe & Gastro | Europaneel',
  description: 'Tiefkühlzellen mit isoliertem Boden, Tiefkühltür und passender Kältetechnik, geplant für Ware bei −18 °C und kälter. Richtpreis sofort im Konfigurator.',
  updated: '2026-12-11',
  crumbs: [['Tiefkühlzellen', '/tiefkuehlzellen/']],
  service: { name: 'Tiefkühlzellen nach Maß', type: 'Planung, Lieferung und Montage von Tiefkühlzellen' },
  ogPhoto: 'kuehlzelle-monoblock-werkstatt',
  render() {
    return `${serviceHero({
      frost: true,
      eyebrow: 'Minusbereich · Tiefkühlung',
      title: 'Tiefkühlzellen nach Maß für Gewerbe und Gastronomie',
      lead: 'Tiefgefrorene Lebensmittel müssen ständig bei −18 °C oder kälter gehalten werden. Dafür braucht eine Zelle mehr als dickere Wände: einen gedämmten Boden, eine Tür, die nicht festfriert, und Kältetechnik mit ausreichender Reserve. Wir planen das als System.',
      photo: 'kuehlzelle-monoblock-werkstatt', cap: 'Anthrazitfarbene Zelle mit Kälteaggregat neben der Tür', pos: 'center 58%',
      primaryHref: '/kalkulator.html?typ=tief', secondaryHref: '/kontakt.html?projekt=tiefkuehlzelle#anfrage',
      facts: [
        ['Lagerpflicht Tiefkühlware', '−18 °C oder kälter (TLMV)'],
        ['Boden', 'Immer mit isoliertem Bodenelement'],
        ['Raumhöhen im Konfigurator', '2,20 bis 4,70 m'],
        ['Kältetechnik', 'Huckepack, Monoblock oder Split'],
      ],
    })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Tiefkühlung, als System geplant', text: 'Hülle, Boden, Tür und Kältetechnik müssen im Minusbereich zusammenpassen. Deshalb planen wir sie gemeinsam.' })}
  ${benefits([
    ['layers', 'Boden von Anfang an dabei', 'Für Tiefkühlzellen sehen wir immer ein isoliertes Bodenelement vor. Der Konfigurator berücksichtigt es automatisch.'],
    ['door-closed', 'Alle Türen auch für den Minusbereich', 'Unsere Dreh- und Schiebetüren sind auch für den Tiefkühlbereich lieferbar. Die Ausstattung der Tür klären wir im Angebot.'],
    ['ruler-dimension-line', 'Richtpreis vor der Anfrage', 'Der Konfigurator zeigt sofort einen Netto-Richtpreis für Paneele, Boden und Tür. Kältetechnik, Lieferung und Montage bieten wir separat an.'],
    ['handshake', 'Zelle und Kältetechnik aus einer Hand', 'Beratung, Aufmaß, Lieferung, Montage und auf Wunsch das passende Tiefkühlaggregat: ein Ansprechpartner bis zur Übergabe.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="anders-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'Technik', id: 'anders-t', title: 'Was eine Tiefkühlzelle anders macht als eine Kühlzelle', text: 'Zwischen Zelleninnerem und Umgebung liegen bei Tiefkühlung oft 40 Kelvin und mehr. Jede Schwachstelle der Hülle zeigt sich dann: als Eis, als Stromverbrauch oder am Boden.', stack: true })}</div>
    <div data-reveal>${points([
      ['Mehr Dämmung in Wand und Decke', 'Die nötige Paneelstärke steigt mit der Temperaturdifferenz. Welche Stärke für welche Temperatur zugelassen ist, legt der Paneelhersteller fest. Wir planen nach diesen Vorgaben.'],
      ['Ein gedämmter Boden ist Pflicht', 'Ohne Bodendämmung zieht der Frost in den Untergrund. Hersteller verlangen bei Minustemperaturen deshalb Bodenelemente als Unterfrierschutz. Bei größeren Anlagen auf der Bodenplatte kann eine Unterfrierschutzheizung hinzukommen, das prüfen wir im Angebot.'],
      ['Eine Tür, die nicht festfriert', 'Tiefkühltüren werden üblicherweise mit Rahmenheizung ausgeführt, damit die Dichtungen nicht anfrieren. Die Tür muss sich jederzeit von innen öffnen lassen.'],
      ['Druckausgleich', 'Nach dem Schließen kühlt die eingeströmte Luft ab und zieht sich zusammen, in der Zelle entsteht Unterdruck. Ein beheiztes Druckausgleichsventil sorgt dafür, dass sich die Tür trotzdem leicht öffnen lässt und die Hülle nicht belastet wird.'],
    ])}</div>
  </div>
</section>

<section class="sec" aria-labelledby="vgl-t">
  <div class="container">
    ${secHead({ eyebrow: 'Vergleich', id: 'vgl-t', title: 'Kühlzelle und Tiefkühlzelle im direkten Vergleich', text: 'Die wichtigsten Unterschiede auf einen Blick. Details klären wir im Projekt.' })}
    <div data-reveal>${cmp(['Merkmal', 'Kühlzelle (Plus)', 'Tiefkühlzelle (Minus)'], [
      ['Typischer Einsatz', 'Frischware, Getränke, Molkereiprodukte', 'Tiefkühlware, Teiglinge, Eis, Vorräte'],
      ['Boden', 'mit oder ohne Bodenelement', 'immer isolierter Boden, bei großen Anlagen zusätzlich Unterfrierschutz prüfen'],
      ['Paneelstärke', 'geringer', 'deutlich höher, je nach Hersteller und Temperatur'],
      ['Tür', 'Kühlraumtür (Dreh- oder Schiebetür)', 'Tiefkühltür, üblicherweise mit Rahmenheizung'],
      ['Druckausgleich', 'in der Regel nicht nötig', 'beheiztes Druckausgleichsventil'],
      ['Kältetechnik', 'Normalkühlaggregat', 'Tiefkühlaggregat mit Abtaufunktion'],
    ], { label: 'Vergleich Kühlzelle und Tiefkühlzelle' })}</div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="konf-t">
  <div class="container split">
    <div data-reveal>
      <p class="eyebrow">Konfiguration</p>
      <h2 id="konf-t">Was Sie für Ihre Tiefkühlzelle wählen können</h2>
      <p class="lead mt-s">Maße, Höhe, Paneelstärke und Tür legen Sie im Konfigurator selbst fest. Alles Weitere stimmen wir im Angebot mit Ihnen ab.</p>
      ${chipRow(['80 mm', '100 mm', '120 mm'], 'Paneelstärken im Konfigurator')}
      <p class="mt-m">Der Richtpreis im Konfigurator bezieht sich auf 100 mm. Für 80 mm bzw. 120 mm kann sich der Preis ändern, das Angebot erstellen wir nach Prüfung. Für den Tiefkühlbereich sind in der Regel dickere Paneele als 80 mm nötig.</p>
      <p class="mt-m">${linkArrow('Welche Paneelstärke wofür? Zum Ratgeber', '/ratgeber/paneelstaerke-kuehlzelle/')}</p>
    </div>
    <div data-reveal data-reveal-d="1">${spec([
      ['Maße', 'Länge und Breite nach Wunsch, Höhe 2,20 bis 4,70 m in 50-cm-Schritten'],
      ['Boden', 'isoliertes Bodenelement mit Siebdruckplatte, im Richtpreis enthalten'],
      ['Tür', 'Drehtür oder Schiebetür, alle Türen auch für den Tiefkühlbereich lieferbar. <a href="/kuehlhaustueren/">Kühlhaustüren</a>'],
      ['Tiefkühl-Ausstattung', 'Rahmenheizung und Druckausgleichsventil: im Angebot'],
      ['Kältetechnik', 'Huckepack, Monoblock oder Split, separat im Angebot. <a href="/kaelteaggregate/">Kälteaggregate</a>'],
      ['Zubehör auf Anfrage', 'Streifenvorhang, Zusatzbeleuchtung, Temperaturüberwachung, Druckausgleichsventil, Regale'],
      ['Kombination', 'Kühl- und Tiefkühlbereich als Kombizelle oder mehrzellige Anlage'],
    ], 'Tiefkühlzelle im Überblick')}</div>
  </div>
</section>

${konfigBand({
      title: 'Ihre Tiefkühlzelle in Minuten geplant.', href: '/kalkulator.html?typ=tief', label: 'Tiefkühlzelle konfigurieren',
      text: 'Im Konfigurator wählen Sie Maße, Höhe, Paneelstärke und Tür. Der isolierte Boden ist bei Tiefkühlung immer dabei. Die Zelle entsteht in 3D und im Grundriss, der Netto-Richtpreis für Paneele, Boden und Tür steht sofort daneben.',
      presets: [
        ['Tiefkühlzelle', '3,00 × 2,00 × 2,20 m, Boden inklusive', '/kalkulator.html?beispiel=tk'],
        ['Kombizelle', 'Kühlen und Tiefkühlen nebeneinander', '/kalkulator.html?beispiel=kombi'],
        ['Eigene Maße', 'Tiefkühlzelle frei planen', '/kalkulator.html?typ=tief'],
      ],
    })}

<section class="sec" aria-labelledby="sich-t">
  <div class="container split split--rev">
    <div data-reveal>
      <p class="eyebrow">Sicherheit und Recht</p>
      <h2 id="sich-t">Worauf Betreiber achten müssen</h2>
      <div class="prose mt-m">
        <p>Die Verordnung über tiefgefrorene Lebensmittel (TLMV) schreibt vor, dass Tiefkühlware an allen Punkten ständig bei <strong>−18 °C oder kälter</strong> gehalten wird. Die Raumtemperatur der Zelle wird deshalb so eingestellt, dass diese Grenze auch beim Be- und Entladen sicher eingehalten bleibt.</p>
        <p>Für Kühlräume gilt außerdem die DIN 8986 mit baulichen Sicherheitsanforderungen: Türen müssen sich jederzeit von innen öffnen lassen. Je nach Größe und Temperatur kommen Notruf- und Beleuchtungseinrichtungen hinzu. Die DIN EN 378-1 sieht für Kühlräume über 10 m³ unter 0 °C eine Alarmeinrichtung vor.</p>
      </div>
      <div class="mt-m">${note('Hinweis', 'Temperaturüberwachung und Dokumentation liegen in der Verantwortung des Betreibers. Welche Anforderungen für Ihre Zelle konkret gelten, klären wir in der Planung gemeinsam.', 'frost', 'thermometer-snowflake')}</div>
    </div>
    ${fig('kuehlanlage-monoblock-aggregate', { n: 2, cap: 'Mehrzellige Anlage mit Aggregaten und Schiebetüren', reveal: true, sizes: '(min-width: 1024px) 700px, 100vw' })}
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="einsatz-t"><div class="container">
  ${secHead({ eyebrow: 'Anwendungen', id: 'einsatz-t', title: 'Wo Tiefkühlzellen gebraucht werden', text: 'Häufig in Kombination mit einer Kühlzelle: als zwei getrennte Zellen oder als mehrzellige Anlage.' })}
  <ul class="uses" data-reveal>
    <li>${icon('chef-hat')}<b><a href="/branchen/gastronomie/">Gastronomie und Hotel</a></b><span>Vorräte, Eis und vorbereitete Komponenten.</span></li>
    <li>${icon('croissant')}<b><a href="/branchen/baeckerei-konditorei/">Bäckerei und Konditorei</a></b><span>Tiefgekühlte Teiglinge und Halbfabrikate.</span></li>
    <li>${icon('store')}<b><a href="/branchen/lebensmittelhandel-hofladen/">Lebensmittelhandel und Hofladen</a></b><span>Tiefkühllager hinter der Verkaufsfläche.</span></li>
    <li>${icon('forklift')}<b><a href="/branchen/#logistik">Logistik und Lager</a></b><span>Tiefkühllager mit Schiebetüren, siehe auch <a href="/kuehlhausbau/">Kühlhausbau</a>.</span></li>
  </ul>
</div></section>

<section class="sec" aria-labelledby="vorb-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'Vorbereitung', id: 'vorb-t', title: 'Vor dem Aufmaß klären', stack: true, text: 'Diese Punkte bestimmen Paneelstärke, Boden und Aggregat.' })}</div>
    <div data-reveal>${checks([
      'Welche Ware, welche Lagertemperatur und welche Menge',
      'Wie oft die Tür geöffnet und wie viel Ware täglich eingelagert wird',
      'Untergrund: ebene Bodenplatte? Aufstellung im Gebäude oder im Freien unter Dach?',
      'Wohin die Abwärme des Aggregats abgeführt werden kann',
      'Ob zusätzlich eine Kühlzelle gebraucht wird, dann planen wir beides gemeinsam',
    ])}
    <p class="mt-m">${linkArrow('Zur Planungs-Checkliste', '/ratgeber/kuehlzelle-planen/')}</p></div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="ref-t"><div class="container">
  ${secHead({ eyebrow: 'Referenzen', id: 'ref-t', title: 'Zellen und Anlagen aus unserer Montagepraxis', text: 'Echte Projekte statt Renderings. Weitere Einblicke finden Sie auf der Referenzseite.' })}
  ${refTiles([
    ['kuehlzelle-monoblock-werkstatt', 'Zelle mit Kälteaggregat neben der Tür', 'Anthrazitfarbene Paneele, Aggregat seitlich montiert.', { pos: 'center 58%' }],
    ['kuehlanlage-aggregat-schiebetueren', 'Front mit Kälteaggregat', 'Zwei Schiebetüren und ein Aggregat an der Zellenwand.'],
    ['kuehlanlage-gruen-praxis', 'Anlage mit außenliegenden Aggregaten', 'Zelle mit außen montierter Kältetechnik.'],
  ], { start: 3 })}
  <p class="mt-l" data-reveal>${btn('Alle Referenzen ansehen', '/referenzen/', { variant: 'outline' })}</p>
</div></section>

<section class="sec" aria-labelledby="faq-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen zu Tiefkühlzellen', stack: true })}</div>
    ${faq([
      { q: 'Welche Temperatur braucht eine Tiefkühlzelle?', a: 'Tiefgefrorene Lebensmittel müssen nach TLMV an allen Punkten ständig bei −18 °C oder kälter gehalten werden. Die Raumtemperatur wird in der Praxis so eingestellt, dass diese Produkttemperatur auch bei Türöffnungen und Einlagerung sicher gehalten wird.' },
      { q: 'Braucht eine Tiefkühlzelle immer einen Boden?', a: 'Ja. Ohne gedämmten Boden friert der Untergrund durch. Unser Konfigurator berücksichtigt bei Tiefkühlung deshalb automatisch ein isoliertes Bodenelement. Bei größeren Anlagen auf einer Bodenplatte kann zusätzlich eine Unterfrierschutzheizung nötig sein.' },
      { q: 'Sind alle Türen auch für den Tiefkühlbereich lieferbar?', a: '<p>Ja. Alle Dreh- und Schiebetüren, die wir anbieten, sind auch für den Minusbereich lieferbar. Formate und Bauarten finden Sie unter <a href="/kuehlhaustueren/">Kühlhaustüren</a>.</p>' },
      { q: 'Wozu dient die Heizung an der Tiefkühltür?', a: 'Die Rahmenheizung verhindert, dass Dichtungen und Rahmen anfrieren. So bleibt die Tür leicht zu öffnen und schließt dauerhaft dicht.' },
      { q: 'Was ist ein Druckausgleichsventil?', a: 'Strömt beim Öffnen warme Luft in die Zelle, kühlt sie nach dem Schließen ab und zieht sich zusammen. Es entsteht Unterdruck. Das beheizte Ventil gleicht ihn aus, damit sich die Tür leicht öffnen lässt und die Paneele nicht belastet werden.' },
      { q: 'Kann ich Kühl- und Tiefkühlzelle kombinieren?', a: '<p>Ja. Beide Bereiche lassen sich als getrennte Zellen oder als mehrzellige Anlage planen. Wichtig sind dann Türanordnung, Wege und die Abwärme beider Aggregate. Im <a href="/kalkulator.html?beispiel=kombi">Konfigurator</a> stellen Sie eine Kombizelle zusammen: Er zeigt die Summe der Einzelzellen als Richtwert, Trennwände und Verbindungen kalkulieren wir im Angebot.</p>' },
    ])}
  </div>
</section>

<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen/', tag: 'Pluskühlung', title: 'Kühlzellen nach Maß', text: 'Mit oder ohne Boden, Dreh- oder Schiebetür.' },
  { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Monoblock, Huckepack oder Split im Vergleich.' },
  { href: '/ratgeber/paneelstaerke-kuehlzelle/', tag: 'Ratgeber', title: 'Welche Paneelstärke?', text: 'Dämmstärke und U-Wert nach Temperatur.' },
  { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlraumtüren ab Lager', text: 'Dreh- und Schiebetüren für Kühl- und Tiefkühlräume.' },
  { href: '/ratgeber/kuehlzelle-fehler-vermeiden/', tag: 'Ratgeber', title: 'Häufige Fehler vermeiden', text: 'Boden, Tür und Abwärme richtig planen.' },
  { href: '/ratgeber/kuehlzelle-stromverbrauch/', tag: 'Ratgeber', title: 'Stromverbrauch einer Kühlzelle', text: 'Warum Tiefkühlung mehr Energie braucht.' },
])}</div></section>

${ctaBand({ title: 'Ihre Tiefkühlzelle: Richtpreis in wenigen Schritten.', text: 'Konfigurieren Sie Maße, Paneelstärke und Tür online und sehen Sie sofort einen Netto-Richtpreis, ohne Registrierung. Oder schildern Sie uns Ihr Projekt, wir melden uns mit einem schriftlichen Angebot.', primaryHref: '/kalkulator.html?typ=tief', secondaryHref: '/kontakt.html?projekt=tiefkuehlzelle#anfrage' })}`;
  },
};
