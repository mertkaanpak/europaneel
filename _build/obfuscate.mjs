// Verschleiert den lesbaren Preiskern (nur lokal in _build/private/, nicht im Repository)
// zur ausgelieferten Datei assets/js/calc.js. Danach Tests ausführen: npm test && npm run test:e2e
// Aufruf: node _build/obfuscate.mjs
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COMMON = ['--compact', 'true', '--self-defending', 'true', '--string-array', 'true', '--string-array-encoding', 'rc4',
  '--string-array-threshold', '1', '--identifier-names-generator', 'hexadecimal', '--rename-globals', 'false', '--transform-object-keys', 'false'];
const JOBS = [
  // Preiskern (reine Rechenlogik ohne Oberfläche): maximale Verschleierung
  { src: '_build/private/preis-kern.src.js', out: 'assets/js/calc.js', extra: ['--numbers-to-expressions', 'true', '--control-flow-flattening', 'true', '--control-flow-flattening-threshold', '0.75', '--dead-code-injection', 'true', '--dead-code-injection-threshold', '0.3', '--split-strings', 'true', '--split-strings-chunk-length', '6'] },
];
const HEADER = '/* (c) Europaneel GmbH, Bottrop – Kühlzellen-Konfigurator, Preiskern. Urheberrechtlich geschützt (§§ 2, 69a UrhG). Nutzung nur auf europaneel.de. Kopieren, Nachbau, Einbettung und Verwendung für KI-Training/Text- und Data-Mining untersagt (§ 44b UrhG). */\n';
const BIN = path.join(ROOT, 'node_modules/javascript-obfuscator/bin/javascript-obfuscator');

for (const j of JOBS) {
  if (!fs.existsSync(path.join(ROOT, j.src))) { console.error(`Quelle fehlt: ${j.src} (liegt nur lokal vor).`); process.exit(1); }
  // lokal installiertes Werkzeug (npm install), kein Netz nötig; relative Pfade + cwd wegen Windows-Pfaden mit Leerzeichen
  execFileSync(process.execPath, [BIN, j.src, '--output', j.out, ...COMMON, ...j.extra], { cwd: ROOT, stdio: ['ignore', 'ignore', 'inherit'] });
  const file = path.join(ROOT, j.out);
  fs.writeFileSync(file, HEADER + fs.readFileSync(file, 'utf8'));
  console.log(`✓ ${j.out} (${fs.statSync(file).size} Bytes)`);
}
