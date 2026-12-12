import { icon, pic, fig, btn, secHead, checks, faq, related, linkArrow, photoCard, feature, mediaCard, chipRow, factBar, konfigPreview, waLink, waText } from '../lib.mjs';
import { SITE, CTA } from '../site.config.mjs';

// Startseite 3.0 – Verkaufslogik: Was bieten wir (Hero, Lösungen, Konfigurator, Bausteine, Branchen)
// → warum vertrauen (Vorteile, Referenzen, Ablauf, Technik, Standort) → wie komme ich zum Angebot (Ratgeber, FAQ, drei Wege).
// Alle Fakten stammen aus dem bisherigen Bestand bzw. SITE.facts; keine Preise auf dieser Seite.

const why = [
  ['ruler-dimension-line', 'Richtpreis, bevor Sie anfragen', 'Der Konfigurator zeigt den Netto-Richtpreis für Paneele und Tür sofort, ohne Registrierung. So wissen Sie früh, in welcher Größenordnung Ihr Projekt liegt.'],
  ['handshake', 'Ein Ansprechpartner bis zur Übergabe', 'Beratung, Aufmaß, Planung, Lieferung und Montage aus einer Hand. Auf Wunsch inklusive Kältetechnik als Huckepack-, Monoblock- oder Split-Lösung.'],
  ['warehouse', 'Material ab Lager in Bottrop', 'Viele Paneelstärken, Formate und Oberflächen sowie Kühlhaustüren sind kurzfristig verfügbar. Ihre Ware können Sie auch direkt bei uns abholen.'],
  ['pencil-ruler', 'Maßanfertigung statt Katalog', 'Abmessungen, Boden, Türposition und Anschlag richten sich nach Ihrem Raum und Ihren Abläufen. Bestehende Zellen lassen sich je nach baulicher Situation erweitern.'],
];

const refs = [
  ['kuehlanlage-gruen-praxis', 'Kühlanlage mit außenliegenden Aggregaten', 'ref--wide'],
  ['kuehlzelle-tuerreihe-praxis', 'Weiße Kühlzelle mit mehreren Türen', ''],
  ['kuehlanlage-dunkel-praxis', 'Dunkle Kühlzelle unter einem Glasdach', ''],
  ['kuehlanlage-mehrzellig-hochformat', 'Mehrzellige Anlage mit drei Schiebetüren', ''],
  ['kuehlzellen-schiebetueren-halle', 'Zwei Kühlzellen mit Schiebetüren in einer Halle', 'ref--wide'],
];

