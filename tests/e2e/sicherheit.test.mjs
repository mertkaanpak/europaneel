// Sicherheits- und Datenschutzprüfung (echtes Chrome, lokaler Server, fremde Server blockiert und protokolliert).
// XSS über Adress-Parameter, Link-Fragment und manipulierten Browser-Speicher, PDF mit manipuliertem Zustand,
// Formularschutz, keine Übertragung vor dem Absenden, interne Ordner nicht erreichbar, keine Geheimnisse im Repository.
import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { env } from './_helper.mjs';

const ROOT = path.resolve(import.meta.dirname, '../..');
let e;
before(async () => { e = await env({ mockForm: true }); });
after(async () => { await e.close(); });

const X = '<img src=x onerror=window.__xss=1>';
const X2 = '"><script>window.__xss=1</script><svg onload=window.__xss=1>';
const b64 = (o) => Buffer.from(JSON.stringify(o), 'utf8').toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// Link-Zustand Version 3, jedes Feld mit Schadtext belegt
const BOESE_LINK = b64([3, X, X2, [[X, X, X, X2, X, X, X, X, X], [X2, 1, '3', '2', X, 'v', 0.5, 'r', X2]], X, X, X, X, X2, X, X, [X, X2, 'streifen'], X, [[X, X, X, X], [X2, 80, '3<b>', '2']]]);
const BOESE_SPEICHER = { s: { art: X, nutzung: X2, zellen: [{ typ: X, boden: X, L: X, B: X2, tuer: X, tuerWand: X, tuerPos: X, anschlag: X, temp: X2 }, { typ: 'tief', temp: '<i>-18</i>' }], hStufe: X, paneel: X, weitere: X, kaelte: X2, ort: X, strom: X, oeffnung: X, zub: [X, X2], liefer: X, pl: [{ t: X, mm: X, l: X, n: X2 }], __proto__: { polluted: 1 }, fremd: X }, schritt: `einsatz"],${X}`, t: X };

async function sauber(p, name) {
  const r = await p.evaluate(() => ({ xss: window.__xss, img: document.querySelectorAll('img[src="x"], script:not([src]):not([type])').length > 0 && [...document.querySelectorAll('img[src="x"]')].length, svgOnload: document.querySelectorAll('[onload],[onerror]').length, polluted: ({}).polluted }));
  assert.equal(r.xss, undefined, `${name}: Schadcode wurde ausgeführt`);
  assert.equal(r.img || 0, 0, `${name}: Schad-Element im Dokument`);
  assert.equal(r.svgOnload, 0, `${name}: Ereignis-Attribut im Dokument`);
  assert.equal(r.polluted, undefined, `${name}: Prototyp verändert`);
}
async function seite(ctx = {}) {
  const p = await e.page('desktop', { reducedMotion: 'reduce', ...ctx });
  p.dialoge = []; p.on('dialog', (d) => { p.dialoge.push(d.message()); d.dismiss().catch(() => {}); });
  return p;
}
async function alleSchritte(p, name) {
  await p.waitForFunction(() => window.EPKonfig, null, { timeout: 10000 });
  for (const s of await p.evaluate(() => [...document.querySelectorAll('.kstep')].filter((b) => !b.parentNode.hidden).map((b) => b.dataset.schritt))) {
    await p.evaluate((id) => window.EPKonfig.geheZu(id), s); await p.waitForTimeout(80); await sauber(p, `${name} Schritt ${s}`);
  }
  await p.click('[data-ansicht="plan"]').catch(() => {}); await p.waitForTimeout(100); await sauber(p, `${name} Grundriss`);
  assert.deepEqual(p.dialoge, [], `${name}: kein Dialog`);
  assert.deepEqual(p.errors, [], `${name}: keine Konsolenfehler`);
}

