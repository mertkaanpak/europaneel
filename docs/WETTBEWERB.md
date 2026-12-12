# Wettbewerbs-Vergleichsmatrix Kühlzellen-Konfiguratoren

Intern, nicht zur Veröffentlichung. Stand: 11.12.2026.

## 1. Methode

- Nur lesende Abrufe (HTTP GET) am 11.12.2026. Keine Formulare abgesendet, keine Registrierung, keine Kontaktaufnahme.
- Zwei Wege: (a) Abruf des HTML-Quelltexts und Auswertung von Title, Meta-Description, H1/H2, Canonical und JSON-LD-Typen, (b) Textauszug der Seite mit inhaltlicher Zusammenfassung.
- Vorrecherche übernommen aus `agents/selin/europaneel-konfigurator/ergebnis.md` (Design, Sichtprüfung Europaneel) und `agents/hakan/europaneel-konfigurator/ergebnis.md` (fachliches Gerüst, Preisoptionen).
- Grenzen dieser Recherche, bitte beim Lesen beachten:
  - Keine Sichtprüfung der Wettbewerberseiten im Browser. Aussagen zu Design sind aus Struktur, Texten und Quelltext abgeleitet und entsprechend gekennzeichnet.
  - Interaktive Werkzeuge wurden nicht bedient. Beschrieben ist, was im ausgelieferten Seitentext und Skript erkennbar ist. Tatsächliches Verhalten (Rechenergebnisse, Fehlerfälle, Ladezeit) ist nicht geprüft.
  - Mobile Nutzbarkeit ist nicht getestet. Vermerkt ist nur, was die Seiten selbst dazu sagen oder was im Viewport-Meta steht.
  - Keine Ranking-, Traffic- oder Suchvolumen-Daten. Abschnitt 7 enthält nur Beobachtungen.
  - Preise und Zahlen der Wettbewerber sind Momentaufnahmen vom 11.12.2026 mit URL.

### Abgerufene URLs

Hauptwettbewerber GPT GmbH, Haan:

- https://xn--khlzelle-65a.de/ (kühlzelle.de, Startseite)
- https://xn--khlzelle-65a.de/kuehlzellen-planer/ (Planer)
- https://xn--khlzelle-65a.de/angebotsanfrage/ (in der Navigation als "Kühlzellen Konfigurator" geführt)
- https://xn--khlzelle-65a.de/kuehlzellen-und-kuehlhallen-stromverbrauch-kalkulator/
- https://xn--khlzelle-65a.de/was-kostet-ihre-kuhlzelle-wirklich-im-jahr/
- https://xn--khlzelle-65a.de/kuehlzelle-2/ (auf der Startseite als "Größen-Finder" verlinkt, tatsächlich Palettenplaner)
- https://xn--khlzelle-65a.de/bebuilder-3259/ (Palettenplanung, inhaltlich gleich)
- https://xn--khlzelle-65a.de/aktuelle-angebote-kw18/ (Preisbeispiele)
- https://xn--khlzelle-65a.de/kuehlzelle/ (Produktseite)
- https://xn--khlzelle-65a.de/kuehlhausbau-gpt/ (nur Title, Description, Überschriften, JSON-LD)
- https://gptgmbh.de/ (Startseite)
- https://gptgmbh.de/planungshilfe-fuer-kuehlzellen/

Weitere Wettbewerber:

- https://i-cold.de/, https://i-cold.de/angebotsanfrage/, https://i-cold.de/referenzen/, https://i-cold.de/kuehlzelle/ (letztere nur Kopfdaten)
- https://www.chrombox.ch/kuehlzellen-konfigurator, https://www.chrombox.ch/ (Startseite nur Kopfdaten)
- https://www.kuehlzelle24.de/, https://www.kuehlzelle24.de/konfigurator-kuehlzelle, https://www.kuehlzelle24.de/kuehlzelle-individuell-planen, https://www.kuehlzelle24.de/referenzen und /wissenswertes (beide nur Kopfdaten)
- https://www.kaeltetechnikshop.com/kuehlraum-konfigurator, https://www.kaeltetechnikshop.com/ (Startseite nur Kopfdaten)
- https://www.celltherm.de/ (Hersteller, Startseite)

Europaneel-Ist:

- https://www.europaneel.de/, https://www.europaneel.de/kalkulator.html, https://www.europaneel.de/ratgeber/, https://www.europaneel.de/referenzen/

Nicht abrufbar oder nicht verwertbar:

- https://frostbox.pl/de und https://frostbox.pl/de/ : HTTP 403 (Bot-Schutz, "Just a moment..."). Nicht beurteilbar, in der Matrix als "nicht abrufbar" geführt.
- https://www.viessmann.de/de/produkte/kuehlzellen.html : HTTP 404. Viessmann-Kühlzellen wurden nur indirekt über den Händler kuehlzelle24.de gesehen.
- https://gptgmbh.de/referenzen/ : HTTP 404 (die Referenzen-Seite von gptgmbh.de liegt unter einer anderen Adresse, nicht geprüft).
- https://www.kuehlzelle-shop.de/ : geparkte Domain "steht zum Verkauf", kein Wettbewerber.
- Ohne Antwort (Verbindungsfehler): isark.de, kuehlzelle-profi.de, kuehlzellen.de, tkt-kuehlzellen.de, cool-it.de. Nicht bewertet.
- GGM Gastro, Gastro-Hero, NordCap: abgerufene Adressen führten nicht auf eine Kühlzellen-Übersicht. Nicht bewertet.

## 2. Europaneel-Ist in Kürze

Quelle: eigene Abrufe plus Vorrecherche Selin und Hakan.

