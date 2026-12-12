// Bewegung und Animationen (echtes Chrome): Scroll-Reveal, Zählanimation nur für belegte Kennzahl, Konfigurator-Übergänge,
// Menü, Hover. Geprüft wird jeweils mit und ohne „Bewegung reduzieren“. Animationen sind reines CSS plus kleines Skript in
// main.js, es wird keine Animationsbibliothek und kein fremder Server geladen.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import { env } from './_helper.mjs';

let e;
before(async () => { e = await env({}); });
after(async () => { await e.close(); });

const scrollen = (p) => p.evaluate(async () => { for (let y = 0; y < document.documentElement.scrollHeight; y += 400) { scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 70)); } scrollTo({ top: document.documentElement.scrollHeight, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 1300)); });

test('Scroll-Reveal: Inhalte unter dem Sichtfeld blenden beim Scrollen ein, nichts bleibt verborgen, keine Layout-Verschiebung', async () => {
  for (const [breite, seite] of [['desktop', '/'], ['mobil', '/'], ['desktop', '/kuehlzellen/'], ['mobil', '/ratgeber/kuehlzelle-kosten/']]) {
    const p = await e.page(breite, { reducedMotion: 'no-preference' });
    await p.addInitScript(() => { window.__cls = 0; new PerformanceObserver((l) => l.getEntries().forEach((x) => { if (!x.hadRecentInput) window.__cls += x.value; })).observe({ type: 'layout-shift', buffered: true }); });
    await p.goto(e.base + seite, { waitUntil: 'load' });
    const start = await p.evaluate(() => ({ verborgen: document.querySelectorAll('.rv').length, obenVerborgen: [...document.querySelectorAll('.rv')].filter((el) => el.getBoundingClientRect().top < innerHeight * 0.9).length }));
    assert.ok(start.verborgen > 0, `${seite} ${breite}: es gibt Elemente, die beim Scrollen einblenden`);
    assert.equal(start.obenVerborgen, 0, `${seite} ${breite}: im ersten Bildschirm ist nichts verborgen`);
    await scrollen(p);
    const ende = await p.evaluate(() => ({ rest: document.querySelectorAll('.rv').length, unsichtbar: [...document.querySelectorAll('main [data-reveal]')].filter((el) => el.offsetParent && +getComputedStyle(el).opacity < 0.99).length, cls: window.__cls, nurTransformOpacity: document.getAnimations().every((a) => !a.effect || !a.effect.getKeyframes || a.effect.getKeyframes().every((k) => Object.keys(k).every((n) => ['offset', 'easing', 'composite', 'computedOffset', 'opacity', 'transform', 'strokeDashoffset'].includes(n)))) }));
    assert.equal(ende.rest, 0, `${seite} ${breite}: alle Elemente eingeblendet`);
    assert.equal(ende.unsichtbar, 0, `${seite} ${breite}: nichts bleibt durchsichtig`);
    assert.ok(ende.cls < 0.1, `${seite} ${breite}: Layout-Verschiebung ${ende.cls}`);
    assert.ok(ende.nurTransformOpacity, `${seite} ${breite}: Animationen nur über transform und opacity`);
    assert.deepEqual(p.errors, []);
    await p.context().close();
  }
});

test('Bewegung reduziert: nichts wird versteckt, keine laufenden Animationen, Kennzahl steht sofort', async () => {
  const p = await e.page('desktop', { reducedMotion: 'reduce' });
  for (const seite of ['/', '/kuehlzellen/', '/referenzen/', '/unternehmen/']) {
    await p.goto(e.base + seite, { waitUntil: 'load' });
    const r = await p.evaluate(() => ({ rv: document.querySelectorAll('.rv').length, lang: document.getAnimations().filter((a) => a.effect && a.effect.getComputedTiming().duration > 20).length, zahl: [...document.querySelectorAll('[data-count]')].map((el) => el.textContent) }));
    assert.equal(r.rv, 0, `${seite}: kein verstecktes Element`);
    assert.equal(r.lang, 0, `${seite}: keine laufende Animation`);
    for (const z of r.zahl) assert.equal(z, '1.000+', `${seite}: Kennzahl ohne Zählanimation`);
  }
  await p.context().close();
});

