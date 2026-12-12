import { icon, serviceHero, benefits, konfigBand, refTiles, feature, secHead, steps, checks, faq, related, ctaBand, linkArrow, btn, waText } from '../lib.mjs';
import { SITE } from '../site.config.mjs';

// Leistungsseite Planung und Montage (Aufbau 3.1). Zeitangaben nur in der freigegebenen Form:
// „Übliche Zellen meist an einem Tag montiert, je nach Größe“ und „Lieferung und Montage in der Regel innerhalb von 1–2 Wochen“.

export default {
  path: '/kuehlzellen-montage/',
  title: 'Kühlzellen-Montage & Planung deutschlandweit | Europaneel',
  description: 'Aufmaß, Planung, Lieferung und Montage von Kühlzellen deutschlandweit: in der Regel innerhalb von 1–2 Wochen, übliche Zellen meist an einem Tag montiert.',
  updated: '2026-12-11',
  crumbs: [['Planung & Montage', '/kuehlzellen-montage/']],
  service: { name: 'Planung und Montage von Kühlzellen', type: 'Aufmaß, Planung, Lieferung und Montage von Kühlzellen und Kühlhäusern' },
  ogPhoto: 'kuehlanlage-mehrzellig-montage',
  render() {
    return `${serviceHero({
      eyebrow: 'Service · Aufmaß · Montage',
      title: 'Planung, Lieferung und Montage von Kühlzellen',
      lead: 'Eine Kühlzelle ist so gut wie ihre Planung und ihr Aufbau. Wir nehmen Maße und Anschlüsse auf, planen Zelle, Tür und Kältetechnik, liefern ab Bottrop und montieren deutschlandweit. Übliche Zellen sind meist an einem Tag montiert, je nach Größe.',
      photo: 'kuehlanlage-mehrzellig-montage', cap: 'Mehrzellige Kühlanlage in der Montagephase',
      secondaryHref: '/kontakt.html#anfrage',
      facts: [
        ['Einsatzgebiet', 'Deutschland, Österreich, Schweiz, Niederlande'],
        ['Lieferung und Montage', 'in der Regel innerhalb von 1–2 Wochen'],
        ['Montagedauer', 'übliche Zellen meist an einem Tag'],
        ['Alternativ', 'Selbstabholung in Bottrop'],
      ],
    })}

<section class="sec" aria-labelledby="vorteile-t"><div class="container">
  ${secHead({ eyebrow: 'Vorteile', id: 'vorteile-t', title: 'Kurze Wege von der Anfrage bis zur Übergabe', text: 'Seit 2009 planen und montieren wir Kühlzellen für Gewerbekunden. Von der ersten Beratung bis zur Übergabe begleitet Sie ein fester Ansprechpartner.' })}
  ${benefits([
    ['timer', 'Schnell lieferbar', 'Paneele und Türen halten wir am Lager in Bottrop vor. Lieferung und Montage sind in der Regel innerhalb von 1–2 Wochen möglich.'],
    ['hard-hat', 'Montage meist an einem Tag', 'Übliche Zellen sind meist an einem Tag montiert, je nach Größe. Größere Anlagen und Kühlhäuser planen wir individuell.'],
    ['globe', 'Bundesweit im Einsatz', 'Wir montieren überall in Deutschland und sind auch in Nachbarländern wie Österreich, der Schweiz und den Niederlanden tätig.'],
    ['handshake', 'Ein Ansprechpartner', 'Beratung, Aufmaß, Angebot, Lieferung und Aufbau kommen aus einer Hand, auf Wunsch mit Kältetechnik.'],
  ])}
</div></section>

<section class="sec sec--surface" aria-labelledby="leist-t">
  <div class="container">
    ${secHead({ eyebrow: 'Leistungen', id: 'leist-t', title: 'Alles aus einer Hand oder nur das, was Sie brauchen', text: 'Sie entscheiden, wie viel wir übernehmen: vom kompletten Projekt bis zur Abholung der Ware in Bottrop.' })}
    <div class="grid g-3">
      ${[
        ['clipboard-list', 'Beratung', 'Wir klären Ware, Temperatur, Platz und Abläufe, telefonisch oder vor Ort, und empfehlen Zelle, Tür und Kältetechnik.'],
        ['ruler', 'Aufmaß', 'Maße, Untergrund, Türposition, Stromanschluss und Aufstellort des Aggregats werden präzise erfasst.'],
        ['pencil-ruler', 'Planung und Angebot', 'Sie erhalten ein schriftliches Angebot mit allen Positionen, nachvollziehbar und ohne versteckte Kosten.'],
        ['truck', 'Lieferung', 'Paneele, Türen und Technik kommen ab unserem Lager in Bottrop. Alternativ holen Sie die Ware selbst ab.'],
        ['hard-hat', 'Montage', 'Unser Team baut die Zelle fachgerecht auf. Übliche Zellengrößen stehen meist an einem Tag.'],
        ['fan', 'Kältetechnik', 'Auf Wunsch liefern wir das passende Aggregat als Huckepack-, Monoblock- oder Split-Lösung.'],
      ].map(([ic, t, p], i) => `<article class="card card--compact" data-reveal${i % 3 ? ` data-reveal-d="${i % 3}"` : ''}><span class="card__icon">${icon(ic)}</span><h3>${t}</h3><p>${p}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="sec" aria-labelledby="ablauf-t">
  <div class="container">
    ${secHead({ eyebrow: 'Ablauf', id: 'ablauf-t', title: 'So läuft Ihr Projekt ab', text: 'Klare Schritte, klare Zuständigkeiten.' })}
    ${steps([
      ['Anfrage', `Per Telefon, E-Mail${waText(', WhatsApp')} oder über den Konfigurator mit Richtpreis.`],
      ['Beratung und Aufmaß', 'Gemeinsame Klärung aller Anforderungen, Aufmaß vor Ort oder nach Ihren Angaben.'],
      ['Angebot und Termin', 'Schriftliches Angebot. Nach Auftrag stimmen wir Liefer- und Montagetermin ab.'],
      ['Montage und Übergabe', 'Aufbau von Zelle und Tür, auf Wunsch mit Kältetechnik, und Übergabe an Sie.'],
    ])}
  </div>
</section>

<section class="sec sec--surface" aria-labelledby="vorb-t"><div class="container">
  ${feature({ photo: 'kuehlanlage-wandaggregate-halle', eyebrow: 'Vorbereitung', title: 'Damit der Montagetag reibungslos läuft', tag: 'h2', id: 'vorb-t', n: 2, cap: 'Fertige Anlage mit Aggregaten und Schiebetüren',
    html: `<p>Diese Punkte sollten vor dem Termin geklärt sein. Die ausführliche Erklärung finden Sie in unserer Planungs-Checkliste.</p>
    <div class="mt-m">${checks([
      'Aufstellfläche frei, eben und tragfähig',
      'Zugang für die Paneele: Türbreiten, Treppen, Aufzug',
      'Zufahrt für das Lieferfahrzeug',
      'Stromanschluss für Aggregat und Beleuchtung vorbereitet',
      'Aufstellort und Lüftung für die Abwärme des Aggregats',
    ])}</div>
    <div class="btn-row">${linkArrow('Zur Planungs-Checkliste', '/ratgeber/kuehlzelle-planen/')}</div>` })}
</div></section>

${konfigBand({
  title: 'Zelle planen, Lieferart gleich mit wählen.',
  text: 'Im Konfigurator stellen Sie Ihre Zelle zusammen und sehen sofort den Netto-Richtpreis für Paneele und Tür. Im letzten Schritt wählen Sie, ob wir liefern und montieren, nur liefern oder ob Sie die Ware in Bottrop abholen. Lieferung und Montage kalkulieren wir im Angebot.',
  facts: ['Lieferung und Montage, nur Lieferung oder Abholung', 'Lieferung und Montage: Preis im Angebot', 'Netto-Richtpreis sofort sichtbar', 'Der Richtpreis ist kein verbindliches Angebot'],
})}

<section class="sec" aria-labelledby="praxis-t"><div class="container">
  ${secHead({ eyebrow: 'Aus der Praxis', id: 'praxis-t', title: 'Montage in der Halle', text: 'Mehrzellige Anlagen bauen wir abschnittsweise auf. Die Fotos zeigen Anlagen während und nach der Montage.' })}
  ${refTiles([
    ['kuehlanlage-mehrzellig-montage', 'Mehrzellige Anlage in der Montagephase', 'Geöffnete Schiebetüren und Hubarbeitsbühne.'],
    ['kuehlzellen-schiebetueren-halle', 'Zwei Kühlzellen mit Schiebetüren', 'Große weiße Zellen in einer Industriehalle.'],
    ['kuehlanlage-mehrzellig-hochformat', 'Langgestreckte Anlage mit drei Schiebetüren', 'Blick entlang der Front in der Halle.'],
  ], { start: 3 })}
  <p class="mt-l" data-reveal>${btn('Alle Referenzen ansehen', '/referenzen/', { variant: 'outline' })}</p>
</div></section>

<section class="sec sec--surface" aria-labelledby="faq-t">
  <div class="container split">
    <div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Fragen zu Planung und Montage', stack: true })}</div>
    ${faq([
      { q: 'Wie lange dauert die Montage einer Kühlzelle?', a: 'In den meisten Fällen montieren wir eine Kühlzelle an einem Tag, je nach Größe. Größere Anlagen und Kühlhäuser planen wir individuell.' },
      { q: 'Wie schnell kann geliefert und montiert werden?', a: 'Lieferung und Montage sind in der Regel innerhalb von 1–2 Wochen möglich. Den konkreten Termin stimmen wir nach Auftrag mit Ihnen ab.' },
      { q: 'In welchen Regionen montiert Europaneel?', a: 'Deutschlandweit, von unserem Standort in Bottrop aus. Darüber hinaus sind wir in Nachbarländern wie Österreich, der Schweiz und den Niederlanden tätig.' },
      { q: 'Muss für das Aufmaß jemand vor Ort sein?', a: 'Für ein Aufmaß vor Ort vereinbaren wir einen Termin mit Ihnen. Bei einfachen Projekten genügen oft auch Ihre Maße, Fotos und eine Skizze.' },
      { q: 'Kann ich das Material selbst abholen?', a: 'Ja. Neben Lieferung und Montage ist die Selbstabholung ab unserem Lager am Rhein-Herne-Kanal in Bottrop möglich.' },
    ])}
  </div>
</section>

<section class="sec--sm"><div class="container">${related([
  { href: '/ratgeber/kuehlzelle-planen/', tag: 'Ratgeber', title: 'Kühlzelle planen: Checkliste', text: 'Alles, was vor dem Aufmaß geklärt sein sollte.' },
  { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Aufbau, Boden, Türen, Temperatur.' },
  { href: '/referenzen/', tag: 'Referenzen', title: 'Projekte aus der Praxis', text: 'Fotos aus unserer Montagepraxis.' },
  { href: '/kuehlhausbau/', tag: 'Projekte', title: 'Kühlhausbau', text: 'Mehrzellige Anlagen als Gesamtprojekt.' },
  { href: '/unternehmen/', tag: 'Unternehmen', title: 'Über Europaneel', text: 'Lager, Werkstatt und Beratung in Bottrop.' },
  { href: '/ratgeber/kuehlzelle-fehler-vermeiden/', tag: 'Ratgeber', title: 'Häufige Fehler vermeiden', text: 'Was vor Kauf und Montage geklärt sein sollte.' },
])}</div></section>

${ctaBand({ lead: 'secondary', title: 'Montagetermin oder Aufmaß anfragen', text: `Schildern Sie uns Ihr Projekt oder rufen Sie direkt an: ${SITE.phone.display}.` })}`;
  },
};
