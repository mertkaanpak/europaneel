# Abschlussbericht Europaneel Relaunch 2026

Stand: 12.12.2026 (ergänzt um die Planungshilfen). Zweig `fable/konfigurator-2-20261211`, nur lokal. **Nichts ist veröffentlicht:** kein Push, kein Merge, keine Anfrage an echte Empfänger. Die Live-Seite steht unverändert auf `a6dbd88`. Freigabe nur durch Mert.

Dieser Bericht nennt nur als fertig, was getestet wurde. Ungeprüftes und Offenes steht in den Abschnitten 12 und 13.

## 1. Kurzfassung

- **Konfigurator 2.0** unter der bisherigen Adresse `/kalkulator.html`: fünf Schritte, Kühlzelle, Tiefkühlzelle, Kombizelle, mehrzellige Anlage bis vier Zellen, Paneel-Bestellliste, 3D-Ansicht, Grundriss mit verschiebbarer Tür, Live-Richtpreis, Zwischenspeicherung, teilbarer Link, PDF, Anfrage über das bestehende Formular.
- **Preise unverändert:** 62.374 Kombinationen gegen die bisherige Online-Logik geprüft, 0 Cent Abweichung.
- **Vier Planungshilfen** unter `/rechner/`: Größenfinder, Paneelstärken-Berater, Stromverbrauchsrechner, Kältetechnik-Berater, mit offenen Annahmen und ohne Preise.
- **Designsystem 3.1**, neue Navigation mit Mega-Menü, Startseite, acht Leistungsseiten, fünf Branchenseiten, Referenzen-Galerie mit Filter und Lightbox, acht Ratgeber-Artikel (vier neu).
- **Qualität gemessen:** Lighthouse Desktop 100 auf allen 31 Seiten, Mobil mindestens 94, Barrierefreiheit, Best Practices und SEO je 100. 35 Unit-Tests und 63 Browser-Tests grün. Firefox und WebKit je 29 von 29 Prüfungen.
- **Sicherheit:** keine Zugangsdaten im Repository, interne Ordner nicht erreichbar, kein Fremdserver ohne Zutun des Besuchers, XSS-Tests bestanden, neue Content-Security-Policy.
- **Offen:** Entscheidungen von Mert (Abschnitt 13), echter Formulartest erst nach Freigabe, Safari auf Apple-Geräten ungeprüft.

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
- **Nach Vorgabe nicht enthalten:** keine Rampe, kein Anfahrschutz, kein WhatsApp im Konfigurator, keine Preise für Zubehör, Kältetechnik, Lieferung, Montage.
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
- **Größenfinder** (`/rechner/kuehlzelle-groesse/`): aus Regalmetern (eine Wand, beide Wände, U-Form) oder Europaletten das Innenmaß und das Außenmaß berechnen, Übergabe der Maße an den Konfigurator. Reine Geometrie, Beispielwerte gekennzeichnet.
- **Paneelstärken-Berater** (`/rechner/paneelstaerke/`): Solltemperatur und Umgebung eingeben, Einordnung nach den Richtwerten des Ratgebers, Vergleich 80/100/120 mm mit Wärmestrom je m². Außerhalb der Richtwerte keine Einordnung, sondern „Prüfung im Angebot“.
- **Stromverbrauchsrechner** (`/rechner/kuehlzelle-stromverbrauch/`): Teil 1 Wärmestrom durch die Hülle als Spanne (Schätzwert, ausdrücklich kein Stromverbrauch), Teil 2 Stromkosten aus Leistungsaufnahme, Laufzeit und Strompreis des Besuchers. Keine Vorgabewerte für Aggregat und Strompreis. Annahmen und Grenzen stehen sichtbar auf der Seite.
- **Kältetechnik-Berater** (`/rechner/kaeltetechnik/`): vier Fragen, Tendenz zu steckerfertig (Huckepack, Monoblock) oder Split mit Gründen, Zielkonflikte werden benannt, die drei Bauformen werden erklärt. Kein Gerät, keine Leistung.
- Eingebunden in Mega-Menü, Mobilmenü, Fuß, Ratgeber-Übersicht, vier Ratgeber-Artikel und fünf Leistungsseiten. Startergebnis steht im HTML, auch ohne JavaScript. Nichts wird gespeichert oder übertragen.
- Fachliche Grundlage sind nur bereits veröffentlichte Richtwerte der Website. Eine Gegenprüfung durch Hakan oder Mert steht aus (Abschnitt 12).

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
- Sitemap, robots.txt, `llms.txt`. Inhalte ohne JavaScript und ohne WebGL lesbar.
- Übersichten: `docs/SEO-SEITEN.md`, `docs/SEO-KEYWORDS.md`. Keine Suchvolumina erfunden, keine Zusage zu Platzierungen.

