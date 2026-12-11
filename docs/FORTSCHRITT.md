# Fortschrittsprotokoll (laufend)

Zuletzt aktualisiert: 11.12.2026 (Etappe 2)

## Stand
- [x] P0 Sicherung: Git-Bundle, Archiv und private Preisquelle unter `C:\Pakora\Hermes\workspace\agents\fable-europaneel\sicherung-20261211\` (mit SHA256SUMS).
- [x] P0 Preiskern gekapselt, Preisregression 62.374 Kombinationen, 0 Abweichungen.
- [x] P2 Konfigurator 2.0 unter `/kalkulator.html`: 5 Schritte, Einzelzelle, Tiefkühlzelle, Kombizelle, mehrzellige Anlage (bis 4 Zellen), Paneel-Bestellliste, 3D (three.js, nachgeladen), Grundriss mit verschiebbarer Tür, Live-Richtpreis, Zwischenspeicherung, teilbarer Link, Anfrage über das bestehende Formular, PDF.
- [x] Vorgaben Mert 11.12. eingearbeitet: Zubehör, Türen im Tiefkühlbereich, mehrzellig, Paneelstärken 80/100/120, Paneeltabelle 40 bis 120 mm Wand/Dach, keine Rampe, kein WhatsApp im Konfigurator.
- [x] P1 Designsystem 3.0, Navigation mit Mega-Menü, Mobilmenü, Startseite mit Konfigurator-Vorschau.
- [x] Tests: 22 Unit-Tests, 28 Browser-Tests Konfigurator (Preise, Bedienung, 3D, ohne WebGL, PDF, Formular-Attrappe, Responsive 320 bis 1920, axe, Tastatur), alle grün.
- [ ] P1/P3 Leistungsseiten, Referenzen-Galerie, Ratgeber, SEO: in Arbeit.
- [ ] P5 Seitenweite Tests, Lighthouse, Abschlussbericht: offen.
- [ ] P4 Zusatz-Tools: offen, nur nach Absicherung.

## Befehle
- `npm run build` bündelt den Konfigurator und erzeugt alle Seiten. `npm test` Unit-Tests. `npm run test:e2e` Browser-Tests. `npm run serve` Vorschau auf http://127.0.0.1:8377/.
- Preiskern neu verschleiern (nur nach bewusster Preisänderung): `node _build/obfuscate.mjs`, danach alle Tests.

## Nächste Schritte
1. Leistungsseiten, Referenzen, Ratgeber, SEO überarbeiten.
2. Seitenweite Tests (Links, Konsole, Überlauf, axe), Lighthouse, Screenshots, Abschlussbericht.

## Bekannte Mängel
- Danke-Seite zeigt die Konfigurationsnummer noch nicht an.
- Safari und Firefox ungeprüft (nur Chrome).
