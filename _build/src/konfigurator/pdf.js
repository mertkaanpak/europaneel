// PDF-Export der Konfiguration, vollständig im Browser (jsPDF, lokal gebündelt, wird nur bei Klick geladen).
// Das Dokument ist eine unverbindliche Konfigurationsübersicht, kein Angebot und keine geprüfte Planung.
import { jsPDF } from 'jspdf';

const FIRMA = { name: 'Europaneel GmbH', str: 'Am Rhein-Herne-Kanal 10', ort: '46242 Bottrop', tel: '+49 2041 / 777 9191', mail: 'info@europaneel.de', web: 'www.europaneel.de' };
// Standardschrift Helvetica kennt nur Latin-1: Sonderzeichen ersetzen
const tx = (s) => String(s).replace(/²/g, '2').replace(/³/g, '3').replace(/≥/g, '>=').replace(/ | /g, ' ').replace(/€/g, 'EUR').replace(/[–—]/g, '-').replace(/−/g, '-').replace(/[„“”]/g, '"').replace(/’/g, "'").replace(/≈/g, 'ca.');

function ladeBild(url) {
  return new Promise((ok, fehler) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => fehler(new Error('Bild nicht ladbar')); i.src = url; });
}
async function svgZuPng(svg, breitePx) {
  const vb = (svg.match(/viewBox="([^"]+)"/) || [, '0 0 4 3'])[1].split(/\s+/).map(Number);
  const h = Math.round(breitePx * vb[3] / vb[2]);
  const mitMass = svg.replace('<svg ', `<svg width="${breitePx}" height="${h}" `);
  const img = await ladeBild('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(mitMass));
  const c = document.createElement('canvas'); c.width = breitePx; c.height = h; const x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, breitePx, h); x.drawImage(img, 0, 0, breitePx, h);
  return { url: c.toDataURL('image/png'), w: breitePx, h };
}
async function logoDaten() {
  try {
    const img = await ladeBild('/assets/img/europaneel-logo.png');
    const c = document.createElement('canvas'); const w = 480; c.width = w; c.height = Math.round(w * img.naturalHeight / img.naturalWidth);
    const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
    return { url: c.toDataURL('image/jpeg', 0.92), w: c.width, h: c.height };
  } catch (e) { return null; }
}