## 6. Responsive und Browser

- Automatisch geprüft: 36 Seiten in drei Breiten (1440, 768, 390 px) auf Überlauf, fehlende Bilder, unsichtbare Elemente, Konsolenfehler. Konfigurator zusätzlich bei 320, 1280 und 1920 px, Touch-Ziele mindestens 44 px.
- Cross-Browser (`docs/CROSS-BROWSER.md`): Chrome 158, Firefox 162, WebKit 27.2 mit je 29 von 29 Prüfungen, darunter 3D, PDF, Link, Anfrage-Dialog und die Planungshilfen.
- Sichtprüfung der Screenshots: vier Fehler gefunden und behoben (`docs/screens/README.md`).

## 7. Animationen

- Scroll-Reveal mit Sicherheitsnetz, gestaffelte Texte im Kopfbereich, Bild-Zoom beim Überfahren, Karten und Schaltflächen, Menü-Übergänge, Lesefortschritt im Ratgeber, weiche Überblendung zwischen Seiten, Zählanimation nur für die bestätigte Kennzahl „1.000+“, im Konfigurator Schrittwechsel, Fortschrittsbalken, Preisänderung, Grundriss-Einblendung.
- Nur CSS und ein kleines eigenes Skript, nur `transform` und `opacity`, keine Bibliothek, kein Fremdserver. GSAP wurde geprüft und nicht eingebunden (kein Bedarf, hätte die Seiten schwerer gemacht).
- `prefers-reduced-motion`: nichts wird versteckt, keine laufende Animation. Parallax und Lichtfleck nur am Desktop mit Maus.
- Belegt durch `tests/e2e/bewegung.test.mjs` (6 Tests).

## 8. Testergebnisse

| Prüfung | Ergebnis | Quelle |
|---|---|---|
| Unit-Tests | 35 von 35 | `npm test` |
| Browser-Tests | 63 von 63 | `npm run test:e2e` |
| davon Konfigurator | 32 Tests: Preise, Bedienung, Tastatur, 3D, ohne WebGL, PDF, Speicherung, Link, Formular-Attrappe, Preisleiste, Paneeltabelle | `tests/e2e/konfigurator.test.mjs` |
| davon Planungshilfen | 12 Unit-Tests (Rechenlogik, Kennzeichnung, keine Preise) und 7 Browser-Tests (Bedienung, Übergabe an den Konfigurator, ohne JavaScript, 320 bis 1440 px, axe, Einbindung) | `tests/unit/tools.test.mjs`, `tests/e2e/planungshilfen.test.mjs` |
| davon Seiten | 8 Tests: 36 Seiten × 3 Breiten, alle internen Links, Galerie, Navigation, SEO | `tests/e2e/seiten.test.mjs` |
| davon Bewegung | 6 Tests | `tests/e2e/bewegung.test.mjs` |
| davon Sicherheit | 9 Tests | `tests/e2e/sicherheit.test.mjs` |
| Preisraster | 62.374 Kombinationen, 0 Cent Abweichung | `tests/e2e/preis-regression.test.mjs` |
| Barrierefreiheit (axe-core, WCAG 2.2 A/AA) | 0 Verstöße auf allen Seiten (Desktop und Mobil) und in allen Schritten und Dialogen des Konfigurators | beide Testdateien |
| Lighthouse, 31 Seiten | Desktop Leistung 100, Mobil 94 bis 99, Barrierefreiheit 100, Best Practices 100, SEO 100 | `docs/LIGHTHOUSE.md` |
| Cross-Browser | Chrome, Firefox, WebKit je 29 von 29 | `docs/CROSS-BROWSER.md` |
| Build-Prüfung | keine Fehler (Links, doppelte Titles, H1, Bildmaße) | `npm run build` |

Lighthouse im Einzelnen: Der niedrigste Wert der ersten Messung (Mobil 87) gehörte zum Konfigurator. Ursache und Behebung stehen in `docs/LIGHTHOUSE.md`. Jetzt: Konfigurator Desktop 100, Mobil 94 bis 96 je nach Lauf (drei Messläufe), mit geladener 3D-Ansicht. Alle anderen Seiten mobil 96 bis 99. LCP mobil höchstens 2,6 s, CLS höchstens 0,008, TBT höchstens 185 ms. Das sind Laborwerte gegen die lokale Vorschau. Felddaten gibt es erst nach der Veröffentlichung.

