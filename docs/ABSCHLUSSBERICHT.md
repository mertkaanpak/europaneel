# Abschlussbericht Europaneel Relaunch 2026

Stand: 12.12.2026, nach Korrekturrunde 5 (Befunde der Teamprüfung von Jan, Hakan, Selin und Deniz, siehe Abschnitt 16). Zweig `fable/konfigurator-2-20261211`, nur lokal. **Nichts ist veröffentlicht:** kein Push, kein Merge, keine Anfrage an echte Empfänger. Die Live-Seite steht unverändert auf `a6dbd88`. Mert hat am 12.12.2026 „Ja merge“ gesagt, den Merge führt der Manager nach erneuter Prüfung aus.

Dieser Bericht nennt nur als fertig, was getestet wurde. Ungeprüftes und Offenes steht in den Abschnitten 12 und 13.

## 1. Kurzfassung

- **Konfigurator 2.0** unter der bisherigen Adresse `/kalkulator.html`: fünf Schritte, Kühlzelle, Tiefkühlzelle, Kombizelle, mehrzellige Anlage bis vier Zellen, Paneel-Bestellliste, 3D-Ansicht, Grundriss mit verschiebbarer Tür, Live-Richtpreis, Zwischenspeicherung, teilbarer Link, PDF, Anfrage über das bestehende Formular.
- **Preise unverändert:** 62.374 Kombinationen gegen die bisherige Online-Logik geprüft, 0 Cent Abweichung.
- **Vier Planungshilfen** unter `/rechner/`: Größenfinder, Paneelstärken-Berater, Stromverbrauchsrechner, Kältetechnik-Berater, mit offenen Annahmen und ohne Preise.
- **Designsystem 3.1**, neue Navigation mit Mega-Menü, Startseite, acht Leistungsseiten, fünf Branchenseiten, Referenzen-Galerie mit Filter und Lightbox, acht Ratgeber-Artikel (vier neu).
- **Qualität gemessen (nach Korrekturrunde 5 vollständig wiederholt):** Lighthouse Desktop 100 auf allen 31 Seiten, Mobil 97 bis 99, Barrierefreiheit mindestens 100, Best Practices mindestens 100, SEO mindestens 100. 37 Unit-Tests und 76 Browser-Tests grün. Chrome 158.0: 33 von 33, Firefox 162.0: 33 von 33, WebKit 27.2: 33 von 33.
- **Sicherheit:** keine Zugangsdaten im Repository, interne Ordner nicht erreichbar, kein Fremdserver ohne Zutun des Besuchers, XSS-Tests bestanden, neue Content-Security-Policy.
- **Teamprüfung eingearbeitet:** Fotos ohne Rampe, WhatsApp-Schalter zentral (bleibt an, Merts Entscheidung), U-Werte ehrlich als Richtwerte, Prüfpunkte statt Normzusagen in neuen Texten, Größenfinder-Hinweis, 80 mm im Tiefkühlbereich als Sonderfall, Tabellen und 3D-Steuerung am Smartphone, 320 px, SEO-Längen und Rollen der Seiten, Kopf der Planungshilfen und der Kontaktseite (Abschnitt 16).
- **Offen:** Datenschutzerklärung gegen den Anfrageweg prüfen lassen (Rechtsberatung), unbelegte Bestandsaussagen (Abschnitt 13), echter Formulartest erst nach dem Merge, Safari auf Apple-Geräten ungeprüft.

## 2. Vorschau

| Was | Wie |
|---|---|
| Lokale Vorschau | im Projektordner `npm run serve`, dann `http://127.0.0.1:8377/` |
| Neu bauen | `npm run build` (bündelt den Konfigurator, erzeugt alle Seiten, prüft Links, Titles, H1, Bildmaße) |
| Tests | `npm test` (Unit), `npm run test:e2e` (Browser, rund 8 Minuten) |
| Screenshots | `docs/screens/` mit Übersicht in `docs/screens/README.md` |
| Öffentlicher Staging-Link | gibt es nicht. Nur mit Merts Ja (GitHub Pages zeigt nur `main`) |

## 3. Funktionsumfang

### Konfigurator
- **Arten:** Kühlzelle, Tiefkühlzelle, Kombizelle (ein Kühl- und ein Tiefkühlbereich), mehrzellige Anlage (zwei bis vier Zellen in einer Reihe), nur Sandwichpaneele (Bestellliste), Großprojekt als Link zur Anfrage.
- **Eingaben:** Außenmaße mit Komma oder Punkt, Plus/Minus und Schieberegler, Höhe aus den verfügbaren Paneelhöhen, Boden, Paneelstärke 80/100/120 mm oder offen, neun Drehtüren mit den bestehenden Aufpreisen, Schiebetür auf Anfrage, Türwand, Türposition, Anschlag, Kältetechnik (ohne, Huckepack, Monoblock, Split, Beratung), Aufstellort, Strom, Türöffnungen, Zubehör nach Merts Vorgabe (Streifenvorhang, Zusatzbeleuchtung, Temperaturüberwachung, Druckausgleichsventil, Regale), Lieferung.
- **Nach Vorgabe nicht enthalten:** keine Rampe, kein Anfahrschutz, keine Preise für Zubehör, Kältetechnik, Lieferung, Montage. Die Schritte des Konfigurators enthalten kein WhatsApp-Element, die mobile Kontaktleiste der Website (mit WhatsApp) erscheint aber auch auf dieser Seite.
- **Sonderfall 80 mm im Tiefkühlbereich (Korrekturrunde 5):** bleibt wählbar, mit Hinweis und Bestätigung „Bitte im Angebot prüfen lassen“. Ohne Bestätigung öffnet sich das Anfrageformular nicht. Preis und Rechenlogik unverändert.
- **Richtpreis:** dauerhaft sichtbare Preisleiste, Preisübersicht je Position mit „enthalten“ und „separat im Angebot“, netto und zusätzlich inklusive 19 % MwSt. Gekennzeichnet als Richtpreis für 100 mm Paneelstärke. Bei 80 und 120 mm bleibt die Berechnung gleich, mit Hinweis „Angebot nach Prüfung“ (Merts Nachtrag vom 11.12.).
- **Mehrere Zellen:** Summe der Einzelzellen als „Richtwert ohne Trennwand- und Verbindungsdetails“.
- **Paneel-Bestellliste:** Wand- und Dachpaneel, 40/60/80/100/120 mm, Länge und Stück je Position, Summe laufende Meter. Keine m² (Deckbreite nicht belegt), kein Preis.
- **Plausibilität:** Grenzen, Tür höher oder breiter als die Wand, Tiefkühlung immer mit Boden, Hinweis ab 12 m.
- **Zwischenspeicherung** im Browser (ohne Personendaten, ohne Preis), Zurücksetzen, **teilbarer Link** nur mit Konfigurationsparametern.