export async function erzeugePdf(d) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  const W = 210, H = 297, mL = 18, mR = 18, bw = W - mL - mR; let y = 0;
  const ink = [22, 25, 31], steel = [91, 101, 112], rot = [221, 3, 18], line = [214, 218, 224];
  const datum = new Date().toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
  doc.setProperties({ title: tx(`Kühlzellen-Konfiguration ${d.nummer}`), subject: 'Unverbindliche Konfigurationsübersicht', author: FIRMA.name, creator: 'europaneel.de Kühlzellen-Konfigurator' });

  const fuss = () => {
    const n = doc.getNumberOfPages();
    for (let i = 1; i <= n; i++) {
      doc.setPage(i); doc.setDrawColor(...line); doc.setLineWidth(0.2); doc.line(mL, H - 19, W - mR, H - 19);
      doc.setFont('helvetica', 'normal'); doc.setFontSize(7.5); doc.setTextColor(...steel);
      doc.text(tx(`${FIRMA.name} · ${FIRMA.str} · ${FIRMA.ort} · Tel. ${FIRMA.tel} · ${FIRMA.mail} · ${FIRMA.web}`), mL, H - 14.5);
      doc.text(tx(`Konfiguration ${d.nummer} · erstellt am ${datum} · unverbindliche Übersicht, kein Angebot`), mL, H - 10.5);
      doc.text(`Seite ${i} von ${n}`, W - mR, H - 10.5, { align: 'right' });
    }
  };
  const platz = (h) => { if (y + h > H - 24) { doc.addPage(); y = 20; } };
  const titel = (t) => { platz(14); doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(...ink); doc.text(tx(t), mL, y); doc.setDrawColor(...rot); doc.setLineWidth(0.5); doc.line(mL, y + 1.8, mL + 12, y + 1.8); y += 7.5; doc.setFont('helvetica', 'normal'); };
  const zeile = (k, v, o = {}) => {
    doc.setFontSize(9); doc.setFont('helvetica', 'normal');
    const kb = o.kb || 62; const vz = doc.splitTextToSize(tx(v), bw - kb - 2); const kz = doc.splitTextToSize(tx(k), kb - 3);
    const h = Math.max(vz.length, kz.length) * 4.3 + 2.6; platz(h);
    doc.setTextColor(...steel); doc.text(kz, mL, y + 3.6);
    doc.setTextColor(...ink); if (o.fett) doc.setFont('helvetica', 'bold');
    if (o.rechts) doc.text(vz, W - mR, y + 3.6, { align: 'right' }); else doc.text(vz, mL + kb, y + 3.6);
    doc.setDrawColor(...line); doc.setLineWidth(0.15); doc.line(mL, y + h, W - mR, y + h); y += h;
  };

  /* Kopf */
  const logo = await logoDaten();
  if (logo) { const lw = 46; doc.addImage(logo.url, 'JPEG', mL, 12, lw, lw * logo.h / logo.w); }
  doc.setFont('helvetica', 'bold'); doc.setFontSize(9); doc.setTextColor(...ink); doc.text(tx(`Konfiguration ${d.nummer}`), W - mR, 16, { align: 'right' });
  doc.setFont('helvetica', 'normal'); doc.setTextColor(...steel); doc.text(`Datum: ${datum}`, W - mR, 20.5, { align: 'right' });
  y = 36;
  doc.setFont('helvetica', 'bold'); doc.setFontSize(17); doc.setTextColor(...ink); doc.text(tx(d.ueberschrift || 'Ihre Kühlzellen-Konfiguration'), mL, y); y += 6.5;
  doc.setFont('helvetica', 'normal'); doc.setFontSize(10.5); doc.setTextColor(...steel); { const tz = doc.splitTextToSize(tx(d.titel), bw); doc.text(tz, mL, y); y += tz.length * 4.6 + 1.4; }
  // Hinweisfeld
  const hinw = doc.splitTextToSize(tx(d.paneele ? 'Unverbindliche Bestellliste aus dem Online-Konfigurator. Sie ist kein Angebot und keine Bestellung. Mengen, Ausführung und Preise prüft Europaneel im schriftlichen Angebot.' : 'Unverbindliche Konfigurationsübersicht aus dem Online-Konfigurator. Sie ist kein Angebot und keine geprüfte Planung. Maße, Ausführung und Preise prüft Europaneel im schriftlichen Angebot. Die Darstellungen sind schematisch und keine Fertigungszeichnung.'), bw - 8);
  doc.setFillColor(243, 244, 246); doc.rect(mL, y, bw, hinw.length * 4 + 5, 'F'); doc.setFillColor(...rot); doc.rect(mL, y, 1, hinw.length * 4 + 5, 'F');
  doc.setFontSize(8.3); doc.setTextColor(...ink); doc.text(hinw, mL + 5, y + 5.2); y += hinw.length * 4 + 10;

  /* Darstellungen: 3D-Vorschau (oder schematische Ansicht) und Grundriss */
  if (!d.paneele) {
  let links = d.bild; if (!links) { try { links = await svgZuPng(d.isoSvg, 1100); } catch (e) { links = null; } }
  let plan = null; try { plan = await svgZuPng(d.planSvg, 1000); } catch (e) { plan = null; }
  const bh = 62; const lb = 96, rb = bw - lb - 6;
  const setze = (bild, x, b, typ) => { if (!bild) return; let w = b, h = b * bild.h / bild.w; if (h > bh) { h = bh; w = bh * bild.w / bild.h; } doc.addImage(bild.url, typ, x + (b - w) / 2, y + (bh - h) / 2, w, h); };
  doc.setDrawColor(...line); doc.setLineWidth(0.2); doc.rect(mL, y, lb, bh); doc.rect(mL + lb + 6, y, rb, bh);
  setze(links, mL, lb, links && links.url.startsWith('data:image/jpeg') ? 'JPEG' : 'PNG'); setze(plan, mL + lb + 6, rb, 'PNG');
  y += bh + 4; doc.setFontSize(7.5); doc.setTextColor(...steel);
  doc.text(tx(d.bild ? 'Abb. 1: 3D-Vorschau (schematisch)' : 'Abb. 1: Schematische Ansicht'), mL, y); doc.text(tx('Abb. 2: Grundriss mit Türposition (schematisch, Maße in m)'), mL + lb + 6, y); y += 8;
  }

  /* Paneel-Bestellliste als Tabelle */
  if (d.tabelle) {
    titel('Paneel-Bestellliste');
    const sp = [14, 44, 28, 30, 24, bw - 140]; const kopf = ['Pos.', 'Typ', 'Stärke', 'Länge (m)', 'Stück', 'Summe lfm'];
    const reihe = (zellen, o = {}) => {
      platz(7.2); if (o.kopf) { doc.setFillColor(22, 25, 31); doc.rect(mL, y, bw, 7, 'F'); } else if (o.summe) { doc.setFillColor(243, 244, 246); doc.rect(mL, y, bw, 7, 'F'); }
      doc.setFont('helvetica', o.kopf || o.summe ? 'bold' : 'normal'); doc.setFontSize(9); doc.setTextColor(...(o.kopf ? [255, 255, 255] : ink));
      let x = mL; zellen.forEach((z, i) => { const rechts = i >= 3; doc.text(tx(z), rechts ? x + sp[i] - 2.5 : x + 2.5, y + 4.8, rechts ? { align: 'right' } : undefined); x += sp[i]; });
      doc.setDrawColor(...line); doc.setLineWidth(0.15); doc.line(mL, y + 7, W - mR, y + 7); y += 7;
    };
    reihe(kopf, { kopf: true });
    for (const p of d.tabelle.pos) reihe([String(p.nr), p.typ, `${p.mm} mm`, p.lText, String(p.n), p.lfmText]);
    reihe(['', 'Summe', '', '', String(d.tabelle.stueck), d.tabelle.lfmText], { summe: true });
    y += 3; doc.setFont('helvetica', 'normal'); doc.setFontSize(8); doc.setTextColor(...steel);
    const tn = doc.splitTextToSize(tx('lfm = laufende Meter (Länge × Stück). Flächen werden nicht ausgewiesen, weil die Deckbreite vom Paneeltyp abhängt. Preise nennen wir im Angebot.'), bw); platz(tn.length * 3.8 + 4); doc.text(tn, mL, y + 3); y += tn.length * 3.8 + 5;
  }

  /* Konfiguration */
  let gruppe = '';
  for (const [g, k, v] of d.zeilen) { if (d.tabelle && g === 'Paneel-Bestellliste') continue; if (g !== gruppe) { gruppe = g; y += 7; titel(g); } zeile(k, v); }

  /* Preisübersicht */
  y += 7; titel(d.preis.ok ? (d.preis.multi ? 'Richtwert der Einzelzellen (netto, unverbindlich)' : 'Richtpreis (netto, unverbindlich)') : 'Preisübersicht');
  for (const p of d.preis.positionen) zeile(p.label, p.wert, { kb: 120, rechts: true });
  zeile(d.preis.ok ? (d.preis.multi ? 'Summe der Einzelzellen netto (Richtwert ohne Trennwand- und Verbindungsdetails)' : 'Richtpreis netto, Paneelstärke 100 mm (Positionen mit Preis)') : 'Gesamt', d.preis.ok ? d.preis.gesamtText : 'Preis auf Anfrage', { kb: 120, rechts: true, fett: true });
  if (d.preis.ok) zeile('inkl. 19 % MwSt.', d.brutto(d.preis.cent), { kb: 120, rechts: true });
  y += 3; doc.setFontSize(8); doc.setTextColor(...steel);
  const pn = doc.splitTextToSize(tx(d.paneele ? 'Für Sandwichpaneele im Einzelverkauf nennen wir die Preise im Angebot. Verbindlich ist ausschließlich das schriftliche Angebot der Europaneel GmbH.' : (d.preis.multi ? 'Mehrzellige Anlage: Jede Zelle wurde wie eine frei stehende Einzelzelle gerechnet. Trennwände, gemeinsame Wände und Verbindungen sind nicht berücksichtigt, der Preis der Anlage kann deshalb abweichen. ' : '') + 'Der Richtpreis nach bestehender Berechnung wurde im Browser ermittelt und umfasst nur die Positionen mit Betrag. Der Richtpreis bezieht sich auf die Paneelstärke 100 mm. Für 80 mm bzw. 120 mm kann sich der Preis ändern, Angebot nach Prüfung. Positionen „Auf Anfrage“ (zum Beispiel Kältetechnik, Lieferung, Montage, Zubehör) sind nicht enthalten. Verbindlich ist ausschließlich das schriftliche Angebot der Europaneel GmbH.'), bw);
  platz(pn.length * 3.8 + 4); doc.text(pn, mL, y + 3); y += pn.length * 3.8 + 6;

  if (d.hinweise && d.hinweise.length) { titel('Hinweise zur Prüfung'); for (const h of d.hinweise) { const z = doc.splitTextToSize(tx('- ' + h), bw); platz(z.length * 4.2 + 2); doc.setFontSize(9); doc.setTextColor(...ink); doc.text(z, mL, y + 3.4); y += z.length * 4.2 + 2; } y += 3; }

  /* So geht es weiter */
  y += 4; titel('So geht es weiter');
  const w = doc.splitTextToSize(tx(`Senden Sie die Konfiguration über den Konfigurator als Anfrage oder nennen Sie uns die Konfigurationsnummer ${d.nummer} am Telefon (${FIRMA.tel}) oder per E-Mail (${FIRMA.mail}). Sie erhalten ein schriftliches Angebot${d.paneele ? '' : ', auf Wunsch mit Kältetechnik, Lieferung und Montage'}.`), bw);
  platz(w.length * 4.3 + 12); doc.setFontSize(9); doc.setTextColor(...ink); doc.text(w, mL, y + 3.4); y += w.length * 4.3 + 5;
  doc.setFontSize(8); doc.setTextColor(...steel); platz(8); doc.text(tx('Konfiguration erneut öffnen:'), mL, y + 3);
  doc.setTextColor(30, 102, 166); const lz = doc.splitTextToSize(d.link, bw - 44); doc.textWithLink(lz[0] + (lz.length > 1 ? '...' : ''), mL + 42, y + 3, { url: d.link });

  fuss();
  const name = `Europaneel-Konfiguration-${d.nummer}.pdf`;
  if (d.speichern !== false) doc.save(name);
  return { name, seiten: doc.getNumberOfPages(), bytes: doc.output('arraybuffer').byteLength };
}