## 9. Bewertungsmatrix (0 bis 100)

Eigene Einschätzung des Bauers, keine unabhängige Prüfung. Wo es eine Messung gibt, folgt die Zahl der Messung. Abzüge sind unter der Tabelle begründet. Ziel war 95, wo es sich objektiv belegen lässt.

| Bereich | Design | Bedienbarkeit | Funktion | Mobil | SEO | Performance | Conversion | Fachlichkeit | Sicherheit | Wartbarkeit |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Startseite | 90 | 94 | 96 | 93 | 96 | 97 | 90 | 92 | 95 | 92 |
| Leistungsseiten (8) | 88 | 94 | 96 | 93 | 96 | 98 | 90 | 90 | 95 | 92 |
| Branchenseiten (5) | 87 | 94 | 96 | 93 | 94 | 98 | 88 | 88 | 95 | 92 |
| Referenzen und Galerie | 88 | 95 | 96 | 94 | 90 | 99 | 84 | 82 | 95 | 92 |
| Ratgeber (8 Artikel) | 88 | 94 | 96 | 94 | 93 | 98 | 88 | 88 | 95 | 92 |
| Kontakt und Anfrageweg | 88 | 93 | 85 | 93 | 95 | 99 | 88 | 92 | 90 | 92 |
| Konfigurator gesamt | 92 | 93 | 96 | 91 | 95 | 95 | 92 | 90 | 93 | 90 |
| 3D-Ansicht und Grundriss | 90 | 91 | 93 | 88 | – | 90 | 90 | 88 | 95 | 88 |
| PDF-Export | 88 | 92 | 94 | 85 | – | 92 | 88 | 90 | 95 | 88 |
| Planungshilfen (4) | 88 | 93 | 94 | 93 | 93 | 98 | 86 | 85 | 96 | 92 |

Belege und Abzüge je Kategorie:

- **Design (87 bis 92):** einheitliches Designsystem, in Screenshots geprüft. Abzug: Der Bestand an echten Fotos ist klein (19), einige sind Handyaufnahmen, zwei zeigen eine Rampe. Kein Video, keine eigens gezeichneten Technikgrafiken außer den Maßlinien. Ob das Design gefällt, entscheidet Mert, das ist nicht messbar.
- **Bedienbarkeit (91 bis 95):** Tastaturbedienung, Fokus, Touch-Ziele und axe ohne Verstoß getestet. Abzug: kein Test mit echten Nutzern und kein Test mit einem Screenreader, nur automatische Prüfung der Semantik.
- **Funktion (85 bis 96):** alle beschriebenen Funktionen automatisch getestet. Abzug Kontakt und Anfrage (85): Der echte Versand ist nur gegen eine Attrappe geprüft, weil keine Testanfrage an echte Empfänger gehen durfte. Abzug 3D: nur eine Reihe von Zellen, Aggregate schematisch.
- **Mobil (85 bis 94):** drei Breiten plus 320 px automatisch, Sichtprüfung. Abzug: keine echten Geräte, Safari auf iOS ungeprüft (PDF-Download, 3D auf Apple-Grafik), Bildrate der 3D-Ansicht auf schwachen Geräten nicht gemessen.
- **SEO (90 bis 96):** Lighthouse SEO 100, Metadaten und Schema automatisch geprüft, Adressen geschützt. Abzug: keine Daten aus der Search Console, keine Projektseiten mit Ort und Kunde bei den Referenzen (nicht freigegeben), zwei Ratgeber-Themen fehlen. Platzierungen lassen sich nicht zusagen.
- **Performance (90 bis 99):** Lighthouse Desktop 100, Mobil 94 bis 99. Abzug 3D: Labor rendert WebGL in Software. Feldwerte fehlen.
- **Conversion (84 bis 92):** Konfigurator und Angebot von jeder Seite erreichbar, klare CTAs, Telefon klickbar. Abzug: Wirkung nicht messbar ohne Besucherdaten, keine Statistik aktiv, bei den Referenzen fehlen Kundenstimmen und Projektdaten (nicht erfunden).
- **Fachlichkeit (82 bis 92):** nur belegte Aussagen, keine erfundenen Zahlen. Abzug: Die neuen Texte (vier Ratgeber, Leistungsseiten) sind nicht noch einmal von Hakan gegengelesen. Paneelstärke hat keine Preiswirkung, mehrzellige Anlagen ohne Trennwandlogik, Referenzen ohne Projektangaben.
- **Sicherheit (90 bis 95):** `docs/SICHERHEIT.md`, 9 Tests. Abzug: Captcha des Formulardienstes aus, E-Mail-Adresse im Formularziel lesbar, Antwort-Header bei GitHub Pages nicht steuerbar, `npm audit` nicht ausgeführt. Konfigurator: Preis entsteht im Browser (statisches Hosting, bewusst).
- **Wartbarkeit (88 bis 92):** Generator mit zentraler Konfiguration, Katalog des Konfigurators in einer Datei, Tests, Dokumentation. Abzug: dichter Code-Stil mit langen Zeilen, Preiskern muss nach einer Preisänderung lokal neu verschleiert werden, generiertes HTML ist eingecheckt.

