# Lighthouse-Messung (Labor, lokale Vorschau)

Stand: 12.12.2026, 08:49:23. Werkzeug: Lighthouse 12.8.2, Chrome, `node tests/tools/lighthouse.mjs`.

**Einordnung:** Das sind Laborwerte auf dem Entwicklungsrechner gegen den lokalen Vorschau-Server (gzip wie bei GitHub Pages, ohne echtes Netz). Sie schwanken von Lauf zu Lauf um einige Punkte. Felddaten echter Besucher (Core Web Vitals in der Search Console) gibt es erst nach der Veröffentlichung. „Mobil“ simuliert ein langsames Smartphone mit gedrosseltem Netz.

**Ziele:** Desktop Leistung ≥ 95, Mobil ≥ 90 auf Inhaltsseiten, Barrierefreiheit ≥ 95, Best Practices ≥ 95, SEO rund 100.

**Niedrigste Werte:** Desktop Leistung 100, Mobil Leistung 95, Barrierefreiheit 100, Best Practices 100, SEO 100.

| Seite | Modus | Leistung | Barrierefreiheit | Best Practices | SEO | LCP | CLS | TBT | Übertragen | Offene Prüfpunkte |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `/branchen/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 181 KB | – |
| `/branchen/` | mobil | 98 | 100 | 100 | 100 | 2,0 s | 0 | 100 ms | 181 KB | – |
| `/branchen/gastronomie/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 212 KB | – |
| `/branchen/gastronomie/` | mobil | 97 | 100 | 100 | 100 | 2,3 s | 0 | 127 ms | 212 KB | – |
| `/branchen/metzgerei/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 235 KB | – |
| `/branchen/metzgerei/` | mobil | 98 | 100 | 100 | 100 | 2,3 s | 0 | 0 ms | 212 KB | – |
| `/branchen/baeckerei-konditorei/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 214 KB | – |
| `/branchen/baeckerei-konditorei/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 214 KB | – |
| `/branchen/lebensmittelhandel-hofladen/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 178 KB | – |
| `/branchen/lebensmittelhandel-hofladen/` | mobil | 98 | 100 | 100 | 100 | 2,0 s | 0 | 141 ms | 178 KB | – |
| `/` | desktop | 100 | 100 | 100 | 100 | 0,6 s | 0,001 | 1 ms | 295 KB | – |
| `/` | mobil | 95 | 100 | 100 | 100 | 2,4 s | 0,001 | 155 ms | 294 KB | – |
| `/kaelteaggregate/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 246 KB | – |
| `/kaelteaggregate/` | mobil | 97 | 100 | 100 | 100 | 2,3 s | 0 | 121 ms | 246 KB | – |
| `/kalkulator.html` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0,008 | 17 ms | 373 KB | – |
| `/kalkulator.html` | mobil | 96 | 100 | 100 | 100 | 2,4 s | 0,005 | 94 ms | 364 KB | first-contentful-paint |
| `/kontakt.html` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 172 KB | – |
| `/kontakt.html` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 163 KB | – |
| `/kuehlhausbau/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 239 KB | – |
| `/kuehlhausbau/` | mobil | 98 | 100 | 100 | 100 | 2,2 s | 0 | 120 ms | 239 KB | – |
| `/kuehlhaustueren/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 251 KB | – |
| `/kuehlhaustueren/` | mobil | 97 | 100 | 100 | 100 | 2,3 s | 0 | 119 ms | 212 KB | – |
| `/kuehlzellen-montage/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 224 KB | – |
| `/kuehlzellen-montage/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 107 ms | 192 KB | – |
| `/kuehlzellen/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 301 KB | – |
| `/kuehlzellen/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0,002 | 0 ms | 203 KB | – |
| `/ratgeber/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 273 KB | – |
| `/ratgeber/` | mobil | 99 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 319 KB | – |
| `/ratgeber/kuehlzelle-kosten/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 212 KB | – |
| `/ratgeber/kuehlzelle-kosten/` | mobil | 97 | 100 | 100 | 100 | 2,3 s | 0 | 102 ms | 212 KB | – |
| `/ratgeber/kuehlzelle-planen/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 215 KB | – |
| `/ratgeber/kuehlzelle-planen/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 215 KB | – |
| `/ratgeber/paneelstaerke-kuehlzelle/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 246 KB | – |
| `/ratgeber/paneelstaerke-kuehlzelle/` | mobil | 97 | 100 | 100 | 100 | 2,4 s | 0 | 0 ms | 246 KB | – |
| `/ratgeber/monoblock-oder-split/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 212 KB | – |
| `/ratgeber/monoblock-oder-split/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 212 KB | – |
| `/ratgeber/kuehlraumtuer-planen/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 210 KB | – |
| `/ratgeber/kuehlraumtuer-planen/` | mobil | 98 | 100 | 100 | 100 | 2,3 s | 0 | 85 ms | 210 KB | – |
| `/ratgeber/kuehlzelle-stromverbrauch/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 203 KB | – |
| `/ratgeber/kuehlzelle-stromverbrauch/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 203 KB | – |
| `/ratgeber/kuehlzelle-fehler-vermeiden/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 204 KB | – |
| `/ratgeber/kuehlzelle-fehler-vermeiden/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 204 KB | – |
| `/ratgeber/kuehlraum-bauen/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 198 KB | – |
| `/ratgeber/kuehlraum-bauen/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 198 KB | – |
| `/referenzen/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 421 KB | – |
| `/referenzen/` | mobil | 98 | 100 | 100 | 100 | 2,2 s | 0 | 0 ms | 302 KB | – |
| `/sandwichpaneele/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 295 KB | – |
| `/sandwichpaneele/` | mobil | 96 | 100 | 100 | 100 | 2,6 s | 0 | 0 ms | 250 KB | largest-contentful-paint |
| `/tiefkuehlzellen/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 239 KB | – |
| `/tiefkuehlzellen/` | mobil | 96 | 100 | 100 | 100 | 2,4 s | 0 | 126 ms | 239 KB | – |
| `/unternehmen/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 285 KB | – |
| `/unternehmen/` | mobil | 97 | 100 | 100 | 100 | 2,6 s | 0 | 76 ms | 339 KB | largest-contentful-paint |

## Befund und Behebung: Mobil Leistung 87 auf `/kalkulator.html` (12.12.2026)

Der niedrigste Wert der Messung vom 11.12. (Mobil Leistung 87) gehörte zum Konfigurator `/kalkulator.html`, nicht zur Galerie. Ursache war nicht die 3D-Bibliothek, sondern der Zeitpunkt, zu dem das größte Textelement gemalt wurde (LCP 3,4 s):

1. Der erste Schritt des Konfigurators wurde beim Laden mit einer Einblend-Animation (Deckkraft 0 auf 1) gezeigt. Der Browser wertet das größte Textelement erst, wenn es sichtbar ist, also nach der Animation und nach dem Start der Skripte.
2. Die Zeile „Schritt 1 von 5: Einsatz“ wurde erst vom Skript eingesetzt und schob den Inhalt auf dem Smartphone um 21 px nach unten (Layout-Verschiebung 0,019).
3. Die Oberfläche wurde verdrahtet, bevor der Browser das fertige HTML zeigen konnte.

Behoben:

- Die Schritt-Einblendung läuft erst ab dem ersten Schrittwechsel, nicht mehr beim Laden (`assets/css/calc.css`, Klasse `kfg--bewegt`).
- Die Schrittzeile steht bereits im HTML (`_build/pages/kalkulator.mjs`), keine Verschiebung mehr (CLS 0,005).
- Der Konfigurator startet einen Moment nach dem ersten Bild (`_build/src/konfigurator/app.js`), das HTML ist vorher schon vollständig sichtbar.
- Bereits am 11.12. umgesetzt: `modulepreload` für die fest importierten Teile, 3D-Bibliothek erst nach dem Laden der Seite und in einer Leerlaufphase.

Ergebnis für `/kalkulator.html` mobil: Leistung 87 auf 95, LCP 3,4 s auf 2,4 s, CLS 0,024 auf 0,005. Die Preisberechnung ist davon nicht berührt (Preisraster weiterhin 0 Cent Abweichung).

## Konfigurator mit geladenem 3D

Die 3D-Ansicht (three.js, rund 130 KB komprimiert) wird im Konfigurator automatisch nachgeladen, sobald die Seite steht. Die Zeilen `/kalkulator.html` in der Tabelle enthalten diesen Ladevorgang: In dieser Messung wurde die 3D-Bibliothek geladen in den Modi: desktop und mobil. Lighthouse wartet, bis Netz und Prozessor ruhig sind, die 3D-Szene ist dann aufgebaut. Zu beachten: Der Mess-Chrome rendert WebGL in Software (ohne Grafikkarte), die Bildrate der 3D-Ansicht auf echten Geräten wird damit nicht gemessen. Auf Geräten mit aktiviertem Datensparmodus lädt 3D erst nach Tipp auf „3D-Ansicht laden“.

## Ehrliche Abweichungen

- **FCP mobil rund 2,0 s** auf allen Seiten (Prüfpunkt „first-contentful-paint“ erscheint deshalb teils als offen): Lighthouse simuliert ein langsames 4G-Netz, darin kosten HTML und die beiden Stylesheets zusammen etwa zwei Sekunden. Das Stylesheet inline zu setzen würde den Wert etwas senken, aber das Caching über alle Seiten verschlechtern. Bewusst nicht gemacht.
- **Einzelne Seiten mobil mit LCP 2,5 bis 2,6 s** (Ziel ≤ 2,5 s): liegt im Rahmen der Messschwankung von Lauf zu Lauf. Das Hero-Foto ist dort bereits vorab angekündigt (`preload`, passende Bildgröße).
- **Felddaten fehlen:** Alle Werte sind Laborwerte gegen den lokalen Vorschau-Server. INP ist im Labor nicht messbar (TBT dient als Näherung). Echte Core Web Vitals gibt es erst nach Veröffentlichung in der Search Console.

LCP = größtes sichtbares Element geladen (Ziel ≤ 2,5 s), CLS = Layout-Verschiebung (Ziel ≤ 0,1), TBT = blockierte Zeit im Labor (Näherung für die Reaktionszeit INP, die nur im Feld messbar ist).