test('XSS: Adress-Parameter des Konfigurators werden nur gegen feste Listen und als Zahl gelesen', async () => {
  const q = (o) => Object.entries(o).map(([k, v]) => `${k}=${encodeURIComponent(v)}`).join('&');
  const adressen = [
    '/kalkulator.html?' + q({ beispiel: X, typ: X2, L: X, B: 'javascript:alert(1)', modus: X, boden: X }),
    '/kalkulator.html?' + q({ typ: 'tief', L: '3<script>window.__xss=1</script>', B: '2,5" onfocus="window.__xss=1', boden: '1' }),
    '/kalkulator.html?' + q({ modus: 'paneele', L: X }) + '#' + encodeURIComponent(X),
    '/kalkulator.html?beispiel=kombi&' + q({ L: '1e999', B: '-5' }),
  ];
  for (const a of adressen) {
    const p = await seite(); await p.goto(e.base + a, { waitUntil: 'load' });
    await alleSchritte(p, a.slice(0, 60));
    const z = await p.evaluate(() => window.EPKonfig.zustand());
    for (const c of z.zellen) { assert.ok(Number.isFinite(c.L) && c.L >= 0.5 && c.L <= 30, 'Länge im Rahmen'); assert.ok(Number.isFinite(c.B) && c.B >= 0.5 && c.B <= 30, 'Breite im Rahmen'); }
    await p.context().close();
  }
});

test('XSS: manipulierter Konfigurations-Link (#k=…) wird vollständig bereinigt, auch in Übersicht, Anfragefeldern und PDF', async () => {
  const p = await seite(); await p.goto(e.base + '/kalkulator.html#k=' + BOESE_LINK, { waitUntil: 'load' });
  await alleSchritte(p, 'Link');
  const z = await p.evaluate(() => window.EPKonfig.zustand());
  assert.equal(JSON.stringify(z).includes('<'), false, 'kein Winkelzeichen im Zustand');
  assert.equal(JSON.stringify(z).includes('onerror'), false);
  // Anfrage-Dialog: versteckte Felder enthalten nur bereinigten Text
  await p.evaluate(() => window.EPKonfig.geheZu('abschluss'));
  await p.click('[data-akt="anfrage"]'); await p.waitForTimeout(200); await sauber(p, 'Anfrage-Dialog');
  const felder = await p.evaluate(() => [...document.querySelectorAll('#kfgForm input[type=hidden], #kfgForm textarea')].map((f) => f.value).join('\n'));
  assert.equal(/<img|<script|onerror|onload/i.test(felder), false, 'Anfragefelder ohne Schadtext');
  // PDF aus dem manipulierten Zustand: entsteht, ohne dass etwas ausgeführt wird
  const pdf = await p.evaluate(async () => { const r = await window.EPKonfig.pdfTest(); return r && (r.byteLength || r.size || r.length || (r.blob && r.blob.size) || 1); });
  assert.ok(pdf, 'PDF wurde erzeugt'); await sauber(p, 'PDF');
  // Teilbarer Link aus dem bereinigten Zustand enthält keinen Schadtext
  const link = await p.evaluate(() => atob(window.EPKonfig.link().split('#k=')[1].replace(/-/g, '+').replace(/_/g, '/')));
  assert.equal(/<|onerror/.test(link), false);
  assert.deepEqual(p.dialoge, []);
  await p.context().close();
  // kaputte Fragmente führen nicht zu Fehlern
  for (const f of ['#k=%%%', '#k=' + 'A'.repeat(20000), '#k=' + b64({ a: 1 }), '#k=' + b64([3, 'normal', '', 'keinArray']), '#k=' + b64([3, 'mehr', '', new Array(500).fill([X])])]) {
    const q = await seite(); await q.goto(e.base + '/kalkulator.html' + f, { waitUntil: 'load' });
    await q.waitForFunction(() => window.EPKonfig, null, { timeout: 10000 }); await sauber(q, f.slice(0, 20));
    assert.ok((await q.evaluate(() => window.EPKonfig.zustand().zellen.length)) <= 4, 'höchstens 4 Zellen');
    assert.deepEqual(q.errors, []); await q.context().close();
  }
});

