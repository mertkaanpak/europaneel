# 301-Matrix und Adressschutz (Stand 12.12.2026, Relaunch 3.1)

## Ergebnis
**Keine bestehende Adresse ändert sich, keine entfällt.** Geprüft automatisch gegen die Sitemap des Live-Stands (`origin/main`): alle 22 Adressen sind weiter vorhanden, mit gleichem Pfad und gleichem Canonical (siehe `docs/SEO-SEITEN.md`, Abschnitt „Bestandsschutz der Adressen“). Es ist deshalb keine neue Weiterleitung nötig.

## Matrix
| Adresse | Antwort | Ziel | Technik | Änderung im Relaunch |
|---|---|---|---|---|
| 22 Adressen der bisherigen Sitemap | 200 | sie selbst | Canonical auf sich selbst | keine (Inhalt und Gestaltung neu, Adresse gleich) |
| `/kalkulator.html` | 200 | sie selbst | Canonical | Konfigurator 2.0 unter derselben Adresse |
| `/kalkulator.html?modus=paneele`, `?typ=…`, `?beispiel=…`, `?L=…&B=…` | 200 | Canonical `/kalkulator.html` | Parameter steuern nur den Startzustand | neu, keine eigenen Seiten für Suchmaschinen |
| `/referenzen/#filter=…` | 200 | Canonical `/referenzen/` | Anker, kein eigener Inhalt | neu |
| `/danke.html?k=EP-…` | 200 | `noindex` | Parameter zeigt nur die Konfigurationsnummer | neu |
| `/ratgeber/monoblock-oder-split/` | 200 | sie selbst | neu in der Sitemap | **neue Seite** |
| `/ratgeber/kuehlraumtuer-planen/` | 200 | sie selbst | neu in der Sitemap | **neue Seite** |
| `/ratgeber/kuehlzelle-stromverbrauch/` | 200 | sie selbst | neu in der Sitemap | **neue Seite** |
| `/ratgeber/kuehlzelle-fehler-vermeiden/` | 200 | sie selbst | neu in der Sitemap | **neue Seite** |
| `/rechner/` | 200 | sie selbst | neu in der Sitemap | **neue Seite** (12.12., Übersicht der Planungshilfen) |
| `/rechner/kuehlzelle-groesse/` | 200 | sie selbst | neu in der Sitemap | **neue Seite** (Größenfinder) |
| `/rechner/paneelstaerke/` | 200 | sie selbst | neu in der Sitemap | **neue Seite** (Paneelstärken-Berater) |
| `/rechner/kuehlzelle-stromverbrauch/` | 200 | sie selbst | neu in der Sitemap | **neue Seite** (Stromverbrauchsrechner) |
| `/rechner/kaeltetechnik/` | 200 | sie selbst | neu in der Sitemap | **neue Seite** (Kältetechnik-Berater) |
| `/turen.html` | 200 | `/kuehlhaustueren/` | Meta-Refresh 0 s, Canonical, JavaScript | unverändert |
| `/galerie.html` | 200 | `/referenzen/` | Meta-Refresh 0 s, Canonical, JavaScript | unverändert |
| `/index.html`, `/<ordner>/index.html`, `/kontakt`, `/kalkulator`, `/danke` | 200 | Hauptform | Canonical plus `location.replace` im Kopf | unverändert, gilt automatisch auch für die neuen Seiten |
| `/impressum/`, `/datenschutz/`, `/agb/` | 200 | sie selbst | außerhalb der Sitemap | unverändert (Texte nicht angefasst) |
| `/llms.txt` | 200 | – | Textdatei | neu |
| unbekannte Adresse | 404 | `404.html` | GitHub Pages | unverändert |

## Hinweise
- GitHub Pages kann kein serverseitiges 301 für einzelne Adressen. Deshalb gilt weiter: Adressen müssen von Anfang an stimmen. Die vier neuen Ratgeber-Adressen folgen dem bestehenden Muster (`/ratgeber/<thema>/`).
- Interne Links zeigen nie auf weitergeleitete Adressen oder Nebenformen. Der Build bricht sonst mit Fehler ab.
- Einzelheiten zum Verhalten des Hostings: `docs/europaneel-digital-excellence/REDIRECT-MAPPING.md` (weiter gültig).
- Nach der Veröffentlichung: Sitemap in der Search Console neu einreichen, die neun neuen Adressen (vier Ratgeber, fünf unter `/rechner/`) zur Indexierung anmelden. Eine Zusage zu Platzierungen ist damit nicht verbunden.