- **Planungshilfen:** Rechenlogik vollständig getestet, Lighthouse und axe wie die übrigen Seiten. Abzug Fachlichkeit (85): Die Werkzeuge bleiben bewusst schmal, der Stromverbrauchsrechner liefert ohne Aggregatdaten keinen Verbrauch, die Regeln sind nicht von Hakan gegengelesen. Abzug Conversion: Wirkung ohne Besucherdaten nicht messbar.

Unter 95 bleiben damit vor allem Punkte, die sich ohne Freigaben, echte Geräte, Besucherdaten oder weitere Fotos nicht anheben lassen.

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
| danach | P4: Planungshilfen mit Tests, Einbindung, Vorschaubilder, neue Messungen (siehe `git log`) |

Nach Bereichen:

| Bereich | Dateien |
|---|---|
| Planungshilfen | `_build/src/tools/` (`logik.js`, `ansicht.js`, `app.js`), gebündelt nach `assets/js/tools.js`, Seiten in `_build/pages/rechner.mjs` |
| Konfigurator-Quellen | `_build/src/konfigurator/` (`app.js`, `state.js`, `katalog.js`, `plan2d.js`, `scene3d.js`, `pdf.js`), gebündelt nach `assets/js/konfig/` |
| Preiskern | `assets/js/calc.js` (verschleiert, neu gekapselt, rechnet identisch), `assets/js/calc-ui.js` entfällt |
| Generator | `_build/build.mjs` (CSP, Prüfungen), `_build/lib.mjs` (Bausteine), `_build/bundle.mjs`, `_build/serve.mjs`, `_build/og.mjs`, `_build/site.config.mjs` |
| Seiten | alle Dateien in `_build/pages/`, daraus das eingecheckte HTML |
| Gestaltung | `assets/css/site.css`, `assets/css/calc.css`, `assets/js/main.js`, Icons |
| Bilder | 24 neue Bilddateien (Vorschaubilder je Seite, zusätzliche Größen), eine Umbenennung (Rampe aus dem Dateinamen) |
| Tests | `tests/unit/` (3 Dateien), `tests/e2e/` (6 Dateien), `tests/tools/` (Lighthouse, Cross-Browser, Screenshots, SEO-Bericht) |
| Dokumentation | `docs/` (siehe Abschnitt 11) |
| Unverändert | Impressum, AGB, Datenschutzerklärung (Texte), Formularziel, `CNAME`, alle bestehenden Adressen |

## 11. Dokumentation

| Datei | Inhalt |
|---|---|
| `docs/ABSCHLUSSBERICHT.md` | dieser Bericht |
| `docs/DEPLOYMENT-ROLLBACK.md` | Veröffentlichung über Pull Request, Prüfung danach, Rollback per Revert, Kurzfassung der 301-Matrix |
| `docs/ENTSCHEIDUNGEN.md` | alle eigenmächtigen Entscheidungen, laufend nummeriert |
| `docs/OFFENE-FRAGEN.md` | Fragen an Mert |
| `docs/SICHERHEIT.md` | Sicherheits- und Datenschutzprüfung |
| `docs/LIGHTHOUSE.md` | Messwerte aller Seiten, Befund und Behebung |
| `docs/CROSS-BROWSER.md` | Firefox, WebKit, Chrome |
| `docs/screens/README.md` | Vorher/Nachher-Screenshots |
| `docs/SEO-301-MATRIX.md`, `docs/SEO-SEITEN.md`, `docs/SEO-KEYWORDS.md` | Adressschutz, Metadaten je Seite, Begriffe |
| `docs/BESTAND.md`, `docs/WETTBEWERB.md`, `docs/PROJEKTPLAN.md` | Ausgangslage, Wettbewerb, Plan |
| `docs/RECHT-ANPASSUNGEN.md` | möglicher Anpassungsbedarf an Rechtstexten (nichts geändert) |
| `docs/FORTSCHRITT.md` | Stand und Befehle |
| `_build/README.md` | Aufbau des Generators |