export default {
  path: '/',
  bodyClass: 'home',
  title: 'Kühlraumbau bundesweit: Kühlzellen & Kühlhäuser | Europaneel',
  description: 'Europaneel plant, liefert und montiert Kühlzellen, Tiefkühlzellen und Kühlhäuser deutschlandweit, in der Regel in 1–2 Wochen. Richtpreis online berechnen.',
  updated: '2026-12-12',
  pageType: 'WebPage',
  ogPhoto: 'kuehlanlage-rot-praxis',
  render() {
    return `
<section class="hero" aria-labelledby="hero-t">
<div class="hero__media" data-parallax>${pic('kuehlanlage-rot-praxis', { eager: true, sizes: '100vw' })}</div><div class="hero__shade"></div>
<div class="container hero__in"><div class="hero__text">
  <p class="eyebrow">Europaneel · Kühlraumbau aus Bottrop</p>
  <h1 id="hero-t">Kühlzellen und Kühlhäuser nach Maß. <em>Präzise geplant. Professionell realisiert.</em></h1>
  <p class="hero__lead">Kühlzellen, Tiefkühlzellen und Kühlhäuser für Gastronomie, Handel und Gewerbe: Wir planen Maße, Paneelstärke, Boden, Türen und Kältetechnik passend zu Ihrem Betrieb und montieren bundesweit.</p>
  <div class="btn-row" data-track-pos="hero">${btn(CTA.primary.label, CTA.primary.href)}${btn(CTA.secondary.long, CTA.secondary.href, { variant: 'ghost-light', icon: false })}</div>
  <p class="hero__tel" data-track-pos="hero">oder direkt anrufen: <a href="${SITE.phone.href}">${icon('phone')}${SITE.phone.display}</a></p>
</div>
<p class="hero__cap" aria-hidden="true"><b>Abb. 01</b>Mehrteilige Kühlanlage mit roten Paneelen</p>
</div>
<div class="hero__proof"><div class="container" id="fakten">${factBar()}</div></div>
</section>

<section class="sec" aria-labelledby="why-t"><div class="container">
  ${secHead({ eyebrow: 'Warum Europaneel', id: 'why-t', title: 'Kühlraumbau mit kurzen Wegen und klaren Preisen', text: 'Seit 2009 planen und montieren wir Kühl- und Tiefkühlzellen für Gewerbekunden. Vier Dinge unterscheiden unsere Arbeit.' })}
  <ol class="why">${why.map(([ic, h, p], i) => `<li data-reveal${i ? ` data-reveal-d="${i}"` : ''}><span class="why__ic">${icon(ic)}</span><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>
</div></section>

<section class="sec sec--surface" aria-labelledby="leist-t"><div class="container">
  ${secHead({ eyebrow: 'Lösungen', id: 'leist-t', title: 'Vom Kühlraum für die Küche bis zum mehrzelligen Kühllager', text: 'Jede Anlage entsteht aus Sandwichpaneelen, Türen und Kältetechnik, abgestimmt auf Temperatur, Nutzung und den verfügbaren Platz.' })}
  <div class="pcards">
    ${photoCard({ href: '/kuehlzellen/', photo: 'kuehlzelle-anthrazit-fliesenboden', tag: 'Pluskühlung', title: 'Kühlzellen', text: 'Begehbare Kühlzellen nach Maß: mit oder ohne Bodenelement, mit Dreh- oder Schiebetür und passendem Kälteaggregat.' })}
    ${photoCard({ href: '/tiefkuehlzellen/', photo: 'kuehlzelle-monoblock-werkstatt', tag: 'Minusbereich', title: 'Tiefkühlzellen', frost: true, d: 1, pos: 'center 60%', text: 'Für Tiefkühlware, die bei −18 °C oder kälter gelagert werden muss: mit isoliertem Boden, Tiefkühltür und abgestimmter Kältetechnik.' })}
    ${photoCard({ href: '/kuehlhausbau/', photo: 'kuehlanlage-mehrzellig-hochformat', tag: 'Große Projekte', title: 'Kühlhausbau', d: 2, pos: 'center 45%', text: 'Mehrzellige Kühlanlagen und Kühllager in Hallen: als Gesamtprojekt mit Schiebetüren und Kältetechnik.' })}
  </div>
</div></section>

<section class="sec sec--dark konfig blueprint-dark" aria-labelledby="konfig-t" data-glow><div class="container">
  <div class="konfig__head" data-reveal><div><p class="eyebrow">${CTA.primary.tool}</p><h2 id="konfig-t">Ihre Kühlzelle, <em>in Minuten geplant.</em></h2></div>
  <p>Probieren Sie es aus: Maße einstellen, Kühlart wählen. Im Konfigurator ergänzen Sie Höhe, Boden und Tür und sehen sofort den Netto-Richtpreis. Passt er, übernehmen wir Ihre Konfiguration direkt in die Anfrage.</p></div>
  <div data-reveal>${konfigPreview({ L: 3, B: 2.5 })}</div>
  <ul class="konfig__facts" data-reveal><li>${icon('circle-check')}Netto-Richtpreis sofort sichtbar</li><li>${icon('circle-check')}Ohne Registrierung</li><li>${icon('circle-check')}Der Richtpreis ist kein verbindliches Angebot. Wir prüfen Ihre Angaben und melden uns schriftlich.</li></ul>
</div></section>

<section class="sec" aria-labelledby="bau-t"><div class="container">
  ${secHead({ eyebrow: 'Bausteine', id: 'bau-t', title: 'Paneele, Türen und Kältetechnik aus einer Hand', text: 'Sandwichpaneele und Kühlhaustüren halten wir am Lager in Bottrop vor, für Ihr Projekt mit Montage oder zur Abholung. Die Kältetechnik stimmen wir auf Ihre Zelle ab.' })}
  ${feature({ photo: 'europaneel-lager-bottrop', eyebrow: 'Sandwichpaneele', title: 'Wand- und Dachpaneele ab Lager Bottrop', pos: 'center 62%', n: 2, cap: 'Paneellager der Europaneel GmbH in Bottrop',
    html: `<p>Sandwichpaneele sind das Grundmaterial jeder Kühlzelle. Im Einzelverkauf erhalten Sie Wandpaneele und Dachpaneele in fünf Stärken. Stellen Sie Ihre Positionen mit Stückzahl und Länge online zusammen, wir melden uns mit dem Angebot.</p>
    ${chipRow(['40 mm', '60 mm', '80 mm', '100 mm', '120 mm'], 'Paneelstärken im Einzelverkauf')}
    <div class="btn-row">${btn('Paneel-Bestellliste starten', '/kalkulator.html?modus=paneele', { variant: 'dark' })}${linkArrow('Sandwichpaneele im Überblick', '/sandwichpaneele/')}</div>` })}
  <div class="mcards">
    ${mediaCard({ href: '/kuehlhaustueren/', photo: 'kuehlzelle-anthrazit-schiebetuer', title: 'Kühlraumtüren', text: 'Dreh- und Schiebetüren, Anschlag links oder rechts, mit oder ohne Schwelle. Alle Türen sind auch für den Tiefkühlbereich lieferbar.', more: 'Kühlhaustüren ansehen' })}
    ${mediaCard({ href: '/kaelteaggregate/', photo: 'kuehlanlage-aggregat-schiebetueren', title: 'Kältetechnik', text: 'Monoblock-, Huckepack- und Split-Lösungen, passend zur Zelle ausgelegt. Entscheidend sind Kältebedarf, Aufstellort und Abwärme.', more: 'Kälteaggregate ansehen', d: 1 })}
    ${mediaCard({ href: '/kuehlzellen-montage/', photo: 'kuehlanlage-mehrzellig-montage', title: 'Planung und Montage', text: 'Aufmaß vor Ort, Planung, Lieferung und fachgerechter Aufbau. Übliche Zellengrößen stehen meist an einem Tag.', more: 'Ablauf der Montage', d: 2 })}
  </div>
</div></section>

<section class="sec sec--surface" aria-labelledby="ind-t"><div class="container">
  ${secHead({ eyebrow: 'Branchen', id: 'ind-t', title: 'Kühlräume für Betriebe, in denen die Kühlkette zählt', text: 'Lebensmittelrecht, Warenfluss und Platz unterscheiden sich je Branche. Wir planen die Zelle danach, nicht umgekehrt.' })}
  <div class="ind" data-reveal>
    ${[
      ['/branchen/gastronomie/', 'chef-hat', 'Gastronomie & Hotel', 'Kühl- und Tiefkühlzellen für Küche, Lager und Catering.'],
      ['/branchen/metzgerei/', 'beef', 'Metzgerei & Fleischerei', 'Kühlräume für Fleisch, Wurst und Zubereitungen.'],
      ['/branchen/baeckerei-konditorei/', 'croissant', 'Bäckerei & Konditorei', 'Tiefkühlung für Teiglinge, Kühlung für Füllungen.'],
      ['/branchen/lebensmittelhandel-hofladen/', 'store', 'Lebensmittelhandel & Hofladen', 'Lagerkühlung hinter Verkaufsflächen und Märkten.'],
      ['/branchen/#produktion', 'factory', 'Lebensmittelproduktion', 'Kühlräume für Rohware, Zwischen- und Fertigprodukte.'],
      ['/branchen/#logistik', 'forklift', 'Logistik & Lager', 'Kühllager mit Schiebetüren für den Warenfluss.'],
      ['/branchen/#pharma', 'pill', 'Pharma & Apotheken', 'Gekühlte Lagerbereiche für temperaturgeführte Ware.'],
      ['/branchen/#catering', 'utensils', 'Catering & Großküchen', 'Getrennte Kühlzonen für Rohware und Fertiges.'],
    ].map(([h, ic, t, s]) => `<a href="${h}">${icon(ic)}<b>${t}</b><small>${s}</small>${icon('arrow-up-right', 'ind__go')}</a>`).join('')}
  </div>
</div></section>

<section class="sec refs" aria-labelledby="praxis-t"><div class="container">
  ${secHead({ eyebrow: 'Referenzen', id: 'praxis-t', title: 'Anlagen aus unserer Montagepraxis', text: 'Echte Kühlanlagen, sachlich dokumentiert.' })}
  <div class="refs__grid">${refs.map(([slug, cap, cls], i) => `<figure class="ref ${cls}" data-reveal${i % 3 ? ` data-reveal-d="${i % 3}"` : ''}><div class="ref__img">${pic(slug, { sizes: cls ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw' })}</div><figcaption><b>${String(i + 3).padStart(2, '0')}</b>${cap}</figcaption></figure>`).join('')}
    <div class="refs__more" data-reveal><p class="refs__num"><b data-count="1000" data-suffix="+">1.000+</b><span>montierte Kühlzellen</span></p>${btn('Alle Referenzen ansehen', '/referenzen/', { variant: 'outline' })}</div>
  </div>
</div></section>

<section class="sec sec--dark flow" aria-labelledby="ablauf-t"><div class="container">
  ${secHead({ eyebrow: 'Projektablauf', id: 'ablauf-t', title: 'Präzise geplant. Klar umgesetzt.', text: 'Vom ersten Gespräch bis zur betriebsbereiten Zelle, mit einem festen Ansprechpartner.' })}
  <ol class="flow__steps" data-reveal>
    <li><b>01</b><h3>Beratung</h3><p>Per Telefon, E-Mail${waText(', WhatsApp')} oder vor Ort. Wir nehmen alle Maße und Anschlüsse präzise auf.</p></li>
    <li><b>02</b><h3>Planung</h3><p>Sie erhalten ein schriftliches Angebot mit allen Positionen: Zelle, Tür, Kältetechnik, Lieferung und Montage.</p></li>
    <li><b>03</b><h3>Lieferung</h3><p>Ab unserem Lager in Bottrop, deutschlandweit an Ihren Standort.</p></li>
    <li><b>04</b><h3>Montage</h3><p>Lieferung und Montage in der Regel innerhalb von 1–2 Wochen. Übliche Zellengrößen stehen meist an einem Tag.</p></li>
  </ol>
</div></section>

<section class="sec" aria-labelledby="tech-t"><div class="container">
  ${secHead({ eyebrow: 'Technische Kompetenz', id: 'tech-t', title: 'Worauf es bei einer Kühlzelle technisch ankommt', text: 'Drei Entscheidungen bestimmen Funktion, Energiebedarf und Alltagstauglichkeit Ihrer Zelle.' })}
  <ol class="tech">
    <li data-reveal><b>01</b><h3>Dämmstärke nach Temperatur</h3><p>Tiefkühlung braucht deutlich mehr Dämmung als Pluskühlung. Welche Paneelstärke sinnvoll ist, hängt von Solltemperatur, Umgebung und Paneelsystem ab.</p>${linkArrow('Ratgeber Paneelstärke', '/ratgeber/paneelstaerke-kuehlzelle/')}</li>
    <li data-reveal data-reveal-d="1"><b>02</b><h3>Tür nach Warenfluss</h3><p>Drehtüren für kleinere Zellen und Personenverkehr, Schiebetüren für breite Öffnungen und Rollwagen. Tiefkühltüren werden üblicherweise mit Rahmenheizung ausgeführt.</p>${linkArrow('Kühlhaustüren', '/kuehlhaustueren/')}</li>
    <li data-reveal data-reveal-d="2"><b>03</b><h3>Aggregat nach Raum und Abwärme</h3><p>Monoblock, Huckepack oder Split: Entscheidend sind Kältebedarf, Aufstellort und wohin die Abwärme abgeführt werden kann.</p>${linkArrow('Kälteaggregate', '/kaelteaggregate/')}</li>
  </ol>
</div></section>

<section class="sec sec--surface" aria-labelledby="ort-t"><div class="container split split--even split--center">
  <div data-reveal>
    <p class="eyebrow">Standort Bottrop</p>
    <h2 id="ort-t">Lager, Werkstatt und Beratung am Rhein-Herne-Kanal</h2>
    <p class="lead mt-s">Besuchen Sie uns nach Vereinbarung: Wir beraten Sie persönlich, zeigen Paneele und Türen, oder Sie holen Ihre Ware direkt ab. ${linkArrow('Mehr über Europaneel', '/unternehmen/')}</p>
    <div class="contact-strip contact-strip--stack mt-l">
      <div>${icon('map-pin')}<span><small>Adresse</small><b>${SITE.legalName}<br>${SITE.address.street}, ${SITE.address.zip} ${SITE.address.city}</b></span></div>
      <a class="contact-strip__i" href="${SITE.phone.href}" data-track-pos="home-contact">${icon('phone')}<span><small>Telefon</small><b>${SITE.phone.display}</b></span></a>
      <div>${icon('clock')}<span><small>Erreichbarkeit</small><b>${SITE.hours.text} · ${SITE.hours.sat}</b></span></div>
    </div>
    <div class="btn-row mt-m"><a class="btn btn--dark" href="${SITE.mapsLink}" target="_blank" rel="noopener">${icon('navigation')}Route planen</a>${btn(CTA.secondary.label, CTA.secondary.href, { variant: 'outline', icon: false })}</div>
  </div>
  ${fig('europaneel-standort-bottrop', { n: 8, cap: 'Firmengelände der Europaneel GmbH in Bottrop', reveal: true, corners: true, sizes: '(min-width: 1024px) 620px, 100vw' })}
</div></section>

<section class="sec" aria-labelledby="rat-t"><div class="container">
  ${secHead({ eyebrow: 'Ratgeber', id: 'rat-t', title: 'Fachwissen für Ihre Entscheidung', text: 'Antworten auf die Fragen, die vor jedem Kühlzellen-Projekt stehen. Sachlich und ohne Verkaufsfloskeln.' })}
  <div class="related-4" data-reveal>${related([
    { href: '/ratgeber/kuehlzelle-kosten/', tag: 'Kosten', title: 'Was kostet eine Kühlzelle?', text: 'Welche Posten den Preis bestimmen und was im Richtpreis steckt.' },
    { href: '/ratgeber/kuehlzelle-planen/', tag: 'Planung', title: 'Kühlzelle planen: Checkliste', text: 'Maße, Untergrund, Strom, Tür und Aggregat vor dem Aufmaß klären.' },
    { href: '/ratgeber/paneelstaerke-kuehlzelle/', tag: 'Technik', title: 'Welche Paneelstärke braucht eine Kühlzelle?', text: 'Dämmstärke, U-Wert und Kernmaterial im Überblick.' },
    { href: '/ratgeber/monoblock-oder-split/', tag: 'Kältetechnik', title: 'Monoblock, Huckepack oder Split?', text: 'Welche Bauform zu Zelle, Raum und Abwärme passt.' },
  ], 'Ratgeber-Artikel')}</div>
  <p class="mt-l" data-reveal>${linkArrow('Alle acht Ratgeber-Artikel', '/ratgeber/')}</p>
</div></section>

<section class="sec sec--surface" aria-labelledby="faq-t"><div class="container split">
  <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Häufige Fragen', text: 'Ihre Frage ist nicht dabei? Rufen Sie uns an, wir antworten direkt.', stack: true })}
    <p data-reveal><a class="tel-line" href="${SITE.phone.href}">${icon('phone')}${SITE.phone.display}</a></p></div>
  <div>${faq([
    { q: 'Wie lange dauert die Montage einer Kühlzelle?', a: 'Das hängt von den Maßen ab. In den meisten Fällen montieren wir eine Kühlzelle an einem Tag. Größere Anlagen und Kühlhäuser planen wir individuell.' },
    { q: 'Liefert und montiert Europaneel bundesweit?', a: 'Ja. Wir liefern und montieren deutschlandweit und sind auch in Nachbarländern wie Österreich, der Schweiz und den Niederlanden tätig.' },
    { q: 'Was ist im Richtpreis des Konfigurators enthalten?', a: 'Der Konfigurator berechnet einen Netto-Richtpreis für die Kühlzelle selbst: Sandwichpaneele und Tür, bei gewähltem Boden inklusive Siebdruckplatte. Kälteaggregat, Lieferung und Montage bieten wir auf Wunsch separat an.' },
    { q: 'Welche Kühlzellen-Größen sind möglich?', a: 'Alle Größen sind möglich. Wir fertigen Kühlzellen nach Ihren Wunschmaßen, von der kleinen Zelle für die Gastronomie bis zum großen Kühllager.' },
    { q: 'Kann eine bestehende Kühlzelle erweitert werden?', a: 'Grundsätzlich ja, abhängig von den baulichen Gegebenheiten vor Ort. Wir sehen uns die Situation an und beraten Sie ehrlich.' },
    { q: 'Bietet Europaneel auch Kälteaggregate an?', a: 'Ja, in den gängigen Bauformen Huckepack, Monoblock und Split. So erhalten Sie Zelle und Kältetechnik aufeinander abgestimmt aus einer Hand.' },
    { q: 'Kann ich Material selbst in Bottrop abholen?', a: 'Ja. Neben Lieferung und Montage ist auch die Selbstabholung ab unserem Lager am Rhein-Herne-Kanal in Bottrop möglich.' },
  ])}</div>
</div></section>

<section class="sec route" id="angebot" aria-labelledby="route-t" data-track-pos="home-route"><div class="container">
  ${secHead({ eyebrow: 'Kontakt und Angebot', id: 'route-t', title: 'Drei Wege zu Ihrem Angebot', text: 'Ob eine einzelne Kühlzelle für die Küche oder ein mehrzelliges Kühllager: Wählen Sie den Einstieg, der zu Ihrem Vorhaben passt.' })}
  <div class="route__grid">
    <article class="route__card" data-reveal><span class="route__n">01</span><h3>Richtpreis selbst ermitteln</h3><p>Für einzelne Kühl- und Tiefkühlzellen: Kühlart, Boden, Maße und Tür wählen, der Netto-Richtpreis erscheint sofort. Die Konfiguration senden Sie mit einem Klick als Anfrage.</p>${btn(CTA.primary.label, CTA.primary.href, { variant: 'primary' })}</article>
    <article class="route__card route__card--lead" data-reveal data-reveal-d="1"><span class="route__n">02</span><h3>Kühlhaus oder Mehrzellenanlage planen</h3><p>Für größere Anlagen, mehrere Temperaturzonen oder besondere Einbausituationen planen wir individuell. Hilfreich für ein schnelles Angebot:</p>
      ${checks(['Grundriss, Skizze oder Fotos des Aufstellorts', 'Ungefähre Maße und verfügbare Raumhöhe', 'Ware und gewünschte Temperatur je Bereich', 'Standort und Wunschtermin'])}
      ${btn('Großprojekt anfragen', '/kontakt.html?projekt=kuehlhaus#anfrage', { variant: 'ghost-light' })}</article>
    <article class="route__card" data-reveal data-reveal-d="2"><span class="route__n">03</span><h3>Direkt mit uns sprechen</h3><p>Sie sind unsicher, welche Lösung passt? Rufen Sie an oder schreiben Sie uns${waText(' per WhatsApp')}. Fotos und Skizzen können Sie gern direkt mitschicken.</p>
      <ul class="route__direct"><li><a href="${SITE.phone.href}">${icon('phone')}${SITE.phone.display}</a></li>${waText(`<li>${waLink('WhatsApp-Nachricht')}</li>`)}<li><a href="mailto:${SITE.email}">${icon('mail')}${SITE.email}</a></li></ul>
      <p class="route__hours">${SITE.hours.text} · Beratung für Gewerbekunden</p></article>
  </div>
</div></section>`;
  },
};
