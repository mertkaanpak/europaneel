import { serviceHero, benefits, konfigBand, refTiles, fig, secHead, cmp, points, checks, faq, related, ctaBand, note, linkArrow, btn } from '../lib.mjs';

// Leistungsseite Kälteaggregate (Aufbau 3.1). Keine Hersteller-, Leistungs- oder Verbrauchsangaben, keine Preise:
// Die Kältetechnik wird im Angebot ausgelegt (Volumen allein reicht dafür nicht).
const ANFRAGE = '/kontakt.html?projekt=aggregat#anfrage';

export default {
  path: '/kaelteaggregate/',
  title: 'Kälteaggregate für Kühlzellen: Monoblock, Split | Europaneel',
  description: 'Kälteaggregate für Kühl- und Tiefkühlzellen: Huckepack, Monoblock und Split im Vergleich. Aufstellung, Abwärme und Kältemittel nach F-Gase-Verordnung.',
  updated: '2026-12-11',
  crumbs: [['Kälteaggregate', '/kaelteaggregate/']],
  service: { name: 'Kälteaggregate für Kühlzellen', type: 'Lieferung von Kälteaggregaten für Kühl- und Tiefkühlzellen' },
  ogPhoto: 'kuehlanlage-aggregat-schiebetueren',
  render() {
    return `${serviceHero({
      eyebrow: 'Kältetechnik',
      title: 'Kälteaggregate für Kühlzellen und Kühlhäuser',
      lead: 'Ohne Kältetechnik ist eine Kühlzelle nur ein gut gedämmter Raum. Wir bieten Aggregate in den gängigen Bauformen Huckepack, Monoblock und Split an, abgestimmt auf Zellengröße, Temperatur und Aufstellort.',
      photo: 'kuehlanlage-aggregat-schiebetueren', cap: 'Kälteaggregat über der Front einer mehrzelligen Anlage',
      secondaryLabel: 'Kältetechnik anfragen', secondaryHref: ANFRAGE,
      facts: [
        ['Bauformen', 'Huckepack, Monoblock, Split'],
        ['Einsatz', 'Kühlung und Tiefkühlung'],
        ['Abstimmung', 'Volumen, Temperatur, Aufstellort'],
        ['Kältemittel', 'nach F-Gase-VO (EU) 2024/573'],
      ],
    })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Kältetechnik, die zur Zelle passt', text: 'Wer Zelle und Aggregat zusammen plant, stimmt Größe, Temperatur und Aufstellort von Anfang an aufeinander ab.' })}
  ${benefits([
    ['handshake', 'Zelle und Aggregat aus einer Hand', 'Beratung, Aufmaß, Planung, Lieferung und Montage kommen von uns, auf Wunsch inklusive Kältetechnik. Sie haben einen Ansprechpartner.'],
    ['sliders-horizontal', 'Drei Bauformen zur Wahl', 'Huckepack, Monoblock oder Split: Wir schlagen die Bauform vor, die zu Kältebedarf, Aufstellraum und Abwärme passt.'],
    ['clipboard-check', 'Auslegung nach Ihrem Betrieb', 'Volumen allein reicht nicht. Wir fragen nach Solltemperatur, Ware, Türöffnungen und Aufstellort, bevor wir ein Aggregat anbieten.'],
    ['file-text', 'Alles in einem Angebot', 'Das passende Aggregat nennen wir im schriftlichen Angebot, zusammen mit Zelle, Tür, Lieferung und Montage.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="bauf-t">
  <div class="container">
    ${secHead({ eyebrow: 'Bauformen', id: 'bauf-t', title: 'Huckepack, Monoblock oder Split: die Unterschiede', text: 'Alle drei kühlen zuverlässig. Sie unterscheiden sich darin, wo die Technik sitzt, wohin die Abwärme geht und wie aufwendig die Installation ist.' })}
    <div data-reveal>${cmp(['', 'Huckepack', 'Monoblock', 'Split'], [
      ['Aufbau', 'steckerfertiges Gerät, das in die Zellenwand eingehängt wird', 'kompaktes Gerät mit werkseitig gefülltem, geschlossenem Kältekreis', 'Verflüssigungssatz außerhalb, Verdampfer in der Zelle, verbunden über Kältemittelleitungen'],
      ['Abwärme', 'in den Aufstellraum', 'in den Aufstellraum', 'dort, wo der Verflüssigungssatz steht, zum Beispiel im Freien'],
      ['Installation', 'gering, keine Kältemittelleitungen vor Ort', 'gering, keine Kältemittelleitungen vor Ort', 'höher: Leitungen werden vor Ort von zertifiziertem Fachpersonal verlegt'],
      ['Typisch für', 'kleinere und mittlere Zellen', 'kleinere und mittlere Zellen', 'großen Kältebedarf, warme Aufstellräume, Kühlhäuser'],
    ], { label: 'Vergleich der Aggregat-Bauformen', note: 'Deckenaggregate sind eine eigene Bauform: Sie sitzen auf der Zellendecke, die dafür gegebenenfalls verstärkt werden muss.' })}</div>
  </div>
</section>

<section class="sec" aria-labelledby="ausw-t"><div class="container">
  ${secHead({ eyebrow: 'Auswahlhilfe', id: 'ausw-t', title: 'Woran sich die Wahl des Aggregats entscheidet', text: 'Die Größe der Zelle ist nur eine von mehreren Angaben. Für ein belastbares Angebot brauchen wir ein Bild von Ihrem Betrieb.' })}
  <div class="split split--even split--center">
    ${fig('kuehlanlage-wandaggregate-halle', { n: 2, cap: 'An der Zellenwand montierte Aggregate', ratio: '43', reveal: true, sizes: '(min-width: 1024px) 600px, 100vw' })}
    <div data-reveal data-reveal-d="1"><h3 class="eyebrow">Vier Fragen vor jeder Empfehlung</h3>${points([
      ['Kältebedarf', 'Volumen, Solltemperatur, Häufigkeit der Türöffnungen und die Menge täglich eingelagerter Ware bestimmen, wie viel Kälteleistung nötig ist, plus Reserve für warme Tage.'],
      ['Aufstellort und Abwärme', 'Steckerfertige Geräte geben ihre Wärme an den Raum ab, in dem die Zelle steht. Der Raum muss gut belüftet sein, sonst heizt er sich auf und das Aggregat arbeitet ineffizient.'],
      ['Geräusch und Platz', 'Wo es leise sein muss oder kein Platz für die Abwärme ist, kann ein außen aufgestellter Verflüssigungssatz die bessere Lösung sein.'],
      ['Tiefkühlung', 'Tiefkühlaggregate müssen den Verdampfer regelmäßig abtauen. Das gehört zur Auslegung genauso wie die Wahl des Kältemittels.'],
    ])}</div>
  </div>
  <div class="split split--even mt-xl">
    <div data-reveal>
      <h3 id="angaben">Diese Angaben helfen uns bei der Auslegung</h3>
      <p class="mt-s">Je mehr davon bekannt ist, desto genauer wird das Angebot. Was vor dem Angebot geklärt werden sollte, steht ausführlich in der <a href="/ratgeber/kuehlzelle-planen/">Checkliste zum Planen einer Kühlzelle</a>.</p>
    </div>
    <div data-reveal data-reveal-d="1">${checks([
      'Maße der Zelle und gewünschte Solltemperatur',
      'Welche Ware gelagert wird und wie viel täglich warm eingebracht wird',
      'Wie oft die Tür geöffnet wird',
      'Aufstellort: im Gebäude oder im Freien, Belüftung und Abwärme',
      'Stromanschluss vor Ort, falls bekannt',
      'Möglichkeit für den Kondensatablauf',
    ])}</div>
  </div>
</div></section>

${konfigBand({
  title: 'Zelle konfigurieren, Kältetechnik als Wunsch angeben.',
  text: 'Im Konfigurator planen Sie die Zelle und sehen sofort den Netto-Richtpreis für Paneele und Tür. Im Schritt „Technik &amp; Zubehör“ geben Sie die gewünschte Bauform, den Aufstellort und den Stromanschluss an oder wählen „Beratung gewünscht“. Das Aggregat legen wir danach aus und nennen es im Angebot.',
  facts: ['Bauform als Wunsch wählbar', 'Kältetechnik: Preis im Angebot', 'Auch ohne Kältetechnik konfigurierbar', 'Der Richtpreis ist kein verbindliches Angebot'],
})}

<section class="sec" aria-labelledby="fgas-t">
  <div class="container split split--rev">
    <div data-reveal>
      <p class="eyebrow">Kältemittel</p>
      <h2 id="fgas-t">Was die F-Gase-Verordnung bedeutet</h2>
      <div class="prose mt-m">
        <p>Die EU-Verordnung über fluorierte Treibhausgase (EU) 2024/573 begrenzt den Einsatz klimaschädlicher Kältemittel schrittweise. Für Kühlzellen ist vor allem relevant:</p>
        <ul>
          <li>Neue <strong>in sich geschlossene</strong> Kälteanlagen mit fluorierten Gasen mit einem Treibhauspotenzial (GWP) von 150 oder mehr dürfen seit dem 1. Januar 2025 nicht mehr in Verkehr gebracht werden.</li>
          <li>Für weitere Anlagen wie Split-Systeme gelten Verbote für GWP ≥ 150 erst ab 2030.</li>
          <li>Bestehende Anlagen dürfen weiter betrieben werden; für die Wartung mit frischen Kältemitteln mit sehr hohem GWP gelten seit 2025 Einschränkungen.</li>
        </ul>
        <p>In steckerfertigen Geräten kommen deshalb zunehmend natürliche Kältemittel wie Propan (R290) zum Einsatz.</p>
      </div>
    </div>
    <div data-reveal data-reveal-d="1">${note('Hinweis', 'Diese Übersicht ersetzt keine Rechtsberatung. Welche Vorgaben für Ihre Anlage gelten, etwa beim Austausch eines älteren Aggregats, besprechen wir im Projekt.', '', 'scale')}
      <p class="mt-m">Mehr zum Aufbau der Zelle: <a href="/kuehlzellen/">Kühlzellen nach Maß</a> und <a href="/tiefkuehlzellen/">Tiefkühlzellen</a>. Wie sich die Kältetechnik auf den Gesamtpreis auswirkt, erklärt der Ratgeber <a href="/ratgeber/kuehlzelle-kosten/">Was kostet eine Kühlzelle?</a></p></div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="ref-t"><div class="container">
  ${secHead({ eyebrow: 'Referenzen', id: 'ref-t', title: 'Anlagen mit montierter Kältetechnik', text: 'Aggregate an Zellen aus unserer Montagepraxis.' })}
  ${refTiles([
    ['kuehlanlage-gruen-praxis', 'Kühlzelle mit außenliegenden Aggregaten', 'Aggregate außen an der Zelle.'],
    ['kuehlzelle-monoblock-werkstatt', 'Zelle mit Kälteaggregat neben der Tür', 'Anthrazitfarbene Zelle mit seitlich montiertem Aggregat.', { pos: 'center 30%' }],
    ['kuehlanlage-wandaggregate-halle', 'Anlage mit wandmontierten Aggregaten', 'Schiebetüren und Kälteaggregate an der Außenwand.'],
  ], { start: 3 })}
  <p class="mt-l" data-reveal>${btn('Alle Referenzen ansehen', '/referenzen/', { variant: 'outline' })}</p>
</div></section>

<section class="sec" aria-labelledby="faq-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen zu Kälteaggregaten', stack: true })}</div>
    ${faq([
      { q: 'Welches Aggregat passt zu meiner Kühlzelle?', a: 'Für kleinere und mittlere Zellen sind steckerfertige Huckepack- oder Monoblock-Geräte meist die einfachste Lösung. Bei großem Kältebedarf, warmen Aufstellräumen oder wenn die Abwärme nach draußen soll, ist eine Split-Lösung sinnvoll. Wir legen das Aggregat anhand von Volumen, Temperatur und Nutzung aus.' },
      { q: 'Wohin geht die Abwärme?', a: 'Bei Huckepack- und Monoblock-Geräten in den Raum, in dem die Zelle steht. Er muss daher gut belüftet sein. Bei Split-Anlagen dorthin, wo der Verflüssigungssatz aufgestellt wird, zum Beispiel im Freien.' },
      { q: 'Ist das Aggregat im Richtpreis des Konfigurators enthalten?', a: 'Nein. Der Konfigurator zeigt einen Richtpreis für Paneele und Tür. Die gewünschte Bauform können Sie dort angeben, das passende Aggregat bieten wir separat an.' },
      { q: 'Kann ich eine Kühlzelle ohne Aggregat bestellen?', a: '<p>Ja. Im <a href="/kalkulator.html">Konfigurator</a> wählen Sie dafür „Ohne Kältetechnik“, zum Beispiel wenn ein Aggregat vorhanden ist oder bauseits kommt.</p>' },
      { q: 'Kann ein vorhandenes Aggregat weiter genutzt werden?', a: 'Das hängt von Zustand, Leistung und Kältemittel ab. Bestehende Anlagen dürfen grundsätzlich weiter betrieben werden; ob das Gerät zur neuen oder erweiterten Zelle passt, prüfen wir im Einzelfall.' },
    ])}
  </div>
</section>

<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Zelle und Kältetechnik aus einer Hand.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Aggregate mit Abtaufunktion.' },
  { href: '/kuehlzellen-montage/', tag: 'Service', title: 'Planung & Montage', text: 'Aufstellort und Abwärme vorab klären.' },
  { href: '/kuehlhausbau/', tag: 'Projekte', title: 'Kühlhausbau', text: 'Kältetechnik für mehrzellige Anlagen.' },
  { href: '/rechner/kaeltetechnik/', tag: 'Planungshilfe', title: 'Kältetechnik-Berater', text: 'Vier Fragen, eine Tendenz zur Bauform.' },
  { href: '/ratgeber/monoblock-oder-split/', tag: 'Ratgeber', title: 'Monoblock, Huckepack oder Split?', text: 'Die Bauformen ausführlich verglichen.' },
  { href: '/ratgeber/kuehlzelle-stromverbrauch/', tag: 'Ratgeber', title: 'Stromverbrauch einer Kühlzelle', text: 'Wovon der Energiebedarf abhängt.' },
])}</div></section>

${ctaBand({ lead: 'secondary', secondaryHref: ANFRAGE, title: 'Welches Aggregat passt zu Ihrer Zelle?', text: 'Nennen Sie uns Zellenmaße, Temperatur und Aufstellort. Wir schlagen Ihnen eine passende Kältelösung vor.' })}`;
  },
};
