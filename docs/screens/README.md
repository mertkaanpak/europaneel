# Screenshots: Vorher und Nachher

Stand: 12.12.2026. Echte Browser-Renderings (Chrome), erzeugt mit `node tests/tools/vorher-nachher.mjs`.

- **Vorher** = veröffentlichter Stand `origin/main` (Commit `a6dbd88`), lokal ausgeliefert.
- **Nachher** = Arbeitsstand im Zweig `fable/konfigurator-2-20261211`, lokale Vorschau.
- Gezeigt wird jeweils der erste Bildschirm in drei Breiten: Desktop 1440 px, Tablet 768 px, Mobil 390 px.
- Fremde Server sind bei der Aufnahme blockiert (deshalb keine Karte, keine externen Inhalte). Bewegung ist reduziert, damit die Bilder vergleichbar sind.

## Ordner

| Ordner | Inhalt |
|---|---|
| `vorher/` | 16 Hauptseiten × 3 Breiten, alter Stand |
| `nachher/` | dieselben 16 Seiten × 3 Breiten, neuer Stand, dazu die Planungshilfen (`planungshilfen`, `groessenfinder`, `paneelberater`, `stromrechner`, `kaelteberater`) sowie Menüs (`menue-1440.png`, `branchenmenue-1440.png`, `mobilmenue-390.png`, `kontaktleiste-390.png`, `start-1920.png`) |
| `konfigurator/` | Konfigurator im Einzelnen, je 1440, 768 und 390 px |
| `cross-browser/` | Firefox, WebKit und Chrome: Menü, Galerie, Konfigurator (siehe `docs/CROSS-BROWSER.md`) |

Dateiname: `<seite>-<breite>.jpg`. Seiten: `start`, `kuehlzellen`, `tiefkuehlzellen`, `kuehlhausbau`, `sandwichpaneele`, `kuehlhaustueren`, `kaelteaggregate`, `montage`, `branchen`, `branche-gastronomie`, `referenzen`, `ratgeber`, `ratgeber-kosten`, `unternehmen`, `kontakt`, `konfigurator`.

## Konfigurator (`konfigurator/`)

| Datei | Zeigt |
|---|---|
| `01-3d-ansicht-*` | geöffnete 3D-Ansicht, Zelle 4 × 3 m mit Boden, Maßlinien |
| `02-3d-tuer-offen-transparent-*` | 3D mit geöffneter Tür und transparenter Hülle |
| `03-grundriss-*` | Grundriss mit Maßen, Türposition und Öffnungsrichtung |
| `04-kombizelle-3d-*`, `05-kombizelle-grundriss-*` | Kombizelle mit Kühl- und Tiefkühlbereich in 3D und im Grundriss |
| `06-preisleiste-*` | Preisleiste allein |
| `07-preisdetails-*` | Preisübersicht je Position, enthalten und nicht enthalten |
| `08-uebersicht-*` | Schritt 5, Zusammenfassung |
| `09-anfrage-*` | Anfrageformular mit Konfigurationsnummer (nicht abgesendet) |
| `10-paneel-bestellliste-*` | Paneel-Bestelltabelle mit vier Positionen (unter 900 px als Karten) |
| `11-paneel-uebersicht-*` | Übersicht der Paneel-Bestellliste |
| `12-pdf-vorschau-seite-1.jpg`, `13-pdf-vorschau-seite-2.jpg` | das im Browser erzeugte PDF, im PDF-Betrachter von Chrome geöffnet |

## Bei der Sichtprüfung gefunden und behoben

1. Preisleiste am Smartphone im letzten Schritt: Preis lag unter der Schaltfläche „Preisdetails“. Schaltfläche heißt dort jetzt „Anfragen“.
2. Paneel-Bestelltabelle am Tablet: Auswahlfelder „Typ“ und „Stärke“ waren abgeschnitten. Unter 900 px erscheint die Liste jetzt als Karten.
3. PDF: Abschnittsüberschriften lagen auf der Linie der vorigen Zeile, Fließtext nach Überschriften war fett. Abstände und Schriftschnitt korrigiert.
4. Referenzen, Ratgeber und Montage zeigten dasselbe Titelfoto. Referenzen und Ratgeber haben jetzt eigene Fotos.

Für die ersten beiden Punkte gibt es Regressionstests in `tests/e2e/konfigurator.test.mjs`.

## Bekannte Grenzen

- Zwei Titelfotos (Kälteaggregate, Kühlhausbau) zeigen eine Auffahrrampe an der Tür. Die Frage, ob die Fotos bleiben, steht in `docs/OFFENE-FRAGEN.md`.
- Die Bilder zeigen den ersten Bildschirm. Ganze Seiten wurden zur Prüfung zusätzlich erzeugt (`_work/review`, nicht versioniert) und automatisch auf Überlauf, fehlende Bilder und unsichtbare Elemente geprüft (`tests/e2e/seiten.test.mjs`).
