import { icon, serviceHero, benefits, konfigBand, refTiles, feature, secHead, cmp, points, checks, faq, related, ctaBand, note, linkArrow, btn } from '../lib.mjs';

// Branchenseiten im Aufbau 3.1: Hero mit echtem Anlagenfoto und Eckdaten → Vorteile → Anforderungen und Technik
// → empfohlene Lösungen → Konfigurator-Band → Referenzen → FAQ → interne Links → CTA.
// Die Fotos zeigen Anlagen von Europaneel, aber keinen bestimmten Kunden: Bildunterschriften beschreiben nur, was zu sehen ist.
// Fakten nur aus dem Bestand, dem Faktenblatt und den Vorgaben der Geschäftsführung (11.12.2026). Keine Preise, keine Kundennamen.

const TEMP_NOTE = 'Höchsttemperaturen der Ware nach VO (EG) 853/2004, Tier-LMHV, TLMV bzw. DIN 10508 (zusammengefasst im Merkblatt des LAVES Niedersachsen). Auszug ohne Gewähr, maßgeblich sind die jeweils geltenden Vorschriften.';
const ZUBEHOER_NOTE = '<p>Streifenvorhang, Zusatzbeleuchtung, Temperaturüberwachung, Druckausgleichsventil und Regale können Sie im Konfigurator vormerken. Diese Positionen nennen wir im Angebot.</p>';
const KOMBI = '/kalkulator.html?beispiel=kombi';

// Lösungskarten: [icon, Titel, Text, Linktext, href]
const solutions = (cards) => `<div class="grid g-3">${cards.map(([ic, h, p, l, href], i) => `<article class="card" data-reveal${i % 3 ? ` data-reveal-d="${i % 3}"` : ''}><span class="card__icon">${icon(ic)}</span><h3>${h}</h3><p>${p}</p>${linkArrow(l, href)}</article>`).join('')}</div>`;
const refSec = (title, text, tiles, surface) => `<section class="sec${surface ? ' sec--surface' : ''}" aria-labelledby="ref-t"><div class="container">
  ${secHead({ eyebrow: 'Referenzen', id: 'ref-t', title, text })}
  ${refTiles(tiles, { start: 2 })}
  <p class="mt-l" data-reveal>${btn('Alle Referenzen ansehen', '/referenzen/', { variant: 'outline' })}</p>
</div></section>`;

/* ------------------------------------------------------------ Hub */
const SECTIONS = [
  { id: 'gastronomie', icon: 'chef-hat', title: 'Gastronomie, Hotel & Catering', link: '/branchen/gastronomie/', text: 'Wenig Platz, viele Warengruppen und tägliche Anlieferungen: In Restaurants und Hotels arbeiten Kühl- und Tiefkühlzelle meist Hand in Hand. Entscheidend sind kurze Wege zur Küche, eine Tür, die den Betrieb nicht ausbremst, und ein Aggregat, das die Küche nicht zusätzlich aufheizt.' },
  { id: 'metzgerei', icon: 'beef', title: 'Metzgerei & Fleischerei', link: '/branchen/metzgerei/', text: 'Für Fleisch, Hackfleisch und Fleischzubereitungen gelten unterschiedliche gesetzliche Höchsttemperaturen. Daraus ergibt sich, ob eine Zelle genügt oder mehrere Temperaturzonen sinnvoll sind. Dazu kommen reinigungsfreundliche Oberflächen und belastbare Böden.' },
  { id: 'baeckerei', icon: 'croissant', title: 'Bäckerei & Konditorei', link: '/branchen/baeckerei-konditorei/', text: 'Tiefgekühlte Teiglinge und Halbfabrikate verlangen eine Tiefkühlzelle, Sahne, Cremes und Füllungen eine zuverlässige Pluskühlung. Weil in Backstuben viel gereinigt wird und Mehlstaub anfällt, zählen glatte, abwaschbare Oberflächen und dichte Anschlüsse.' },
  { id: 'handel', icon: 'store', title: 'Lebensmittelhandel & Hofladen', link: '/branchen/lebensmittelhandel-hofladen/', text: 'Hinter der Verkaufsfläche lagern Molkereiprodukte, Fleisch, Obst und Gemüse und Tiefkühlware, jeweils mit eigenen Temperaturanforderungen. Häufige Türöffnungen beim Auffüllen machen den Streifenvorhang zu einem echten Energiethema.' },
  { id: 'produktion', icon: 'factory', title: 'Lebensmittelproduktion', text: 'In der Produktion werden Rohware, Zwischen- und Fertigprodukte oft getrennt gekühlt. Hygienerechtlich müssen Wände und Böden leicht zu reinigen und abriebfest sein. Wo nass gereinigt wird, empfehlen Hersteller robuste Oberflächen wie Edelstahl.' },
  { id: 'logistik', icon: 'forklift', title: 'Logistik & Lager', more: ['Kühlhausbau', '/kuehlhausbau/'], text: 'Kühllager für Paletten brauchen breite Schiebetüren und Böden, die Hubwagen und Stapler tragen. Bei Tiefkühlbereichen auf der Bodenplatte gehört der Schutz gegen Frost im Untergrund in die Planung.' },
  { id: 'pharma', icon: 'pill', title: 'Pharma & Apotheken', text: 'Viele kühlpflichtige Arzneimittel werden zwischen 2 und 8 °C gelagert. Für den pharmazeutischen Großhandel gelten zusätzlich die GDP-Leitlinien mit Anforderungen an Temperaturüberwachung und Temperaturnachweis. Diese Pflichten liegen beim Betreiber und gehören von Anfang an in die Planung.' },
  { id: 'catering', icon: 'utensils', title: 'Catering & Großküchen', more: ['Kombizelle konfigurieren', KOMBI], text: 'Großküchen trennen Rohware und zubereitete Speisen, um Kreuzkontaminationen zu vermeiden. Mehrere kleinere Zellen oder eine mehrzellige Anlage mit getrennten Türen sind deshalb oft sinnvoller als ein großer Raum.' },
];

