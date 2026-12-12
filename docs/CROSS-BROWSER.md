# Cross-Browser-Prüfung

Stand: 12.12.2026, 16:32:15. Werkzeug: Playwright 1.66.0, `node tests/tools/cross-browser.mjs`. Lokale Vorschau, fremde Server blockiert.

| Motor | Version | Status | Seitenaufrufe | Dauer |
|---|---|---|---:|---:|
| Chrome (Chromium) | 158.0.8127.108 | alle Prüfungen bestanden | 70 | 235 s |
| Firefox (Gecko) | 162.0 | alle Prüfungen bestanden | 70 | 214 s |
| WebKit (Safari-Motor) | 27.2 | alle Prüfungen bestanden | 70 | 231 s |

## Prüfungen

| Prüfung | Chrome (Chromium) | Firefox (Gecko) | WebKit (Safari-Motor) |
|---|---|---|---|
| 35 Seiten × 2 Breiten ohne Konsolenfehler, Überlauf, fehlende Bilder | bestanden | bestanden | bestanden |
| Mega-Menü öffnet per Klick und schließt mit Esc | bestanden | bestanden | bestanden |
| Mobilmenü öffnet und schließt, Kontaktleiste erscheint nach dem Scrollen | bestanden | bestanden | bestanden |
| Referenzen: Filter und Lightbox (Öffnen, Weiter, Esc) | bestanden | bestanden | bestanden |
| Konfigurator desktop: Startpreis 2.842,00 € | bestanden | bestanden | bestanden |
| Konfigurator desktop: Ansicht steht (3D oder 2D-Ersatz) | bestanden | bestanden | bestanden |
| Konfigurator desktop: Preis der Oberfläche = Preiskern nach Änderung (Tiefkühlzelle 4 × 3 m) | bestanden | bestanden | bestanden |
| Konfigurator desktop: Grundriss wird gezeichnet | bestanden | bestanden | bestanden |
| Konfigurator desktop: Tür im Grundriss per Pfeiltaste verschiebbar | bestanden | bestanden | bestanden |
| Konfigurator desktop: mit „Weiter“ bis zur Übersicht | bestanden | bestanden | bestanden |
| Konfigurator desktop: Preisleiste ohne Überlappung (Preis, Schaltflächen) | bestanden | bestanden | bestanden |
| Konfigurator desktop: PDF wird im Browser erzeugt | bestanden | bestanden | bestanden |
| Konfigurator desktop: teilbarer Link stellt die Konfiguration her | bestanden | bestanden | bestanden |
| Konfigurator desktop: Anfrage-Dialog öffnet mit Konfigurationsnummer | bestanden | bestanden | bestanden |
| Konfigurator desktop: leeres Formular wird nicht gesendet (Pflichtfelder) | bestanden | bestanden | bestanden |
| Konfigurator desktop: keine Konsolenfehler | bestanden | bestanden | bestanden |
| Konfigurator mobil: Startpreis 2.842,00 € | bestanden | bestanden | bestanden |
| Konfigurator mobil: Ansicht steht (3D oder 2D-Ersatz) | bestanden | bestanden | bestanden |
| Konfigurator mobil: Preis der Oberfläche = Preiskern nach Änderung (Tiefkühlzelle 4 × 3 m) | bestanden | bestanden | bestanden |
| Konfigurator mobil: Grundriss wird gezeichnet | bestanden | bestanden | bestanden |
| Konfigurator mobil: mit „Weiter“ bis zur Übersicht | bestanden | bestanden | bestanden |
| Konfigurator mobil: Preisleiste ohne Überlappung (Preis, Schaltflächen) | bestanden | bestanden | bestanden |
| Konfigurator mobil: PDF wird im Browser erzeugt | bestanden | bestanden | bestanden |
| Konfigurator mobil: teilbarer Link stellt die Konfiguration her | bestanden | bestanden | bestanden |
| Konfigurator mobil: Anfrage-Dialog öffnet mit Konfigurationsnummer | bestanden | bestanden | bestanden |
| Konfigurator mobil: leeres Formular wird nicht gesendet (Pflichtfelder) | bestanden | bestanden | bestanden |
| Konfigurator mobil: keine Konsolenfehler | bestanden | bestanden | bestanden |
| Kontaktformular: Pflichtfelder greifen, Karte lädt erst nach Zustimmung | bestanden | bestanden | bestanden |
| Planungshilfen: Größenfinder rechnet bei Eingabe neu, Kältetechnik-Berater zeigt eine Tendenz | bestanden | bestanden | bestanden |
| Mobil 390 px: 3D-Steuerleiste vollständig sichtbar, nichts abgeschnitten, kein Wischen | bestanden | bestanden | bestanden |
| Mobil 390 und 320 px: Vergleichstabellen als Karten, keine Spalte außerhalb des Bildschirms | bestanden | bestanden | bestanden |
| Mobil 320 px: Leistungsseiten und Übersicht der Planungshilfen ohne Überlauf und ohne abgeschnittenen Kopfbereich | bestanden | bestanden | bestanden |
| Tiefkühlung mit 80 mm: Sonderfall-Hinweis mit Bestätigung, Preis unverändert | bestanden | bestanden | bestanden |

