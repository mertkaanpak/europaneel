// Kleiner statischer Vorschau-Server (nur 127.0.0.1), verhält sich wie GitHub Pages:
// Ordner → index.html, unbekannte Adresse → 404.html. Aufruf: node _build/serve.mjs [port]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = +(process.argv[2] || process.env.PORT || 8377);
const TYPES = { html: 'text/html; charset=utf-8', css: 'text/css; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', json: 'application/json', svg: 'image/svg+xml', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', ico: 'image/x-icon', woff2: 'font/woff2', xml: 'application/xml', txt: 'text/plain; charset=utf-8', webmanifest: 'application/manifest+json', pdf: 'application/pdf' };
const GZIP = new Set(['html', 'css', 'js', 'mjs', 'json', 'svg', 'xml', 'txt', 'webmanifest']);
const HIDDEN = /^\/(_build|_work|_intern|docs|tests|node_modules|\.git)(\/|$)|^\/package(-lock)?\.json$/; // wie _config.yml: nie ausliefern

// overlay (nur Tests): Ordner, dessen Dateien Vorrang vor dem Projekt haben (z. B. ein Build mit abgeschaltetem WhatsApp in _work/).
export function start(port = PORT, overlay = null) {
  const finde = (rel) => { if (overlay) { const o = path.join(overlay, rel); if (fs.existsSync(o)) return o; } return path.join(ROOT, rel); };
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const send = (file, code = 200) => {
      const ext = path.extname(file).slice(1).toLowerCase();
      const head = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'Cache-Control': 'max-age=600' };
      // Wie GitHub Pages: Textdateien werden komprimiert ausgeliefert (wichtig für realistische Ladezeit-Messungen)
      if (GZIP.has(ext) && /gzip/.test(req.headers['accept-encoding'] || '')) { res.writeHead(code, { ...head, 'Content-Encoding': 'gzip', Vary: 'Accept-Encoding' }); return fs.createReadStream(file).pipe(zlib.createGzip({ level: 6 })).pipe(res); }
      res.writeHead(code, head);
      fs.createReadStream(file).pipe(res);
    };
    const notFound = () => send(finde('404.html'), 404);
    if (HIDDEN.test(p) || p.includes('..')) return notFound();
    let file = finde(p);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
      if (!p.endsWith('/')) { res.writeHead(301, { Location: p + '/' }); return res.end(); }
      file = finde(path.posix.join(p, 'index.html'));
    }
    if (!fs.existsSync(file) && fs.existsSync(finde(p + '.html'))) file = finde(p + '.html'); // GitHub Pages: /seite → seite.html
    if (!fs.existsSync(file)) return notFound();
    send(file);
  });
  return new Promise((ok) => srv.listen(port, '127.0.0.1', () => ok(srv)));
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await start(); console.log(`Vorschau: http://127.0.0.1:${PORT}/`);
}