### 3D-Ansicht und Grundriss
- three.js, lokal gebündelt (rund 130 KB komprimiert), wird erst nach dem Laden der Seite nachgeladen. Geometrie folgt den Maßen, Paneelstöße, Tür mit Anschlag, Boden, Maßlinien, vier Kameras, Tür öffnen, Transparent, Schnitt, Explosion, mehrere Räume.
- Ohne WebGL oder bei Verlust des Kontexts: isometrische 2D-Darstellung, der Konfigurator bleibt voll bedienbar (eigener Test).
- Grundriss als SVG mit Maßen, Türposition und Öffnungsrichtung. Tür per Maus, Finger oder Pfeiltasten verschiebbar.
- Beides ist als Visualisierung gekennzeichnet, nicht als Fertigungszeichnung.

### Anfrage und PDF
- Anfrage über das unveränderte Formular (`formsubmit.co`, Empfänger `info@europaneel.de`), bisherige Feldnamen erhalten, neu: Konfigurationsnummer, Details, Preisübersicht, Paneel-Bestellliste, Link, Wunschtermin.
- Konfigurationsnummer `EP-JJMMTT-XXXXX`, entsteht im Browser. Danke-Seite zeigt sie an.
- PDF im Browser mit jsPDF: Logo, Nummer, Datum, 3D-Bild, Grundriss, alle Angaben, Richtpreis, Hinweise, Link. Ausdrücklich „unverbindliche Übersicht, kein Angebot“.
- Kein Datei-Upload (mit dem Formulardienst nicht sicher lösbar).

### Planungshilfen (P4)
- **Größenfinder** (`/rechner/kuehlzelle-groesse/`): aus Regalmetern (eine Wand, beide Wände, U-Form) oder Europaletten das Innenmaß und das Außenmaß berechnen, Übergabe der Maße an den Konfigurator. Reine Platzgeometrie, Beispielwerte gekennzeichnet. Direkt am Ergebnis und am Übergabe-Button steht: „Nur Platzgeometrie. Verdampfer, Stützen, Türschwenkbereich, Fluchtwege und Lasten nicht berücksichtigt. Vor Bestellung Aufmaß und Transportweg prüfen.“
- **Paneelstärken-Berater** (`/rechner/paneelstaerke/`): Solltemperatur und Umgebung eingeben, Einordnung nach den Richtwerten des Ratgebers, Vergleich 80/100/120 mm mit Wärmestrom je m². Außerhalb der Richtwerte keine Einordnung, sondern „Prüfung im Angebot“.
- **Stromverbrauchsrechner** (`/rechner/kuehlzelle-stromverbrauch/`): Teil 1 Wärmestrom durch die Hülle. Der U-Wert ist ein sichtbares, änderbares Feld, voreingestellt ist der Mittelwert der typischen Richtwerte je Stärke. Mit dem Annahmewert erscheint ein Schätzbereich, mit eigenem Wert (Datenblatt) eine genaue Rechnung, ausdrücklich kein Stromverbrauch. Teil 2 Stromkosten aus Leistungsaufnahme, Laufzeit und Strompreis des Besuchers. Keine Vorgabewerte für Aggregat und Strompreis.
- **Kältetechnik-Berater** (`/rechner/kaeltetechnik/`): vier Fragen, Tendenz zu steckerfertig (Huckepack, Monoblock) oder Split mit Gründen, Zielkonflikte werden benannt, die drei Bauformen werden erklärt. Kein Gerät, keine Leistung.
- Eingebunden in Mega-Menü, Mobilmenü, Fuß, Ratgeber-Übersicht, vier Ratgeber-Artikel und fünf Leistungsseiten. Startergebnis steht im HTML, auch ohne JavaScript. Nichts wird gespeichert oder übertragen.
- Fachliche Grundlage: Eingaben des Besuchers und typische Richtwerte, die als Annahme gekennzeichnet sind (kein Herstellerwert, im Projekt liegt kein Datenblatt). Hakan hat die Werkzeuge am 12.12.2026 gegengelesen, seine Rechenproben stimmen, seine Befunde sind umgesetzt.

### Seiten
- 36 Seiten aus dem Generator, 31 in der Sitemap. Startseite, Kühlzellen, Tiefkühlzellen, Kühlhausbau, Sandwichpaneele, Kühlhaustüren, Kälteaggregate, Planung und Montage, Branchen (Übersicht und vier Branchen), Referenzen, Ratgeber (Übersicht und acht Artikel), Planungshilfen (Übersicht und vier Werkzeuge), Unternehmen, Kontakt, Konfigurator, dazu Danke, 404 und die unveränderten Rechtstexte.
- Navigation: fester Kopf, Mega-Menü mit Fotos, Branchen-Menü, Konfigurator-Schaltfläche, klickbare Telefonnummer, Mobilmenü mit Fokusfalle, mobile Kontaktleiste erst nach dem ersten Bildschirm.
- Referenzen: 19 echte Fotos, Filter, Lightbox mit Tastatur und Wischgeste.

## 4. Preisabsicherung

- Lesbare Preisquelle nur lokal in `_build/private/` (nicht versioniert) und in der Sicherung. Online liegt der verschleierte Preiskern `assets/js/calc.js`. Die Oberfläche enthält keine Preise und ruft nur den Preiskern auf.
- `tests/e2e/preis-regression.test.mjs`: 62.374 Kombinationen (Typ, Boden, Maße, Höhe, Tür) gegen die bisherige Online-Logik (`tests/fixtures/calc-legacy.js`), **0 Abweichungen**.
- Zusätzlich: 240 Kombinationen über die Oberfläche, Referenzpreise über echte Bedienung, Unit-Tests des Preiskerns.
- Keine Preisformel in `docs/` oder `tests/` (das Repository ist öffentlich). Die Formel ist in den Kommentaren der privaten Quelle dokumentiert.
- Grenze: Der Preis entsteht im Browser. Eine Manipulation dort erzeugt höchstens eine Anfrage, nie ein Angebot. Europaneel prüft den Preis beim Angebot.

## 5. SEO

