# Seitengenerator europaneel.de

Die Website besteht aus fertigem HTML, das dieser Generator erzeugt. GitHub Pages liefert es 1:1 aus.
Der Ordner `_build/` selbst wird nicht veröffentlicht.

## Befehle (im Projektordner)

| Aufgabe | Befehl |
|---|---|
| Seiten neu erzeugen + prüfen | `node _build/build.mjs` |
| Bilder neu erzeugen (nach neuen Fotos) | `node _build/images.mjs` (ImageMagick 7 nötig) |
| Kalkulator neu verschleiern (nur nach Änderung der Quelle) | `node _build/obfuscate.mjs` |
| Alles bauen (Konfigurator und Planungshilfen bündeln, Seiten erzeugen) | `npm run build` |
| Vorschaubilder je Seite (Open Graph) neu erzeugen | `node _build/og.mjs`, danach `npm run build` |
| Tests | `npm test`, `npm run test:e2e` |
| Vorschau | `npm run serve` (http://127.0.0.1:8377/) |

Der Build bricht mit Fehlerliste ab, wenn z. B. ein Link ins Leere zeigt, ein Title doppelt ist, eine Seite keine oder zwei H1 hat oder Bildmaße fehlen.

## Wo was gepflegt wird

- **Firmendaten, Navigation, CTA-Texte, Weiterleitungen:** `site.config.mjs`
- **Seiteninhalte:** `pages/*.mjs` (eine Datei je Seite bzw. Seitengruppe)
- **Bausteine (Header, Footer, Bilder, FAQ, Schema):** `lib.mjs`
- **Design:** `../assets/css/site.css` (wird zu `site.min.css`)
- **Konfigurator:** `src/konfigurator/` (Katalog der Optionen in `katalog.js`), gebündelt nach `../assets/js/konfig/`
- **Planungshilfen (`/rechner/`):** Rechenlogik `src/tools/logik.js`, Darstellung `src/tools/ansicht.js`, Seiten `pages/rechner.mjs`, gebündelt nach `../assets/js/tools.js`
- **Content-Security-Policy:** entsteht in `build.mjs` (`mitCsp`). Nach jeder Änderung an einem Inline-Skript neu bauen
- **Fotos:** Originale in `src-img/`, Beschreibungen in `images.mjs`. Zuschnitte (zwei Fotos, Rampe nicht mehr im Bild) erzeugt `python _build/zuschnitt.py`, die Originale bleiben unverändert
- **WhatsApp:** ein Schalter `whatsappAktiv` in `site.config.mjs` für alle Elemente. In Seiten nur `waLink()`, `waText()` und `WA` aus `lib.mjs` verwenden
- **Vergleichstabellen:** immer über `cmp()` aus `lib.mjs` erzeugen. Der Baustein setzt die Spaltennamen je Zelle (`data-l`), daraus entsteht unter 600 px die Kartenform
- **Doppelte Sätze und Normverweise prüfen:** `node tests/tools/textvergleich.mjs paare` bzw. `normen`

## Regeln

- Keine erfundenen Zahlen, Kunden, Bewertungen oder Zertifikate. Kennzahlen erst nach Freigabe (`facts.confirmed`).
- Kalkulator: IDs, `onclick`-Aufrufe und Türoptionen in `pages/kalkulator.mjs` sind die Schnittstelle zur verschleierten Logik – nach Änderungen Regressionstest durchführen.
- Die lesbare Kalkulator-Quelle (`private/`) und interne Dokumente (`../_intern/`) nie veröffentlichen.
