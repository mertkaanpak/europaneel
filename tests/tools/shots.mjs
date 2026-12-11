// Screenshots echter Browser-Renderings. Aufruf:
//   node tests/tools/shots.mjs <zielordner> [--full] [--widths=1440,390] [pfad ...]
import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import { start } from '../../_build/serve.mjs';

export const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const args = process.argv.slice(2);
const outDir = args.find((a) => !a.startsWith('--') && !a.startsWith('/')) || '_work/shots';
const full = args.includes('--full');
const widths = (args.find((a) => a.startsWith('--widths=')) || '--widths=1440,390').split('=')[1].split(',').map(Number);
const paths = args.filter((a) => a.startsWith('/'));
const port = 8400 + Math.floor(Math.random() * 400);
const srv = await start(port);
const browser = await chromium.launch({ executablePath: CHROME, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
fs.mkdirSync(outDir, { recursive: true });
for (const w of widths) {
  const ctx = await browser.newContext({ viewport: { width: w, height: w < 600 ? 844 : w < 1100 ? 1024 : 900 }, deviceScaleFactor: w < 600 ? 2 : 1, isMobile: w < 600, hasTouch: w < 600, reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  for (const p of paths.length ? paths : ['/']) {
    await page.goto(`http://127.0.0.1:${port}${p}`, { waitUntil: 'networkidle' });
    await page.evaluate(async () => { // Lazy-Bilder laden
      for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); }
      scrollTo(0, 0); await new Promise((r) => setTimeout(r, 250));
    });
    const name = (p.replace(/^\/|\/$/g, '').replace(/[\/#?=&.]+/g, '-') || 'start') + `-${w}.png`;
    await page.screenshot({ path: path.join(outDir, name), fullPage: full });
    console.log(name);
  }
  await ctx.close();
}
await browser.close(); srv.close();
