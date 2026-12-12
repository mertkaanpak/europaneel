// 2D-Darstellungen als SVG: Grundriss (Draufsicht, Tür verschiebbar) und isometrische Ansicht
// (vollwertige Ersatzdarstellung, wenn WebGL fehlt, sowie Vorlage für das PDF).
// Unterstützt Anlagen mit mehreren Zellen in einer Reihe. Visualisierung, keine Fertigungszeichnung.
import { ableiten, wand, fmt as f2 } from './state.js';

const r = (n) => Math.round(n * 1000) / 1000;
export const FARBE = { ink: '#16191f', steel: '#5b6570', line: '#c9ced6', rot: '#dd0312', frost: '#1e66a6', frostHell: '#e3eef8', paneel: '#eef0f3', paneel2: '#dfe3e8', paneel3: '#f7f8fa', boden: '#6b4f3a', bodenHell: '#f4efe9' };

/** Türen einer Zelle mit Geometrie (0 oder 1 Eintrag). */
export function tueren(c) {
  if (c.tuerObj.art === 'keine') return [];
  return [{ wand: c.tuerWand, mitte: c.tuerMitte, tw: c.tw, th: c.th, art: c.tuerObj.art, links: c.anschlag === 'l' }];
}

function massKette(x1, y1, x2, y2, text, off, o = {}) {
  // Maßlinie parallel zur Strecke, um off versetzt (Vorzeichen bestimmt die Seite)
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy) || 1; const nx = -dy / len, ny = dx / len;
  const ax = x1 + nx * off, ay = y1 + ny * off, bx = x2 + nx * off, by = y2 + ny * off;
  const t = o.tick || 0.07; const mx = (ax + bx) / 2, my = (ay + by) / 2; const sg = Math.sign(off) || 1;
  const fs = o.fs || 0.2; const vertikal = Math.abs(dy) > Math.abs(dx);
  const tx = mx + nx * sg * (vertikal ? fs * 0.62 : 0) * (o.textInnen ? -1 : 1), ty = my + ny * sg * fs * (vertikal ? 0 : 0.95) * (o.textInnen ? -1 : 1);
  return `<g class="mk" stroke="${o.farbe || FARBE.rot}" stroke-width="${o.sw || 0.018}" fill="none">`
    + `<path d="M${r(x1 + nx * off * 0.2)} ${r(y1 + ny * off * 0.2)}L${r(ax + nx * sg * t)} ${r(ay + ny * sg * t)}M${r(x2 + nx * off * 0.2)} ${r(y2 + ny * off * 0.2)}L${r(bx + nx * sg * t)} ${r(by + ny * sg * t)}" stroke="${FARBE.line}"/>`
    + `<path d="M${r(ax)} ${r(ay)}L${r(bx)} ${r(by)}M${r(ax - nx * t)} ${r(ay - ny * t)}L${r(ax + nx * t)} ${r(ay + ny * t)}M${r(bx - nx * t)} ${r(by - ny * t)}L${r(bx + nx * t)} ${r(by + ny * t)}"/>`
    + `<text x="${r(tx)}" y="${r(ty)}" font-size="${r(fs)}" fill="${FARBE.ink}" stroke="none" font-weight="600" text-anchor="middle" dominant-baseline="middle"${vertikal ? ` transform="rotate(-90 ${r(tx)} ${r(ty)})"` : ''}>${text}</text></g>`;
}

