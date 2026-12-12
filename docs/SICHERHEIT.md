# Sicherheits- und Datenschutzprüfung

Stand: 12.12.2026. Geprüft wurde der Arbeitsstand im Zweig `fable/konfigurator-2-20261211` (lokal, nichts veröffentlicht).
Automatisierte Prüfung: `tests/e2e/sicherheit.test.mjs` (9 Tests, alle grün), Aufruf `npm run test:e2e -- sicherheit`.

## Ergebnis in Kürze

| Bereich | Ergebnis | Beleg |
|---|---|---|
| Schlüssel und Zugangsdaten im Repository | keine gefunden | Mustersuche über alle versionierten Dateien, Test „Veröffentlichung“ |
| `_build/private` (lesbare Preisquelle) und `_intern` | nicht versioniert, nicht in der Historie, nicht erreichbar | `.gitignore`, `git log --all`, Vorschau-Server antwortet 404 |
| Fremdserver beim Seitenaufruf | keine Anfrage ohne Zutun des Besuchers | Test „Datenschutz“, dazu 31 Seiten × 3 Breiten in `seiten.test.mjs` |
| XSS über Adress-Parameter, Link und Browser-Speicher | nicht ausnutzbar | 4 Tests mit Schadtext in jedem Feld |
| XSS über das PDF | nicht ausnutzbar | PDF aus manipuliertem Zustand erzeugt, nichts ausgeführt |
| Formular-Spam-Schutz | Honeypot vorhanden, Captcha des Dienstes ist abgeschaltet (Bestand) | Test „Formulare“, Empfehlung unten |
| Datei-Upload | bewusst nicht vorhanden | Test „Formulare“ |
| Content-Security-Policy | neu eingeführt, ohne `unsafe-inline` und ohne `eval` für Skripte | Test „Content-Security-Policy“ |

Es wurde kein Befund gefunden, der eine Veröffentlichung verhindert. Drei Punkte brauchen eine Entscheidung von Mert (Abschnitt „Offene Punkte“).

## 1. Schlüssel, Zugangsdaten, interne Dateien

- Mustersuche in allen versionierten Textdateien nach privaten Schlüsseln, AWS-, GitHub-, Google-, Slack- und API-Schlüsseln sowie nach `passwort/api_key/secret/token = "…"`: kein Treffer.
- Versionierte Dateien enthalten keine `.env`, `.pem`, `.key`, `.xlsx`, `.csv`, `.docx`, `.map`, `.bak`, `.zip`.
- `_build/private/` (lesbare Preisformel `calc.src.js`, `preis-kern.src.js`) und `_intern/` stehen in `.gitignore`, sind nicht versioniert und tauchen auch in der gesamten Historie aller Zweige nicht auf.
- Online liegt nur der verschleierte Preiskern `assets/js/calc.js` (keine Kommentare, keine sprechenden Namen).
- `docs/` und `tests/` enthalten keine Preisformel. Die Tests enthalten nur Ergebnispreise, die jeder Besucher im Konfigurator sieht.
- Das Repository ist öffentlich. `docs/`, `tests/`, `_build/` (ohne `private`) sind dort lesbar, werden aber nicht als Website ausgeliefert.

## 2. Was veröffentlicht wird und was nicht

- `_config.yml` schließt von der Auslieferung aus: `_build`, `_intern`, `docs`, `tests`, `_work`, `node_modules`, `package.json`, `package-lock.json`, alle `*.md`. Die Datei wird bei jedem Build neu geschrieben.
- Der lokale Vorschau-Server bildet diese Ausschlüsse nach. Getestet mit 404: `/_build/private/calc.src.js`, `/_build/private/preis-kern.src.js`, `/_build/lib.mjs`, `/_intern/`, `/docs/…`, `/tests/…`, `/package.json`, `/node_modules/…`, `/_work/`, `/.git/config`, Pfad mit `..`.
- Grenze der Prüfung: Ob GitHub Pages die Ausschlüsse genauso anwendet, lässt sich erst nach einer Veröffentlichung von außen prüfen. Prüfschritt steht in `docs/DEPLOYMENT-ROLLBACK.md`.

## 3. Fremdserver und Datenschutz

- Schriften, Skripte, Stylesheets, Bilder, three.js und jsPDF liegen auf dem eigenen Server. Kein CDN, keine Web-Schriften von Dritten.
- Beim Aufruf und bei der Bedienung aller geprüften Seiten (auch Konfigurator bis zur Übersicht) geht keine Anfrage an fremde Server. Es wird kein Cookie gesetzt.
- Verbindungen zu Dritten entstehen nur durch eine Handlung des Besuchers:
  - Absenden eines Formulars: `formsubmit.co` (bestehende Infrastruktur, unverändert).
  - Karte auf der Kontaktseite: Google Maps erst nach Klick auf „Karte laden“ bzw. Zustimmung.
  - Klick auf einen WhatsApp-, Telefon-, E-Mail- oder Google-Maps-Link.