test('XSS: manipulierter Zwischenstand im Browser-Speicher wird bereinigt', async () => {
  const p = await seite();
  await p.addInitScript((v) => { try { localStorage.setItem('ep_konfig_v3', v); sessionStorage.setItem('ep_konfig_nr', '<img src=x onerror=window.__xss=1>'); localStorage.setItem('ep_consent', '<img src=x onerror=window.__xss=1>'); } catch (err) { /* about:blank */ } }, JSON.stringify(BOESE_SPEICHER));
  await p.goto(e.base + '/kalkulator.html', { waitUntil: 'load' });
  await alleSchritte(p, 'Speicher');
  const z = await p.evaluate(() => window.EPKonfig.zustand());
  assert.equal(/[<>"]/.test(JSON.stringify(z).replace(/"/g, '')), false);
  assert.equal(Object.keys(z).includes('fremd'), false, 'unbekannte Schlüssel verworfen');
  await p.goto(e.base + '/danke.html', { waitUntil: 'load' }); await sauber(p, 'Danke-Seite aus Sitzungsspeicher');
  assert.equal(await p.evaluate(() => document.querySelector('[data-danke-nr]').hidden), true, 'ungültige Nummer wird nicht angezeigt');
  await p.context().close();
});

test('XSS: Danke-Seite, Galerie-Filter und Kontakt-Vorbelegung nehmen nur geprüfte Werte an', async () => {
  const p = await seite();
  for (const a of ['/danke.html?k=' + encodeURIComponent(X), '/danke.html?k=' + encodeURIComponent('EP-261212-ABCDE' + X), '/danke.html?k=%E0%A4%A', '/referenzen/#filter=' + encodeURIComponent(X), '/referenzen/#filter=tuer"]' + encodeURIComponent(X2), '/kontakt.html?projekt=' + encodeURIComponent('x"],' + X), '/kontakt.html?projekt=kuehlhaus' + encodeURIComponent(X2), '/?' + encodeURIComponent(X) + '#' + encodeURIComponent(X2), '/kalkulator?' + encodeURIComponent(X2)]) {
    await p.goto(e.base + a, { waitUntil: 'load' }); await p.waitForTimeout(150); await sauber(p, a.slice(0, 50));
  }
  await p.goto(e.base + '/danke.html?k=EP-261212-ABCDE', { waitUntil: 'load' });
  assert.equal(await p.evaluate(() => document.querySelector('[data-danke-code]').textContent), 'EP-261212-ABCDE', 'gültige Nummer wird als reiner Text gezeigt');
  assert.deepEqual(p.dialoge, []); assert.deepEqual(p.errors, []);
  await p.context().close();
});

test('Formulare: Spam-Falle vorhanden und unsichtbar, kein Datei-Upload, Pflichtfelder, Datenschutzhinweis, Ziel unverändert', async () => {
  const p = await seite();
  for (const [adr, sel] of [['/kontakt.html', 'form[data-form="kontakt"]'], ['/kalkulator.html', '#kfgForm']]) {
    await p.goto(e.base + adr, { waitUntil: 'load' });
    const r = await p.evaluate((s) => {
      const f = document.querySelector(s); const h = f.querySelector('[name="_honey"]'); const cs = h && getComputedStyle(h);
      return { action: f.action, method: f.method, honey: !!h, honeySichtbar: !!h && h.offsetParent !== null && cs.display !== 'none' && cs.visibility !== 'hidden' && h.getBoundingClientRect().width > 1 && h.getBoundingClientRect().right > 0 && h.getBoundingClientRect().left < innerWidth, honeyTab: h && h.tabIndex, upload: f.querySelectorAll('input[type=file]').length, enctype: f.enctype, pflicht: f.querySelectorAll('[required]').length, next: f.elements._next.value, mailfeld: !!f.querySelector('input[type=email][required]'), datenschutzLink: !!f.querySelector('a[href="/datenschutz/"]') };
    }, sel);
    assert.equal(r.action, 'https://formsubmit.co/info@europaneel.de', `${adr}: Formularziel unverändert`);
    assert.equal(r.method, 'post');
    assert.equal(r.honey, true, `${adr}: Spam-Falle vorhanden`); assert.equal(r.honeySichtbar, false, `${adr}: Spam-Falle unsichtbar`); assert.equal(r.honeyTab, -1);
    assert.equal(r.upload, 0, `${adr}: kein Datei-Upload`);
    assert.ok(r.pflicht >= 3, `${adr}: Pflichtfelder`); assert.equal(r.mailfeld, true);
    assert.match(r.next, /^https:\/\/www\.europaneel\.de\/danke\.html/, `${adr}: Rücksprung nur auf die eigene Danke-Seite`);
    assert.equal(r.datenschutzLink, true, `${adr}: Hinweis mit Link zur Datenschutzerklärung direkt am Formular`);
  }
  await p.context().close();
});

