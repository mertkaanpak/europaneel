import { icon, serviceHero, secHead, related, ctaBand, zoomTile, konfigBand, btn } from '../lib.mjs';

// Referenzen-Galerie: ausschließlich echte, freigegebene Fotos eigener Projekte und des Standorts.
// Titel und Texte beschreiben nur, was auf dem Foto zu sehen ist. Keine Kundennamen, Orte, Maße oder Branchen,
// solange die Geschäftsführung sie nicht je Projekt liefert (siehe docs/OFFENE-FRAGEN.md).
// Filter-Merkmale (tags) sind sichtbare Eigenschaften: anlage | zelle | schiebe | dreh | aggregat | farbe | standort
const FILTER = [
  ['alle', 'Alle'],
  ['anlage', 'Mehrzellige Anlagen'],
  ['zelle', 'Einzelne Zellen'],
  ['schiebe', 'Schiebetüren'],
  ['dreh', 'Drehtüren'],
  ['aggregat', 'Mit Kälteaggregat'],
  ['farbe', 'Farbige Paneele'],
  ['standort', 'Lager & Standort'],
];
const FOTOS = [
  ['kuehlanlage-rot-praxis', 'Mehrteilige Anlage mit roten Paneelen', 'Lange Front in einer Halle.', ['anlage', 'farbe']],
  ['kuehlanlage-mehrzellig-montage', 'Mehrzellige Anlage in der Montagephase', 'Drei Zellen mit Schiebetüren, Hubarbeitsbühne für den Deckenanschluss.', ['anlage', 'schiebe']],
  ['kuehlzelle-tuerreihe-praxis', 'Weiße Kühlzelle mit mehreren Türen', 'Türen nebeneinander in einer Front.', ['zelle', 'dreh']],
  ['kuehlanlage-gruen-praxis', 'Kühlzelle mit außenliegenden Aggregaten', 'Aggregate an der Außenseite der Zelle.', ['zelle', 'aggregat', 'dreh', 'farbe']],
  ['kuehlanlage-mehrzellig-hochformat', 'Langgestreckte Anlage mit drei Schiebetüren', 'Blick entlang der Front in der Halle.', ['anlage', 'schiebe']],
  ['kuehlzelle-anthrazit-fliesenboden', 'Zelle in Anthrazit auf Fliesenboden', 'Schiebetür in einem gefliesten Innenraum.', ['zelle', 'schiebe', 'farbe']],
  ['kuehlanlage-monoblock-aggregate', 'Anlage mit wandmontierten Aggregaten', 'Schiebetüren und Kälteaggregate an der Außenwand.', ['anlage', 'schiebe', 'aggregat']],
  ['kuehlanlage-dunkel-praxis', 'Dunkle Kühlzelle unter einem Glasdach', 'Anthrazitfarbene Paneele, weiße Schiebetür.', ['zelle', 'schiebe', 'farbe']],
  ['kuehlzellen-schiebetueren-halle', 'Zwei Zellen mit Schiebetüren', 'Große weiße Zellen in einer Industriehalle.', ['anlage', 'schiebe']],
  ['kuehlzelle-monoblock-werkstatt', 'Zelle mit Kälteaggregat neben der Tür', 'Anthrazitfarbene Zelle mit seitlich montiertem Aggregat.', ['zelle', 'aggregat', 'farbe']],
  ['kuehlanlage-schiebetuer-praxis', 'Mehrteilige Anlage mit Schiebetür', 'Weiße Paneele in einer Halle.', ['anlage', 'schiebe']],
  ['kuehlzelle-anthrazit-schiebetuer', 'Zelle in Anthrazit mit Schiebetür', 'Dunkle Paneele mit weißer Kühlhaus-Schiebetür.', ['zelle', 'schiebe', 'farbe']],
  ['kuehlanlage-aggregat-schiebetueren', 'Front mit Kälteaggregat', 'Zwei Schiebetüren und ein Aggregat über der Zellenwand.', ['anlage', 'schiebe', 'aggregat']],
  ['kuehlzelle-drehtuer-kompakt', 'Kompakte Zelle mit Drehtür', 'Weiße Paneele, Bodenelement und Drehtür.', ['zelle', 'dreh']],
  ['kuehlzelle-offene-tuer-praxis', 'Kühlzelle mit geöffneter Tür', 'Weiße Zelle in einer Halle.', ['zelle', 'dreh']],
  ['kuehlzelle-tuer-praxis', 'Kühlzelle mit Tür', 'Weiße Zelle in einer Halle.', ['zelle', 'dreh']],
  ['europaneel-lager-bottrop', 'Paneellager in Bottrop', 'Gestapelte Sandwichpaneele in unserer Lagerhalle.', ['standort']],
  ['europaneel-werkstatt-bottrop', 'Werkstatt in Bottrop', 'Werkstatthalle der Europaneel GmbH.', ['standort']],
  ['europaneel-standort-bottrop', 'Firmengelände am Rhein-Herne-Kanal', 'Standort der Europaneel GmbH in Bottrop.', ['standort']],
];
const anzahl = (f) => (f === 'alle' ? FOTOS.length : FOTOS.filter((x) => x[3].includes(f)).length);