- Startseite: Title "Kühlraumbau bundesweit: Kühlzellen & Kühlhäuser | Europaneel", H1 "Kühlzellen und Kühlhäuser nach Maß. Geplant, geliefert, montiert.", 12 H2. Vertrauenselemente im Text: "Seit 2009", "1.000+" montierte Kühlzellen, Lieferung und Montage "in der Regel 1–2 Wochen".
- Kalkulator `/kalkulator.html`: 4 Schritte (Kühlart, Boden, Außenmaße, Tür und Preis), SVG-Skizze, Netto-Richtpreis sofort und ohne Registrierung, Berechnung im Browser. Richtpreis umfasst Paneele und Tür, Aggregat, Lieferung und Montage separat.
- Technik: JSON-LD mit LocalBusiness, WebSite, WebPage, FAQPage, BreadcrumbList. Keine externen Skripte im Quelltext gefunden. Canonical gesetzt.
- Inhalte: Ratgeber-Übersicht mit 4 auf der Startseite verlinkten Artikeln (Kosten, Planung, Paneelstärke, Kühlraum bauen), 4 Branchenseiten, Referenzen mit Projektfotos ohne Kundennamen.
- Kontaktwege: Telefon, WhatsApp, Kontaktformular, Kalkulator-Anfrage.
- Lücken gegenüber den Besten: kein Plan mit Türposition, kein Export (Druck, PDF, Link), keine Zusatzrechner (Strom, Paletten), keine Preisbeispiele, kein Aggregat- oder Zubehörteil im Ablauf.

## 3. Steckbriefe

### 3.1 GPT GmbH, Haan (kühlzelle.de und gptgmbh.de)

Zwei Domains mit weitgehend gleichem Angebot. kühlzelle.de ist die auf Suchbegriffe ausgerichtete Seite, gptgmbh.de die Firmenseite mit Shop-Verweis.

Digitale Werkzeuge (alle gesehen, nicht bedient):

1. Angebots-Konfigurator (`/angebotsanfrage/`, auch auf gptgmbh.de eingebettet)
   - 6 Schritte: Auswahl, Zelle, Kälteaggregat, Tür, Ausstattung, Kontakt. Anzeige "Schritt 1 von 6".
   - Einstieg nach Bedarf: Zelle mit Aggregat, Zelle ohne Aggregat, Kühlraumtür, Kälteaggregat, Paneele. Kombination Kühl plus Tiefkühl "zusammen" oder getrennt.
   - Optionen u. a.: Paneelqualität 1. Wahl, 2. Wahl oder gemischt, Paneelstärke, Aufstellort, Boden (ohne, Sandwichpaneelboden, Estrich, Bodenabsenkung, Verstärkung), Aggregattyp (Huckepack, Deckenaggregat, Split, ohne, Beratung) samt Position, Tür (Dreh- oder Schiebetür, Durchgangsmaß, Position an der Wand, Anschlag), Türschutz, Zubehör (Notruf, Türkontaktschalter, Druckausgleich, Regale, Rampe, Glastürfront), Lieferumfang in drei Stufen.
   - Visualisierung: 2D-Skizze "Ihre Zelle von oben", auf der Tür und Aggregat per Antippen platziert werden. Dazu ein "Wärmebild" als vereinfachte Simulation der offenen Tür.
   - Preis: kein Produktpreis. Angezeigt wird ein Stromkosten-Richtwert pro Jahr ("Richtwerte ohne Gewähr"). Versprechen: "Festpreis meist in 24 h".
   - Komfort: Abkürzung "Alles Weitere mit Standardwerten" direkt zu den Kontaktdaten, Eingaben werden laut FAQ lokal im Gerät zwischengespeichert, Antippen von Stichworten füllt das Freitextfeld.
   - Pflichtfelder: Name, E-Mail, Telefon, Datenschutz-Einwilligung.
   - Ab einer bestimmten Größe (Kühlhalle) ausdrücklich persönliche Planung statt Angebot aus dem Formular.
2. Kühlzellen-Planer (`/kuehlzellen-planer/`)
   - Freies Zeichenwerkzeug in 2D (Canvas): Zellen per "+ Kühlzelle" oder "+ Tiefkühlzelle" anlegen, Maße im Seitenfeld oder durch Ziehen der Ecken ändern, Zoom und Verschieben, Wände, Trennwände, Türen und Text als Elemente.
   - Reiter Eigenschaften, Stückliste ("automatisch berechnet"), "Anfrage & Export".
   - Export: "Als PDF drucken / speichern" (Browserdruck), Skizze als Bild, "Link zu diesem Plan kopieren". Laut Seite enthält der Link nur die Zeichnung und keine Personendaten, der Plan liegt nur im Browser.
   - Kein Preis. 3D nicht erkennbar.
   - Mobil: laut Seite erst ab 1024 Pixel Breite, auf dem Handy Verweis auf Anruf oder Formular.
3. Zwei Stromrechner
   - "Was kostet Ihre Kühlzelle wirklich im Jahr?": Eingaben in 4 Blöcken plus Profi-Modus (Lagergut, Innenmaße, Temperatur, Paneelstärke, Türart und Öffnungen, Türschutz, Ware, Strompreis). Ausgaben: Stromkosten, kWh und CO₂ pro Jahr, Kälteleistungs-Richtwert, simulierte Klimakarte, Rangliste der Sparmaßnahmen, Vergleich PVC-Lamellen gegen Luftschleier. Die Werte werden in die Anfrage übernommen. Methodenabschnitt "So rechnet der Kühlrechner".
   - "Kühlzelle planen: Stromverbrauch & Kältebedarf berechnen": einfacherer Rechner mit Voreinstellungen (z. B. Gastro, Getränke, Tiefkühl, Kühlhalle), eingebettet in einen Ratgebertext mit 8 Kapiteln.
