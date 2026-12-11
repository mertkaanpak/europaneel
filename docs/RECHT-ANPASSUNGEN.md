# Möglicher Anpassungsbedarf an Rechtstexten (nur Hinweise, nichts geändert)

Impressum, AGB und Datenschutzerklärung wurden nicht verändert. Durch den Konfigurator 2.0 ergeben sich diese Punkte zur Prüfung durch Mert bzw. Rechtsberatung:

1. **Lokale Speicherung im Browser.** Der Konfigurator legt den Zwischenstand unter `ep_konfig_v3` im `localStorage` ab (nur Auswahlwerte wie Maße, Tür, Zubehör; keine Personendaten, kein Preis). Beim Absenden wird die Konfigurationsnummer zusätzlich im `sessionStorage` (`ep_konfig_nr`) gehalten. Die Speicherung dient ausschließlich der vom Nutzer gewünschten Funktion „später weitermachen“ und wird über „Zurücksetzen“ gelöscht. Einschätzung (keine Rechtsberatung): technisch erforderlich im Sinne von § 25 Abs. 2 Nr. 2 TDDDG. Empfehlung: ein Satz in der Datenschutzerklärung.
2. **Formulardienst.** Anfragen gehen wie bisher per POST an `formsubmit.co` (Empfänger info@europaneel.de). Neu sind die Felder Konfigurationsnummer, Konfigurationsdetails, Preisübersicht, Paneel-Bestellliste, Konfigurationslink, Quelle und Wunschtermin. Prüfen, ob der Dienst in der Datenschutzerklärung genannt ist.
3. **PDF und 3D.** Beides entsteht vollständig im Browser, ohne Übertragung. Die Bibliotheken three.js und jsPDF (MIT-Lizenz) liegen auf dem eigenen Server, Lizenztexte unter `/assets/js/konfig/LIZENZEN.txt`.
4. **Hinweistexte im Konfigurator.** „Richtpreis, unverbindlich, kein Angebot“, „netto, zzgl. MwSt.“, „Visualisierung, keine Fertigungszeichnung“. Bitte gegen die AGB prüfen.
5. **Urheberrechtszeile.** Unverändert, das Wort „Kalkulator“ bleibt.
