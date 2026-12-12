# Deployment und Rollback

Stand: 12.12.2026, nach Korrekturrunde 5. Beschreibt, wie der Zweig `fable/konfigurator-2-20261211` auf die Live-Seite kommt und wie er wieder zurückgenommen wird.

**Freigabe:** Mert hat am 12.12.2026 „Ja merge“ gesagt. **Den Merge führt der Manager aus, nach erneuter Prüfung dieses Stands.** Fable hat nichts veröffentlicht: kein Push, kein Pull Request, kein Merge. Die Live-Seite ist unverändert auf dem Stand `a6dbd88` (am 12.12.2026 mit `git ls-remote origin refs/heads/main` geprüft).

## Kurzfassung für den Merge

1. Im Projektordner `git status --short` (muss leer sein) und `git log --oneline -1` (letzter Commit der Korrekturrunde 5).
2. `git ls-remote origin refs/heads/main` muss `a6dbd88…` zeigen. Sonst zuerst `git fetch origin` und `git merge origin/main` im Arbeitszweig, neu bauen, alle Tests wiederholen.
3. `npm run build`, danach muss `git status --short` weiter leer sein. `npm test` und `npm run test:e2e` grün.
4. `git push -u origin fable/konfigurator-2-20261211`, Pull Request gegen `main`, als **Merge-Commit** mergen (kein Squash, kein Rebase).
5. Etwa 15 Minuten später die Prüfliste in Abschnitt 4 abarbeiten.
6. Zurück geht es mit einem einzigen Revert des Merge-Commits (Abschnitt „Rollback“, Weg 1).

Ohne Pull Request geht es auch lokal, mit demselben Ergebnis:

```
git checkout main
git pull --ff-only origin main
git merge --no-ff fable/konfigurator-2-20261211 -m "Relaunch 2026: Konfigurator 2.0, Designsystem, Planungshilfen"
git push origin main
```

`--no-ff` ist wichtig: Nur mit einem echten Merge-Commit nimmt ein einziger Revert den ganzen Relaunch zurück.

## Ausgangslage

| Punkt | Wert |
|---|---|
| Repository | `github.com/mertkaanpak/europaneel` (öffentlich) |
| Hosting | GitHub Pages, veröffentlicht wird der Zweig `main`, Domain `www.europaneel.de` (Datei `CNAME`) |
| Live-Stand | Commit `a6dbd88` (`origin/main` beim Start der Arbeit am 11.12.2026) |
| Arbeitszweig | `fable/konfigurator-2-20261211`, nur lokal, baut direkt auf `a6dbd88` auf (kein Konflikt zu erwarten, solange `main` sich nicht ändert) |
| Build | kein Build auf dem Server. Ausgeliefert wird das eingecheckte HTML. Ein Merge nach `main` ist das Deployment |
| Sicherung | `C:\Pakora\Hermes\workspace\agents\fable-europaneel\sicherung-20261211\`: Git-Bundle `europaneel-main-a6dbd88.bundle`, Archiv `europaneel-arbeitsbaum-a6dbd88.zip`, lesbare Preisquelle, `SHA256SUMS.txt` |

## Weg zur Veröffentlichung (Pull Request)

Merts Ja zum Merge liegt seit dem 12.12.2026 vor. Eine echte Testanfrage über die Formulare braucht weiterhin ein eigenes Ja.

### 1. Vor dem Push (lokal)

```
git fetch origin                      # prüfen, ob main noch a6dbd88 ist
git log --oneline origin/main -1
npm run build                         # „Prüfung: keine Fehler“
git status --short                    # darf nach dem Build nichts Geändertes zeigen
npm test                              # Unit-Tests
npm run test:e2e                      # Browser-Tests, Preisraster 0 Cent
```

- Hat sich `main` inzwischen geändert: zuerst `git merge origin/main` im Arbeitszweig, neu bauen, alle Tests wiederholen.
- Prüfen, dass `_build/private/` und `_intern/` nicht im Commit sind: `git ls-files | grep -E "private|_intern"` gibt nichts aus (zusätzlich automatisch geprüft in `tests/e2e/sicherheit.test.mjs`).
- Offene Punkte in `docs/OFFENE-FRAGEN.md` sind keine Blocker für den Merge: WhatsApp, Fotos und Freigabe sind beantwortet. Offen bleiben die Datenschutzerklärung (Frage 7, Rechtsberatung) und die dokumentierten Bestandsaussagen.

### 2. Push und Pull Request (Manager)

```
git push -u origin fable/konfigurator-2-20261211
```

Pull Request gegen `main` anlegen, im Text auf `docs/ABSCHLUSSBERICHT.md` verweisen. Ein Push des Zweigs verändert die Live-Seite nicht.

Hinweis zur Vorschau: GitHub Pages zeigt nur `main`. Eine öffentliche Vorschau des Zweigs gibt es nicht ohne zusätzliche Einrichtung. Vorschau deshalb lokal: `npm run serve`, dann `http://127.0.0.1:8377/`. Ein öffentlicher Staging-Link nur mit Merts Ja.

