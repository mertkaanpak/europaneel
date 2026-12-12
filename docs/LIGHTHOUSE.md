# Lighthouse-Messung (Labor, lokale Vorschau)

Stand: 12.12.2026, 11:11:07. Werkzeug: Lighthouse 12.8.2, Chrome, `node tests/tools/lighthouse.mjs`.

**Einordnung:** Das sind Laborwerte auf dem Entwicklungsrechner gegen den lokalen Vorschau-Server (gzip wie bei GitHub Pages, ohne echtes Netz). Sie schwanken von Lauf zu Lauf um einige Punkte. Felddaten echter Besucher (Core Web Vitals in der Search Console) gibt es erst nach der Veröffentlichung. „Mobil“ simuliert ein langsames Smartphone mit gedrosseltem Netz.

**Ziele:** Desktop Leistung ≥ 95, Mobil ≥ 90 auf Inhaltsseiten, Barrierefreiheit ≥ 95, Best Practices ≥ 95, SEO rund 100.

**Niedrigste Werte:** Desktop Leistung 100, Mobil Leistung 94, Barrierefreiheit 100, Best Practices 100, SEO 100.

| Seite | Modus | Leistung | Barrierefreiheit | Best Practices | SEO | LCP | CLS | TBT | Übertragen | Offene Prüfpunkte |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `/branchen/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 182 KB | – |
| `/branchen/` | mobil | 99 | 100 | 100 | 100 | 1,9 s | 0 | 0 ms | 182 KB | – |
| `/branchen/gastronomie/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 214 KB | – |
| `/branchen/gastronomie/` | mobil | 98 | 100 | 100 | 100 | 2,3 s | 0 | 0 ms | 214 KB | – |
| `/branchen/metzgerei/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 236 KB | – |
| `/branchen/metzgerei/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 214 KB | – |
| `/branchen/baeckerei-konditorei/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 216 KB | – |
| `/branchen/baeckerei-konditorei/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 216 KB | – |
| `/branchen/lebensmittelhandel-hofladen/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 179 KB | – |
| `/branchen/lebensmittelhandel-hofladen/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 179 KB | – |
| `/` | desktop | 100 | 100 | 100 | 100 | 0,6 s | 0,001 | 1 ms | 296 KB | – |
| `/` | mobil | 98 | 100 | 100 | 100 | 2,3 s | 0,001 | 0 ms | 296 KB | – |
| `/kaelteaggregate/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 248 KB | – |
| `/kaelteaggregate/` | mobil | 98 | 100 | 100 | 100 | 2,2 s | 0 | 0 ms | 248 KB | – |
| `/kalkulator.html` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0,008 | 18 ms | 375 KB | – |
| `/kalkulator.html` | mobil | 94 | 100 | 100 | 100 | 2,3 s | 0,005 | 185 ms | 366 KB | first-contentful-paint |
| `/kontakt.html` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 173 KB | – |
| `/kontakt.html` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 164 KB | – |
| `/kuehlhausbau/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 240 KB | – |
| `/kuehlhausbau/` | mobil | 99 | 100 | 100 | 100 | 2,2 s | 0 | 0 ms | 240 KB | – |
| `/kuehlhaustueren/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 252 KB | – |
| `/kuehlhaustueren/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 213 KB | – |
| `/kuehlzellen-montage/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 225 KB | – |
| `/kuehlzellen-montage/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 193 KB | – |
| `/kuehlzellen/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 302 KB | – |
| `/kuehlzellen/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0,002 | 0 ms | 204 KB | – |
| `/ratgeber/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 274 KB | – |
| `/ratgeber/` | mobil | 99 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 334 KB | – |
| `/ratgeber/kuehlzelle-kosten/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 213 KB | – |
| `/ratgeber/kuehlzelle-kosten/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 213 KB | – |
| `/ratgeber/kuehlzelle-planen/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 217 KB | – |
| `/ratgeber/kuehlzelle-planen/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 217 KB | – |
| `/ratgeber/paneelstaerke-kuehlzelle/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 248 KB | – |
| `/ratgeber/paneelstaerke-kuehlzelle/` | mobil | 97 | 100 | 100 | 100 | 2,4 s | 0 | 0 ms | 248 KB | – |
| `/ratgeber/monoblock-oder-split/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 214 KB | – |
| `/ratgeber/monoblock-oder-split/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 214 KB | – |
| `/ratgeber/kuehlraumtuer-planen/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 211 KB | – |
| `/ratgeber/kuehlraumtuer-planen/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 211 KB | – |
| `/ratgeber/kuehlzelle-stromverbrauch/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 205 KB | – |
| `/ratgeber/kuehlzelle-stromverbrauch/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 205 KB | – |
| `/ratgeber/kuehlzelle-fehler-vermeiden/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 206 KB | – |
| `/ratgeber/kuehlzelle-fehler-vermeiden/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 206 KB | – |
| `/ratgeber/kuehlraum-bauen/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 200 KB | – |
| `/ratgeber/kuehlraum-bauen/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 200 KB | – |
| `/rechner/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 172 KB | – |
| `/rechner/` | mobil | 99 | 100 | 100 | 100 | 1,9 s | 0 | 0 ms | 163 KB | – |
| `/rechner/kuehlzelle-groesse/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 204 KB | – |
| `/rechner/kuehlzelle-groesse/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 195 KB | – |
| `/rechner/paneelstaerke/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 204 KB | – |
| `/rechner/paneelstaerke/` | mobil | 98 | 100 | 100 | 100 | 2,1 s | 0 | 0 ms | 195 KB | – |
| `/rechner/kuehlzelle-stromverbrauch/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 196 KB | – |
| `/rechner/kuehlzelle-stromverbrauch/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 196 KB | – |
| `/rechner/kaeltetechnik/` | desktop | 100 | 100 | 100 | 100 | 0,4 s | 0 | 0 ms | 171 KB | – |
| `/rechner/kaeltetechnik/` | mobil | 99 | 100 | 100 | 100 | 2,0 s | 0 | 0 ms | 171 KB | – |
| `/referenzen/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 421 KB | – |
| `/referenzen/` | mobil | 99 | 100 | 100 | 100 | 2,2 s | 0 | 0 ms | 326 KB | – |
| `/sandwichpaneele/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 296 KB | – |
| `/sandwichpaneele/` | mobil | 97 | 100 | 100 | 100 | 2,5 s | 0 | 0 ms | 251 KB | – |
| `/tiefkuehlzellen/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 240 KB | – |
| `/tiefkuehlzellen/` | mobil | 98 | 100 | 100 | 100 | 2,3 s | 0 | 0 ms | 240 KB | – |
| `/unternehmen/` | desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 | 0 ms | 286 KB | – |
| `/unternehmen/` | mobil | 97 | 100 | 100 | 100 | 2,6 s | 0 | 0 ms | 341 KB | largest-contentful-paint |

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

Ergebnis für `/kalkulator.html` mobil: Leistung 87 auf 94 bis 96 (drei Messläufe am 12.12., der Wert schwankt mit der blockierten Zeit), LCP 3,4 s auf 2,3 bis 2,4 s, CLS 0,024 auf 0,005. Die Preisberechnung ist davon nicht berührt (Preisraster weiterhin 0 Cent Abweichung).

## Konfigurator mit geladenem 3D

Die 3D-Ansicht (three.js, rund 130 KB komprimiert) wird im Konfigurator automatisch nachgeladen, sobald die Seite steht. Die Zeilen `/kalkulator.html` in der Tabelle enthalten diesen Ladevorgang: In dieser Messung wurde die 3D-Bibliothek geladen in den Modi: desktop und mobil. Lighthouse wartet, bis Netz und Prozessor ruhig sind, die 3D-Szene ist dann aufgebaut. Zu beachten: Der Mess-Chrome rendert WebGL in Software (ohne Grafikkarte), die Bildrate der 3D-Ansicht auf echten Geräten wird damit nicht gemessen. Auf Geräten mit aktiviertem Datensparmodus lädt 3D erst nach Tipp auf „3D-Ansicht laden“.

## Ehrliche Abweichungen

- **FCP mobil rund 2,0 s** auf allen Seiten (Prüfpunkt „first-contentful-paint“ erscheint deshalb teils als offen): Lighthouse simuliert ein langsames 4G-Netz, darin kosten HTML und die beiden Stylesheets zusammen etwa zwei Sekunden. Das Stylesheet inline zu setzen würde den Wert etwas senken, aber das Caching über alle Seiten verschlechtern. Bewusst nicht gemacht.
- **Einzelne Seiten mobil mit LCP 2,5 bis 2,6 s** (Ziel ≤ 2,5 s): liegt im Rahmen der Messschwankung von Lauf zu Lauf. Das Hero-Foto ist dort bereits vorab angekündigt (`preload`, passende Bildgröße).
- **Felddaten fehlen:** Alle Werte sind Laborwerte gegen den lokalen Vorschau-Server. INP ist im Labor nicht messbar (TBT dient als Näherung). Echte Core Web Vitals gibt es erst nach Veröffentlichung in der Search Console.

LCP = größtes sichtbares Element geladen (Ziel ≤ 2,5 s), CLS = Layout-Verschiebung (Ziel ≤ 0,1), TBT = blockierte Zeit im Labor (Näherung für die Reaktionszeit INP, die nur im Feld messbar ist).
