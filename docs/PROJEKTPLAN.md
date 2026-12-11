# Projektplan Europaneel Premium-Relaunch 2026

Branch `fable/konfigurator-2-20261211` (Ausgangsstand `a6dbd88` = produktive Seite). Kein Push, kein Merge, nichts live. Freigabe nur durch Mert ("Ja merge").

## Etappen

| Nr. | Etappe | Inhalt | Ergebnis-Dateien |
|---|---|---|---|
| P0 | Sichern | Git-Bundle + Archiv, Preisformel dokumentieren, Preiskern kapseln, Preisregression (0 Cent) | `docs/PREISLOGIK.md`, `tests/`, `docs/ROLLBACK.md` |
| P2a | Konfigurator-Kern | Zustand, Katalog, Plausibilität, Schritte, Live-Preis, Speicherung, Link | `_build/src/konfigurator/`, `assets/js/konfigurator.js` |
| P2b | Visualisierung | 3D (three.js, lokal gebündelt, lazy), 2D-Grundriss, 2D-Ersatzdarstellung | `assets/js/konfig-3d.js` |
| P2c | Anfrage und PDF | Anfrageformular (bestehende Infrastruktur), Konfigurationsnummer, PDF, Bestätigungsseite | `assets/js/konfig-pdf.js`, `danke.html` |
| P1 | Designsystem 3.0 | Tokens, Navigation mit Mega-Menü, Startseite, Leistungsseiten, Responsive | `assets/css/site.css`, `_build/lib.mjs`, `_build/pages/` |
| P3 | SEO und Inhalte | Titles, Schema, interne Links, Ratgeber, Referenzen-Galerie, neue Leistungsseiten (nur Belegtes) | `_build/pages/`, `docs/SEO-*.md` |
| P4 | Zusatz-Tools | nur nach Absicherung: Größenfinder, weitere Berater (fachlich nur Belegtes) | siehe `docs/FORTSCHRITT.md` |
| P5 | Qualität | Playwright, axe, Lighthouse, Screenshots, Bewertung, Abschlussbericht | `docs/TESTBERICHT.md`, `docs/ABSCHLUSSBERICHT.md` |

## Arbeitsweise
- Je Etappe ein lokaler Commit. Stand und nächste Schritte stehen immer in `docs/FORTSCHRITT.md`.
- Eigenmächtige Entscheidungen: `docs/ENTSCHEIDUNGEN.md`. Fragen an Mert (höchstens 8): `docs/OFFENE-FRAGEN.md`. Rechtlicher Anpassungsbedarf: `docs/RECHT-ANPASSUNGEN.md`.
- Befehle: `npm run build` (bündeln + Seiten erzeugen), `npm test` (Unit), `npm run test:e2e` (Browser), `npm run serve` (Vorschau auf 127.0.0.1:8377).
