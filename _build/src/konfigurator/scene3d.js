// Echtzeit-3D-Ansicht der Kühlzelle bzw. der mehrzelligen Anlage (three.js, lokal gebündelt, wird nur bei Bedarf geladen).
// Visualisierung, keine Fertigungszeichnung: Fugenbild, Zargen und Aggregate sind schematisch.
// Rendering nur bei Änderung (kein Dauer-Loop), Ressourcen werden beim Neuaufbau und Verlassen freigegeben.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Group, Mesh, BoxGeometry, PlaneGeometry, CircleGeometry, CylinderGeometry,
  MeshStandardMaterial, MeshBasicMaterial, ShadowMaterial, LineBasicMaterial, LineSegments, BufferGeometry, Float32BufferAttribute,
  EdgesGeometry, HemisphereLight, DirectionalLight, PointLight, Vector3, CanvasTexture, Sprite, SpriteMaterial, SRGBColorSpace,
  PCFSoftShadowMap, DoubleSide, LinearFilter,
} from 'three';
import { wand, fmt as f2 } from './state.js';
import { tueren } from './plan2d.js';

const FRONT = { v: 0, r: Math.PI / 2, h: Math.PI, l: -Math.PI / 2 };          // frontal auf die Türwand
const WINKEL = { v: 0.6, r: 1.05, h: Math.PI + 0.6, l: -1.05 };               // Kamerawinkel, damit die Türwand sichtbar ist