const hub = {
  path: '/branchen/',
  title: 'Kühlzellen für Gastronomie, Handel & Industrie | Europaneel',
  description: 'Kühl- und Tiefkühlzellen für Gastronomie, Metzgerei, Bäckerei, Handel, Produktion, Logistik und Pharma: was jede Branche an Temperatur und Hygiene braucht.',
  updated: '2026-12-11',
  pageType: 'CollectionPage',
  bodyClass: 'ind-page',
  crumbs: [['Branchen', '/branchen/']],
  ogPhoto: 'kuehlanlage-gruen-praxis',
  render: () => `${serviceHero({
    eyebrow: 'Branchen',
    title: 'Kühlzellen für Betriebe, in denen die Kühlkette zählt',
    lead: 'Lebensmittelrecht, Warenfluss und Platz unterscheiden sich je Branche. Deshalb planen wir Zelle, Tür und Kältetechnik nach Ihrem Betrieb und nicht nach einem Katalog.',
    photo: 'kuehlanlage-gruen-praxis', cap: 'Kühlzelle mit außenliegenden Aggregaten',
    facts: [
      ['Erfahrung', 'Kühlraumbau seit 2009'],
      ['Montiert', '1.000+ Kühlzellen'],
      ['Temperaturbereiche', 'Plus- und Tiefkühlung, auch kombiniert'],
      ['Lieferung und Montage', 'Bundesweit, in der Regel 1–2 Wochen'],
    ],
  })}

<section class="sec" aria-labelledby="ueber-t"><div class="container">
  ${secHead({ eyebrow: 'Überblick', id: 'ueber-t', title: 'Acht Branchen, acht Anforderungsprofile', text: 'Vier Branchen haben eine eigene Seite mit Temperaturtabellen und Planungshinweisen. Die übrigen finden Sie als Abschnitt weiter unten.' })}
  <nav class="ind" aria-label="Branchen-Sprungmarken" data-reveal>${SECTIONS.map((s) => `<a href="${s.link || '#' + s.id}">${icon(s.icon)}<b>${s.title}</b><small>${s.link ? 'Eigene Seite' : 'Abschnitt'}</small><span class="more">${s.link ? 'Ansehen' : 'Lesen'}${icon('arrow-right')}</span></a>`).join('')}</nav>
</div></section>

<section class="sec sec--surface" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Was in jeder Branche gleich bleibt', text: 'Die Anforderungen unterscheiden sich, unsere Arbeitsweise nicht.' })}
  ${benefits([
    ['pencil-ruler', 'Planung nach Ware und Ablauf', 'Wir fragen zuerst, was gelagert wird, wie oft die Tür aufgeht und womit Sie in die Zelle fahren. Daraus ergeben sich Maße, Boden, Tür und Kältetechnik.'],
    ['thermometer-snowflake', 'Plus- und Tiefkühlung', 'Kühlzelle, Tiefkühlzelle oder beides nebeneinander als Kombizelle. Alle Türen, die wir anbieten, liefern wir auch für den Tiefkühlbereich.'],
    ['warehouse', 'Material ab Lager Bottrop', 'Paneele und Türen halten wir am Lager vor. Lieferung und Montage sind in der Regel innerhalb von 1–2 Wochen möglich.'],
    ['handshake', 'Ein Ansprechpartner', 'Beratung, Aufmaß, Lieferung, Montage und auf Wunsch das Kälteaggregat kommen aus einer Hand.'],
  ])}
</div></section>

${SECTIONS.map((s, i) => `<section class="sec ind-sec${i % 2 ? ' sec--surface' : ''}" id="${s.id}" aria-labelledby="${s.id}-t"><div class="container split">
  <div data-reveal><p class="eyebrow">Branche</p><h2 id="${s.id}-t">${s.title}</h2></div>
  <div data-reveal data-reveal-d="1"><p class="lead">${s.text}</p><p class="mt-m">${s.link ? linkArrow(`Mehr zu ${s.title.split(/[,&]/)[0].trim()}`, s.link) : linkArrow(...(s.more || ['Kühlzellen nach Maß', '/kuehlzellen/']))}</p></div>
</div></section>`).join('')}

${konfigBand({ title: 'Erst den Richtpreis sehen, dann anfragen.' })}

${refSec('Anlagen aus unserer Montagepraxis', 'Echte Kühlanlagen von Europaneel, sachlich dokumentiert.', [
    ['kuehlanlage-rot-praxis', 'Mehrteilige Kühlanlage mit roten Paneelen', 'Anlage in einer Halle.'],
    ['kuehlzelle-tuerreihe-praxis', 'Weiße Kühlzelle mit mehreren Türen', 'Mehrere Zugänge nebeneinander.'],
    ['kuehlanlage-mehrzellig-hochformat', 'Anlage mit drei Schiebetüren', 'Blick entlang der Front.'],
  ])}

<section class="sec sec--surface" aria-labelledby="faq-angebot-t"><div class="container split">
  <div>${secHead({ eyebrow: 'FAQ', id: 'faq-angebot-t', title: 'Miete, gebraucht und Privatkunden', stack: true })}</div>
  ${faq([
    { q: 'Arbeitet Europaneel auch für Privatkunden?', a: 'Europaneel arbeitet für Gewerbekunden.' },
    { q: 'Gibt es Kühlzellen zur Miete oder gebraucht?', a: 'Wir bieten keine Miete und keine Gebrauchtzellen an. Wir planen, liefern und montieren neue Kühlzellen nach Maß. Ihr Projekt können Sie jederzeit unverbindlich anfragen.' },
    { q: 'Für welche Branchen baut Europaneel Kühlzellen?', a: 'Für Gewerbekunden aus praktisch allen Branchen, unter anderem Gastronomie, Metzgerei, Bäckerei, Lebensmittelhandel und Hofladen. Wir montieren bundesweit.' },
  ], { name: 'angebot-faq' })}
</div></section>

<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Pluskühlung mit oder ohne Boden.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Mit isoliertem Boden und Tiefkühltür.' },
  { href: '/kuehlhausbau/', tag: 'Projekte', title: 'Kühlhausbau', text: 'Mehrzellige Anlagen und Kühllager.' },
  { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlhaustüren', text: 'Dreh- und Schiebetüren ab Lager.' },
  { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Huckepack, Monoblock oder Split.' },
  { href: '/ratgeber/kuehlzelle-planen/', tag: 'Ratgeber', title: 'Kühlzelle planen', text: 'Checkliste vor dem Aufmaß.' },
])}</div></section>
${ctaBand()}`,
};