- Alle 22 bisherigen Adressen bleiben mit gleichem Pfad und Canonical erhalten, keine neue Weiterleitung nötig (`docs/SEO-301-MATRIX.md`).
- Je Seite: eigener Title und Description, genau eine H1, Canonical, Open Graph mit eigenem Vorschaubild, Brotkrumen, strukturierte Daten (LocalBusiness, WebSite, WebPage, BreadcrumbList, Service, Article, FAQPage, CollectionPage, AboutPage). Keine Bewertungen, keine Produkt- oder Preisangaben im Schema.
- Sitemap (alle 31 Adressen mit `lastmod` 12.12.2026), robots.txt (unverändert zur Live-Seite), `llms.txt` (listet keinen Pfad, den robots.txt für KI-Suche sperrt). Inhalte ohne JavaScript und ohne WebGL lesbar.
- Alle Titel höchstens 60 Zeichen, alle Beschreibungen höchstens 155 Zeichen (per Test begrenzt).
- Rollen der Seiten: Ratgeber erklärt, Rechner schätzt, Leistungsseite verkauft. Identische Sätze zwischen `/kaelteaggregate/` und dem Ratgeber „Monoblock oder Split?“ (19 nach eigener Zählung, 14 nach Deniz), zwischen Tür-Seite und Tür-Ratgeber (7) sowie zwischen Paneel-Ratgeber und Paneel-Berater sind aufgelöst. Es bleiben nur zwei bewusst gleiche Pflichtsätze.
- Übersichten: `docs/SEO-SEITEN.md`, `docs/SEO-KEYWORDS.md`. Keine Suchvolumina erfunden, keine Zusage zu Platzierungen.

## 6. Responsive und Browser

- Automatisch geprüft: 36 Seiten in drei Breiten (1440, 768, 390 px) auf Überlauf, fehlende Bilder, unsichtbare Elemente, Konsolenfehler. Seit Korrekturrunde 5 zusätzlich alle 36 Seiten bei 320 und 360 px, auch auf Inhalte, die ein Elternelement unsichtbar abschneidet. Konfigurator zusätzlich bei 1280 und 1920 px, Touch-Ziele mindestens 44 px.
- Smartphone: Vergleichstabellen unter 600 px als Karten (jede Spalte lesbar, kein Seitwärts-Wischen), 3D-Steuerleiste unter dem Bild mit Umbruch (390 px: zwei Zeilen, alle neun Schaltflächen erreichbar).
- Cross-Browser (`docs/CROSS-BROWSER.md`): Chrome 158.0: 33 von 33, Firefox 162.0: 33 von 33, WebKit 27.2: 33 von 33. Darunter 3D, PDF, Link, Anfrage-Dialog, die Planungshilfen und seit Korrekturrunde 5 die Mobil-Ansichten (Tabellenkarten, 3D-Steuerleiste, 320 px) sowie der Sonderfall 80 mm.
- Sichtprüfung der Screenshots: acht Fehler gefunden und behoben, vier davon aus der Teamprüfung (`docs/screens/README.md`).

## 7. Animationen

- Scroll-Reveal mit Sicherheitsnetz, gestaffelte Texte im Kopfbereich, Bild-Zoom beim Überfahren, Karten und Schaltflächen, Menü-Übergänge, Lesefortschritt im Ratgeber, weiche Überblendung zwischen Seiten, Zählanimation nur für die bestätigte Kennzahl „1.000+“, im Konfigurator Schrittwechsel, Fortschrittsbalken, Preisänderung, Grundriss-Einblendung.
- Nur CSS und ein kleines eigenes Skript, nur `transform` und `opacity`, keine Bibliothek, kein Fremdserver. GSAP wurde geprüft und nicht eingebunden (kein Bedarf, hätte die Seiten schwerer gemacht).
- `prefers-reduced-motion`: nichts wird versteckt, keine laufende Animation. Parallax und Lichtfleck nur am Desktop mit Maus.
- Belegt durch `tests/e2e/bewegung.test.mjs` (6 Tests).

## 8. Testergebnisse

| Prüfung | Ergebnis | Quelle |
|---|---|---|
| Unit-Tests | 37 von 37 | `npm test` |
| Browser-Tests | 76 von 76 | `npm run test:e2e` |
| davon Konfigurator | 29 Tests in der Datei: Preise, Bedienung, Tastatur, 3D, ohne WebGL, PDF, Speicherung, Link, Formular-Attrappe, Preisleiste, Paneeltabelle, neu: 3D-Steuerleiste bei 390, 360 und 320 px, Sonderfall 80 mm im Tiefkühlbereich | `tests/e2e/konfigurator.test.mjs` |
| davon Planungshilfen | 13 Unit-Tests (Rechenlogik, Kennzeichnung, keine Preise, U-Wert-Annahme) und 10 Browser-Tests (Bedienung, Übergabe an den Konfigurator, ohne JavaScript, 320 bis 1440 px, axe, Einbindung, neu: U-Wert-Feld, Hinweis am Größenfinder, vier Karten im ersten Bildschirm) | `tests/unit/tools.test.mjs`, `tests/e2e/planungshilfen.test.mjs` |
| davon Seiten | 10 Tests: 36 Seiten × 3 Breiten, alle internen Links, Galerie, Navigation, SEO, neu: 36 Seiten bei 320 und 360 px, Tabellen als Karten bei 320, 360 und 390 px, Titel- und Beschreibungslängen, `llms.txt` gegen `robots.txt`, Sitemap-Datum, alte Bildadressen, Kontaktfoto | `tests/e2e/seiten.test.mjs` |
| davon Bewegung | 6 Tests | `tests/e2e/bewegung.test.mjs` |
| davon Sicherheit | 9 Tests | `tests/e2e/sicherheit.test.mjs` |
| davon WhatsApp-Schalter | 4 Tests: Schalter an und aus, HTML, Meta, strukturierte Daten, `llms.txt`, alle Seiten im Browser | `tests/e2e/whatsapp.test.mjs` |
| Preisraster | 62.374 Kombinationen, 0 Cent Abweichung | `tests/e2e/preis-regression.test.mjs` |
| Barrierefreiheit (axe-core, WCAG 2.2 A/AA) | 0 Verstöße auf allen Seiten (Desktop und Mobil) und in allen Schritten und Dialogen des Konfigurators | beide Testdateien |
| Lighthouse, 31 Seiten (nach Korrekturrunde 5 neu gemessen) | Desktop Leistung 100, Mobil 97 bis 99, Barrierefreiheit mindestens 100, Best Practices mindestens 100, SEO mindestens 100 | `docs/LIGHTHOUSE.md` |
| Cross-Browser | Chrome 158.0: 33 von 33, Firefox 162.0: 33 von 33, WebKit 27.2: 33 von 33 | `docs/CROSS-BROWSER.md` |
| Build-Prüfung | keine Fehler (Links, doppelte Titles, H1, Bildmaße) | `npm run build` |

Lighthouse im Einzelnen (Messung vom 12.12.2026 nach Korrekturrunde 5): Konfigurator Desktop 100, Mobil 97 mit geladener 3D-Ansicht (der Wert schwankt je Lauf um einige Punkte). Alle anderen Seiten mobil 97 bis 99. Mobil unter 95: keine Seite. LCP mobil höchstens 2,6 s, CLS höchstens 0,008, TBT mobil höchstens 53 ms. Der frühere Tiefstwert (Mobil 87 im Konfigurator) und seine Behebung stehen in `docs/LIGHTHOUSE.md`. Das sind Laborwerte gegen die lokale Vorschau. Felddaten gibt es erst nach der Veröffentlichung.