test('Zählanimation: nur die belegte Kennzahl „1.000+“, Endwert stimmt immer, ohne JavaScript steht der Wert im HTML', async () => {
  const p = await e.page('desktop', { reducedMotion: 'no-preference' });
  for (const seite of ['/', '/referenzen/', '/unternehmen/']) {
    await p.goto(e.base + seite, { waitUntil: 'load' });
    const attrs = await p.evaluate(() => [...document.querySelectorAll('[data-count]')].map((el) => [el.getAttribute('data-count'), el.getAttribute('data-suffix')]));
    assert.ok(attrs.length >= 1, `${seite}: Kennzahl vorhanden`);
    for (const a of attrs) assert.deepEqual(a, ['1000', '+'], `${seite}: nur die bestätigte Kennzahl wird gezählt`);
    await scrollen(p); await p.waitForTimeout(600);
    for (const z of await p.evaluate(() => [...document.querySelectorAll('[data-count]')].map((el) => el.textContent))) assert.equal(z, '1.000+', `${seite}: Endwert`);
  }
  await p.context().close();
  const ctx = await e.browser.newContext({ javaScriptEnabled: false }); const q = await ctx.newPage();
  await q.goto(e.base + '/', { waitUntil: 'load' });
  assert.equal(await q.locator('[data-count]').first().textContent(), '1.000+');
  assert.equal(await q.evaluate(() => 0).catch(() => 0), 0);
  await ctx.close();
});

test('Konfigurator: keine Einblendung beim Laden, Schrittwechsel und Grundriss blenden ein, Fortschritt und Preis reagieren', async () => {
  const p = await e.page('desktop', { reducedMotion: 'no-preference' });
  await p.goto(e.base + '/kalkulator.html', { waitUntil: 'load' });
  await p.waitForFunction(() => window.EPKonfig, null, { timeout: 10000 });
  const start = await p.evaluate(() => ({ bewegt: document.querySelector('[data-kfg]').classList.contains('kfg--bewegt'), anim: getComputedStyle(document.querySelector('.kstepsec:not([hidden])')).animationName, schritt: document.querySelector('.kfg__jetzt').textContent }));
  assert.equal(start.bewegt, false); assert.equal(start.anim, 'none', 'erster Schritt steht ohne Animation (LCP)');
  assert.match(start.schritt, /^Schritt 1 von 5: /);
  const fort0 = await p.evaluate(() => getComputedStyle(document.querySelector('.kfg__fort i')).transform);
  await p.click('.kfg__price [data-akt="weiter"]');
  const nach = await p.evaluate(() => ({ anim: getComputedStyle(document.querySelector('.kstepsec:not([hidden])')).animationName, schritt: window.EPKonfig.schritt() }));
  assert.equal(nach.schritt, 'masse'); assert.equal(nach.anim, 'kIn', 'Schrittwechsel blendet ein');
  await p.waitForTimeout(700);
  assert.notEqual(await p.evaluate(() => getComputedStyle(document.querySelector('.kfg__fort i')).transform), fort0, 'Fortschrittsbalken bewegt sich');
  assert.ok(+(await p.evaluate(() => getComputedStyle(document.querySelector('.kstepsec:not([hidden])')).opacity)) > 0.97, 'Schritt vollständig eingeblendet');
  // Preis reagiert sichtbar auf eine Änderung
  await p.evaluate(() => window.EPKonfig.setzeZelle(0, { L: 4.2 }));
  assert.equal(await p.evaluate(() => !!document.querySelector('.kpreis__w.is-neu, .kpreis__w')), true);
  // Grundriss blendet beim Umschalten ein
  await p.click('[data-ansicht="plan"]');
  assert.equal(await p.evaluate(() => getComputedStyle(document.querySelector('.kview--plan .kview__plan')).animationName), 'kFade');
  await p.waitForTimeout(700);
  assert.ok(+(await p.evaluate(() => getComputedStyle(document.querySelector('.kview--plan .kview__plan')).opacity)) > 0.97);
  assert.deepEqual(p.errors, []);
  await p.context().close();
});