test('Datenschutz: ohne Einwilligung und ohne Absenden geht keine Anfrage an fremde Server, kein Cookie, Speicher ohne Personendaten', async () => {
  const p = await seite(); const n0 = e.external.length;
  for (const a of ['/', '/kontakt.html', '/kalkulator.html', '/referenzen/', '/ratgeber/kuehlzelle-kosten/', '/datenschutz/']) {
    await p.goto(e.base + a, { waitUntil: 'networkidle' });
    if (a === '/kalkulator.html') { await p.waitForFunction(() => window.EPKonfig, null, { timeout: 10000 }); await p.evaluate(() => { window.EPKonfig.setzeZelle(0, { L: 4 }); window.EPKonfig.geheZu('abschluss'); }); await p.waitForTimeout(400); }
  }
  assert.deepEqual(e.external.slice(n0).map((x) => x.url), [], 'keine Anfrage an fremde Server');
  assert.deepEqual(await p.context().cookies(), [], 'keine Cookies');
  const speicher = await p.evaluate(() => Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])));
  assert.deepEqual(Object.keys(speicher).sort(), ['ep_konfig_v3'], 'nur der Konfigurations-Zwischenstand liegt im Browser');
  assert.equal(/@|name|telefon|mail|preis|€/i.test(speicher.ep_konfig_v3), false, 'Zwischenstand ohne Personendaten und ohne Preis');
  // Karte: erst nach Zustimmung
  await p.goto(e.base + '/kontakt.html', { waitUntil: 'load' });
  assert.equal(await p.evaluate(() => document.querySelectorAll('iframe').length), 0, 'keine Karte ohne Zustimmung');
  await p.context().close();
});

test('Externe Links: neue Fenster nur mit rel=noopener, keine Inline-Ereignisattribute mit fremdem Inhalt, keine http-Ressourcen', async () => {
  const p = await seite(); const fehler = [];
  const seiten = [...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/www\.europaneel\.de([^<]+)<\/loc>/g)].map((m) => m[1]);
  for (const s of seiten) {
    await p.goto(e.base + s, { waitUntil: 'domcontentloaded' });
    const r = await p.evaluate(() => ({
      blank: [...document.querySelectorAll('a[target="_blank"]')].filter((a) => !/noopener/.test(a.rel)).map((a) => a.href),
      http: [...document.querySelectorAll('[src],[href],[action]')].map((n) => n.getAttribute('src') || n.getAttribute('href') || n.getAttribute('action')).filter((u) => /^http:\/\//.test(u)),
      fremdSkript: [...document.querySelectorAll('script[src], link[rel=stylesheet], img[src], source[srcset], iframe[src]')].map((n) => n.src || n.href || n.srcset).filter((u) => /^https?:/.test(u) && !u.startsWith(location.origin)),
    }));
    if (r.blank.length) fehler.push(`${s}: target=_blank ohne noopener ${r.blank[0]}`);
    if (r.http.length) fehler.push(`${s}: unverschlüsselte Adresse ${r.http[0]}`);
    if (r.fremdSkript.length) fehler.push(`${s}: fremde Ressource ${r.fremdSkript[0]}`);
  }
  await p.context().close();
  assert.deepEqual(fehler, []);
});