## 9. Bewertungsmatrix (0 bis 100)

Stand nach Korrekturrunde 5. Eigene Einschätzung des Bauers. Wo es eine Messung gibt, folgt die Zahl der Messung. Ziel war 95, wo es sich objektiv belegen lässt.

**Unabhängige Bewertung zum Vergleich:** Die Teamprüfung vom 12.12.2026 (Stand `913dd54`, vor dieser Korrekturrunde) kam zu deutlich niedrigeren Werten als die erste Fassung dieser Matrix. Selin vergab Design 82, Bedienung 86, Mobil 76, Conversion 78. Jan meldete „nicht OK“ (WhatsApp, Auslandsangaben, Datenschutzerklärung), Hakan „teilweise belegt“, Deniz „kein harter SEO-Blocker“. Die erste Fassung war in Mobil und Fachlichkeit zu hoch angesetzt: Die Mobilmängel (Tabellen, 3D-Steuerleiste, 320 px) hatte der eigene Test nicht erfasst. Die Werte unten sind deshalb neu angesetzt. Sie liegen dort über Selins Werten, wo ihre Befunde behoben und per Test belegt sind, und sind dort gesenkt, wo ein Befund bestehen bleibt. Eine erneute unabhängige Bewertung steht aus.

| Bereich | Design | Bedienbarkeit | Funktion | Mobil | SEO | Performance | Conversion | Fachlichkeit | Sicherheit | Wartbarkeit |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Startseite | 88 | 93 | 96 | 92 | 96 | 97 | 86 | 90 | 93 | 92 |
| Leistungsseiten (8) | 86 | 93 | 96 | 92 | 96 | 98 | 86 | 84 | 93 | 92 |
| Branchenseiten (5) | 85 | 93 | 96 | 92 | 94 | 98 | 84 | 86 | 93 | 92 |
| Referenzen und Galerie | 86 | 94 | 96 | 93 | 90 | 99 | 82 | 80 | 93 | 92 |
| Ratgeber (8 Artikel) | 86 | 93 | 96 | 93 | 94 | 98 | 86 | 88 | 93 | 92 |
| Kontakt und Anfrageweg | 87 | 93 | 85 | 92 | 95 | 99 | 86 | 90 | 84 | 92 |
| Konfigurator gesamt | 90 | 92 | 96 | 92 | 95 | 96 | 90 | 90 | 90 | 90 |
| 3D-Ansicht und Grundriss | 88 | 91 | 93 | 90 | – | 90 | 88 | 88 | 93 | 88 |
| PDF-Export | 86 | 92 | 94 | 85 | – | 92 | 86 | 90 | 93 | 88 |
| Planungshilfen (4) | 88 | 93 | 95 | 93 | 94 | 98 | 86 | 88 | 93 | 92 |

Belege und Abzüge je Kategorie:

- **Design (85 bis 90):** einheitliches Designsystem, in Screenshots geprüft. Selin: 82. Seitdem behoben: leerer Kopf der Planungshilfen, Kontaktseite ohne Foto, Fotos mit Rampe. Abzug bleibt: Der Bestand an echten Fotos ist klein (19, zwei davon jetzt Zuschnitte), einige sind Handyaufnahmen. Kein Video, keine eigens gezeichneten Technikgrafiken außer den Maßlinien. Übersichts- und Hilfsseiten sind weniger eigenständig als Startseite und Konfigurator. Ob das Design gefällt, entscheidet Mert, das ist nicht messbar.
- **Bedienbarkeit (91 bis 94):** Tastaturbedienung, Fokus, Touch-Ziele und axe ohne Verstoß getestet. Selin: 86. Abzug: kein Test mit echten Nutzern und kein Test mit einem Screenreader, nur automatische Prüfung der Semantik. Die Kartenform der Tabellen verliert am Smartphone die Tabellenrollen.
- **Funktion (85 bis 96):** alle beschriebenen Funktionen automatisch getestet. Abzug Kontakt und Anfrage (85): Der echte Versand ist nur gegen eine Attrappe geprüft, weil keine Testanfrage an echte Empfänger gehen durfte. Abzug 3D: nur eine Reihe von Zellen, Aggregate schematisch.
- **Mobil (85 bis 93):** Selin: 76, wegen Tabellen ohne Wisch-Hinweis und abgeschnittener 3D-Steuerleiste. Deniz: Überlauf bei 320 px auf zwei Seiten. Alle drei Punkte sind behoben und bei 320, 360 und 390 px automatisch geprüft, in Chrome, Firefox und WebKit. Dabei wurde ein weiterer Fehler gefunden und behoben (abgeschnittener Kopfbereich bei 320 px). Abzug bleibt: keine echten Geräte, Safari auf iOS ungeprüft (PDF-Download, 3D auf Apple-Grafik), Bildrate der 3D-Ansicht auf schwachen Geräten nicht gemessen. Der Konfigurator ist am Smartphone durch die Leiste unter dem Bild etwas höher geworden.
- **SEO (90 bis 96):** Lighthouse SEO 100, Metadaten und Schema automatisch geprüft, Adressen geschützt, Titel- und Beschreibungslängen begrenzt, doppelte Sätze aufgelöst, `llms.txt` und `robots.txt` abgestimmt. Abzug: keine Daten aus der Search Console, keine Projektseiten mit Ort und Kunde bei den Referenzen (nicht freigegeben), zwei Ratgeber-Themen fehlen, Themen von Ratgeber und Rechner liegen weiter nah beieinander. Platzierungen lassen sich nicht zusagen.
- **Performance (90 bis 99):** Lighthouse Desktop 100, Mobil 97 bis 99. Abzug 3D: Labor rendert WebGL in Software. Feldwerte fehlen.
- **Conversion (82 bis 90):** Selin: 78. Konfigurator und Angebot von jeder Seite erreichbar, klare CTAs, Telefon klickbar, WhatsApp bleibt nach Merts Entscheidung. Abzug: Wirkung nicht messbar ohne Besucherdaten, keine Statistik aktiv, bei den Referenzen fehlen Kundenstimmen und Projektdaten (nicht erfunden), Wettbewerber führen prägnanter zum ersten Schritt.
- **Fachlichkeit (80 bis 90):** Hakan: „teilweise belegt“. Behoben: Quellenbehauptung bei den U-Werten entfernt, neue Texte ohne Normzusagen, Hinweise am Größenfinder, Sonderfall 80 mm. Abzug bleibt und ist gesenkt: Für die Paneelwerte liegt kein Datenblatt vor. Auf den Leistungsseiten stehen weiter unbelegte Bestandsaussagen, die nach Vorgabe nicht angefasst wurden (Auslandsgebiet, 14 Schiebetürformate am Lager, Normverweise, „Hersteller verlangen …“). Paneelstärke hat keine Preiswirkung, mehrzellige Anlagen ohne Trennwandlogik, Referenzen ohne Projektangaben.
- **Sicherheit (84 bis 93):** `docs/SICHERHEIT.md`, 9 Tests. Jan: Die Datenschutzerklärung bildet den Anfrageweg nicht ab (Formulardienst nicht genannt, reCAPTCHA erwähnt, aber nicht eingebunden), deshalb Kontakt und Anfrageweg 84. Weitere Abzüge: Captcha des Formulardienstes aus, E-Mail-Adresse im Formularziel lesbar, Content-Security-Policy nur als Meta-Element (kein `frame-ancestors`, kein HSTS, keine eigenen Header bei GitHub Pages), `npm audit` nicht ausgeführt. Konfigurator: Der Preis entsteht im Browser, abgesichert wird er nur durch die Angebotsprüfung bei Europaneel.
- **Wartbarkeit (88 bis 92):** Generator mit zentraler Konfiguration, Katalog des Konfigurators in einer Datei, ein Schalter für WhatsApp, Tests, Dokumentation. Abzug: dichter Code-Stil mit langen Zeilen, Preiskern muss nach einer Preisänderung lokal neu verschleiert werden, generiertes HTML ist eingecheckt.
- **Planungshilfen:** Rechenlogik vollständig getestet, von Hakan mit sechs Rechenproben bestätigt, Lighthouse und axe wie die übrigen Seiten. Abzug Fachlichkeit (88): Die Werkzeuge bleiben bewusst schmal, die U-Werte sind Annahmen ohne Datenblatt, der Stromverbrauchsrechner liefert ohne Aggregatdaten keinen Verbrauch, der Größenfinder rechnet nur Platzgeometrie. Abzug Conversion: Wirkung ohne Besucherdaten nicht messbar.

