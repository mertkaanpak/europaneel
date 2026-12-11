// Danke-Seite (Formular-Weiterleitung) und 404-Seite – beide noindex.
import { icon, btn, related } from '../lib.mjs';
import { SITE, CTA } from '../site.config.mjs';

// Zeigt die Konfigurationsnummer aus der Rücksprungadresse (?k=EP-JJMMTT-XXXXX) oder aus dem Sitzungsspeicher an.
// Es wird nur das feste Nummernformat akzeptiert und als Text gesetzt (kein HTML aus der Adresse).
const dankeClient = function () {
  var nr = '', m = /[?&]k=([^&#]+)/.exec(location.search);
  try { if (m) nr = decodeURIComponent(m[1]); } catch (e) { nr = ''; }
  try { if (!nr) nr = sessionStorage.getItem('ep_konfig_nr') || ''; } catch (e) { /* optional */ }
  if (!/^EP-[0-9]{6}-[A-HJ-NP-Z2-9]{5}$/.test(nr)) return;
  var box = document.querySelector('[data-danke-nr]'); if (!box) return;
  box.querySelector('[data-danke-code]').textContent = nr; box.hidden = false;
  var st = box.querySelector('[data-danke-status]'), b = box.querySelector('[data-danke-copy]');
  if (!navigator.clipboard) { b.hidden = true; return; }
  b.addEventListener('click', function () { navigator.clipboard.writeText(nr).then(function () { st.textContent = 'Nummer kopiert.'; }, function () { st.textContent = 'Kopieren nicht möglich, bitte notieren.'; }); });
};

export default [
  {
    path: '/danke.html', title: 'Vielen Dank für Ihre Anfrage | Europaneel', description: 'Ihre Anfrage ist bei der Europaneel GmbH eingegangen.',
    robots: 'noindex', sitemap: false, updated: '2026-12-11',
    render: () => `<section class="sec blueprint danke"><div class="container container--narrow">
  <p class="eyebrow">Anfrage eingegangen</p>
  <h1>Vielen Dank. Ihre Anfrage ist bei uns.</h1>
  <div class="danke__nr" data-danke-nr hidden><p class="danke__label">${icon('clipboard-check')}Ihre Konfigurationsnummer</p><p class="danke__code tnum"><b data-danke-code></b><button type="button" class="btn btn--outline btn--sm" data-danke-copy>${icon('copy')}<span>Kopieren</span></button></p><p class="danke__hint">Bitte nennen Sie diese Nummer bei Rückfragen am Telefon oder per E-Mail. So finden wir Ihre Konfiguration sofort. <span data-danke-status role="status"></span></p></div>
  <p class="lead mt-s">Wir prüfen Ihre Angaben und melden uns persönlich bei Ihnen. Für ein schriftliches Angebot stimmen wir offene Punkte wie Maße, Temperatur oder Montage direkt mit Ihnen ab.</p>
  <ol class="points mt-l">
    <li><div><h2 class="h3">Sichtung Ihrer Anfrage</h2><p>Wir sehen uns Konfiguration, Maße und Wünsche an.</p></div></li>
    <li><div><h2 class="h3">Rückmeldung</h2><p>Wir melden uns per Telefon oder E-Mail – bei Bedarf vereinbaren wir ein Aufmaß vor Ort.</p></div></li>
    <li><div><h2 class="h3">Schriftliches Angebot</h2><p>Sie erhalten ein Angebot mit allen Positionen.</p></div></li>
  </ol>
  <div class="btn-row mt-l">${btn('Zur Startseite', '/', { variant: 'dark', icon: false })}${btn('Ratgeber lesen', '/ratgeber/', { variant: 'outline', icon: false })}<a class="tel-line" href="${SITE.phone.href}">${icon('phone')}Eilig? ${SITE.phone.display}</a></div>
</div></section>
<script>(${dankeClient.toString()})();</script>`,
  },
  {
    path: '/404.html', title: 'Seite nicht gefunden | Europaneel', description: 'Die angeforderte Seite existiert nicht oder ist umgezogen.',
    robots: 'noindex', sitemap: false, updated: '2026-10-05',
    render: () => `<section class="sec blueprint e404"><div class="container">
  <p class="code" aria-hidden="true">404</p>
  <h1>Diese Seite gibt es nicht (mehr).</h1>
  <p class="lead mt-s measure">Vielleicht ist die Seite umgezogen oder der Link enthält einen Tippfehler. Hier geht es weiter:</p>
  <div class="btn-row mt-m">${btn('Zur Startseite', '/', { variant: 'dark', icon: false })}${btn(CTA.primary.label, CTA.primary.href)}</div>
  <div class="mt-xl">${related([
    { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß' },
    { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlhaustüren ab Lager' },
    { href: '/kontakt.html', tag: 'Kontakt', title: 'Projekt anfragen' },
    { href: '/tiefkuehlzellen/', tag: 'Lösungen', title: 'Tiefkühlzellen' },
    { href: '/branchen/', tag: 'Branchen', title: 'Kühlräume nach Branche' },
    { href: '/ratgeber/', tag: 'Ratgeber', title: 'Fachwissen zu Kühlzellen' },
  ], 'Beliebte Seiten')}</div>
  <p class="mt-l"><a class="tel-line" href="${SITE.phone.href}">${icon('phone')}Lieber direkt fragen? ${SITE.phone.display}</a></p>
</div></section>`,
  },
];