### 3. Merge (Manager, nach erneuter Prüfung)

- Als **Merge-Commit**, nicht als Squash und nicht als Rebase. Dann nimmt ein einziger Revert den ganzen Relaunch zurück.
- Zeitpunkt: werktags vormittags, nicht vor einem Wochenende oder Feiertag.
- GitHub Pages braucht nach dem Merge wenige Minuten, Dateien werden bis zu 10 Minuten zwischengespeichert.

### 4. Prüfung nach dem Merge (etwa 15 Minuten danach)

| Prüfung | Erwartung |
|---|---|
| `https://www.europaneel.de/` und alle Hauptseiten | Status 200, neues Design sichtbar |
| `/kalkulator.html` | Startpreis 2.842,00 €, 3D-Ansicht lädt, Grundriss, PDF entsteht |
| SHA-256 von `/assets/js/calc.js` | `614d5e55de7a646472bd87d87f98d5f0e06df553dc38ae4fa924ace388faabfb` (Stand dieses Zweigs, nach einem neuen Build erneut prüfen) |
| Referenzpreise im Konfigurator | Kühlzelle 3,00 × 2,50 × 2,10 m ohne Boden, Tür 90 × 190: 2.842,00 €. Dieselbe Zelle mit Boden 2,20 m: 4.015,00 € |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt` | Sitemap mit 31 Adressen, alle mit `lastmod` 2026-12-12. `robots.txt` unverändert und mit Verweis auf die Sitemap. `llms.txt` listet `/kalkulator.html` nicht als Seite |
| Alte Bildadressen | `/assets/img/kuehlzelle-drehtuer-auffahrrampe-800.webp` und `/assets/img/kuehlanlage-monoblock-aggregate-800.webp` antworten mit 200 und zeigen den Zuschnitt ohne Rampe |
| Fotos | auf `/kuehlzellen/`, `/kuehlhaustueren/`, `/kaelteaggregate/`, `/referenzen/` ist keine Rampe zu sehen |
| WhatsApp | Schwebe-Button und mobile Leiste vorhanden, Link auf `wa.me/4915229383557` (Merts Entscheidung vom 12.12.2026) |
| Smartphone (390 px) | Tabellen auf `/sandwichpaneele/` als Karten, 3D-Steuerleiste im Konfigurator in zwei Zeilen unter dem Bild |
| Antwort-Header | mit `curl -I https://www.europaneel.de/` ansehen und notieren, was GitHub Pages sendet (HSTS, `X-Frame-Options`). Erwartung: keine eigenen Header einstellbar, siehe `docs/SICHERHEIT.md` |
| Nicht ausgeliefert (404) | `/_build/lib.mjs`, `/_build/private/calc.src.js`, `/docs/ABSCHLUSSBERICHT.md`, `/tests/unit/preis.test.mjs`, `/package.json`, `/node_modules/three/package.json` |
| Konsole im Browser auf Start, Konfigurator, Kontakt | keine Fehler, insbesondere keine Meldung „Content Security Policy“ |
| Nebenformen `/index.html`, `/kontakt`, `/kalkulator` | landen auf der Hauptform |
| Alte Adressen `/turen.html`, `/galerie.html` | leiten auf `/kuehlhaustueren/` und `/referenzen/` |
| HTTPS | `http://www.europaneel.de/` leitet auf `https://` (Einstellung „Enforce HTTPS“ in GitHub Pages) |

Formular: Eine echte Testanfrage nur angekündigt und mit Merts Ja (eine Anfrage über `/kontakt.html`, eine über den Konfigurator, jeweils mit „TEST“ im Firmennamen). Mert bestätigt den Eingang in `info@europaneel.de`. Ohne diesen Test bleibt der Anfrageweg auf der Live-Seite unbestätigt. Lokal ist er nur gegen eine Attrappe geprüft.

### 5. Nacharbeit

- Search Console: Sitemap neu einreichen, neue Adressen zur Indexierung anmelden (Liste in `docs/SEO-301-MATRIX.md`).
- Nach einigen Tagen: Core Web Vitals und Abdeckung in der Search Console ansehen. Keine Zusage zu Platzierungen.

## Rollback

### Wann zurücknehmen

| Auslöser | Reaktion |
|---|---|
| Konfigurator startet nicht oder zeigt falsche Preise | sofort zurück |
| Formular lässt sich nicht absenden oder Testanfrage kommt nicht an | sofort zurück, dann Ursache klären (kann auch am Formulardienst liegen) |
| Seiten liefern 404 oder sind sichtbar beschädigt | sofort zurück |
| Interne Dateien (`_build/private`, `docs`) sind von außen erreichbar | sofort zurück, danach `_config.yml` prüfen |
| Einzelner Darstellungsfehler, Konsolenmeldung ohne sichtbare Folge | kein Rollback, Korrektur im Zweig und neuer Pull Request |
| Positionen bei Google schwanken in den ersten Wochen | kein Rollback, beobachten |