Unter 95 bleiben damit vor allem Punkte, die sich ohne Freigaben, Datenblätter, echte Geräte, Besucherdaten oder weitere Fotos nicht anheben lassen.

## 10. Änderungsübersicht

Gegenüber `a6dbd88`: 340 geänderte Dateien, davon 273 neu (darunter rund 190 Screenshots und Vorschaubilder), rund 21.700 neue und 3.000 entfernte Zeilen. Vollständige Liste: `git diff --stat a6dbd88`.

| Commit | Inhalt |
|---|---|
| `6be3881` | P0: Sicherung, gekapselter Preiskern, Preisregression, Testwerkzeuge |
| `4eb3065` | Konfigurator 2.0 (3D, Grundriss, mehrzellig, Paneel-Bestellliste, PDF, Anfrage), Designsystem 3.0, Startseite, Navigation |
| `7188226` | Richtpreis-Kennzeichnung 100 mm, Danke-Seite mit Konfigurationsnummer |
| `6121354`, `6947fcd` | Leistungsseiten, Branchen, Referenzen-Galerie, Ratgeber im Designsystem 3.1 |
| `bb23628` | SEO-Dokumentation, 301-Matrix |
| `d5045f8` | Lighthouse: Konfigurator mobil 87 auf 96, Messung aller Seiten |
| `16c3c9a` | Animationen geprüft und ergänzt, Tests |
| `66a539f` | Sicherheitsprüfung, Content-Security-Policy |
| `26d270c` | Cross-Browser Firefox und WebKit, Preisleiste am Smartphone |
| `7eda514` | Vorher/Nachher-Screenshots, Fehler aus der Sichtprüfung |
| `92d04ca` | Abschlussbericht, Deployment und Rollback |
| `ef3650f`, `913dd54` | P4: Planungshilfen mit Tests, Einbindung, Vorschaubilder, Messungen |
| `a26b972` | Korrekturrunde 5 (1): Fotos mit Rampe durch Zuschnitte ersetzt, alte Bildadressen bleiben erreichbar, WhatsApp-Schalter zentral |
| `36a8102` | Korrekturrunde 5 (2 bis 8): Richtwerte, Prüfpunkte statt Normzusagen, Größenfinder-Hinweis, Sonderfall 80 mm, Mobil, SEO, Kopf der Planungshilfen, Kontaktfoto |
| `c39557f` | Korrekturrunde 5 (9, 10): Sicherheits- und Rechtsdokumentation, Merge-Weg, 3D-Leiste ohne Layout-Verschiebung, Messungen, Screenshots, dieser Bericht |

Nach Bereichen:

| Bereich | Dateien |
|---|---|
| Planungshilfen | `_build/src/tools/` (`logik.js`, `ansicht.js`, `app.js`), gebündelt nach `assets/js/tools.js`, Seiten in `_build/pages/rechner.mjs` |
| Konfigurator-Quellen | `_build/src/konfigurator/` (`app.js`, `state.js`, `katalog.js`, `plan2d.js`, `scene3d.js`, `pdf.js`), gebündelt nach `assets/js/konfig/` |
| Preiskern | `assets/js/calc.js` (verschleiert, neu gekapselt, rechnet identisch), `assets/js/calc-ui.js` entfällt |
| Generator | `_build/build.mjs` (CSP, Prüfungen), `_build/lib.mjs` (Bausteine), `_build/bundle.mjs`, `_build/serve.mjs`, `_build/og.mjs`, `_build/site.config.mjs` |
| Seiten | alle Dateien in `_build/pages/`, daraus das eingecheckte HTML |
| Gestaltung | `assets/css/site.css`, `assets/css/calc.css`, `assets/js/main.js`, Icons |
| Bilder | 24 neue Bilddateien (Vorschaubilder je Seite, zusätzliche Größen). Zwei Fotos als Zuschnitt ohne Rampe (`kuehlzelle-drehtuer-ausschnitt`, `kuehlanlage-wandaggregate-halle`), die alten Bildadressen liefern den Zuschnitt |
| Tests | `tests/unit/` (3 Dateien), `tests/e2e/` (7 Dateien), `tests/tools/` (Lighthouse, Cross-Browser, Screenshots, SEO-Bericht, Textvergleich) |
| Dokumentation | `docs/` (siehe Abschnitt 11) |
| Unverändert | Impressum, AGB, Datenschutzerklärung (Texte), Formularziel, `CNAME`, alle bestehenden Adressen |

## 11. Dokumentation