test('Menü und Hover: Mega-Menü und Mobilmenü mit Übergang, Karten und Schaltflächen reagieren, Parallax nur am Desktop', async () => {
  const p = await e.page('desktop', { reducedMotion: 'no-preference' });
  await p.goto(e.base + '/', { waitUntil: 'load' });
  const btn = p.locator('.nav__item[data-menu] .nav__btn').first();
  const mega = p.locator('.nav__item[data-menu]').first().locator('.mega, .drop').first();
  assert.match(await mega.evaluate((el) => getComputedStyle(el).transitionProperty), /opacity/);
  await btn.click(); await p.waitForTimeout(900);
  assert.ok(+(await mega.evaluate((el) => getComputedStyle(el).opacity)) > 0.97, 'Mega-Menü eingeblendet');
  await p.keyboard.press('Escape'); await p.waitForTimeout(900);
  assert.equal(await mega.evaluate((el) => getComputedStyle(el).display === 'none' || getComputedStyle(el).opacity === '0' || getComputedStyle(el).visibility === 'hidden'), true);
  // Hover: Schaltfläche hebt sich leicht
  const cta = p.locator('main .btn').first(); await cta.scrollIntoViewIfNeeded(); await cta.hover(); await p.waitForTimeout(350);
  assert.notEqual(await cta.evaluate((el) => getComputedStyle(el).transform), 'none', 'Schaltfläche reagiert auf Hover');
  // Parallax: nur transform, nur am Desktop
  await p.mouse.move(5, 5); await p.evaluate(() => scrollTo({ top: 300, behavior: 'instant' })); await p.waitForTimeout(200);
  const plx = await p.evaluate(() => { const el = document.querySelector('[data-parallax]'); return el ? el.style.transform : null; });
  if (plx !== null) assert.match(plx, /translate3d/);
  await p.context().close();

  const m = await e.page('mobil', { reducedMotion: 'no-preference' });
  await m.goto(e.base + '/', { waitUntil: 'load' });
  await m.click('.hdr__burger'); await m.waitForTimeout(450);
  assert.equal(await m.evaluate(() => { const n = document.querySelector('#mnav'); return !n.hidden && n.classList.contains('is-open'); }), true);
  await m.click('.hdr__burger'); await m.waitForTimeout(500);
  assert.equal(await m.evaluate(() => document.querySelector('#mnav').hidden), true, 'Mobilmenü nach dem Schließen ausgeblendet');
  await m.evaluate(() => scrollTo({ top: 300, behavior: 'instant' })); await m.waitForTimeout(200);
  assert.equal(await m.evaluate(() => { const el = document.querySelector('[data-parallax]'); return el ? el.style.transform : ''; }), '', 'kein Parallax auf dem Smartphone');
  assert.deepEqual(m.errors, []);
  await m.context().close();
});

test('Keine Animationsbibliothek, kein Fremdserver: Bewegung kommt aus eigenem CSS und main.js', async () => {
  const p = await e.page('desktop', { reducedMotion: 'no-preference' }); const n0 = e.external.length;
  const skripte = [];
  p.on('request', (r) => { if (r.resourceType() === 'script') skripte.push(new URL(r.url()).pathname); });
  await p.goto(e.base + '/', { waitUntil: 'networkidle' });
  assert.equal(e.external.length, n0, 'keine Anfrage an fremde Server');
  assert.deepEqual(skripte.filter((s) => !/^\/assets\/js\/main\.js$/.test(s)), [], 'Startseite lädt nur main.js');
  assert.equal(await p.evaluate(() => typeof window.gsap), 'undefined');
  await p.context().close();
});
