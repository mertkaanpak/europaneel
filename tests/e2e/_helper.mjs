// Gemeinsame Testumgebung: lokaler Server + Chrome. ALLE Anfragen an fremde Server werden blockiert
// und protokolliert (damit kann kein Test versehentlich eine Anfrage an echte Empfänger senden).
import { chromium } from 'playwright-core';
import { start } from '../../_build/serve.mjs';

export const CHROME = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
export const VIEW = { desktop: { width: 1440, height: 900 }, laptop: { width: 1280, height: 720 }, tablet: { width: 768, height: 1024 }, mobil: { width: 390, height: 844 }, klein: { width: 320, height: 640 }, fullhd: { width: 1920, height: 1080 } };

export async function env(opts = {}) {
  const port = 8800 + Math.floor(Math.random() * 900);
  const srv = await start(port, opts.overlay || null);
  const base = `http://127.0.0.1:${port}`;
  const args = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'];
  if (opts.noWebgl) args.splice(0, args.length, '--disable-gpu', '--disable-3d-apis');
  const browser = await chromium.launch({ executablePath: CHROME, args });
  const external = [];
  async function page(view = 'desktop', ctxOpts = {}) {
    const v = VIEW[view] || view;
    const mobile = v.width < 600;
    const ctx = await browser.newContext({ viewport: v, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, locale: 'de-DE', acceptDownloads: true, ...ctxOpts });
    await ctx.route('**/*', (route) => {
      const u = route.request().url();
      if (u.startsWith(base) || u.startsWith('data:') || u.startsWith('blob:')) return route.continue();
      external.push({ url: u, method: route.request().method(), post: route.request().postData() });
      if (opts.mockForm && u.includes('formsubmit.co')) return route.fulfill({ status: 200, contentType: 'text/html', body: '<html><body>TEST-ATTRAPPE: Anfrage wurde NICHT versendet.</body></html>' });
      return route.abort();
    });
    const p = await ctx.newPage();
    p.errors = [];
    p.on('pageerror', (e) => p.errors.push(String(e)));
    p.on('console', (m) => { if (m.type() === 'error' && !/ERR_FAILED|ERR_BLOCKED|net::/.test(m.text())) p.errors.push(m.text()); });
    return p;
  }
  return { base, browser, page, external, close: async () => { await browser.close(); srv.close(); } };
}
