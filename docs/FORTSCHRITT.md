# Fortschrittsprotokoll (laufend)

Zuletzt aktualisiert: 12.12.2026 (Korrekturrunde 5 nach der Teamprüfung abgeschlossen, alle zehn Punkte und der Nachtrag erledigt)

## Stand
- [x] P0 Sicherung: Git-Bundle, Archiv und private Preisquelle unter `C:\Pakora\Hermes\workspace\agents\fable-europaneel\sicherung-20261211\` (mit SHA256SUMS).
- [x] P0 Preiskern gekapselt, Preisregression 62.374 Kombinationen, 0 Abweichungen.
- [x] P2 Konfigurator 2.0 unter `/kalkulator.html` (5 Schritte, Kombizelle, mehrzellig, Paneel-Bestellliste, 3D, Grundriss, Live-Richtpreis, Speicherung, Link, Anfrage, PDF).
- [x] Vorgaben Mert 11.12. eingearbeitet (Zubehör, Türen im Tiefkühlbereich, mehrzellig, Paneelstärken, Paneeltabelle, keine Rampe, kein WhatsApp im Konfigurator, Richtpreis-Basis 100 mm).
- [x] P1 Designsystem 3.1, Navigation, Startseite, Leistungsseiten, Branchen, Referenzen-Galerie, Ratgeber (8 Artikel).
- [x] P3 SEO: Metadaten, Schema, Sitemap (31 Adressen), 301-Matrix (`docs/SEO-*.md`).
- [x] P5 Lighthouse: alle 31 Seiten, Desktop 100, Mobil 97 bis 99, A11y/BP/SEO 100/100/100 (`docs/LIGHTHOUSE.md`, nach Korrekturrunde 5 neu gemessen). Konfigurator mobil 97.
- [x] P5 Animationen geprüft und ergänzt (6 Tests).
- [x] P5 Sicherheits- und Datenschutzprüfung, Content-Security-Policy (`docs/SICHERHEIT.md`, 9 Tests).
- [x] P5 Cross-Browser: Chrome, Firefox, WebKit je 33 von 33 (`docs/CROSS-BROWSER.md`), darunter die Mobil-Ansichten der Korrekturrunde 5. Safari auf Apple-Geräten ungeprüft.
- [x] P5 Vorher/Nachher-Screenshots 1440/768/390, Konfigurator-Ansichten, PDF-Vorschau (`docs/screens/`).
- [x] P5 Bewertungsmatrix, Abschlussbericht, Deployment und Rollback (`docs/ABSCHLUSSBERICHT.md`, `docs/DEPLOYMENT-ROLLBACK.md`).
- [x] P4 Planungshilfen unter `/rechner/`: Größenfinder, Paneelstärken-Berater, Stromverbrauchsrechner, Kältetechnik-Berater, mit Tests, im Menü, im Fuß, im Ratgeber und auf Leistungsseiten.
- [x] **Korrekturrunde 5 (Teamprüfung Jan, Hakan, Selin, Deniz, 12.12.2026):**
  - [x] 1 Fotos mit Rampe: nur noch Zuschnitte ohne Rampe, auch in der Galerie. Alte Bildadressen bleiben erreichbar. WhatsApp-Schalter zentral, bleibt nach Merts Entscheidung an (Commit `a26b972`).
  - [x] 2 U-Werte als „typische Richtwerte, kein Herstellerwert“, Stromrechner mit sichtbarem, änderbarem U-Wert und Schätzbereich. Keine neue Zahl.
  - [x] 3 Normen und Technikvorgaben in neuen Texten als Prüfpunkte. Live-identische Stellen unverändert (Liste im Abschlussbericht, Abschnitt 16).
  - [x] 4 Größenfinder: Hinweis „Nur Platzgeometrie …“ am Ergebnis und am Übergabe-Button.
  - [x] 5 Tiefkühlung mit 80 mm als Sonderfall mit Bestätigung, Preis und Logik unverändert.
  - [x] 6 Mobil: Tabellen unter 600 px als Karten, 3D-Steuerleiste unter dem Bild mit Umbruch, 320 px ohne Überlauf (dabei abgeschnittenen Kopfbereich gefunden und behoben).
  - [x] 7 SEO: Titel höchstens 60, Beschreibungen höchstens 155 Zeichen, `llms.txt` passend zu `robots.txt`, Sitemap-Datum, doppelte Sätze aufgelöst, alte Bildadressen als Kopie.
  - [x] 8 Planungshilfen-Übersicht mit vier Werkzeug-Karten im ersten Bildschirm, Kontaktseite mit Foto des Firmengeländes.
  - [x] 9 `docs/SICHERHEIT.md` (Grenzen der Meta-CSP, Spam-Schutz, Preisabsicherung), `docs/RECHT-ANPASSUNGEN.md` (Datenfluss für die Rechtsberatung).
  - [x] 10 Alle Tests, Preisregression, Cross-Browser, Lighthouse und Screenshots wiederholt. Abschlussbericht mit neuer Bewertungsmatrix.
  - [x] Nachtrag: WhatsApp und Fotos in `docs/OFFENE-FRAGEN.md` als beantwortet markiert, Merge-Weg in `docs/DEPLOYMENT-ROLLBACK.md`.

## Tests (Stand 12.12.2026, nach Korrekturrunde 5)
- 37 Unit-Tests, 76 Browser-Tests, alle grün. Preisraster 62.374 Kombinationen, 0 Cent Abweichung.
- Cross-Browser je 33 von 33. Lighthouse 31 Seiten: Desktop 100, Mobil 97 bis 99.
- Nach der letzten Änderung (Platz der 3D-Leiste am Smartphone reserviert) wurden alle Läufe noch einmal vollständig wiederholt.

## Befehle
- `npm run build` bündelt Konfigurator und Planungshilfen und erzeugt alle Seiten. `npm test` Unit-Tests. `npm run test:e2e` Browser-Tests (rund 12 Minuten), mit Filter z. B. `npm run test:e2e -- sicherheit`. `npm run serve` Vorschau auf http://127.0.0.1:8377/.
- `node tests/tools/lighthouse.mjs` (alle Sitemap-Seiten, rund 11 Minuten), `node tests/tools/cross-browser.mjs` (Browser in `_work/pw-browsers`, Installation steht im Kopf der Datei), `node tests/tools/vorher-nachher.mjs` (Screenshots, nur neu: `nachher konfig mobil`), `node tests/tools/seo-report.mjs`, `node tests/tools/textvergleich.mjs paare` bzw. `normen` (doppelte Sätze, Normverweise gegen den Live-Stand).
- Zuschnitte der zwei Fotos neu erzeugen: `python _build/zuschnitt.py`. WhatsApp abschalten: `whatsappAktiv: false` in `_build/site.config.mjs`, dann `npm run build`.
- Vorschaubilder je Seite neu erzeugen: `node _build/og.mjs`, danach `npm run build`.
- Preiskern neu verschleiern (nur nach bewusster Preisänderung): `node _build/obfuscate.mjs`, danach alle Tests.

## Nächste Schritte
1. **Manager:** Stand erneut prüfen, dann mergen (Mert hat am 12.12.2026 „Ja merge“ gesagt). Ablauf und Rollback in `docs/DEPLOYMENT-ROLLBACK.md`. Fable hat nichts gepusht.
2. **Nach dem Merge:** Prüfliste abarbeiten, angekündigte Testanfrage (braucht Merts Ja), Search Console.
3. **Mert bzw. Rechtsberatung:** Datenschutzerklärung gegen `docs/RECHT-ANPASSUNGEN.md` prüfen. Restliche Fragen in `docs/OFFENE-FRAGEN.md`.

## Bekannte Mängel und Grenzen
- Echter Formularversand ungeprüft (nur Attrappe). Safari auf Apple-Geräten und echte Android-Geräte ungeprüft. Keine Felddaten.
- Für die U-Werte und Paneelwerte liegt kein Datenblatt vor. Sie sind als Annahme gekennzeichnet.
- Datenschutzerklärung nennt den Formulardienst nicht (Rechtstext, nicht angefasst).
- Bestandsaussagen ohne Beleg bleiben wie live: Auslandsgebiet, 14 Schiebetürformate am Lager, Normverweise.
- Nach Korrekturrunde 5 gab es noch keine erneute unabhängige Prüfung.
- Weitere Punkte: `docs/ABSCHLUSSBERICHT.md`, Abschnitt 12.