/** Grundriss (Draufsicht). opts.interaktiv: Griff zum Verschieben der Tür der aktiven Zelle (opts.aktiv). */
export function grundriss(s, kern, opts = {}) {
  const a = ableiten(s, kern); const t = a.t; const GL = a.gesL, GB = a.maxB; const gr = Math.max(GL, GB);
  const pad = Math.max(1.55, gr * 0.2); const fs = Math.max(0.17, gr * 0.04);
  const sw = Math.max(0.012, gr * 0.0035);
  const aktiv = Math.min(a.zellen.length - 1, opts.aktiv || 0);
  let g = '', oben = '';
  for (const c of a.zellen) {
    const tk = c.typ === 'tief';
    g += `<g data-zelle="${c.i}"${a.multi && opts.interaktiv ? ' style="cursor:pointer"' : ''}>`
      + `<rect x="${r(c.x0)}" y="${r(c.y0)}" width="${r(c.L)}" height="${r(c.B)}" fill="${FARBE.paneel2}" stroke="${FARBE.ink}" stroke-width="${r(sw)}"/>`
      + `<rect x="${r(c.x0 + t)}" y="${r(c.y0 + t)}" width="${r(Math.max(0.01, c.L - 2 * t))}" height="${r(Math.max(0.01, c.B - 2 * t))}" fill="${tk ? FARBE.frostHell : c.boden ? FARBE.bodenHell : '#fff'}" stroke="${FARBE.steel}" stroke-width="${r(sw * 0.7)}"/>`;
    if (a.multi && opts.interaktiv && c.i === aktiv) g += `<rect x="${r(c.x0 + t)}" y="${r(c.y0 + t)}" width="${r(Math.max(0.01, c.L - 2 * t))}" height="${r(Math.max(0.01, c.B - 2 * t))}" fill="none" stroke="${FARBE.rot}" stroke-width="${r(sw * 1.3)}" stroke-dasharray="${r(sw * 6)} ${r(sw * 4)}"/>`;
    // Beschriftung in der Zelle
    const cx = c.x0 + c.L / 2, cy = c.y0 + c.B / 2;
    const z1 = a.multi ? `${c.name} · ${tk ? 'Tiefkühlen' : 'Kühlen'}` : (tk ? 'Tiefkühlen' : '');
    const z2 = a.paneelGewaehlt ? `innen ca. ${f2(c.innen.L)} × ${f2(c.innen.B)} m` : (a.multi ? `${f2(c.L)} × ${f2(c.B)} m` : '');
    const fz = Math.min(fs * 0.82, (c.L - 2 * t - 0.1) / (Math.max(z1.length, z2.length, 8) * 0.56), (c.B - 2 * t) / 3.2);
    if (z1) g += `<text x="${r(cx)}" y="${r(cy - (z2 ? fz * 0.7 : 0))}" font-size="${r(fz)}" fill="${tk ? FARBE.frost : FARBE.ink}" font-weight="700" text-anchor="middle" dominant-baseline="middle">${z1}</text>`;
    if (z2) g += `<text x="${r(cx)}" y="${r(cy + (z1 ? fz * 0.7 : 0))}" font-size="${r(fz * 0.92)}" fill="${FARBE.steel}" text-anchor="middle" dominant-baseline="middle">${z2}</text>`;
    g += '</g>';
    // Tür
    for (const tr of tueren(c)) {
      const w = wand(tr.wand, c); const [sx, sy] = w.start, [dx, dy] = w.d, [nx, ny] = w.n; const tw = tr.tw;
      const m0 = [sx + dx * tr.mitte, sy + dy * tr.mitte];
      const p1 = [m0[0] - dx * tw / 2, m0[1] - dy * tw / 2], p2 = [m0[0] + dx * tw / 2, m0[1] + dy * tw / 2];
      const q = (p, k) => [p[0] - nx * k, p[1] - ny * k];
      const o1 = q(p1, t), o2 = q(p2, t);
      let d = `<path d="M${r(p1[0])} ${r(p1[1])}L${r(p2[0])} ${r(p2[1])}L${r(o2[0])} ${r(o2[1])}L${r(o1[0])} ${r(o1[1])}Z" fill="#fff" stroke="none"/>`
        + `<path d="M${r(p1[0])} ${r(p1[1])}L${r(o1[0])} ${r(o1[1])}M${r(p2[0])} ${r(p2[1])}L${r(o2[0])} ${r(o2[1])}" stroke="${FARBE.ink}" stroke-width="${r(sw)}"/>`;
      if (tr.art === 'dreh') {
        const band = tr.links ? p1 : p2, frei = tr.links ? p2 : p1;
        const offen = [band[0] + nx * tw, band[1] + ny * tw];
        const kreuz = (frei[0] - band[0]) * (offen[1] - band[1]) - (frei[1] - band[1]) * (offen[0] - band[0]);
        d += `<path d="M${r(frei[0])} ${r(frei[1])}A${r(tw)} ${r(tw)} 0 0 ${kreuz > 0 ? 1 : 0} ${r(offen[0])} ${r(offen[1])}" fill="none" stroke="${FARBE.steel}" stroke-width="${r(sw * 0.8)}" stroke-dasharray="${r(sw * 5)} ${r(sw * 4)}"/>`
          + `<path d="M${r(band[0])} ${r(band[1])}L${r(offen[0])} ${r(offen[1])}" stroke="${FARBE.rot}" stroke-width="${r(sw * 2.6)}" stroke-linecap="round"/>`
          + `<circle cx="${r(band[0])}" cy="${r(band[1])}" r="${r(sw * 2.6)}" fill="${FARBE.ink}"/>`;
      } else {
        const k = sw * 3.2; const richt = tr.links ? -1 : 1;
        const a1 = [p1[0] + nx * k, p1[1] + ny * k], a2 = [p2[0] + nx * k, p2[1] + ny * k];
        const b1 = [a1[0] + dx * tw * richt, a1[1] + dy * tw * richt], b2 = [a2[0] + dx * tw * richt, a2[1] + dy * tw * richt];
        const pm = [(a1[0] + a2[0]) / 2 + nx * k * 2.4, (a1[1] + a2[1]) / 2 + ny * k * 2.4];
        d += `<path d="M${r(b1[0])} ${r(b1[1])}L${r(b2[0])} ${r(b2[1])}" stroke="${FARBE.steel}" stroke-width="${r(sw * 2.2)}" stroke-dasharray="${r(sw * 5)} ${r(sw * 4)}"/>`
          + `<path d="M${r(a1[0])} ${r(a1[1])}L${r(a2[0])} ${r(a2[1])}" stroke="${FARBE.rot}" stroke-width="${r(sw * 2.6)}" stroke-linecap="round"/>`
          + `<path d="M${r(pm[0] - dx * tw * 0.3 * richt)} ${r(pm[1] - dy * tw * 0.3 * richt)}L${r(pm[0] + dx * tw * 0.3 * richt)} ${r(pm[1] + dy * tw * 0.3 * richt)}" stroke="${FARBE.steel}" stroke-width="${r(sw)}" marker-end="url(#pf)"/>`;
      }
      if (c.passtBreite && !c.zurNachbarzelle) { // Abstand der Türkante von der linken Ecke (von außen gesehen)
        const abst = tr.mitte - tw / 2;
        if (abst > 0.3) d += massKette(sx, sy, p1[0], p1[1], f2(abst), pad * 0.2 * orient(w), { fs: fs * 0.7, sw: sw * 0.8, tick: fs * 0.2, farbe: FARBE.steel });
      }
      if (opts.interaktiv && c.i === aktiv) {
        const hc = [m0[0] - nx * t / 2, m0[1] - ny * t / 2];
        d += `<g data-griff tabindex="0" role="slider" aria-label="Türposition auf der Wand verschieben" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(c.tuerPos * 100)}" aria-valuetext="Türmitte ${f2(tr.mitte)} m von links" style="cursor:grab">`
          + `<circle cx="${r(hc[0])}" cy="${r(hc[1])}" r="${r(Math.max(0.32, pad * 0.26))}" fill="transparent"/>`
          + `<circle class="griff" cx="${r(hc[0])}" cy="${r(hc[1])}" r="${r(Math.max(0.09, fs * 0.5))}" fill="#fff" stroke="${FARBE.rot}" stroke-width="${r(sw * 1.6)}"/>`
          + `<path d="M${r(hc[0] - dx * fs * 0.22)} ${r(hc[1] - dy * fs * 0.22)}L${r(hc[0] + dx * fs * 0.22)} ${r(hc[1] + dy * fs * 0.22)}" stroke="${FARBE.rot}" stroke-width="${r(sw * 1.4)}" stroke-linecap="round"/></g>`;
      }
      oben += d;
    }
  }
  g += oben;
  // Außenmaße: Längen an der Rückseite (oben), außer dort sitzt eine Tür und vorne keine; Breiten links und rechts
  const alle = a.zellen.flatMap((c) => tueren(c).map((x) => x.wand));
  const unten = alle.includes('h') && !alle.includes('v');
  const o1 = pad * 0.42; const mo = { fs: fs * (a.multi ? 0.86 : 1), sw, tick: fs * 0.28 };
  for (const c of a.zellen) g += unten ? massKette(c.x0, GB, c.x0 + c.L, GB, `${f2(c.L)} m`, o1, mo) : massKette(c.x0, 0, c.x0 + c.L, 0, `${f2(c.L)} m`, -o1, mo);
  if (a.multi) g += unten ? massKette(0, GB, GL, GB, `gesamt ${f2(GL)} m`, o1 * 1.85, mo) : massKette(0, 0, GL, 0, `gesamt ${f2(GL)} m`, -o1 * 1.85, mo);
  const c0 = a.zellen[0], cn = a.zellen[a.zellen.length - 1];
  const linksFrei = !(tueren(c0)[0] && tueren(c0)[0].wand === 'l');
  if (linksFrei) g += massKette(0, c0.y0, 0, GB, `${f2(c0.B)} m`, o1, mo);
  const rechtsFrei = !(tueren(cn)[0] && tueren(cn)[0].wand === 'r');
  if (rechtsFrei && (!linksFrei || cn.B !== c0.B)) g += massKette(GL, cn.y0, GL, GB, `${f2(cn.B)} m`, -o1, mo);
  const lbl = (x, y, tx) => `<text x="${r(x)}" y="${r(y)}" font-size="${r(fs * 0.6)}" fill="${FARBE.steel}" text-anchor="middle" dominant-baseline="middle" letter-spacing=".06em">${tx}</text>`;
  g += unten ? lbl(GL / 2, -pad * 0.6, 'HINTEN') : lbl(GL / 2, GB + pad * 0.88, 'VORNE');
  const label = a.multi ? `Grundriss der Anlage mit ${a.zellen.length} Zellen, gesamt ${f2(GL)} mal ${f2(GB)} Meter` : `Grundriss der ${c0.titel} ${f2(c0.L)} mal ${f2(c0.B)} Meter${c0.tuerObj.art === 'keine' ? '' : ', ' + c0.tuerObj.kurz}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r(-pad)} ${r(-pad)} ${r(GL + 2 * pad)} ${r(GB + 2 * pad)}" class="plan" role="${opts.interaktiv ? 'group' : 'img'}" aria-label="${label}" font-family="Inter, Arial, sans-serif">`
    + `<defs><marker id="pf" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" fill="${FARBE.steel}"/></marker></defs>${g}</svg>`;
}
// Seite, auf der die Maßkette "außen" liegt: Normale der Maßkette (−dy, dx) soll in Richtung der Wandnormale zeigen
function orient(w) { const [dx, dy] = w.d, [nx, ny] = w.n; return (-dy * nx + dx * ny) >= 0 ? 1 : -1; }