/* ------------------------------------------------------------ Gastronomie */
const gastro = {
  path: '/branchen/gastronomie/',
  bodyClass: 'ind-page',
  title: 'Kühlzelle für Gastronomie, Hotel & Catering | Europaneel',
  description: 'Kühlzelle für Restaurant, Hotel und Catering: Platz, Lagertemperaturen, Tür und Aggregat richtig planen. Richtpreis sofort im Konfigurator berechnen.',
  updated: '2026-12-11',
  crumbs: [['Branchen', '/branchen/'], ['Gastronomie & Hotel', '/branchen/gastronomie/']],
  service: { name: 'Kühlzellen für die Gastronomie', type: 'Kühl- und Tiefkühlzellen für Restaurants, Hotels und Catering' },
  ogPhoto: 'kuehlzelle-anthrazit-schiebetuer',
  render: () => `${serviceHero({
    eyebrow: 'Branche · Gastronomie & Hotel',
    title: 'Kühlzellen für Gastronomie, Hotel und Catering',
    lead: 'In der Gastronomie ist Kühlfläche immer knapp und die Tür ständig in Bewegung. Wir planen Kühl- und Tiefkühlzellen, die in Keller, Lager oder Küchennähe passen, alle Warengruppen sicher temperieren und den Küchenbetrieb nicht ausbremsen.',
    photo: 'kuehlzelle-anthrazit-schiebetuer', cap: 'Kühlzelle mit anthrazitfarbenen Paneelen und weißer Schiebetür',
    facts: [
      ['Kühlbereiche', 'Kühlen und Tiefkühlen, auch als Kombizelle'],
      ['Raumhöhe', 'Ohne Boden ab 2,10 m, mit Boden ab 2,20 m'],
      ['Zugang', 'Mit oder ohne Schwelle, Dreh- oder Schiebetür'],
      ['Lieferung und Montage', 'In der Regel innerhalb von 1–2 Wochen'],
    ],
  })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Mehr Kühlfläche, ohne die Küche umzubauen', text: 'Eine Zelle aus Paneelen entsteht dort, wo Platz ist: im Keller, im Lager oder direkt neben der Küche.' })}
  ${benefits([
    ['pencil-ruler', 'Auf den Zentimeter geplant', 'Kühlzellen werden nach Maß gebaut und passen auch in Nischen und Kellerräume. Die Paneele werden einzeln eingebracht und vor Ort montiert.'],
    ['layout-grid', 'Kühlen und Tiefkühlen nebeneinander', 'Frischware und Tiefkühlvorräte lagern getrennt und trotzdem an einem Ort, als zwei Zellen oder als Kombizelle.'],
    ['timer', 'Schnell im Betrieb', 'Lieferung und Montage sind in der Regel innerhalb von 1–2 Wochen möglich. Übliche Zellengrößen stehen meist an einem Tag.'],
    ['ruler-dimension-line', 'Richtpreis vor der Anfrage', 'Der Konfigurator zeigt sofort einen Netto-Richtpreis für Paneele und Tür. Das hilft bei der Budgetplanung für Umbau oder Neueröffnung.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="bedarf-t"><div class="container split">
  <div>${secHead({ eyebrow: 'Anforderungen', id: 'bedarf-t', title: 'Was eine Kühlzelle im Restaurant können muss', stack: true })}</div>
  <div data-reveal>${points([
    ['Mehrere Warengruppen, unterschiedliche Grenzwerte', 'Fleisch, Geflügel, Fisch, Molkereiprodukte und vorbereitete Speisen haben unterschiedliche Höchsttemperaturen. Oft ist eine Aufteilung in eine Kühl- und eine Tiefkühlzelle oder in zwei Kühlbereiche die sauberste Lösung.'],
    ['Platz optimal nutzen', 'Die Höhe der Zelle richtet sich nach dem Raum: ohne Bodenelement ab 2,10 m, mit Bodenelement ab 2,20 m. Länge und Breite legen Sie frei fest.'],
    ['Eine Tür für den Stoßbetrieb', 'Ohne Bodenelement und mit schwellenloser Tür fahren Rollwagen ebenerdig in die Zelle. Ein Streifenvorhang hält bei häufigem Öffnen die Kälte drin.'],
    ['Abwärme nicht in die Küche', 'Steckerfertige Aggregate geben ihre Wärme an den Aufstellraum ab. Ist das die ohnehin warme Küche, kann eine Split-Lösung mit außen aufgestelltem Verflüssigungssatz die bessere Wahl sein.'],
  ])}</div>
</div></section>

<section class="sec" aria-labelledby="temp-t"><div class="container">
  ${secHead({ eyebrow: 'Lebensmittelrecht', id: 'temp-t', title: 'Lagertemperaturen typischer Gastro-Waren', text: 'Die Werte gelten für die Ware selbst. Die Zelle wird deshalb kälter eingestellt, damit die Grenzen auch beim Öffnen und Einräumen sicher eingehalten werden.' })}
  <div data-reveal>${cmp(['Ware', 'Höchsttemperatur der Ware'], [
    ['Hackfleisch', '+2 °C (Kerntemperatur)'],
    ['Frischer Fisch', 'annähernd Schmelzeistemperatur, max. +2 °C'],
    ['Geflügel', '+4 °C'],
    ['Fleischzubereitungen', '+4 °C'],
    ['Fleisch (Huftiere)', '+7 °C'],
    ['Feinkost, Desserts', '+7 °C'],
    ['Konsummilch', '+8 °C'],
    ['Milcherzeugnisse, Käse (außer Hartkäse)', '+10 °C'],
    ['Tiefkühlware', '−18 °C oder kälter'],
  ], { label: 'Lagertemperaturen Gastronomie', note: TEMP_NOTE })}</div>
</div></section>

<section class="sec sec--surface" aria-labelledby="loesung-t"><div class="container">
  ${secHead({ eyebrow: 'Lösungen', id: 'loesung-t', title: 'Bausteine für Küche, Hotel und Catering', text: 'Welche Kombination passt, hängt von Speisekarte, Liefertakt und Raum ab.' })}
  ${solutions([
    ['snowflake', 'Kühlzelle', 'Pluskühlung für Frischware, Getränke und vorbereitete Speisen. Mit Bodenelement oder ebenerdig auf dem vorhandenen Küchenboden.', 'Kühlzellen nach Maß', '/kuehlzellen/'],
    ['thermometer-snowflake', 'Tiefkühlzelle', 'Für Vorräte, Eis und Halbfabrikate bei −18 °C oder kälter. Immer mit isoliertem Boden und Tiefkühltür.', 'Tiefkühlzellen', '/tiefkuehlzellen/'],
    ['layout-grid', 'Kombizelle', 'Kühl- und Tiefkühlbereich nebeneinander in einer Anlage. Im Konfigurator stellen Sie beide Zellen zusammen und sehen den Richtwert der Einzelzellen.', 'Kombizelle konfigurieren', KOMBI],
    ['door-open', 'Tür nach Laufweg', 'Drehtüren für Personenverkehr, Schiebetüren für Rollwagen und breite Durchgänge. Anschlag links oder rechts, mit oder ohne Schwelle.', 'Kühlhaustüren', '/kuehlhaustueren/'],
    ['fan', 'Kältetechnik', 'Huckepack, Monoblock oder Split. Entscheidend ist, wohin die Abwärme abgeführt werden kann.', 'Kälteaggregate', '/kaelteaggregate/'],
    ['hard-hat', 'Planung und Montage', 'Aufmaß vor Ort, Lieferung ab Bottrop und fachgerechter Aufbau. Übliche Zellengrößen stehen meist an einem Tag.', 'Ablauf der Montage', '/kuehlzellen-montage/'],
  ])}
  <div class="mt-l" data-reveal>${note('Zubehör auf Anfrage', ZUBEHOER_NOTE, '', 'clipboard-list')}</div>
</div></section>

${konfigBand({ title: 'Kühlzelle für Ihr Restaurant in Minuten geplant.', href: '/kalkulator.html?typ=normal' })}

<section class="sec" aria-labelledby="plan-t"><div class="container">
  ${feature({ photo: 'kuehlzelle-drehtuer-kompakt', eyebrow: 'Planung', title: 'Vor dem Aufmaß klären', tag: 'h2', id: 'plan-t', pos: 'center 40%', n: 2, cap: 'Kompakte weiße Kühlzelle mit Drehtür',
    html: `<div class="mt-m">${checks([
      'Welche Warengruppen in welchen Mengen gelagert werden und wie oft geliefert wird',
      'Ob eine Kühl- und eine Tiefkühlzelle nötig sind und wie sie zueinander stehen',
      'Einbringweg in Keller oder Lager: Türbreiten, Treppen, Kurven',
      'Raumhöhe und Untergrund am Aufstellort',
      'Wohin die Abwärme des Aggregats abgeführt werden kann',
    ])}</div>
    <div class="btn-row">${linkArrow('Ausführliche Planungs-Checkliste', '/ratgeber/kuehlzelle-planen/')}</div>` })}
</div></section>

${refSec('Kühlzellen aus unserer Montagepraxis', 'Kompakte Zellen, wie sie auch neben Küchen und in Lagerräumen stehen.', [
    ['kuehlzelle-anthrazit-fliesenboden', 'Zelle in Anthrazit auf Fliesenboden', 'Schiebetür in einem gefliesten Innenraum.', { n: 3 }],
    ['kuehlzelle-monoblock-werkstatt', 'Zelle mit Kälteaggregat neben der Tür', 'Anthrazitfarbene Paneele, seitlich montiertes Aggregat.', { n: 4, pos: 'center 60%' }],
    ['kuehlzelle-offene-tuer-praxis', 'Kühlzelle mit geöffneter Tür', 'Weiße Zelle in einer Halle.', { n: 5 }],
  ], true)}

<section class="sec" aria-labelledby="faq-t"><div class="container split">
  <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen aus der Gastronomie', stack: true })}</div>
  ${faq([
    { q: 'Kann eine Kühlzelle im Keller aufgebaut werden?', a: 'Ja. Die Zelle wird aus einzelnen Paneelen vor Ort montiert. Entscheidend ist, dass die Paneele durch Türen und Treppen passen. Das prüfen wir beim Aufmaß.' },
    { q: 'Lassen sich Kühl- und Tiefkühlzelle kombinieren?', a: `<p>Ja, als zwei getrennte Zellen oder als Kombizelle in einer Anlage. Wichtig sind dann Türanordnung und die Abwärme beider Aggregate. Im <a href="${KOMBI}">Konfigurator</a> können Sie eine Kombizelle direkt zusammenstellen.</p>` },
    { q: 'Wie wird die Temperatur für HACCP dokumentiert?', a: 'Die Eigenkontrolle nach HACCP liegt beim Betrieb. Üblich sind Thermometer oder Datenlogger in der Zelle. Für die Lagerung tiefgefrorener Lebensmittel verlangt die TLMV zudem eine regelmäßige Überwachung der Lufttemperatur. Eine Temperaturüberwachung können Sie als Zubehör anfragen.' },
    { q: 'Was kostet eine Kühlzelle für ein Restaurant?', a: '<p>Das hängt von Größe, Boden, Tür und Kältetechnik ab. Einen Netto-Richtpreis für Paneele und Tür sehen Sie sofort im <a href="/kalkulator.html">Kühlzellen-Konfigurator</a>. Kälteaggregat, Lieferung und Montage bieten wir separat an.</p>' },
  ])}
</div></section>

<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Mit oder ohne Boden, Dreh- oder Schiebetür.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Für Vorräte, Eis und Halbfabrikate.' },
  { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Abwärme und Aufstellort richtig planen.' },
  { href: '/ratgeber/kuehlzelle-kosten/', tag: 'Ratgeber', title: 'Was kostet eine Kühlzelle?', text: 'Welche Posten den Preis bestimmen.' },
  { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlraumtüren ab Lager', text: 'Dreh- und Schiebetüren in vielen Formaten.' },
  { href: '/branchen/metzgerei/', tag: 'Branche', title: 'Metzgerei & Fleischerei', text: 'Temperaturzonen für Fleisch und Wurst.' },
])}</div></section>
${ctaBand({ title: 'Kühlzelle für Küche, Hotel oder Catering anfragen.', text: 'Konfigurieren Sie Maße, Boden und Tür online und sehen Sie sofort einen Netto-Richtpreis. Oder schildern Sie uns Raum und Warengruppen, wir melden uns mit einem schriftlichen Angebot.' })}`,
};