| Datei | Inhalt |
|---|---|
| `docs/ABSCHLUSSBERICHT.md` | dieser Bericht |
| `docs/DEPLOYMENT-ROLLBACK.md` | Merge-Weg für den Manager, Prüfung danach, Rollback per Revert, Kurzfassung der 301-Matrix |
| `docs/ENTSCHEIDUNGEN.md` | alle eigenmächtigen Entscheidungen, laufend nummeriert |
| `docs/OFFENE-FRAGEN.md` | Fragen an Mert |
| `docs/SICHERHEIT.md` | Sicherheits- und Datenschutzprüfung, Grenzen der Meta-CSP, Spam-Schutz, Preisabsicherung |
| `docs/LIGHTHOUSE.md` | Messwerte aller Seiten, Befund und Behebung |
| `docs/CROSS-BROWSER.md` | Firefox, WebKit, Chrome |
| `docs/screens/README.md` | Vorher/Nachher-Screenshots |
| `docs/SEO-301-MATRIX.md`, `docs/SEO-SEITEN.md`, `docs/SEO-KEYWORDS.md` | Adressschutz, Metadaten je Seite, Begriffe |
| `docs/BESTAND.md`, `docs/WETTBEWERB.md`, `docs/PROJEKTPLAN.md` | Ausgangslage, Wettbewerb, Plan |
| `docs/RECHT-ANPASSUNGEN.md` | Datenfluss der Anfrage, Felder, Speicher, Empfänger zur Prüfung durch die Rechtsberatung (nichts am Rechtstext geändert) |
| `docs/FORTSCHRITT.md` | Stand und Befehle |
| `_build/README.md` | Aufbau des Generators |

## 12. Nicht umgesetzt oder nicht geprüft

| Punkt | Stand |
|---|---|
| Planungshilfen: fachliche Gegenprüfung | von Hakan am 12.12.2026 gegengelesen, Befunde umgesetzt. **Offen:** kein Datenblatt für die U-Werte, sie sind als Annahme gekennzeichnet |
| Stromverbrauch ohne Aggregatdaten | bewusst nicht geschätzt (keine belegten Annahmen zu Laufzeit, Leistungszahl, Türöffnungen, Ware). Der Rechner sagt das offen |
| Projektplaner für Großkunden | nicht umgesetzt. Großprojekte führen zur Anfrage |
| Echter Formularversand | **ungeprüft**, nur gegen Attrappe. Test nach Veröffentlichung mit Merts Ja |
| Bestätigungs-E-Mail an den Anfragenden | nicht umgesetzt (hängt am Formulardienst, Einstellung beim Inhaber des Postfachs) |
| Datei-Upload | bewusst nicht umgesetzt |
| Safari auf macOS und iOS, echte Android-Geräte, Edge gesondert | **ungeprüft** (WebKit-Motor unter Windows geprüft) |
| Screenreader-Test, Test mit echten Nutzern | **nicht durchgeführt** |
| Felddaten (Core Web Vitals, INP) | erst nach Veröffentlichung |
| Verhalten bei GitHub Pages (Ausschlüsse, Header, HTTPS) | erst nach Veröffentlichung prüfbar, Prüfliste in `docs/DEPLOYMENT-ROLLBACK.md` |
| WhatsApp | bleibt nach Merts Entscheidung vom 12.12.2026 an. In den Schritten des Konfigurators kein eigenes Element, die mobile Kontaktleiste erscheint dort wie auf allen Seiten |
| Datenschutzerklärung | **nicht angepasst** (Rechtstext). Sie nennt den Formulardienst nicht und erwähnt ein nicht eingebundenes reCAPTCHA. Beschreibung für die Rechtsberatung in `docs/RECHT-ANPASSUNGEN.md` |
| Unbelegte Bestandsaussagen (Auslandsgebiet, 14 Schiebetürformate, Normverweise) | **nach Vorgabe unverändert**, dokumentiert in `docs/OFFENE-FRAGEN.md` und Abschnitt 16 |
| Erneute unabhängige Prüfung nach Korrekturrunde 5 | **steht aus** (der Manager prüft vor dem Merge) |
| Ereignismessung | nur vorbereitet (lokale Liste), keine Übertragung, keine Mess-ID |
| Ratgeber „Selbstaufbau“ und „Reinigung und Wartung“ | nicht geschrieben, Frage an Mert |
| Eigene Seiten für Kombizelle, Kühlzelle ohne Aggregat, Kühllager, Bausatz | bewusst nicht angelegt |
| Fachliche Gegenprüfung der neuen Texte | durch Hakan am 12.12.2026 erfolgt (Konfigurator, Planungshilfen, acht Ratgeber, Leistungsseiten), Befunde umgesetzt, soweit vom Manager beauftragt |
| Preiswirkung der Paneelstärke, Preise für Zubehör, Paneele, Kältetechnik | keine Grundlage, überall „auf Anfrage“ |
| Video im Hero, 4K- und Ultrawide-Sichtprüfung | nicht umgesetzt bzw. nur bis 1920 px geprüft |
| `npm audit` | nicht ausgeführt |

## 13. Offene Punkte für Mert

Die Fragen stehen ausformuliert in `docs/OFFENE-FRAGEN.md`. Kurz:

1. Zu- oder Abschläge für 80 und 120 mm?
2. Mehrere Zellen: Summe als Richtwert zeigen oder nur „Preis auf Anfrage“?
3. Regale: Bezeichnung und Fotos der zwei Varianten.
4. Sandwichpaneele: Preise und Deckbreite für die Bestellliste?
5. WhatsApp: **beantwortet**, Nummer richtig, bleibt an.
6. Fotos mit Rampe: **beantwortet**, nur noch Zuschnitte ohne Rampe.
7. Datenschutzerklärung gegen den tatsächlichen Anfrageweg prüfen lassen (Formulardienst, reCAPTCHA-Passage, Speicherung im Browser).
8. Freigabe: **beantwortet („Ja merge“)**. Offen ist nur die angekündigte Testanfrage nach dem Merge.

Aus der Teamprüfung, nach Vorgabe nicht angefasst: Liefergebiet Österreich, Schweiz, Niederlande. „14 Schiebetürformate am Lager“. Normverweise im Bestand. Datenblatt für die Paneelwerte. Herkunft der Referenzfotos außer den sieben Praxisfotos.

## 14. Eigenmächtige Entscheidungen

Alle Entscheidungen stehen nummeriert in `docs/ENTSCHEIDUNGEN.md` (1 bis 57, davon 39 bis 57 aus der Korrekturrunde 5). Die wichtigsten:

