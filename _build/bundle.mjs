// Bündelt die Konfigurator-Quellen (_build/src/konfigurator) nach assets/js/konfig/.
// Ergebnis: app.js (klein, sofort) sowie nachladbare Teile für 3D (three.js) und PDF (jsPDF).
// Aufruf: node _build/bundle.mjs   (danach node _build/build.mjs für die Cache-Versionen in den Seiten)
import { build } from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const out = path.join(ROOT, 'assets/js/konfig');
fs.rmSync(out, { recursive: true, force: true });
const LIZENZ = `/* (c) Europaneel GmbH, Bottrop – Kühlzellen-Konfigurator. Urheberrechtlich geschützt. Enthält ggf. three.js (MIT, © three.js authors) und jsPDF (MIT, © James Hall, yWorks GmbH u. a.), Lizenztexte: /assets/js/konfig/LIZENZEN.txt */`;
const res = await build({
  entryPoints: [path.join(ROOT, '_build/src/konfigurator/app.js')],
  outdir: out, bundle: true, format: 'esm', splitting: true, minify: true, target: ['es2020'],
  entryNames: '[name]', chunkNames: 't-[hash]', legalComments: 'none', banner: { js: LIZENZ }, metafile: true,
  // jsPDF lädt optionale Zusätze (html2canvas, dompurify, canvg) nur für Funktionen, die hier nicht genutzt werden
  external: ['html2canvas', 'dompurify', 'canvg'],
  logLevel: 'warning',
});
const lic = (p) => { try { return fs.readFileSync(path.join(ROOT, 'node_modules', p), 'utf8'); } catch (e) { return '(Lizenzdatei nicht gefunden)'; } };
fs.writeFileSync(path.join(out, 'LIZENZEN.txt'), `Drittanbieter-Software im Kühlzellen-Konfigurator von europaneel.de (lokal ausgeliefert, keine Fremdserver)\n\n=== three.js ===\n${lic('three/LICENSE')}\n\n=== jsPDF ===\n${lic('jspdf/LICENSE')}\n\n=== fflate (in jsPDF enthalten) ===\n${lic('fflate/LICENSE')}\n`);
// Planungshilfen (/rechner/): eine kleine Datei ohne Nachladen, klassisches Skript mit defer
const tools = await build({
  entryPoints: [path.join(ROOT, '_build/src/tools/app.js')], outfile: path.join(ROOT, 'assets/js/tools.js'),
  bundle: true, format: 'iife', minify: true, target: ['es2019'], legalComments: 'none', metafile: true, logLevel: 'warning',
  banner: { js: '/* (c) Europaneel GmbH, Bottrop – Planungshilfen (Größenfinder, Paneelstärke, Wärmestrom, Kältetechnik). Urheberrechtlich geschützt. */' },
});
Object.assign(res.metafile.outputs, tools.metafile.outputs);
for (const [f, m] of Object.entries(res.metafile.outputs)) console.log(`${path.relative(ROOT, path.resolve(f)).replace(/\\/g, '/')}  ${(m.bytes / 1024).toFixed(1)} kB`);
