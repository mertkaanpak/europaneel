// Planungshilfen – Oberfläche. (c) Europaneel GmbH
// Liest die Formulare [data-tool], rechnet mit logik.js und zeigt das Ergebnis mit ansicht.js. Keine Preise,
// keine Übertragung: Alles läuft im Browser, es wird nichts gespeichert und nichts gesendet.
import { groesse, paneel, huelle, stromkosten, kaelte } from './logik.js';
import { ergebnisGroesse, ergebnisPaneel, ergebnisHuelle, ergebnisStrom, ergebnisKaelte } from './ansicht.js';

const WERKZEUGE = {
  groesse: (e) => ergebnisGroesse(groesse(e)),
  paneel: (e) => ergebnisPaneel(paneel(e)),
  huelle: (e) => ergebnisHuelle(huelle(e)),
  strom: (e) => { const r = stromkosten(e); r.leer = String(e.kw || '').trim() === '' || String(e.stunden || '').trim() === ''; return ergebnisStrom(r); },
  kaelte: (e) => ergebnisKaelte(kaelte(e)),
};
const RECHNER = { groesse, paneel, huelle, strom: stromkosten, kaelte };

function starte(form) {
  const art = form.getAttribute('data-tool'); const zeige = WERKZEUGE[art]; if (!zeige) return;
  const aus = document.getElementById(form.getAttribute('data-ziel')); if (!aus) return;
  const beruehrt = new Set(); let gemeldet = false;
  const lies = () => { const e = {}; new FormData(form).forEach((v, k) => { e[k] = v; }); return e; };
  function rechne() {
    const e = lies();
    // Umschalter (z. B. Regale/Paletten): nur die passende Feldgruppe zeigen
    form.querySelectorAll('[data-wenn]').forEach((g) => { const [k, v] = g.getAttribute('data-wenn').split('='); g.hidden = e[k] !== v; });
    const r = RECHNER[art](e); const fehler = r.fehler || [];
    form.querySelectorAll('[data-feld]').forEach((f) => {
      const name = f.getAttribute('data-feld'); const input = f.querySelector('input:not([type=radio]),select'); if (!input) return; // Auswahlfragen werden nicht als fehlerhaft markiert, solange sie offen sind
      const leer = String(input.value).trim() === '';
      const falsch = fehler.includes(name) && (!leer || beruehrt.has(name)) && !f.closest('[hidden]');
      f.classList.toggle('is-invalid', falsch); if (input) { if (falsch) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid'); }
    });
    const html = zeige(e);
    if (aus.dataset.h !== html) { aus.dataset.h = html; aus.innerHTML = html; }
  }
  form.addEventListener('input', () => { rechne(); if (!gemeldet) { gemeldet = true; try { if (window.epTrack) window.epTrack('planungshilfe_genutzt', { werkzeug: art }); } catch (err) { /* Messung ist optional */ } } });
  // Annahmewerte (z. B. U-Wert): folgen einer Auswahl, solange der Besucher keinen eigenen Wert eingetragen hat
  function standards(ev) {
    const quelle = ev.target && ev.target.name; if (!quelle) return;
    form.querySelectorAll(`[data-standard-von="${quelle}"]`).forEach((el) => {
      let map; try { map = JSON.parse(el.getAttribute('data-standard')); } catch (err) { return; }
      const v = el.value.trim(); if (v === '' || Object.values(map).includes(v)) { el.value = map[ev.target.value] || v; }
    });
  }
  form.addEventListener('change', (ev) => { standards(ev); rechne(); });
  form.addEventListener('focusout', (ev) => { const f = ev.target.closest && ev.target.closest('[data-feld]'); if (f) { beruehrt.add(f.getAttribute('data-feld')); rechne(); } });
  form.addEventListener('submit', (ev) => { ev.preventDefault(); form.querySelectorAll('[data-feld]').forEach((f) => beruehrt.add(f.getAttribute('data-feld'))); rechne(); aus.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
  form.addEventListener('reset', () => { beruehrt.clear(); setTimeout(rechne, 0); });
  rechne();
  form.setAttribute('data-bereit', '1');
}
document.querySelectorAll('form[data-tool]').forEach(starte);
