// Vorschaubilder (Open Graph, 1200 × 630) je Seite aus dem echten Seitenfoto (page.ogPhoto), Logo und Seitentitel.
// Aufruf: node _build/og.mjs   (braucht Chrome, siehe CHROME; erzeugt assets/img/og/<schlüssel>.jpg)
// Danach `node _build/build.mjs`, damit die Seiten auf die neuen Bilder zeigen. Seiten ohne ogPhoto behalten das allgemeine Bild.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';
import { ROOT, ogSlug, esc } from './lib.mjs';
import { start } from './serve.mjs';

const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const IMAGES = JSON.parse(fs.readFileSync(path.join(ROOT, '_build/images.json'), 'utf8'));
const dir = path.join(ROOT, '_build/pages');
const pages = [];
for (const f of fs.readdirSync(dir).filter((x) => x.endsWith('.mjs')).sort()) pages.push(...[].concat((await import(pathToFileURL(path.join(dir, f)).href)).default));
const out = path.join(ROOT, 'assets/img/og'); fs.mkdirSync(out, { recursive: true });
const port = 8300 + Math.floor(Math.random() * 90); const srv = await start(port);
const browser = await chromium.launch({ executablePath: CHROME });
const page = await (await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })).newPage();
const kurz = (p) => (p.ogTitle || p.h1 || p.title).replace(/ [|] Europaneel$/, '').replace(/: .*$/, (m) => (m.length > 40 ? '' : m));
let n = 0;
for (const p of pages) {
  if (!p.ogPhoto || p.robots === 'noindex') continue;
  const m = IMAGES.photos[p.ogPhoto]; const w = m.widths[m.widths.length - 1];
  const html = `<!doctype html><html lang="de"><head><meta charset="utf-8"><style>
@font-face{font-family:M;font-weight:800;src:url(/fonts/manrope-800.woff2)}@font-face{font-family:I;font-weight:500;src:url(/fonts/inter-500.woff2)}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;position:relative;overflow:hidden;background:#16191f;color:#fff;font-family:I,sans-serif}
img.bg{position:absolute;inset:0 0 0 420px;width:780px;height:630px;object-fit:cover}
.sh{position:absolute;inset:0;background:linear-gradient(90deg,#16191f 0,#16191f 36%,rgba(22,25,31,.82) 48%,rgba(22,25,31,.08) 78%)}
.in{position:absolute;inset:0;padding:56px 64px;display:flex;flex-direction:column;justify-content:space-between;max-width:760px}
.logo{height:58px;width:auto;align-self:flex-start}
h1{font-family:M,sans-serif;font-weight:800;font-size:${kurz(p).length > 44 ? 50 : 60}px;line-height:1.06;letter-spacing:-.03em;text-wrap:balance}
.k{display:flex;align-items:center;gap:14px;font-size:21px;letter-spacing:.14em;text-transform:uppercase;color:#d3d8de;margin-bottom:22px}
.k::before{content:"";width:34px;height:11px;background:linear-gradient(#ff4a54,#ff4a54) center/100% 2px no-repeat;border-inline:2px solid #ff4a54}
.f{font-size:23px;color:#d3d8de}.f b{color:#fff;font-weight:500}
</style></head><body><img class="bg" src="/assets/img/${p.ogPhoto}-${w}.webp" alt=""><div class="sh"></div>
<div class="in"><img class="logo" src="/assets/img/europaneel-logo-light.webp" alt=""><div><p class="k">Europaneel · Kühlraumbau aus Bottrop</p><h1>${esc(kurz(p))}</h1></div><p class="f"><b>europaneel.de</b> · Planung, Lieferung und Montage bundesweit</p></div></body></html>`;
  await page.route('**/__og', (r) => r.fulfill({ contentType: 'text/html; charset=utf-8', body: html }));
  await page.goto(`http://127.0.0.1:${port}/__og`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(out, ogSlug(p.path) + '.jpg'), type: 'jpeg', quality: 80 });
  await page.unroute('**/__og'); n++;
}
await browser.close(); srv.close();
console.log(`Vorschaubilder: ${n} erzeugt in assets/img/og/`);