- Preiskern gekapselt und neu verschleiert, Ergebnis identisch (0 Cent).
- Mehrere Zellen: Summe der Einzelzellen als Richtwert mit Hinweis.
- Regale als eine Auswahl ohne Varianten, bis Mert die Daten liefert.
- Paneel-Bestellliste ohne m² und ohne Preis.
- 3D mit three.js und PDF mit jsPDF, lokal gebündelt, gegen den Rat von zwei Team-Briefings (Master-Prompt hatte Vorrang).
- Zwischenspeicherung im Browser ohne Personendaten.
- Keine eigenen Seiten für nicht belegte Begriffe, keine Stadtseiten.
- Animationen ohne GSAP.
- Content-Security-Policy eingeführt.
- Captcha bleibt aus, kein Upload, keine Einwilligungs-Checkbox.
- Am Smartphone „Anfragen“ statt „Angebot anfordern“ im letzten Schritt.
- Paneel-Bestellliste unter 900 px als Karten.
- Neue Titelfotos für Referenzen und Ratgeber aus dem vorhandenen Bestand.
- Planungshilfen: fünf neue Adressen unter `/rechner/`, keine Vorgabewerte für Aggregat und Strompreis, keine Einordnung außerhalb der veröffentlichten Richtwerte, Kältetechnik nur als Tendenz, kein Projektplaner für Großkunden.
- Korrekturrunde 5: Zuschnitte statt Austausch der Fotos, Tabellen am Smartphone als Karten statt Wisch-Hinweis, 3D-Steuerleiste unter dem Bild, U-Wert als änderbares Feld mit dem Mittelwert der vorhandenen Spanne, Anfrage bei 80 mm im Tiefkühlbereich erst nach Bestätigung, doppelte Sätze jeweils auf der neuen Seite umformuliert, `llms.txt` ohne Konfigurator-Eintrag.

## 15. Deployment und Rollback

Vollständig in `docs/DEPLOYMENT-ROLLBACK.md`. Kurz: Mert hat am 12.12.2026 „Ja merge“ gesagt, der Manager mergt nach erneuter Prüfung. Zweig pushen, Pull Request gegen `main`, Merge als Merge-Commit (oder lokal mit `git merge --no-ff`), Prüfliste nach dem Merge, Rollback mit `git revert -m 1 <merge-commit>`. Sicherung des Live-Stands als Git-Bundle und Archiv mit Prüfsummen. Fable hat nichts gepusht.

## 16. Korrekturrunde 5: Befunde der Teamprüfung und Umsetzung

Grundlage: `KORREKTUR-RUNDE5.md` des Managers (12.12.2026) mit Nachtrag zu Merts Entscheidungen, dazu die vier Berichte unter `agents/{jan,hakan,selin,deniz}/europaneel-pruefung/ergebnis.md`. Umgesetzt wurde nur, was der Manager beauftragt hat. Die Preisformel ist unverändert (62.374 Kombinationen, 0 Cent Abweichung, SHA-256 von `assets/js/calc.js` weiter `614d5e55…faabfb`).

| Nr. | Befund | Umsetzung | Beleg |
|---|---|---|---|
| 1 | Zwei Fotos zeigen eine Rampe bzw. einen Fremdkarton (Selin 4, Deniz 2.2) | Beide Fotos nur noch als Zuschnitt ohne Rampe, auch in der Galerie. Originale unverändert in `_build/src-img/`, nicht ausgeliefert. Alte Bildadressen liefern den Zuschnitt | Sichtprüfung der Zuschnitte, Test „alte Bildadressen“, kein „Rampe“ im HTML |
| 1 | WhatsApp ohne belegte Nummer (alle vier) | Mert: Nummer richtig, bleibt an. Ein zentraler Schalter, beide Zustände getestet | `tests/e2e/whatsapp.test.mjs` (4 Tests) |
| 2 | U-Werte „aus Datenblättern mehrerer Hersteller“ ohne Beleg (Hakan 2, Jan) | Quellenbehauptung entfernt, „typische Richtwerte, kein Herstellerwert; maßgeblich ist das Datenblatt des gelieferten Paneels“. Stromrechner mit sichtbarem, änderbarem U-Wert und Schätzbereich. Zahlen unverändert | Unit- und Browser-Tests „Korrekturrunde 5: U-Wert …“ |
| 3 | Normen und Technikvorgaben als Zusage (Hakan 4, Jan, Deniz 2.6) | In neuen Texten als Prüfpunkte formuliert, ohne Normnummer. Live-identische Stellen unverändert (Liste unten) | `node tests/tools/textvergleich.mjs normen` |
| 4 | Größenfinder nur Platzgeometrie (Hakan 5) | Hinweis direkt am Ergebnis und am Übergabe-Button | Browser-Test, Desktop und Mobil |
| 5 | Tiefkühlung mit 80 mm wählbar (Hakan 6) | Sonderfall mit Hinweis und Bestätigung, Anfrage erst nach Bestätigung, Preis und Logik unverändert | Unit- und Browser-Test, alle drei Browser |
| 6a | Tabellen am Smartphone ohne Wisch-Hinweis (Selin 2) | Kartenform unter 600 px, auch die Ergebnistabelle des Paneelstärken-Beraters | Test bei 320, 360, 390 px über alle Seiten |
| 6b | 3D-Steuerleiste abgeschnitten (Selin 3) | Leiste unter dem Bild mit Umbruch, alle neun Schaltflächen erreichbar | Test bei 390, 360, 320 px, alle drei Browser |
| 6c | Überlauf bei 320 px (Deniz 2.1) | Schaltflächen mit Umbruch, Datentabelle gestapelt. Zusätzlich gefunden und behoben: abgeschnittener Kopfbereich auf `/kuehlzellen/` und einer Branchenseite | Test über alle 36 Seiten bei 320 und 360 px |
| 7 | Titel und Beschreibungen zu lang, `llms.txt` gegen `robots.txt`, Sitemap-Datum, Themenüberschneidung (Deniz 2.3 bis 2.5) | Vier Titel und zwei Beschreibungen gekürzt, `llms.txt` ohne Konfigurator-Eintrag, `lastmod` 12.12.2026, doppelte Sätze auf den neuen Seiten umformuliert. Keine Adresse geändert | SEO-Test, `textvergleich.mjs paare` |
| 8 | Kopf der Planungshilfen leer, Kontaktseite ohne Foto (Selin 6, 7) | Vier Werkzeug-Karten im ersten Bildschirm, Foto des Firmengeländes auf der Kontaktseite | Browser-Tests, Screenshots |
| 9 | Grenzen von Meta-CSP, Spam-Schutz, Preisabsicherung (Jan) | Nachtrag in `docs/SICHERHEIT.md`, Datenfluss in `docs/RECHT-ANPASSUNGEN.md` | Dokumentation |
| 10 | Alles neu prüfen | Unit, Browser (Chrome), Cross-Browser, Preisregression, Lighthouse aller Seiten, Screenshots | Abschnitt 8 |

