// Lighthouse-Labormessung gegen die lokale Vorschau (Desktop und Mobil). Aufruf:
//   node tests/tools/lighthouse.mjs [pfad ...]      → docs/LIGHTHOUSE.md und _work/lighthouse.json
// Labormessung auf dem Entwicklungsrechner: Die Werte schwanken je Lauf und ersetzen keine Felddaten echter Besucher.
// Der lokale Server liefert Textdateien wie GitHub Pages mit gzip aus. Standard: alle Adressen der sitemap.xml.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import lighthouse from 'lighthouse';
import desktopConfig from 'lighthouse/core/config/desktop-config.js';
import { start } from '../../_build/serve.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const STD = [...fs.readFileSync(path.resolve(import.meta.dirname, '../../sitemap.xml'), 'utf8').matchAll(new RegExp('<loc>https?://[^/]+([^<]*)</loc>', 'g'))].map((x) => x[1]);
const paths = process.argv.slice(2).filter((a) => a.startsWith('/')); const liste = paths.length ? paths : STD;
const port = 8700 + Math.floor(Math.random() * 90); const srv = await start(port);
// Chrome selbst starten und per Debug-Port übergeben (der eingebaute Starter von Lighthouse hängt unter Windows gelegentlich).
const prof = path.join(ROOT, '_work/lh-profile'); fs.rmSync(prof, { recursive: true, force: true }); fs.mkdirSync(prof, { recursive: true });
const dbg = 9300 + Math.floor(Math.random() * 90);
const chrome = spawn(CHROME, [`--remote-debugging-port=${dbg}`, `--user-data-dir=${prof}`, '--headless=new', '--no-first-run', '--no-default-browser-check', '--disable-extensions', 'about:blank'], { stdio: 'ignore' });
for (let i = 0; i < 60; i++) { try { if ((await fetch(`http://127.0.0.1:${dbg}/json/version`)).ok) break; } catch (e) { /* warten */ } await new Promise((r) => setTimeout(r, 200)); }
const erg = [];
for (const p of liste) for (const modus of ['desktop', 'mobil']) {
  let j;
  try { j = (await lighthouse(`http://127.0.0.1:${port}${p}`, { port: dbg, output: 'json', logLevel: 'error', onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'] }, modus === 'desktop' ? desktopConfig : undefined)).lhr; }
  catch (err) { console.log('FEHLER', p, modus, String(err).slice(0, 200)); erg.push({ p, modus, fehler: true }); continue; }
  fs.mkdirSync(path.join(ROOT, '_work/lh'), { recursive: true }); fs.writeFileSync(path.join(ROOT, '_work/lh', (p.replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'start') + '-' + modus + '.json'), JSON.stringify(j));
  const c = j.categories, a = j.audits; const pkt = (k) => Math.round((c[k].score || 0) * 100);
  const e = { p, modus, perf: pkt('performance'), a11y: pkt('accessibility'), bp: pkt('best-practices'), seo: pkt('seo'), lcp: Math.round(a['largest-contentful-paint'].numericValue), cls: +a['cumulative-layout-shift'].numericValue.toFixed(3), tbt: Math.round(a['total-blocking-time'].numericValue), kb: Math.round(a['total-byte-weight'].numericValue / 1024), fcp: Math.round(a['first-contentful-paint'].numericValue),
    dreiD: (a['network-requests']?.details?.items || []).some((r) => r.url.includes('/konfig/t-') && r.transferSize > 100000),
    offen: Object.values(a).filter((x) => x.score !== null && x.score < 0.9 && x.scoreDisplayMode !== 'informative' && x.scoreDisplayMode !== 'manual' && x.scoreDisplayMode !== 'notApplicable' && !['metricSavings'].includes(x.scoreDisplayMode) && Object.values(c).some((k) => k.auditRefs.some((r2) => r2.id === x.id && r2.weight > 0 || (r2.id === x.id && k.id !== 'performance')))).map((x) => x.id) };
  erg.push(e); console.log(`${p} ${modus}: Leistung ${e.perf}, A11y ${e.a11y}, Best Practices ${e.bp}, SEO ${e.seo}, LCP ${e.lcp} ms, CLS ${e.cls}, TBT ${e.tbt} ms${e.offen.length ? ' · offen: ' + e.offen.join(', ') : ''}`);
}
chrome.kill(); srv.close();
fs.writeFileSync(path.join(ROOT, '_work/lighthouse.json'), JSON.stringify(erg, null, 1));
if (!paths.length) {
  const zeile = (e) => (e.fehler ? `| \`${e.p}\` | ${e.modus} | Messung fehlgeschlagen | | | | | | | | |` : `| \`${e.p}\` | ${e.modus} | ${e.perf} | ${e.a11y} | ${e.bp} | ${e.seo} | ${(e.lcp / 1000).toFixed(1).replace('.', ',')} s | ${String(e.cls).replace('.', ',')} | ${e.tbt} ms | ${e.kb} KB | ${e.offen.join(', ') || '–'} |`);
  const ok = erg.filter((e) => !e.fehler); const min = (m, k) => Math.min(...ok.filter((e) => e.modus === m).map((e) => e[k]));
  fs.writeFileSync(path.join(ROOT, 'docs/LIGHTHOUSE.md'), `# Lighthouse-Messung (Labor, lokale Vorschau)

Stand: ${new Date().toLocaleString('de-DE')}. Werkzeug: Lighthouse ${JSON.parse(fs.readFileSync(path.join(ROOT, 'node_modules/lighthouse/package.json'), 'utf8')).version}, Chrome, \`node tests/tools/lighthouse.mjs\`.

**Einordnung:** Das sind Laborwerte auf dem Entwicklungsrechner gegen den lokalen Vorschau-Server (gzip wie bei GitHub Pages, ohne echtes Netz). Sie schwanken von Lauf zu Lauf um einige Punkte. Felddaten echter Besucher (Core Web Vitals in der Search Console) gibt es erst nach der Veröffentlichung. „Mobil“ simuliert ein langsames Smartphone mit gedrosseltem Netz.

**Ziele:** Desktop Leistung ≥ 95, Mobil ≥ 90 auf Inhaltsseiten, Barrierefreiheit ≥ 95, Best Practices ≥ 95, SEO rund 100.

**Niedrigste Werte:** Desktop Leistung ${min('desktop', 'perf')}, Mobil Leistung ${min('mobil', 'perf')}, Barrierefreiheit ${Math.min(min('desktop', 'a11y'), min('mobil', 'a11y'))}, Best Practices ${Math.min(min('desktop', 'bp'), min('mobil', 'bp'))}, SEO ${Math.min(min('desktop', 'seo'), min('mobil', 'seo'))}.

| Seite | Modus | Leistung | Barrierefreiheit | Best Practices | SEO | LCP | CLS | TBT | Übertragen | Offene Prüfpunkte |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
${erg.map(zeile).join('\n')}

${fs.existsSync(path.join(ROOT, 'docs/LIGHTHOUSE-NOTIZEN.md')) ? fs.readFileSync(path.join(ROOT, 'docs/LIGHTHOUSE-NOTIZEN.md'), 'utf8').replace('{{3D}}', erg.filter((e) => e.dreiD).map((e) => e.modus).join(' und ') || 'nicht geladen') + String.fromCharCode(10) : ''}LCP = größtes sichtbares Element geladen (Ziel ≤ 2,5 s), CLS = Layout-Verschiebung (Ziel ≤ 0,1), TBT = blockierte Zeit im Labor (Näherung für die Reaktionszeit INP, die nur im Feld messbar ist).
`);
}
process.exit(0);
