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

## Korrekturrunde 5 (12.12.2026)

Vier Prüfungen sind neu und laufen in allen drei Motoren: 3D-Steuerleiste bei 390 px (alle neun Schaltflächen sichtbar, zwei Zeilen, kein Wischen), Vergleichstabellen als Karten bei 390 und 320 px, Leistungsseiten und Übersicht der Planungshilfen bei 320 px ohne Überlauf, Sonderfall 80 mm im Tiefkühlbereich. Damit sind es 33 Prüfungen je Browser. Bilder: `docs/screens/cross-browser/*-3d-steuerung-390.jpg` und `*-tabelle-karten-390.jpg`.