3D-Ansicht im Konfigurator je Motor (Desktop / Mobil): Chrome (Chromium): 3d / 3d · Firefox (Gecko): 3d / 3d · WebKit (Safari-Motor): 3d / 3d. „3d“ = WebGL-Ansicht, „ersatz“ = isometrische 2D-Darstellung, weil der Test-Browser kein WebGL bereitstellt.

## Einordnung

- **Firefox und WebKit sind geprüft**, aber mit den Test-Browsern von Playwright unter Windows, ohne Bildschirm (headless). Die Browser liegen im Arbeitsordner `_work/pw-browsers` (nicht versioniert).
- **WebKit ist der Motor von Safari, aber nicht Safari selbst.** Geprüft ist damit Layout, JavaScript, Formulare, 3D und PDF im WebKit-Motor. **Ungeprüft** bleiben: Safari auf macOS und iOS mit echten Geräten (Schriftglättung, Adressleiste, sichere Bereiche am Rand, Zoom bei Eingabefeldern, Wischgesten, WebGL auf Apple-Grafik, Teilen/Herunterladen des PDF in iOS).
- **Edge** ist nicht gesondert geprüft. Edge nutzt denselben Motor wie Chrome (Chromium).
- **Echte Android-Geräte** sind ungeprüft. Die mobile Prüfung simuliert 390 px Breite mit Touch.
- Die 3D-Ansicht lief in allen drei Motoren mit WebGL. Ohne WebGL greift die 2D-Ersatzdarstellung (eigener Test in `tests/e2e/konfigurator.test.mjs`).

## Gefundene und behobene Fehler

- **Preisleiste am Smartphone im letzten Schritt (alle Browser):** Der Preis lag unter der Schaltfläche „Preisdetails“, weil „Angebot anfordern“ zu breit war. Behoben: Am Smartphone heißt die Schaltfläche „Anfragen“. Neuer Test prüft die Preisleiste in allen Schritten von 320 bis 1440 px, auch mit sechsstelligem Preis.

## Hinweise ohne Handlungsbedarf

- Firefox meldet im unsichtbaren Testfenster „Skipped ViewTransition due to document being hidden“. Das ist ein Hinweis des Browsers zur weichen Überblendung zwischen Seiten, kein Fehler der Seite. In einem sichtbaren Fenster tritt er nicht auf. Die Prüfung blendet diese Meldung aus.
- Browser ohne Unterstützung für die Überblendung zwischen Seiten wechseln die Seite wie gewohnt.
## Hinweise ohne Handlungsbedarf

- Firefox meldet im unsichtbaren Testfenster „Skipped ViewTransition due to document being hidden“. Das ist ein Hinweis des Browsers zur weichen Überblendung zwischen Seiten, kein Fehler der Seite. In einem sichtbaren Fenster tritt er nicht auf. Die Prüfung blendet diese Meldung aus.
- Browser ohne Unterstützung für die Überblendung zwischen Seiten wechseln die Seite wie gewohnt.

## Korrekturrunde 5 (12.12.2026)

Vier Prüfungen sind neu und laufen in allen drei Motoren: 3D-Steuerleiste bei 390 px (alle neun Schaltflächen sichtbar, zwei Zeilen, kein Wischen), Vergleichstabellen als Karten bei 390 und 320 px, Leistungsseiten und Übersicht der Planungshilfen bei 320 px ohne Überlauf, Sonderfall 80 mm im Tiefkühlbereich. Damit sind es 33 Prüfungen je Browser. Bilder: `docs/screens/cross-browser/*-3d-steuerung-390.jpg` und `*-tabelle-karten-390.jpg`.
