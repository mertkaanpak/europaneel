# Möglicher Anpassungsbedarf an Rechtstexten (nur Hinweise, nichts geändert)

Stand: 12.12.2026 (Korrekturrunde 5). Impressum, AGB und Datenschutzerklärung wurden **nicht** verändert. Dieses Dokument beschreibt für Mert und die Rechtsberatung, welche Daten die Website tatsächlich verarbeitet, damit die Datenschutzerklärung dagegen geprüft werden kann. Es ist eine technische Beschreibung und keine Rechtsberatung.

## 1. Befund aus der Teamprüfung (Jan, 12.12.2026)

Die Datenschutzerklärung (`/datenschutz/`, Abschnitte 3 b und 4) bildet den Anfrageweg nicht vollständig ab:

| Punkt | Was im Rechtstext steht | Was die Website tut |
|---|---|---|
| Formulardienst | „Kontaktformular“, ohne einen Dienstleister zu nennen | Beide Formulare senden per POST an `formsubmit.co` (externer Dienst), der die Anfrage als E-Mail an `info@europaneel.de` zustellt. Das war schon vor dem Relaunch so |
| reCAPTCHA | „Google Maps und Google reCAPTCHA erst nach Ihrer ausdrücklichen Einwilligung“ | Es ist kein reCAPTCHA eingebunden. Das Captcha des Formulardienstes ist abgeschaltet (`_captcha=false`, Bestand), Spam-Schutz ist ein verstecktes Feld (`_honey`) |
| Konfigurator | nicht erwähnt | Zwischenstand im Browser-Speicher, zusätzliche Felder in der Anfrage (siehe unten) |
| Weitergabe an Dritte (Abschnitt 5) | „erfolgt nicht, es sei denn …“ | Der Formulardienst erhält den vollständigen Inhalt jeder Anfrage |

Zu klären durch Mert bzw. Rechtsberatung: Nennung des Formulardienstes als Empfänger, Rechtsgrundlage, Vertrag zur Auftragsverarbeitung mit dem Dienst, Drittlandübermittlung, Streichung oder Anpassung der reCAPTCHA-Passage, ein Satz zur Speicherung im Browser.

## 2. Datenfluss der Anfrage

```
Besucher füllt Formular aus  →  Klick auf „Absenden“
   →  Browser sendet POST an https://formsubmit.co/info@europaneel.de   (externer Dienst)
   →  Dienst stellt die Anfrage als E-Mail an info@europaneel.de zu      (Postfach Europaneel)
   →  Dienst leitet den Browser auf https://www.europaneel.de/danke.html (Feld _next)
```

- Vor dem Klick auf „Absenden“ wird nichts übertragen (automatisch geprüft: `tests/e2e/sicherheit.test.mjs`, Test „Datenschutz“).
- Europaneel betreibt keinen eigenen Server für Formulare. Die Website liegt als statische Dateien bei GitHub Pages.
- Eine Bestätigungs-E-Mail an den Anfragenden wird von der Website nicht ausgelöst.
- Nicht geprüft: was der Formulardienst speichert, wie lange, und wo. Das ergibt sich aus dessen Bedingungen, nicht aus dem Projekt.

### Felder des Kontaktformulars (`/kontakt.html`)

| Feld | Inhalt | Personenbezug |
|---|---|---|
| `Firma`, `Ansprechpartner`, `email`, `Telefon` | Angaben des Anfragenden | ja |
| `Standort` | Ort des Vorhabens | möglich |
| `Projektart`, `Kuehlbereich`, `Masse`, `Kaeltetechnik`, `Lieferung`, `Montage`, `Selbstabholung`, `Wunschtermin` | Angaben zum Vorhaben | nein |
| `Nachricht` | Freitext | möglich |
| `_subject`, `_template`, `_next`, `_captcha`, `_honey` | Steuerfelder des Formulardienstes (Betreff, Darstellung, Zielseite, Captcha aus, Spam-Falle) | nein |

### Felder der Anfrage aus dem Konfigurator (`/kalkulator.html`)