/* ------------------------------------------------------------ Metzgerei */
const metzgerei = {
  path: '/branchen/metzgerei/',
  bodyClass: 'ind-page',
  title: 'Kühlzelle für Metzgerei & Fleischerei | Europaneel',
  description: 'Kühlräume für Metzgereien: gesetzliche Lagertemperaturen für Fleisch, Hackfleisch und Geflügel, Temperaturzonen, Hygiene und Türen richtig planen.',
  updated: '2026-12-11',
  crumbs: [['Branchen', '/branchen/'], ['Metzgerei & Fleischerei', '/branchen/metzgerei/']],
  service: { name: 'Kühlräume für Metzgereien', type: 'Kühl- und Tiefkühlzellen für Metzgereien und Fleischereien' },
  ogPhoto: 'kuehlzellen-schiebetueren-halle',
  render: () => `${serviceHero({
    eyebrow: 'Branche · Metzgerei & Fleischerei',
    title: 'Kühlräume für Metzgereien und Fleischereien',
    lead: 'Für Fleisch schreibt das Lebensmittelrecht genaue Höchsttemperaturen vor: für Hackfleisch strenger als für Teilstücke, für Geflügel anders als für Rind und Schwein. Wir planen Kühlzellen und Temperaturzonen so, dass jede Ware sicher im Grenzwert bleiben kann.',
    photo: 'kuehlzellen-schiebetueren-halle', cap: 'Zwei große weiße Kühlzellen mit Schiebetüren in einer Halle',
    facts: [
      ['Temperaturzonen', 'Mehrere Zellen in einer Anlage möglich'],
      ['Tiefkühlung', 'Gefrorenes Fleisch bei −18 °C oder kälter'],
      ['Türen ab Lager', 'Drehtüren 75–120 cm, Schiebetüren 150–250 cm breit'],
      ['Paneelstärken', '80, 100 oder 120 mm'],
    ],
  })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Kühlräume, die zum Arbeitsablauf der Metzgerei passen', text: 'Von der Anlieferung über die Zerlegung bis zur Theke: Die Kühlung folgt dem Weg der Ware.' })}
  ${benefits([
    ['layout-grid', 'Zonen statt Kompromiss', 'Mit zwei oder mehr Zellen muss nicht die gesamte Ware auf den strengsten Grenzwert gekühlt werden. Mehrzellige Anlagen stellen Sie im Konfigurator zusammen.'],
    ['move-horizontal', 'Breite Durchgänge', 'Schiebetüren ab Lager in Breiten von 150 bis 250 cm erleichtern das Ein- und Ausfahren mit Rollwagen.'],
    ['layers', 'Dämmung nach Temperatur', 'Für Kühlzellen stehen 80, 100 und 120 mm Paneelstärke zur Wahl. Welche passt, hängt von Solltemperatur und Umgebung ab.'],
    ['handshake', 'Zelle und Kältetechnik abgestimmt', 'Beratung, Aufmaß, Lieferung, Montage und auf Wunsch das Kälteaggregat: ein Ansprechpartner bis zur Übergabe.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="temp-t"><div class="container split">
  <div data-reveal>
    <p class="eyebrow">Lebensmittelrecht</p><h2 id="temp-t">Höchsttemperaturen für Fleisch und Fleischerzeugnisse</h2>
    <p class="lead mt-s">Die Grenzwerte gelten für die Ware, bei Hackfleisch sogar für die Kerntemperatur. Lagern Sie mehrere Produktgruppen in einer Zelle, richtet sich die Einstellung nach dem strengsten Wert.</p>
  </div>
  <div data-reveal data-reveal-d="1">${cmp(['Ware', 'Höchsttemperatur der Ware'], [
    ['Hackfleisch', '+2 °C (Kerntemperatur)'],
    ['Nebenprodukte der Schlachtung (Innereien)', '+3 °C'],
    ['Fleischzubereitungen', '+4 °C'],
    ['Geflügel, Hasentiere, Kleinwild', '+4 °C'],
    ['Fleisch von Huftieren, Großwild', '+7 °C'],
    ['Gefrorenes Fleisch', '−18 °C oder kälter'],
  ], { label: 'Lagertemperaturen Fleisch', note: TEMP_NOTE })}</div>
</div></section>

<section class="sec" aria-labelledby="zonen-t"><div class="container">
  ${feature({ photo: 'kuehlzelle-anthrazit-schiebetuer', flip: true, eyebrow: 'Planung', title: 'Zonen, Hygiene und Abläufe', tag: 'h2', id: 'zonen-t', n: 2, cap: 'Kühlzelle mit Schiebetür für breite Durchgänge',
    html: points([
      ['Temperaturzonen statt Kompromiss', 'Hackfleisch und Zubereitungen brauchen kältere Bedingungen als Teilstücke. Zwei Zellen oder eine geteilte Anlage vermeiden, dass die gesamte Ware auf den strengsten Wert gekühlt werden muss.'],
      ['Reinigungsfreundliche Flächen', 'Wände und Böden müssen leicht zu reinigen und abriebfest sein. Wo regelmäßig nass gereinigt wird, empfehlen Hersteller Edelstahloberflächen. Hohlkehlen am Boden erleichtern die Reinigung.'],
      ['Belastbarer Boden', 'Rollwagen, Kisten und Hubwagen belasten den Zellenboden. Die Bodenausführung wird auf diese Lasten abgestimmt.'],
      ['Lasten an der Decke', 'Sollen Rohrbahnen oder Haken an der Decke befestigt werden, müssen Decke und Aufhängung dafür ausgelegt sein. Das gehört in die Planung, bevor die Paneele bestellt werden.'],
    ]) })}
  <p class="mt-l" data-reveal>Für die Vorbereitung vor dem Aufmaß hilft die <a href="/ratgeber/kuehlzelle-planen/">Checkliste zum Planen einer Kühlzelle</a>. Welche Dämmung zu Temperatur und Umgebung passt, erklärt der Ratgeber <a href="/ratgeber/paneelstaerke-kuehlzelle/">Paneelstärke für Kühlzellen</a>.</p>
</div></section>

<section class="sec sec--surface" aria-labelledby="loesung-t"><div class="container">
  ${secHead({ eyebrow: 'Lösungen', id: 'loesung-t', title: 'Tür, Zelle und Kältetechnik für den Fleischbetrieb', text: 'In der Metzgerei wird die Kühlzelle oft im Minutentakt geöffnet. Breite Schiebetüren erleichtern das Ein- und Ausfahren, ein Streifenvorhang begrenzt die Kälteverluste.' })}
  ${solutions([
    ['door-open', 'Drehtür', 'Für kleinere Zellen und Personenverkehr. Ab Lager in Breiten von 75 bis 120 cm, Anschlag links oder rechts.', 'Kühlhaustüren ansehen', '/kuehlhaustueren/'],
    ['move-horizontal', 'Schiebetür', 'Für Rollwagen und breite Durchgänge. Ab Lager in Breiten von 150 bis 250 cm.', 'Schiebetüren ansehen', '/kuehlhaustueren/'],
    ['snowflake', 'Kühlzelle', 'Pluskühlung für Teilstücke, Wurst und Zubereitungen, als einzelne Zelle oder als Anlage mit mehreren Zonen.', 'Kühlzellen nach Maß', '/kuehlzellen/'],
    ['thermometer-snowflake', 'Tiefkühlzelle', 'Für gefrorenes Fleisch bei −18 °C oder kälter. Alle Türen, die wir anbieten, liefern wir auch für den Tiefkühlbereich.', 'Tiefkühlzellen', '/tiefkuehlzellen/'],
    ['layout-grid', 'Kombizelle', 'Kühl- und Tiefkühlbereich nebeneinander. Im Konfigurator sehen Sie beide Zellen in 3D und im Grundriss.', 'Kombizelle konfigurieren', KOMBI],
    ['fan', 'Kältetechnik', 'Huckepack, Monoblock oder Split, ausgelegt auf Volumen, Solltemperatur und Aufstellort.', 'Kälteaggregate', '/kaelteaggregate/'],
  ])}
  <div class="mt-l" data-reveal>${note('Zubehör auf Anfrage', ZUBEHOER_NOTE, '', 'clipboard-list')}</div>
</div></section>

${konfigBand({ title: 'Zellen und Zonen online zusammenstellen.', presetLabel: 'Startpunkte für den Fleischbetrieb', presets: [
    ['Kühlzelle mit Boden', '3,00 × 2,50 × 2,20 m', '/kalkulator.html?beispiel=kueche'],
    ['Tiefkühlzelle', '3,00 × 2,00 × 2,20 m, Boden inklusive', '/kalkulator.html?beispiel=tk'],
    ['Kombizelle', 'Kühlen und Tiefkühlen nebeneinander', KOMBI],
    ['Mehrzellige Anlage', 'Zwei bis vier Zellen in einer Reihe', '/kalkulator.html?typ=mehr'],
  ] })}

${refSec('Anlagen mit mehreren Zellen und breiten Türen', 'Beispiele aus unserer Montagepraxis.', [
    ['kuehlanlage-mehrzellig-montage', 'Mehrzellige Anlage in der Montagephase', 'Geöffnete Schiebetüren, Hubarbeitsbühne für den Deckenanschluss.', { n: 3 }],
    ['kuehlanlage-aggregat-schiebetueren', 'Front mit Kälteaggregat', 'Zwei Schiebetüren und ein Aggregat über der Zellenwand.', { n: 4 }],
    ['kuehlzelle-tuerreihe-praxis', 'Weiße Kühlzelle mit mehreren Türen', 'Mehrere Zugänge nebeneinander.', { n: 5 }],
  ])}

<section class="sec sec--surface" aria-labelledby="faq-t"><div class="container split">
  <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen aus Metzgerei und Fleischerei', stack: true })}</div>
  ${faq([
    { q: 'Bei welcher Temperatur muss Hackfleisch gelagert werden?', a: 'Hackfleisch darf eine Kerntemperatur von +2 °C nicht überschreiten (VO (EG) 853/2004). Die Zelle wird entsprechend kälter eingestellt.' },
    { q: 'Kann ich Fleisch und Wurst in einer Zelle lagern?', a: 'Ja, dann richtet sich die Einstellung nach der empfindlichsten Ware. Bei größeren Mengen lohnt sich oft eine zweite Zelle, damit nicht alles auf den strengsten Wert gekühlt werden muss.' },
    { q: 'Brauche ich Edelstahl in der Kühlzelle?', a: 'Wo regelmäßig nass gereinigt wird oder Wasser auf den Flächen steht, empfehlen Paneelhersteller Edelstahloberflächen. Für trockene Lagerbereiche genügen in der Regel beschichtete Stahlbleche.' },
    { q: 'Brauche ich zusätzlich eine Tiefkühlzelle?', a: '<p>Wenn Sie Fleisch einfrieren: Gefrorenes Fleisch muss bei −18 °C oder kälter gelagert werden. Was dabei technisch anders ist, lesen Sie unter <a href="/tiefkuehlzellen/">Tiefkühlzellen</a>.</p>' },
    { q: 'Was kostet eine Kühlzelle für eine Metzgerei?', a: '<p>Das hängt von Größe, Boden, Tür und Kältetechnik ab. Den Netto-Richtpreis für Paneele und Tür zeigt der <a href="/kalkulator.html">Kühlzellen-Konfigurator</a> sofort. Bei mehreren Zellen sehen Sie die Summe der Einzelzellen als Richtwert, Trennwände und Verbindungen kalkulieren wir im Angebot.</p>' },
  ])}
</div></section>

<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Aufbau, Boden, Tür und Temperatur.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Für gefrorenes Fleisch bei −18 °C.' },
  { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlhaustüren', text: 'Dreh- und Schiebetüren ab Lager.' },
  { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Abwärme und Aufstellort richtig planen.' },
  { href: '/ratgeber/kuehlzelle-kosten/', tag: 'Ratgeber', title: 'Was kostet eine Kühlzelle?', text: 'Welche Posten den Preis bestimmen.' },
  { href: '/branchen/gastronomie/', tag: 'Branche', title: 'Gastronomie & Hotel', text: 'Kühlzellen für Küche und Lager.' },
])}</div></section>
${ctaBand({ title: 'Kühlraum für Ihre Metzgerei anfragen.', text: 'Nennen Sie uns Warengruppen, Mengen und Raum. Wir schlagen Zonen, Türen und Kältetechnik vor und melden uns mit einem schriftlichen Angebot.' })}`,
};