/** Isometrische Ansicht (Ersatzdarstellung ohne WebGL und Vorschaubild für das PDF). */
export function isometrie(s, kern, opts = {}) {
  const a = ableiten(s, kern); const t = a.t; const GL = a.gesL, GB = a.maxB, GH = a.maxH;
  const co = Math.cos(Math.PI / 6), sn = 0.5;
  // Welt: x Länge (rechts), y Höhe, z Tiefe (0 = hinten, GB = vorne). Blick von vorne rechts oben.
  const pr = (x, y, z) => [(x + (GB - z)) * co, (x - (GB - z)) * -sn - y];
  const pts = (arr) => arr.map((p) => { const q = pr(...p); return `${r(q[0])},${r(q[1])}`; }).join(' ');
  const poly = (arr, fill, extra = '') => `<polygon points="${pts(arr)}" fill="${fill}" stroke="${FARBE.ink}" stroke-width="0.02" stroke-linejoin="round" ${extra}/>`;
  const line = (p, q, col = FARBE.line, w = 0.012, dash = '') => { const A = pr(...p), B = pr(...q); return `<line x1="${r(A[0])}" y1="${r(A[1])}" x2="${r(B[0])}" y2="${r(B[1])}" stroke="${col}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`; };
  const fugen = (len) => { const n = Math.max(1, Math.round(len / 1.1)); return Array.from({ length: n - 1 }, (_, i) => (i + 1) * len / n); };
  let g = `<polygon points="${pts([[-0.25, 0, GB + 0.25], [GL + 0.25, 0, GB + 0.25], [GL + 0.25, 0, -0.25], [-0.25, 0, -0.25]])}" fill="#e9ebef"/>`;
  for (const c of a.zellen) { // von links nach rechts: die rechte Zelle liegt näher am Betrachter
    const x0 = c.x0, x1 = c.x0 + c.L, z0 = GB - c.B, z1 = GB, H = c.H; const tk = c.typ === 'tief';
    g += poly([[x0, 0, z1], [x1, 0, z1], [x1, H, z1], [x0, H, z1]], FARBE.paneel3);
    g += poly([[x1, 0, z1], [x1, 0, z0], [x1, H, z0], [x1, H, z1]], FARBE.paneel2);
    g += poly([[x0, H, z1], [x1, H, z1], [x1, H, z0], [x0, H, z0]], tk ? '#f1f6fb' : '#fff');
    for (const x of fugen(c.L)) g += line([x0 + x, 0, z1], [x0 + x, H, z1]) + line([x0 + x, H, z1], [x0 + x, H, z0]);
    for (const z of fugen(c.B)) g += line([x1, 0, z0 + z], [x1, H, z0 + z]);
    if (c.boden) g += line([x0, t, z1], [x1, t, z1], FARBE.boden, 0.03) + line([x1, t, z1], [x1, t, z0], FARBE.boden, 0.03);
    if (tk) g += line([x0, H, z1], [x1, H, z1], FARBE.frost, 0.04) + line([x1, H, z1], [x1, H, z0], FARBE.frost, 0.04);
    for (const tr of tueren(c)) {
      const y0 = c.boden ? t : 0; const th = Math.min(tr.th, H - y0 - 0.05); const tw = tr.tw; const u0 = tr.mitte - tw / 2;
      let q;
      if (tr.wand === 'v') q = (u, y) => [x0 + u0 + u, y, z1];
      else if (tr.wand === 'r') q = (u, y) => [x1, y, z1 - (u0 + u)];
      else if (tr.wand === 'h') q = (u, y) => [x1 - (u0 + u), y, z0];
      else q = (u, y) => [x0, y, z0 + u0 + u];
      const sichtbar = tr.wand === 'v' || (tr.wand === 'r' && c.i === a.zellen.length - 1);
      const rahmen = [q(0, y0), q(tw, y0), q(tw, y0 + th), q(0, y0 + th)];
      if (!sichtbar) { g += `<polygon points="${pts(rahmen)}" fill="none" stroke="${FARBE.steel}" stroke-width="0.02" stroke-dasharray="0.08 0.06"/>`; continue; }
      g += poly(rahmen, '#fbfbfc');
      const e = 0.06; g += `<polygon points="${pts([q(e, y0 + e), q(tw - e, y0 + e), q(tw - e, y0 + th - e), q(e, y0 + th - e)])}" fill="none" stroke="${FARBE.line}" stroke-width="0.015"/>`;
      const gx = tr.links ? tw - 0.14 : 0.14; g += line(q(gx, y0 + th * 0.42), q(gx, y0 + th * 0.58), FARBE.rot, 0.045);
      if (tr.art === 'schiebe') g += line(q(-tw * 0.15, y0 + th + 0.08), q(tw * 1.15, y0 + th + 0.08), FARBE.steel, 0.04);
    }
  }
  const gr = Math.max(GL, GB, GH); const fs = Math.max(0.16, gr * 0.045);
  const mk = (p, q, txt, off) => { const A = pr(...p), B = pr(...q); return massKette(A[0], A[1], B[0], B[1], txt, off, { fs, sw: 0.02, tick: fs * 0.3 }); };
  if (opts.masse !== false) {
    for (const c of a.zellen) g += mk([c.x0, 0, GB], [c.x0 + c.L, 0, GB], `${a.multi ? '' : 'L '}${f2(c.L)} m`, fs * 2.1);
    const cn = a.zellen[a.zellen.length - 1], c0 = a.zellen[0];
    g += mk([GL, 0, GB], [GL, 0, GB - cn.B], `B ${f2(cn.B)} m`, fs * 2.1) + mk([0, c0.H, GB], [0, 0, GB], `H ${f2(c0.H)} m`, fs * 2.1);
  }
  const xs = [pr(0, 0, GB), pr(GL, 0, 0), pr(0, GH, GB), pr(GL, GH, 0), pr(0, GH, 0), pr(GL, 0, GB)];
  const minX = Math.min(...xs.map((p) => p[0])) - fs * 4.2, maxX = Math.max(...xs.map((p) => p[0])) + fs * 3.4;
  const minY = Math.min(...xs.map((p) => p[1])) - fs * 2, maxY = Math.max(...xs.map((p) => p[1])) + fs * 4.4;
  const label = a.multi ? `Schematische Ansicht der Anlage mit ${a.zellen.length} Zellen, gesamt ${f2(GL)} × ${f2(GB)} × ${f2(GH)} Meter` : `Schematische Ansicht der ${a.zellen[0].titel} ${f2(GL)} × ${f2(GB)} × ${f2(GH)} Meter`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r(minX)} ${r(minY)} ${r(maxX - minX)} ${r(maxY - minY)}" class="iso" role="img" aria-label="${label}" font-family="Inter, Arial, sans-serif">${g}</svg>`;
}
