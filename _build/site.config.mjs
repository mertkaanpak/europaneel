// Zentrale Website-Konfiguration: Firmendaten (NAP), Navigation, CTA-System.
// NAP muss überall identisch sein (Local SEO) – nur hier pflegen.

export const SITE = {
  url: 'https://www.europaneel.de',
  name: 'Europaneel',
  legalName: 'Europaneel GmbH',
  claim: 'Isoliertüren & Kühlraumbau',
  lang: 'de',
  locale: 'de_DE',
  phone: { display: '+49 2041 / 777 9191', href: 'tel:+4920417779191', schema: '+49-2041-7779191' },
  mobile: { display: '+49 152 / 29383 557', href: 'tel:+4915229383557' },
  email: 'info@europaneel.de',
  emailContact: 'm.pak@europaneel.de',
  // EINZIGER zentraler Schalter für ALLE WhatsApp-Elemente: Schwebe-Button, mobile Kontaktleiste, CTA-Bänder, Kontaktkarte und
  // Formularhinweis der Kontaktseite, Textstellen, Meta-Description, strukturierte Daten (ContactPoint, sameAs), llms.txt.
  // true = wie auf der Live-Seite (Stand seit Commit 75a4291). false = auf keiner Seite bleibt ein WhatsApp-Element oder -Wort.
  // In Seiten nie SITE.whatsapp direkt verwenden, sondern waLink()/waText()/WA aus lib.mjs.
  // Beide Zustände prüft tests/e2e/whatsapp.test.mjs. Die Entscheidung liegt bei Mert (docs/OFFENE-FRAGEN.md, Frage 5).
  whatsappAktiv: true,
  whatsapp: 'https://wa.me/4915229383557?text=Hallo%2C%20ich%20interessiere%20mich%20f%C3%BCr%20eine%20K%C3%BChlzelle.',
  address: { street: 'Am Rhein-Herne-Kanal 10', zip: '46242', city: 'Bottrop', region: 'Nordrhein-Westfalen', country: 'DE', countryName: 'Deutschland' },
  geo: { lat: 51.49864, lng: 6.93782 }, // OpenStreetMap, Gebäude Am Rhein-Herne-Kanal 10 (02.10.2026)
  hours: { text: 'Mo–Fr 09:00–17:00 Uhr', sat: 'Sa nach Vereinbarung', days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '17:00' },
  areaServed: ['DE', 'AT', 'CH', 'NL'],
  areaServedNames: { DE: 'Deutschland', AT: 'Österreich', CH: 'Schweiz', NL: 'Niederlande' }, // ausgeschriebene Ländernamen für schema.org (Country.name)
  areaCities: ['Düsseldorf', 'Köln', 'Frankfurt am Main', 'München', 'Stuttgart', 'Essen', 'Dortmund', 'Bochum', 'Gelsenkirchen', 'Duisburg'], // Mert 16.11.2026: montiert überall, Beispielorte
  vatID: 'DE283639971',
  mapsLink: 'https://www.google.com/maps/search/?api=1&query=Europaneel+GmbH%2C+Am+Rhein-Herne-Kanal+10%2C+46242+Bottrop',
  mapsEmbed: 'https://maps.google.com/maps?q=Europaneel%20GmbH%2C%20Am%20Rhein-Herne-Kanal%2010%2C%2046242%20Bottrop&t=&z=15&ie=UTF8&iwloc=&output=embed',
  sameAs: [], // CONTENT_REQUIRED: nur echte Unternehmensprofile eintragen (Google-Unternehmensprofil, LinkedIn …)
  ga4: null,  // CONTENT_REQUIRED: GA4-Mess-ID (z. B. 'G-XXXXXXX') – erst nach Freigabe; lädt nur mit Einwilligung

  // Kennzahlen: werden NUR angezeigt, wenn vom Unternehmen bestätigt (confirmed: true).
  // Bestätigt durch die Geschäftsführung am 05.10.2026.
  facts: {
    installed: { value: '1.000+', label: 'montierte Kühlzellen', confirmed: true },
    years: { value: 'seit 2009', label: 'Kühlraumbau', confirmed: true },
    delivery: { value: '1–2 Wochen', label: 'Lieferung und Montage in der Regel', confirmed: true }, // Mert 16.11.2026, nur mit „in der Regel“
    area: { value: 'bundesweit', label: 'Lieferung und Montage', confirmed: true },
  },
};

// Nur für Tests: Die Umgebungsvariable EP_WHATSAPP=aus|an übersteuert den Schalter, ohne diese Datei zu ändern
// (tests/e2e/whatsapp.test.mjs baut damit den jeweils anderen Zustand nach _work/). Im normalen Build ist sie nicht gesetzt.
if (process.env.EP_WHATSAPP) SITE.whatsappAktiv = process.env.EP_WHATSAPP === 'an';

// CTA-System – überall identische Bezeichnungen.
// ① Konfigurator (sichtbarer Name: „Kühlzellen-Konfigurator“, Adresse bleibt /kalkulator.html)
// ② Angebot: Kurzform auf Buttons, Langform nur wo Platz ist (Hero der Startseite)
export const CTA = {
  primary: { label: 'Kühlzelle konfigurieren', href: '/kalkulator.html', tool: 'Kühlzellen-Konfigurator' },
  secondary: { label: 'Angebot anfordern', long: 'Individuelles Angebot anfordern', href: '/kontakt.html' },
  tertiary: { label: 'Beratung anrufen', href: SITE.phone.href },
};