### Weg 1: Merge per Revert zurücknehmen (Normalfall)

Auf GitHub im gemergten Pull Request „Revert“ wählen und den Revert-PR mergen. Oder lokal:

```
git checkout main
git pull
git revert -m 1 <merge-commit>
git push origin main
```

- Dauer: etwa 2 Minuten, dazu bis zu 10 Minuten Cache.
- Kein Force-Push, die Historie bleibt erhalten. Die Live-Seite steht danach wieder auf dem Inhalt von `a6dbd88`.
- Soll der Relaunch später erneut live gehen: den Revert-Commit seinerseits zurücknehmen (`git revert <revert-commit>`) oder einen neuen Pull Request vom korrigierten Zweig stellen.

### Weg 2: Nur einen Teil zurücknehmen

Die Arbeit liegt in getrennten Commits (Liste in `docs/ABSCHLUSSBERICHT.md`). Ein einzelner Commit lässt sich mit `git revert <hash>` zurücknehmen. Die Korrekturrunde 5 besteht aus `a26b972` (Fotos, WhatsApp-Schalter), `36a8102` (Inhalte, Mobil, SEO) und `c39557f` (Dokumentation, Messungen, Screenshots, Höhe der 3D-Leiste).

WhatsApp ohne Revert abschalten: in `_build/site.config.mjs` `whatsappAktiv: false` setzen, `npm run build`, veröffentlichen. Beide Zustände sind getestet (`npm run test:e2e -- whatsapp`). Danach immer `npm run build`, damit HTML, Prüfwerte der Content-Security-Policy und Cache-Versionen wieder zusammenpassen, und die Tests wiederholen.

Sonderfall Content-Security-Policy: Blockiert sie auf der Live-Seite wider Erwarten etwas, in `_build/build.mjs` den Aufruf `mitCsp(...)` durch den reinen Seitentext ersetzen, neu bauen, als kleine Korrektur veröffentlichen. Lokal sind alle Seiten ohne Verstoß getestet.

### Weg 3: Repository beschädigt oder verloren

Aus dem Bundle wiederherstellen:

```
git clone europaneel-main-a6dbd88.bundle europaneel-wiederhergestellt
cd europaneel-wiederhergestellt
git remote set-url origin https://github.com/mertkaanpak/europaneel.git
```

Vorher die Prüfsummen mit `SHA256SUMS.txt` vergleichen. Ein Push dieses Stands nach `main` nur mit Merts Ja.

### Was ein Rollback nicht zurücknimmt

- Anfragen, die in der Zwischenzeit über das Formular eingegangen sind, bleiben im Postfach.
- Zwischenstände des Konfigurators im Browser von Besuchern (`ep_konfig_v3`) bleiben dort liegen. Die alte Seite liest sie nicht.
- Seiten, die Google in der Zwischenzeit neu aufgenommen hat, liefern nach dem Rollback 404, bis sie wieder veröffentlicht sind.
- Nach einem Rollback zeigt die Live-Seite wieder die beiden Originalfotos mit Rampe (Stand `a6dbd88`). Wer nur das vermeiden will, nimmt nicht den ganzen Relaunch zurück, sondern korrigiert im Zweig.

## Adressen und Weiterleitungen (301-Matrix)

Die vollständige Matrix steht in `docs/SEO-301-MATRIX.md`. Kurzfassung:

- **Keine bestehende Adresse ändert sich oder entfällt.** Alle 22 Adressen der bisherigen Sitemap bleiben mit gleichem Pfad und gleichem Canonical erhalten. Es sind deshalb keine neuen Weiterleitungen nötig.
- GitHub Pages kann kein serverseitiges 301 je Adresse. Die beiden alten Adressen `/turen.html` und `/galerie.html` leiten wie bisher per Meta-Refresh, Canonical und Skript weiter.
- Neue Adressen kommen nur hinzu (Ratgeber-Artikel, Planungshilfen unter `/rechner/`). Sie stehen in der Sitemap.
- Adress-Parameter des Konfigurators (`?typ=`, `?beispiel=`, `?modus=`, `?L=&B=`, `#k=`) erzeugen keine eigenen Seiten, das Canonical zeigt auf `/kalkulator.html`.

## Nicht Teil des Deployments

- Keine Änderung an DNS, Domain, E-Mail oder Hosting-Einstellungen.
- Impressum, AGB und Datenschutzerklärung sind inhaltlich unverändert. Hinweise zum möglichen Anpassungsbedarf: `docs/RECHT-ANPASSUNGEN.md`.
- `docs/europaneel-digital-excellence/DEPLOYMENT-PLAN.md` und `ROLLBACK-PLAN.md` stammen aus einem früheren Vorhaben (November 2026) und gelten für diesen Zweig nicht mehr. Dieses Dokument ersetzt sie.
