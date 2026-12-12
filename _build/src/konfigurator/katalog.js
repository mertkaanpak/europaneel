// Katalog des Konfigurators: alle Auswahloptionen OHNE Preise.
// Preise und Türliste kommen ausschließlich aus dem Preiskern (window.EPKalk, assets/js/calc.js).
// Optionen ohne freigegebene Preisgrundlage tragen den Status "Auf Anfrage" und verändern den Richtpreis nie.
// Grundlage: Vorgaben der Geschäftsführung vom 11.12.2026 (Zubehör, Paneelstärken, mehrzellige Anlagen, keine Rampe).

/** Was geplant wird (Schritt 1). */
export const ARTEN = [
  { id: 'normal', label: 'Kühlzelle', sub: 'Pluskühlung für Frischware, mit oder ohne Boden', icon: 'snowflake' },
  { id: 'tief', label: 'Tiefkühlzelle', sub: 'Minusbereich, immer mit isoliertem Boden', icon: 'thermometer-snowflake' },
  { id: 'kombi', label: 'Kombizelle', sub: 'Kühlbereich und Tiefkühlbereich nebeneinander', icon: 'layout-grid' },
  { id: 'mehr', label: 'Mehrzellige Anlage', sub: 'Zwei bis vier Zellen in einer Reihe, frei kombinierbar', icon: 'warehouse' },
  { id: 'paneele', label: 'Nur Sandwichpaneele', sub: 'Wand- und Dachpaneele als Bestellliste, ohne Zelle', icon: 'layers' },
];
export const GROSSPROJEKT = { label: 'Kühlhaus / Großprojekt', sub: 'Kühllager und große Anlagen planen wir persönlich', icon: 'hard-hat', href: '/kontakt.html' };

export const ZELLTYPEN = [{ id: 'normal', label: 'Kühlen', lang: 'Kühlzelle' }, { id: 'tief', label: 'Tiefkühlen', lang: 'Tiefkühlzelle' }];
export const MAX_ZELLEN = 4;

// Beispiel-Startwerte (keine Empfehlung, frei änderbar)
export const BEISPIELE = [
  { id: 'klein', label: 'Kompakte Kühlzelle', text: '2,00 × 2,00 × 2,10 m, ohne Boden', set: { art: 'normal', hStufe: 0, zellen: [{ typ: 'normal', boden: false, L: 2, B: 2, tuer: 'd080190' }] } },
  { id: 'kueche', label: 'Kühlzelle mit Boden', text: '3,00 × 2,50 × 2,20 m', set: { art: 'normal', hStufe: 0, zellen: [{ typ: 'normal', boden: true, L: 3, B: 2.5, tuer: 'd090190' }] } },
  { id: 'tk', label: 'Tiefkühlzelle', text: '3,00 × 2,00 × 2,20 m, Boden inklusive', set: { art: 'tief', hStufe: 0, zellen: [{ typ: 'tief', boden: true, L: 3, B: 2, tuer: 'd090190' }] } },
  { id: 'kombi', label: 'Kombizelle', text: 'Kühlen 3,00 m + Tiefkühlen 2,00 m, Tiefe 2,50 m', set: { art: 'kombi', hStufe: 0, zellen: [{ typ: 'normal', boden: true, L: 3, B: 2.5, tuer: 'd090190' }, { typ: 'tief', boden: true, L: 2, B: 2.5, tuer: 'd090190' }] } },
];

export const NUTZUNG = [
  { id: '', label: 'Keine Angabe' },
  { id: 'gastro', label: 'Gastronomie & Hotel' },
  { id: 'metzgerei', label: 'Metzgerei & Fleischerei' },
  { id: 'baeckerei', label: 'Bäckerei & Konditorei' },
  { id: 'handel', label: 'Lebensmittelhandel & Hofladen' },
  { id: 'getraenke', label: 'Getränke' },
  { id: 'industrie', label: 'Industrie & Logistik' },
  { id: 'sonst', label: 'Sonstiges' },
];

// Paneelstärke der Zelle: 80 / 100 / 120 mm (Vorgabe 11.12.2026). Ohne Preiswirkung:
// die bestehende Preisformel unterscheidet nicht nach Stärke. "auto" = Stärke noch offen, Europaneel berät.
export const PANEELE = [
  { id: 'auto', label: 'Noch offen', mm: null },
  { id: '80', label: '80 mm', mm: 80 },
  { id: '100', label: '100 mm', mm: 100 },
  { id: '120', label: '120 mm', mm: 120 },
];
/* Der bestehende Richtpreis ist für 100 mm Paneelstärke gedacht (Geschäftsführung, 11.12.2026). Keine Zu- oder Abschläge für 80/120 mm hinterlegt. */
export const RICHTPREIS_MM = 100;
export const PANEEL_DARSTELLUNG_MM = 100; // nur für die Zeichnung, solange keine Stärke gewählt ist (kein Innenmaß daraus)

