# BESTAND europaneel.de (Ist-Zustand)

Stand: 11.12.2026. Ausgewertet wurde der Commit `a6dbd88` (Zweig `fable/konfigurator-2-20261211`, entspricht der Live-Seite https://www.europaneel.de/). Grundlage sind nur Dateien aus dem Repo. Es wurde nichts gesendet, kein Formular abgeschickt und die Live-Seite nicht abgerufen.

Hinweise zur Auswertung:

- Die Zahlen im Seiteninventar stammen aus dem Skript `_work/inventar.mjs` (liest das fertige HTML). Wortzahlen sind grob (Text im `<main>` ohne Tags).
- Während der Auswertung lagen im Arbeitsordner uncommittete Dateien eines laufenden Umbaus (`package.json`, `tests/`, `_build/serve.mjs`, geänderte `assets/js/calc.js` und `_build/obfuscate.mjs`). Sie sind nicht Teil dieses Bestands. Alle Angaben zu `calc.js` beziehen sich auf den Commit-Stand.
- Preise und die Preisformel stehen bewusst nicht in diesem Dokument.

## 1. Architektur und Deployment

### Generator

| Teil | Datei | Aufgabe |
|---|---|---|
| Build | `_build/build.mjs` | Minifiziert CSS, vergibt Versions-Hashes für CSS/JS, rendert alle Seiten, baut das Icon-Sprite, schreibt Weiterleitungen, `sitemap.xml`, `robots.txt`, `site.webmanifest`, `.well-known/tdmrep.json`, `_config.yml` und prüft das Ergebnis |
| Bausteine | `_build/lib.mjs` | Header, Mega-Menü, mobile Navigation, Footer, Einwilligungsdialog, Bilder (`pic`, `fig`), Buttons, CTA-Band, FAQ, Tabellen, Kartenplatzhalter, JSON-LD, Dokumentrahmen |
| Konfiguration | `_build/site.config.mjs` | Firmendaten (NAP), Telefon, WhatsApp, Öffnungszeiten, Einsatzländer und Beispielstädte, CTA-Texte, Navigation, Footer, Weiterleitungen, Kennzahlen |
| Seiten | `_build/pages/*.mjs` (16 Dateien) | Inhalte je Seite oder Seitengruppe (`branchen.mjs` = 5 Seiten, `ratgeber.mjs` = 5 Seiten, `legal.mjs` = 3 Seiten, `system.mjs` = Danke und 404) |
| Rechtstexte | `_build/legal-texts.json` | Wortlaut von Impressum, AGB, Datenschutz (aus der alten Seite übernommen) |
| Bilder | `_build/images.mjs`, `_build/images.json`, `_build/src-img/` | Erzeugt AVIF/WebP in mehreren Breiten, Logo, Favicons, Social-Bild; braucht ImageMagick 7 |
| Kalkulator | `_build/obfuscate.mjs` | Verschleiert die lesbare Quelle aus `_build/private/` zu `assets/js/calc.js` und `assets/js/calc-ui.js` |
| Design | `assets/css/site.css`, `assets/css/calc.css` | Quelle; ausgeliefert werden `site.min.css` und `calc.min.css` |
| Logik | `assets/js/main.js` | Eine Datei für alle Seiten (Navigation, Dialoge, Einwilligung, Formularprüfung, Lightbox, Lesefortschritt) |

Befehle laut `_build/README.md`: `node _build/build.mjs` (Seiten erzeugen und prüfen), `node _build/images.mjs` (Bilder), `node _build/obfuscate.mjs` (Kalkulator, nur nach Änderung der Quelle).

Der Build bricht mit Fehlerliste ab bei: nicht genau einer H1, doppeltem Title oder doppelter Description, fehlendem Canonical, `<img>` ohne `alt` oder ohne `width`/`height`, totem internen Link oder Anker, fehlendem Bild, ungültigem JSON-LD, internem Link auf eine weitergeleitete Adresse oder Nebenform, Platzhaltertext (`TODO`, `lorem`, `undefined` …). Hinweise gibt er bei Title unter 25 oder über 65 Zeichen, Description unter 90 oder über 160 Zeichen und wenn eine Sitemap-Seite aus weniger als drei anderen Inhaltsbereichen verlinkt ist.

### Was veröffentlicht wird

- Hosting: GitHub Pages, Repo `mertkaanpak/europaneel`, Zweig `main`. Ein Merge nach `main` ist das Deployment. Es gibt keinen Build auf dem Server; das fertige HTML ist eingecheckt. Cache 10 Minuten (laut `DEPLOYMENT-PLAN.md`).
- `CNAME`: `www.europaneel.de`.
- `_config.yml`: `include: .well-known`; `exclude: _build, _intern, docs, "*.md", package.json, node_modules`. Jekyll liefert nur aus.
- Das Repo ist öffentlich. Auch was nicht ausgeliefert wird (`_build/`, `docs/`), ist auf GitHub lesbar.
- GitHub Pages kann keine eigenen Header und keine serverseitigen 301 für einzelne URLs. Echte 301 gibt es nur für HTTP → HTTPS, Apex → `www`, Verzeichnis ohne Schrägstrich → mit Schrägstrich.
- Eingecheckt sind 337 Dateien, davon 149 unter `assets/` und 134 unter `_build/`.

### Ordner

| Pfad | Inhalt | Veröffentlicht |
|---|---|---|
| `/*.html`, `/<ordner>/index.html` | 27 erzeugte Seiten, 2 Weiterleitungs-Stubs, 1 Google-Verifizierungsdatei | ja |
| `assets/css`, `assets/js`, `assets/img`, `assets/icons.svg` | Design, Skripte, Bilder, Icon-Sprite | ja |
| `fonts/` | 6 WOFF2-Dateien (Inter 400/500/600/700, Manrope 700/800), zusammen etwa 125 KB | ja |
| `.well-known/tdmrep.json` | Maschinenlesbarer TDM-Vorbehalt | ja |
| `_build/` | Generator, Quellbilder, Icons (89 SVG) | nein |
| `_build/private/` | Lesbare Kalkulator-Quelle; per `.gitignore` nicht im Repo | nein |
| `docs/` | Projektdokumente | nein |
| `logo.png`, `apple-touch-icon.png`, `favicon.ico` im Wurzelordner | Altlast bzw. Icons | ja |

### Git-Historie (grob)

| Zeitraum | Inhalt | Merge |
|---|---|---|
| bis 16.11.2026 | SEO-Etappe 1, „bundesweit", Lieferung und Montage in 1–2 Wochen, Beispielstädte in FAQ und Schema | PR #3, #4, #5 |
| 16.–18.11.2026 | Neues Startseiten-Design, Branchenseiten Bäckerei und Handel, Praxisfotos, klare Antworten zu Miete und Gebrauchtware | PR #6 |
| 18.11.2026 | „Website 2.0": Hero, drei Wege zum Angebot, `?projekt=` im Kontaktformular, Kalkulator-Bedienhilfen, Consent nicht mehr automatisch für Karten, CSS-Aufräumen, 44-px-Ziele | PR #7 |
| 25.11.2026 | „Digital Excellence" Block A + B: Titles/H1 für Türen und Paneele, 45 zusätzliche interne Links, Nebenform-Weiterleitung, Formular-Zeitprüfung und Honeypot-Auswertung, Build-Prüfungen, Kennzahl „seit 2009" | PR #8 (`a6dbd88`) |

Dokumente unter `docs/europaneel-digital-excellence/`: `CHANGELOG.md`, `TEST-REPORT.md` (Crawl vorher/nachher, Lighthouse lokal, Formulartest gegen Attrappe), `REDIRECT-MAPPING.md`, `DEPLOYMENT-PLAN.md`, `ROLLBACK-PLAN.md`, `RECHTLICHE-HINWEISE.md`, `VORSCHAU.md`.

Feste Regeln aus diesen Dokumenten, die weiter gelten:

- Keine bestehende URL ändert sich; `/kontakt.html` und `/kalkulator.html` bleiben die Hauptformen.
- Der Kalkulator startet nur unter `europaneel.de`, `localhost` und `127.0.0.1` (Sperre in `calc.js`).
- IDs, `onclick`-Aufrufe und Türoptionen in `_build/pages/kalkulator.mjs` sind die Schnittstelle zur verschleierten Logik.
- Rechtstexte ändert nur Mert nach juristischer Prüfung.
- In der Vorschau keine Formulare absenden: Sie zeigen auf den echten Dienst.

## 2. Seiteninventar

30 HTML-Dateien: 27 erzeugte Seiten, 2 Weiterleitungs-Stubs, 1 Verifizierungsdatei. 22 davon stehen in der Sitemap. Alle erzeugten Seiten zusammen haben rund 16.500 Wörter im Inhaltsbereich.

Lesehilfe: „Title (Zeichen)", „Desc." = Länge der Meta-Description, „H2" = Anzahl im `<main>`, „Wörter" = grob im `<main>`, „JSON-LD" = Typen zusätzlich zu `LocalBusiness` und `WebSite` (die stehen auf jeder erzeugten Seite), „Links" = interne Links im `<main>` (in Klammern: verschiedene Ziele), „Eingehend" = Zahl anderer Seiten, die aus ihrem `<main>` hierher verlinken.

| URL | Title (Zeichen) | Desc. | H1 | H2 | Wörter | Robots | Canonical | JSON-LD | Links | Eingehend |
|---|---|---|---|---|---|---|---|---|---|---|
| `/404.html` | Seite nicht gefunden \| Europaneel (33) | 58 | Diese Seite gibt es nicht (mehr). | 0 | 55 | noindex | – | WebPage | 8 (8) | 0 |
| `/agb/` | Allgemeine Geschäftsbedingungen (AGB) \| Europaneel GmbH (55) | 120 | Allgemeine Geschäftsbedingungen | 11 | 534 | index | selbst | WebPage, BreadcrumbList | 1 (1) | 0 |
| `/branchen/` | Kühlzellen für Gastronomie, Handel & Industrie \| Europaneel (59) | 155 | Kühlzellen für Betriebe, in denen die Kühlkette zählt | 10 | 513 | index | selbst | CollectionPage, BreadcrumbList, FAQPage | 17 (8) | 9 |
| `/branchen/baeckerei-konditorei/` | Kühlzellen für Bäckereien & Konditoreien \| Europaneel (53) | 144 | Kühlzellen für Bäckereien und Konditoreien | 5 | 696 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 19 (13) | 4 |
| `/branchen/gastronomie/` | Kühlzelle für Gastronomie, Hotel & Catering \| Europaneel (56) | 151 | Kühlzellen für Gastronomie, Hotel und Catering | 5 | 586 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 14 (11) | 3 |
| `/branchen/lebensmittelhandel-hofladen/` | Kühlzellen für Lebensmittelhandel & Hofladen \| Europaneel (57) | 147 | Kühlzellen für Lebensmittelhandel und Hofladen | 5 | 735 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 20 (13) | 4 |
| `/branchen/metzgerei/` | Kühlzelle für Metzgerei & Fleischerei \| Europaneel (50) | 146 | Kühlräume für Metzgereien und Fleischereien | 5 | 597 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 17 (12) | 3 |
| `/danke.html` | Vielen Dank für Ihre Anfrage \| Europaneel (41) | 53 | Vielen Dank – Ihre Nachricht ist bei uns. | 3 | 82 | noindex | – | WebPage | 1 (1) | 0 |
| `/datenschutz/` | Datenschutzerklärung \| Europaneel GmbH (38) | 143 | Datenschutzerklärung | 9 | 405 | index | selbst | WebPage, BreadcrumbList | 1 (1) | 2 |
| `/galerie.html` | Weitergeleitet: Referenzen \| Europaneel (39) | – | – | – | – | – | `/referenzen/` | – | – | 0 |
| `/google40dca58a7143e544.html` | – (Verifizierungsdatei) | – | – | – | – | – | – | – | – | 0 |
| `/impressum/` | Impressum \| Europaneel GmbH (27) | 133 | Impressum | 1 | 118 | index | selbst | WebPage, BreadcrumbList | 1 (1) | 0 |
| `/kaelteaggregate/` | Kälteaggregate für Kühlzellen: Monoblock, Split \| Europaneel (60) | 151 | Kälteaggregate für Kühlzellen und Kühlhäuser | 6 | 782 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 16 (9) | 10 |
| `/kalkulator.html` | Kühlzellen-Kalkulator: Preis online berechnen \| Europaneel (58) | 157 | Kühlzellen-Kalkulator | 6 | 604 | index | selbst | WebPage, BreadcrumbList, FAQPage | 7 (7) | 22 |
| `/kontakt.html` | Kontakt & Projektanfrage \| Europaneel Bottrop (45) | 144 | Projekt anfragen | 3 | 375 | index | selbst | ContactPage, BreadcrumbList, FAQPage | 4 (4) | 21 |
| `/kuehlhausbau/` | Kühlhausbau: Kühlhäuser planen & bauen lassen \| Europaneel (58) | 144 | Kühlhausbau – Kühlanlagen und Kühllager als Gesamtprojekt | 6 | 695 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 17 (13) | 8 |
| `/kuehlhaustueren/` | Kühlraumtüren & Kühlhaustüren ab Lager \| Europaneel (51) | 138 | Kühlraumtüren und Kühlhaustüren ab Lager – Dreh- und Schiebetüren | 5 | 699 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 12 (9) | 13 |
| `/kuehlzellen-montage/` | Kühlzellen-Montage & Planung deutschlandweit \| Europaneel (57) | 132 | Planung, Lieferung und Montage von Kühlzellen | 6 | 562 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 12 (9) | 8 |
| `/kuehlzellen/` | Kühlzellen nach Maß: planen, liefern, montieren \| Europaneel (60) | 157 | Kühlzellen nach Maß für Gewerbe und Lebensmittelbetriebe | 9 | 1123 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 24 (15) | 18 |
| `/ratgeber/` | Kühlzellen-Ratgeber: Kosten, Technik, Planung \| Europaneel (58) | 158 | Fachwissen rund um Kühlzellen und Kühlräume | 3 | 323 | index | selbst | CollectionPage, BreadcrumbList | 7 (7) | 6 |
| `/ratgeber/kuehlraum-bauen/` | Kühlraum bauen: Raum dämmen oder Kühlzelle? \| Europaneel (56) | 146 | Kühlraum bauen: Raum dämmen oder Kühlzelle aus Paneelen? | 8 | 706 | index | selbst | WebPage, BreadcrumbList, Article, FAQPage | 15 (10) | 10 |
| `/ratgeber/kuehlzelle-kosten/` | Was kostet eine Kühlzelle? Preise & Nebenkosten \| Europaneel (60) | 153 | Was kostet eine Kühlzelle? Preisfaktoren, Richtpreis und Nebenkosten | 12 | 1068 | index | selbst | WebPage, BreadcrumbList, Article, FAQPage | 14 (9) | 13 |
| `/ratgeber/kuehlzelle-planen/` | Kühlzelle planen: Checkliste, Maße & Aggregat \| Europaneel (58) | 151 | Kühlzelle planen: Checkliste von Maß bis Aggregat | 11 | 852 | index | selbst | WebPage, BreadcrumbList, Article, FAQPage | 13 (10) | 16 |
| `/ratgeber/paneelstaerke-kuehlzelle/` | Welche Paneelstärke braucht eine Kühlzelle? \| Europaneel (56) | 154 | Welche Paneelstärke braucht eine Kühlzelle? | 9 | 816 | index | selbst | WebPage, BreadcrumbList, Article, FAQPage | 12 (9) | 10 |
| `/referenzen/` | Referenzen: Kühlzellen- & Kühlhausprojekte \| Europaneel (55) | 146 | Kühlzellen und Kühlanlagen aus unserer Praxis | 3 | 285 | index | selbst | CollectionPage, BreadcrumbList | 11 (9) | 9 |
| `/sandwichpaneele/` | Kühlraumpaneele: Sandwichpaneele ab Lager \| Europaneel (54) | 143 | Kühlraumpaneele: Sandwichpaneele für Kühlzellen und Kühlhäuser | 7 | 749 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 13 (9) | 7 |
| `/tiefkuehlzellen/` | Tiefkühlzellen nach Maß für Gewerbe & Gastro \| Europaneel (57) | 146 | Tiefkühlzellen nach Maß | 7 | 844 | index | selbst | WebPage, BreadcrumbList, Service, FAQPage | 17 (14) | 14 |
| `/turen.html` | Weitergeleitet: Kühlhaustüren \| Europaneel (42) | – | – | – | – | – | `/kuehlhaustueren/` | – | – | 0 |
| `/unternehmen/` | Über uns: Europaneel GmbH, Kühlraumbau in Bottrop (49) | 147 | Europaneel – Isoliertüren und Kühlraumbau aus Bottrop | 5 | 406 | index | selbst | AboutPage, BreadcrumbList | 11 (8) | 4 |
| `/` | Kühlraumbau bundesweit: Kühlzellen & Kühlhäuser \| Europaneel (60) | 155 | Kühlzellen und Kühlhäuser nach Maß. Geplant, geliefert, montiert. | 12 | 1273 | index | selbst | WebPage, FAQPage | 34 (20) | 26 |

Robots-Tag im Wortlaut: indexierbare Seiten `index, follow, max-image-preview:large, noai, noimageai`; Danke- und Fehlerseite `noindex, follow, noai, noimageai` und ohne Canonical. Die drei Rechtsseiten sind indexierbar, stehen aber nicht in der Sitemap.

## 3. Navigation, Footer, CTA, Weiterleitungen, Sitemap, robots.txt, 404

### Kopf und Navigation

- Sprunglink „Zum Inhalt springen", Logo (Startseite mit heller Variante), Telefonnummer, Button „Kühlzelle konfigurieren", Burger-Menü unter 1180 px.
- Mega-Menü „Lösungen" mit drei Spalten: Kühllösungen (Kühlzellen, Tiefkühlzellen, Kühlhausbau), Komponenten (Sandwichpaneele, Kühlhaustüren, Kälteaggregate), Service (Planung & Montage, Referenzen, Ratgeber) plus Kachel „Kühlzellen-Kalkulator".
- Dropdown „Branchen": Alle Branchen, Gastronomie & Hotel, Metzgerei & Fleischerei, Bäckerei & Konditorei, Lebensmittelhandel & Hofladen.
- Direktlinks: Referenzen, Ratgeber, Unternehmen, Kontakt.
- Mobile Navigation als eigenes Panel mit `details`-Gruppen, Fokusfalle, Escape schließt; Fuß mit „Anrufen" und „Konfigurieren".
- Brotkrumen auf allen Seiten außer Startseite, Danke und 404; dazu `BreadcrumbList` im JSON-LD.

### Footer

- Markenblock: Logo, Kurztext, „Firmensitz Bottrop · Ruhrgebiet, Nordrhein-Westfalen · Montage deutschlandweit", Adresse, Telefon, E-Mail, Zeiten.
- Drei Spalten: Lösungen (6 Links), Service & Wissen (Montage, Kalkulator, Referenzen, Branchen, Ratgeber), Unternehmen (Über Europaneel, Kontakt & Anfahrt, Impressum, Datenschutz, AGB).
- Fußzeile: Copyright mit Nutzungsvorbehalt nach § 44b UrhG, Button „Cookie-Einstellungen".
- Die einzelnen Ratgeber-Artikel und Branchenseiten stehen nicht im Footer.

### CTA-System (`CTA` in `site.config.mjs`)

| Stufe | Text | Ziel |
|---|---|---|
| 1 | Kühlzelle konfigurieren | `/kalkulator.html` |
| 2 | Projekt anfragen | `/kontakt.html` (Produktseiten zum Teil mit `?projekt=…`) |
| 3 | Beratung anrufen | `tel:+4920417779191` |

Wo es vorkommt: Hero jeder Leistungsseite (Reihenfolge je Seite umschaltbar), CTA-Band am Seitenende (mit Telefon, WhatsApp, Zeiten), Kopfzeile, mobile Kontaktleiste (Anrufen, WhatsApp, Projekt anfragen), schwebender WhatsApp-Button (nicht auf der Kalkulatorseite), Kachel im Inhaltsverzeichnis der Ratgeber-Artikel. Klicks auf `tel:`, `mailto:` und `wa.me` schreibt `main.js` mit Position in `window.dataLayer`; ohne GA4 wertet das niemand aus.

### Weiterleitungen

| Alte Adresse | Ziel | Technik |
|---|---|---|
| `/turen.html` | `/kuehlhaustueren/` | Stub mit Status 200, Canonical auf das Ziel, Meta-Refresh 0 s, `location.replace` (Anker bleibt) |
| `/galerie.html` | `/referenzen/` | wie oben |
| `/<ordner>/index.html`, `/kontakt`, `/kalkulator`, `/danke` | Hauptform | kurzes Skript im Kopf jeder Seite (`altFormRedirect` in `lib.mjs`); ohne JavaScript bleibt es bei Status 200 mit Canonical |
| `#impressum`, `#agb`, `#datenschutz` (alte Modal-Links) | `/impressum/`, `/agb/`, `/datenschutz/` | `main.js` |
| `/kontakt/`, `/kalkulator/` | – | liefern 404 (laut `REDIRECT-MAPPING.md` bewusst offen) |

### sitemap.xml

22 URLs, vom Build erzeugt, `lastmod` aus dem Feld `updated` der Seite (von Hand gepflegt). Nicht enthalten: Rechtsseiten, Danke, 404, Stubs. Werte: elf Seiten 05.10.2026, zwei Seiten 17.11.2026 (Kalkulator, Kontakt), vier Seiten 18.11.2026, fünf Seiten 25.11.2026.

### robots.txt

- 21 Bots für KI-Training (u. a. GPTBot, ClaudeBot, CCBot, Google-Extended): `Disallow: /`.
- 9 Bots für KI-Suche (u. a. OAI-SearchBot, PerplexityBot): gesperrt sind `/kalkulator.html`, `/kalkulator`, `/assets/js/`.
- Alle anderen: `Allow: /`. Verweis auf die Sitemap.
- Zusätzlich: Meta `tdm-reservation`, `noai, noimageai` im Robots-Tag, `/.well-known/tdmrep.json`.

### 404

`404.html`, `noindex`: H1 „Diese Seite gibt es nicht (mehr).", zwei Buttons (Startseite, Kühlzelle konfigurieren), sechs Ziele (Kühlzellen, Kühlhaustüren, Kontakt, Tiefkühlzellen, Branchen, Ratgeber) und die Telefonnummer.

## 4. Formulare und Anfrage-Infrastruktur

Es gibt genau zwei Formulare. Beide senden direkt aus dem Browser als normales HTML-Formular (kein `fetch`, kein eigener Server) an den externen Dienst FormSubmit.

### Gemeinsame Infrastruktur (muss kompatibel bleiben)

| Punkt | Wert |
|---|---|
| `action` | `https://formsubmit.co/info@europaneel.de` (Adresse aus `SITE.email`, steht im Klartext im HTML) |
| `method` | `POST`, normale Formularkodierung, kein Datei-Upload |
| `_subject` (versteckt) | Kontakt: „Neue Projektanfrage über europaneel.de"; Kalkulator: „Neue Kalkulator-Anfrage (europaneel.de)" |
| `_next` (versteckt) | `https://www.europaneel.de/danke.html` (Danke-Seite, `noindex`) |
| `_captcha` (versteckt) | `false` (kein Captcha des Dienstes) |
| `_template` (versteckt) | `table` |
| `_honey` | Textfeld in einem Block `.honeypot` (per CSS aus dem Bild geschoben, `aria-hidden`, `tabindex="-1"`, `autocomplete="off"`) |
| Absender-Feld | `email` (klein geschrieben; FormSubmit nutzt es als Antwortadresse) |
| Formular-Attribute | `data-validate`, `data-form`, `data-track-submit` |
| Ziel-E-Mail | `info@europaneel.de`. `SITE.emailContact` ist in der Konfiguration angelegt, wird aber nirgends verwendet |

Nicht vorhanden: `_cc`, `_autoresponse`, `_replyto`, `_blacklist`, eine Einwilligungs-Checkbox (es steht nur ein Hinweistext mit Link zur Datenschutzerklärung), eine Kopie an den Absender, eine Speicherung der Anfrage außerhalb des Postfachs.

### Formular 1: Projektanfrage (`/kontakt.html`, `data-form="kontakt"`, Ereignis `contact_form_submit`)

| Feldname | Typ | Pflicht | Werte / Hinweis |
|---|---|---|---|
| `Projektart` | Radio | vorbelegt | Kühlzelle (Standard), Tiefkühlzelle, Kühlhaus / mehrere Zellen, Sandwichpaneele, Kühlhaustür, Kälteaggregat, Sonstiges. Vorbelegung über `?projekt=kuehlzelle\|tiefkuehlzelle\|kuehlhaus\|paneele\|tuer\|aggregat` (`data-prefill`) |
| `Firma` | Text | ja | |
| `Ansprechpartner` | Text | ja | |
| `email` | E-Mail | ja | |
| `Telefon` | Tel | ja | |
| `Standort` | Text | ja | „PLZ, Ort" |
| `Masse` | Text | nein | ungefähre Maße L × B × H |
| `Kuehlbereich` | Auswahl | nein | Pluskühlung, Tiefkühlung, Plus- und Tiefkühlung, noch offen |
| `Wunschtermin` | Text | nein | |
| `Lieferung`, `Montage`, `Kaeltetechnik`, `Selbstabholung` | Checkbox, Wert `ja` | nein | Lieferung und Montage vorbelegt |
| `Nachricht` | Textbereich | ja | |

Laut `TEST-REPORT.md` werden bei üblicher Eingabe 17 Felder gesendet.

### Formular 2: Kalkulator-Anfrage (`/kalkulator.html`, Dialog `#requestModal`, `data-form="kalkulator"`, Ereignis `quote_request`)

| Feldname | Typ | Pflicht | Hinweis |
|---|---|---|---|
| `Konfiguration_Typ` | versteckt, `#hidden-typ` | – | füllt die Kalkulator-Logik beim Öffnen des Dialogs (`openRequestModal()`) |
| `Konfiguration_Masse` | versteckt, `#hidden-masse` | – | wie oben |
| `Konfiguration_Tuer` | versteckt, `#hidden-tuer` | – | wie oben |
| `Kalkulierter_Preis` | versteckt, `#hidden-preis` | – | wie oben |
| `Firma` | Text | ja | |
| `Name` | Text | ja | Beschriftung „Ansprechpartner" (im Kontaktformular heißt das Feld `Ansprechpartner`) |
| `email` | E-Mail | ja | |
| `Telefon` | Tel | ja | |
| `Strasse` | Text | ja | |
| `PLZ` | Text | ja | |
| `Ort` | Text | ja | |
| `Land` | Text | ja | vorbelegt „Deutschland" |
| `Service` | Radio | vorbelegt | „Lieferung und Montage anfragen" (Standard) oder „Nur Selbstabholung" |
| `Nachricht` | Textbereich | nein | Beschriftung „Anmerkungen" |

Das genaue Format der vier versteckten Werte ist aus dem lesbaren Code nicht zu sehen (verschleierte Logik). `main.js` zeigt sie vor dem Absenden im Dialog an (Block `#reqCfg`: Kühlzelle, Maße, Tür, Richtpreis netto), ändert sie aber nicht.

Weitere Schnittstellen der Kalkulatorseite zur verschleierten Logik: Funktionen `waehleKuehlung('normal'|'tief')`, `waehleBoden(true|false)`, `goToStep(n)`, `zurueckVonMasse()`, `berechnePreis()`, `openRequestModal()`, `closeRequestModal()`; IDs `step-1` bis `step-4`, `calcProgress`, `inp-laenge`, `inp-breite`, `inp-hoehe`, `inp-tuer`, `dim-err`, `preis-ausgabe`, `selectionSummary`, `summaryType`, `summaryFloor`, `summarySize`, `summaryDoor`, `calcArea`, `calcLive`, `calcLivePrice`, `calcBar`, `calcBarPrice`, `calcViz`, `calcRecap`, `requestModal`; Attribut `data-print`. Die Tür-Auswahl enthält „Keine Tür", neun Drehtürformate und „Schiebetür (Auf Anfrage)"; der Aufpreis steht jeweils im sichtbaren Optionstext.

### Was `assets/js/main.js` beim Absenden tut (alle `form[data-validate]`)

Reihenfolge im `submit`-Handler; bei jedem Stopp wird das Absenden verhindert und ein Hinweis (`p.form-status`, `role="alert"`) vor dem Sendebereich gezeigt:

1. Setzt `novalidate` und prüft selbst: Für jedes `.field` wird `checkValidity()` des ersten Eingabeelements aufgerufen (versteckte Felder ausgenommen). Ungültige Felder bekommen die Klasse `is-invalid` und `aria-invalid="true"`. Zusätzlich werden Pflicht-Checkboxen geprüft (derzeit gibt es keine). Bei Fehlern: Sammelhinweis mit Anzahl, Fokus ins erste fehlerhafte Feld.
2. Honeypot: Ist `_honey` gefüllt, wird gestoppt („Ihre Anfrage konnte nicht gesendet werden …").
3. Zeitprüfung: Sind seit dem Laden der Seite weniger als 3 Sekunden vergangen (`MIN_FILL_MS = 3000`), wird gestoppt („Das ging sehr schnell …"). Ein zweiter Klick nach der Wartezeit sendet.
4. Offline: Bei `navigator.onLine === false` wird gestoppt.
5. Sonst: Sendebutton wird gesperrt (`disabled`, `aria-busy`), das Ereignis aus `data-track-submit` geht in `window.dataLayer` (und an `gtag`, falls geladen). Danach sendet der Browser das Formular normal ab.

Außerdem: Feldfehler verschwinden bei gültiger Eingabe; nach „Zurück" aus dem Browser-Cache wird der Button wieder freigegeben; `?projekt=` belegt die Projektart vor.

Grenzen (so auch im `TEST-REPORT.md`): Alle Prüfungen laufen nur im Browser. Wer direkt an FormSubmit sendet, umgeht sie. Der echte Versand über FormSubmit wurde im Projekt nicht getestet; Mert hat den Eingang von Anfragen bestätigt und einen angekündigten Test-Versand erlaubt.

## 5. Datenschutz, Consent, externe Anfragen

### Was beim Seitenaufruf geladen wird

Nur eigene Dateien: HTML, `site.min.css` (auf der Kalkulatorseite zusätzlich `calc.min.css`), `main.js` (Kalkulator zusätzlich `calc.js`, `calc-ui.js`), Schriften aus `/fonts/`, Bilder aus `/assets/img/`, `icons.svg`. Keine Schriften, Skripte oder Bilder von fremden Servern. Die Schriften Inter und Manrope liegen lokal (WOFF2, `font-display: swap`, mit abgestimmter Ersatzschrift).

### Fremde Hosts im Code

| Host | Wo | Wann |
|---|---|---|
| `formsubmit.co` | `action` beider Formulare | erst beim Absenden |
| `maps.google.com` | Karten-Einbettung auf `/kontakt.html` (`data-src` am Platzhalter) | erst nach Klick auf „Karte laden" oder „Alle akzeptieren" |
| `www.google.com/maps` | Link „Route planen" / „In Google Maps öffnen" | nur bei Klick (neuer Tab) |
| `wa.me` | WhatsApp-Links auf jeder Seite | nur bei Klick (neuer Tab) |
| `www.googletagmanager.com` | `main.js`, Funktion `loadAnalytics` | derzeit nie: `ga4` ist `null` |
| `schema.org` | nur als Kennung im JSON-LD | keine Anfrage |

### Consent-Logik (`main.js`, `lib.mjs`)

- Speicher: `localStorage`, Schlüssel `ep_consent`, Werte `necessary` oder `all`. Keine Cookies.
- Der Dialog `#consent` („Externe Dienste") ist auf jeder Seite vorhanden, aber versteckt. Er öffnet sich von selbst nur, wenn eine GA4-Mess-ID gesetzt ist. Das ist nicht der Fall. Über „Cookie-Einstellungen" im Footer lässt er sich öffnen.
- Karte: Platzhalter mit Hinweistext; „Karte laden" setzt `all` und ersetzt den Platzhalter durch das iframe. Bei gespeichertem `all` lädt die Karte beim nächsten Besuch direkt.
- GA4: vorbereitet, lädt nur mit Mess-ID und Zustimmung `all`.
- Es gibt kein reCAPTCHA auf der Seite.

### Abweichungen zwischen Datenschutzerklärung und Technik

Aus `RECHTLICHE-HINWEISE.md`, am HTML nachgeprüft: FormSubmit wird in der Datenschutzerklärung nicht genannt; der Text nennt reCAPTCHA, das nicht eingebunden ist; der Hoster (GitHub Pages) ist nicht benannt; WhatsApp-Link und `localStorage`-Eintrag fehlen im Text. Die Klärung liegt bei Mert und der juristischen Prüfung.

## 6. Bilder

### Bestand

| Ort | Inhalt |
|---|---|
| `_build/src-img/` | 21 Dateien, etwa 4,5 MB: 19 Fotos (JPEG), dazu `europaneel-emblem.jpeg` und `europaneel-logo-original.webp` |
| `assets/img/` | 141 Dateien, etwa 7,5 MB: 66 AVIF (zusammen etwa 2,7 MB), 70 WebP (etwa 4,2 MB), 4 PNG (Logo hell/dunkel, Icons 192/512), 1 JPG (`og-europaneel.jpg`, 1200 × 630, etwa 67 KB) |

- Breiten je Foto: 480, 800, 1200, 1600 px, begrenzt durch die Originalbreite (kleinere Originale enden bei 799, 850, 900, 902 oder 1056 px). Logo in 360 px und Originalgröße.
- Qualität laut `images.mjs`: AVIF 52, WebP 76.
- Größte Dateien: `icon-512.png` (etwa 369 KB), `europaneel-standort-bottrop-1600.webp` (etwa 303 KB).
- Alt-Texte stehen zentral in `images.mjs` (`PHOTOS`) und landen in `images.json`. Sie beschreiben nur, was zu sehen ist, ohne Ort und Kunde. Einzelne Seiten überschreiben den Alt-Text.
- Jedes `<img>` hat `width`, `height` und `alt` (Build-Prüfung). Ausgabe als `<picture>` mit AVIF, WebP und `srcset`/`sizes`.

### Welche Fotos auf welchen Seiten (im `<main>`)

| Foto | Seiten |
|---|---|
| `kuehlanlage-rot-praxis`, `kuehlanlage-gruen-praxis`, `kuehlanlage-dunkel-praxis`, `kuehlzelle-tuerreihe-praxis`, `kuehlzelle-offene-tuer-praxis` | nur Startseite |
| `kuehlzelle-monoblock-werkstatt` | Startseite, Tiefkühlzellen, Referenzen |
| `europaneel-standort-bottrop` | Startseite, Unternehmen (und als `image` im Schema) |
| `europaneel-lager-bottrop` | Sandwichpaneele, Unternehmen |
| `europaneel-werkstatt-bottrop` | Unternehmen |
| `kuehlzelle-anthrazit-schiebetuer` | Kühlzellen, Kühlhaustüren, Sandwichpaneele, Metzgerei, Referenzen |
| `kuehlzelle-anthrazit-fliesenboden` | Kühlzellen, Gastronomie, Referenzen |
| `kuehlzelle-drehtuer-auffahrrampe` | Kühlzellen, Kühlhaustüren, Gastronomie, Referenzen |
| `kuehlzellen-schiebetueren-halle` | Kühlzellen, Montage, Metzgerei, Referenzen |
| `kuehlanlage-aggregat-schiebetueren` | Kühlzellen, Kühlhausbau, Kälteaggregate, Referenzen |
| `kuehlanlage-monoblock-aggregate` | Kühlhausbau, Kälteaggregate, Tiefkühlzellen, Montage, Referenzen |
| `kuehlanlage-mehrzellig-montage` | Kühlhausbau, Montage, Referenzen |
| `kuehlanlage-mehrzellig-hochformat` | Kühlhausbau, Referenzen |
| `kuehlanlage-schiebetuer-praxis` | Lebensmittelhandel & Hofladen |
| `kuehlzelle-tuer-praxis` | Bäckerei & Konditorei |

Ohne Foto im Inhalt: alle vier Ratgeber-Artikel, Ratgeber-Übersicht, Branchen-Übersicht, Kalkulator, Kontakt, Rechtsseiten. Die Referenzseite zeigt 9 Fotos mit Lightbox. `europaneel-emblem.jpeg` wird auf keiner Seite als Foto verwendet.

Laut Faktenblatt sind die sieben `*-praxis`-Fotos eigene Projekte von Europaneel und freigegeben. Es gibt keine Innenaufnahmen einer Zelle, keine Detailfotos von Türbeschlägen, Paneelstößen, Boden oder Zubehör und keine Fotos mit Orts- oder Branchenangabe.

## 7. SEO-Befund

### Vorhandene Leistungs- und Wissensseiten

| Typ | Seiten |
|---|---|
| Leistung | `/kuehlzellen/`, `/tiefkuehlzellen/`, `/kuehlhausbau/`, `/sandwichpaneele/`, `/kuehlhaustueren/`, `/kaelteaggregate/`, `/kuehlzellen-montage/` |
| Werkzeug | `/kalkulator.html` |
| Branche | `/branchen/` (Übersicht, dort zusätzlich Abschnitte zu Lebensmittelproduktion, Logistik & Lager, Pharma & Apotheken, Catering & Großküchen ohne eigene Seite), `/branchen/gastronomie/`, `/branchen/metzgerei/`, `/branchen/baeckerei-konditorei/`, `/branchen/lebensmittelhandel-hofladen/` |
| Ratgeber | `/ratgeber/` (Übersicht mit Glossar), `/ratgeber/kuehlzelle-kosten/`, `/ratgeber/paneelstaerke-kuehlzelle/`, `/ratgeber/kuehlzelle-planen/`, `/ratgeber/kuehlraum-bauen/` |
| Vertrauen | `/referenzen/`, `/unternehmen/`, `/kontakt.html` |

### Stärken und Schwächen je Seitentyp

| Seitentyp | Stärken | Schwächen |
|---|---|---|
| Startseite | Klarer Title mit „Kühlraumbau bundesweit", H1 mit Kühlzellen und Kühlhäusern, rund 1.270 Wörter, FAQ, Links zu allen Bereichen (20 Ziele), Standortblock mit NAP | „Kühlraumbau" steht im Title, aber nicht in der H1; viele Themen nur angerissen |
| Leistungsseiten | Je 560 bis 1.120 Wörter, saubere H2-Gliederung, Fakten-Leiste, Vergleichstabellen, FAQ mit Schema, `Service`-Schema, je 9 bis 15 interne Ziele | Zubehör und Ausstattung nur am Rand; `/kuehlhausbau/` muss Kühlhaus, Kühllager und mehrzellige Anlage zugleich tragen; Montageseite hat mit 132 Zeichen die kürzeste Description |
| Branchenseiten | Konkrete Temperaturtabellen mit Rechtsgrundlage, je 590 bis 740 Wörter, eigene FAQ | Gleicher Aufbau und teils wortgleiche Sätze (siehe Duplicate-Risiken); je nur 3 bis 4 eingehende Inhaltslinks; kein Foto mit echtem Branchenbezug |
| Ratgeber | Vier gründliche Artikel (700 bis 1.070 Wörter), Inhaltsverzeichnis, `Article`-Schema, gute Querverlinkung (10 bis 16 eingehende Seiten) | Nur vier Artikel, alle mit Datum 05.10.2026, keine Bilder, Autor ist die Firma (keine Person) |
| Kalkulator | Eigener Title auf „Preis online berechnen", FAQ, von 22 Seiten verlinkt | Das Wort „Konfigurator" kommt im HTML nur einmal vor (als `aria-label`), obwohl der Haupt-CTA „Kühlzelle konfigurieren" heißt; wenig erklärender Text außerhalb des Werkzeugs; für KI-Suche gesperrt |
| Referenzen | 9 echte Fotos, Lightbox | 285 Wörter, keine Projektdaten (Ort, Branche, Größe, Temperatur), keine Einzelseiten |
| Unternehmen / Kontakt | NAP einheitlich, Handelsregister und Geschäftsführer genannt, Karte, „So geht es weiter" | `/unternehmen/` nur von 4 Seiten aus dem Inhalt verlinkt; keine Personen, keine Nachweise oder Profile (`sameAs` leer) |
| Rechtsseiten | Eigene URLs, indexierbar | Datenschutztext passt nicht zur Technik (Abschnitt 5) |

### Interne Verlinkung

- Jede Sitemap-Seite ist aus mindestens drei anderen Inhaltsbereichen verlinkt (Build-Prüfung). Am schwächsten: `/branchen/gastronomie/` und `/branchen/metzgerei/` (je 3), `/unternehmen/`, `/branchen/baeckerei-konditorei/`, `/branchen/lebensmittelhandel-hofladen/` (je 4), `/ratgeber/` (6), `/sandwichpaneele/` (7).
- Am stärksten: Startseite (26), Kalkulator (22), Kontakt (21), Kühlzellen (18), Ratgeber „Kühlzelle planen" (16).
- Ratgeber-Artikel verlinken untereinander und zu Leistungsseiten; die Branchenseiten werden aus den Ratgeber-Artikeln kaum verlinkt.
- Die Navigation verlinkt alle Leistungs- und Branchenseiten, aber keinen einzelnen Ratgeber-Artikel.

### Strukturierte Daten

Ein JSON-LD-Block je Seite als `@graph`.

| Typ | Wo | Auffälligkeiten |
|---|---|---|
| `LocalBusiness` | jede erzeugte Seite, vollständig wiederholt | Adresse, Geo, Zeiten, Telefon, USt-ID, `areaServed` (DE, AT, CH, NL als Länder plus zehn Beispielstädte, laut Faktenblatt bestätigt), `knowsAbout`; `sameAs` ist leer (Platzhalter-Kommentar in der Konfiguration); keine Bewertungen (richtig, es gibt keine belegten) |
| `WebSite` | jede Seite | ohne Suchfunktion, passend |
| `WebPage` / `ContactPage` / `AboutPage` / `CollectionPage` | je Seite | `dateModified` aus dem Feld `updated` |
| `BreadcrumbList` | alle Seiten mit Brotkrumen | letzter Eintrag ohne `item` (zulässig) |
| `Service` | 7 Leistungsseiten und 4 Branchenseiten | ohne `offers`; `areaServed` nur Länder |
| `Article` | 4 Ratgeber-Artikel | `author` und `publisher` sind die Organisation; `datePublished` für alle gleich |
| `FAQPage` | 19 Seiten | sehr breit eingesetzt, auch auf Startseite, Kontakt und Kalkulator; ob Google dafür noch Rich Results zeigt, ist aus dem Repo nicht zu beurteilen |
| nicht vorhanden | – | kein `Product`/`Offer` für Türen oder Paneele, kein `ImageObject`/`ItemList` für Referenzen, kein Anwendungstyp für den Kalkulator, keine Person als Autor |

Open Graph: vollständig, aber alle 27 Seiten nutzen dasselbe Bild `og-europaneel.jpg`. Das Feld `ogPhoto` der Seiten wirkt nur im Schema (`primaryImageOfPage`, `image`).

### Duplicate-Risiken

- GitHub Pages liefert Nebenformen mit Status 200 (`/ordner/index.html`, `/kontakt`, `/kalkulator`). Abgesichert nur über Canonical und ein Skript, nicht über 301.
- `/turen.html` und `/galerie.html` antworten mit 200 und Meta-Refresh.
- Das CTA-Band steht mit gleichem Standardtext auf vielen Seiten (Startseite, Kühlzellen, Branchen-Übersicht, Gastronomie, Metzgerei, alle Ratgeber-Seiten, Unternehmen).
- Wiederholte FAQ: Montagedauer (Startseite, Kühlzellen, Montage), Erweiterung einer Zelle (Startseite, Kühlzellen), Kombination von Kühl- und Tiefkühlzelle (Tiefkühlzellen, Gastronomie, Bäckerei), Edelstahl-Antwort (Metzgerei, Bäckerei), Lieferung ins Ausland (Startseite, Kühlzellen).
- Wortgleiche Sätze auf Branchenseiten, zum Beispiel „Türschließer und Streifenvorhang halten bei häufigem Öffnen die Kälte drin" (Gastronomie, Lebensmittelhandel) und die Abschnitte „Platz optimal nutzen" und „Abwärme nicht in …".
- Begriffe Kühlzelle, Kühlraum, Kühlhaus, Kühlanlage, Kühllager werden auf mehreren Seiten erklärt; `/kuehlzellen/` und `/ratgeber/kuehlraum-bauen/` beantworten beide „Kühlzelle oder Kühlraum".
- Ablaufbeschreibungen (Anfrage, Aufmaß, Angebot, Montage) stehen auf Startseite, Kühlzellen, Kühlhausbau, Montage, Kontakt und Danke-Seite.

### Themenabgleich mit der Themenliste

| Thema | Stand | Wo |
|---|---|---|
| Kühlzelle nach Maß | vorhanden | `/kuehlzellen/` |
| Kühlzelle kaufen | teilweise | `/kuehlzellen/`, nur ein H2 „Kühlzelle kaufen: So läuft es ab"; kein Title, keine eigene Seite |
| Kühlzelle Preis / Kosten | vorhanden | `/ratgeber/kuehlzelle-kosten/`, `/kalkulator.html` |
| Kühlzelle Konfigurator | teilweise | `/kalkulator.html` heißt überall „Kalkulator"; „Konfigurator" fehlt in Title, H1 und Text |
| Kühlraum bauen | vorhanden (informativ) | `/ratgeber/kuehlraum-bauen/`; für „Kühlraum bauen lassen / Kühlraumbau" gibt es nur die Startseite |
| Kühlhausbau | vorhanden | `/kuehlhausbau/` |
| Tiefkühlzelle | vorhanden | `/tiefkuehlzellen/` |
| Kombizelle | fehlt | Das Wort kommt nirgends vor. Die Kombination wird in FAQ erwähnt (`/tiefkuehlzellen/`, Gastronomie, Bäckerei) und auf `/kuehlhausbau/` („Plus- und Minusbereiche kombinierbar") |
| Kühllager | teilweise | steht in der H1 von `/kuehlhausbau/`; keine eigene Seite |
| Kühlzelle ohne Aggregat | fehlt | Die Sache selbst ist belegt: Der Kalkulatorpreis gilt für Paneele und Tür, das Aggregat wird separat angeboten; Paneele und Türen gibt es einzeln. Es gibt aber keine Seite und keine Überschrift dazu |
| Gastronomie | vorhanden | `/branchen/gastronomie/` |
| Restaurant | teilweise | nur im Text und in einer FAQ der Gastronomie-Seite |
| Metzgerei | vorhanden | `/branchen/metzgerei/` |
| Kühlraumtür | vorhanden | `/kuehlhaustueren/` |
| Kühlhauspaneele | vorhanden | `/sandwichpaneele/` (im Hero-Vorspann und in einem H2) |
| Stromverbrauch | teilweise | ein Abschnitt in `/ratgeber/kuehlzelle-kosten/` („Betriebskosten: der Strom über die Jahre"), ohne Verbrauchswerte |
| Montage | vorhanden | `/kuehlzellen-montage/` |
| Selbstaufbau | teilweise | ein Abschnitt in `/ratgeber/kuehlraum-bauen/` („Selbst bauen? Was Sie beachten müssen"); Selbstabholung wird mehrfach angeboten, eine Aufbauhilfe gibt es nicht |
| Monoblock vs. Split | teilweise | Vergleichstabelle auf `/kaelteaggregate/`; kein eigener Artikel |
| Reinigung / Wartung | fehlt | nur Hinweise auf reinigungsfreundliche Oberflächen (Sandwichpaneele, Metzgerei, Bäckerei) |
| Türplanung | teilweise | Abschnitt 5 in `/ratgeber/kuehlzelle-planen/`, „Drehtür oder Schiebetür?" auf `/kuehlhaustueren/` |
| Häufige Fehler | fehlt | kein Artikel, das Wort kommt im Inhalt nicht vor |

Fehlende Ratgeber-Artikel also: Stromverbrauch, Monoblock oder Split, Reinigung und Wartung, Türplanung, häufige Fehler, Selbstaufbau, Kühlzelle ohne Aggregat. Fehlende oder nur halb belegte Angebotsthemen: Kombizelle, Kühllager, Kühlzelle kaufen, Konfigurator.

### Was die Seitentexte an Produktdetails tatsächlich nennen

| Detail | Aussage | Seite |
|---|---|---|
| Paneelstärken | 80, 100, 120, 150 mm mit U-Wert-Spannen „aus Datenblättern mehrerer Hersteller" | `/sandwichpaneele/` |
| Paneelstärken | Pluskühlung häufig 60–100 mm, Tiefkühlung meist 100–150 mm, unter −25 °C 120 mm und mehr; manche Systeme mit 80 mm bis −20 °C freigegeben | `/ratgeber/paneelstaerke-kuehlzelle/` |
| Paneele allgemein | „viele Stärken, Formate und Oberflächen am Lager"; welche Stärken Europaneel führt, steht nirgends | `/sandwichpaneele/` |
| Kern | PUR, PIR, Mineralwolle mit Richtwerten für λ und Brandverhalten | `/sandwichpaneele/`, `/ratgeber/paneelstaerke-kuehlzelle/` |
| Oberflächen / Farben | „u. a. Weiß und Anthrazit" in Projekten; Edelstahl als Herstellerempfehlung für nasse Bereiche | `/sandwichpaneele/`, Metzgerei, Bäckerei, Branchen-Übersicht |
| Verbindung | Nut und Feder, mit Verschlüssen zusammengezogen | `/sandwichpaneele/` |
| Boden | isoliertes Bodenelement „inkl. Siebdruckplatte" oder Aufstellung auf vorhandenem Boden in Bodenprofilen; Tiefkühlung immer mit Boden; Unterfrierschutzheizung bei großen Anlagen | `/kuehlzellen/`, `/tiefkuehlzellen/`, `/kalkulator.html` |
| Raumhöhen | ohne Boden 2,10–4,60 m, mit Boden 2,20–4,70 m in 50-cm-Schritten | `/kuehlzellen/`, `/tiefkuehlzellen/`, `/kalkulator.html` |
| Rampe | Auffahrrampe oder Schwelle bei Bodenelement; „Auffahrrampe aus Riffelblech" als Bildunterschrift; Auffahrrampen bei Kühllagern | `/kuehlzellen/`, `/kuehlhausbau/`, `/referenzen/`, Startseite, Branchen-Übersicht |
| Regale | nur als Last („Regale, Hubwagen und Paletten müssen getragen werden"); kein Regalangebot | `/ratgeber/kuehlzelle-planen/` |
| Streifenvorhang | als Mittel gegen Kälteverlust, nie als Lieferposition; eine Bildunterschrift „Beispielfoto: Kühlanlage mit Schiebetür und Streifenvorhang" | `/kuehlhaustueren/`, Gastronomie, Lebensmittelhandel, Metzgerei, `/kuehlhausbau/`, Branchen-Übersicht, `/ratgeber/kuehlzelle-kosten/` |
| Türschließer | wie Streifenvorhang, nur als Empfehlung | dieselben Seiten |
| Schnelllauftor | einmal erwähnt | `/kuehlhausbau/` |
| Beleuchtung | nur als Pflicht nach DIN 8986 und als Stromanschluss „für Aggregat und Beleuchtung"; keine Produktangabe | `/tiefkuehlzellen/`, `/kuehlhausbau/`, `/kuehlzellen-montage/`, `/ratgeber/kuehlzelle-kosten/`, `/ratgeber/kuehlzelle-planen/` |
| Notruf / Alarm | DIN 8986 und DIN EN 378-1 (Alarm über 10 m³ unter 0 °C) | `/tiefkuehlzellen/`, `/kuehlhausbau/`, `/ratgeber/kuehlzelle-planen/` |
| Aggregat-Bauformen | Huckepack (in die Zellenwand eingehängt), Monoblock, Split; Deckenaggregat als eigene Bauform erwähnt; Abwärme, Abtauung, Kältemittel (F-Gase-Verordnung, R290) | `/kaelteaggregate/`; Kurzfassung auf Startseite, `/kuehlzellen/`, `/kuehlhausbau/`, `/kuehlzellen-montage/`, `/unternehmen/`, Glossar in `/ratgeber/` |
| Aggregat-Daten | keine Hersteller, Leistungen oder Typen | – |
| Drehtüren | 9 Formate: 75 × 175, 75 × 190, 80 × 190, 90 × 190, 110 × 190, 100 × 200, 100 × 220, 120 × 200, 120 × 220 cm | `/kuehlhaustueren/`, `/kalkulator.html` |
| Schiebetüren | 14 Formate von 150 × 200 bis 250 × 250 cm, Preise auf Anfrage | `/kuehlhaustueren/` |
| Türdetails | Anschlag links oder rechts, mit oder ohne Schwelle, Öffnung von innen (DIN 8986), Tiefkühltür „üblicherweise mit Rahmenheizung", beheiztes Druckausgleichsventil | `/kuehlhaustueren/`, `/tiefkuehlzellen/`, `/kuehlzellen/` |
| Deckenlasten | Rohrbahnen oder Haken müssen eingeplant werden | Metzgerei |
| Hygienedetails | gerundete Innenecken, Hohlkehlen | `/sandwichpaneele/`, Metzgerei |
| Wandabstand | mindestens 50 mm (Plus) bzw. 100 mm (Minus) laut Herstellern | `/ratgeber/kuehlzelle-planen/`, `/ratgeber/paneelstaerke-kuehlzelle/` |

Viele technische Angaben sind als Herstellerrichtwerte formuliert, nicht als Zusage, was Europaneel liefert. Für einen Konfigurator mit Zubehör fehlen belegte Angaben zu Rampe, Regalen, Streifenvorhang, Beleuchtung, Türschließer und zu den geführten Paneelstärken.

## 8. Performance, Barrierefreiheit, Sicherheit (aus dem Code)

### Performance

| Datei | Größe unkomprimiert | Geladen auf |
|---|---|---|
| `site.min.css` | etwa 63 KB | allen Seiten |
| `calc.min.css` | etwa 9,5 KB | Kalkulator |
| `main.js` | etwa 18 KB (nicht minifiziert) | allen Seiten, `defer` |
| `calc.js` | etwa 45 KB (verschleiert) | Kalkulator, `defer` |
| `calc-ui.js` | etwa 31 KB (verschleiert) | Kalkulator, `defer` |
| `icons.svg` | etwa 13,5 KB | bei Bedarf über `<use>` |
| HTML | 21 bis 55 KB je Seite | – |

- Versions-Parameter an CSS, JS und Sprite (Hash) gegen den festen Cache.
- Preloads: zwei Schriften (`manrope-800`, `inter-400`) auf jeder Seite; auf Seiten mit Hero-Foto zusätzlich das Bild als AVIF mit `fetchpriority="high"`.
- Alle übrigen Bilder mit `loading="lazy"` und `decoding="async"`. Startseite: 10 Bilder, davon 8 lazy.
- Kein Inline-CSS für den ersten Bildschirm; die ganze CSS-Datei blockiert das Rendern.
- Keine Dritt-Skripte.
- Messwerte gibt es nur aus `TEST-REPORT.md` (lokal, ohne Kompression, Labordaten): mobil Performance 90 bis 100, LCP Startseite 3,3 s, Kühlzellen 2,9 s; Desktop überall 100; CLS praktisch 0. Felddaten liegen im Repo nicht vor.

### Barrierefreiheit

Vorhanden:

- Sprunglink, `lang="de"`, genau eine H1 je Seite, Landmarken mit Beschriftung (`nav`, `main`, `footer`, `aside`).
- Sichtbarer Fokus global (`:focus-visible`, 2 px Rot mit Abstand) und für Sonderfälle.
- Menüs mit `aria-expanded`/`aria-controls`, Escape schließt, Fokus kehrt zurück; mobile Navigation mit Fokusfalle; `aria-current="page"`.
- Native `<dialog>` für Anfrage und Lightbox; Fokus kehrt zum Auslöser zurück.
- Formulare: `label` je Feld, `aria-required`, `aria-describedby` für Hinweis und Fehler (Kontaktformular), `aria-invalid`, Sammelhinweis mit `role="alert"`, `autocomplete`-Werte.
- FAQ als `details/summary`; Tabellen mit `scope`, breite Tabellen als fokussierbare Region.
- `prefers-reduced-motion` wird beachtet; Scroll-Reveal hat ein Sicherheitsnetz.
- Farb-Tokens für dunkle Flächen (`--on-dark`, `--on-dark-2`, `--on-dark-3`, `--red-on-dark`) getrennt von hellen Flächen (`--ink`, `--steel-*`, `--red`). Trefferflächen 44 px laut Commit.
- Lighthouse Accessibility 100 auf fünf geprüften Seiten (lokal).

Offen oder auffällig:

- Der Einwilligungsdialog ist ein `div` mit `role="dialog"` ohne Fokusfalle und ohne `aria-modal`.
- Rechtsklick und Ziehen auf Bildern werden blockiert (Bildschutz); das nimmt auch „Bild in neuem Tab öffnen".
- Kalkulator: Bedienung über `onclick`-Attribute; `aria-pressed` an den Optionsknöpfen wird erst nach dem ersten Klick gesetzt; im Anfrage-Dialog fehlen `aria-describedby`-Verknüpfungen für Fehlertexte.
- Kontaktformular: Die Feldgruppe „Worum geht es?" ist als Pflicht markiert, technisch aber nur vorbelegt.
- Nicht geprüft laut `TEST-REPORT.md`: Screenreader, Firefox, WebKit, echte Geräte. Kontrastwerte wurden hier nicht nachgerechnet.

### Sicherheit

- Suche nach Schlüsseln, Passwörtern und Tokens in den eingecheckten Dateien: kein Treffer. Es gibt keine `.env`-Datei im Repo.
- `.gitignore` schließt aus: `assets/calc.src.js`, `_build/private/`, `_intern/`, Office- und Tabellen-Dateien (`*.xlsx`, `*.xls`, `*.csv`, `*.docx`), `*.bak`, `*.zip`, `*.map`, `*.log`, `node_modules/`, im Arbeitsstand zusätzlich `_work/`.
- `_build/private/` ist nicht eingecheckt. Dateien dort zum Zeitpunkt der Auswertung (nur Namen): `calc.src.js`, später zusätzlich `preis-kern.src.js` aus dem laufenden Umbau. Das Skript `obfuscate.mjs` im Commit erwartet außerdem `calc-ui.src.js`; diese Datei lag lokal nicht vor.
- Die Preislogik liegt nur verschleiert im Netz. Verschleierung ist kein Geheimnisschutz: Der Code läuft im Browser. Die Tür-Aufpreise stehen zusätzlich lesbar im HTML der Kalkulatorseite und in `_build/pages/kalkulator.mjs` (öffentliches Repo).
- Kein Server, keine Datenbank, keine Cookies. Sicherheits-Header und CSP sind auf GitHub Pages nicht setzbar; eine CSP per Meta würde laut `CHANGELOG.md` den Kalkulator gefährden.
- Externe Links mit `target="_blank"` tragen `rel="noopener"`.
- Die Ziel-Adresse der Formulare steht im Klartext in der `action` und ist damit für Adress-Sammler lesbar.
- Die Datei `google40dca58a7143e544.html` ist die Bestätigung für die Google Search Console und muss liegen bleiben.

## 9. Priorisierte Schwächen

| Prio | Schwäche | Begründung |
|---|---|---|
| P0 | Datenschutzerklärung passt nicht zur Technik (FormSubmit fehlt, reCAPTCHA genannt, Hoster unbenannt) | Rechtliches Risiko auf dem wichtigsten Weg der Seite; ändern darf es nur Mert nach Prüfung. |
| P0 | Alle Anfragen hängen an einem einzigen externen Dienst ohne Ausfallerkennung | Fällt FormSubmit aus oder landet die Mail im Spam, merkt es niemand; der echte Versand ist im Projekt nie getestet worden. |
| P1 | Spam-Schutz nur im Browser, Captcha des Dienstes abgeschaltet, Zieladresse im Klartext | Bots, die direkt an den Dienst senden, werden nicht aufgehalten. |
| P1 | Keine Erfolgsmessung (GA4 leer, keine Search-Console-Daten im Projekt) | Ob Änderungen Anfragen bringen oder kosten, lässt sich nicht belegen. |
| P1 | Kalkulator deckt nur Paneele und Tür ab; Schiebetür, Aggregat und Zubehör fehlen | Der wichtigste CTA führt zu einem Werkzeug, das einen großen Teil des Angebots nicht abbildet. |
| P1 | Themenlücken bei belegten Leistungen: Kombination Kühl-/Tiefkühlzelle, Kühlzelle ohne Aggregat, Kühllager, „kaufen", „Konfigurator" | Für diese Suchen gibt es keine klare Zielseite. |
| P1 | Zubehör und Ausstattung (Rampe, Regale, Streifenvorhang, Beleuchtung, Türschließer, geführte Paneelstärken) sind nicht als Angebot beschrieben | Ohne belegte Angaben kann weder die Seite noch ein Konfigurator sie verkaufen. |
| P2 | Referenzen ohne Projektdaten und mit wenig Text | Der stärkste Vertrauensbeweis bleibt unter seinen Möglichkeiten. |
| P2 | Ratgeber klein (4 Artikel), ohne Bilder, ein Datum, Autor ist die Firma | Sieben Themen der Liste fehlen ganz oder sind nur Absätze. |
| P2 | Wiederholte Textbausteine und wortgleiche FAQ-Antworten | Seiten unterscheiden sich weniger, als sie könnten; Branchenseiten wirken wie Vorlagen. |
| P2 | Weiterleitungen nur per Meta-Refresh und Skript; `/kontakt/` und `/kalkulator/` liefern 404; gemischte URL-Formen | Grenze des Hostings; jede neue URL muss von Anfang an stimmen. |
| P2 | Strukturierte Daten ohne `sameAs`, ohne Produkt- oder Referenzdaten; ein Vorschaubild für alle Seiten | Vorhandene Belege (Türformate, Fotos) werden nicht maschinenlesbar genutzt. |
| P2 | Branchenseiten und `/unternehmen/` sind schwach verlinkt (3 bis 4 Seiten) | Sie bekommen intern wenig Gewicht. |
| P3 | Eine CSS-Datei mit 63 KB für alle Seiten; Startseite mobil mit LCP über 3 s (lokal gemessen) | Kein akutes Problem, aber die Startseite ist die langsamste Seite. |
| P3 | Einwilligungsdialog ohne Fokusführung; Bildschutz blockiert das Kontextmenü | Kleine Hürden für Tastatur- und Hilfsmittelnutzer. |
| P3 | Anfrage-Dialog des Kalkulators mit acht Pflichtfeldern inklusive Straße | Hohe Hürde für eine erste Preisanfrage; Feldnamen weichen vom Kontaktformular ab (`Name` gegenüber `Ansprechpartner`). |
| P3 | Altlasten: `logo.png` im Wurzelordner, ungenutztes `emailContact`, ungenutzte Quellbilder, `icon-512.png` mit 369 KB | Kein Schaden, aber unnötiger Ballast. |
| P3 | `lastmod` und Artikel-Datum werden von Hand gepflegt | Angaben können veralten, ohne dass der Build es merkt. |