/* ------------------------------------------------------------ Bäckerei */
const baeckerei = {
  path: '/branchen/baeckerei-konditorei/',
  bodyClass: 'ind-page',
  title: 'Kühlzellen für Bäckereien & Konditoreien | Europaneel',
  description: 'Kühlzellen für Bäckereien: Tiefkühlzelle für Teiglinge, Pluskühlung für Sahne und Cremes, abwaschbare Flächen. Bundesweit geplant und montiert.',
  updated: '2026-12-11',
  crumbs: [['Branchen', '/branchen/'], ['Bäckerei & Konditorei', '/branchen/baeckerei-konditorei/']],
  service: { name: 'Kühlzellen für Bäckereien und Konditoreien', type: 'Tiefkühl- und Kühlzellen für Backstuben, Bäckereien und Konditoreien' },
  ogPhoto: 'kuehlanlage-aggregat-schiebetueren',
  render: () => `${serviceHero({
    eyebrow: 'Branche · Bäckerei & Konditorei',
    title: 'Kühlzellen für Bäckereien und Konditoreien',
    lead: 'Tiefgekühlte Teiglinge und Halbfabrikate verlangen eine Tiefkühlzelle, Sahne, Cremes und Füllungen eine zuverlässige Pluskühlung. Wir planen beides passend zu Ihrer Backstube, liefern und montieren bundesweit.',
    photo: 'kuehlanlage-aggregat-schiebetueren', cap: 'Front einer Kühlanlage mit Kälteaggregat und zwei Schiebetüren',
    primaryHref: KOMBI, frost: true,
    facts: [
      ['Tiefkühlung', '−18 °C oder kälter, immer mit isoliertem Boden'],
      ['Pluskühlung', 'Mit oder ohne Bodenelement'],
      ['Kombination', 'Kühl- und Tiefkühlbereich als Kombizelle'],
      ['Lieferung und Montage', 'In der Regel innerhalb von 1–2 Wochen'],
    ],
  })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Zwei Temperaturbereiche, ein Plan', text: 'In der Backstube stehen Tiefkühlung und Pluskühlung fast immer nebeneinander. Wir planen beide zusammen.' })}
  ${benefits([
    ['thermometer-snowflake', 'Tiefkühlung für Teiglinge', 'Tiefkühlzelle mit isoliertem Boden und Tiefkühltür, ausgelegt auf Ihre Mengen an Teiglingen und Halbfabrikaten.'],
    ['snowflake', 'Kühlung für Sahne und Cremes', 'Eine eigene Kühlzelle oder ein Kühlbereich in der Kombizelle hält Füllungen und Molkereiprodukte zuverlässig im Plusbereich.'],
    ['move-horizontal', 'Wagen fahren ebenerdig ein', 'Ohne Bodenelement und mit schwellenloser Tür rollen Stikkenwagen und Blechwagen direkt in die Kühlzelle.'],
    ['warehouse', 'Material ab Lager Bottrop', 'Paneele und Türen halten wir am Lager vor. Übliche Zellengrößen stehen meist an einem Tag.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="bedarf-t"><div class="container split">
  <div>${secHead({ eyebrow: 'Anforderungen', id: 'bedarf-t', title: 'Was eine Kühlzelle in der Backstube können muss', text: 'Zwei Temperaturbereiche, viel Reinigung und Mehlstaub: Daraus ergeben sich Zellenaufteilung, Oberflächen und Kältetechnik.', stack: true })}</div>
  <div data-reveal>${points([
    ['Tiefkühlzelle für Teiglinge und Halbfabrikate', 'Tiefgefrorene Lebensmittel müssen ständig bei −18 °C oder kälter gehalten werden (TLMV). Die Tiefkühlzelle wird deshalb immer mit isoliertem Bodenelement, Tiefkühltür und Kältetechnik mit ausreichender Reserve geplant.'],
    ['Pluskühlung für Sahne, Cremes und Füllungen', 'Ob die Pluskühlung als eigene Zelle neben der Tiefkühlzelle steht oder Teil einer mehrzelligen Anlage ist, hängt von Mengen und Platz ab.'],
    ['Glatte, abwaschbare Oberflächen', 'In Backstuben wird viel gereinigt, und Mehlstaub fällt an. Deshalb zählen glatte, abwaschbare Oberflächen und dichte Anschlüsse. Wo regelmäßig nass gereinigt wird, empfehlen Paneelhersteller Edelstahloberflächen.'],
    ['Abwärme nicht in die Backstube', 'Ein steckerfertiges Aggregat heizt den Raum auf, in dem es steht. Neben Öfen ist das ungünstig. Dann kann ein Split-Aggregat mit außen aufgestelltem Verflüssigungssatz die bessere Wahl sein.'],
  ])}</div>
</div></section>

<section class="sec" aria-labelledby="zellen-t"><div class="container">
  ${secHead({ eyebrow: 'Lösungen', id: 'zellen-t', title: 'Tiefkühlung und Pluskühlung sinnvoll kombinieren', text: 'Zwischen Tiefkühl- und Kühlzelle unterscheiden sich Boden, Tür und Dämmung. Das bestimmt, wie beide Zellen zueinander stehen.' })}
  ${solutions([
    ['thermometer-snowflake', 'Tiefkühlzelle', 'Immer mit isoliertem Boden, damit der Frost nicht in den Untergrund zieht. Tiefkühltüren werden üblicherweise mit Rahmenheizung ausgeführt, damit sie nicht festfrieren.', 'Tiefkühlzellen', '/tiefkuehlzellen/'],
    ['layers', 'Kühlzelle', 'Mit oder ohne Bodenelement. Ohne Bodenelement ist der Zugang ebenerdig, praktisch, wenn Bleche und Wagen täglich bewegt werden.', 'Kühlzellen nach Maß', '/kuehlzellen/'],
    ['layout-grid', 'Kombizelle', 'Kühlbereich und Tiefkühlbereich in einer Anlage nebeneinander. Im Konfigurator stellen Sie beide Zellen mit eigenen Maßen und Türen zusammen.', 'Kombizelle konfigurieren', KOMBI],
    ['door-open', 'Tür nach Warenfluss', 'Drehtüren für kleinere Zellen und Personenverkehr, ab Lager in Breiten von 75 bis 120 cm. Schiebetüren für breite Durchgänge und Wagen, ab Lager von 150 bis 250 cm.', 'Kühlhaustüren', '/kuehlhaustueren/'],
    ['fan', 'Kältetechnik', 'Huckepack, Monoblock oder Split. Die Kältetechnik wird je Temperaturbereich passend ausgelegt.', 'Kälteaggregate', '/kaelteaggregate/'],
    ['ruler', 'Paneelstärke', 'Tiefkühlung braucht deutlich mehr Dämmung als Pluskühlung. Was dahinter steckt, erklärt der Ratgeber.', 'Ratgeber Paneelstärke', '/ratgeber/paneelstaerke-kuehlzelle/'],
  ])}
  <div class="mt-l" data-reveal>${note('Zubehör auf Anfrage', ZUBEHOER_NOTE, 'frost', 'clipboard-list')}</div>
</div></section>

${konfigBand({ title: 'Kühlen und Tiefkühlen als Kombizelle planen.', href: KOMBI, label: 'Kombizelle konfigurieren', text: 'Im Konfigurator stellen Sie Kühl- und Tiefkühlbereich nebeneinander, wählen Maße, Boden und Türen und sehen die Anlage in 3D und im Grundriss. Angezeigt wird die Summe der Einzelzellen als Richtwert. Trennwände und Verbindungen kalkulieren wir im Angebot.' })}

<section class="sec sec--surface" aria-labelledby="plan-t"><div class="container split">
  <div data-reveal>
    <p class="eyebrow">Planung</p><h2 id="plan-t">Was wir vor dem Aufmaß von Ihrer Backstube wissen sollten</h2>
    <p class="lead mt-s">Mit diesen Angaben können wir Ihre Kühlzellen gezielt planen und ein schriftliches Angebot erstellen.</p>
  </div>
  <div data-reveal data-reveal-d="1">
    ${checks([
      'Welche Mengen an Teiglingen und Halbfabrikaten tiefgekühlt und welche Füllungen und Cremes gekühlt gelagert werden',
      'Ob eine Tiefkühl- und eine Kühlzelle nötig sind und wie sie zueinander stehen sollen',
      'Welche Wagen und Bleche in die Zelle fahren: Das bestimmt Türart und Türbreite',
      'Einbringweg, Raumhöhe und Untergrund am Aufstellort',
      'Wohin die Abwärme der Aggregate abgeführt werden kann',
    ])}
    <p class="mt-m">${linkArrow('Ausführliche Planungs-Checkliste', '/ratgeber/kuehlzelle-planen/')}</p>
  </div>
</div></section>

${refSec('Kühlzellen und Anlagen aus unserer Praxis', 'Echte Projekte von Europaneel. Die Fotos zeigen die Bauweise, nicht einen bestimmten Betrieb.', [
    ['kuehlzelle-tuer-praxis', 'Kühlzelle mit Tür in einer Halle', 'Frei stehende Zelle aus grauen Paneelen.'],
    ['kuehlzelle-monoblock-werkstatt', 'Zelle mit Kälteaggregat neben der Tür', 'Anthrazitfarbene Paneele, seitlich montiertes Aggregat.', { pos: 'center 60%' }],
    ['kuehlanlage-dunkel-praxis', 'Dunkle Kühlzelle unter einem Glasdach', 'Anlage mit dunklen Paneelen.'],
  ])}

<section class="sec sec--surface" aria-labelledby="faq-t"><div class="container split">
  <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen von Bäckereien und Konditoreien', stack: true })}</div>
  ${faq([
    { q: 'Brauche ich für Teiglinge eine eigene Tiefkühlzelle?', a: '<p>Tiefgekühlte Teiglinge und Halbfabrikate müssen bei −18 °C oder kälter gelagert werden. Dafür ist eine Tiefkühlzelle mit gedämmtem Boden und Tiefkühltür nötig. Was technisch anders ist als bei einer Kühlzelle, lesen Sie unter <a href="/tiefkuehlzellen/">Tiefkühlzellen</a>.</p>' },
    { q: 'Lassen sich Tiefkühl- und Kühlzelle kombinieren?', a: `<p>Ja, als zwei getrennte Zellen oder als Kombizelle. Wichtig sind dann die Türanordnung und wohin die Abwärme beider Aggregate abgeführt wird. Eine Kombizelle können Sie im <a href="${KOMBI}">Konfigurator</a> zusammenstellen.</p>` },
    { q: 'Welche Oberflächen eignen sich bei Mehlstaub und häufiger Reinigung?', a: 'Glatte, abwaschbare Oberflächen und dichte Anschlüsse. Wo regelmäßig nass gereinigt wird oder Wasser auf den Flächen steht, empfehlen Paneelhersteller Edelstahloberflächen. Für trockene Lagerbereiche genügen in der Regel beschichtete Stahlbleche.' },
    { q: 'Passt eine Kühlzelle in einen kleinen Lagerraum oder Keller?', a: 'In vielen Fällen ja. Die Zelle wird aus einzelnen Paneelen vor Ort montiert. Entscheidend ist, dass die Paneele durch Türen und Treppen passen. Die Höhe richtet sich nach dem Raum: ohne Bodenelement ab 2,10 m, mit Bodenelement ab 2,20 m.' },
    { q: 'Was kostet eine Kühlzelle für eine Bäckerei?', a: '<p>Das hängt von Größe, Boden, Tür und Kältetechnik ab. Einen Netto-Richtpreis für Paneele und Tür sehen Sie sofort im <a href="/kalkulator.html">Kühlzellen-Konfigurator</a>. Kälteaggregat, Lieferung und Montage bieten wir auf Wunsch separat an. Welche Posten den Preis bestimmen, erklärt der Ratgeber <a href="/ratgeber/kuehlzelle-kosten/">Was kostet eine Kühlzelle?</a></p>' },
  ], { name: 'faq-baeckerei' })}
</div></section>

<section class="sec--sm"><div class="container">${related([
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Für Teiglinge und Halbfabrikate bei −18 °C.' },
  { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Abwärme und Aufstellort richtig planen.' },
  { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlhaustüren', text: 'Dreh- und Schiebetüren ab Lager.' },
  { href: '/ratgeber/paneelstaerke-kuehlzelle/', tag: 'Ratgeber', title: 'Welche Paneelstärke?', text: 'Dämmstärke für Plus- und Tiefkühlung.' },
  { href: '/referenzen/', tag: 'Referenzen', title: 'Aus unserer Montagepraxis', text: 'Kühlzellen und Kühlanlagen im Einsatz.' },
  { href: '/branchen/lebensmittelhandel-hofladen/', tag: 'Branche', title: 'Lebensmittelhandel & Hofladen', text: 'Lagerkühlung hinter der Verkaufsfläche.' },
])}</div></section>
${ctaBand({ title: 'Kühlzelle für Ihre Bäckerei oder Konditorei anfragen.', text: 'Berechnen Sie vorab einen Richtpreis für Tiefkühl- oder Kühlzelle. Oder schildern Sie uns Ihr Projekt, wir melden uns mit einem schriftlichen Angebot.', primaryHref: KOMBI })}`,
};

