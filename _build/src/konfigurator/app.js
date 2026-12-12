// Kühlzellen-Konfigurator 2.0 – Oberfläche. (c) Europaneel GmbH
// Preislogik: ausschließlich window.EPKalk (assets/js/calc.js). Diese Datei enthält keine Preise.
// 3D (three.js) und PDF (jsPDF) werden erst bei Bedarf nachgeladen; ohne beides bleibt alles bedienbar.
import { SCHRITTE, BEISPIELE, LIMITS, ARTEN, ZELLTYPEN, MAX_ZELLEN, PL_TYPEN, PL_STAERKEN, PL_GRENZEN } from './katalog.js';
import { STANDARD, ZELLE_STD, PL_STD, normalisiere, ableiten, pruefe, zusammenfassung, preisPositionen, anfrageFelder, istTk80, titel, plSummen, modus, wand, kodiere, dekodiere, konfigNummer, speichere, lade, loesche, parseMass, fmt } from './state.js';
import { grundriss, isometrie } from './plan2d.js';

const root = document.querySelector('[data-kfg]');
const kern = window.EPKalk;
// Start erst nach dem ersten Bild: Die Seite steht bereits vollständig im HTML (gleiche Maße wie nach dem Start),
// der Browser zeigt sie sofort, danach wird die Oberfläche verdrahtet. Sicherheitsnetz für Hintergrund-Tabs (kein rAF).
if (root && kern) { let los = false; const go = () => { if (!los) { los = true; start(); } }; requestAnimationFrame(() => setTimeout(go, 0)); setTimeout(go, 250); } else if (root) root.classList.add('kfg--fehler');

