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

Die 3D-Ansicht (three.js, rund 130 KB komprimiert) wird im Konfigurator automatisch nachgeladen, sobald die Seite steht. Die Zeilen `/kalkulator.html` in der Tabelle enthalten diesen Ladevorgang: In dieser Messung wurde die 3D-Bibliothek geladen in den Modi: {{3D}}. Lighthouse wartet, bis Netz und Prozessor ruhig sind, die 3D-Szene ist dann aufgebaut. Zu beachten: Der Mess-Chrome rendert WebGL in Software (ohne Grafikkarte), die Bildrate der 3D-Ansicht auf echten Geräten wird damit nicht gemessen. Auf Geräten mit aktiviertem Datensparmodus lädt 3D erst nach Tipp auf „3D-Ansicht laden“.

## Ehrliche Abweichungen

- **FCP mobil rund 2,0 s** auf allen Seiten (Prüfpunkt „first-contentful-paint“ erscheint deshalb teils als offen): Lighthouse simuliert ein langsames 4G-Netz, darin kosten HTML und die beiden Stylesheets zusammen etwa zwei Sekunden. Das Stylesheet inline zu setzen würde den Wert etwas senken, aber das Caching über alle Seiten verschlechtern. Bewusst nicht gemacht.
- **Einzelne Seiten mobil mit LCP 2,5 bis 2,6 s** (Ziel ≤ 2,5 s): liegt im Rahmen der Messschwankung von Lauf zu Lauf. Das Hero-Foto ist dort bereits vorab angekündigt (`preload`, passende Bildgröße).
- **Felddaten fehlen:** Alle Werte sind Laborwerte gegen den lokalen Vorschau-Server. INP ist im Labor nicht messbar (TBT dient als Näherung). Echte Core Web Vitals gibt es erst nach Veröffentlichung in der Search Console.

## Korrekturrunde 5 (12.12.2026): Layout-Verschiebung durch die neue 3D-Steuerleiste gefunden und behoben

Nach dem Umbau der 3D-Steuerleiste am Smartphone (Leiste unter dem Bild, mit Umbruch) fiel `/kalkulator.html` mobil in der ersten Messung auf Leistung 92, CLS 0,091. Ursache: Die Schaltflächen der Kameras erscheinen erst, wenn die 3D-Ansicht geladen ist. Dadurch wuchs die Leiste von einer auf zwei Zeilen (55 auf 98 px, unter 375 px auf 141 px) und schob den Inhalt darunter nach unten.

Behoben: Die Höhe der Leiste ist im Ladezustand bereits reserviert (`assets/css/calc.css`, `min-height` für die Zustände „lädt“ und „3D“). Ergebnis in der Messung danach: Leistung 97, CLS 0,004. Ein Test prüft bei 412, 390, 375, 360 und 320 px, dass die Leiste im Ladezustand genauso hoch ist wie danach (`tests/e2e/konfigurator.test.mjs`). Alle Zahlen in der Tabelle oben stammen aus dem vollständigen Lauf nach dieser Behebung.