4. Palettenplaner (`/kuehlzelle-2/` und `/bebuilder-3259/`): Außenmaße, Kühlart, Boden, Tür, Palettentyp, Lagerart, Flurfahrzeug. Ausgabe Palettenzahl mit Draufsicht, Vorder- und Seitenansicht, Übergabe an die Anfrage.
5. Anfahrschutz-Konfigurator für Kühlhaustüren (nur Link gesehen, nicht geprüft).
6. Planungshilfe auf gptgmbh.de: Ratgeberseite zu Größe, Dämmung, Boden, Tür, Aggregat, Zubehör, Montage mit eingebettetem Konfigurator und "Planungsbogen als PDF" zum Ausfüllen.

Inhalte und Ratgeber: Stromverbrauch, Aufstellort, Vereisung, Montagehilfe, empfindliche Ware, FAQ auf fast jeder Seite. Produktseiten für Kühlhalle, Kühlzelle, Tiefkühlzelle, Backloader, Bausatz, Kombizelle, Kühlcontainer, Produktionsräume, Kühlhausbau, Aggregate, Regale, Türen, Mietservice.

Preise: Seite "Aktuelle Angebote" mit neun Preisbeispielen aus Projekten, filterbar nach Kategorie und Grundfläche, alle netto zzgl. MwSt., jeweils mit Angabe, was enthalten ist (meist ohne Aggregat, ab Werk Haan). Gesehene Spanne am 11.12.2026: von 990,00 € (Drehtür 0,90 × 2,20 m) bis 5.801,07 € (Paneel-Bausatz 5,00 × 5,00 × 2,20 m ohne Bodenisolierung). Quelle: https://xn--khlzelle-65a.de/aktuelle-angebote-kw18/. Je Karte CTA "Dieses / ähnliches Maß anfragen" und "Per WhatsApp fragen".

