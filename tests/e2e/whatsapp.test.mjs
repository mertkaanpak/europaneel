// WhatsApp-Schalter (whatsappAktiv in _build/site.config.mjs): beide Zustände werden geprüft.
// Der Zustand des Projekts steht in den erzeugten Seiten. Der jeweils andere Zustand wird für den Test mit
// EP_WHATSAPP=an|aus nach _work/wa-test gebaut (nichts im Projekt wird dabei überschrieben) und über denselben Server geladen.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { env } from './_helper.mjs';
import { SITE } from '../../_build/site.config.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
const ANDERS = path.join(ROOT, '_work/wa-test');
const STANDARD_AN = !!SITE.whatsappAktiv;
const SITEMAP = [...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/www\.europaneel\.de([^<]+)<\/loc>/g)].map((m) => m[1]);
const SEITEN = [...SITEMAP, '/danke.html', '/404.html', '/impressum/', '/datenschutz/', '/agb/'];
const datei = (wurzel, s) => path.join(wurzel, s.endsWith('/') ? s.slice(1) + 'index.html' : s.slice(1));
const WA_WORT = /whatsapp|wa\.me/i;
let an, aus; // Testumgebungen je Zustand
let wurzelAn, wurzelAus;

before(async () => {
  fs.rmSync(ANDERS, { recursive: true, force: true });
  const r = spawnSync(process.execPath, [path.join(ROOT, '_build/build.mjs')], { cwd: ROOT, env: { ...process.env, EP_WHATSAPP: STANDARD_AN ? 'aus' : 'an', EP_OUT: ANDERS }, encoding: 'utf8' });
  assert.equal(r.status, 0, 'Build des anderen Zustands: ' + r.stdout + r.stderr);
  wurzelAn = STANDARD_AN ? ROOT : ANDERS; wurzelAus = STANDARD_AN ? ANDERS : ROOT;
  an = await env(STANDARD_AN ? {} : { overlay: ANDERS }); aus = await env(STANDARD_AN ? { overlay: ANDERS } : {});
});
after(async () => { await an.close(); await aus.close(); });

test('Schalter AUS: kein WhatsApp-Element und kein WhatsApp-Wort in HTML, Meta, strukturierten Daten, llms.txt und Icon-Datei', () => {
  const fehler = [];
  for (const s of SEITEN) { const html = fs.readFileSync(datei(wurzelAus, s), 'utf8'); const m = html.match(WA_WORT); if (m) fehler.push(`${s}: „${html.slice(Math.max(0, m.index - 60), m.index + 40).replace(/\s+/g, ' ')}“`); }
  for (const f of ['llms.txt', 'assets/icons.svg', 'sitemap.xml']) if (WA_WORT.test(fs.readFileSync(path.join(wurzelAus, f), 'utf8'))) fehler.push(f);
  assert.deepEqual(fehler, []);
  const kontakt = fs.readFileSync(datei(wurzelAus, '/kontakt.html'), 'utf8'); const d = kontakt.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(d.length >= 90 && d.length <= 155, `Description Kontakt ohne WhatsApp: ${d.length} Zeichen`);
});