// Einzelverkauf Sandwichpaneele (Bestellliste): Wand- und Dachpaneele, 40 bis 120 mm. Preise: auf Anfrage.
// Eine Paneelbreite ist nicht hinterlegt, deshalb werden nur laufende Meter summiert (keine m²).
export const PL_TYPEN = [{ id: 'wand', label: 'Wandpaneel' }, { id: 'dach', label: 'Dachpaneel' }];
export const PL_STAERKEN = [40, 60, 80, 100, 120];
export const PL_GRENZEN = { minL: 0.1, maxL: 30, maxN: 9999, maxPos: 30 }; // reine Eingabegrenzen der Oberfläche

export const WAENDE = [
  { id: 'v', label: 'Vorne' }, { id: 'r', label: 'Rechts' }, { id: 'h', label: 'Hinten' }, { id: 'l', label: 'Links' },
];

export const KAELTE = [
  { id: 'beratung', label: 'Beratung gewünscht', sub: 'Wir schlagen die passende Bauform vor', icon: 'handshake' },
  { id: 'huckepack', label: 'Huckepack', sub: 'Steckerfertig, wird in die Zellenwand eingehängt', icon: 'plug-zap' },
  { id: 'monoblock', label: 'Monoblock', sub: 'Kompaktgerät mit geschlossenem Kältekreis', icon: 'box' },
  { id: 'split', label: 'Split', sub: 'Verflüssigungssatz außerhalb, Verdampfer in der Zelle', icon: 'fan' },
  { id: 'ohne', label: 'Ohne Kältetechnik', sub: 'Nur Zelle, Aggregat ist vorhanden oder kommt bauseits', icon: 'minus' },
];
export const AUFSTELLORT = [{ id: '', label: 'Keine Angabe' }, { id: 'innen', label: 'Im Gebäude' }, { id: 'aussen', label: 'Im Freien / überdacht' }];
export const STROM = [{ id: '', label: 'Nicht bekannt' }, { id: '230', label: '230 V (Steckdose)' }, { id: '400', label: '400 V (Drehstrom)' }];
export const OEFFNUNG = [{ id: '', label: 'Keine Angabe' }, { id: 'selten', label: 'Selten' }, { id: 'mittel', label: 'Regelmäßig' }, { id: 'oft', label: 'Sehr häufig (Stoßbetrieb)' }];

// Zubehör laut Vorgabe 11.12.2026. Alle Positionen "Preis auf Anfrage". Keine Rampe, kein Anfahrschutz.
// Regale: zwei Varianten, Details liefert die Geschäftsführung nach: bis dahin nur als Wunsch ohne Variantenwahl.
export const ZUBEHOER = [
  { id: 'streifen', label: 'Streifenvorhang', sub: 'Hinter der Tür, für häufiges Öffnen', icon: 'strip-curtain' },
  { id: 'licht', label: 'Zusatzbeleuchtung', sub: 'Zusätzliche Leuchte in der Zelle', icon: 'lightbulb' },
  { id: 'tempu', label: 'Temperaturüberwachung', sub: 'Überwachung der Zellentemperatur', icon: 'thermometer' },
  { id: 'druck', label: 'Druckausgleichsventil', sub: 'Auch für den Tiefkühlbereich', icon: 'gauge' },
  { id: 'regal', label: 'Regale', sub: 'Ausführung stimmen wir im Angebot mit Ihnen ab', icon: 'rows-3' },
];

export const LIEFERUNG = [
  { id: 'montage', label: 'Lieferung und Montage', sub: 'Aufbau durch unser Montageteam, bundesweit', icon: 'hard-hat' },
  { id: 'lieferung', label: 'Nur Lieferung', sub: 'Anlieferung, Aufbau in Eigenleistung', icon: 'truck' },
  { id: 'abholung', label: 'Abholung in Bottrop', sub: 'Ab Lager, Am Rhein-Herne-Kanal 10', icon: 'map-pin' },
];

export const SCHRITTE = [
  { id: 'einsatz', label: 'Einsatz', titel: 'Was möchten Sie planen?', modi: ['zelle', 'paneele'] },
  { id: 'masse', label: 'Maße & Aufbau', titel: 'Maße, Boden und Paneelstärke', modi: ['zelle'] },
  { id: 'tuer', label: 'Türen', titel: 'Tür wählen und platzieren', modi: ['zelle'] },
  { id: 'technik', label: 'Technik & Zubehör', titel: 'Kältetechnik, Zubehör und Lieferung', modi: ['zelle'] },
  { id: 'paneele', label: 'Paneelliste', titel: 'Ihre Paneel-Bestellliste', modi: ['paneele'] },
  { id: 'abschluss', label: 'Übersicht', titel: 'Ihre Konfiguration', modi: ['zelle', 'paneele'] },
];

// min wie bisher (0,5 m). max ist nur eine Eingabegrenze der Oberfläche, "gross" löst den Hinweis auf persönliche Planung aus.
export const LIMITS = { min: 0.5, max: 30, gross: 12 };
