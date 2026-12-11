# Fortschrittsprotokoll (laufend)

Zuletzt aktualisiert: 11.12.2026

## Stand
- [x] P0 Sicherung: Git-Bundle, Archiv und private Preisquelle unter `C:\Pakora\Hermes\workspace\agents\fable-europaneel\sicherung-20261211\` (mit SHA256SUMS).
- [x] P0 Preiskern gekapselt: `_build/private/preis-kern.src.js` (nur lokal, gitignored) wird zu `assets/js/calc.js` verschleiert. Reine Rechenlogik, keine Oberfläche.
- [x] P0 Preisregression: 62.374 Kombinationen gegen die bisherige Online-Logik (`tests/fixtures/calc-legacy.js`), 0 Abweichungen. Unit-Tests mit 14 Referenzkonfigurationen.
- [x] Werkzeuge: `package.json` (three, esbuild, playwright-core, axe-core, jspdf, javascript-obfuscator), Vorschau-Server `_build/serve.mjs`, Screenshots `tests/tools/shots.mjs`.
- [x] Vorher-Screenshots: `docs/screens/vorher/`.
- [ ] P2 Konfigurator 2.0 (in Arbeit): die Seite `/kalkulator.html` ist in diesem Zwischenstand noch NICHT auf den neuen Kern umgestellt.
- [ ] P1, P3, P4, P5 offen.

## Nächste Schritte
1. Konfigurator-Quellen unter `_build/src/konfigurator/`, Bündelung mit esbuild (`_build/bundle.mjs`).
2. Seite `_build/pages/kalkulator.mjs` neu, 3D, Grundriss, Anfrage, PDF.

## Bekannte Mängel
- Zwischenstand: alte Oberfläche (`assets/js/calc-ui.js`) passt nicht mehr zum neuen Kern, wird in der nächsten Etappe ersetzt.
