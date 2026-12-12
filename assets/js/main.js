/* ==========================================================================
   Europaneel – Seitenlogik 3.0  ·  (c) 2026 Europaneel GmbH
   Navigation · Dialoge · Einwilligung · Tracking-Layer · Bewegung · Lightbox
   Jeder Block prüft, ob seine Elemente existieren – eine Datei für alle Seiten.
   ========================================================================== */
(function () {
  'use strict';
  var d = document, w = window, html = d.documentElement;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var reduced = w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var CONSENT_KEY = 'ep_consent'; // Werte: 'necessary' | 'all'

  /* ---------- Tracking-Layer (DSGVO: keine personenbezogenen Daten) ---------- */
  w.dataLayer = w.dataLayer || [];
  function track(event, params) {
    var payload = { event: event };
    if (params) for (var k in params) if (Object.prototype.hasOwnProperty.call(params, k)) payload[k] = params[k];
    w.dataLayer.push(payload);
    if (typeof w.gtag === 'function') w.gtag('event', event, params || {});
  }
  w.epTrack = track;

  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var posEl = a.closest('[data-track-pos]');
    var where = posEl ? posEl.getAttribute('data-track-pos') : 'inline';
    if (href.indexOf('tel:') === 0) track('phone_click', { position: where });
    else if (href.indexOf('mailto:') === 0) track('email_click', { position: where });
    else if (href.indexOf('wa.me') > -1) track('whatsapp_click', { position: where });
  });

  /* ---------- Bildlauf: ein rAF-gebündelter Zuhörer für Kopf, Kontaktleiste, Parallax und Reveal ---------- */
  var hdr = $('.hdr'), fine = w.matchMedia && w.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var onScroll = [], ticking = false;
  function runScroll() { ticking = false; var y = w.scrollY || w.pageYOffset; for (var i = 0; i < onScroll.length; i++) onScroll[i](y); }
  function queueScroll() { if (!ticking) { ticking = true; w.requestAnimationFrame(runScroll); } }
  w.addEventListener('scroll', queueScroll, { passive: true });
  w.addEventListener('resize', queueScroll);
  if (hdr) onScroll.push(function (y) { hdr.classList.toggle('is-scrolled', y > 8); });
  // Mobile Kontaktleiste: erst nach dem ersten Bildschirm, damit sie den Einstieg nicht verdeckt
  onScroll.push(function (y) { html.classList.toggle('mbar-on', y > 360); });
  // Dezenter Parallax nur am Desktop mit Maus und ohne reduzierte Bewegung (nur transform)
  var plx = $('[data-parallax]');
  if (plx && fine && !reduced && w.innerWidth >= 1024) onScroll.push(function (y) { if (y < w.innerHeight * 1.2) plx.style.transform = 'translate3d(0,' + Math.round(y * 0.14) + 'px,0)'; });

  /* ---------- Desktop-Navigation: Mega-Menü & Dropdowns (Klick, Hover mit Verzögerung, Tastatur) ---------- */
  var navItems = $$('.nav__item[data-menu]'), hoverT = null;
  var burger = $('.hdr__burger'), mnav = $('#mnav'), mnavT = null;
  function setMenu(it, open) {
    it.classList.toggle('is-open', open);
    var b = $('.nav__btn', it); if (b) b.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (hdr) hdr.classList.toggle('is-solid', !!$('.nav__item.is-open') || !!(mnav && mnav.classList.contains('is-open')));
  }
  function closeMenus(except) { navItems.forEach(function (it) { if (it !== except && it.classList.contains('is-open')) setMenu(it, false); }); }
  navItems.forEach(function (it) {
    var btn = $('.nav__btn', it);
    if (!btn) return;
    btn.addEventListener('click', function () { var open = !it.classList.contains('is-open'); closeMenus(it); setMenu(it, open); });
    btn.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowDown') return;
      e.preventDefault(); closeMenus(it); setMenu(it, true);
      var first = $('.mega a, .drop a', it); if (first) setTimeout(function () { first.focus(); }, 30);
    });
    if (fine) {
      it.addEventListener('pointerenter', function () { clearTimeout(hoverT); hoverT = setTimeout(function () { closeMenus(it); setMenu(it, true); }, 90); });
      it.addEventListener('pointerleave', function () { clearTimeout(hoverT); hoverT = setTimeout(function () { if (!it.contains(d.activeElement) || d.activeElement === btn) setMenu(it, false); }, 220); });
    }
    it.addEventListener('focusout', function (e) { if (e.relatedTarget && !it.contains(e.relatedTarget)) setMenu(it, false); });
  });
  d.addEventListener('click', function (e) { if (!e.target.closest('.nav__item[data-menu]')) closeMenus(); });
  d.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var open = $('.nav__item.is-open');
    if (open) { closeMenus(); var b = $('.nav__btn', open); if (b) b.focus(); }
  });

  /* ---------- Mobile Navigation: Fokusfalle, Esc, Scroll-Sperre ---------- */
  function setMnav(open) {
    if (!burger || !mnav) return;
    clearTimeout(mnavT);
    if (open) { mnav.hidden = false; mnav.getBoundingClientRect(); } // sichtbar schalten, dann einblenden
    mnav.classList.toggle('is-open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
    d.body.classList.toggle('nav-open', open);
    if (hdr) hdr.classList.toggle('is-solid', open);
    if (!open) mnavT = setTimeout(function () { mnav.hidden = true; }, reduced ? 0 : 260);
  }
  if (burger && mnav) {
    burger.addEventListener('click', function () { setMnav(burger.getAttribute('aria-expanded') !== 'true'); });
    mnav.addEventListener('click', function (e) { if (e.target.closest('a')) setMnav(false); });
    d.addEventListener('keydown', function (e) {
      if (!mnav.classList.contains('is-open')) return;
      if (e.key === 'Escape') { setMnav(false); burger.focus(); return; }
      if (e.key === 'Tab') { // Fokusfalle: Menü-Button + sichtbare Elemente im Panel
        var items = [burger].concat($$('a[href], summary, button:not([disabled])', mnav).filter(function (el) { return el.offsetParent !== null; }));
        var first = items[0], last = items[items.length - 1];
        if (items.indexOf(d.activeElement) < 0) { e.preventDefault(); first.focus(); }
        else if (e.shiftKey && d.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && d.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    w.addEventListener('resize', function () { if (w.innerWidth >= 1180 && mnav.classList.contains('is-open')) setMnav(false); });
  }

  /* ---------- Scroll-Reveal mit Sicherheitsnetz ----------
     Versteckt wird nur per JS und nur, was beim Start unterhalb des Sichtfelds liegt. Sichtbar wird ein Element,
     sobald seine Oberkante das Sichtfeld erreicht – geprüft per IntersectionObserver UND bei jedem Bildlauf,
     Ankersprung, Größenwechsel sowie zeitgesteuert (Hintergrund-Tab, sehr schnelles Scrollen). Druck: alles sichtbar. */
  var pending = [];
  /* Zählanimation – nur für bestätigte Kennzahlen (data-count), der Endwert steht bereits im HTML */
  function count(el) {
    if (el._c) return; el._c = 1;
    var end = +el.getAttribute('data-count'), suf = el.getAttribute('data-suffix') || '', t0 = null, fin = el.textContent;
    if (reduced || !end) return;
    var step = function (t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1100, 1), v = Math.round(end * (1 - Math.pow(1 - p, 3)));
      el.textContent = p < 1 ? v.toLocaleString('de-DE') + suf : fin;
      if (p < 1) w.requestAnimationFrame(step);
    };
    w.requestAnimationFrame(step);
  }
  function reveal(el, instant) {
    el.classList.remove('rv');
    el.classList.add('is-in');
    if (!instant) el.classList.add('rv-in');
    if (el.hasAttribute('data-count')) count(el);
    $$('[data-count]', el).forEach(count);
  }
  function check() {
    if (!pending.length) return;
    var vh = w.innerHeight, rest = [];
    pending.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.top < vh * 0.94) reveal(el, r.bottom < 0); else rest.push(el);
    });
    pending = rest;
  }
  function showAll() { pending.forEach(function (el) { reveal(el, true); }); pending = []; }
  if (!reduced && w.requestAnimationFrame) {
    var vh0 = w.innerHeight;
    $$('[data-reveal]').forEach(function (el) {
      if (el.getBoundingClientRect().top > vh0) { el.classList.add('rv'); pending.push(el); }
      else el.classList.add('is-in');
    });
    $$('[data-count]').forEach(function (el) {
      if (el.closest('.rv')) return;
      if (el.getBoundingClientRect().top < vh0) count(el); else pending.push(el);
    });
    if ('IntersectionObserver' in w) {
      var io = new IntersectionObserver(function (en) { for (var i = 0; i < en.length; i++) if (en[i].isIntersecting) { check(); break; } }, { rootMargin: '0px 0px -6% 0px' });
      pending.forEach(function (el) { io.observe(el); });
    }
    onScroll.push(check);
    w.addEventListener('hashchange', function () { setTimeout(check, 60); });
    w.addEventListener('load', function () { setTimeout(check, 200); });
    w.addEventListener('pageshow', check);
    d.addEventListener('visibilitychange', check);
    w.addEventListener('beforeprint', showAll);
    setInterval(check, 1400); // Sicherheitsfrist: nichts im Sichtfeld bleibt länger verborgen
  }
  runScroll();

  /* ---------- Cursor-Lichtfleck auf dunklen Flächen (nur Maus, nur transform) ---------- */
  if (fine && !reduced) $$('[data-glow]').forEach(function (sec) {
    var g = d.createElement('i'); g.className = 'glow'; g.setAttribute('aria-hidden', 'true'); sec.insertBefore(g, sec.firstChild);
    var raf = 0, x = 0, y = 0;
    sec.addEventListener('pointermove', function (e) {
      var r = sec.getBoundingClientRect(); x = e.clientX - r.left; y = e.clientY - r.top;
      if (!raf) raf = w.requestAnimationFrame(function () { raf = 0; g.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)'; });
    });
  });

  /* ---------- Dialoge (auch Schnittstelle für den Kalkulator) ---------- */
  var lastFocus = null;
  w.openModal = function (id) {
    var dlg = d.getElementById(id); if (!dlg) return;
    lastFocus = d.activeElement;
    if (typeof dlg.showModal === 'function' && !dlg.open) dlg.showModal(); else dlg.setAttribute('open', '');
    dlg.classList.add('open');
  };
  w.closeModal = function (id) {
    var dlg = d.getElementById(id); if (!dlg) return;
    if (typeof dlg.close === 'function' && dlg.open) dlg.close(); else dlg.removeAttribute('open');
    dlg.classList.remove('open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };
  $$('dialog.dlg').forEach(function (dlg) {
    dlg.addEventListener('click', function (e) { if (e.target === dlg) w.closeModal(dlg.id); }); // Klick auf Hintergrund
    dlg.addEventListener('close', function () { dlg.classList.remove('open'); });
  });
  d.addEventListener('click', function (e) {
    var c = e.target.closest('[data-close]');
    if (c) { var dlg = c.closest('dialog'); if (dlg) w.closeModal(dlg.id); }
    var o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); w.openModal(o.getAttribute('data-open')); }
  });

  /* ---------- Einwilligung (Google Maps, optional Statistik) ---------- */
  var banner = $('#consent');
  function getConsent() { try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; } }
  function loadMaps() {
    $$('.map-ph[data-src]').forEach(function (ph) {
      var f = d.createElement('iframe');
      f.src = ph.getAttribute('data-src');
      f.className = 'map-frame';
      f.title = ph.getAttribute('data-title') || 'Karte';
      f.loading = 'lazy';
      f.referrerPolicy = 'no-referrer-when-downgrade';
      f.setAttribute('allowfullscreen', '');
      ph.replaceWith(f);
    });
  }
  function loadAnalytics() {
    var id = w.EP_CONFIG && w.EP_CONFIG.ga4;
    if (!id || w.gtag) return; // ohne konfigurierte Mess-ID wird nichts geladen
    var s = d.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id); d.head.appendChild(s);
    w.gtag = function () { w.dataLayer.push(arguments); };
    w.gtag('js', new Date()); w.gtag('config', id);
  }
  function applyConsent(v) { if (v === 'all') { loadMaps(); loadAnalytics(); } }
  function showBanner(show) {
    if (!banner) return;
    banner.hidden = !show;
    d.body.classList.toggle('has-consent', show);
    if (show) html.style.setProperty('--consent-h', (banner.offsetHeight + 12) + 'px');
  }
  w.setCookieConsent = function (v) { // auch für ältere Aufrufe
    try { localStorage.setItem(CONSENT_KEY, v); } catch (e) {}
    showBanner(false);
    applyConsent(v);
  };
  d.addEventListener('click', function (e) {
    var c = e.target.closest('[data-consent]');
    if (c) { e.preventDefault(); w.setCookieConsent(c.getAttribute('data-consent')); }
    if (e.target.closest('[data-consent-open]')) { e.preventDefault(); showBanner(true); var b = $('button', banner); if (b) b.focus(); }
  });
  var consent = getConsent();
  if (consent) applyConsent(consent);
  // Nur für Statistik wird aktiv gefragt. Für Karten genügt die Zustimmung am Platzhalter („Karte laden“) –
  // der Hinweis verdeckt so nicht mehr das Anfrageformular. Geladen wird weiterhin nichts ohne Zustimmung.
  else if (banner && w.EP_CONFIG && w.EP_CONFIG.ga4) showBanner(true);

  /* ---------- Alte Modal-Links (#impressum …) auf neue Rechtsseiten ---------- */
  var legacy = { '#impressum': '/impressum/', '#agb': '/agb/', '#datenschutz': '/datenschutz/' };
  if (legacy[w.location.hash]) w.location.replace(legacy[w.location.hash]);

  /* ---------- Bildschutz (Deterrent, nur Bilder – Text bleibt nutzbar) ---------- */
  d.addEventListener('contextmenu', function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); });
  d.addEventListener('dragstart', function (e) { if (e.target.tagName === 'IMG') e.preventDefault(); });

  /* ---------- Formulare: Validierung, Doppelversand, Tracking ---------- */
  // Spam-Schutz ohne zusätzlichen Dienst: Honeypot (Feld _honey, für Menschen unsichtbar) und Mindestzeit seit Seitenaufruf.
  // Beides greift nur vor dem Absenden im Browser; Ziel, Methode und Felder des Formulars bleiben unverändert.
  // Nichts wird still verworfen: Wer gestoppt wird, sieht einen Hinweis und kann erneut senden.
  var formT0 = Date.now(), MIN_FILL_MS = 3000;
  $$('form[data-validate]').forEach(function (form) {
    form.setAttribute('novalidate', '');
    var status = null;
    var say = function (msg) {
      if (!status) {
        if (!msg) return;
        status = d.createElement('p'); status.className = 'form-status'; status.setAttribute('role', 'alert');
        var sb = $('button[type=submit]', form), anchor = sb ? (sb.closest('.form-foot') || sb) : null;
        if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(status, anchor); else form.appendChild(status);
      }
      status.textContent = msg || ''; status.hidden = !msg;
    };
    form.addEventListener('submit', function (e) {
      say('');
      var firstBad = null, bad = 0;
      $$('.field', form).forEach(function (f) {
        var inp = $('input, select, textarea', f);
        if (!inp || inp.type === 'hidden') return;
        var ok = inp.checkValidity();
        f.classList.toggle('is-invalid', !ok);
        inp.setAttribute('aria-invalid', ok ? 'false' : 'true');
        if (!ok) bad++;
        if (!ok && !firstBad) firstBad = inp;
      });
      $$('input[type=checkbox][required]', form).forEach(function (cb) { if (!cb.checked && !firstBad) firstBad = cb; });
      if (firstBad) {
        e.preventDefault();
        say(bad > 1 ? 'Bitte füllen Sie die ' + bad + ' markierten Pflichtfelder aus.' : 'Bitte füllen Sie das markierte Pflichtfeld aus.');
        firstBad.focus(); return;
      }
      var hp = $('input[name="_honey"]', form);
      if (hp && hp.value) { e.preventDefault(); say('Ihre Anfrage konnte nicht gesendet werden. Bitte laden Sie die Seite neu oder erreichen Sie uns telefonisch oder per E-Mail.'); return; }
      if (Date.now() - formT0 < MIN_FILL_MS) { e.preventDefault(); say('Das ging sehr schnell. Bitte prüfen Sie Ihre Angaben kurz und senden Sie erneut.'); return; }
      if (w.navigator && w.navigator.onLine === false) { e.preventDefault(); say('Keine Internetverbindung. Bitte prüfen Sie Ihre Verbindung und senden Sie erneut – oder rufen Sie uns an.'); return; }
      var btn = $('button[type=submit]', form);
      if (btn) { btn.disabled = true; btn.setAttribute('aria-busy', 'true'); }
      var ev = form.getAttribute('data-track-submit');
      if (ev) track(ev, { form: form.getAttribute('data-form') || ev });
    });
    form.addEventListener('input', function (e) {
      var f = e.target.closest('.field');
      if (f && f.classList.contains('is-invalid') && e.target.checkValidity()) { f.classList.remove('is-invalid'); e.target.setAttribute('aria-invalid', 'false'); }
    });
    // Zurück-Taste nach dem Absenden: Seite kommt aus dem Browser-Cache, der Button wäre sonst dauerhaft gesperrt
    w.addEventListener('pageshow', function (ev) {
      if (!ev.persisted) return;
      var b = $('button[type=submit]', form);
      if (b) { b.disabled = false; b.removeAttribute('aria-busy'); }
    });
  });

  /* ---------- Kontaktformular: Projektart aus der URL vorbelegen (?projekt=kuehlhaus) ---------- */
  var pre = (w.location.search.match(/[?&]projekt=([a-z]+)/) || [])[1];
  if (pre) { var pin = $('input[data-prefill="' + pre + '"]'); if (pin) pin.checked = true; }

  /* ---------- Galerie-Filter (Referenzen): blendet Kacheln nach Merkmal ein und aus ---------- */
  var flt = $('[data-gfilter]');
  if (flt) {
    var tiles = $$('[data-gal] .ztile'), cntEl = $('[data-gcount]'), fbtns = $$('button[data-f]', flt);
    var applyF = function (f, quiet) {
      var nShown = 0;
      tiles.forEach(function (t) {
        var on = f === 'alle' || (' ' + t.getAttribute('data-tags') + ' ').indexOf(' ' + f + ' ') > -1;
        if (on && t.hidden && !quiet) { t.classList.remove('rv'); t.classList.remove('is-flt'); void t.offsetWidth; t.classList.add('is-flt'); }
        t.hidden = !on; if (on) nShown++;
      });
      fbtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-f') === f ? 'true' : 'false'); });
      if (cntEl) cntEl.textContent = nShown + (nShown === 1 ? ' Foto' : ' Fotos');
      if (!quiet) { try { history.replaceState(null, '', f === 'alle' ? w.location.pathname : '#filter=' + f); } catch (e) {} track('gallery_filter', { filter: f }); }
    };
    flt.addEventListener('click', function (e) { var b = e.target.closest('button[data-f]'); if (b) applyF(b.getAttribute('data-f')); });
    var f0 = (w.location.hash.match(/^#filter=([a-z]+)$/) || [])[1];
    if (f0 && fbtns.some(function (b) { return b.getAttribute('data-f') === f0; })) applyF(f0, true);
  }

  /* ---------- Lightbox: Großansicht für alle [data-lb]-Kacheln (Tastatur, Wischgesten, nur sichtbare Bilder) ---------- */
  var lb = $('#lightbox');
  if (lb) {
    var items = [], idx = 0;
    var img = $('img', lb), cap = $('.lightbox__cap', lb), cnt = $('.lightbox__count', lb), stage = $('.lightbox__stage', lb);
    var visible = function () { return $$('[data-lb]').filter(function (el) { return !el.closest('[hidden]'); }); };
    var show = function (i) {
      idx = (i + items.length) % items.length;
      var it = items[idx];
      if (it.getAttribute('data-w')) { img.width = +it.getAttribute('data-w'); img.height = +it.getAttribute('data-h'); }
      img.src = it.getAttribute('data-lb'); img.alt = it.getAttribute('data-alt') || '';
      cap.textContent = it.getAttribute('data-cap') || '';
      cnt.textContent = 'Bild ' + (idx + 1) + ' von ' + items.length;
      var single = items.length < 2; $('.lb-prev', lb).hidden = single; $('.lb-next', lb).hidden = single;
      if (!single) { var nx = new Image(); nx.src = items[(idx + 1) % items.length].getAttribute('data-lb'); } // nächstes Bild vorladen
    };
    d.addEventListener('click', function (e) {
      var it = e.target.closest('[data-lb]'); if (!it) return;
      items = visible(); lastFocus = it; show(Math.max(0, items.indexOf(it)));
      if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
      track('gallery_open', {});
    });
    $('.lb-prev', lb).addEventListener('click', function () { show(idx - 1); });
    $('.lb-next', lb).addEventListener('click', function () { show(idx + 1); });
    $('.lb-close', lb).addEventListener('click', function () { lb.close(); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === stage || e.target.classList.contains('lightbox__in')) lb.close(); });
    lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(idx + 1); if (e.key === 'ArrowLeft') show(idx - 1); });
    lb.addEventListener('close', function () { if (lastFocus && lastFocus.focus) lastFocus.focus(); });
    var sx = null, sy = 0;
    stage.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; });
    stage.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy; sx = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) show(idx + (dx < 0 ? 1 : -1));
    });
    stage.addEventListener('pointercancel', function () { sx = null; });
  }

  /* ---------- Technik-Zeichnungen: Pfadlängen für das Einzeichnen setzen ---------- */
  if (!reduced) $$('.draw .d-line, .draw .d-dim, .draw .d-thin').forEach(function (p) { try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch (e) {} });

  /* ---------- Ratgeber: Lesefortschritt & aktives Inhaltsverzeichnis ---------- */
  var bar = $('.read-progress'), art = $('.prose[data-article]');
  if (bar && art) {
    var upd = function () {
      var r = art.getBoundingClientRect(), total = art.offsetHeight - w.innerHeight;
      var p = total > 0 ? Math.min(Math.max(-r.top / total, 0), 1) : 0;
      bar.style.transform = 'scaleX(' + p + ')';
    };
    onScroll.push(upd); upd();
  }
  var tocLinks = $$('.toc a[href^="#"]');
  if (tocLinks.length && 'IntersectionObserver' in w) {
    var map = {};
    tocLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var tio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { tocLinks.forEach(function (a) { a.classList.remove('is-active'); }); var a = map[en.target.id]; if (a) a.classList.add('is-active'); }
      });
    }, { rootMargin: '0px 0px -70% 0px' });
    Object.keys(map).forEach(function (id) { var h = d.getElementById(id); if (h) tio.observe(h); });
  }
})();
