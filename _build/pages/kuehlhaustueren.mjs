import { icon, serviceHero, benefits, konfigBand, refTiles, fig, secHead, cmp, points, faq, related, ctaBand, note, linkArrow, btn } from '../lib.mjs';

// Leistungsseite Kühlraumtüren (Aufbau 3.1). Keine Preise auf dieser Seite: Drehtürpreise stehen nur im Konfigurator.
// Lagerliste (Quelle: bisherige Türen-Seite / interne Lagerliste). Maße Breite × Höhe in cm.
const DREH = ['75 × 175', '75 × 190', '80 × 190', '90 × 190', '110 × 190', '100 × 200', '100 × 220', '120 × 200', '120 × 220'];
const SCHIEBE = ['150 × 200', '150 × 220', '150 × 230', '150 × 240', '150 × 250', '160 × 240', '180 × 240', '180 × 300', '190 × 300', '200 × 250', '200 × 270', '240 × 180', '250 × 180', '250 × 250'];
const list = (items) => `<ul class="door-list">${items.map((d) => `<li><span class="tnum">${d}</span> cm</li>`).join('')}</ul>`;
const ANFRAGE = '/kontakt.html?projekt=tuer#anfrage';

export default {
  path: '/kuehlhaustueren/',
  title: 'Kühlraumtüren & Kühlhaustüren ab Lager | Europaneel',
  description: 'Kühlraumtüren und Kühlhaustüren ab Lager Bottrop: 9 Drehtür- und 14 Schiebetürformate, Anschlag links oder rechts, mit oder ohne Schwelle.',
  updated: '2026-12-11',
  crumbs: [['Kühlhaustüren', '/kuehlhaustueren/']],
  service: { name: 'Kühlhaustüren und Isoliertüren', type: 'Lieferung und Montage von Kühlhaustüren' },
  ogPhoto: 'kuehlzelle-anthrazit-schiebetuer',
  render() {
    return `${serviceHero({
      eyebrow: 'Isoliertüren · Dreh- und Schiebetüren',
      title: 'Kühlraumtüren und Kühlhaustüren ab Lager',
      lead: 'Ob Kühlraumtür, Kühlzellentür oder Kühlhaustür genannt: Die Tür ist das meistgenutzte Bauteil einer Kühlzelle und die größte Schwachstelle für Kälteverluste. Wir führen Dreh- und Schiebetüren für Kühl- und Tiefkühlräume in gängigen Formaten am Lager in Bottrop.',
      photo: 'kuehlzelle-anthrazit-schiebetuer', cap: 'Kühlhaus-Schiebetür in weißer Ausführung an einer Zelle in Anthrazit',
      primaryLabel: 'Tür im Konfigurator wählen', secondaryLabel: 'Tür anfragen', secondaryHref: ANFRAGE,
      facts: [
        ['Drehtüren ab Lager', '9 Formate'],
        ['Schiebetüren ab Lager', '14 Formate'],
        ['Anschlag', 'links oder rechts'],
        ['Schwelle', 'mit oder ohne'],
      ],
    })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Die passende Tür, kurzfristig verfügbar', text: 'Türen halten wir am Lager in Bottrop vor: für Ihre neue Zelle, als Ersatz oder einzeln zur Abholung.' })}
  ${benefits([
    ['warehouse', 'Gängige Formate ab Lager', '9 Drehtür- und 14 Schiebetürformate führen wir am Lager in Bottrop. Den aktuellen Bestand nennen wir Ihnen auf Anfrage.'],
    ['thermometer-snowflake', 'Für Kühlung und Tiefkühlung', 'Alle Türen, die wir anbieten, sind auch für den Minusbereich lieferbar. Die Ausstattung für Tiefkühlung prüfen wir im Angebot.'],
    ['door-open', 'Anschlag und Schwelle nach Bedarf', 'Jede Tür erhalten Sie mit Anschlag links oder rechts und mit oder ohne Schwelle, passend zu Laufwegen und Transportmitteln.'],
    ['package', 'Einzeln oder mit Zelle', 'Türen liefern wir zusammen mit der Kühlzelle, montieren sie auf Wunsch oder geben sie einzeln ab, auch zur Selbstabholung.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="lager-t">
  <div class="container">
    ${secHead({ eyebrow: 'Lagerliste', id: 'lager-t', title: 'Aktuell verfügbare Formate', text: 'Maße als Breite × Höhe. Der Bestand ändert sich. Bitte fragen Sie die Verfügbarkeit mit Ihrem Wunschformat an. Sondermaße auf Anfrage.' })}
    <div class="grid g-2">
      <article class="card" id="drehtueren" data-reveal><span class="card__icon">${icon('door-open')}</span><h3>Kühlhaus-Drehtüren</h3><p>Für Plus- und Minusbereiche. Drehtüren wählen Sie im <a href="/kalkulator.html">Kühlzellen-Konfigurator</a> direkt aus, der Richtpreis berücksichtigt sie sofort.</p>${list(DREH)}</article>
      <article class="card" id="schiebetueren" data-reveal data-reveal-d="1"><span class="card__icon">${icon('move-horizontal')}</span><h3>Kühlhaus-Schiebetüren</h3><p>Für breite Öffnungen und komfortablen Warenfluss, ebenfalls für Plus- und Minusbereiche. Preise auf Anfrage.</p>${list(SCHIEBE)}</article>
    </div>
  </div>
</section>

<section class="sec" aria-labelledby="wahl-t">
  <div class="container">
    ${secHead({ eyebrow: 'Auswahlhilfe', id: 'wahl-t', title: 'Drehtür oder Schiebetür?', text: 'Entscheidend sind Öffnungsbreite, Platz vor der Zelle und was durch die Tür bewegt wird.' })}
    <div data-reveal>${cmp(['', 'Drehtür', 'Schiebetür'], [
      ['Öffnung', 'schwenkt nach außen', 'gleitet seitlich an der Wand entlang'],
      ['Platzbedarf', 'Schwenkbereich vor der Tür', 'freie Wandfläche neben der Öffnung'],
      ['Typische Breiten (ab Lager)', '75 bis 120 cm', '150 bis 250 cm'],
      ['Verkehr', 'Personen, Rollwagen', 'Rollwagen, Hubwagen, Stapler'],
      ['Typischer Einsatz', 'kleinere und mittlere Zellen', 'Kühllager, Kühlhäuser, mehrzellige Anlagen'],
      ['Im Konfigurator', 'wählbar, im Richtpreis enthalten', 'wählbar, Preis auf Anfrage'],
    ], { label: 'Vergleich Drehtür und Schiebetür' })}</div>
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="tech-t"><div class="container">
  ${secHead({ eyebrow: 'Technik', id: 'tech-t', title: 'Worauf es bei Kühlraumtüren ankommt', text: 'Eine gute Tür hält die Kälte drin, öffnet zuverlässig, auch von innen, und übersteht den täglichen Betrieb.' })}
  <div class="split split--even split--center">
    ${fig('kuehlzelle-drehtuer-kompakt', { n: 2, cap: 'Drehtür an einer Zelle mit Bodenelement', ratio: '43', pos: 'center 40%', reveal: true, sizes: '(min-width: 1024px) 600px, 100vw' })}
    <div data-reveal data-reveal-d="1"><h3 class="eyebrow">Anschlag, Schwelle und Öffnung von innen</h3>${points([
      ['Anschlag links oder rechts', 'Der Anschlag bezeichnet die Seite, an der die Türbänder sitzen. Geben Sie am besten an, auf welcher Seite die Tür, von außen gesehen, angeschlagen sein soll. Wir liefern beide Varianten.'],
      ['Mit oder ohne Schwelle', 'Eine Schwelle verbessert den unteren Abschluss. Wo Rollwagen und Hubwagen durchfahren, ist eine schwellenlose Ausführung oft praktischer.'],
      ['Öffnung von innen', 'Nach DIN 8986 müssen sich Kühlraumtüren jederzeit von innen öffnen lassen, auch wenn sie von außen verschlossen sind.'],
    ])}</div>
  </div>
  <div class="grid g-2 mt-xl">
    <article class="card" id="tiefkuehltueren" data-reveal><span class="card__icon">${icon('thermometer-snowflake')}</span><h3>Türen für den Tiefkühlbereich</h3><p>Alle Dreh- und Schiebetüren aus unserem Programm sind auch für Tiefkühlzellen lieferbar. Für den Minusbereich werden Türen üblicherweise mit Rahmenheizung ausgeführt, damit Dichtungen nicht anfrieren. Dazu gehört ein Druckausgleichsventil in der Zelle. Die genaue Ausstattung prüfen wir im Angebot.</p>${linkArrow('Tiefkühlzellen', '/tiefkuehlzellen/')}</article>
    <article class="card" data-reveal data-reveal-d="1"><span class="card__icon">${icon('strip-curtain')}</span><h3>Weniger Kälteverlust</h3><p>Türen und Fugen gehören zu den größten Wärmeeinträgen einer Kühlzelle. Intakte Dichtungen und ein Streifenvorhang hinter der Tür reduzieren die Verluste, vor allem bei häufigem Öffnen.</p>${linkArrow('Kühlzelle planen', '/ratgeber/kuehlzelle-planen/')}</article>
  </div>
  <div class="mt-l" data-reveal>${note('Zubehör auf Anfrage', '<p>Streifenvorhang und Druckausgleichsventil können Sie im Konfigurator vormerken. Beide Positionen nennen wir im Angebot.</p>', '', 'clipboard-list')}</div>
</div></section>

${konfigBand({
  title: 'Tür wählen, Position und Anschlag festlegen.',
  text: 'Im Konfigurator wählen Sie im Schritt „Türen“ eine der neun Drehtüren oder eine Schiebetür, setzen sie auf die gewünschte Wand und legen den Anschlag fest. Die Tür erscheint sofort in der 3D-Ansicht und im Grundriss. Drehtüren sind im Netto-Richtpreis enthalten, Schiebetüren bieten wir auf Anfrage an.',
  facts: ['Neun Drehtürformate im Richtpreis', 'Schiebetür auf Anfrage', 'Türposition im Grundriss verschiebbar', 'Der Richtpreis ist kein verbindliches Angebot'],
  label: 'Tür im Konfigurator wählen',
})}

<section class="sec" aria-labelledby="ref-t"><div class="container">
  ${secHead({ eyebrow: 'Referenzen', id: 'ref-t', title: 'Türen an Zellen aus unserer Montagepraxis', text: 'Dreh- und Schiebetüren im Einsatz, fotografiert an fertigen Anlagen.' })}
  ${refTiles([
    ['kuehlzellen-schiebetueren-halle', 'Zwei Zellen mit Schiebetüren', 'Große weiße Zellen in einer Industriehalle.'],
    ['kuehlzelle-tuerreihe-praxis', 'Zelle mit mehreren Türen', 'Weiße Kühlzelle mit einer Reihe von Türen.'],
    ['kuehlzelle-offene-tuer-praxis', 'Kühlzelle mit geöffneter Tür', 'Weiße Zelle in einer Halle.'],
  ], { start: 3 })}
  <p class="mt-l" data-reveal>${btn('Alle Referenzen ansehen', '/referenzen/', { variant: 'outline' })}</p>
</div></section>

<section class="sec sec--surface" aria-labelledby="faq-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen zu Kühlhaustüren', stack: true })}</div>
    ${faq([
      { q: 'Kann ich eine Kühlhaustür einzeln kaufen?', a: 'Ja. Sie können Türen aus unserer Lagerliste auch ohne Zelle anfragen, zur Lieferung oder zur Abholung in Bottrop.' },
      { q: 'Welche Maße haben die Türen?', a: 'Ab Lager führen wir Drehtüren von 75 × 175 bis 120 × 220 cm und Schiebetüren von 150 × 200 bis 250 × 250 cm (Breite × Höhe). Den aktuellen Bestand und Sondermaße nennen wir Ihnen auf Anfrage.' },
      { q: 'Was bedeutet Anschlag links oder rechts?', a: 'Der Anschlag gibt an, auf welcher Seite die Türbänder sitzen. Am eindeutigsten ist die Angabe von außen gesehen: Sitzen die Bänder links, ist die Tür links angeschlagen.' },
      { q: 'Brauche ich für eine Tiefkühlzelle eine besondere Tür?', a: 'Alle Türen, die wir anbieten, sind auch für den Tiefkühlbereich lieferbar. Für den Minusbereich werden sie üblicherweise mit Rahmenheizung ausgeführt, damit Dichtungen nicht anfrieren. Die Ausstattung klären wir im Angebot.' },
      { q: 'Sind Türen im Konfigurator enthalten?', a: '<p>Drehtüren können Sie im <a href="/kalkulator.html">Konfigurator</a> direkt auswählen, sie sind im Richtpreis enthalten. Schiebetüren wählen Sie dort ebenfalls aus, den Preis nennen wir im Angebot.</p>' },
    ])}
  </div>
</section>

<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Zelle und Tür als Einheit planen.' },
  { href: '/kuehlhausbau/', tag: 'Projekte', title: 'Kühlhausbau', text: 'Schiebetüren für Kühllager.' },
  { href: '/ratgeber/kuehlraumtuer-planen/', tag: 'Ratgeber', title: 'Die richtige Tür für die Kühlzelle', text: 'Bauart, Breite, Anschlag und Schwelle planen.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Tiefkühltür, Boden und Druckausgleich.' },
  { href: '/sandwichpaneele/', tag: 'Komponenten', title: 'Sandwichpaneele', text: 'Isolierpaneele für Wand, Decke und Boden.' },
  { href: '/kuehlzellen-montage/', tag: 'Service', title: 'Planung & Montage', text: 'Aufmaß, Lieferung und Aufbau.' },
])}</div></section>

${ctaBand({ lead: 'secondary', secondaryHref: ANFRAGE, title: 'Passende Tür gefunden?', text: 'Nennen Sie uns Format, Anschlagseite und ob Sie eine Schwelle wünschen. Wir prüfen die Verfügbarkeit und melden uns mit einem Angebot.' })}`;
  },
};
