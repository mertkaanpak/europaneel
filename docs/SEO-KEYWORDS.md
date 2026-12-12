# SEO-KEYWORDS europaneel.de: Themen- und Intent-Matrix

Stand: 11.12.2026. Grundlage: der Seitenbestand aus `docs/BESTAND.md` und die Firmenfakten aus dem Faktenblatt (Abschnitt Europaneel).

Wichtig:

- Dieses Dokument enthält **keine Suchvolumina und keine Positionen**. Dafür liegen im Projekt keine Daten vor. Die Reihenfolge ist eine fachliche Einschätzung, keine Messung. Vor der Umsetzung sollte Mert die Search Console prüfen (Bericht „Leistung": Welche Suchanfragen bringen heute schon Aufrufe?).
- Bestehende URLs bleiben unverändert. Empfehlungen zu vorhandenen Seiten betreffen nur Title, H1, Abschnitte und Links.
- Neue Seiten nur für Leistungen, die belegt angeboten werden. Keine erfundenen Zahlen, Kunden, Bewertungen oder Orte.
- Titles sind Richtungen, kein fertiger Wortlaut. Länge beim Ausformulieren prüfen (Build warnt über 65 Zeichen).

Intent-Kürzel: **I** = informational (will verstehen), **K** = kommerziell (vergleicht Anbieter und Lösungen), **T** = transaktional (will anfragen oder Preis sehen), **L** = lokal.

## 1. Belegte Fakten, auf die sich Texte stützen dürfen

| Fakt | Quelle |
|---|---|
| Firmensitz Bottrop, Am Rhein-Herne-Kanal 10; Lager und Werkstatt dort; Selbstabholung möglich | Faktenblatt, Seite |
| Montage überall in Deutschland; auf der Seite zusätzlich Österreich, Schweiz, Niederlande genannt | Faktenblatt, Seite |
| Lieferung und Montage „in der Regel innerhalb von 1–2 Wochen" (keine Garantie) | Faktenblatt |
| „Übliche Zellen meist an einem Tag montiert, je nach Größe" | Faktenblatt |
| „seit 2009" und „1.000+ montierte Kühlzellen" | Faktenblatt (Entscheidung 25.11.2026: einheitlich „seit 2009") |
| Zehn bestätigte Beispielstädte: Essen, Duisburg, Dortmund, Bochum, Gelsenkirchen, Düsseldorf, Köln, Frankfurt, Stuttgart, München | Faktenblatt |
| Kunden: Gewerbe, „eigentlich alle" Branchen, u. a. Gastronomie, Metzgerei, Bäckerei, Handel/Lebensmittel, Hofladen | Faktenblatt |
| Keine Miete, keine Gebrauchtzellen | Faktenblatt |
| Zu Privatkunden: neutral formulieren | Faktenblatt |
| Kalkulator: Richtpreis für Paneele und Tür; Aggregat, Lieferung, Montage separat; Tiefkühlung immer mit Boden | Seite |
| Türen ab Lager: 9 Drehtür- und 14 Schiebetürformate, Anschlag links/rechts, mit/ohne Schwelle | Seite |
| Aggregate in den Bauformen Huckepack, Monoblock, Split | Seite |

Nicht belegt und deshalb vor der Verwendung bei Mert zu erfragen: welche Paneelstärken am Lager liegen, ob Rampen, Regale, Streifenvorhänge, Beleuchtung und Türschließer geliefert werden und in welcher Ausführung, Hersteller und Leistungsdaten der Aggregate, Wartungsleistungen, Projektdaten zu den Referenzfotos.

## 2. Matrix: Angebot und Produkt

| Thema | Intent | Zielseite heute | Empfehlung |
|---|---|---|---|
| Kühlzelle nach Maß | K, T | `/kuehlzellen/` | Title-Richtung beibehalten („Kühlzellen nach Maß …"). H1 beibehalten. Abschnitt zu Ausstattung und Zubehör ergänzen, sobald belegt. Links: Kalkulator, Tiefkühlzellen, Türen, Aggregate, Kosten-Ratgeber (alle vorhanden). |
| Kühlzelle kaufen | T | `/kuehlzellen/` (nur ein H2) | Keine eigene Seite, sonst entsteht eine Doppelung zu „nach Maß". Stattdessen „kaufen" in die Description und in den Abschnitt „Kühlzelle kaufen: So läuft es ab" stärker einarbeiten (was wird geliefert, was kostet extra, Lieferzeit in der Regel 1–2 Wochen, Abholung in Bottrop). Links von Kalkulator und Kosten-Ratgeber mit Linktext „Kühlzelle kaufen". |
| Kühlzelle Preis / Kosten | I, K | `/ratgeber/kuehlzelle-kosten/` | Title-Richtung beibehalten („Was kostet eine Kühlzelle? …"). Keine Preislisten in den Text; der Weg zum Preis bleibt der Konfigurator. Link zum neuen Stromverbrauch-Artikel, sobald vorhanden. |
| Kühlzelle Konfigurator / Kalkulator / Preis berechnen | T | `/kalkulator.html` | URL bleibt. Title-Richtung: beide Begriffe tragen, zum Beispiel „Kühlzellen-Konfigurator: Preis online berechnen". H1-Richtung: „Kühlzellen-Konfigurator" mit „Kalkulator" im Vorspann oder umgekehrt. Kurzer Erklärtext unter dem Werkzeug (was ist enthalten, was nicht). Laut `CHANGELOG.md` war die Title-Änderung bis zum Blick in die Search Console zurückgestellt: erst prüfen, dann ändern. |
| Tiefkühlzelle | K, T | `/tiefkuehlzellen/` | Title-Richtung beibehalten. H1 ist sehr kurz („Tiefkühlzellen nach Maß"): um den Einsatz ergänzen (Gewerbe, Gastronomie). Links zur neuen Kombi-Seite und zum Stromverbrauch-Artikel. |
| Kombizelle (Kühl- und Tiefkühlzelle kombiniert) | K, T | fehlt | Neue Leistungsseite sinnvoll, weil die Kombination auf drei Seiten schon als möglich beschrieben ist. Title-Richtung: „Kombizelle: Kühl- und Tiefkühlzelle kombiniert". H1-Richtung: „Kühl- und Tiefkühlzelle als Kombination". Inhalt nur Belegtes: getrennte Zellen oder mehrzellige Anlage mit gemeinsamer Wand, Türanordnung, zwei Aggregate, Boden im Tiefkühlteil. Links von `/tiefkuehlzellen/`, `/kuehlzellen/`, Gastronomie, Bäckerei, Handel; zurück zu Kalkulator und Kontakt (`?projekt=`). Vorher mit Mert klären, ob er den Begriff „Kombizelle" führt. |
| Kühlzelle ohne Aggregat | K, T | fehlt | Neue Seite oder deutlicher Abschnitt auf `/kuehlzellen/`. Belegt ist: Zelle (Paneele, Boden, Tür) ohne Kältetechnik anfragbar, Aggregat separat, Abholung möglich. Title-Richtung: „Kühlzelle ohne Aggregat: Zelle und Tür einzeln". H1-Richtung: „Kühlzelle ohne Aggregat". Ehrlich erklären, was der Kunde selbst klären muss (Auslegung, Elektroanschluss, bei Split Fachpersonal). Links: Kälteaggregate, Kalkulator, Ratgeber „Monoblock oder Split". |
| Kühlhausbau | K, T | `/kuehlhausbau/` | Title-Richtung beibehalten („Kühlhausbau: Kühlhäuser planen & bauen lassen"). H1 entlasten: „Kühlhausbau" in den Mittelpunkt, Kühllager in einen eigenen Abschnitt oder auf eine eigene Seite. |
| Kühllager | K | `/kuehlhausbau/` (in der H1) | Zunächst eigener H2-Abschnitt auf `/kuehlhausbau/` mit Sprungmarke („Kühllager in bestehenden Hallen": Schiebetüren, Auffahrrampen, Bodenlasten, Zonen). Eigene Seite erst, wenn Mert Projektdaten oder Fotos zu Kühllagern liefert; sonst wird sie zu dünn. Links von Branchen-Übersicht (Logistik & Lager) und Referenzen. |
| Kühlraum bauen (lassen), Kühlraumbau | K, I | Startseite (Title „Kühlraumbau bundesweit"), `/ratgeber/kuehlraum-bauen/` | Startseite: „Kühlraumbau" auch in einen H2 oder den Vorspann nehmen, damit Title und Inhalt zusammenpassen. Ratgeber bleibt die Seite für die Wissensfrage. Keine zusätzliche Seite, sonst konkurrieren drei Seiten. |
| Kühlraumtür, Kühlhaustür, Kühlzellentür | K, T | `/kuehlhaustueren/` | Title und H1 seit 25.11.2026 angepasst; beobachten, nicht erneut ändern. Ergänzen, sobald belegt: Türschließer, Streifenvorhang als lieferbares Zubehör. Links zum neuen Türplanungs-Artikel. |
| Kühlhauspaneele, Kühlraumpaneele, Sandwichpaneele | K, T | `/sandwichpaneele/` | Title und H1 seit 25.11.2026 angepasst; beobachten. „Kühlhauspaneele" steht bisher nur im Vorspann und in einem H2: reicht. Ergänzen, sobald belegt: welche Stärken am Lager liegen. |
| Kälteaggregat für Kühlzelle | K | `/kaelteaggregate/` | Title-Richtung beibehalten. Vergleichstabelle bleibt; ausführlicher Vergleich in den neuen Ratgeber-Artikel auslagern und verlinken. |
| Kühlzellen-Montage | K, T | `/kuehlzellen-montage/` | Title-Richtung beibehalten. Description ist die kürzeste der Seite: um „in der Regel innerhalb von 1–2 Wochen" ergänzen. Link zum neuen Selbstaufbau-Artikel. |
| Zubehör: Rampe, Regale, Streifenvorhang, Beleuchtung, Türschließer | K, T | fehlt (nur Erwähnungen) | Erst Fakten bei Mert einholen. Dann ein Abschnitt „Ausstattung und Zubehör" auf `/kuehlzellen/` und passende Optionen im Konfigurator. Keine eigene Seite ohne belegtes Sortiment. |
| Referenzen, Projekte | K | `/referenzen/` | Title-Richtung beibehalten. Je Foto kurze Projektangaben ergänzen (Branche, Zellenart, Türart), sobald Mert sie liefert. Links von allen Branchenseiten bestehen. |
| Kühlzelle mieten, gebraucht | T | `/branchen/` (FAQ „Miete, gebraucht und Privatkunden") | Kein Ausbau. Die klare Antwort „bieten wir nicht an" genügt. Keine Seite für Leistungen, die es nicht gibt. |

## 3. Matrix: Branchen

| Thema | Intent | Zielseite heute | Empfehlung |
|---|---|---|---|
| Kühlzelle Gastronomie, Hotel, Catering | K | `/branchen/gastronomie/` | Title-Richtung beibehalten. „Restaurant" in einen H2 und die Description nehmen (steht bisher nur im Fließtext und in einer FAQ). Keine eigene Restaurant-Seite: gleiche Anforderungen, Doppelung. Mehr eingehende Links aus Ratgeber-Artikeln (bisher nur 3 Seiten). |
| Kühlzelle Metzgerei, Fleischerei | K | `/branchen/metzgerei/` | Title sagt „Kühlzelle", H1 „Kühlräume": so lassen, beide Begriffe sind abgedeckt. Eingehende Links erhöhen (bisher 3 Seiten): aus Paneelstärke-Artikel und neuem Reinigungs-Artikel. |
| Kühlzelle Bäckerei, Konditorei | K | `/branchen/baeckerei-konditorei/` | Beibehalten. Link zur neuen Kombi-Seite (Tiefkühlung für Teiglinge plus Pluskühlung). |
| Kühlzelle Lebensmittelhandel, Hofladen | K | `/branchen/lebensmittelhandel-hofladen/` | Beibehalten. Link zur neuen Kombi-Seite und zum Stromverbrauch-Artikel (Türöffnungen). |
| Weitere Branchen (Produktion, Logistik, Pharma, Großküche) | K | `/branchen/` (nur Abschnitte) | Keine neuen Branchenseiten ohne echte Projekte oder Fotos. Abschnitte bleiben. |
| Branchen-Übersicht | K | `/branchen/` | Beibehalten. Wortgleiche Sätze zwischen den Branchenseiten beim nächsten Durchgang umformulieren. |

## 4. Matrix: Ratgeber

| Thema | Intent | Zielseite heute | Empfehlung |
|---|---|---|---|
| Was kostet eine Kühlzelle | I, K | `/ratgeber/kuehlzelle-kosten/` | Vorhanden, siehe oben. |
| Paneelstärke Kühlzelle | I | `/ratgeber/paneelstaerke-kuehlzelle/` | Vorhanden. Schnittbild oder Foto ergänzen. |
| Kühlzelle planen | I | `/ratgeber/kuehlzelle-planen/` | Vorhanden. Der Abschnitt zur Tür verlinkt künftig auf den Türplanungs-Artikel. |
| Kühlraum bauen | I | `/ratgeber/kuehlraum-bauen/` | Vorhanden. Der Abschnitt „Selbst bauen?" verlinkt künftig auf den Selbstaufbau-Artikel. |
| Stromverbrauch Kühlzelle | I | fehlt (ein Absatz im Kosten-Artikel) | Neuer Artikel. Title-Richtung: „Stromverbrauch einer Kühlzelle: wovon er abhängt". H1-Richtung: „Wie viel Strom braucht eine Kühlzelle?". Nur Einflussgrößen und Rechenweg (Dämmung, Temperaturdifferenz, Türöffnungen, Aufstellort), keine erfundenen Verbrauchswerte; Zahlen nur mit Quelle. Links: Paneelstärke, Kälteaggregate, Türen, Kosten. |
| Monoblock oder Split (auch Huckepack) | I, K | fehlt (Tabelle auf `/kaelteaggregate/`) | Neuer Artikel. Title-Richtung: „Monoblock oder Split: welches Kälteaggregat für die Kühlzelle?". H1-Richtung: „Monoblock, Huckepack oder Split?". Inhalt aus der vorhandenen Tabelle vertiefen (Abwärme, Installation, F-Gase-Verordnung). Links: Kälteaggregate, Planen, „Kühlzelle ohne Aggregat". |
| Kühlzelle selbst aufbauen | I, K | fehlt (ein Absatz in „Kühlraum bauen") | Neuer Artikel, weil Abholung und Lieferung ohne Montage belegt angeboten werden. Title-Richtung: „Kühlzelle selbst aufbauen: was geht, was nicht". H1-Richtung: „Kühlzelle selbst aufbauen". Grenzen klar nennen (Kältekreis bei Split nur zertifiziertes Fachpersonal, Elektroanschluss durch Elektrofachkraft, Tür von innen zu öffnen). Vorher mit Mert klären, ob er Selbstaufbau unterstützen will. Links: Montage, Sandwichpaneele, Türen. |
| Kühlraumtür planen | I | fehlt (Abschnitte in zwei Seiten) | Neuer Artikel. Title-Richtung: „Kühlraumtür planen: Drehtür oder Schiebetür, Breite, Anschlag". H1-Richtung: „Die richtige Tür für die Kühlzelle". Inhalt: Durchgangsbreite nach Transportmittel, Anschlag, Schwelle, Platz vor und neben der Tür, Tiefkühltür. Links: `/kuehlhaustueren/` (Lagerliste), Konfigurator, Planen. |
| Kühlzelle reinigen und warten | I | fehlt | Neuer Artikel nur mit belegbaren Aussagen (reinigungsfreundliche Flächen, Dichtungen, Abtauung, Betreiberpflichten nach HACCP). Title-Richtung: „Kühlzelle reinigen und warten". Keine Wartungsleistung versprechen, solange Mert sie nicht bestätigt. Links: Sandwichpaneele, Metzgerei, Kälteaggregate. |
| Häufige Fehler bei der Kühlzelle | I | fehlt | Neuer Artikel als Bündel der vorhandenen Hinweise. Title-Richtung: „Kühlzelle planen: häufige Fehler vermeiden". H1-Richtung: „Die häufigsten Fehler bei Planung und Kauf einer Kühlzelle". Themen aus dem Bestand: zu dünne Paneele, fehlender Boden bei Tiefkühlung, Abwärme im Aufstellraum, zu schmale Tür, Einbringweg, Wandabstand. Links zu jedem Fachartikel und zum Konfigurator. |
| Kühlzelle, Kühlraum, Kühlhaus: Unterschied | I | verteilt (`/kuehlzellen/`, `/ratgeber/kuehlraum-bauen/`, Glossar) | Kein neuer Artikel. Eine Stelle zur Hauptantwort machen (Glossar in `/ratgeber/`), die anderen kürzen und dorthin verlinken. |
| Ratgeber-Übersicht | I | `/ratgeber/` | Bleibt. Neue Artikel dort eintragen; die wichtigsten zwei bis drei zusätzlich im Footer oder Mega-Menü verlinken. |

## 5. Matrix: regional

Grundsatz aus dem Faktenblatt: Firmensitz Bottrop, Montage bundesweit. Keine Stadtseiten ohne echte Projekte. Die meisten Kunden kommen aus dem Umkreis von Bottrop; das ist eine interne Angabe und wird auf der Seite nicht als Schwerpunkt behauptet.

| Thema | Intent | Zielseite heute | Empfehlung |
|---|---|---|---|
| Kühlzellen / Kühlraumbau Bottrop | L, K | `/unternehmen/`, `/kontakt.html`, Standortblock der Startseite | Reicht als Verankerung: Adresse, Lager, Werkstatt, Abholung, Karte. Title von `/unternehmen/` trägt „Kühlraumbau in Bottrop". Keine eigene Bottrop-Landingpage nötig. Wichtiger ist ein gepflegtes Google-Unternehmensprofil (bei Mert erfragen und als `sameAs` eintragen). |
| Ruhrgebiet | L, K | nur Footer („Firmensitz Bottrop · Ruhrgebiet, Nordrhein-Westfalen") | Keine eigene Seite. Auf `/unternehmen/` einen Satz zur Lage und zur Abholung ergänzen. Die fünf bestätigten Ruhrgebietsstädte stehen schon in FAQ und Schema. |
| NRW | L, K | nur Footer und `addressRegion` im Schema | Keine eigene Seite. Keine Aussage „Schwerpunkt NRW". |
| Bundesweit, deutschlandweit | K | Startseite (Title), `/kuehlzellen-montage/` (Title) | Beibehalten. Belegte Aussagen nutzen: Montage überall in Deutschland, in der Regel 1–2 Wochen. |
| Einzelne Städte (zehn bestätigte) | L | FAQ und `areaServed` | So lassen. Stadtseiten erst, wenn es je Stadt ein echtes Projekt mit Foto und Freigabe gibt; dann besser als Referenz mit Ortsangabe statt als reine Stadtseite. |
| Österreich, Schweiz, Niederlande | K | FAQ, Montageseite, Schema | So lassen. Keine Länderseiten. |
| Abholung Bottrop (Paneele, Türen) | L, T | `/sandwichpaneele/`, `/kuehlhaustueren/`, Kalkulator-Anfrage („Selbstabholung in Bottrop") | In den Descriptions der beiden Seiten steht „ab Lager Bottrop" bereits. Auf `/kontakt.html` einen kurzen Hinweis „Abholung nach Terminvereinbarung" beibehalten. |

## 6. Vorgeschlagene Reihenfolge

Fachliche Einschätzung ohne Messdaten; die Search Console kann die Reihenfolge ändern.

1. Bestehende Seiten schärfen: Konfigurator-Begriff auf `/kalkulator.html`, „kaufen" auf `/kuehlzellen/`, „Restaurant" auf der Gastronomie-Seite, Description der Montageseite, „Kühlraumbau" im Inhalt der Startseite.
2. Zwei Angebotsseiten für belegte Leistungen: Kombination Kühl-/Tiefkühlzelle und Kühlzelle ohne Aggregat (jeweils nach Rückfrage bei Mert zum Wortlaut).
3. Ratgeber in dieser Folge: Monoblock oder Split, Stromverbrauch, Türplanung, häufige Fehler, Selbstaufbau, Reinigung und Wartung.
4. Kühllager als eigener Abschnitt auf `/kuehlhausbau/`; eigene Seite erst mit Projektdaten.
5. Zubehör erst nach Faktenklärung.

## 7. Regeln für neue Seiten

- URL-Form wie die bestehenden Leistungs- und Ratgeberseiten: Ordner mit Schrägstrich, Kleinbuchstaben, Umlaute ausgeschrieben (zum Beispiel `/ratgeber/kuehlzelle-stromverbrauch/`). Die URL muss von Anfang an stimmen, weil das Hosting keine 301 kann.
- Jede neue Seite braucht mindestens drei eingehende Links aus Inhaltsbereichen (Build-Hinweis), einen eigenen Title und eine eigene Description (Build-Fehler bei Doppelung) und genau eine H1.
- Jede neue Seite führt zu Konfigurator und Projektanfrage (CTA-System) und nutzt bei der Anfrage den passenden Parameter `?projekt=`.
- Pro Thema eine Hauptseite. Wenn zwei Seiten dieselbe Frage beantworten, wird eine gekürzt und verlinkt auf die andere.
- Kein Rankingversprechen, weder auf der Seite noch gegenüber Mert.

## 8. Umsetzungsstand im Relaunch 3.1 (11.12.2026)

| Empfehlung | Stand |
|---|---|
| Konfigurator-Begriff auf `/kalkulator.html` (Title, H1, Erklärtext) | umgesetzt (Etappe P2), Adresse unverändert |
| „kaufen“ auf `/kuehlzellen/` | umgesetzt: Description und Abschnitt „Kühlzelle kaufen: So läuft es ab“ |
| „Restaurant“ auf der Gastronomie-Seite | umgesetzt: H2 und Description |
| Description der Montageseite mit „in der Regel innerhalb von 1–2 Wochen“ | umgesetzt |
| Kombizelle | keine eigene Seite. Im Konfigurator als eigene Auswahl, auf Kühlzellen-, Tiefkühl-, Kühlhausbau- und Branchenseiten beschrieben und per Deep-Link (`?beispiel=kombi`) verlinkt. Eigene Seite erst nach Merts Bestätigung des Begriffs |
| Kühlzelle ohne Aggregat | keine eigene Seite. FAQ auf `/kaelteaggregate/`, Auswahl „Ohne Kältetechnik“ im Konfigurator |
| Kühllager | auf `/kuehlhausbau/` in H1 und Text behandelt, keine eigene Seite (keine Projektdaten) |
| Dachpaneele | eigener Abschnitt mit Sprungmarke `/sandwichpaneele/#dachpaneele` |
| Ratgeber: Monoblock oder Split, Stromverbrauch, Türplanung, häufige Fehler | vier neue Artikel, nur aus Belegtem, ohne Verbrauchs- oder Leistungszahlen |
| Ratgeber: Selbstaufbau, Reinigung und Wartung | nicht geschrieben, Frage an Mert in `docs/OFFENE-FRAGEN.md` |
| Zubehör | Abschnitt „Zubehör auf Anfrage“ auf den Leistungsseiten (Streifenvorhang, Zusatzbeleuchtung, Temperaturüberwachung, Druckausgleichsventil, Regale). Keine Rampe, kein Anfahrschutz, kein Türschließer |
| Begriffsfrage Kühlzelle, Kühlraum, Kühlhaus | Hauptantwort im Glossar von `/ratgeber/` |
| Stadt- und Länderseiten | bewusst keine |
| Technik | Title, Description, H1 bis H3, Canonical, Sitemap (26 Adressen), robots.txt, Brotkrumen, Open Graph mit eigenem Vorschaubild je Seite, strukturierte Daten (LocalBusiness, WebSite, WebPage, BreadcrumbList, Service, Article, FAQPage, CollectionPage, AboutPage; keine Bewertungen, keine Produkt- oder Preisangaben), `llms.txt`. Automatisch geprüft, Übersicht in `docs/SEO-SEITEN.md`, Adressschutz in `docs/SEO-301-MATRIX.md` |

Offen bleibt die Prüfung in der Search Console durch Mert (welche Suchanfragen bringen heute Aufrufe). Eine Zusage zu Platzierungen gibt es nicht.