- Statistik: Es ist keine Mess-ID hinterlegt (`ga4: null`), es wird nichts geladen. Die Ereignisse des Konfigurators landen nur in einer Liste im Browser.
- Browser-Speicher: nur `ep_konfig_v3` (Konfigurationswerte ohne Personendaten und ohne Preis) und nach einer Entscheidung im Hinweis `ep_consent`. In der Sitzung zusätzlich die Konfigurationsnummer für die Danke-Seite.
- Teilbarer Link: enthält nur Konfigurationsparameter im Fragment (`#k=…`), keinen Preis und keine Personendaten. Das Fragment wird nicht an den Server übertragen.
- Alle Links mit `target="_blank"` tragen `rel="noopener"`. Keine `http://`-Adressen.

## 4. XSS: Eingaben aus der Adresse, dem Link und dem Speicher

Geprüfte Eingänge und Ergebnis:

| Eingang | Schutz | Test |
|---|---|---|
| `/kalkulator.html?typ=&beispiel=&modus=&L=&B=&boden=` | Texte nur gegen feste Listen, Maße nur als Zahl im erlaubten Bereich | Schadtext in jedem Parameter, alle Schritte und Grundriss durchlaufen |
| `#k=…` (teilbarer Link) | `dekodiere` und `normalisiere`: nur bekannte Schlüssel, feste Listen, Zahlen begrenzt, höchstens 4 Zellen und 30 Positionen | Link mit Schadtext in jedem Feld, kaputte und übergroße Links |
| `localStorage` (`ep_konfig_v3`) | dieselbe Bereinigung wie beim Link | manipulierter Speicher, auch mit unbekannten Schlüsseln |
| Freitext „Temperatur“ je Zelle | nur Ziffern, Vorzeichen, Komma, Punkt, höchstens 6 Zeichen | im Link- und Speichertest enthalten |
| `/danke.html?k=…` und Sitzungsspeicher | Anzeige nur bei exaktem Muster `EP-JJMMTT-XXXXX`, Ausgabe als reiner Text | Schadtext, angehängter Schadtext, defekte Kodierung |
| `/referenzen/#filter=…` | nur Kleinbuchstaben, Abgleich mit vorhandenen Filtern | Schadtext im Fragment |
| `/kontakt.html?projekt=…` | nur Kleinbuchstaben, wählt höchstens ein vorhandenes Feld aus | Schadtext im Parameter |
| Kurzadressen `/kalkulator`, `/danke` | Weiterleitung nur auf den festen eigenen Pfad | Schadtext in der Abfrage |

In allen Fällen wurde kein Skript ausgeführt, kein fremdes Element eingefügt und kein Dialog geöffnet. Ausgaben, die über `innerHTML` laufen, werden vorher maskiert oder bestehen nur aus Zahlen und festen Texten.

**PDF:** Das PDF entsteht im Browser mit jsPDF. Texte werden als Text gesetzt (kein HTML), der Grundriss als Bild. Ein PDF aus einem manipulierten Zustand wurde erzeugt, ohne dass etwas ausgeführt wurde. Das PDF enthält keine Eingaben aus dem Anfrageformular.

**Planungshilfen (`/rechner/`):** lesen nur Zahlen und feste Auswahlwerte, die Ergebnisse bestehen aus Zahlen und festen Texten.

## 5. Content-Security-Policy (neu)

GitHub Pages erlaubt keine eigenen Antwort-Header. Deshalb setzt der Build auf jeder Seite ein Meta-Element:

```
default-src 'self'; script-src 'self' 'sha256-…'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:;
font-src 'self'; connect-src 'self'; frame-src https://maps.google.com https://www.google.com;
form-action 'self' https://formsubmit.co https://www.europaneel.de; base-uri 'self'; object-src 'none'; worker-src 'self' blob:
```

- Skripte nur von der eigenen Adresse. Die wenigen kurzen Inline-Skripte sind über ihren Prüfwert freigegeben, den der Build je Seite berechnet. Kein `unsafe-inline`, kein `eval`.
- Formulare dürfen nur an die eigene Adresse und an `formsubmit.co` senden, Rahmen nur Google Maps laden.
- Getestet: alle Seiten ohne Verstoß, 3D, PDF, Preiskern und Karte funktionieren. Gegenprobe: eingeschleustes Inline-Skript, fremdes Skript und `eval` werden blockiert.
- Grenzen: `style-src` braucht `unsafe-inline`, weil einzelne Elemente Stil-Attribute tragen. `frame-ancestors` (Schutz vor Einbettung in fremde Seiten) und HSTS lassen sich per Meta-Element nicht setzen. HTTPS erzwingt GitHub Pages über die Einstellung „Enforce HTTPS“.
- Wird später eine Statistik-ID hinterlegt, ergänzt der Build die nötigen Google-Adressen automatisch.
- Wer ein Inline-Skript ändert, muss neu bauen (`npm run build`), sonst blockiert der Browser es.