// Navigation
export const NAV = {
  solutions: {
    label: 'Lösungen',
    cols: [
      { title: 'Kühllösungen', links: [
        { href: '/kuehlzellen/', label: 'Kühlzellen', desc: 'Pluskühlung nach Maß, mit oder ohne Boden', icon: 'snowflake', img: 'kuehlzelle-offene-tuer-praxis' },
        { href: '/tiefkuehlzellen/', label: 'Tiefkühlzellen', desc: 'Minusbereich mit isoliertem Boden', icon: 'thermometer-snowflake', img: 'kuehlzelle-monoblock-werkstatt' },
        { href: '/kuehlhausbau/', label: 'Kühlhausbau', desc: 'Mehrzellige Anlagen & Kühllager', icon: 'warehouse', img: 'kuehlanlage-mehrzellig-hochformat' },
      ] },
      { title: 'Komponenten', links: [
        { href: '/sandwichpaneele/', label: 'Sandwichpaneele', desc: 'Wand und Dach, 40 bis 120 mm', icon: 'layers', img: 'europaneel-lager-bottrop' },
        { href: '/kuehlhaustueren/', label: 'Kühlhaustüren', desc: 'Dreh- & Schiebetüren ab Lager', icon: 'door-closed', img: 'kuehlzelle-anthrazit-schiebetuer' },
        { href: '/kaelteaggregate/', label: 'Kälteaggregate', desc: 'Monoblock, Huckepack, Split', icon: 'fan', img: 'kuehlanlage-aggregat-schiebetueren' },
      ] },
      { title: 'Service', links: [
        { href: '/kuehlzellen-montage/', label: 'Planung & Montage', desc: 'Aufmaß, Lieferung, Aufbau', icon: 'hard-hat' },
        { href: '/referenzen/', label: 'Referenzen', desc: 'Projekte aus der Praxis', icon: 'images' },
        { href: '/ratgeber/', label: 'Ratgeber', desc: 'Kosten, Paneelstärke, Planung', icon: 'book-open' },
        { href: '/rechner/', label: 'Rechner & Berater', desc: 'Größe, Paneelstärke, Strom, Kältetechnik', icon: 'calculator' },
      ] },
    ],
  },
  industries: {
    label: 'Branchen',
    links: [
      { href: '/branchen/', label: 'Alle Branchen', desc: 'Von Gastronomie bis Logistik', icon: 'layout-grid' },
      { href: '/branchen/gastronomie/', label: 'Gastronomie & Hotel', desc: 'Kühl- und Tiefkühlzellen für Küchen', icon: 'chef-hat' },
      { href: '/branchen/metzgerei/', label: 'Metzgerei & Fleischerei', desc: 'Kühlräume für Fleisch & Wurst', icon: 'beef' },
      { href: '/branchen/baeckerei-konditorei/', label: 'Bäckerei & Konditorei', desc: 'Tiefkühlung für Teiglinge, Kühlung für Füllungen', icon: 'croissant' },
      { href: '/branchen/lebensmittelhandel-hofladen/', label: 'Lebensmittelhandel & Hofladen', desc: 'Lagerkühlung hinter der Verkaufsfläche', icon: 'store' },
    ],
  },
  links: [
    { href: '/referenzen/', label: 'Referenzen', key: 'referenzen' },
    { href: '/ratgeber/', label: 'Ratgeber', key: 'ratgeber' },
    { href: '/unternehmen/', label: 'Unternehmen', key: 'unternehmen' },
    { href: '/kontakt.html', label: 'Kontakt', key: 'kontakt' },
  ],
};

export const FOOTER = {
  cols: [
    { title: 'Lösungen', links: [
      ['/kuehlzellen/', 'Kühlzellen'], ['/tiefkuehlzellen/', 'Tiefkühlzellen'], ['/kuehlhausbau/', 'Kühlhausbau'],
      ['/sandwichpaneele/', 'Sandwichpaneele'], ['/kuehlhaustueren/', 'Kühlhaustüren'], ['/kaelteaggregate/', 'Kälteaggregate'],
    ] },
    { title: 'Service & Wissen', links: [
      ['/kuehlzellen-montage/', 'Planung & Montage'], ['/kalkulator.html', 'Kühlzellen-Konfigurator'], ['/kalkulator.html?modus=paneele', 'Paneel-Bestellliste'], ['/referenzen/', 'Referenzen'],
      ['/branchen/', 'Branchen'], ['/ratgeber/', 'Ratgeber'], ['/rechner/', 'Rechner & Berater'],
    ] },
    { title: 'Unternehmen', links: [
      ['/unternehmen/', 'Über Europaneel'], ['/kontakt.html', 'Kontakt & Anfahrt'], ['/impressum/', 'Impressum'],
      ['/datenschutz/', 'Datenschutz'], ['/agb/', 'AGB'],
    ] },
  ],
};

// Alte URLs → neue Ziele (Meta-Refresh + Canonical, GitHub Pages kann kein serverseitiges 301)
export const REDIRECTS = [
  { from: 'turen.html', to: '/kuehlhaustueren/', title: 'Kühlhaustüren' },
  { from: 'galerie.html', to: '/referenzen/', title: 'Referenzen' },
];