export function erzeuge(host, cfg = {}) {
  const mobil = matchMedia('(max-width: 767px)').matches || matchMedia('(pointer: coarse)').matches;
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'default', preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobil ? 1.5 : 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.setClearColor(0x000000, 0);
  const canvas = renderer.domElement;
  canvas.setAttribute('role', 'img'); canvas.setAttribute('tabindex', '0'); canvas.className = 'k3d';
  canvas.setAttribute('aria-label', '3D-Ansicht der Konfiguration. Mit den Pfeiltasten drehen, mit Plus und Minus zoomen.');
  host.appendChild(canvas);

  const scene = new Scene();
  const camera = new PerspectiveCamera(36, 1, 0.05, 600);
  const hemi = new HemisphereLight(0xffffff, 0xcfd5dc, 1.55);
  const sonne = new DirectionalLight(0xffffff, 2.1);
  sonne.castShadow = true; sonne.shadow.mapSize.set(mobil ? 1024 : 2048, mobil ? 1024 : 2048); sonne.shadow.bias = -0.0004; sonne.shadow.normalBias = 0.02; sonne.shadow.radius = 5;
  const fuell = new DirectionalLight(0xdfe8f5, 0.55);
  const innenLicht = new PointLight(0xffffff, 0, 0, 1.6);
  scene.add(hemi, sonne, sonne.target, fuell, innenLicht);
  const bodenFlaeche = new Mesh(new CircleGeometry(1, 64), new ShadowMaterial({ opacity: 0.2 }));
  bodenFlaeche.rotation.x = -Math.PI / 2; bodenFlaeche.receiveShadow = true; scene.add(bodenFlaeche);
  const teller = new Mesh(new CircleGeometry(1, 64), new MeshBasicMaterial({ color: 0xe7eaee, transparent: true, opacity: 0.9 }));
  teller.rotation.x = -Math.PI / 2; teller.position.y = -0.004; scene.add(teller);

  const anlage = new Group(); scene.add(anlage);
  let S = null, A = null, aktiv = 0, opt = { masse: true, transparent: false, schnitt: false, explosion: false, tuerOffen: false, kamera: 'iso' };
  let teile = [], tuerObj = [], massObj = null, entsorgt = false, raf = 0;
  const anim = { tuer: 0, expl: 0 };
  const cam = { theta: 0.6, phi: 1.08, radius: 8, ziel: new Vector3(0, 1, 0) };
  const soll = { theta: 0.6, phi: 1.08, radius: 8, ziel: new Vector3(0, 1, 0) };
  let innen = false, letzteWand = null, letzterSchluessel = '', ersterAufbau = true;
  const az = () => A.zellen[Math.min(aktiv, A.zellen.length - 1)];
  const W = (px, pz) => [px - A.gesL / 2, pz - A.maxB / 2]; // Grundriss → Welt

  /* ---------- Materialien ---------- */
  const M = {};
  function materialien() {
    for (const k in M) M[k].dispose();
    const tr = opt.transparent && !innen;
    const blech = (farbe) => new MeshStandardMaterial({ color: farbe, roughness: 0.52, metalness: 0.08, transparent: tr, opacity: tr ? 0.22 : 1, depthWrite: !tr, side: tr ? DoubleSide : undefined });
    M.wand = blech(0xf3f4f6); M.decke = blech(0xfafbfc);
    M.kern = new MeshStandardMaterial({ color: 0xe9d9a4, roughness: 0.9, transparent: tr, opacity: tr ? 0.35 : 1, depthWrite: !tr });
    M.siebdruck = new MeshStandardMaterial({ color: 0x4f3d2e, roughness: 0.82, metalness: 0.02 });
    M.tuer = new MeshStandardMaterial({ color: 0xf8f9fa, roughness: 0.4, metalness: 0.15 });
    M.zarge = new MeshStandardMaterial({ color: 0xb9c0c8, roughness: 0.35, metalness: 0.7 });
    M.griff = new MeshStandardMaterial({ color: 0x20242c, roughness: 0.45, metalness: 0.4 });
    M.geraet = new MeshStandardMaterial({ color: 0x8d96a1, roughness: 0.5, metalness: 0.45 });
    M.dunkel = new MeshStandardMaterial({ color: 0x2b303a, roughness: 0.6, metalness: 0.3 });
    M.tk = new MeshBasicMaterial({ color: 0x1e66a6, transparent: true, opacity: 0.16, depthWrite: false });
    M.kante = new LineBasicMaterial({ color: 0x8a929e, transparent: true, opacity: tr ? 0.9 : 0.55 });
    M.fuge = new LineBasicMaterial({ color: 0x9aa3ad, transparent: true, opacity: 0.5 });
    M.mass = new LineBasicMaterial({ color: 0xdd0312, depthTest: false, transparent: true });
    M.rohr = new LineBasicMaterial({ color: 0xb87333 });
  }

  function leeren(g) {
    g.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material && !Array.isArray(o.material) && o.material.map && o.material.map.isTexture) { o.material.map.dispose(); o.material.dispose(); } });
    g.clear();
  }
  function quader(g, w, h, d, x, y, z, mat, o = {}) {
    if (w <= 0.0005 || h <= 0.0005 || d <= 0.0005) return null;
    const geo = new BoxGeometry(w, h, d); const me = new Mesh(geo, mat);
    me.position.set(x, y, z); me.castShadow = o.schatten !== false; me.receiveShadow = true; g.add(me);
    if (o.kanten !== false) { const e = new LineSegments(new EdgesGeometry(geo), M.kante); e.position.copy(me.position); g.add(e); }
    return me;
  }
  function linien(g, pkt, mat) { const geo = new BufferGeometry(); geo.setAttribute('position', new Float32BufferAttribute(pkt, 3)); const l = new LineSegments(geo, mat); g.add(l); return l; }
  function schild(text, groesse, farbe = '#dd0312') {
    const c = document.createElement('canvas'); const x = c.getContext('2d'); const fs = 56; x.font = `700 ${fs}px Inter, Arial, sans-serif`;
    const w = Math.ceil(x.measureText(text).width) + 44; c.width = w; c.height = 84;
    x.font = `700 ${fs}px Inter, Arial, sans-serif`; x.fillStyle = '#ffffff'; x.strokeStyle = farbe; x.lineWidth = 4;
    const r = 14; x.beginPath(); x.moveTo(r, 2); x.arcTo(w - 2, 2, w - 2, 82, r); x.arcTo(w - 2, 82, 2, 82, r); x.arcTo(2, 82, 2, 2, r); x.arcTo(2, 2, w - 2, 2, r); x.closePath(); x.fill(); x.stroke();
    x.fillStyle = '#16191f'; x.textBaseline = 'middle'; x.textAlign = 'center'; x.fillText(text, w / 2, 45);
    const tex = new CanvasTexture(c); tex.colorSpace = SRGBColorSpace; tex.minFilter = LinearFilter; tex.generateMipmaps = false;
    const s = new Sprite(new SpriteMaterial({ map: tex, depthTest: false, transparent: true })); s.scale.set(groesse * w / 84, groesse, 1); s.renderOrder = 20; return s;
  }
  const fugen = (len) => { const n = Math.max(1, Math.round(len / 1.1)); return Array.from({ length: n - 1 }, (_, i) => (i + 1) * len / n); };

  /* ---------- Aufbau der Anlage ---------- */
  function baue() {
    leeren(anlage); teile = []; tuerObj = []; massObj = null;
    materialien();
    const t = A.t, GL = A.gesL, GB = A.maxB, GH = A.maxH;
    for (const c of A.zellen) baueZelle(c, t);
    baueMasse();
    const rad = Math.max(GL, GB) * 0.95 + 1.6; bodenFlaeche.scale.setScalar(rad * 1.5); teller.scale.setScalar(rad);
    sonne.position.set(GL * 0.9 + 3, GH + 5.5, GB * 0.9 + 4.5); sonne.target.position.set(0, 0, 0);
    const k = Math.max(GL, GB, GH) * 1.5 + 2; const sc = sonne.shadow.camera; sc.left = -k; sc.right = k; sc.top = k; sc.bottom = -k; sc.near = 0.5; sc.far = k * 6; sc.updateProjectionMatrix();
    fuell.position.set(-GL - 3, GH + 2, -GB - 2);
    const c = az(); const [ix, iz] = W(c.x0 + c.L / 2, c.y0 + c.B / 2);
    innenLicht.position.set(ix, Math.max(1, c.H - t - 0.25), iz); innenLicht.intensity = innen ? 5 + c.L * c.B * 0.5 : 0;
    wendeAnimationAn();
  }

  function baueZelle(c, t) {
    const H = c.H; const multi = A.multi;
    const schnittH = opt.schnitt ? Math.min(H - t, 1.15) : null;       // waagerechter Schnitt auf 1,15 m
    const yBoden = c.boden ? t : 0, yOben = schnittH ?? (H - t);       // Wände stehen auf dem Boden und tragen die Decke
    const seit = multi ? (c.x0 + c.L / 2 - A.gesL / 2) * 0.45 : 0;     // Explosion: Zellen rücken auseinander
    const teil = (vx, vy, vz) => { const g = new Group(); g.userData.v = new Vector3(vx + seit, vy, vz); anlage.add(g); teile.push(g); return g; };
    const tl = tueren(c);
    for (const id of ['v', 'r', 'h', 'l']) {
      const w = wand(id, c); const [dx, dz] = w.d, [nx, nz] = w.n; const laengs = dx !== 0;
      const g = teil(nx, 0, nz);
      const u0 = laengs ? 0 : t, u1 = laengs ? w.len : w.len - t;     // Längswände laufen durch, Stirnwände stehen dazwischen
      const mats = laengs ? [M.kern, M.kern, M.kern, M.kern, M.wand, M.wand] : [M.wand, M.wand, M.kern, M.kern, M.kern, M.kern];
      const stueck = (a0, a1, y0, y1) => {
        if (a1 - a0 < 0.001 || y1 - y0 < 0.001) return;
        const um = (a0 + a1) / 2; const [cx, cz] = W(w.start[0] + dx * um - nx * t / 2, w.start[1] + dz * um - nz * t / 2);
        quader(g, laengs ? a1 - a0 : t, y1 - y0, laengs ? t : a1 - a0, cx, (y0 + y1) / 2, cz, mats);
      };
      const hier = tl.filter((x) => x.wand === id);
      let pos = u0;
      for (const tr of hier) {
        const th = Math.min(tr.th, Math.max(0.3, H - t - yBoden - 0.04));
        const a0 = Math.max(u0, tr.mitte - tr.tw / 2), a1 = Math.min(u1, tr.mitte + tr.tw / 2);
        stueck(pos, a0, yBoden, yOben);
        stueck(a0, a1, Math.min(yOben, yBoden + th), yOben); // Sturz
        pos = a1;
        baueTuer(g, w, tr, th, yBoden, schnittH);
      }
      stueck(pos, u1, yBoden, yOben);
      const pk = []; // Paneelfugen außen (symbolisch)
      for (const u of fugen(w.len)) {
        if (hier.some((tr) => Math.abs(u - tr.mitte) < tr.tw / 2 + 0.02)) continue;
        const [x, z] = W(w.start[0] + dx * u + nx * 0.003, w.start[1] + dz * u + nz * 0.003); pk.push(x, yBoden, z, x, yOben, z);
      }
      if (pk.length) linien(g, pk, M.fuge);
    }
    const [mx, mz] = W(c.x0 + c.L / 2, c.y0 + c.B / 2);
    if (!opt.schnitt) { // Decke
      const g = teil(0, 1.6, 0);
      quader(g, c.L, t, c.B, mx, H - t / 2, mz, [M.kern, M.kern, M.decke, M.decke, M.kern, M.kern]);
      const pk = []; for (const u of fugen(c.L)) pk.push(mx - c.L / 2 + u, H + 0.003, mz - c.B / 2, mx - c.L / 2 + u, H + 0.003, mz + c.B / 2); if (pk.length) linien(g, pk, M.fuge);
    }
    if (c.boden) { const g = teil(0, -0.0001, 0); quader(g, c.L, t, c.B, mx, t / 2, mz, [M.kern, M.kern, M.siebdruck, M.kern, M.kern, M.kern]); }
    if (c.typ === 'tief') { // Tiefkühlbereich: bläuliche Bodenmarkierung
      const g = teil(0, 0, 0); const p = new Mesh(new PlaneGeometry(Math.max(0.01, c.L - 2 * t), Math.max(0.01, c.B - 2 * t)), M.tk); p.rotation.x = -Math.PI / 2; p.position.set(mx, yBoden + 0.006, mz); g.add(p);
    }
    if (!opt.schnitt) baueAggregat(c, t, seit);
  }

  function baueTuer(g, w, tr, th, yBoden, schnittH) {
    const [dx, dz] = w.d, [nx, nz] = w.n; const laengs = dx !== 0;
    const links = tr.links; const tw = tr.tw; const hSicht = schnittH ? Math.min(th, schnittH - yBoden) : th;
    const P = (u, aus) => W(w.start[0] + dx * u + nx * aus, w.start[1] + dz * u + nz * aus);
    const z = 0.07, zt = 0.03; // Zarge (Rahmen außen)
    for (const u of [tr.mitte - tw / 2 - z / 2, tr.mitte + tw / 2 + z / 2]) { const [x, zz] = P(u, zt / 2); quader(g, laengs ? z : zt, hSicht, laengs ? zt : z, x, yBoden + hSicht / 2, zz, M.zarge, { kanten: false }); }
    if (!schnittH) { const [x, zz] = P(tr.mitte, zt / 2); quader(g, laengs ? tw + 2 * z : zt, z, laengs ? zt : tw + 2 * z, x, yBoden + th + z / 2, zz, M.zarge, { kanten: false }); }
    if (tr.art === 'dreh') {
      const bw = tw + 0.1, bd = 0.075; const uBand = links ? tr.mitte - bw / 2 : tr.mitte + bw / 2; const richt = links ? 1 : -1;
      const piv = new Group(); const [px, pz] = P(uBand, zt); piv.position.set(px, 0, pz); g.add(piv);
      const lx = dx * richt * bw / 2 + nx * bd / 2, lz = dz * richt * bw / 2 + nz * bd / 2;
      const bh = hSicht + (schnittH ? 0 : 0.05);
      quader(piv, laengs ? bw : bd, bh, laengs ? bd : bw, lx, yBoden + bh / 2, lz, M.tuer);
      if (!schnittH || schnittH > 1.05) { // Griff auf der Schlossseite
        const gu = richt * (bw - 0.11); quader(piv, laengs ? 0.035 : 0.06, 0.3, laengs ? 0.06 : 0.035, dx * gu + nx * (bd + 0.03), yBoden + Math.min(1.05, hSicht - 0.2), dz * gu + nz * (bd + 0.03), M.griff, { kanten: false });
      }
      for (const hy of [0.25, hSicht - 0.25]) if (hy > 0.1) quader(piv, laengs ? 0.05 : 0.02, 0.14, laengs ? 0.02 : 0.05, nx * (bd + 0.01), yBoden + hy, nz * (bd + 0.01), M.zarge, { kanten: false });
      // Drehsinn: die freie Kante schwenkt nach außen. Rotation um Y: (x,z) → (x cos + z sin, −x sin + z cos)
      const vx = dx * richt, vz = dz * richt; const test = -vx * nz + vz * nx;
      piv.userData.sign = test > 0 ? 1 : -1; piv.userData.art = 'dreh'; tuerObj.push(piv);
    } else if (tr.art === 'schiebe') {
      const bw = tw + 0.24, bd = 0.08; const richt = links ? -1 : 1;
      const sch = new Group(); g.add(sch);
      const [x, zz] = P(tr.mitte, zt + bd / 2 + 0.01); const bh = hSicht + (schnittH ? 0 : 0.1);
      quader(sch, laengs ? bw : bd, bh, laengs ? bd : bw, x, yBoden + bh / 2, zz, M.tuer);
      const gu = -richt * (bw / 2 - 0.12); quader(sch, laengs ? 0.035 : 0.05, 0.36, laengs ? 0.05 : 0.035, x + dx * gu + nx * (bd / 2 + 0.025), yBoden + Math.min(1.05, hSicht - 0.2), zz + dz * gu + nz * (bd / 2 + 0.025), M.griff, { kanten: false });
      if (!schnittH) { // Laufschiene
        const [rx, rz] = P(tr.mitte + richt * bw / 2, zt + bd / 2 + 0.01);
        quader(g, laengs ? bw * 2.05 : 0.11, 0.09, laengs ? 0.11 : bw * 2.05, rx, yBoden + th + 0.2, rz, M.zarge, { kanten: false });
      }
      sch.userData.art = 'schiebe'; sch.userData.v = new Vector3(dx * richt * (tw + 0.1), 0, dz * richt * (tw + 0.1)); tuerObj.push(sch);
    }
  }

  function baueAggregat(c, t, seit) {
    if (!['huckepack', 'monoblock', 'split'].includes(S.kaelte)) return;
    const H = c.H; const letzte = c.i === A.zellen.length - 1, erste = c.i === 0;
    const belegt = tueren(c).map((x) => x.wand);
    const kandidaten = [...(letzte ? ['r'] : []), ...(erste ? ['l'] : []), 'h', 'v'];
    const id = kandidaten.find((x) => !belegt.includes(x)) || 'h';
    const w = wand(id, c); const [dx, dz] = w.d, [nx, nz] = w.n; const laengs = dx !== 0;
    const g = new Group(); g.userData.v = new Vector3(nx * 1.25 + seit, 0, nz * 1.25); anlage.add(g); teile.push(g);
    const P = (u, aus) => W(w.start[0] + dx * u + nx * aus, w.start[1] + dz * u + nz * aus);
    const u = w.len * 0.5; const kb = Math.min(0.75, w.len * 0.45), kh = Math.min(0.55, H * 0.24);
    const kasten = (br, ho, ti, aus, y, mat, o) => { const [x, z] = P(u, aus); return quader(g, laengs ? br : ti, ho, laengs ? ti : br, x, y, z, mat, o); };
    if (S.kaelte === 'split') {
      kasten(kb, 0.22, 0.42, -(t + 0.3), H - t - 0.16, M.geraet);                    // Verdampfer innen unter der Decke
      const ab = 0.75; kasten(0.9, 0.7, 0.42, ab, 0.4, M.geraet);                      // Verflüssigungssatz außen
      const [fx, fz] = P(u, ab + 0.215); const lu = new Mesh(new CylinderGeometry(0.24, 0.24, 0.012, 28), M.dunkel); lu.position.set(fx, 0.42, fz); lu.rotation.set(laengs ? Math.PI / 2 : 0, 0, laengs ? 0 : Math.PI / 2); g.add(lu);
      const [x1, z1] = P(u + 0.3, 0.01), [x2, z2] = P(u + 0.3, ab - 0.2); linien(g, [x1, H - t - 0.2, z1, x1, 0.62, z1, x1, 0.62, z1, x2, 0.62, z2], M.rohr);
    } else {
      const huck = S.kaelte === 'huckepack';
      const y = huck ? H - kh * 0.32 : H - t - kh / 2 - 0.12;
      kasten(kb, kh, 0.42, 0.21, y, M.geraet);                                        // Maschinenteil außen
      kasten(kb * 0.86, kh * 0.7, 0.3, -(t + 0.15), H - t - kh * 0.35 - 0.05, M.geraet); // Verdampferteil innen
      if (huck) kasten(kb * 0.6, 0.06, t + 0.3, -t / 2, H + 0.03, M.dunkel, { kanten: false }); // Bügel über der Wand
      const [x, z] = P(u, 0.425); const gi = new Mesh(new PlaneGeometry(kb * 0.7, kh * 0.5), M.dunkel); gi.position.set(x, y, z); gi.rotation.y = Math.atan2(nx, nz); g.add(gi);
    }
  }

  function baueMasse() {
    if (massObj) { leeren(massObj); anlage.remove(massObj); massObj = null; }
    if (!opt.masse || innen) return;
    const GL = A.gesL, GB = A.maxB, GH = A.maxH; const g = new Group(); massObj = g; anlage.add(g);
    const gr = Math.max(GL, GB, GH); const o = Math.max(0.35, gr * 0.085), tk = o * 0.2, sg = Math.max(0.2, gr * (A.multi ? 0.05 : 0.062));
    const x0 = -GL / 2, x1 = GL / 2, z1 = GB / 2; const y = 0.01; const pk = [];
    const add = (txt, x, yy, z, farbe) => { const sp = schild(txt, sg, farbe); sp.position.set(x, yy, z); g.add(sp); };
    const cn = A.zellen[A.zellen.length - 1], c0 = A.zellen[0];
    for (const c of A.zellen) { // Länge je Zelle an der Vorderseite
      const a0 = x0 + c.x0, a1 = a0 + c.L;
      pk.push(a0, y, z1 + o, a1, y, z1 + o, a0, y, z1 + o - tk, a0, y, z1 + o + tk, a1, y, z1 + o - tk, a1, y, z1 + o + tk);
      add(`${A.multi ? '' : 'L '}${f2(c.L)} m`, (a0 + a1) / 2, y + sg * 0.2, z1 + o);
      if (A.multi && !opt.schnitt) add(`${c.name} · ${c.typ === 'tief' ? 'Tiefkühlen' : 'Kühlen'}`, (a0 + a1) / 2, c.H + sg * 0.9, z1 - c.B / 2, c.typ === 'tief' ? '#1e66a6' : '#5b6570');
    }
    const zb0 = z1 - cn.B; // Tiefe der rechten Zelle
    pk.push(x1 + o, y, z1, x1 + o, y, zb0, x1 + o - tk, y, z1, x1 + o + tk, y, z1, x1 + o - tk, y, zb0, x1 + o + tk, y, zb0);
    add(`B ${f2(cn.B)} m`, x1 + o, y + sg * 0.2, (z1 + zb0) / 2);
    const hh = opt.schnitt ? Math.min(c0.H, 1.15) : c0.H; const hx = x0 - o * 0.6, hz = z1 + o * 0.6;
    pk.push(hx, 0, hz, hx, hh, hz, hx - tk, 0, hz, hx + tk, 0, hz, hx - tk, hh, hz, hx + tk, hh, hz);
    if (!opt.schnitt) add(`H ${f2(c0.H)} m`, hx, c0.H / 2, hz);
    linien(g, pk, M.mass).renderOrder = 19;
  }

  function wendeAnimationAn() {
    const k = anim.expl * explMass();
    for (const g of teile) g.position.copy(g.userData.v).multiplyScalar(k);
    for (const t of tuerObj) {
      if (t.userData.art === 'dreh') t.rotation.y = t.userData.sign * anim.tuer * 1.75;
      else t.position.copy(t.userData.v).multiplyScalar(anim.tuer);
    }
    if (massObj) massObj.visible = anim.expl < 0.02;
  }
  const explMass = () => Math.max(0.6, Math.min(1.6, Math.max(A.gesL, A.maxB) * 0.22));

  /* ---------- Kamera ---------- */
  function passeRadius() {
    const asp = camera.aspect || 1;
    const r = Math.hypot(A.gesL, A.maxB, A.maxH) / 2 * (1 + anim.expl * 0.35) + (opt.masse ? 0.55 : 0.15);
    const vf = (camera.fov * Math.PI) / 180; const hf = 2 * Math.atan(Math.tan(vf / 2) * asp);
    return r / Math.sin(Math.min(vf, hf) / 2) * 1.02;
  }
  function kamera(name, sofort) {
    opt.kamera = name; const warInnen = innen; innen = name === 'innen'; const c = az();
    if (innen) {
      const [ix, iz] = W(c.x0 + c.L / 2, c.y0 + c.B / 2);
      camera.fov = 68; soll.ziel.set(ix, Math.min(1.45, c.H * 0.55), iz); soll.phi = 1.5;
      soll.theta = FRONT[c.tuerWand] + Math.PI; // Blick zur Tür
    } else {
      camera.fov = 36; soll.ziel.set(0, A.maxH * 0.46, 0);
      if (name === 'front') { soll.theta = naechster(FRONT[c.tuerWand], cam.theta); soll.phi = 1.42; }
      else if (name === 'oben') { soll.theta = 0; soll.phi = 0.02; }
      else { soll.theta = naechster(A.multi ? 0.5 : (WINKEL[c.tuerWand] ?? 0.6), cam.theta); soll.phi = 1.08; }
    }
    camera.updateProjectionMatrix(); soll.radius = innen ? 0.05 : passeRadius();
    if (warInnen !== innen) baue();
    if (sofort || cfg.reduced) { cam.theta = soll.theta; cam.phi = soll.phi; cam.radius = soll.radius; cam.ziel.copy(soll.ziel); }
    fordere();
  }
  const naechster = (ziel, ist) => { let d = (ziel - ist) % (2 * Math.PI); if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; return ist + d; };

  /* ---------- Bedienung: drehen, zoomen (Maus, Finger, Tastatur) ---------- */
  const zeiger = new Map(); let pinch = 0;
  canvas.addEventListener('pointerdown', (e) => { zeiger.set(e.pointerId, [e.clientX, e.clientY]); try { canvas.setPointerCapture(e.pointerId); } catch (er) { /* egal */ } canvas.classList.add('is-greift'); });
  canvas.addEventListener('pointermove', (e) => {
    if (!zeiger.has(e.pointerId)) return; const alt = zeiger.get(e.pointerId); zeiger.set(e.pointerId, [e.clientX, e.clientY]);
    if (zeiger.size === 1) {
      soll.theta -= (e.clientX - alt[0]) * 0.008; cam.theta = soll.theta;
      if (e.pointerType !== 'touch') { soll.phi = Math.min(innen ? 2.2 : 1.54, Math.max(0.02, soll.phi - (e.clientY - alt[1]) * 0.006)); cam.phi = soll.phi; }
    } else if (zeiger.size === 2 && !innen) {
      const [p, q] = [...zeiger.values()]; const d = Math.hypot(p[0] - q[0], p[1] - q[1]);
      if (pinch) { soll.radius = grenze(soll.radius * pinch / d); cam.radius = soll.radius; } pinch = d;
    }
    fordere();
  });
  const los = (e) => { zeiger.delete(e.pointerId); pinch = 0; if (!zeiger.size) canvas.classList.remove('is-greift'); };
  canvas.addEventListener('pointerup', los); canvas.addEventListener('pointercancel', los);
  const grenze = (r) => { const b = passeRadius(); return Math.min(b * 2.2, Math.max(b * 0.45, r)); };
  // Mausrad zoomt nur mit Strg oder wenn die Ansicht den Fokus hat: die Seite bleibt normal scrollbar
  canvas.addEventListener('wheel', (e) => { if (innen || !(e.ctrlKey || document.activeElement === canvas)) return; e.preventDefault(); soll.radius = grenze(soll.radius * (1 + Math.sign(e.deltaY) * 0.1)); fordere(); }, { passive: false });
  canvas.addEventListener('keydown', (e) => {
    const k = e.key; let ok = true;
    if (k === 'ArrowLeft') soll.theta -= 0.15; else if (k === 'ArrowRight') soll.theta += 0.15;
    else if (k === 'ArrowUp') soll.phi = Math.max(0.02, soll.phi - 0.1); else if (k === 'ArrowDown') soll.phi = Math.min(innen ? 2.2 : 1.54, soll.phi + 0.1);
    else if ((k === '+' || k === '=') && !innen) soll.radius = grenze(soll.radius * 0.88); else if (k === '-' && !innen) soll.radius = grenze(soll.radius * 1.14); else ok = false;
    if (ok) { e.preventDefault(); fordere(); }
  });
  function zoom(f) { if (innen) return; soll.radius = grenze(soll.radius * f); fordere(); }

  /* ---------- Render-Schleife nur bei Bedarf ---------- */
  function fordere() { if (!raf && !entsorgt) raf = requestAnimationFrame(bild); }
  function bild() {
    raf = 0; if (entsorgt || !A) return;
    const k = cfg.reduced ? 1 : 0.16; let bewegt = false;
    const nah = (ist, ziel, eps = 0.0015) => { const d = ziel - ist; if (Math.abs(d) < eps) return ziel; bewegt = true; return ist + d * k; };
    cam.theta = nah(cam.theta, soll.theta); cam.phi = nah(cam.phi, soll.phi); cam.radius = nah(cam.radius, soll.radius, 0.004);
    cam.ziel.x = nah(cam.ziel.x, soll.ziel.x); cam.ziel.y = nah(cam.ziel.y, soll.ziel.y); cam.ziel.z = nah(cam.ziel.z, soll.ziel.z);
    const at = opt.tuerOffen ? 1 : 0, ae = opt.explosion && !innen ? 1 : 0; const altT = anim.tuer, altE = anim.expl;
    anim.tuer = nah(anim.tuer, at, 0.004); anim.expl = nah(anim.expl, ae, 0.004);
    if (altT !== anim.tuer || altE !== anim.expl) wendeAnimationAn();
    const sp = Math.sin(cam.phi), r = cam.radius;
    if (innen) { // Kamera steht in der Zellenmitte und schaut in Blickrichtung
      camera.position.copy(cam.ziel); camera.lookAt(cam.ziel.x - Math.sin(cam.theta) * sp, cam.ziel.y - Math.cos(cam.phi), cam.ziel.z - Math.cos(cam.theta) * sp);
    } else {
      camera.position.set(cam.ziel.x + r * sp * Math.sin(cam.theta), cam.ziel.y + r * Math.cos(cam.phi), cam.ziel.z + r * sp * Math.cos(cam.theta));
      camera.lookAt(cam.ziel);
    }
    renderer.render(scene, camera);
    if (bewegt) raf = requestAnimationFrame(bild);
  }

  function groesse() {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
    if (A && !innen) { soll.radius = passeRadius(); cam.radius = soll.radius; }
    fordere();
  }
  const ro = 'ResizeObserver' in window ? new ResizeObserver(groesse) : null; if (ro) ro.observe(host); else addEventListener('resize', groesse);
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); entsorgen(); if (cfg.onVerlust) cfg.onVerlust(); });

  /** s = Zustand, a = abgeleitete Werte (state.ableiten), akt = Index der aktiven Zelle. */
  function update(s, a, akt = 0) {
    const schluessel = JSON.stringify([s.zellen, s.hStufe, s.paneel, s.kaelte]);
    const massAlt = A ? [A.gesL, A.maxB, A.maxH].join() : '';
    const aktAlt = aktiv; S = s; A = a; aktiv = akt;
    if (schluessel === letzterSchluessel && aktAlt === aktiv) return;
    const nurAktiv = schluessel === letzterSchluessel; letzterSchluessel = schluessel;
    if (!nurAktiv || innen) baue();
    const c = az();
    if (innen) { const [ix, iz] = W(c.x0 + c.L / 2, c.y0 + c.B / 2); soll.ziel.set(ix, Math.min(1.45, c.H * 0.55), iz); if (nurAktiv) soll.theta = FRONT[c.tuerWand] + Math.PI; }
    else if (massAlt !== [a.gesL, a.maxB, a.maxH].join()) { soll.radius = passeRadius(); soll.ziel.set(0, a.maxH * 0.46, 0); }
    if (!a.multi && letzteWand !== null && letzteWand !== c.tuerWand && !innen && opt.kamera === 'iso') soll.theta = naechster(WINKEL[c.tuerWand], cam.theta); // automatische Kamera zur Türwand
    letzteWand = c.tuerWand;
    if (ersterAufbau) { ersterAufbau = false; groesse(); }
    fordere();
  }
  function optionen(o) {
    const neu = { ...opt, ...o }; const umbau = neu.transparent !== opt.transparent || neu.schnitt !== opt.schnitt || neu.masse !== opt.masse;
    opt = { ...neu, kamera: opt.kamera };
    if (A && umbau) baue();
    if (A && !innen) soll.radius = passeRadius();
    fordere();
  }
  /** Vorschaubild (JPEG, weißer Hintergrund) für das PDF. */
  function bildDaten() {
    scene.background = new Color(0xffffff); renderer.render(scene, camera);
    const url = canvas.toDataURL('image/jpeg', 0.9); scene.background = null; fordere();
    return { url, w: canvas.width, h: canvas.height };
  }
  function entsorgen() {
    if (entsorgt) return; entsorgt = true; cancelAnimationFrame(raf); if (ro) ro.disconnect();
    leeren(anlage); for (const k in M) M[k].dispose();
    bodenFlaeche.geometry.dispose(); bodenFlaeche.material.dispose(); teller.geometry.dispose(); teller.material.dispose();
    renderer.dispose(); try { renderer.forceContextLoss(); } catch (e) { /* egal */ }
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
  }
  return { update, optionen, kamera, groesse, zoom, bild: bildDaten, entsorgen, info: () => ({ tris: renderer.info.render.triangles, geo: renderer.info.memory.geometries, tex: renderer.info.memory.textures, calls: renderer.info.render.calls, teile: teile.length, tueren: tuerObj.length }) };
}