export default {
  path: '/referenzen/',
  title: 'Referenzen: Kühlzellen- & Kühlhausprojekte | Europaneel',
  description: 'Referenzen von Europaneel: mehrzellige Kühlanlagen, Kühlzellen mit Schiebe- und Drehtüren, montierte Kälteaggregate. Echte Fotos, nach Merkmal filterbar.',
  updated: '2026-12-11',
  pageType: 'CollectionPage',
  crumbs: [['Referenzen', '/referenzen/']],
  ogPhoto: 'kuehlzellen-schiebetueren-halle',
  render() {
    return `${serviceHero({
      eyebrow: 'Referenzen',
      title: 'Kühlzellen und Kühlanlagen aus unserer Praxis',
      lead: 'Über 1.000 Kühlzellen haben wir bereits montiert. Hier zeigen wir eine Auswahl, fotografiert auf der Baustelle und nicht gerendert: von der kompakten Zelle mit Drehtür bis zur mehrzelligen Anlage mit Schiebetüren und Kältetechnik.',
      photo: 'kuehlzellen-schiebetueren-halle', cap: 'Zwei große Kühlzellen mit Schiebetüren in einer Industriehalle',
      lead2nd: true, secondaryLabel: 'Ähnliches Projekt anfragen',
      facts: [
        ['Montiert', '<b data-count="1000" data-suffix="+">1.000+</b> Kühlzellen'],
        ['Erfahrung', 'Kühlraumbau <b>seit 2009</b>'],
        ['Einsatzgebiet', '<b>bundesweit</b>'],
        ['Fotos', `<b>${FOTOS.length}</b> echte Aufnahmen`],
      ],
    })}

<section class="sec" aria-labelledby="gal-t"><div class="container">
  ${secHead({ eyebrow: 'Galerie', id: 'gal-t', title: 'Projekte nach Merkmal ansehen', text: 'Wählen Sie ein Merkmal, um passende Fotos zu sehen. Ein Klick auf ein Foto öffnet die Großansicht.' })}
  <div class="gfilter" data-gfilter role="group" aria-label="Fotos filtern"><span class="gfilter__label" aria-hidden="true">Filter</span>${FILTER.map(([id, label]) => `<button type="button" data-f="${id}" aria-pressed="${id === 'alle'}">${label}<small>${anzahl(id)}</small></button>`).join('')}<span class="gfilter__count" data-gcount role="status">${FOTOS.length} Fotos</span></div>
  <div class="gal" data-gal>${FOTOS.map(([slug, title, text, tags], i) => zoomTile(slug, { title, text, tags, n: i + 1, natural: true, reveal: false, sizes: '(min-width: 900px) 400px, (min-width: 520px) 50vw, 100vw' })).join('')}</div>
  <p class="table-note">Die Fotos zeigen eigene Projekte und unseren Standort. Projektdaten wie Ort oder Branche nennen wir nur mit Zustimmung der Kunden, deshalb beschreiben die Bildtexte, was zu sehen ist.</p>
</div></section>

<section class="sec sec--surface" aria-labelledby="weg-t"><div class="container split split--center">
  <div data-reveal><p class="eyebrow">Ihr Projekt</p><h2 id="weg-t">Vom Foto zur eigenen Anlage</h2>
    <p class="lead mt-s">Sie haben eine ähnliche Anlage vor Augen? Schicken Sie uns ein Foto oder eine Skizze Ihres Aufstellorts. Für einzelne Zellen sehen Sie den Richtpreis sofort im Konfigurator, größere Anlagen planen wir persönlich.</p>
    <div class="btn-row mt-m">${btn('Großprojekt anfragen', '/kontakt.html?projekt=kuehlhaus#anfrage', { variant: 'dark' })}${btn('Kühlzelle konfigurieren', '/kalkulator.html', { variant: 'outline', icon: false })}</div></div>
  <ul class="uses" data-reveal data-reveal-d="1" style="grid-template-columns:minmax(0,1fr)">
    <li>${icon('snowflake')}<b><a href="/kuehlzellen/">Kühlzellen nach Maß</a></b><span>Einzelne Zellen für Küche, Laden und Lager.</span></li>
    <li>${icon('thermometer-snowflake')}<b><a href="/tiefkuehlzellen/">Tiefkühlzellen</a></b><span>Minusbereich mit isoliertem Boden.</span></li>
    <li>${icon('warehouse')}<b><a href="/kuehlhausbau/">Kühlhausbau</a></b><span>Mehrzellige Anlagen und Kühllager in Hallen.</span></li>
    <li>${icon('door-closed')}<b><a href="/kuehlhaustueren/">Kühlraumtüren</a></b><span>Dreh- und Schiebetüren, wie auf den Fotos zu sehen.</span></li>
  </ul>
</div></section>

${konfigBand({ title: 'Planen Sie Ihre eigene Zelle.', presets: [
    ['Kühlzelle', 'Pluskühlung, mit oder ohne Boden', '/kalkulator.html?typ=normal'],
    ['Tiefkühlzelle', 'Minusbereich, Boden inklusive', '/kalkulator.html?typ=tief'],
    ['Kombizelle', 'Kühlen und Tiefkühlen nebeneinander', '/kalkulator.html?beispiel=kombi'],
    ['Mehrzellige Anlage', 'Zwei bis vier Zellen in einer Reihe', '/kalkulator.html?typ=mehr'],
  ], presetLabel: 'Im Konfigurator starten' })}

<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen-montage/', tag: 'Service', title: 'Planung & Montage', text: 'So läuft ein Projekt ab.' },
  { href: '/kaelteaggregate/', tag: 'Komponenten', title: 'Kälteaggregate', text: 'Huckepack, Monoblock und Split.' },
  { href: '/sandwichpaneele/', tag: 'Komponenten', title: 'Sandwichpaneele', text: 'Wand- und Dachpaneele ab Lager.' },
  { href: '/branchen/', tag: 'Branchen', title: 'Kühlräume nach Branche', text: 'Von Gastronomie bis Logistik.' },
  { href: '/unternehmen/', tag: 'Unternehmen', title: 'Über Europaneel', text: 'Lager, Werkstatt und Beratung in Bottrop.' },
  { href: '/ratgeber/', tag: 'Ratgeber', title: 'Fachwissen zu Kühlzellen', text: 'Kosten, Planung, Paneelstärke.' },
])}</div></section>

${ctaBand({ lead: 'secondary', title: 'Ein ähnliches Projekt geplant?', text: 'Erzählen Sie uns, was Sie kühlen möchten. Wir zeigen Ihnen gern weitere Beispiele aus unserer Praxis.' })}`;
  },
};