| Feld | Inhalt | Personenbezug |
|---|---|---|
| `Name`, `Firma`, `email`, `Telefon`, `Strasse`, `PLZ`, `Ort`, `Land` | Angaben des Anfragenden | ja |
| `Nachricht`, `Wunschtermin` | Freitext, Terminwunsch | möglich |
| `Konfiguration_Typ`, `Konfiguration_Masse`, `Konfiguration_Tuer`, `Kalkulierter_Preis`, `Service` | Kurzfassung der Konfiguration (Feldnamen wie bisher) | nein |
| `Konfigurationsnummer` (neu) | im Browser erzeugte Nummer `EP-JJMMTT-XXXXX` | nein, aber der Anfrage zugeordnet |
| `Konfiguration_Details` (neu) | alle gewählten Optionen als Text: Art, Maße, Boden, Paneelstärke, Türen, Kältetechnik-Wunsch, Zubehör, Lieferung. Seit Korrekturrunde 5 auch die Zeile „Sonderfall 80 mm im Tiefkühlbereich“ mit dem Stand der Bestätigung | nein |
| `Preisuebersicht` (neu) | Positionen des Richtpreises, netto, mit Hinweis „unverbindlich, im Browser berechnet“ | nein |
| `Paneel_Bestellliste` (neu) | Positionen der Paneel-Bestellliste (Typ, Stärke, Länge, Stück) | nein |
| `Konfiguration_Link` (neu) | Adresse, mit der Europaneel die Konfiguration öffnen kann (nur Konfigurationswerte, kein Preis, keine Personendaten) | nein |
| `Quelle` (neu) | fester Text, von welcher Seite die Anfrage kommt | nein |
| `_subject`, `_template`, `_next`, `_captcha`, `_honey` | Steuerfelder wie oben | nein |

Kein Datei-Upload. Keine versteckten Felder mit Geräte- oder Besucherdaten.

## 3. Speicherung im Browser des Besuchers

| Speicher | Schlüssel | Inhalt | Zweck | Löschung |
|---|---|---|---|---|
| `localStorage` | `ep_konfig_v3` | Zwischenstand des Konfigurators: Art, Maße, Boden, Tür, Paneelstärke, Kältetechnik-Wunsch, Zubehör, Lieferart, Bestellliste, aktueller Schritt, Zeitpunkt. **Keine** Personendaten, **kein** Preis, keine Eingaben aus dem Anfrageformular | „später weitermachen“ auf demselben Gerät | Schaltfläche „Zurücksetzen“ im Konfigurator oder Browserdaten löschen. Kein automatisches Ablaufdatum |
| `localStorage` | `ep_consent` | Entscheidung im Cookie-Hinweis (wie bisher) | Einwilligung merken | Browserdaten löschen |
| `sessionStorage` | `ep_konfig_nr` | Konfigurationsnummer nach dem Absenden | Anzeige auf der Danke-Seite | endet mit dem Schließen des Tabs |

- Der Inhalt verlässt den Browser nicht. Er wird erst mit dem Absenden der Anfrage in die Felder oben übernommen.
- Es wird kein Cookie gesetzt.
- Die Planungshilfen unter `/rechner/` speichern und übertragen nichts.
- Einschätzung ohne Gewähr: Die Speicherung dient einer vom Nutzer gewünschten Funktion (§ 25 Abs. 2 Nr. 2 TDDDG). Ob ein Satz in der Datenschutzerklärung nötig ist, entscheidet die Rechtsberatung.

## 4. Empfänger und Dritte im Überblick

| Empfänger | Wann | Was |
|---|---|---|
| GitHub Pages (Hosting) | bei jedem Seitenaufruf | technische Zugriffsdaten (IP-Adresse usw.), wie bisher |
| `formsubmit.co` | nur beim Absenden eines Formulars | alle Felder aus Abschnitt 2 |
| Postfach `info@europaneel.de` | nach Zustellung durch den Formulardienst | dieselben Felder |
| Google Maps | nur nach Klick auf „Karte laden“ bzw. Zustimmung | IP-Adresse und Kartenabruf, wie bisher |
| WhatsApp (`wa.me`), Telefon, E-Mail | nur beim Klick auf den jeweiligen Link | der Besucher wechselt in die jeweilige Anwendung |

Schriften, Skripte, 3D-Bibliothek (three.js) und PDF-Bibliothek (jsPDF) liegen auf dem eigenen Server, PDF und 3D entstehen vollständig im Browser. Lizenztexte: `/assets/js/konfig/LIZENZEN.txt`.

## 5. Weitere Punkte zur Prüfung

1. **Hinweistexte im Konfigurator:** „Richtpreis, unverbindlich, kein Angebot“, „netto, zzgl. MwSt.“, „Visualisierung, keine Fertigungszeichnung“. Bitte gegen die AGB prüfen.
2. **Einwilligungs-Checkbox am Formular:** nicht vorhanden (Bestand), nicht ergänzt.
3. **Urheberrechtszeile:** unverändert, das Wort „Kalkulator“ bleibt.
4. **WhatsApp:** Nummer +49 152 29383557 ist von Mert am 12.12.2026 bestätigt und bleibt aktiv. Ob die Datenschutzerklärung WhatsApp als Kontaktweg nennen soll, bitte mitprüfen.