/* ------------------------------------------------------------ Handel & Hofladen */
const handel = {
  path: '/branchen/lebensmittelhandel-hofladen/',
  bodyClass: 'ind-page',
  title: 'Kühlzellen für Lebensmittelhandel & Hofladen | Europaneel',
  description: 'Kühlzellen für Lebensmittelhandel und Hofläden: Lagertemperaturen je Warengruppe, Tür, Streifenvorhang und Tiefkühlbereich richtig planen.',
  updated: '2026-12-11',
  crumbs: [['Branchen', '/branchen/'], ['Lebensmittelhandel & Hofladen', '/branchen/lebensmittelhandel-hofladen/']],
  service: { name: 'Kühlzellen für Lebensmittelhandel und Hofläden', type: 'Kühl- und Tiefkühlzellen als Lagerkühlung für Lebensmittelhandel und Hofläden' },
  ogPhoto: 'kuehlanlage-schiebetuer-praxis',
  render: () => `${serviceHero({
    eyebrow: 'Branche · Lebensmittelhandel & Hofladen',
    title: 'Kühlzellen für Lebensmittelhandel und Hofladen',
    lead: 'Hinter der Verkaufsfläche lagern Molkereiprodukte, Fleisch, Obst und Gemüse und Tiefkühlware, jeweils mit eigenen Temperaturanforderungen. Wir planen Kühl- und Tiefkühlzellen, die zu Ihrem Warenfluss passen.',
    photo: 'kuehlanlage-schiebetuer-praxis', cap: 'Mehrteilige Kühlanlage mit Schiebetür in einer Halle',
    alt: 'Kühlanlage aus grauen Paneelen mit Schiebetür, Sichtfenstern und einem Durchgang mit Streifenvorhang in einer Halle',
    facts: [
      ['Einsatz', 'Lagerkühlung hinter Markt und Hofladen'],
      ['Zugang', 'Ebenerdig ohne Boden oder mit Bodenelement'],
      ['Zubehör auf Anfrage', 'Streifenvorhang, Regale, Temperaturüberwachung'],
      ['Lieferung und Montage', 'Bundesweit, in der Regel 1–2 Wochen'],
    ],
  })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Lagerkühlung, die mit dem Sortiment wächst', text: 'Vom Nebenraum im Hofladen bis zum Lager hinter dem Markt.' })}
  ${benefits([
    ['ruler', 'Passt in den vorhandenen Raum', 'Die Zelle entsteht nach Maß aus einzelnen Paneelen, auch in Nischen, Nebenräumen und Kellern.'],
    ['boxes', 'Mehrere Warengruppen sauber getrennt', 'Mit zwei oder mehr Zellen lagern Molkereiprodukte, Fleisch, Obst und Gemüse jeweils bei passender Temperatur.'],
    ['strip-curtain', 'Weniger Kälteverlust beim Auffüllen', 'Ein Streifenvorhang hinter der Tür begrenzt den Luftaustausch, wenn die Zelle im Tagesgeschäft oft geöffnet wird.'],
    ['calculator', 'Kosten früh einschätzen', 'Den Netto-Richtpreis für Paneele und Tür sehen Sie im Konfigurator, bevor Sie anfragen.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="bedarf-t"><div class="container split">
  <div>${secHead({ eyebrow: 'Anforderungen', id: 'bedarf-t', title: 'Was die Lagerkühlung im Handel leisten muss', text: 'Im Laden wird die Zelle beim Auffüllen ständig geöffnet. Das entscheidet über Tür, Zubehör und Energiebedarf.', stack: true })}</div>
  <div data-reveal>${points([
    ['Mehrere Warengruppen, eigene Grenzwerte', 'Molkereiprodukte, Fleisch, Obst und Gemüse haben unterschiedliche Temperaturanforderungen. Lagern mehrere Warengruppen in einer Zelle, gibt die empfindlichste Ware die Einstellung vor. Bei größeren Mengen ist eine zweite Zelle oft die sauberere Lösung.'],
    ['Häufige Türöffnungen beim Auffüllen', 'Jedes Öffnen lässt Kälte heraus. Ein Streifenvorhang wird bei häufigem Auffüllen deshalb zu einem echten Energiethema und gehört von Anfang an in die Planung.'],
    ['Ebenerdig einräumen', 'Ohne Bodenelement und mit schwellenloser Tür fahren Rollwagen ebenerdig in die Kühlzelle. Für breite Durchgänge eignen sich Schiebetüren.'],
    ['Tiefkühlware getrennt lagern', 'Tiefkühlware muss bei −18 °C oder kälter gehalten werden. Eine Tiefkühlzelle braucht immer einen isolierten Boden und eine Tiefkühltür, die nicht festfriert.'],
  ])}</div>
</div></section>

<section class="sec" aria-labelledby="temp-t"><div class="container">
  ${secHead({ eyebrow: 'Lebensmittelrecht', id: 'temp-t', title: 'Lagertemperaturen typischer Waren im Handel', text: 'Maßgeblich ist die Temperatur der Ware, nicht die der Raumluft. In der Praxis läuft die Zelle deshalb etwas kälter, damit beim Einräumen Reserve bleibt.' })}
  <div data-reveal>${cmp(['Ware', 'Höchsttemperatur der Ware'], [
    ['Geflügel', '+4 °C'],
    ['Fleischzubereitungen', '+4 °C'],
    ['Fleisch (Huftiere)', '+7 °C'],
    ['Feinkost, Desserts', '+7 °C'],
    ['Konsummilch', '+8 °C'],
    ['Milcherzeugnisse, Käse (außer Hartkäse)', '+10 °C'],
    ['Tiefkühlware', '−18 °C oder kälter'],
  ], { label: 'Lagertemperaturen Lebensmittelhandel', note: TEMP_NOTE })}</div>
</div></section>

<section class="sec sec--surface" aria-labelledby="laden-t"><div class="container">
  ${secHead({ eyebrow: 'Lösungen', id: 'laden-t', title: 'Vom Marktlager bis zum Hofladen', text: 'Ob Lager hinter dem Markt oder Nebenraum im Hofladen: Die Zelle wird nach Maß gebaut und an Raum und Abläufe angepasst.' })}
  ${solutions([
    ['ruler', 'Kühlzelle nach Maß', 'Die Höhe richtet sich nach dem Raum: ohne Bodenelement ab 2,10 m, mit Bodenelement ab 2,20 m. Länge und Breite sind frei wählbar.', 'Kühlzellen nach Maß', '/kuehlzellen/'],
    ['thermometer-snowflake', 'Tiefkühlzelle', 'Eigene Zelle für Tiefkühlware mit isoliertem Boden und Tiefkühltür.', 'Tiefkühlzellen', '/tiefkuehlzellen/'],
    ['layout-grid', 'Kombizelle', 'Kühl- und Tiefkühlbereich nebeneinander, wenn im Lager wenig Platz ist.', 'Kombizelle konfigurieren', KOMBI],
    ['door-open', 'Tür und Zubehör', 'Drehtüren ab Lager in Breiten von 75 bis 120 cm, Schiebetüren von 150 bis 250 cm. Den Streifenvorhang können Sie als Zubehör anfragen.', 'Kühlhaustüren', '/kuehlhaustueren/'],
    ['fan', 'Abwärme nicht in den Verkaufsraum', 'Steckerfertige Aggregate geben ihre Wärme an den Aufstellraum ab. Soll sie nicht in Laden oder Lager bleiben, kann eine Split-Lösung mit außen aufgestelltem Verflüssigungssatz sinnvoll sein.', 'Kälteaggregate', '/kaelteaggregate/'],
    ['layers', 'Nur Paneele', 'Für eigene Ausbauten erhalten Sie Wand- und Dachpaneele auch einzeln, zur Lieferung oder Abholung in Bottrop.', 'Sandwichpaneele', '/sandwichpaneele/'],
  ])}
  <p class="mt-l" data-reveal>Für die Vorbereitung vor dem Aufmaß hilft die <a href="/ratgeber/kuehlzelle-planen/">Checkliste zum Planen einer Kühlzelle</a>. Ob ein vorhandener Raum gedämmt oder eine Zelle aus Paneelen gestellt wird, vergleicht der Ratgeber <a href="/ratgeber/kuehlraum-bauen/">Kühlraum bauen</a>.</p>
</div></section>

${konfigBand({ title: 'Lagerkühlung online planen, Richtpreis sofort sehen.' })}

${refSec('Kühlanlagen aus unserer Montagepraxis', 'Echte Projekte von Europaneel, sachlich dokumentiert.', [
    ['kuehlanlage-gruen-praxis', 'Kühlzelle mit außenliegenden Aggregaten', 'Aggregate an der Außenseite der Zelle.'],
    ['kuehlzelle-offene-tuer-praxis', 'Kühlzelle mit geöffneter Tür', 'Weiße Zelle in einer Halle.'],
    ['kuehlzellen-schiebetueren-halle', 'Zwei Zellen mit Schiebetüren', 'Große weiße Zellen in einer Industriehalle.'],
  ])}

<section class="sec sec--surface" aria-labelledby="faq-t"><div class="container split">
  <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen aus Lebensmittelhandel und Hofladen', stack: true })}</div>
  ${faq([
    { q: 'Wie halte ich die Kälte drin, wenn die Zelle ständig geöffnet wird?', a: '<p>Mit einem Streifenvorhang, der beim Ein- und Ausräumen den Luftaustausch begrenzt, und mit einer Tür, die zu Ihrem Warenfluss passt. Die Formate zeigt die Übersicht <a href="/kuehlhaustueren/">Kühlhaustüren</a>.</p>' },
    { q: 'Kann ich Molkereiprodukte, Fleisch und Obst in einer Zelle lagern?', a: 'Ja. Die Temperatur wird dann auf die empfindlichste Ware eingestellt. Bei größeren Mengen ist eine zweite Zelle oft sinnvoll, damit Obst und Gemüse nicht unnötig kalt lagern.' },
    { q: 'Brauche ich für Tiefkühlware eine eigene Zelle?', a: '<p>Tiefkühlware muss bei −18 °C oder kälter gelagert werden. Dafür ist eine eigene Tiefkühlzelle mit isoliertem Boden und Tiefkühltür nötig. Mehr dazu unter <a href="/tiefkuehlzellen/">Tiefkühlzellen</a>.</p>' },
    { q: 'Passt eine Kühlzelle in einen kleinen Hofladen?', a: 'Kühlzellen werden nach Maß gebaut und passen auch in Nischen und Nebenräume. Entscheidend sind Raumhöhe, Untergrund und der Einbringweg für die Paneele. Das prüfen wir beim Aufmaß.' },
    { q: 'Wohin mit der Abwärme des Kälteaggregats?', a: '<p>Ein steckerfertiges Aggregat gibt die Wärme an den Raum ab, in dem es steht. Soll sie nicht im Laden bleiben, kann ein Split-Aggregat mit außen aufgestelltem Verflüssigungssatz die bessere Wahl sein. Die Bauformen erklärt die Seite <a href="/kaelteaggregate/">Kälteaggregate</a>.</p>' },
  ], { name: 'faq-handel' })}
</div></section>

<section class="sec--sm"><div class="container">${related([
  { href: '/kalkulator.html', tag: 'Online-Tool', title: 'Richtpreis berechnen', text: 'Kühlart, Boden, Maße und Tür wählen.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Für Tiefkühlware bei −18 °C und kälter.' },
  { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlhaustüren', text: 'Für Auffüllen und breite Durchgänge.' },
  { href: '/ratgeber/kuehlzelle-kosten/', tag: 'Ratgeber', title: 'Was kostet eine Kühlzelle?', text: 'Welche Posten den Preis bestimmen.' },
  { href: '/referenzen/', tag: 'Referenzen', title: 'Aus unserer Montagepraxis', text: 'Kühlzellen und Kühlanlagen im Einsatz.' },
  { href: '/branchen/baeckerei-konditorei/', tag: 'Branche', title: 'Bäckerei & Konditorei', text: 'Tiefkühlung für Teiglinge, Kühlung für Füllungen.' },
])}</div></section>
${ctaBand({ title: 'Kühlzelle für Ihren Markt oder Hofladen anfragen.', text: 'Berechnen Sie vorab einen Richtpreis. Oder schildern Sie uns Lager, Warengruppen und Abläufe, wir melden uns mit einem schriftlichen Angebot.' })}`,
};

export default [hub, gastro, metzgerei, baeckerei, handel];