### Bewusst nicht geändert (Vorgabe des Managers), nur dokumentiert

- **Rechtstexte:** Impressum, AGB, Datenschutzerklärung. Befund und Datenfluss in `docs/RECHT-ANPASSUNGEN.md`.
- **Liefergebiet** Österreich, Schweiz, Niederlande im Schema und auf `/`, `/kuehlzellen/`, `/kuehlzellen-montage/`, `/unternehmen/` (steht so live).
- **„9 Drehtür- und 14 Schiebetürformate am Lager in Bottrop“** auf `/kuehlhaustueren/` und `/kuehlzellen/` (steht so live). Im neuen Ratgeber „Kühlraumtür planen“ abgemildert.
- **Pferde-Emoji vor Seitentiteln:** kommt aus dem Prüfwerkzeug, in keinem `<title>` vorhanden (per Test abgesichert).
- **Captcha:** bleibt aus (Bestand).

### Norm- und Technikaussagen, die inhaltlich gleich auf der Live-Seite stehen und deshalb unverändert sind

Ermittelt mit `node tests/tools/textvergleich.mjs normen` (satzweiser Vergleich mit `origin/main`). Bei den mit * markierten Stellen wurde im Relaunch nur die Zeichensetzung geändert (Punkt statt Semikolon oder Gedankenstrich), die Aussage ist dieselbe.

| Seite | Aussage |
|---|---|
| `/tiefkuehlzellen/` | „Die DIN EN 378-1 sieht für Kühlräume über 10 m³ unter 0 °C eine Alarmeinrichtung vor.“ |
| `/tiefkuehlzellen/` | „Für Kühlräume gilt außerdem die DIN 8986 mit baulichen Sicherheitsanforderungen: Türen müssen sich jederzeit von innen öffnen lassen. Je nach Größe und Temperatur kommen Notruf- und Beleuchtungseinrichtungen hinzu.“ * |
| `/tiefkuehlzellen/` | „Hersteller verlangen bei Minustemperaturen deshalb Bodenelemente als Unterfrierschutz.“ * Der Folgesatz zur Unterfrierschutzheizung war schon vor dieser Runde von „kommt hinzu“ auf „kann hinzukommen, das prüfen wir im Angebot“ abgemildert |
| `/tiefkuehlzellen/` | TLMV: Tiefkühlware ständig bei −18 °C oder kälter (Text und FAQ) |
| `/ratgeber/kuehlzelle-planen/` | „Zu Gebäudewänden und Decke sehen Hersteller einen Abstand vor, zum Beispiel mindestens 50 mm bei Plus- und 100 mm bei Minustemperaturen.“ |
| `/ratgeber/kuehlzelle-planen/` | „Kühlraumtüren müssen sich nach DIN 8986 jederzeit von innen öffnen lassen.“ |
| `/ratgeber/kuehlzelle-planen/` | „Für Tiefkühlware verlangt die TLMV eine regelmäßige Überwachung der Lufttemperatur. Die DIN EN 378-1 sieht für Kühlräume über 10 m³ unter 0 °C eine Alarmeinrichtung vor, je nach Größe und Temperatur kommen nach DIN 8986 Notruf- und Beleuchtungseinrichtungen hinzu.“ * |
| `/ratgeber/paneelstaerke-kuehlzelle/` | Abstand „mindestens 50 mm bei Plus- und 100 mm bei Minustemperaturen“, Unterfrierschutz bei größeren Anlagen * |
| `/ratgeber/kuehlraum-bauen/` | „Die Tür muss sich nach DIN 8986 jederzeit von innen öffnen lassen.“ Arbeiten an Kältekreisläufen nach F-Gase-Verordnung nur durch zertifiziertes Fachpersonal * |
| `/kuehlhausbau/` | DIN 8986 (Öffnung von innen), Notruf, Beleuchtung und Alarmeinrichtungen je nach Größe, Unterfrierschutzheizung, F-Gase-Verordnung (EU) 2024/573 * |
| `/kuehlhaustueren/` | „Nach DIN 8986 müssen sich Kühlraumtüren jederzeit von innen öffnen lassen, auch wenn sie von außen verschlossen sind.“ * |
| `/kaelteaggregate/` | F-Gase-Verordnung (EU) 2024/573 mit den Fristen im Einzelnen |
| `/kuehlzellen/`, `/branchen/gastronomie/`, `/branchen/metzgerei/`, `/branchen/lebensmittelhandel-hofladen/` | Temperaturtabellen nach VO (EG) 853/2004, Tier-LMHV, TLMV, DIN 10508, Merkblatt LAVES, „Auszug ohne Gewähr“ |

Nicht in dieser Liste, weil im Relaunch neu auf der Seite und trotzdem unverändert gelassen: `/branchen/baeckerei-konditorei/` nennt „(TLMV)“ bei −18 °C. Es ist dieselbe gesetzliche Vorgabe, die live auf `/tiefkuehlzellen/` steht. Soll sie ohne Quelle stehen, ist das eine Zeile in `_build/pages/branchen.mjs`.

### In neuen Texten umformuliert

| Seite | Vorher | Jetzt |
|---|---|---|
| `/ratgeber/kuehlraumtuer-planen/` | „Nach DIN 8986 müssen sich Kühlraumtüren jederzeit von innen öffnen lassen …“ | ohne Normnummer, weitere Sicherheitseinrichtungen „je nach Anlage, Aufstellung und Hersteller zu prüfen; wir klären das im Angebot“ |
| `/ratgeber/kuehlraumtuer-planen/` | „neun Drehtürformate … und vierzehn Schiebetürformate“ ab Lager | Drehtüren in neun Formaten im Konfigurator, Schiebetüren auf Anfrage |
| `/ratgeber/kuehlzelle-fehler-vermeiden/` | „mindestens 50 mm bei Plus- und 100 mm bei Minustemperaturen“, „nach DIN 8986“ | Abstand „je nach Anlage, Aufstellung und Hersteller zu prüfen; wir klären das im Angebot“, ohne Normnummer |
| `/ratgeber/monoblock-oder-split/` | Fristen der F-Gase-Verordnung im Einzelnen | Kurzfassung mit Verweis auf `/kaelteaggregate/` |
| `/rechner/kuehlzelle-groesse/` | „Grundmaß 1,20 × 0,80 m nach DIN EN 13698-1“ | „Grundmaß 1,20 × 0,80 m“ |
| `/rechner/*`, `/sandwichpaneele/`, `/ratgeber/paneelstaerke-kuehlzelle/` | „Spannweiten aus technischen Datenblättern mehrerer Paneelhersteller“, „Richtwerte aus Herstellerangaben“ | „typische Richtwerte …, kein Herstellerwert; maßgeblich ist das Datenblatt des gelieferten Paneels“ |
