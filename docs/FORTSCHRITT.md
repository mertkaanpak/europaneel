# Fortschrittsprotokoll (laufend)

Zuletzt aktualisiert: 12.12.2026 (Etappe 9, Abschlussbericht)

## Stand
- [x] P0 Sicherung: Git-Bundle, Archiv und private Preisquelle unter `C:\Pakora\Hermes\workspace\agents\fable-europaneel\sicherung-20261211\` (mit SHA256SUMS).
- [x] P0 Preiskern gekapselt, Preisregression 62.374 Kombinationen, 0 Abweichungen.
- [x] P2 Konfigurator 2.0 unter `/kalkulator.html`: 5 Schritte, Einzelzelle, Tiefkühlzelle, Kombizelle, mehrzellige Anlage (bis 4 Zellen), Paneel-Bestellliste, 3D, Grundriss, Live-Richtpreis, Zwischenspeicherung, teilbarer Link, Anfrage, PDF.
- [x] Vorgaben Mert 11.12. eingearbeitet (Zubehör, Türen im Tiefkühlbereich, mehrzellig, Paneelstärken, Paneeltabelle, keine Rampe, kein WhatsApp im Konfigurator, Richtpreis-Basis 100 mm).
- [x] P1 Designsystem 3.1, Navigation, Startseite, Leistungsseiten, Branchen, Referenzen-Galerie, Ratgeber (8 Artikel).
- [x] P3 SEO: Metadaten, Schema, Sitemap, 301-Matrix, Doku (`docs/SEO-*.md`).
- [x] P5 Lighthouse: alle 26 Seiten, Desktop 100, Mobil mind. 95, A11y/BP/SEO 100 (`docs/LIGHTHOUSE.md`). Ursache Mobil 87 im Konfigurator behoben.
- [x] P5 Animationen geprüft und ergänzt, 6 Tests.
- [x] P5 Sicherheits- und Datenschutzprüfung, Content-Security-Policy (`docs/SICHERHEIT.md`), 9 Tests.
- [x] P5 Cross-Browser: Firefox und WebKit mit Playwright, je 28 von 28 (`docs/CROSS-BROWSER.md`).
- [x] P5 Vorher/Nachher-Screenshots 1440/768/390, Konfigurator-Ansichten, PDF-Vorschau (`docs/screens/`). Vier Fehler aus der Sichtprüfung behoben.
- [x] P5 Bewertungsmatrix, Abschlussbericht, Deployment und Rollback (`docs/ABSCHLUSSBERICHT.md`, `docs/DEPLOYMENT-ROLLBACK.md`).
- [ ] P4 Planungshilfen (Größenfinder, Stromverbrauchsrechner, Paneelstärken-Berater, Kältetechnik-Berater): in Arbeit. Rechenlogik und Darstellung liegen in `_build/src/tools/`, Seite vorbereitet in `_work/p4/rechner.mjs` (noch nicht im Build).

## Tests (Stand 12.12.2026)
- 23 Unit-Tests, 56 Browser-Tests, alle grün. Preisraster 0 Cent.

## Befehle
- `npm run build` bündelt den Konfigurator und erzeugt alle Seiten. `npm test` Unit-Tests. `npm run test:e2e` Browser-Tests (rund 7 Minuten), mit Filter z. B. `npm run test:e2e -- sicherheit`. `npm run serve` Vorschau auf http://127.0.0.1:8377/.
- `node tests/tools/lighthouse.mjs` (alle Sitemap-Seiten, rund 9 Minuten), `node tests/tools/cross-browser.mjs` (Browser in `_work/pw-browsers`, Installation steht im Kopf der Datei), `node tests/tools/vorher-nachher.mjs` (Screenshots).
- Vorschaubilder je Seite neu erzeugen: `node _build/og.mjs`, danach `npm run build`.
- Preiskern neu verschleiern (nur nach bewusster Preisänderung): `node _build/obfuscate.mjs`, danach alle Tests.

## Nächste Schritte
1. P4 fertigstellen: Seite in den Build nehmen, Bundle `assets/js/tools.js`, Unit- und Browser-Tests, Menü, Ratgeber-Verweise, Sitemap, Vorschaubilder, Lighthouse der neuen Seiten.
2. Abschlussbericht, 301-Matrix und Screenshots um die Planungshilfen ergänzen.

## Bekannte Mängel und Grenzen
- Echter Formularversand ungeprüft (nur Attrappe). Safari auf Apple-Geräten ungeprüft. Keine Felddaten.
- Vorschaubilder (Open Graph) für Referenzen und Ratgeber-Übersicht zeigen noch das frühere Titelfoto, bis `node _build/og.mjs` gelaufen ist (in Etappe P4 eingeplant).
- Weitere Punkte: `docs/ABSCHLUSSBERICHT.md`, Abschnitt 12.