function start() {
  const $ = (s, r = root) => r.querySelector(s);
  const $$ = (s, r = root) => [...r.querySelectorAll(s)];
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f2 = (n) => fmt(n, 2);
  const track = (ev, p) => { try { if (window.epTrack) window.epTrack(ev, p); } catch (e) { /* Messung ist optional */ } };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Startzustand: Link (#k=…) vor Adress-Parametern vor gespeichertem Stand vor Standard ---------- */
  let state, schrittId = 'einsatz', aktiv = 0, wiederhergestellt = false, ausLink = false;
  const frag = (location.hash.match(/[#&]k=([A-Za-z0-9_-]+)/) || [])[1];
  const qs = new URLSearchParams(location.search);
  const gespeichert = lade();
  const ausAdresse = qs.has('typ') || qs.has('beispiel') || qs.has('modus') || qs.has('L') || qs.has('B');
  if (frag && dekodiere(frag)) { state = normalisiere(dekodiere(frag), kern); ausLink = true; }
  else if (ausAdresse) {
    const bsp = BEISPIELE.find((b) => b.id === qs.get('beispiel'));
    const roh = { ...STANDARD, ...(bsp ? bsp.set : {}) };
    const typ = qs.get('typ'); if (ARTEN.some((x) => x.id === typ)) roh.art = typ;
    if (qs.get('modus') === 'paneele') roh.art = 'paneele';
    const z0 = { ...(roh.zellen[0] || ZELLE_STD) };
    for (const k of ['L', 'B']) { const v = parseMass(qs.get(k) || ''); if (isFinite(v)) z0[k] = v; }
    if (qs.has('boden')) z0.boden = qs.get('boden') === '1';
    if (roh.art === 'tief' || roh.art === 'normal') z0.typ = roh.art;
    roh.zellen = [z0, ...roh.zellen.slice(1)];
    state = normalisiere(roh, kern);
  } else if (gespeichert) { state = normalisiere(gespeichert.s, kern); schrittId = String(gespeichert.schritt || 'einsatz'); wiederhergestellt = true; }
  else state = normalisiere(STANDARD, kern);

  const schritte = () => SCHRITTE.filter((s) => s.modi.includes(modus(state)));
  const sIndex = () => Math.max(0, schritte().findIndex((s) => s.id === schrittId));
  if (!schritte().some((s) => s.id === schrittId)) schrittId = 'einsatz';
  const letzteDreh = {}; // je Zelle die zuletzt gewählte Drehtür (für den Wechsel Drehtür ↔ Schiebetür ↔ keine)
  let szene = null, szeneLaedt = false, ansicht = '3d'; const webglOk = pruefeWebgl();
  const opt3d = { masse: true, transparent: false, schnitt: false, explosion: false, tuerOffen: false, kamera: 'iso' };

  /* ---------- Türliste aus dem Preiskern ---------- */
  $('[data-tuerliste]').innerHTML = kern.tueren().filter((t) => t.art === 'dreh').map((t) =>
    `<label class="kopt kopt--zeile"><input type="radio" name="tuer" value="${t.id}"><span class="kopt__body"><b class="tnum">${t.b} × ${t.h} cm</b><small>Lichtmaß Breite × Höhe</small><em class="tnum">+ ${kern.euro(t.preis).replace(',00', '')}</em></span></label>`).join('');

  /* ---------- Zustand ändern ---------- */
  let saveT = 0;
  function set(patch, o = {}) {
    const alt = state;
    state = normalisiere({ ...state, ...patch }, kern);
    aktiv = Math.min(aktiv, state.zellen.length - 1);
    if (!schritte().some((s) => s.id === schrittId)) schrittId = 'einsatz';
    render(o);
    clearTimeout(saveT); saveT = setTimeout(() => speichere(state, schrittId), 250);
    if (alt.art !== state.art) ansage(ARTEN.find((t) => t.id === state.art).label + ' gewählt');
  }
  const setZ = (patch, o) => set({ zellen: state.zellen.map((z, i) => (i === aktiv ? { ...z, ...patch } : z)) }, o);
  const live = $('[data-live]'); let liveT = 0;
  function ansage(t) { clearTimeout(liveT); liveT = setTimeout(() => { live.textContent = t; }, 400); }

  /* ---------- Eingaben ---------- */
  const ZFELDER = ['boden', 'ztyp', 'tuer', 'tuerWand', 'tuerPos', 'anschlag', 'temp', 'L', 'B', 'tuerArt'];
  root.addEventListener('change', onInput);
  root.addEventListener('input', onInput);
  function onInput(e) {
    const el = e.target; const k = el.name; if (!k || el.closest('dialog')) return;
    if (el.closest('[data-pl]')) return plEingabe(el, e.type);
    if (k === 'tuerArt') {
      if (!el.checked) return;
      return setZ({ tuer: el.value === 'dreh' ? (letzteDreh[aktiv] || ZELLE_STD.tuer) : el.value === 'schiebe' ? 'schiebe' : 'keine' });
    }
    if (k === 'L' || k === 'B') {
      if (el.type === 'range') return setZ({ [k]: parseFloat(el.value) }, { quelle: el });
      const v = parseMass(el.value); const feld = el.closest('.kfeld'); const err = $(`[data-err="${k}"]`);
      let msg = '';
      if (!isFinite(v)) msg = 'Bitte eine Zahl in Metern eingeben, zum Beispiel 3,20.';
      else if (v < LIMITS.min) msg = `Mindestmaß ${f2(LIMITS.min)} m.`;
      else if (v > LIMITS.max) msg = `Über ${f2(LIMITS.max)} m planen wir persönlich. Bitte nutzen Sie die Projektanfrage.`;
      feld.classList.toggle('is-invalid', !!msg); el.setAttribute('aria-invalid', msg ? 'true' : 'false'); err.textContent = msg; err.hidden = !msg;
      if (!msg) setZ({ [k]: v }, { quelle: e.type === 'input' ? el : null });
      return;
    }
    if (k === 'tk80ok') return set({ tk80ok: el.checked });
    if (k === 'zub') return set({ zub: $$('input[name="zub"]:checked').map((c) => c.value) });
    if (el.type === 'radio') {
      if (!el.checked) return;
      if (k === 'art') return set({ art: el.value });
      if (k === 'lieferPl') return set({ liefer: el.value });
      if (k === 'hStufe') return set({ hStufe: parseInt(el.value, 10) });
      if (k === 'ztyp') return setZ({ typ: el.value });
      if (k === 'boden') return setZ({ boden: el.value === '1' });
      if (ZFELDER.includes(k)) return setZ({ [k]: el.value });
      return set({ [k]: el.value });
    }
    if (el.type === 'range' && k === 'tuerPos') return setZ({ tuerPos: el.value / 100 }, { quelle: el });
    if (k === 'temp') return setZ({ temp: el.value }, { quelle: e.type === 'input' ? el : null });
    if (k in STANDARD) set({ [k]: el.value }, { quelle: e.type === 'input' ? el : null });
  }
  root.addEventListener('focusout', (e) => { // Maßfelder beim Verlassen sauber formatieren
    const el = e.target;
    if ((el.name === 'L' || el.name === 'B') && el.type !== 'range' && !el.closest('.kfeld').classList.contains('is-invalid')) el.value = f2(state.zellen[aktiv][el.name]);
    if (el.closest && el.closest('[data-pl]')) renderPl();
  });
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button, a[data-akt]'); if (!b || !root.contains(b)) return;
    const d = b.dataset;
    if (d.plus) { const k = d.plus, w = parseFloat(d.w); return setZ({ [k]: Math.round((state.zellen[aktiv][k] + w) * 100) / 100 }); }
    if (d.schritt !== undefined) return geheZu(d.schritt, true);
    if (d.bearbeiten) return geheZu(d.bearbeiten, true);
    if (d.beispiel) { const bsp = BEISPIELE.find((x) => x.id === d.beispiel); if (bsp) { aktiv = 0; set({ ...bsp.set }); track('konfigurator_beispiel', { beispiel: bsp.id }); toast(`Beispiel „${esc(bsp.label)}“ übernommen. Alle Werte können Sie ändern.`, 4000); } return; }
    if (d.zelle !== undefined) { aktiv = Math.min(state.zellen.length - 1, +d.zelle); return render(); }
    if (d.akt === 'zelle-neu') { if (state.zellen.length < MAX_ZELLEN) { const v = state.zellen[state.zellen.length - 1]; aktiv = state.zellen.length; set({ zellen: [...state.zellen, { ...v, tuerWand: 'v', tuerPos: 0.5, temp: '' }] }); ansage(`Zelle ${aktiv + 1} hinzugefügt`); } return; }
    if (d.akt === 'zelle-weg') { if (state.zellen.length > 2) { const i = aktiv; aktiv = Math.max(0, i - 1); set({ zellen: state.zellen.filter((_, n) => n !== i) }); ansage(`Zelle ${i + 1} entfernt`); } return; }
    if (d.akt === 'pl-neu') { if (state.pl.length < PL_GRENZEN.maxPos) { const v = state.pl[state.pl.length - 1] || PL_STD; set({ pl: [...state.pl, { ...v }] }); const z = $$('[data-pl] [data-pos]'); const neu = z[z.length - 1]; if (neu) $('input[name="l"]', neu).focus(); ansage(`Position ${state.pl.length} hinzugefügt`); } return; }
    if (d.akt === 'pl-weg') { const i = +b.closest('[data-pos]').dataset.pos; if (state.pl.length > 1) { set({ pl: state.pl.filter((_, n) => n !== i) }); ansage(`Position ${i + 1} gelöscht`); const z = $$('[data-pl] [data-pos]'); const f = z[Math.min(i, z.length - 1)]; if (f) $('select', f).focus(); } return; }
    if (d.ansicht) return zeigeAnsicht(d.ansicht);
    if (d.kamera) { opt3d.kamera = d.kamera; if (szene) szene.kamera(d.kamera); return markiere3d(); }
    if (d.schalter) { opt3d[d.schalter] = !opt3d[d.schalter]; if (szene) szene.optionen(opt3d); markiere3d(); if (!szene) renderAnsicht(); return; }
    if (d.zoom) { if (szene) szene.zoom(d.zoom === 'in' ? 0.85 : 1.18); return; }
    if (d.akt === 'weiter') return geheZu(sIndex() + 1, true);
    if (d.akt === 'zurueck') return geheZu(sIndex() - 1, true);
    if (d.akt === 'reset') return zuruecksetzen();
    if (d.akt === 'link') return linkKopieren(b);
    if (d.akt === 'pdf') return pdf(b);
    if (d.akt === 'anfrage') return anfrage();
    if (d.akt === 'details') return window.openModal('kfgPreis');
    if (d.akt === 'schliessen') return window.closeModal(b.closest('dialog').id);
    if (d.akt === 'lade3d') return lade3d(true);
    if (d.akt === 'drucken') return window.print();
    if (d.akt === 'toast-zu') return toast('');
  });

  /* ---------- Schritte ---------- */
  function geheZu(ziel, fokus) {
    const liste = schritte();
    let i = typeof ziel === 'number' ? ziel : liste.findIndex((s) => s.id === ziel);
    i = Math.min(liste.length - 1, Math.max(0, i));
    const jetzt = $(`[data-step="${schrittId}"]`);
    if (i > sIndex() && $$('.kfeld.is-invalid', jetzt).length) { const bad = $('.kfeld.is-invalid input', jetzt); if (bad) bad.focus(); return; }
    if (liste[i].id !== schrittId) root.classList.add('kfg--bewegt'); // Einblenden erst ab dem ersten Schrittwechsel, nie beim Laden (LCP)
    schrittId = liste[i].id; speichere(state, schrittId); render();
    if (fokus) {
      const sec = $(`[data-step="${schrittId}"]`); const h = $('h2', sec);
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
      const oben = $('.kfg__top').getBoundingClientRect().top + scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr'), 10) || 64) - 8;
      if (matchMedia('(max-width: 1023px)').matches) { const y = $('.kfg__panel').getBoundingClientRect().top + scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr'), 10) || 64) - 12; scrollTo({ top: Math.max(0, y), behavior: reduced ? 'auto' : 'smooth' }); }
      else if (scrollY > oben + 40 || scrollY < oben - 400) scrollTo({ top: Math.max(0, oben), behavior: reduced ? 'auto' : 'smooth' });
    }
    track('konfigurator_schritt', { schritt: schrittId });
    if (schrittId === 'abschluss') track('konfigurator_uebersicht', {});
  }

  /* ---------- Darstellung ---------- */
  let zellKey = '';
  function render(o = {}) {
    const mod = modus(state); const pan = mod === 'paneele';
    const a = ableiten(state, kern); const hin = pruefe(state, kern); const pp = preisPositionen(state, kern);
    const c = a.zellen[aktiv]; const liste = schritte(); const si = sIndex();
    root.dataset.art = state.art; root.dataset.modus = mod; root.dataset.schritt = schrittId; root.dataset.multi = a.multi ? '1' : '0';
    // Zellen-Umschalter (Maße und Türen)
    const zk = JSON.stringify([state.art, aktiv, state.zellen.map((z) => z.typ)]);
    if (zk !== zellKey) {
      zellKey = zk;
      const html = a.multi ? `<div class="kzellen" role="group" aria-label="Zelle auswählen">${a.zellen.map((z) => `<button type="button" class="kzelle${z.i === aktiv ? ' is-aktiv' : ''}${z.typ === 'tief' ? ' kzelle--tk' : ''}" data-zelle="${z.i}" aria-pressed="${z.i === aktiv}"><b>${esc(z.name)}</b><small>${z.typ === 'tief' ? 'Tiefkühlen' : 'Kühlen'}</small></button>`).join('')}${state.art === 'mehr' && state.zellen.length < MAX_ZELLEN ? '<button type="button" class="kzelle kzelle--neu" data-akt="zelle-neu"><b>+ Zelle</b><small>hinzufügen</small></button>' : ''}</div>` : '';
      $$('[data-zellen]').forEach((el) => { el.innerHTML = html; el.hidden = !a.multi; });
    }
    // Formularelemente
    const art = c.tuerObj.art; if (art === 'dreh') letzteDreh[aktiv] = c.tuer;
    for (const el of $$('.kfg__panel input, .kfg__panel select')) {
      const k = el.name; if (!k || el === o.quelle || el.closest('[data-pl]')) continue;
      if (k === 'art') el.checked = el.value === state.art;
      else if (k === 'tuerArt') el.checked = el.value === art;
      else if (k === 'zub') el.checked = state.zub.includes(el.value);
      else if (k === 'tk80ok') el.checked = state.tk80ok;
      else if (k === 'ztyp') el.checked = el.value === c.typ;
      else if (k === 'boden') { el.checked = (el.value === '1') === c.boden; el.disabled = c.typ === 'tief' && el.value === '0'; el.closest('.kopt').classList.toggle('is-aus', el.disabled); }
      else if (k === 'liefer' || k === 'lieferPl') el.checked = el.value === state.liefer;
      else if (k === 'hStufe') el.checked = +el.value === state.hStufe;
      else if (el.type === 'radio') el.checked = String(k in c ? c[k] : state[k]) === el.value;
      else if (k === 'tuerPos') el.value = Math.round(c.tuerPos * 100);
      else if (el.type === 'range') el.value = Math.min(parseFloat(el.max), c[k]);
      else if (k === 'L' || k === 'B') { if (document.activeElement !== el) { el.value = f2(c[k]); el.closest('.kfeld').classList.remove('is-invalid'); const er = $(`[data-err="${k}"]`); er.hidden = true; el.setAttribute('aria-invalid', 'false'); } }
      else if (k === 'temp') { if (document.activeElement !== el) el.value = c.temp; }
      else if (k in state && document.activeElement !== el) el.value = state[k];
    }
    // Höhen: Stufe der Anlage, Beschriftung je nach Boden
    const ho = kern.hoehen(false), hm = kern.hoehen(true); const gemischt = a.hatBoden && a.ohneBoden;
    const hKey = `${a.hatBoden}|${a.ohneBoden}`; const hBox = $('[data-hoehen]');
    if (hBox.dataset.b !== hKey) {
      hBox.dataset.b = hKey;
      hBox.innerHTML = ho.map((h, i) => `<label class="kseg"><input type="radio" name="hStufe" value="${i}"${i === state.hStufe ? ' checked' : ''}><span class="tnum">${gemischt ? `${f2(h)} / ${f2(hm[i])}` : f2(a.hatBoden ? hm[i] : h)}</span></label>`).join('');
    } else for (const r of $$('input', hBox)) r.checked = +r.value === state.hStufe;
    // Bedingte Bereiche
    const ist = { tuerArt: art, hatTuer: String(art !== 'keine'), tk: String(c.typ === 'tief'), multi: String(a.multi), art: state.art, mehr: String(state.art === 'mehr'), kaelte: state.kaelte, gemischt: String(gemischt), paneelGewaehlt: String(a.paneelGewaehlt), paneel: state.paneel, tk80: String(istTk80(state)), kannWeg: String(state.art === 'mehr' && state.zellen.length > 2), hatTief: String(a.hatTief), modus: mod };
    for (const el of $$('[data-wenn]')) { const [k, v] = el.dataset.wenn.split('='); el.hidden = !v.split('|').includes(ist[k]); }
    const txt = {
      aussen: pan ? '' : a.multi ? `${f2(a.gesL)} × ${f2(a.maxB)} × ${f2(a.maxH)} m` : `${f2(c.L)} × ${f2(c.B)} × ${f2(c.H)} m`,
      aussenLabel: a.multi ? 'Gesamtmaß der Reihe L × B × H' : 'Außenmaße L × B × H',
      flaeche: `${f2(a.grundflaeche)} m²`, volumen: `${f2(a.volumen)} m³`,
      innen: a.paneelGewaehlt ? `ca. ${f2(c.innen.L)} × ${f2(c.innen.B)} × ${f2(c.innen.H)} m` : 'nach Wahl der Paneelstärke',
      innenVol: a.paneelGewaehlt ? `ca. ${fmt(c.innenVolumen, 1)} m³` : '–',
      innenStat: a.multi ? `${a.zellen.length} Zellen` : (a.paneelGewaehlt ? `ca. ${f2(c.innen.L)} × ${f2(c.innen.B)} × ${f2(c.innen.H)} m` : 'nach Paneelstärke'),
      innenStatLabel: a.multi ? 'Anlage' : 'Innenmaße rechnerisch',
      paneelMm: a.paneelGewaehlt ? `${a.tMm} mm` : 'noch offen',
      zelleName: a.multi ? `${c.titel}` : '',
      tuerMitte: `${f2(c.tuerMitte)} m von links`,
      anschlagTitel: art === 'schiebe' ? 'Tür öffnet nach' : 'Türanschlag (Bänder), von außen gesehen',
      schrittNr: `Schritt ${si + 1} von ${liste.length}`,
      schrittJetzt: `Schritt ${si + 1} von ${liste.length}: ${liste[si].label}`,
      hoeheHinweis: gemischt ? 'Erster Wert: Zellen ohne Boden. Zweiter Wert: Zellen mit Boden.' : '',
    };
    $$('[data-text]').forEach((el) => { const v = txt[el.dataset.text]; if (v !== undefined && el.textContent !== v) el.textContent = v; });
    // Hinweise je Schritt
    for (const box of $$('[data-hinweise]')) {
      const ziel = box.dataset.hinweise;
      const list = hin.filter((h) => (ziel === 'alle' ? h.art !== 'info' : h.feld === ziel && (h.z === undefined || h.z === aktiv || ziel === 'technik')));
      const html = list.map((h) => `<p class="khint khint--${h.art}">${esc(h.text)}</p>`).join('');
      if (box.innerHTML !== html) box.innerHTML = html;
    }
    // Schritte und Fortschritt
    let nr = 0;
    for (const s of SCHRITTE) {
      const sec = $(`[data-step="${s.id}"]`); const imModus = s.modi.includes(mod); const li = $(`.kstep[data-schritt="${s.id}"]`).parentNode;
      sec.hidden = s.id !== schrittId; li.hidden = !imModus;
      if (!imModus) continue;
      const i = nr++; const b = $('.kstep', li); b.classList.toggle('is-aktiv', s.id === schrittId); b.classList.toggle('is-fertig', i < si);
      $('.kstep__n', b).textContent = String(i + 1);
      if (s.id === schrittId) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      const kopf = $('.kstepkopf__nr', sec); if (kopf) kopf.textContent = `Schritt ${i + 1} von ${liste.length}`;
    }
    $('.kfg__fort i').style.transform = `scaleX(${(si + 1) / liste.length})`;
    const letzter = si === liste.length - 1;
    $$('[data-akt="zurueck"]').forEach((b) => { b.hidden = si === 0; });
    $$('[data-akt="weiter"]').forEach((b) => { b.hidden = letzter; });
    $$('.kfg__price [data-akt="anfrage"]').forEach((b) => { b.hidden = !letzter; });
    const wl = $('[data-weiter-label]'); if (wl && !letzter) wl.textContent = `Weiter: ${liste[si + 1].label}`;
    // Preis
    const pe = $('.kfg__price [data-preis]'); const alt = pe.textContent;
    const preisText = pp.ok ? pp.gesamtText : 'Auf Anfrage';
    $$('[data-preis]').forEach((el) => { el.textContent = preisText; });
    const note = pan ? 'Preise für Sandwichpaneele nennen wir im Angebot' : pp.gesperrt ? 'Preisberechnung nur auf europaneel.de' : pp.multi ? 'netto, zzgl. MwSt. · ohne Trennwand- und Verbindungsdetails · Basis 100 mm' : `netto, zzgl. MwSt. · Paneelhülle${art === 'dreh' ? ' und Tür' : ''} · Basis 100 mm`;
    $$('[data-preis-note]').forEach((el) => { el.textContent = note; });
    $$('[data-preis-label]').forEach((el) => { el.textContent = !pp.ok ? 'Preis' : pp.multi ? 'Richtwert Einzelzellen' : 'Richtpreis'; });
    if (alt !== preisText && alt && alt !== '–') { pe.classList.remove('is-neu'); void pe.offsetWidth; pe.classList.add('is-neu'); ansage(pp.ok ? `${pp.multi ? 'Richtwert der Einzelzellen' : 'Richtpreis'} netto ${preisText}` : 'Preis auf Anfrage'); }
    const summeLabel = !pp.ok ? 'Gesamt' : pp.multi ? 'Summe der Einzelzellen netto (Richtwert ohne Trennwand- und Verbindungsdetails)' : 'Richtpreis netto nach bestehender Berechnung, Paneelstärke 100 mm (Positionen mit Preis)';
    const posHtml = pp.positionen.map((p) => `<div class="kpos${p.anfrage ? ' kpos--anfrage' : ''}"><dt>${esc(p.label)}</dt><dd class="tnum">${esc(p.wert)}</dd></div>`).join('')
      + `<div class="kpos kpos--summe"><dt>${summeLabel}</dt><dd class="tnum">${esc(pp.ok ? pp.gesamtText : 'Preis auf Anfrage')}</dd></div>`
      + (pp.ok ? `<div class="kpos kpos--brutto"><dt>inkl. 19 % MwSt.</dt><dd class="tnum">${esc(kern.euro(Math.round(pp.cent * 1.19) / 100))}</dd></div>` : '');
    $$('[data-positionen]').forEach((el) => { if (el.innerHTML !== posHtml) el.innerHTML = posHtml; });
    if (pan || schrittId === 'paneele') renderPl();
    // Zusammenfassung
    if (schrittId === 'abschluss') {
      const gruppen = []; for (const [g, k, v, s] of zusammenfassung(state, kern)) { let e = gruppen.find((x) => x.g === g); if (!e) gruppen.push(e = { g, s, rows: [] }); e.rows.push([k, v]); }
      $('[data-uebersicht]').innerHTML = `<p class="kuebersicht__t">${esc(titel(state, kern))}</p>` + gruppen.map((e) => `<section class="ksum"><header><h3>${esc(e.g)}</h3><button type="button" class="ksum__edit" data-bearbeiten="${e.s}" aria-label="${esc(e.g)} bearbeiten">Bearbeiten</button></header><dl>${e.rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>`).join('');
    }
    if (!pan) { renderAnsicht(); if (szene) szene.update(state, a, aktiv); }
    if (!o.still && pp.ok && !render.preisGemeldet) { render.preisGemeldet = true; track('konfigurator_preis_angezeigt', {}); }
  }

  /* ---------- Paneel-Bestellliste ---------- */
  function renderPl() {
    const box = $('[data-pl]'); const pl = plSummen(state); const body = $('tbody', box);
    if (body.children.length !== pl.pos.length) {
      body.innerHTML = pl.pos.map((p) => `<tr data-pos="${p.i}">
        <th scope="row" data-l="Pos."><span class="tnum">${p.nr}</span></th>
        <td data-l="Typ"><select class="select" name="t" aria-label="Position ${p.nr}: Typ">${PL_TYPEN.map((t) => `<option value="${t.id}">${t.label}</option>`).join('')}</select></td>
        <td data-l="Stärke"><select class="select tnum" name="mm" aria-label="Position ${p.nr}: Stärke">${PL_STAERKEN.map((mm) => `<option value="${mm}">${mm} mm</option>`).join('')}</select></td>
        <td data-l="Länge in m"><input class="input tnum" name="l" type="text" inputmode="decimal" autocomplete="off" aria-label="Position ${p.nr}: Länge in Metern"></td>
        <td data-l="Stück"><input class="input tnum" name="n" type="text" inputmode="numeric" autocomplete="off" aria-label="Position ${p.nr}: Stückzahl"></td>
        <td data-l="Summe lfm" class="kpl__sum tnum" data-lfm></td>
        <td class="kpl__akt"><button type="button" class="kpl__weg" data-akt="pl-weg" aria-label="Position ${p.nr} löschen"><svg class="icon" aria-hidden="true"><use href="${$('[data-ic-trash] use').getAttribute('href')}"></use></svg></button></td></tr>`).join('');
    }
    [...body.children].forEach((tr, i) => {
      const p = pl.pos[i]; const setV = (n, v) => { const el = $(`[name="${n}"]`, tr); if (document.activeElement !== el && el.value !== String(v)) el.value = v; };
      setV('t', p.t); setV('mm', p.mm); setV('l', f2(p.l)); setV('n', p.n);
      $('[data-lfm]', tr).textContent = `${f2(p.lfm)} m`;
      $('.kpl__weg', tr).disabled = pl.pos.length < 2;
    });
    $('[data-pl-stueck]', box).textContent = String(pl.stueck); $('[data-pl-lfm]', box).textContent = `${f2(pl.lfm)} m`;
    $('[data-akt="pl-neu"]').disabled = pl.pos.length >= PL_GRENZEN.maxPos;
  }
  function plEingabe(el, typ) {
    const tr = el.closest('[data-pos]'); if (!tr) return; const i = +tr.dataset.pos; const k = el.name; let v = el.value; let ok = true;
    if (k === 'l') { v = parseMass(v); ok = isFinite(v) && v >= PL_GRENZEN.minL && v <= PL_GRENZEN.maxL; }
    if (k === 'n') { ok = /^\d{1,4}$/.test(String(v).trim()) && +v >= 1; v = parseInt(v, 10); }
    el.classList.toggle('is-invalid', !ok); el.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok) { if (typ === 'change') { el.classList.remove('is-invalid'); el.setAttribute('aria-invalid', 'false'); toast(k === 'l' ? `Bitte eine Länge zwischen ${f2(PL_GRENZEN.minL)} und ${f2(PL_GRENZEN.maxL)} m eingeben.` : 'Bitte eine Stückzahl ab 1 eingeben.', 5000); renderPl(); } return; }
    set({ pl: state.pl.map((p, n) => (n === i ? { ...p, [k]: v } : p)) }, { quelle: el });
  }

  /* ---------- Visualisierung ---------- */
  function pruefeWebgl() { try { const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); } catch (e) { return false; } }
  function renderAnsicht() {
    const p = $('[data-plan]');
    if (ansicht === 'plan' || !p.innerHTML) {
      const html = grundriss(state, kern, { interaktiv: true, aktiv });
      if (p.dataset.h !== html) { p.dataset.h = html; const fok = document.activeElement && document.activeElement.hasAttribute && document.activeElement.hasAttribute('data-griff'); p.innerHTML = html; if (fok) { const g = $('[data-griff]', p); if (g) g.focus(); } }
    }
    const iso = $('[data-iso]'); if (!szene) { const html = isometrie(state, kern, { masse: opt3d.masse }); if (iso.dataset.h !== html) { iso.dataset.h = html; iso.innerHTML = html; } }
  }
  function zeigeAnsicht(v) {
    ansicht = v;
    $$('[data-ansicht]').forEach((b) => { const an = b.dataset.ansicht === v; b.classList.toggle('is-aktiv', an); b.setAttribute('aria-selected', an ? 'true' : 'false'); b.tabIndex = an ? 0 : -1; });
    $('[data-view="3d"]').hidden = v !== '3d'; $('[data-view="plan"]').hidden = v !== 'plan';
    if (v === 'plan') { $('[data-plan]').dataset.h = ''; renderAnsicht(); }
    if (v === '3d' && !szene) lade3d(false); else if (szene) szene.groesse();
    track('konfigurator_ansicht', { ansicht: v });
  }
  $('.kfg__tabs').addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = ansicht === '3d' ? 'plan' : '3d'; zeigeAnsicht(n); $(`[data-ansicht="${n}"]`).focus(); } });
  function markiere3d() {
    $$('[data-kamera]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.kamera === opt3d.kamera ? 'true' : 'false'));
    $$('[data-schalter]').forEach((b) => b.setAttribute('aria-pressed', opt3d[b.dataset.schalter] ? 'true' : 'false'));
  }
  async function lade3d(erzwingen) {
    if (szene || szeneLaedt || modus(state) === 'paneele') return;
    const view = $('[data-view="3d"]');
    const sparsam = navigator.connection && navigator.connection.saveData;
    if (!webglOk) { view.dataset.modus = 'ersatz'; return; }
    if (sparsam && !erzwingen) { view.dataset.modus = 'wartet'; return; }
    szeneLaedt = true; view.dataset.modus = 'laedt';
    try {
      // Die 3D-Bibliothek erst laden, wenn die Seite steht und der Browser Luft hat: Text, Formular und Preis haben Vorrang.
      if (!erzwingen) await new Promise((ok) => { const los = () => (window.requestIdleCallback ? requestIdleCallback(() => ok(), { timeout: 1500 }) : setTimeout(ok, 200)); if (document.readyState === 'complete') los(); else addEventListener('load', los, { once: true }); });
      const mod = await import('./scene3d.js');
      szene = mod.erzeuge($('[data-canvas]'), { reduced, onVerlust: () => { szene = null; view.dataset.modus = 'ersatz'; root.dataset.dreiD = '0'; $('[data-iso]').dataset.h = ''; renderAnsicht(); } });
      szene.update(state, ableiten(state, kern), aktiv); szene.optionen(opt3d); szene.kamera(opt3d.kamera, true);
      view.dataset.modus = '3d'; root.dataset.dreiD = '1';
      track('konfigurator_3d_geladen', {});
    } catch (err) { szene = null; view.dataset.modus = 'ersatz'; if (window.console) console.warn('3D-Ansicht nicht verfügbar, 2D-Darstellung aktiv.', err && err.message); }
    szeneLaedt = false; markiere3d();
  }
  addEventListener('pagehide', () => { if (szene) { szene.entsorgen(); szene = null; } });
  addEventListener('pageshow', (e) => { if (e.persisted && ansicht === '3d' && !szene) lade3d(true); });

  /* ---------- Grundriss: Zelle wählen, Tür verschieben (Maus, Finger, Tastatur) ---------- */
  const planBox = $('[data-plan]'); let zieht = false;
  function posAusPunkt(ev) {
    const svg = $('svg', planBox); if (!svg) return;
    const pt = new DOMPoint(ev.clientX, ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
    const c = ableiten(state, kern).zellen[aktiv]; const w = wand(c.tuerWand, c);
    const u = (pt.x - w.start[0]) * w.d[0] + (pt.y - w.start[1]) * w.d[1];
    setZ({ tuerPos: Math.min(1, Math.max(0, (u - c.rand - c.tw / 2) / Math.max(0.0001, c.frei))) }, { still: true });
  }
  planBox.addEventListener('pointerdown', (e) => {
    if (e.target.closest('[data-griff]')) { zieht = true; e.preventDefault(); planBox.classList.add('is-zieht'); return; }
    const z = e.target.closest('[data-zelle]'); if (z && +z.dataset.zelle !== aktiv) { aktiv = +z.dataset.zelle; render(); }
  });
  addEventListener('pointermove', (e) => { if (zieht) posAusPunkt(e); });
  addEventListener('pointerup', () => { if (zieht) { zieht = false; planBox.classList.remove('is-zieht'); } });
  planBox.addEventListener('keydown', (e) => {
    if (!e.target.closest('[data-griff]')) return;
    const d = { ArrowLeft: -0.05, ArrowDown: -0.05, ArrowRight: 0.05, ArrowUp: 0.05, Home: -1, End: 1 }[e.key]; if (!d) return;
    e.preventDefault(); setZ({ tuerPos: state.zellen[aktiv].tuerPos + d });
  });

  /* ---------- Werkzeuge ---------- */
  let toastT = 0;
  function toast(html, dauer = 6000) { const t = $('[data-toast]'); clearTimeout(toastT); t.innerHTML = html ? `<span>${html}</span><button type="button" data-akt="toast-zu" aria-label="Hinweis schließen">×</button>` : ''; t.hidden = !html; if (html && dauer) toastT = setTimeout(() => { t.hidden = true; }, dauer); }
  function zuruecksetzen() {
    loesche(); state = normalisiere(STANDARD, kern); schrittId = 'einsatz'; aktiv = 0; nrCache = null; for (const k in letzteDreh) delete letzteDreh[k];
    history.replaceState(null, '', location.pathname);
    render(); toast('Konfiguration zurückgesetzt. Der gespeicherte Zwischenstand in diesem Browser wurde gelöscht.'); track('konfigurator_reset', {});
  }
  const link = () => `${location.origin}${location.pathname}#k=${kodiere(state)}`;
  async function linkKopieren(b) {
    const url = link(); let ok = false;
    try { await navigator.clipboard.writeText(url); ok = true; } catch (e) { /* Zwischenablage gesperrt: Link in der Adresszeile bereitstellen */ }
    history.replaceState(null, '', location.pathname + '#k=' + kodiere(state));
    toast(ok ? 'Link kopiert. Er enthält nur die Konfiguration, keine persönlichen Daten und keinen Preis.' : 'Der Link steht jetzt in der Adresszeile Ihres Browsers und kann von dort kopiert werden.');
    track('konfigurator_link', {}); if (b) b.blur();
  }
  let nrCache = null;
  function nummer() { const c = kodiere(state); if (!nrCache || nrCache.c !== c) nrCache = { c, nr: konfigNummer() }; return nrCache.nr; }

  function pdfDaten() {
    const pan = modus(state) === 'paneele'; const pl = plSummen(state);
    return {
      nummer: nummer(), paneele: pan, ueberschrift: pan ? 'Ihre Paneel-Bestellliste' : 'Ihre Kühlzellen-Konfiguration', titel: titel(state, kern),
      zeilen: zusammenfassung(state, kern), preis: preisPositionen(state, kern), hinweise: pruefe(state, kern).filter((h) => h.art === 'warnung').map((h) => h.text),
      tabelle: pan ? { pos: pl.pos.map((p) => ({ ...p, lText: f2(p.l), lfmText: f2(p.lfm) })), stueck: pl.stueck, lfmText: f2(pl.lfm) } : null,
      isoSvg: pan ? '' : isometrie(state, kern, {}), planSvg: pan ? '' : grundriss(state, kern, {}), link: link(), brutto: (c) => kern.euro(Math.round(c * 1.19) / 100),
    };
  }
  async function pdf(b, o = {}) {
    const d = pdfDaten(); if (b) { b.disabled = true; b.setAttribute('aria-busy', 'true'); }
    let erg = null;
    try {
      const mod = await import('./pdf.js');
      if (szene && !d.paneele) { try { d.bild = szene.bild(); } catch (e) { d.bild = null; } }
      erg = await mod.erzeugePdf({ ...d, ...o });
      track('konfigurator_pdf', {}); toast('PDF erstellt. Es wurde nur in Ihrem Browser erzeugt, es wurden keine Daten übertragen.');
    } catch (err) { toast('Das PDF konnte nicht erstellt werden. Bitte nutzen Sie „Drucken“ oder senden Sie die Anfrage direkt.', 9000); if (window.console) console.warn(err); }
    if (b) { b.disabled = false; b.removeAttribute('aria-busy'); }
    return erg;
  }

  /* ---------- Anfrage: bestehende Formular-Infrastruktur, Konfiguration als Felder ---------- */
  // Sonderfall 80 mm im Tiefkühlbereich: ohne Bestätigung keine Anfrage. Führt zum Feld und nennt den Grund.
  function sonderfallOffen() {
    if (!istTk80(state) || state.tk80ok) return false;
    geheZu('masse', false);
    const box = $('input[name="tk80ok"]'); if (box) { box.focus(); box.closest('.ksonder').scrollIntoView({ block: 'center', behavior: 'auto' }); }
    toast('Sonderfall 80 mm im Tiefkühlbereich: Bitte bestätigen Sie „Bitte im Angebot prüfen lassen“ oder wählen Sie eine andere Paneelstärke.', 9000);
    return true;
  }
  function anfrage() {
    if (sonderfallOffen()) return;
    const form = $('#kfgForm'); const pp = preisPositionen(state, kern); const nr = nummer(); const felder = anfrageFelder(state, kern);
    const v = (n, val) => { const el = form.elements[n]; if (el) el.value = val; };
    for (const k in felder) v(k, felder[k]);
    v('Konfigurationsnummer', nr); v('Konfiguration_Link', link()); v('Quelle', 'konfigurator-v2');
    v('_subject', `Neue Konfigurator-Anfrage ${nr} (europaneel.de)`);
    const next = form.elements._next; if (next) next.value = next.value.split('?')[0] + '?k=' + encodeURIComponent(nr);
    $('[data-anfrage-nr]').textContent = nr;
    $('[data-anfrage-kurz]').innerHTML = [['Konfiguration', titel(state, kern)], [!pp.ok ? 'Preis' : pp.multi ? 'Richtwert Einzelzellen netto' : 'Richtpreis netto', pp.ok ? pp.gesamtText : 'Auf Anfrage']].map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join('');
    window.openModal('kfgAnfrage'); track('konfigurator_anfrage_geoeffnet', {});
  }
  const form = $('#kfgForm');
  if (form) form.addEventListener('submit', (e) => { if (!e.defaultPrevented) { try { sessionStorage.setItem('ep_konfig_nr', nummer()); } catch (er) { /* optional */ } } });

  /* ---------- Los ---------- */
  root.classList.add('kfg--bereit');
  render({ still: true });
  zeigeAnsicht('3d');
  if (wiederhergestellt) toast('Ihr letzter Stand wurde aus diesem Browser wiederhergestellt. <button type="button" class="klink" data-akt="reset">Neu beginnen</button>', 9000);
  if (ausLink) toast('Konfiguration aus dem Link geladen.');
  track('konfigurator_start', { quelle: ausLink ? 'link' : wiederhergestellt ? 'gespeichert' : 'neu' });
  // Schnittstelle für automatisierte Tests
  window.EPKonfig = { zustand: () => JSON.parse(JSON.stringify(state)), setze: (p) => set(p), setzeZelle: (i, p) => { aktiv = i; setZ(p); }, schritt: () => schrittId, geheZu: (id) => geheZu(id, false), szene: () => szene, link, preis: () => preisPositionen(state, kern), pdfTest: () => pdf(null, { speichern: false }), aktiv: () => aktiv };
}
