// Textvergleich für die Inhaltsprüfung (Korrekturrunde 5).
// 1) node tests/tools/textvergleich.mjs paare      → identische Sätze (ab 50 Zeichen) zwischen Seitenpaaren mit Themenüberschneidung
// 2) node tests/tools/textvergleich.mjs normen     → Sätze mit Norm-/Technikvorgaben: steht der Satz identisch im Live-Stand (origin/main)?
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
const root = new URL('../../', import.meta.url);
const lies = (p) => fs.readFileSync(new URL(p.replace(/^\//, '') + (p.endsWith('/') ? 'index.html' : ''), root), 'utf8');
const live = (p) => { try { return execFileSync('git', ['show', 'origin/main:' + p.replace(/^\//, '') + (p.endsWith('/') ? 'index.html' : '')], { cwd: root, encoding: 'utf8', maxBuffer: 1e8 }); } catch { return ''; } };
export function saetze(html) {
  const m = html.match(/<main[\s\S]*<\/main>/); let t = m ? m[0] : html;
  t = t.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<svg[\s\S]*?<\/svg>/g, ' ').replace(/<\/(p|li|h\d|td|th|dd|dt|summary|figcaption|div|small|span|a|b)>/g, '$&\n').replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"');
  const out = new Set();
  for (const z of t.split(/\n/)) for (const s of z.split(/(?<=[.!?:])\s+/)) { const x = s.replace(/\s+/g, ' ').trim(); if (x.length >= 50) out.add(x); }
  return out;
}
const PAARE = [['/kaelteaggregate/', '/ratgeber/monoblock-oder-split/'], ['/kaelteaggregate/', '/rechner/kaeltetechnik/'], ['/ratgeber/monoblock-oder-split/', '/rechner/kaeltetechnik/'], ['/kuehlhaustueren/', '/ratgeber/kuehlraumtuer-planen/'], ['/ratgeber/paneelstaerke-kuehlzelle/', '/rechner/paneelstaerke/'], ['/sandwichpaneele/', '/rechner/paneelstaerke/'], ['/sandwichpaneele/', '/ratgeber/paneelstaerke-kuehlzelle/'], ['/ratgeber/kuehlzelle-stromverbrauch/', '/rechner/kuehlzelle-stromverbrauch/']];
// Seitenstandard (Fußzeile der Werkzeuge, CTA-Bänder), der bewusst gleich ist
const STANDARD = /Maßgeblich ist das Datenblatt|Richtpreis im Konfigurator bezieht sich|Cookie|Urheber|schriftliche[ns]? Angebot|Jetzt anfragen|Kühlzelle konfigurieren|Richtpreis sofort|ohne Registrierung|Mo–Fr|Europaneel GmbH/;
const art = process.argv[2] || 'paare';
if (art === 'paare') {
  for (const [a, b] of PAARE) { const A = saetze(lies(a)), B = saetze(lies(b)); const g = [...A].filter((s) => B.has(s) && !STANDARD.test(s)); console.log(`\n${a} ↔ ${b}: ${g.length} identische Sätze`); for (const s of g) console.log('   · ' + s); }
} else {
  const MUSTER = /DIN|EN 378|TLMV|F-Gase|VO \(EG\)|LAVES|Hersteller (verlangen|sehen)|mindestens \d+ mm|Unterfrierschutz|Alarmeinrichtung/;
  const seiten = fs.readFileSync(new URL('sitemap.xml', root), 'utf8').match(/<loc>[^<]+/g).map((l) => l.replace(/<loc>https:\/\/www\.europaneel\.de/, ''));
  for (const p of seiten) { const L = saetze(live(p)); for (const s of saetze(lies(p))) if (MUSTER.test(s)) console.log(`${L.has(s) ? 'LIVE-IDENTISCH' : 'NEU/GEÄNDERT '} ${p} :: ${s}`); }
}