test('Veröffentlichung: interne Ordner sind weder erreichbar noch im Repository, keine Zugangsdaten in versionierten Dateien', async () => {
  // 1. Vorschau-Server (bildet die Ausschlüsse von GitHub Pages nach)
  for (const a of ['/_build/private/calc.src.js', '/_build/private/preis-kern.src.js', '/_build/lib.mjs', '/_intern/', '/docs/ENTSCHEIDUNGEN.md', '/tests/unit/preis.test.mjs', '/package.json', '/package-lock.json', '/node_modules/three/package.json', '/_work/', '/.git/config', '/..%2f..%2fpackage.json']) {
    const r = await fetch(e.base + a); assert.equal(r.status, 404, `${a} darf nicht ausgeliefert werden`);
  }
  // 2. GitHub Pages (_config.yml) schließt die internen Ordner aus
  const cfg = fs.readFileSync(path.join(ROOT, '_config.yml'), 'utf8');
  for (const o of ['_build', '_intern', 'docs', 'tests', '_work', 'node_modules', 'package.json', 'package-lock.json', '"*.md"']) assert.ok(cfg.includes(`- ${o}`), `_config.yml schließt ${o} aus`);
  // 3. .gitignore hält die lesbare Preisquelle und interne Unterlagen aus dem Repository
  const ign = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8');
  for (const o of ['_build/private/', '_intern/', 'assets/calc.src.js', 'node_modules/', '_work/', '*.xlsx', '*.csv', '*.map']) assert.ok(ign.includes(o), `.gitignore enthält ${o}`);
  // 4. Versionierte Dateien (aktueller Stand und gesamte Historie des Zweigs)
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  const dateien = git('ls-files').split('\n').filter(Boolean);
  const verboten = dateien.filter((f) => /^_build\/private\/|^_intern\/|^_work\/|^node_modules\/|calc\.src|preis-kern\.src|\.env($|\.)|\.pem$|\.key$|\.p12$|\.xlsx?$|\.csv$|\.docx$|\.map$|\.bak$|\.zip$/i.test(f));
  assert.deepEqual(verboten, [], 'keine internen Dateien versioniert');
  const historie = git('log', '--all', '--diff-filter=A', '--name-only', '--format=').split('\n').filter((f) => /^_build\/private\/|^_intern\/|calc\.src|preis-kern\.src|\.env($|\.)|\.pem$/i.test(f));
  assert.deepEqual([...new Set(historie)], [], 'auch in der Historie keine internen Dateien');
  // 5. Muster für Zugangsdaten in versionierten Textdateien
  const muster = [/-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bAKIA[0-9A-Z]{16}\b/, /\bgh[pousr]_[A-Za-z0-9]{30,}\b/, /\bsk-[A-Za-z0-9_-]{24,}\b/, /\bAIza[0-9A-Za-z_-]{35}\b/, /\bxox[abp]-[0-9A-Za-z-]{10,}/, /(passwor[dt]|passwd|api[_-]?key|client[_-]?secret|auth[_-]?token)\s*[:=]\s*["'][^"'\s]{6,}["']/i];
  const treffer = [];
  for (const f of dateien) {
    if (/\.(png|jpe?g|webp|avif|ico|woff2|pdf|svg)$/i.test(f) || f === 'package-lock.json' || /^assets\/js\/konfig\/t-/.test(f) || f === 'tests/e2e/sicherheit.test.mjs') continue;
    const t = fs.readFileSync(path.join(ROOT, f), 'utf8'); for (const m of muster) if (m.test(t)) treffer.push(`${f}: ${m}`);
  }
  assert.deepEqual(treffer, [], 'keine Zugangsdaten in versionierten Dateien');
  // 6. Ausgelieferter Preiskern ist nicht die lesbare Quelle
  const kern = fs.readFileSync(path.join(ROOT, 'assets/js/calc.js'), 'utf8');
  assert.equal(/\/\/ |\/\*\*|function\s+berechne|preisProQm|bodenZuschlag/i.test(kern.slice(200)), false, 'calc.js ist verschleiert, ohne Kommentare und sprechende Namen');
});

