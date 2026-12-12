// SEO-Bericht aus den erzeugten Seiten: Title, Description, H1, H2-Zahl, Schema-Typen, eingehende Links aus dem Inhalt.
// Vergleicht außerdem die Sitemap mit dem Stand von origin/main (bestehende URLs müssen erhalten bleiben).
// Aufruf: node tests/tools/seo-report.mjs  → docs/SEO-SEITEN.md
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = path.resolve(import.meta.dirname, '../..');
const locs = (xml) => [...xml.matchAll(/<loc>https:\/\/www\.europaneel\.de([^<]+)<\/loc>/g)].map((m) => m[1]);
const jetzt = locs(fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8'));
let alt = []; try { alt = locs(execFileSync('git', ['show', 'origin/main:sitemap.xml'], { cwd: ROOT }).toString()); } catch (e) { alt = []; }
const file = (p) => path.join(ROOT, p.endsWith('/') ? p.slice(1) + 'index.html' : p.slice(1));
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const strip = (h) => dec(h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim());
const seiten = jetzt.map((p) => {
  const html = fs.readFileSync(file(p), 'utf8'); const main = (html.match(/<main[\s\S]*?<\/main>/) || [''])[0];
  const ld = JSON.parse((html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || '{}');
  return { p, title: dec((html.match(/<title>([^<]+)/) || [])[1] || ''), desc: dec((html.match(/name="description" content="([^"]+)"/) || [])[1] || ''),
    h1: strip((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || ''), h2: (main.match(/<h2[\s>]/g) || []).length,
    typen: (ld['@graph'] || []).map((n) => n['@type']).filter((t) => !['LocalBusiness', 'WebSite'].includes(t)).join(', '),
    links: new Set([...main.matchAll(/<a\b[^>]*\shref="(\/[^"#?]*)/g)].map((m) => m[1])), woerter: strip(main).split(' ').length };
});
for (const s of seiten) s.ein = seiten.filter((x) => x.p !== s.p && x.links.has(s.p)).length;
const neu = jetzt.filter((p) => !alt.includes(p)), weg = alt.filter((p) => !jetzt.includes(p));
const md = `# SEO-Übersicht aller Seiten (automatisch erzeugt)

Erzeugt mit \`node tests/tools/seo-report.mjs\` aus den fertigen HTML-Dateien. Stand: ${new Date().toLocaleDateString('de-DE')}.
Keine Suchvolumina, keine Positionen: Dafür liegen im Projekt keine Daten vor.

## Bestandsschutz der Adressen
- Adressen in der Sitemap des Live-Stands (origin/main): **${alt.length}**
- Davon weiterhin vorhanden: **${alt.length - weg.length}**${weg.length ? `\n- **Entfallen (301 nötig!):** ${weg.join(', ')}` : '\n- Entfallen: **keine**. Es ist keine neue Weiterleitung nötig.'}
- Neu hinzugekommen: **${neu.length}**${neu.length ? ' (' + neu.join(', ') + ')' : ''}

## Seiten
| Adresse | Title (Zeichen) | H1 | Description (Zeichen) | H2 | Wörter | Schema | Eingehende Links |
|---|---|---|---|---:|---:|---|---:|
${seiten.map((s) => `| \`${s.p}\` | ${s.title.replace(/\|/g, '/')} (${s.title.length}) | ${s.h1} | ${s.desc} (${s.desc.length}) | ${s.h2} | ${s.woerter} | ${s.typen} | ${s.ein} |`).join('\n')}

Eingehende Links: Anzahl anderer Seiten der Sitemap, die aus dem Inhaltsbereich (ohne Kopf und Fuß) auf die Seite verlinken. Ziel: mindestens 3.
`;
fs.writeFileSync(path.join(ROOT, 'docs/SEO-SEITEN.md'), md);
console.log(`SEO-Bericht: ${seiten.length} Seiten, ${weg.length} entfallen, ${neu.length} neu, wenigste eingehende Links: ${Math.min(...seiten.map((s) => s.ein))}`);
for (const s of seiten) if (s.ein < 3 || s.title.length > 65 || s.desc.length > 160 || s.desc.length < 90) console.log('  prüfen:', s.p, 'Links', s.ein, 'Title', s.title.length, 'Desc', s.desc.length);