## 6. Formulare und Spam-Schutz

- Ziel, Methode und Feldnamen beider Formulare sind unverändert (`https://formsubmit.co/info@europaneel.de`, POST).
- Honeypot `_honey` ist in beiden Formularen vorhanden, unsichtbar und nicht per Tabulator erreichbar.
- `_captcha=false`: Das Captcha des Formulardienstes ist wie bisher abgeschaltet. Der Schutz besteht damit aus dem Honeypot und den Filtern des Dienstes.
- Rücksprung `_next` zeigt fest auf `https://www.europaneel.de/danke.html`.
- Pflichtfelder und E-Mail-Prüfung im Browser, Hinweis mit Link zur Datenschutzerklärung direkt am Formular.
- Kein Datei-Upload: Mit dem Formulardienst nicht sicher lösbar (keine Prüfung von Dateityp und Größe auf eigener Seite). Pläne und Fotos kommen per E-Mail nach der Anfrage.
- Tests senden nie an echte Empfänger: Alle fremden Adressen sind in der Testumgebung blockiert, `formsubmit.co` wird durch eine Attrappe ersetzt.

## 7. Preislogik und Manipulation

Die Website ist statisch, der Richtpreis wird im Browser berechnet. Ein Besucher kann die Anzeige in seinem eigenen Browser verändern. Daraus entsteht höchstens eine Anfrage mit falschem Richtpreis, nie ein verbindliches Angebot. Europaneel prüft den Preis beim Angebot anhand der Konfiguration. Die Konfigurationsnummer entsteht im Browser und ist kein Nachweis.

## 8. Abhängigkeiten

- Ausgeliefert werden nur three.js 0.170 und jsPDF 4.2 (lokal gebündelt, Lizenztexte in `/assets/js/konfig/LIZENZEN.txt`). jsPDF wird ohne die optionalen Zusätze `html2canvas`, `dompurify`, `canvg` gebündelt.
- Entwicklungswerkzeuge (esbuild, Playwright, Lighthouse, axe-core, javascript-obfuscator) laufen nur lokal und werden nicht veröffentlicht.
- `npm audit` wurde in dieser Prüfung nicht ausgeführt (keine Abfrage externer Dienste aus der Arbeitsumgebung). Empfehlung: vor der Veröffentlichung einmal `npm audit --omit=dev` auf einem Entwicklerrechner.

## Offene Punkte für Mert

1. **Captcha des Formulardienstes:** bleibt wie bisher aus. Wenn Spam zunimmt, `_captcha` in beiden Formularen auf `true` setzen (eine Zeile je Formular). Nachteil: Besucher sehen vor dem Absenden eine Zwischenseite von formsubmit.co.
2. **Datenschutzerklärung:** Die lokale Zwischenspeicherung des Konfigurators und die zusätzlichen Formularfelder sollten dort erwähnt werden. Entwurf in `docs/RECHT-ANPASSUNGEN.md`, Änderung nur mit Freigabe.
3. **E-Mail-Adresse im Formularziel:** `info@europaneel.de` steht wie bisher lesbar im Quelltext. formsubmit.co bietet eine verschlüsselte Zieladresse an. Umstellung nur durch den Inhaber des Postfachs möglich.

## Nicht geprüft

- Verhalten der veröffentlichten Seite bei GitHub Pages (Antwort-Header, HTTPS-Erzwingung, tatsächliche Ausschlüsse): erst nach Veröffentlichung prüfbar.
- Sicherheit und Datenschutz des Dienstes formsubmit.co selbst und des E-Mail-Postfachs.
- Rechtliche Bewertung (DSGVO-Texte, Auftragsverarbeitung): nicht Teil dieser technischen Prüfung.

## Nachtrag Korrekturrunde 5 (12.12.2026): Grenzen der Schutzwirkung

Anlass: Befund aus der Gegenprüfung (Jan). Dieser Abschnitt sagt klar, was die Maßnahmen leisten und was nicht, damit keine stärkere Schutzwirkung angenommen wird, als tatsächlich besteht.

### Content-Security-Policy als Meta-Element