## 12. Nicht umgesetzt oder nicht geprüft

| Punkt | Stand |
|---|---|
| Planungshilfen: fachliche Gegenprüfung | umgesetzt und getestet, aber die Regeln und Texte sind **nicht von Hakan oder Mert gegengelesen**. Grundlage sind nur bereits veröffentlichte Richtwerte |
| Stromverbrauch ohne Aggregatdaten | bewusst nicht geschätzt (keine belegten Annahmen zu Laufzeit, Leistungszahl, Türöffnungen, Ware). Der Rechner sagt das offen |
| Projektplaner für Großkunden | nicht umgesetzt. Großprojekte führen zur Anfrage |
| Echter Formularversand | **ungeprüft**, nur gegen Attrappe. Test nach Veröffentlichung mit Merts Ja |
| Bestätigungs-E-Mail an den Anfragenden | nicht umgesetzt (hängt am Formulardienst, Einstellung beim Inhaber des Postfachs) |
| Datei-Upload | bewusst nicht umgesetzt |
| Safari auf macOS und iOS, echte Android-Geräte, Edge gesondert | **ungeprüft** (WebKit-Motor unter Windows geprüft) |
| Screenreader-Test, Test mit echten Nutzern | **nicht durchgeführt** |
| Felddaten (Core Web Vitals, INP) | erst nach Veröffentlichung |
| Verhalten bei GitHub Pages (Ausschlüsse, Header, HTTPS) | erst nach Veröffentlichung prüfbar, Prüfliste in `docs/DEPLOYMENT-ROLLBACK.md` |
| WhatsApp im Konfigurator | nach Vorgabe nicht gebaut. Auf den übrigen Seiten wie bisher vorhanden, abschaltbar |
| Ereignismessung | nur vorbereitet (lokale Liste), keine Übertragung, keine Mess-ID |
| Ratgeber „Selbstaufbau“ und „Reinigung und Wartung“ | nicht geschrieben, Frage an Mert |
| Eigene Seiten für Kombizelle, Kühlzelle ohne Aggregat, Kühllager, Bausatz | bewusst nicht angelegt |
| Fachliche Gegenprüfung der neuen Texte durch Hakan | steht aus |
| Preiswirkung der Paneelstärke, Preise für Zubehör, Paneele, Kältetechnik | keine Grundlage, überall „auf Anfrage“ |
| Video im Hero, 4K- und Ultrawide-Sichtprüfung | nicht umgesetzt bzw. nur bis 1920 px geprüft |
| `npm audit` | nicht ausgeführt |

## 13. Offene Punkte für Mert

Die Fragen stehen ausformuliert in `docs/OFFENE-FRAGEN.md`. Kurz:

1. Zu- oder Abschläge für 80 und 120 mm?
2. Mehrere Zellen: Summe als Richtwert zeigen oder nur „Preis auf Anfrage“?
3. Regale: Bezeichnung und Fotos der zwei Varianten.
4. Sandwichpaneele: Preise und Deckbreite für die Bestellliste?
5. WhatsApp auf der Website: an lassen oder abschalten?
6. Fotos mit Rampe: behalten, ersetzen oder zuschneiden?
7. Datenschutzerklärung um Zwischenspeicherung und neue Formularfelder ergänzen?
8. Freigabe für Push, Pull Request und eine angekündigte Testanfrage nach dem Merge.

## 14. Eigenmächtige Entscheidungen

Alle Entscheidungen stehen nummeriert in `docs/ENTSCHEIDUNGEN.md` (1 bis 38). Die wichtigsten:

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

## 15. Deployment und Rollback

Vollständig in `docs/DEPLOYMENT-ROLLBACK.md`. Kurz: Zweig pushen und Pull Request gegen `main` nur mit Merts Ja, Merge als Merge-Commit, Prüfliste nach dem Merge, Rollback mit `git revert -m 1 <merge-commit>`. Sicherung des Live-Stands als Git-Bundle und Archiv mit Prüfsummen.