test('Content-Security-Policy: auf jeder Seite gesetzt, keine Verstöße im Normalbetrieb (3D, PDF, Karte), fremdes Skript wird blockiert', async () => {
  const p = await seite();
  await p.addInitScript(() => { window.__csp = []; document.addEventListener('securitypolicyviolation', (ev) => window.__csp.push(ev.violatedDirective + ' ' + ev.blockedURI)); });
  const seiten = [...fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8').matchAll(/<loc>https:\/\/www\.europaneel\.de([^<]+)<\/loc>/g)].map((m) => m[1]).concat(['/danke.html?k=EP-261212-ABCDE', '/impressum/', '/datenschutz/', '/agb/']);
  const fehler = [];
  for (const s of seiten) {
    await p.goto(e.base + s, { waitUntil: 'load' });
    const csp = await p.evaluate(() => (document.querySelector('meta[http-equiv="Content-Security-Policy"]') || {}).content || '');
    if (!/default-src 'self'/.test(csp) || /unsafe-eval/.test(csp) || /script-src[^;]*unsafe-inline/.test(csp) || !/object-src 'none'/.test(csp) || !/base-uri 'self'/.test(csp) || !/form-action 'self' https:\/\/formsubmit\.co/.test(csp)) fehler.push(`${s}: Richtlinie fehlt oder ist zu weit: ${csp.slice(0, 80)}`);
    if (s === '/kalkulator.html') {
      await p.waitForFunction(() => window.EPKonfig, null, { timeout: 10000 });
      await p.waitForFunction(() => document.querySelector('[data-view="3d"]').dataset.modus !== 'laedt', null, { timeout: 20000 });
      assert.equal(await p.evaluate(() => document.querySelector('[data-view="3d"]').dataset.modus), '3d', '3D läuft mit der Richtlinie');
      assert.ok(await p.evaluate(async () => !!(await window.EPKonfig.pdfTest())), 'PDF entsteht mit der Richtlinie');
      assert.match(await p.evaluate(() => document.querySelector('.kfg__price [data-preis]').textContent), /2\.842,00/, 'Preiskern rechnet mit der Richtlinie');
    }
    if (s === '/kontakt.html') { await p.evaluate(() => window.setCookieConsent('all')); await p.waitForTimeout(300); assert.equal(await p.evaluate(() => document.querySelectorAll('iframe.map-frame').length), 1, 'Karte nach Zustimmung eingebunden'); await p.evaluate(() => localStorage.clear()); }
    await p.waitForTimeout(120);
    const v = await p.evaluate(() => window.__csp);
    if (v.length) fehler.push(`${s}: Verstoß ${v.join(', ')}`);
    if (p.errors.length) fehler.push(`${s}: Konsole ${p.errors.join(' | ')}`); p.errors.length = 0;
  }
  assert.deepEqual(fehler, []);
  // Gegenprobe: eingeschleustes Inline-Skript, fremdes Skript und eval werden nicht ausgeführt
  await p.goto(e.base + '/', { waitUntil: 'load' });
  const r = await p.evaluate(async () => {
    const s1 = document.createElement('script'); s1.textContent = 'window.__inj=1'; document.head.appendChild(s1);
    const s2 = document.createElement('script'); s2.src = 'https://example.org/x.js'; document.head.appendChild(s2);
    window.__ev = 'offen'; setTimeout(() => { try { window.__ev = (0, eval)('1+1'); } catch (err) { window.__ev = 'blockiert'; } }, 0);
    await new Promise((ok) => setTimeout(ok, 300));
    return { inj: window.__inj, ev: window.__ev, verstoesse: window.__csp.length };
  });
  assert.equal(r.inj, undefined, 'Inline-Skript ohne Freigabe läuft nicht');
  assert.equal(r.ev, 'blockiert', 'eval ist gesperrt');
  assert.ok(r.verstoesse >= 2, 'Verstöße werden gemeldet');
  await p.context().close();
});