- GitHub Pages erlaubt keine eigenen Antwort-Header. Die Richtlinie steht deshalb als `<meta http-equiv="Content-Security-Policy">` in jeder Seite.
- **Per Meta-Element nicht möglich** (der Browser ignoriert diese Angaben dort): `frame-ancestors` (Schutz gegen Einbettung in fremde Rahmen), `report-uri` und `report-to` (Meldungen über Verstöße), `sandbox`.
- **Nur als Header möglich und deshalb nicht gesetzt:** `Strict-Transport-Security` (HSTS), `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` als Header, `Permissions-Policy`.
- Folge für die Einbettung in fremde Rahmen: Es gibt keinen Schutz auf Protokollebene. Der Preiskern verweigert in einem fremden Rahmen und auf fremden Domains die Preisausgabe (Unit-Test „Lizenzsperre“). Das schützt die Preislogik, ist aber kein allgemeiner Schutz gegen Clickjacking.
- Folge für HTTPS: GitHub Pages leitet mit der Einstellung „Enforce HTTPS“ auf `https://` um. Ein HSTS-Header der eigenen Domain lässt sich dort nicht einstellen. Ob und welche Header GitHub selbst sendet, ist erst an der Live-Seite prüfbar (Prüfliste in `docs/DEPLOYMENT-ROLLBACK.md`).
- `style-src` enthält `'unsafe-inline'` (Inline-Styles des Bestands und der Bibliotheken). Skripte sind davon nicht betroffen: `script-src` erlaubt nur eigene Dateien und einzelne Inline-Skripte über ihren SHA-256-Prüfwert.
- Die Meta-Richtlinie wirkt erst ab der Stelle im Dokument, an der sie steht. Sie steht deshalb als zweites Element im `<head>`, direkt nach der Zeichensatz-Angabe.
- Wer mehr braucht (Header, HSTS, `frame-ancestors`): Das geht nur mit einem vorgeschalteten Dienst oder anderem Hosting. Beides ist eine Entscheidung von Mert und nicht Teil dieses Projekts.

### Spam-Schutz der Formulare

- Vorhanden: ein für Menschen unsichtbares Feld `_honey` (Honeypot). Füllt ein Automat es aus, verwirft der Formulardienst die Anfrage.
- `_captcha=false` ist die **Vorgabe des bestehenden Formulardienstes in der bisherigen Einrichtung** und wurde unverändert übernommen. Das Captcha des Dienstes ist damit aus.
- Grenze: Die Prüfung der Pflichtfelder läuft im Browser. Wer das Formular umgeht und direkt an die Adresse des Dienstes sendet, wird davon nicht aufgehalten. Dagegen wirken nur der Honeypot und die Filter des Dienstes selbst.
- Die Empfängeradresse `info@europaneel.de` steht im Quelltext der Seite (Formularziel). Das ist bei diesem Dienst nicht vermeidbar und war schon bisher so.
- Bei mehr Spam: `_captcha` in beiden Formularen auf `true` setzen (eine Zeile je Formular in `_build/pages/kontakt.mjs` und `_build/pages/kalkulator.mjs`). Der Besucher muss dann beim Dienst ein Captcha lösen, das von einem Dritten kommt: vorher mit der Datenschutzerklärung abgleichen (`docs/RECHT-ANPASSUNGEN.md`).
- Ungeprüft: echter Versand und Zustellung. Getestet ist nur gegen eine Attrappe, es wurde keine Anfrage an echte Empfänger gesendet.

### Preisabsicherung

- Die Website ist statisch. Der Richtpreis wird im Browser des Besuchers berechnet, es gibt keinen Server, der ihn nachrechnet.
- Wer den Browser manipuliert, kann sich einen beliebigen Betrag anzeigen lassen und in die Felder `Kalkulierter_Preis` und `Preisuebersicht` der Anfrage schreiben. **Diese Felder sind deshalb nie eine Preiszusage.**
- **Die Preisabsicherung erfolgt ausschließlich über die spätere Angebotsprüfung durch Europaneel:** Jede Anfrage wird anhand der Konfiguration (Maße, Boden, Tür) neu kalkuliert, verbindlich ist nur das schriftliche Angebot. So steht es auch im Konfigurator, im PDF und in der Anfrage („unverbindlich, im Browser berechnet“).
- Was die Tests absichern, ist etwas anderes: dass die unveränderte Seite denselben Preis zeigt wie die bisherige Online-Logik (62.374 Kombinationen, 0 Cent Abweichung).
- Die Verschleierung von `assets/js/calc.js` erschwert das Abschreiben der Formel, verhindert es aber nicht. Die lesbare Quelle liegt nicht im Repository.

### Planungshilfen und Konfigurator-Hinweise

- Die Bestätigung „Bitte im Angebot prüfen lassen“ (80 mm im Tiefkühlbereich) läuft ebenfalls nur im Browser. Sie ist ein Hinweis für den Besucher und eine Notiz in der Anfrage, keine technische Sperre.
- Die Planungshilfen rechnen im Browser, übertragen und speichern nichts.
