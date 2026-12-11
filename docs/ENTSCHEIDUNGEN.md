# Eigenmächtige Entscheidungen (laufend)

Jede Entscheidung, die nicht ausdrücklich vorgegeben war. Mert kann jede davon umdrehen.

## Preise und Konfigurator
1. **Preiskern gekapselt.** `_build/private/preis-kern.src.js` (nur lokal) wird zu `assets/js/calc.js` verschleiert. Reine Rechenlogik, Formel und Rechenreihenfolge unverändert. Nachweis: 62.374 Kombinationen, 0 Cent Abweichung zur bisherigen Online-Logik.
2. **Mehrzellige Anlagen und Kombizellen (Vorgabe 11.12.):** Eine Anlage besteht aus 1 bis 4 Zellen in einer Reihe (vorne bündig). Jede Zelle wird mit der unveränderten Formel wie eine frei stehende Einzelzelle gerechnet. Angezeigt wird die Summe als „Richtwert Einzelzellen“, immer mit dem Zusatz „ohne Trennwand- und Verbindungsdetails“. Trennwände, gemeinsame Wände und Verbindungen stehen als eigene Position „Auf Anfrage“. Darstellung in 3D und Grundriss: jede Zelle mit eigenen Wänden (passt zur Rechnung). Mehr als 4 Zellen, L- oder U-Formen: Verweis auf persönliche Planung.
3. **Höhe bei mehreren Zellen:** eine Höhenstufe für die ganze Anlage. Zellen ohne Boden 2,10 m, mit Boden 2,20 m usw. (bestehende Höhenlisten).
4. **Paneelstärke 80/100/120 mm** plus „Noch offen“ (Standard). Keine Preiswirkung. Text: „Richtpreis nach bestehender Berechnung, Stärkenzuschlag und Aufpreise nach Angebot“. Innenmaße werden nur angezeigt, wenn eine Stärke gewählt ist. Solange „Noch offen“, zeichnet die Darstellung schematisch mit 100 mm, ohne daraus ein Innenmaß abzuleiten.
5. **Zubehör:** Streifenvorhang, Zusatzbeleuchtung, Temperaturüberwachung, Druckausgleichsventil, Regale. Alle „Preis auf Anfrage“. **Regale** als ein Auswahlfeld ohne Variantenwahl („Ausführung stimmen wir im Angebot ab“), bis Mert die zwei Varianten liefert. Keine Rampe, kein Anfahrschutz, kein Türschließer (nicht belegt). Notruf und Unterfrierschutz nur als Hinweis „technisch prüfen“ beim Tiefkühlbereich.
6. **Türen:** 9 Drehtüren mit den bestehenden Aufpreisen, Schiebetür „Auf Anfrage“, alle auch im Tiefkühlbereich wählbar. Eine Tür je Zelle mit Wand, Position und Anschlag. „Weitere Türen“ nur als Anzahl „Auf Anfrage“. Passt eine Tür rechnerisch nicht, erscheint eine Warnung, die Auswahl bleibt möglich (Einbaumaße sind nicht belegt).
7. **Paneel-Bestellliste (Einzelverkauf):** eigener Modus im Konfigurator (`/kalkulator.html?modus=paneele`). Wand- und Dachpaneel, 40/60/80/100/120 mm, Länge und Stück je Position, Summe laufende Meter. Keine m² (Paneelbreite nicht belegt), keine Preise.
8. **Eingabegrenzen der Oberfläche:** Maße 0,50 m (wie bisher) bis 30 m, Paneellänge 0,10 bis 30 m, höchstens 30 Positionen. Das sind Grenzen des Eingabefelds, keine Produktaussagen. Ab 12 m erscheint der Hinweis auf persönliche Planung.
9. **Zwischenspeicherung im Browser** (`localStorage`, Schlüssel `ep_konfig_v3`): nur Konfigurationswerte, keine Personendaten, kein Preis. Master-Prompt verlangt sie, Deniz riet ab: Master-Prompt gilt. Siehe `docs/RECHT-ANPASSUNGEN.md`.
10. **3D mit three.js, PDF mit jsPDF**, beide lokal gebündelt und erst bei Bedarf geladen. Selin und Deniz wollten nur SVG und kein PDF: Master-Prompt gilt. Ohne WebGL erscheint eine isometrische SVG-Ansicht.
11. **Netto und Brutto:** Richtpreis netto (Gewerbekunden), zusätzlich eine Zeile „inkl. 19 % MwSt.“ in der Preisübersicht.
12. **Formular:** Ziel, Methode und alle bisherigen Feldnamen unverändert. Neu: `Konfigurationsnummer`, `Konfiguration_Details`, `Preisuebersicht`, `Paneel_Bestellliste`, `Konfiguration_Link`, `Quelle`, `Wunschtermin`. Kein Datei-Upload (mit dem Formulardienst nicht sicher lösbar).
13. **Konfigurationsnummer** `EP-JJMMTT-XXXXX` entsteht im Browser (Datum und Zufall). Sie ist praktisch eindeutig, aber nicht serverseitig vergeben.
14. **Seitentitel:** H1 „Kühlzellen-Konfigurator“, Title „Kühlzellen-Konfigurator & Kalkulator: Preis online | Europaneel“. Das Wort „Kalkulator“ bleibt in Title, Einleitung und URL erhalten (bestehende Suchbegriffe).
15. **Ereignismessung:** Der Konfigurator ruft nur die bestehende Funktion `epTrack` auf (lokale Liste im Browser). Ohne Einwilligung und ohne hinterlegte Mess-ID wird nichts übertragen. Kein neuer Anbieter.

## Design, Navigation, Inhalte
16. **WhatsApp:** In den Konfigurator kommt kein WhatsApp-Element (Vorgabe). Die bereits live geschalteten WhatsApp-Links der übrigen Website bleiben vorerst, sind aber über `whatsappAktiv` in `_build/site.config.mjs` mit einer Zeile abschaltbar. Frage an Mert steht in `docs/OFFENE-FRAGEN.md`.
17. **Rampe:** aus allen Texten, Bildunterschriften und Alt-Texten entfernt, Bilddatei umbenannt (`kuehlzelle-drehtuer-kompakt`). Zwei Fotos zeigen weiterhin sichtbar eine Rampe (siehe Offene Fragen).
18. **CTA:** primär „Kühlzelle konfigurieren“, sekundär „Angebot anfordern“ (Langform „Individuelles Angebot anfordern“ im Hero der Startseite).
19. **Designsystem 3.0** als Weiterentwicklung der Marke (Graphit, Weiß, Rot als Akzent, Manrope und Inter), Radien 5/8/12 px, keine neuen Abhängigkeiten. Animationen ohne GSAP (CSS und kleine eigene Skripte), damit die Seiten leicht bleiben.
20. **Startseite:** Title, Description und Vorschaubild unverändert. Konfigurator-Vorschau ohne Preis und ohne 3D-Bibliothek, Übergabe der Maße per Link.