test('Schalter AUS im Browser: alle Seiten mobil und Desktop ohne WhatsApp, Kontaktleiste bleibt bedienbar, kein Überlauf, Konsole sauber', async () => {
  const fehler = [];
  for (const breite of ['mobil', 'desktop']) {
    const p = await aus.page(breite, { reducedMotion: 'reduce' });
    for (const s of SEITEN) {
      p.errors.length = 0; await p.goto(aus.base + s, { waitUntil: 'load' });
      const r = await p.evaluate(() => ({ wa: document.querySelectorAll('.wa-float, .mobile-contact__wa, a[href*="wa.me"], a[href*="whatsapp"], use[href$="#i-whatsapp"]').length, text: /whatsapp/i.test(document.body.innerText), ueber: document.documentElement.scrollWidth - document.documentElement.clientWidth }));
      if (r.wa || r.text) fehler.push(`${s} [${breite}]: ${r.wa} WhatsApp-Elemente, Text ${r.text}`);
      if (r.ueber > 1) fehler.push(`${s} [${breite}]: Überlauf ${r.ueber}px`);
      if (p.errors.length) fehler.push(`${s} [${breite}]: Konsole ${p.errors.join(' | ')}`);
    }
    if (breite === 'mobil') {
      await p.goto(aus.base + '/kuehlzellen/', { waitUntil: 'load' }); await p.evaluate(() => scrollTo(0, 900)); await p.waitForTimeout(300);
      const links = await p.locator('.mobile-contact a').all(); assert.equal(links.length, 3, 'Kontaktleiste: Anrufen, Angebot, Konfigurieren');
      for (const a of links) { const b = await a.boundingBox(); assert.ok(b.height >= 44 && b.width >= 44, 'Touch-Ziel mindestens 44 px'); }
      await p.goto(aus.base + '/kontakt.html', { waitUntil: 'load' });
      assert.equal(await p.locator('.contact-strip a[href^="tel:"]').count(), 2); assert.equal(await p.locator('.contact-strip a[href^="mailto:"]').count(), 1);
    }
    await p.context().close();
  }
  assert.deepEqual(fehler, []);
});

test('Schalter AN (wie live): Schwebe-Button, mobile Leiste, CTA-Band, Kontaktkarte und Meta vorhanden, im Konfigurator nichts', async () => {
  const p = await an.page('mobil', { reducedMotion: 'reduce' });
  await p.goto(an.base + '/kuehlzellen/', { waitUntil: 'load' });
  assert.equal(await p.locator('a.wa-float[href^="https://wa.me/4915229383557"]').count(), 1, 'Schwebe-Button');
  assert.equal(await p.locator('.mobile-contact a.mobile-contact__wa').count(), 1, 'mobile Kontaktleiste');
  assert.equal(await p.locator('.cta-band a[href*="wa.me"]').count(), 1, 'CTA-Band');
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth) <= 1, true);
  await p.goto(an.base + '/kontakt.html', { waitUntil: 'load' });
  assert.equal(await p.locator('.contact-strip a[href*="wa.me"]').count(), 1, 'Kontaktkarte');
  assert.match(await p.locator('meta[name="description"]').getAttribute('content'), /WhatsApp/);
  for (const a of await p.locator('a[href*="wa.me"]').all()) { assert.equal(await a.getAttribute('rel'), 'noopener'); assert.equal(await a.getAttribute('target'), '_blank'); }
  await p.goto(an.base + '/kalkulator.html', { waitUntil: 'load' });
  assert.equal(await p.locator('a[href*="wa.me"], .wa-float').count(), 0, 'Konfigurator ohne WhatsApp');
  assert.doesNotMatch(fs.readFileSync(datei(wurzelAn, '/kalkulator.html'), 'utf8'), WA_WORT);
  // Anzahl der Seiten mit WhatsApp-Link: alle außer dem Konfigurator
  const ohne = SEITEN.filter((s) => !/wa\.me/.test(fs.readFileSync(datei(wurzelAn, s), 'utf8')));
  assert.deepEqual(ohne, ['/kalkulator.html']);
  assert.deepEqual(p.errors, []); await p.context().close();
});

test('Der Schalter steht genau einmal in der Konfiguration, Seiten greifen nicht direkt auf die Nummer zu', () => {
  const cfg = fs.readFileSync(path.join(ROOT, '_build/site.config.mjs'), 'utf8');
  assert.equal((cfg.match(/^\s*whatsappAktiv:/gm) || []).length, 1);
  for (const f of fs.readdirSync(path.join(ROOT, '_build/pages'))) assert.doesNotMatch(fs.readFileSync(path.join(ROOT, '_build/pages', f), 'utf8'), /SITE\.whatsapp/, f);
});