Vertrauenselemente: "direkt vom Hersteller", "Made in Germany", Kundenlogos (laut Seitentext Orthomol, Subway, Dunkin' Donuts, REWE, Optima), Showroom "Kühlzellen live erleben" in Haan, zweiter Standort Outlet Netphen. Auf gptgmbh.de zusätzlich "über 5.000 realisierte Kühlprojekte", "11+ Jahre", "Festpreis inkl. CAD-Planung", Angebot in 24 Stunden. Bewertungssterne oder Siegel wurden nicht gesehen.

SEO-Grundlagen: Title und Description gesetzt, je Seite genau ein H1 (Ausnahme unten), Canonical, Open Graph, JSON-LD mit LocalBusiness/Organization, WebSite mit SearchAction, BreadcrumbList, FAQPage auf den meisten Seiten, Product auf der Kühlzellen-Seite, WebApplication beim Jahreskosten-Rechner, Service beim Kühlhausbau.

Erkennbare Schwächen:

- Kein Preis im Konfigurator und im Planer. Der Nutzer muss Kontaktdaten abgeben, um eine Zahl zu bekommen.
- Planer nur ab 1024 Pixel. Die Meta-Description der Planer-Seite besteht aus dem Hinweistext ("Bitte öffnen Sie diese Seite am PC oder Laptop ..."), also ohne Nutzenversprechen.
- Unsaubere Adressen: `/kuehlzelle-2/`, `/bebuilder-3259/`, `/kuhlcontainer/`, `/aktuelle-angebote-kw18/` (Kalenderwoche 18 im Dezember noch in Navigation und Adresse). Der "Größen-Finder" der Startseite führt auf einen Palettenplaner, der Name passt nicht zum Ziel.
- Zwei inhaltsgleiche Palettenplaner-Seiten, zwei Stromrechner, zwei Domains mit gleichem Konfigurator: Risiko doppelter Inhalte und verwirrender Wege.
- Produktseite `/kuehlzelle/` hat zwei H1 (die zweite lautet "Kontaktdaten").
- gptgmbh.de: Title "Kühlzellen hersteller - Kuehlzellen Shop - GPT GmbH" (Kleinschreibung, Umlaut-Umschrift), Navigation mit Tippfehler ("IIndividuelle Kühlhallenkonzepte") und fachfremdem Punkt "Fertighaus". Quelltext der Startseite rund 1,5 MB.
- Sehr viele Optionen und Hinweistexte im Konfigurator. Der Einstieg wirkt umfangreich, deshalb gibt es die Abkürzung mit Standardwerten.
- Abweichende Telefonnummern zwischen Kopf- und Fußbereich auf der Angebotsseite (laut Textauszug, nicht weiter geprüft).

### 3.2 i-cold.de (Haan)

- Startseite: H1 "Kühlzellen und Tiefkühlzellen nach Maß – direkt vom Hersteller". Navigation nach Zellen und Räumen, Türen, Kältetechnik, Zubehör, Referenzen, Angebote.
- Konfigurator: `/angebotsanfrage/` mit 6 Schritten (Auswahl, Zelle, Kälteaggregat, Tür, Ausstattung, Kontakt). Aufbau, Schrittnamen und Texte stimmen auffällig mit dem GPT-Konfigurator überein (Grundriss zum Antippen, Wärmebild, Stromkosten-Richtwert). Beide Firmen sitzen in Haan. Eine gesellschaftsrechtliche Verbindung ist nicht geprüft.
- Preis: kein Produktpreis, nur Stromkosten-Richtwert. Versprechen laut Seite: Antwort meist innerhalb von 24 Stunden, Lieferung in ca. 2 Wochen. Am 11.12.2026 Hinweis auf eine befristete Rabattaktion.
- PDF, Teilen, 3D: nicht gesehen.
- Referenzen: Fotogalerie in vier Kategorien (Industrie und Hallen, Handel und Märkte, Gastronomie und Kellerräume, Planung) mit Einzeilern, ohne Kundennamen je Projekt und ohne Kundenstimmen.
- Vertrauenselemente: "Über 20 Jahre Erfahrung", "Made in Germany", Nennung REWE und Subway im Text, eingebettetes Vimeo-Video.
- SEO: Title, Description, ein H1, Canonical, JSON-LD LocalBusiness, WebSite, BreadcrumbList, FAQPage auf Unterseiten.
- Schwächen: kein Ratgeberbereich auf der Startseite erkennbar, keine Zusatzrechner als eigene Seiten, kein Sofortpreis, Viewport mit `maximum-scale=1` (Zoomen eingeschränkt, Barrierefreiheit).

### 3.3 chrombox.ch (Baar, Schweiz)

- Konfigurator: https://www.chrombox.ch/kuehlzellen-konfigurator, Title "Kühlzelle konfigurieren – Preis online berechnen | Chrombox".
- Schritte laut Seite sechs: Zellentyp (Einzel- oder Kombizelle), Lagergut mit Temperatur und Isolierung (Lagergut-Kategorien setzen die Temperatur vor, Paneelstärken 100, 140, 160 mm), Außenabmessungen in mm im 200-mm-Raster, Aufteilung (Trennwand bei Kombizelle), Räume (Türart, Breite, Position, Anschlag), Inneneinrichtung und Kälteaggregate (Regale, Rivacold-Aggregate). Dazu Boden, Innenausführung, Rampe und Vorhang. Im Textauszug wiederholt sich die Schrittnummerierung, was auf eine unklare Zählung hindeutet (nicht im Browser geprüft).
- Visualisierung: 2D-Zellenplan von oben mit Tür, Regalen und Aggregat, aktualisiert sich bei Änderungen. 3D nicht gesehen.
- Preis: Richtpreis netto in CHF sofort und laufend aktualisiert. Konkrete Beträge waren im Abruf nicht sichtbar (Platzhalter). Hinweis auf Sondermaß-Zuschlag.
- Export: Plan als PDF, DXF (CAD) und SVG sowie "Offerte mit Plan als PDF". Downloads erst nach Annahme von Nutzungsbedingungen.
- Zusätze: Energienachweis (Schweizer Vorgabe), Abschnitt Bodenbelastung, Zertifikate und Unterlagen als PDF, Videoanleitung, FAQ, SEO-Textblock "Kühlzelle kaufen in der Schweiz".
- JSON-LD: FAQPage, WebApplication mit Offer, Organization.
- Schwächen: gebunden an ein Paneelsystem eines Herstellers und an CHF und die Schweiz, sehr viele Optionen auf einer Seite, Shop-Navigation mit fachfremden Bereichen (Kochen, Spülen), Download-Hürde durch Nutzungsbedingungen. Mobile Nutzung nicht geprüft.

### 3.4 kuehlzelle24.de (Berlin, Viessmann-Händler)

- Positionierung: Onlineshop, H1 "Kühlzelle24 – Ihr Exklusivpartner für Viessmann Kühltechnik". Verkauf laut Seite nur an Unternehmer und öffentliche Einrichtungen.
- Drei Planungswege, klar getrennt (https://www.kuehlzelle24.de/kuehlzelle-individuell-planen):
  1. 3D-Konfigurator (`/konfigurator-kuehlzelle`): laut Seite Maße, Wandstärke, Türanschlag, Boden, Normal- oder Tiefkühlung, Aggregat, Zubehör, "Echte 3D-Visualisierung in Echtzeit" und Preisberechnung in Echtzeit. "Konfiguration speichern" und "In den Warenkorb". Der Konfigurator ist als Shop-Produktseite angelegt und lädt ein externes Skript. Die 3D-Ansicht selbst wurde nicht gesehen.
  2. Planer-App für iOS und Android.
  3. Planungsassistent für Sonderprojekte mit Upload von Plänen.
- Preise: Standardpakete mit "Ab"-Preisen netto auf der Startseite, z. B. 1500 × 1500 × 2110 mm ab 4.810,00 € und 3000 × 2700 × 2110 mm ab 9.515,00 € (exkl. MwSt., zzgl. Versand, gesehen am 11.12.2026 auf https://www.kuehlzelle24.de/). Auf der Konfigurator-Seite ein Startpreis von 3.347,06 € netto ohne erkennbare Zuordnung zu einer Konfiguration.
- Vertrauenselemente: Bewertungen aus mehreren Portalen mit Kundenzitaten, Siegel, Gewährleistungsangaben, Herstellermarke, Datenblätter und Montageanleitungen als PDF, Videos, Leasing-Hinweis, WhatsApp, viele Zahlungsarten.
- Inhalte: "Wissen & Planen" mit Anleitungen, FAQ, Messhilfen (lichtes Maß, Regale), Referenzen-Seite.
- SEO: Title und Description sauber, je Seite ein H1. JSON-LD wurde auf den abgerufenen Seiten nicht gefunden.
- Schwächen: an Herstellerraster und Paketlogik gebunden, B2B-Beschränkung, Konfigurator hängt an Fremdskript, PDF oder Teilen nicht gesehen, keine strukturierten Daten gefunden, Shop-Oberfläche mit vielen Kategorien. Mobile Nutzung des 3D-Konfigurators nicht geprüft.

### 3.5 kaeltetechnikshop.com

- Positionierung: Fachshop für Kälte, Klima, Lüftung. Der Kühlraum-Konfigurator ist ein Zusatzwerkzeug im Shop.
- Konfigurator (https://www.kaeltetechnikshop.com/kuehlraum-konfigurator): "Fünf kurze Fragen zu Kühlart, Boden, Innenmaßen, Tür und Zubehör". Eingabe der Innenmaße in mm, der Konfigurator schlägt die Dämmstärke vor und berechnet Schnittlängen, Außenmaß und Platzbedarf.
- Ergebnis: Stückliste mit Shop-Preisen und Richtpreis, danach direkte Bestellung über den Warenkorb (kleine Zellen) oder Angebotsanfrage mit Fachprüfung. Laut Seite Paneelversand pauschal 500 € netto für warenkorbfähige Zellen, größere Zellen nur über Anfrage.
- Zusatz: Verweis auf einen Kälteleistungsrechner, der die Zellenmaße übernimmt. Klima-Konfigurator als Schwesterwerkzeug.
- Visualisierung: nicht gesehen. PDF: nicht gesehen.
- Vertrauenselemente: Bewertungs-Widget eines Siegelanbieters eingebunden, FAQ direkt unter dem Werkzeug.
- JSON-LD: WebApplication mit Offer, FAQPage, Organization. Canonical auf der Konfigurator-Seite nicht gefunden.
- Schwächen: Selbstbau-Logik (Paneele werden laut Seite nicht zugeschnitten, Kälteanschluss durch Fachbetrieb), Zielgruppe eher Kältefachbetriebe, der Planungsfluss steht inmitten einer sehr großen Shop-Navigation (33 H2 auf der Seite, überwiegend Menüpunkte). Design und mobile Nutzung nicht geprüft.

### 3.6 celltherm.de (Hersteller, Gronau-Epe)

- Klassische Herstellerseite: Über uns, Referenzen, Produkte (Paneele, Böden, Türen, Zubehör), Beratung und Service, Downloads (Prospekte, Dokumentationen, Ausschreibungstexte).
- Kein Konfigurator, kein Rechner, keine Preise auf der Startseite gesehen. Anfrage über Kontaktformular, Telefon, E-Mail.
- H1 "Willkommen bei Celltherm", keine H2 auf der Startseite. JSON-LD nur allgemein (WebPage, WebSite, Organization).
- Bedeutung für Europaneel: zeigt, dass ein Hersteller digital wenig bietet. Ausschreibungstexte als Download sind ein übernehmbarer Gedanke für Planer und Architekten.

### 3.7 frostbox.pl/de

Nicht abrufbar (HTTP 403 bei zwei Versuchen). Keine Aussagen zu Konfigurator, 3D oder Preisen. Bei Bedarf manuell im Browser prüfen.

### 3.8 Viessmann direkt

Nicht geprüft. Die getestete Produktadresse auf viessmann.de lieferte 404. Viessmann-Kühlzellen sind in dieser Recherche nur über kuehlzelle24.de sichtbar.

## 4. Vergleichsmatrix

Lesehilfe: "n. g." = nicht geprüft, "n. ges." = im Abruf nicht gesehen (kann trotzdem vorhanden sein). Bewertungen in Worten, keine Punktwerte. Frostbox: durchgehend nicht abrufbar und deshalb nicht als Spalte geführt.

| Kriterium | Europaneel (Ist) | GPT / kühlzelle.de | i-cold.de | chrombox.ch | kuehlzelle24.de | kaeltetechnikshop.com | celltherm.de |
|---|---|---|---|---|---|---|---|
| Design-Eindruck | Seriös-technisch, ruhig, eigenes Designsystem (Sichtprüfung Selin) | n. g. im Browser. Struktur klar gegliedert, sehr textreich, viele Hinweise | n. g. im Browser. Schlanker als GPT, gleiche Bausteine | n. g. im Browser. Werkzeug dicht, Shop-Rahmen | n. g. im Browser. Shop-Optik mit Slidern und Siegeln | n. g. im Browser. Shop-Rahmen dominiert | n. g. im Browser. Klassische Firmenseite |
| Konfigurator-Tiefe | Gering: Kühlart, Boden, Maße, Tür | Sehr hoch: 6 Schritte inkl. Aggregat, Boden-Varianten, Zubehör, Lieferumfang, Kombizelle | Sehr hoch, wie GPT | Sehr hoch: Kombizelle, Lagergut, Regale, Aggregat, Boden, Oberfläche | Hoch laut Beschreibung, im Herstellerraster | Mittel: 5 Fragen, dafür Stückliste | Kein Konfigurator |
| Visualisierung 2D/3D | 2D-Skizze, statisch | 2D-Grundriss mit Tür- und Aggregatposition, Wärmebild, freier 2D-Planer. Kein 3D gesehen | 2D-Grundriss und Wärmebild | 2D-Zellenplan live | 3D laut Seite (nicht gesehen) | n. ges. | Keine |
| Sofortpreis | Ja, Netto-Richtpreis für Paneele und Tür | Nein. Nur Stromkosten-Richtwert. Preisbeispiele auf eigener Seite | Nein. Nur Stromkosten-Richtwert | Ja, Richtpreis netto CHF | Ja laut Seite, plus Ab-Preise für Pakete | Ja, Richtpreis mit Stückliste | Nein |
| PDF / Teilen | Nein | Planer: Browserdruck als PDF, Bild, Link zum Plan. Konfigurator: n. ges. | n. ges. | PDF, DXF, SVG, Offerte als PDF (nach Nutzungsbedingungen) | "Konfiguration speichern", PDF n. ges. | n. ges., dafür Warenkorb | Prospekt-Downloads |
| Mobil | Bedienbar auf 390 px (Sichtprüfung Selin) | Planer laut Seite erst ab 1024 px. Konfigurator n. g. | n. g., Zoom per Viewport eingeschränkt | n. g. | n. g., eigene App als mobiler Weg | n. g. | n. g. |
| Zusatz-Tools | Keine | Zwei Stromrechner, Palettenplaner, Anfahrschutz-Konfigurator, Planungsbogen-PDF | Stromkosten nur im Konfigurator | Energienachweis, Bodenbelastung | 3D-Regalkonfigurator, App, Messhilfen, Leasing-Hinweis | Kälteleistungsrechner, Klima-Konfigurator | Keine |
| Ratgeber-Umfang | Klein, sachlich: 4 Artikel plus Glossar | Groß: Strom, Aufstellort, Vereisung, Montage, Planungshilfe, FAQ je Seite | Klein: FAQ auf Unterseiten | Mittel: FAQ, Video, Unterlagen | Mittel: Wissen & Planen, Anleitungen, FAQ | Klein: FAQ am Werkzeug | Downloads statt Ratgeber |
| Referenzen | Projektfotos, keine Kundennamen | Kundenlogos, Projektgalerie, Showroom | Fotogalerie nach Branchen, ohne Namen | n. g. | Referenzen-Seite und Kundenzitate | n. ges. | Referenzen-Seite (n. g.) |
| SEO-Grundlagen | Sauber: Title, Description, ein H1, Canonical, JSON-LD inkl. FAQ | Breit und sauber bei strukturierten Daten, aber schwache Adressen, doppelte Seiten, einzelne schwache Titles | Sauber, weniger Seiten | Sauber, WebApplication-Auszeichnung | Titles gut, JSON-LD n. ges. | Title gut, Canonical am Werkzeug n. ges. | Schwach: generisches H1, keine H2 |
| Conversion-Wege | Telefon, WhatsApp, Formular, Kalkulator-Anfrage | Sehr viele: Konfigurator, Planer, Rechner mit Wertübernahme, WhatsApp je Angebot, Rückruf, Showroom-Termin | Angebotsformular, Telefon, Route | Offerte anfragen, optional Lieferung und Montage | Warenkorb, Anfrage, WhatsApp, Chat, App | Warenkorb oder Anfrage mit Fachprüfung | Kontaktformular, Telefon |

## 5. Einordnung in einem Absatz

GPT gewinnt über Breite: viele Werkzeuge, viele Themen, viele Wege in die Anfrage. GPT verliert bei der einen Frage, die fast jeder Besucher zuerst hat, nämlich "Was kostet das ungefähr?". Dort sind Chrombox, kuehlzelle24 und der Kältetechnikshop besser, sind aber an ein Herstellersystem, an die Schweiz oder an Selbstbau gebunden. Europaneel hat als einziger deutscher Maßanbieter in dieser Auswahl bereits einen sofortigen Netto-Richtpreis ohne Datenabgabe. Die Chance liegt darin, diesen Vorteil mit einem sichtbaren Plan, einem mitnehmbaren Ergebnis und fachlicher Tiefe "auf Anfrage" zu verbinden, ohne die Überfrachtung der GPT-Werkzeuge zu wiederholen.

## 6. Was Europaneel übertreffen kann und wie

Alle Punkte stehen unter dem Vorbehalt der Vorgaben von Selin und Hakan: Preisformel und Preise unverändert, keine neuen Preiszusagen, keine externen Dienste, neue technische Angaben nur "auf Anfrage".

Konfigurator:

1. Sofortpreis als Hauptversprechen ausspielen. GPT und i-cold zeigen keinen Produktpreis. Der Netto-Richtpreis muss ab der ersten sinnvollen Eingabe dauerhaft sichtbar sein, mit klarer Zeile "enthalten" und "separat angeboten".
2. Auf dem Handy voll nutzbar sein. Der GPT-Planer schließt Bildschirme unter 1024 Pixel aus. Ein Plan, der bei 390 Pixel ohne Zieh-Gesten funktioniert (Eingabefelder und Auswahlkarten statt Ecken ziehen), ist ein echter Unterschied.
3. Plan mit Türposition als Auswahl statt als Zeichenwerkzeug. GPT lässt Tür und Aggregat per Antippen auf einer Draufsicht setzen. Für Europaneel reicht: Wand wählen (vorn, hinten, links, rechts), Lage (links, mittig, rechts), Anschlag. Ergebnis sofort in der Skizze, Status "Angabe für das Angebot".
4. Ergebnis mitnehmbar machen. Chrombox bietet PDF und DXF, GPT Browserdruck und Link. Für Europaneel der kleinste belastbare Schritt: druckfreundliche Zusammenfassung mit Skizze, Maßen, Richtpreis, Datum und Konfigurationscode, dazu ein Link, der die Eingaben in der Adresse trägt. Kein Server nötig. Freigabe durch Mert erforderlich (offene Frage bei Selin).
5. Weniger Schritte, klarere Sprache. GPT braucht eine Abkürzung "mit Standardwerten", weil der Ablauf lang ist. Europaneel sollte bei fünf Schritten bleiben und alles Weitere als optionale "Angaben für das Angebot" hinter dem Preis anbieten.
6. Bedarfsangaben ohne Preiswirkung sauber kennzeichnen. Lagergut, Solltemperatur, Türöffnungen, Aufstellort, Aggregatwunsch (Huckepack, Split, Beratung) abfragen wie die Wettbewerber, aber jede Zeile sichtbar als "wird im Angebot geprüft". Das ist ehrlicher als ein Festpreis-Versprechen und passt zur vorhandenen Aussage des Richtpreises.
7. Größenvorlagen als Einstieg. GPT und kuehlzelle24 arbeiten mit Vorlagen und Standardpaketen. Drei bis vier Startgrößen als Schnellwahl (z. B. kleine Gastro-Zelle, mittlere Zelle, große Zelle) setzen nur die Maße und sparen dem Nutzer die erste Hürde. Keine neuen Preise, nur vorbelegte Eingaben.
8. Eingaben lokal behalten. GPT speichert Eingaben im Gerät bis zum Absenden. Gleiches Verhalten ohne Serverkontakt ist möglich und stützt die Aussage "Berechnung vollständig im Browser". Vorher mit Mert klären, da die heutige Seite keine Speicherung vorsieht.

Startseite:

9. Den Konfigurator als ersten sichtbaren Weg zeigen, mit dem Nutzen in einem Satz: Richtpreis in wenigen Minuten, ohne Registrierung, ohne Kontaktdaten. Genau das können GPT und i-cold nicht sagen.
10. Echte Zahlen und echte Fotos statt Logowand. Europaneel hat "seit 2009", "1.000+" und eigene Projektfotos. Je Referenz Branche, Größe, Kühlart und Ort nennen, soweit freigegeben. Kundennamen nur mit Zustimmung.
11. Wege nach Projektgröße trennen wie kuehlzelle24 (Standard gegen Sonderprojekt): "Einzelzelle: Richtpreis berechnen" und "Kühlhaus oder mehrzellig: Projekt anfragen". Die Startseite hat diese Dreiteilung bereits ("Drei Wege zu Ihrem Angebot"), sie sollte bis in den Konfigurator durchgezogen werden (Hinweis bei sehr großen Maßen statt stiller Berechnung, ohne neue Größengrenze zu erfinden).

Inhalte:

12. Einen Stromkosten-Ratgeber aufbauen, vorerst ohne Rechner. GPT besetzt das Thema mit zwei Rechnern. Ein Rechner würde Verbrauchszusagen nahelegen, die Hakan ausdrücklich ausschließt. Ein sachlicher Artikel zu den Einflussgrößen (Dämmung, Aufstellort, Türöffnungen, Ware) mit Verweis auf die Angebotsprüfung ist ohne Risiko machbar.
13. Preisbeispiele als Inhalt. Die GPT-Seite mit Projektpreisen ist ein starker Einstieg für Preis-Suchende. Europaneel kann Beispielkonfigurationen zeigen, die direkt in den Kalkulator verlinken und dort denselben Betrag ergeben. Damit gibt es keine zweite Preisquelle und keine veraltete Kalenderwoche in der Adresse.
14. Planungs-Checkliste zum Ausdrucken und Ratgeber zu Boden und Befahrbarkeit, Tür (Dreh- oder Schiebetür), Aggregat-Bauformen, Aufstellort. Diese Themen deckt GPT einzeln ab, bei Europaneel fehlen sie teils als eigene Seite. Nur Aussagen, die fachlich freigegeben sind.

SEO:

15. Sprechende, dauerhafte Adressen und eine Seite je Thema. Das ist die sichtbarste handwerkliche Schwäche von GPT (`/kuehlzelle-2/`, `/bebuilder-3259/`, doppelte Rechner). Die Kalkulator-Adresse bleibt laut Vorgabe unverändert. Für den Kalkulator zusätzlich die Auszeichnung WebApplication prüfen, wie Chrombox, Kältetechnikshop und GPT sie einsetzen, und FAQ direkt am Werkzeug behalten.

## 7. Keyword- und Intent-Beobachtungen

Nur Beobachtungen aus Titles, H1, H2 und Navigation. Keine Suchvolumina, keine Ranking-Aussagen.

| Thema / Suchabsicht | Wer besetzt es erkennbar (Beleg) | Europaneel-Ist |
|---|---|---|
| "Kühlzelle nach Maß", "direkt vom Hersteller" | GPT (H1 kühlzelle.de und gptgmbh.de, Title der Kühlzellen-Seite), i-cold (H1 Startseite, Title Kühlzellen-Seite) | "nach Maß" im H1. "Hersteller" nicht verwendet, stattdessen "geplant, geliefert, montiert" |
| "Kühlzelle kaufen" | GPT (Title "Aktuelle Angebote: Kühlzellen & Tiefkühlzellen kaufen"), Chrombox (H2 "Kühlzelle kaufen in der Schweiz"), kuehlzelle24 (Navigation "Warum eine Viessmann Kühlzelle kaufen?") | Nicht in Title oder H1 der geprüften Seiten |
| "Preis", "Preis berechnen", "Kosten" | Chrombox (Title "Preis online berechnen"), Kältetechnikshop (Title "Preis berechnen"), GPT (Angebote-Seite, "Was kostet Ihre Kühlzelle wirklich im Jahr?") | Kalkulator-Title "Preis online berechnen", Ratgeber "Was kostet eine Kühlzelle?" |
| "Konfigurator", "konfigurieren", "planen", "Planer" | Chrombox (H1 "Kühlzellen-Konfigurator"), kuehlzelle24 ("3D-Konfigurator", "individuell planen"), Kältetechnikshop ("Kühlraum-Konfigurator"), GPT ("Kühlzellen Planer", "Kühlzellen Konfigurator" in der Navigation, H1 der Planungshilfe "Kühlzelle planen") | H1 lautet "Kühlzellen-Kalkulator". Das Wort "Konfigurator" fehlt in Title und H1 |
| "Tiefkühlzelle" | GPT, i-cold, kuehlzelle24 (eigene Seiten und Navigationspunkte) | Eigene Seite vorhanden |
| "Kühlhausbau", "Kühlhalle", "Kühlhaus" | GPT (Title "Kühlhausbau vom Hersteller", Navigation Kühlhalle), i-cold (Kühlhallen) | Eigene Seite Kühlhausbau, Title der Startseite "Kühlraumbau bundesweit" |
| "Kühlraum bauen", "Kühlraum" | Kältetechnikshop ("Kühlraum-Konfigurator"), GPT (H2 "In vier Schritten zum eigenen Kühlraum") | Ratgeber "Kühlraum bauen" vorhanden |
| Branchen: Gastronomie, Handel, Industrie, Floristik, Pharma | GPT (H2 "Industrie, Gewerbe & Gastronomie", "Floristik, Einzelhandel & Gastronomie"), i-cold (eigene Seite Gastronomie-Kühlzellen), Chrombox (Lagergut-Kategorien im Konfigurator) | 4 Branchenseiten (Gastronomie, Metzgerei, Bäckerei, Handel und Hofladen) |
| "Stromverbrauch", "Stromkosten", "Kältebedarf" | GPT (zwei Seiten mit Rechner, weitere Ratgeber), i-cold (im Konfigurator) | Nicht als eigenes Thema gesehen |
| "Bausatz", "steckerfertig", Selbstmontage | GPT (Seite Kühlzelle Bausatz), i-cold (Description), Kältetechnikshop (Selbstbau-Logik) | Nicht gesehen |
| "2. Wahl", "gebraucht", "mieten" | GPT (2. Wahl statt gebraucht, Mietservice, Outlet), kuehlzelle24 (Gebrauchte Kühlzellen) | Nicht gesehen. Nur relevant, wenn Europaneel so etwas anbietet |
| Türen: Drehtür, Schiebetür | GPT und i-cold (eigene Seiten Kühlraumdrehtür, Kühlraumschiebetür) | Eine Seite Kühlhaustüren |
| Aggregate: Huckepack, Split, Monoblock | GPT und i-cold (eigene Seiten je Bauform), kuehlzelle24 (Wand- und Deckenaggregate) | Eine Seite Kälteaggregate |
| Zubehör: Regale, Palettenplanung | GPT (Kühlhausregale, Palettenplaner), kuehlzelle24 (Regalkonfigurator) | Nicht gesehen |
| Marke des Herstellers | kuehlzelle24 (Viessmann in fast jedem Title), Chrombox (Paneel- und Aggregatmarken) | Nicht zutreffend |
| Ort und Region | GPT (Showroom Haan, Outlet Netphen), Chrombox ("in der Schweiz") | "bundesweit" im Title, Standort Bottrop auf der Startseite |

Ableitungen für Europaneel (ohne Volumenangaben):

- Der Begriff "Konfigurator" wird von vier Wettbewerbern in Title oder H1 geführt, bei Europaneel heißt das Werkzeug "Kalkulator". Beim Relaunch beide Begriffe in Title, H1 oder Unterzeile bedienen, die Adresse bleibt.
- Die Verbindung "konfigurieren plus Preis sofort" besetzen in Deutschland nur Shop-Anbieter mit Herstellerraster. Für Maßanfertigung mit Montage ist das Feld in dieser Auswahl frei.
- Kauf- und Preisbegriffe ("kaufen", "Preis", "Kosten") stehen bei den Wettbewerbern in Titles. Bei Europaneel tragen sie bisher nur Kalkulator und ein Ratgeberartikel.
- Themen, die GPT breit belegt und Europaneel nicht: Stromverbrauch, Bausatz, Palettenplanung, einzelne Tür- und Aggregat-Bauformen. Nur aufgreifen, wo Leistung und Fachfreigabe vorhanden sind.

## 8. Qualitäts-Inspiration außerhalb der Branche

Prinzipien, nicht abgerufen. Aus eigenem Wissen über gängige Konfigurator-Muster, ohne Prüfung konkreter Seiten am 11.12.2026.

1. Fahrzeug-Konfiguratoren der großen Hersteller: große Visualisierung als Bühne, Optionen in einer schmalen Spalte daneben, dauerhaft sichtbare Preisleiste, Zusammenfassung mit Code zum Wiederaufrufen. Übertragbar: Plan groß, Auswahl seitlich, Preis immer im Blick, Konfigurationscode.
2. Küchen- und Möbelplaner: Start mit Raummaßen, danach Module, Preis läuft mit, am Ende Stückliste und Ausdruck für das Beratungsgespräch. Übertragbar: Maße zuerst, Ergebnis als Gesprächsgrundlage statt als Bestellung.
3. Konfiguratoren für Fenster, Türen oder Garagentore: wenige klare Schritte, technische Zeichnung mit Maßlinien, Hinweis "Richtpreis, verbindlich nach Aufmaß". Übertragbar: Maßlinien in der Skizze, ehrliche Abgrenzung des Preises.
4. Industrie-Produktfinder (z. B. Antriebs- oder Profiltechnik): Auswahl nach Anwendung statt nach Bauteil, technische Unterlagen als Download am Ergebnis, Übergabe an den Vertrieb mit vollständigen Daten. Übertragbar: Einstieg über Nutzung und Lagergut, Anfrage mit allen Angaben in einem lesbaren Block.

Gemeinsame Regeln dieser Muster: ein Schritt pro Entscheidung, sichtbarer Fortschritt, jede Eingabe verändert sofort Bild und Preis, Rückwärtsgehen ohne Datenverlust, Zusammenfassung vor dem Absenden, Kontaktdaten erst am Schluss.

## 9. Offene Punkte

- Frostbox und Viessmann direkt bei Bedarf manuell im Browser prüfen.
- Sichtprüfung der Wettbewerber auf dem Handy (390 Pixel) steht aus, vor allem GPT-Konfigurator, Chrombox und kuehlzelle24.
- Die Werkzeuge der Wettbewerber wurden nicht bedient. Wer Details zum Verhalten braucht (z. B. Rechenwege, Fehlerhinweise), muss sie einzeln durchspielen.
- Verhältnis GPT und i-cold (gleiches Werkzeug, gleicher Ort) ist nur beobachtet, nicht belegt.
