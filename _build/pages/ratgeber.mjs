// Ratgeber-Übersicht und Fachartikel (Stand 11.12.2026).
// Regeln: nur Belegtes. Allgemeine Richtwerte sind als Orientierung gekennzeichnet und versprechen nichts.
// Keine Preise (der Weg zum Preis ist der Konfigurator), keine Verbrauchs- oder Leistungszahlen, keine Rampe, kein Anfahrschutz.
// Vorgaben der Geschäftsführung vom 11.12.2026: Kühlzellen in 80/100/120 mm, Einzelverkauf Wand- und Dachpaneele 40 bis 120 mm,
// Richtpreis des Konfigurators bezieht sich auf 100 mm, alle Türen auch für den Tiefkühlbereich, Zubehör auf Anfrage.
import { WERKZEUGE } from './rechner.mjs';
import { icon, pageHero, serviceHero, articleBody, readingTime, cmp, checks, note, faq, related, ctaBand, konfigBand, secHead, mediaCard, imgAlt } from '../lib.mjs';

const PUB = '2026-10-05';   // Erstveröffentlichung der vier ersten Artikel
const UPD = '2026-12-12';   // letzte Überarbeitung (Korrekturrunde 5)
const NEU = '2026-12-11';   // Erstveröffentlichung der neuen Artikel
const meta = (html) => `<p class="meta-line"><span>${icon('clock')}${readingTime(html)} Min. Lesezeit</span><span>${icon('calendar-check')}Stand: Dezember 2026</span><span>${icon('building-2')}Europaneel GmbH</span></p>`;

// Verweis auf eine Planungshilfe (/rechner/) im Fließtext
const werkzeug = (titel, text, href, label) => `<aside class="toolband"><p><b>${titel}</b>${text}</p><a class="btn btn--dark btn--sm" href="${href}">${label}${icon('arrow-right')}</a></aside>`;
// CTA im Fließtext: führt in den Konfigurator, ohne Preisangabe im Artikel
const konfig = (text, href = '/kalkulator.html', label = 'Kühlzelle konfigurieren') => note('Richtpreis online', `<p>${text} <a href="${href}">${label}</a></p>`, '', 'calculator');

function article(o) {
  return {
    path: o.path, title: o.title, description: o.description, updated: UPD, readProgress: true, ogPhoto: o.photo, topic: o.topic, photo: o.photo, teaser: o.teaser, pos: o.pos,
    crumbs: [['Ratgeber', '/ratgeber/'], [o.short, o.path]],
    article: { published: o.published || PUB, headline: o.h1 },
    render() {
      const body = o.body();
      return `${pageHero({ eyebrow: `Ratgeber · ${o.topic}`, title: o.h1, lead: o.lead, ctas: false, after: meta(body), photo: o.photo, cap: o.cap || imgAlt(o.photo), pos: o.pos })}
${articleBody(body)}
${o.faq ? `<section class="sec sec--surface" aria-labelledby="faq-t"><div class="container split"><div>${secHead({ eyebrow: 'FAQ', id: 'faq-t', title: 'Häufige Fragen zum Thema', stack: true })}</div>${faq(o.faq)}</div></section>` : ''}
<section class="sec--sm"><div class="container">${related(o.related)}
<p class="eyebrow mt-l">Weitere Ratgeber-Artikel</p>
<div class="mt-s">${related(ARTICLES.filter((a) => a.path !== o.path).map((a) => ({ href: a.path, tag: a.topic, title: a.article.headline })), 'Weitere Ratgeber-Artikel')}</div>
</div></section>
${ctaBand()}`;
    },
  };
}

/* ------------------------------------------------------------------ 1 Kosten */
const kosten = article({
  path: '/ratgeber/kuehlzelle-kosten/', short: 'Was kostet eine Kühlzelle?', topic: 'Kosten', photo: 'kuehlzellen-schiebetueren-halle',
  teaser: 'Welche Posten den Preis bestimmen, was im Richtpreis des Konfigurators steckt und was separat angeboten wird.',
  title: 'Was kostet eine Kühlzelle? Preise & Nebenkosten | Europaneel',
  description: 'Was eine Kühlzelle kostet und warum: Paneele, Boden, Tür, Kältetechnik, Lieferung, Montage und Betrieb. Mit dem Weg zum Richtpreis im Konfigurator.',
  h1: 'Was kostet eine Kühlzelle? Preisfaktoren, Richtpreis und Nebenkosten',
  lead: 'Die ehrliche Antwort lautet: Es kommt darauf an, aber nicht auf Zufall. Der Preis einer Kühlzelle setzt sich aus klar benennbaren Posten zusammen. Wer sie kennt, kann Angebote vergleichen und gezielt sparen, ohne an der falschen Stelle zu kürzen.',
  body: () => `
${note('Kurz gesagt', '<p>Der größte Kostenblock ist die gedämmte Hülle aus Sandwichpaneelen. Ihr Preis folgt der Paneelfläche. Dazu kommen Boden, Tür, Kälteaggregat, Lieferung und Montage sowie bauseitige Anschlüsse. Einen Netto-Richtpreis für Paneele und Tür zeigt unser <a href="/kalkulator.html">Kühlzellen-Konfigurator</a> sofort, ohne Registrierung.</p>', 'red', 'info')}
<h2 id="ueberblick">Die Kosten im Überblick</h2>
<p>Jede Kühlzelle besteht aus denselben Bausteinen. Wie teuer sie wird, hängt davon ab, wie groß, wie kalt und wie gut erreichbar sie ist.</p>
${cmp(['Posten', 'Wovon der Preis abhängt', 'Im Konfigurator?'], [
  ['Paneele für Wände und Decke', 'Außenmaße und Höhe', 'ja, Richtpreis für 100 mm Paneelstärke'],
  ['Boden', 'Bodenelement ja oder nein', 'ja, inklusive Siebdruckplatte'],
  ['Tür', 'Bauart und Format', 'ja (Drehtüren), Schiebetüren auf Anfrage'],
  ['Paneelstärke 80 oder 120 mm', 'Temperatur und Umgebung', 'wählbar, Preis nach Prüfung im Angebot'],
  ['Zubehör', 'Art und Umfang', 'wählbar, Preis auf Anfrage'],
  ['Kälteaggregat', 'Volumen, Temperatur, Bauform', 'nein, separates Angebot'],
  ['Lieferung', 'Entfernung und Menge', 'nein, im Angebot'],
  ['Montage', 'Größe und Zugänglichkeit', 'nein, im Angebot'],
  ['Bauseitige Leistungen', 'Elektroanschluss, Untergrund, Lüftung', 'nein, bauseits'],
], { label: 'Kostenposten einer Kühlzelle' })}
<h2 id="huelle">Die Hülle: Es zählt die Fläche, nicht das Volumen</h2>
<p>Paneele werden nach Fläche eingesetzt. Für den Preis der Hülle ist deshalb entscheidend, wie viele Quadratmeter Wand und Decke und gegebenenfalls Boden zusammenkommen. Eine Zelle mit 3,00 × 2,50 m Grundfläche und 2,10 m Höhe hat rund 23 m² Wandfläche und 7,5 m² Decke, zusammen also gut 30 m² Paneel.</p>
<p>Daraus folgen zwei praktische Regeln: Wird die Zelle höher, steigt vor allem die Wandfläche. Und weil Wandfläche und Rauminhalt nicht im gleichen Verhältnis wachsen, braucht eine größere Zelle pro Kubikmeter Kühlraum weniger Paneelfläche als eine kleine.</p>
<h3 id="staerke">Paneelstärke und Richtpreis</h3>
<p>Für Kühlzellen bieten wir die Paneelstärken 80, 100 und 120 mm an. Der Richtpreis im Konfigurator bezieht sich auf 100 mm. Für 80 mm bzw. 120 mm kann sich der Preis ändern, das Angebot erstellen wir nach Prüfung. Welche Stärke fachlich passt, erklärt der Ratgeber <a href="/ratgeber/paneelstaerke-kuehlzelle/">Welche Paneelstärke braucht eine Kühlzelle?</a></p>
<h2 id="boden">Boden: mit oder ohne Bodenelement</h2>
<p>Bei Pluskühlung kann die Zelle ohne Bodenelement direkt auf einem ebenen, tragfähigen Untergrund stehen. Das spart den Boden und ermöglicht einen ebenerdigen Zugang. Mit isoliertem Bodenelement, bei uns inklusive Siebdruckplatte als Lauffläche, ist die Zelle auch nach unten gedämmt. Für <a href="/tiefkuehlzellen/">Tiefkühlzellen</a> ist ein gedämmter Boden immer vorgesehen, damit der Frost nicht in den Untergrund zieht.</p>
<h2 id="tuer">Tür: kleiner Posten, große Wirkung</h2>
<p>Die Tür ist im Verhältnis zur Hülle ein überschaubarer Posten. Die neun Drehtürformate aus unserem Lagerprogramm sind im Konfigurator mit ihrem Aufpreis hinterlegt, Schiebetüren bieten wir auf Anfrage an. Wichtiger als der Anschaffungspreis ist, dass die Tür zum Alltag passt: Eine zu schmale Tür bremst jeden Arbeitstag, eine schlecht schließende Tür kostet dauerhaft Energie. Wie Sie die Tür auswählen, steht im Ratgeber <a href="/ratgeber/kuehlraumtuer-planen/">Die richtige Tür für die Kühlzelle</a>.</p>
<h2 id="kaelte">Kältetechnik: abhängig von Volumen und Temperatur</h2>
<p>Das Aggregat richtet sich nach dem Kältebedarf: Volumen, Solltemperatur, Häufigkeit der Türöffnungen und die Menge der täglich eingelagerten Ware. Steckerfertige Huckepack- und Monoblock-Geräte sind schnell installiert. Split-Anlagen mit außen aufgestelltem Verflüssigungssatz sind aufwendiger, aber bei großem Kältebedarf oder warmen Aufstellräumen oft sinnvoll. Deshalb bieten wir die Kältetechnik separat und passend zur Zelle an. Mehr unter <a href="/kaelteaggregate/">Kälteaggregate</a> und im Vergleich <a href="/ratgeber/monoblock-oder-split/">Monoblock, Huckepack oder Split?</a></p>
<h2 id="montage">Lieferung und Montage</h2>
<p>Die Kosten für Lieferung und Montage hängen vor allem von der Entfernung, der Größe der Anlage und der Zugänglichkeit ab: Ein ebenerdiger Lagerraum mit breiter Zufahrt ist schneller bestückt als ein Keller mit engem Treppenhaus. Übliche Zellengrößen montieren wir in den meisten Fällen an einem Tag. Wer Material selbst in Bottrop abholt, spart die Lieferung. Den Ablauf beschreibt die Seite <a href="/kuehlzellen-montage/">Planung &amp; Montage</a>.</p>
<h2 id="bauseits">Bauseitige Kosten nicht vergessen</h2>
<ul>
  <li><strong>Elektroanschluss</strong> für Aggregat und Beleuchtung, ausgeführt durch eine Elektrofachkraft.</li>
  <li><strong>Untergrund:</strong> Bodenelemente brauchen eine ebene, waagerechte Fläche. Ein unebener Boden muss vorher ausgeglichen werden.</li>
  <li><strong>Lüftung und Abwärme:</strong> Steckerfertige Aggregate geben ihre Wärme an den Aufstellraum ab. Ist er klein oder schlecht belüftet, sind zusätzliche Maßnahmen nötig.</li>
  <li><strong>Aufstellung im Freien:</strong> Witterungsschutz und gegebenenfalls baurechtliche Fragen klären Sie am besten frühzeitig mit dem zuständigen Bauamt.</li>
</ul>
<h2 id="betrieb">Betriebskosten: der Strom über die Jahre</h2>
<p>Über die Nutzungsdauer fällt der Stromverbrauch ins Gewicht. Er hängt vor allem von der Dämmung, der Umgebungstemperatur und den Türöffnungen ab. Türen und Fugen gehören zu den größten Wärmeeinträgen einer Kühlzelle. Eine seriöse Verbrauchszahl gibt es erst mit der Auslegung der Kältetechnik. Die Zusammenhänge erklärt der Ratgeber <a href="/ratgeber/kuehlzelle-stromverbrauch/">Wie viel Strom braucht eine Kühlzelle?</a></p>
<h2 id="sparen">Sparen, ohne am Falschen zu sparen</h2>
<ul>
  <li><strong>Standardhöhen nutzen:</strong> Die Höhen im Konfigurator entsprechen den verfügbaren Paneelhöhen in 50-cm-Schritten.</li>
  <li><strong>Größe ehrlich planen:</strong> Jeder Quadratmeter Paneel kostet, jeder fehlende Kubikmeter Lagerraum auch.</li>
  <li><strong>Paneelstärke passend wählen:</strong> Zu dünne Paneele sparen einmalig und erhöhen danach dauerhaft den Kältebedarf.</li>
  <li><strong>Tür und Abläufe:</strong> Bei häufigem Öffnen hilft ein Streifenvorhang hinter der Tür. Er lässt sich im Konfigurator als Zubehör vormerken.</li>
  <li><strong>Aggregat gut belüftet aufstellen:</strong> Ein kühler, belüfteter Aufstellort entlastet die Kältetechnik.</li>
  <li><strong>Selbstabholung:</strong> Wer in Bottrop abholt, spart die Lieferkosten.</li>
</ul>
<h2 id="richtpreis">So kommen Sie zu Ihrem Richtpreis</h2>
<p>Im Konfigurator wählen Sie Kühlart, Maße, Boden, Paneelstärke und Tür. Der Netto-Richtpreis für Paneele und Tür erscheint sofort. Auch Kombizellen und Anlagen mit bis zu vier Zellen lassen sich zusammenstellen, dann als Richtwert ohne Trennwand- und Verbindungsdetails. Passt die Größenordnung, senden Sie uns die Konfiguration als Anfrage. Kältetechnik, Lieferung und Montage ergänzen wir im schriftlichen Angebot.</p>
${konfig('Der Richtpreis ist unverbindlich und wird in Ihrem Browser berechnet.', '/kalkulator.html', 'Zum Kühlzellen-Konfigurator')}`,
  faq: [
    { q: 'Ist der Preis aus dem Konfigurator verbindlich?', a: 'Nein. Der Konfigurator zeigt einen Netto-Richtpreis für Paneele und Tür als Orientierung. Verbindlich ist das schriftliche Angebot nach Klärung aller Details.' },
    { q: 'Was kommt bei einer Tiefkühlzelle hinzu?', a: 'Eine Tiefkühlzelle hat immer einen gedämmten Boden. Die Tür wird für den Minusbereich üblicherweise mit Rahmenheizung ausgeführt, dazu kommen ein Druckausgleichsventil und ein Tiefkühlaggregat. Diese Ausstattung nennen wir im Angebot.' },
    { q: 'Gibt es bei Europaneel gebrauchte Kühlzellen oder Kühlzellen zur Miete?', a: 'Nein. Wir bieten keine Miete und keine Gebrauchtzellen an. Wer anderswo eine gebrauchte Anlage kauft, sollte den Zustand von Paneelen und Dichtungen, die Passgenauigkeit für den neuen Raum und das Kältemittel des Aggregats vorher prüfen lassen.' },
  ],
  related: [
    { href: '/kalkulator.html', tag: 'Tool', title: 'Richtpreis berechnen', text: 'Kühlzelle konfigurieren, ohne Registrierung.' },
    { href: '/ratgeber/paneelstaerke-kuehlzelle/', tag: 'Ratgeber', title: 'Welche Paneelstärke?', text: 'Dämmstärke, U-Wert und Kernmaterial.' },
    { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Aufbau, Optionen und Ablauf.' },
  ],
});

/* ------------------------------------------------------------------ 2 Paneelstärke */
const staerke = article({
  path: '/ratgeber/paneelstaerke-kuehlzelle/', short: 'Paneelstärke', topic: 'Technik', photo: 'europaneel-lager-bottrop', pos: 'center 30%',
  teaser: 'Übliche Dämmstärken nach Temperatur, der U-Wert verständlich erklärt und die Stärken, die Europaneel anbietet.',
  title: 'Welche Paneelstärke braucht eine Kühlzelle? | Europaneel',
  description: 'Welche Paneelstärke für Kühl- und Tiefkühlzellen sinnvoll ist: übliche Richtwerte nach Temperatur, U-Wert verständlich erklärt, PUR oder PIR und Kondensat.',
  h1: 'Welche Paneelstärke braucht eine Kühlzelle?',
  lead: 'Die Paneelstärke entscheidet über Energiebedarf, Oberflächentemperatur und darüber, ob die Zelle ihre Temperatur dauerhaft hält. Es gibt übliche Richtwerte. Verbindlich ist aber immer die Freigabe des Paneelherstellers für Ihre Temperatur.',
  body: () => `
${note('Kurz gesagt', '<p>Für Pluskühlung sind häufig 60 bis 100 mm üblich, für Tiefkühlung meist 100 bis 150 mm. Entscheidend ist die Temperaturdifferenz zwischen Zelle und Umgebung und welche Stärke der Hersteller für Ihre Solltemperatur zulässt. Europaneel bietet Kühlzellen in 80, 100 und 120 mm an.</p>', 'red', 'info')}
<h2 id="differenz">Es zählt die Temperaturdifferenz</h2>
<p>Ein Paneel muss nicht „die Kälte“ halten, sondern den Wärmestrom von außen nach innen bremsen. Dieser Wärmestrom wächst mit dem Temperaturunterschied. Eine Tiefkühlzelle mit −20 °C in einem 20 °C warmen Lager arbeitet gegen 40 Kelvin Differenz. Steht dieselbe Zelle neben einer 30 °C warmen Küche, sind es 50 Kelvin. Deshalb gehört die Umgebung genauso in die Planung wie die Solltemperatur.</p>
<h2 id="richtwerte">Übliche Richtwerte nach Temperaturbereich</h2>
${cmp(['Temperaturbereich (Raum)', 'Übliche Paneelstärken', 'Hinweis'], [
  ['Pluskühlung, ca. 0 bis +8 °C', '60–100 mm', 'je nach Umgebung und Nutzung'],
  ['Tiefkühlung, ca. −18 bis −25 °C', '100–150 mm', 'je nach Paneelsystem und Herstellerfreigabe'],
  ['Tiefere Temperaturen, unter −25 °C', 'nach Herstellerfreigabe', 'technische Prüfung im Einzelfall'],
], { label: 'Paneelstärke nach Temperaturbereich', note: 'Übliche Orientierungswerte für PUR/PIR-Sandwichpaneele, kein Herstellerwert und keine Auslegung. Maßgeblich ist das Datenblatt des gelieferten Paneels. Welche Stärke für welche Temperatur zugelassen ist, legt der jeweilige Hersteller fest.' })}
${werkzeug('Paneelstärken-Berater', 'Solltemperatur und Umgebung eingeben und 80, 100 und 120 mm mit dem Wärmestrom je Quadratmeter vergleichen.', '/rechner/paneelstaerke/', 'Berater öffnen')}
<h2 id="europaneel">Welche Stärken Europaneel anbietet</h2>
<p>Für <a href="/kuehlzellen/">Kühlzellen</a> und <a href="/tiefkuehlzellen/">Tiefkühlzellen</a> stehen bei uns 80, 100 und 120 mm zur Wahl. Im Konfigurator können Sie die Stärke auswählen oder offen lassen. Der Richtpreis bezieht sich auf 100 mm. Für 80 mm bzw. 120 mm kann sich der Preis ändern, das Angebot erstellen wir nach Prüfung. Für den Tiefkühlbereich sind in der Regel dickere Paneele als 80 mm nötig, das prüfen wir im Angebot.</p>
<p>Im Einzelverkauf erhalten Sie <a href="/sandwichpaneele/">Sandwichpaneele</a> als Wandpaneel und als Dachpaneel in 40, 60, 80, 100 und 120 mm. Die Positionen mit Länge und Stückzahl stellen Sie in der <a href="/kalkulator.html?modus=paneele">Paneel-Bestellliste</a> zusammen.</p>
<h2 id="uwert">Was der U-Wert aussagt, mit Beispielrechnung</h2>
<p>Der U-Wert (Wärmedurchgangskoeffizient) gibt an, wie viel Wärme pro Quadratmeter und Kelvin Temperaturunterschied durch ein Bauteil fließt, angegeben in W/(m²·K). Je kleiner, desto besser. Den genauen Wert nennt das Datenblatt des jeweiligen Paneels. Als Größenordnung liegen Kühlhauspaneele mit 100 mm bei etwa 0,2 W/(m²·K), mit 150 mm bei etwa 0,14 W/(m²·K).</p>
<p>Ein Rechenbeispiel mit diesen Größenordnungen macht den Unterschied greifbar: Bei 40 Kelvin Differenz lässt ein Paneel mit U = 0,20 rund <strong>8 W pro Quadratmeter</strong> durch (0,20 × 40). Mit U = 0,14 sind es etwa <strong>5,6 W</strong>. Bei 30 m² Paneelfläche sind das 240 W gegenüber 168 W Wärmestrom durch die Fläche, und zwar rund um die Uhr. Fugen, Tür und Türöffnungen kommen hinzu. Das Beispiel zeigt nur den Einfluss der Dämmstärke und ist keine Verbrauchsangabe.</p>
<h2 id="kondensat">Zu dünn heißt: Kondensat und Eis</h2>
<p>Ist ein Paneel für die Temperaturdifferenz zu dünn, sinkt die Oberflächentemperatur auf der warmen Außenseite. Fällt sie unter den Taupunkt der Raumluft, bildet sich Kondensat, an Fugen und Anschlüssen auch Eis. Das ist nicht nur ein Energieproblem: Feuchte an den Außenflächen und an angrenzenden Bauteilen ist auch ein Hygiene- und Bauschadensrisiko.</p>
<h2 id="kern">Kernmaterial: PUR, PIR oder Mineralwolle</h2>
<p>Kühlhauspaneele haben meist einen Kern aus Polyurethan (PUR) oder Polyisocyanurat (PIR). Beide dämmen sehr gut. PIR erreicht ein besseres Brandverhalten und kommt deshalb bei höheren Brandschutzanforderungen zum Einsatz. Mineralwolle ist nichtbrennbar, dämmt aber deutlich schlechter: Für denselben U-Wert muss das Paneel erheblich dicker sein. Einen Vergleich finden Sie unter <a href="/sandwichpaneele/">Sandwichpaneele</a>.</p>
<h2 id="boden-decke">Boden und Decke nicht vergessen</h2>
<p>Bei Tiefkühlung ist ein gedämmter Boden immer vorgesehen, damit der Frost nicht in den Untergrund zieht. Bei größeren Anlagen auf einer Bodenplatte kann zusätzlich ein Unterfrierschutz nötig sein, das wird im Angebot technisch geprüft. Zur Gebäudewand und zur Gebäudedecke sehen Hersteller einen Abstand vor, zum Beispiel mindestens 50 mm bei Plus- und 100 mm bei Minustemperaturen, damit Luft zirkulieren kann.</p>
<h2 id="fazit">Fazit</h2>
<p>Die richtige Paneelstärke ergibt sich aus Solltemperatur, Umgebung und den Freigaben des Paneelsystems. Zu knapp gewählte Paneele erhöhen dauerhaft den Kältebedarf und das Kondensatrisiko. Wir legen die Stärke im Projekt nach diesen Kriterien fest.</p>
${konfig('Im Konfigurator wählen Sie 80, 100 oder 120 mm und sehen den Richtpreis, der sich auf 100 mm bezieht.')}`,
  faq: [
    { q: 'Reichen 80 mm für eine Tiefkühlzelle?', a: 'In der Regel sind für den Tiefkühlbereich dickere Paneele als 80 mm nötig. Maßgeblich sind Solltemperatur, Umgebung und die Freigabe des Paneelherstellers. Wir prüfen die Stärke im Angebot.' },
    { q: 'Sind dickere Paneele immer besser?', a: 'Sie lassen weniger Wärme durch, kosten aber mehr und nehmen innen etwas Platz. Der Gewinn je zusätzlichem Zentimeter wird kleiner, je dicker das Paneel bereits ist. Sinnvoll ist die Stärke, die zu Temperatur und Umgebung passt.' },
    { q: 'Ändert die Paneelstärke den Richtpreis im Konfigurator?', a: 'Die Berechnung im Konfigurator bleibt gleich. Der Richtpreis bezieht sich auf 100 mm. Für 80 mm bzw. 120 mm kann sich der Preis ändern, das Angebot erstellen wir nach Prüfung.' },
    { q: 'Kann eine Kühlzelle später auf Tiefkühlung umgerüstet werden?', a: 'Nur, wenn Paneelstärke, Boden und Tür dafür geeignet sind. Bei einer Pluskühlzelle ohne gedämmten Boden ist das in der Regel nicht ohne Umbau möglich.' },
  ],
  related: [
    { href: '/sandwichpaneele/', tag: 'Komponenten', title: 'Sandwichpaneele', text: 'Wand- und Dachpaneele, 40 bis 120 mm.' },
    { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Boden, Tür und Druckausgleich.' },
    { href: '/ratgeber/kuehlzelle-stromverbrauch/', tag: 'Ratgeber', title: 'Stromverbrauch einer Kühlzelle', text: 'Wovon der Energiebedarf abhängt.' },
  ],
});

/* ------------------------------------------------------------------ 3 Planen */
const planen = article({
  path: '/ratgeber/kuehlzelle-planen/', short: 'Kühlzelle planen', topic: 'Planung', photo: 'kuehlanlage-mehrzellig-montage',
  teaser: 'Bedarf, Standort, Maße, Boden, Tür, Kältetechnik und Einbringweg: alles, was vor dem Aufmaß geklärt sein sollte.',
  title: 'Kühlzelle planen: Checkliste, Maße & Aggregat | Europaneel',
  description: 'Kühlzelle richtig planen: Bedarf, Standort, Untergrund, Maße, Boden, Tür, Kältetechnik, Stromanschluss und Einbringweg. Die Checkliste vor dem Aufmaß.',
  h1: 'Kühlzelle planen: Checkliste von Maß bis Aggregat',
  lead: 'Die meisten Probleme mit Kühlzellen entstehen nicht bei der Montage, sondern Wochen vorher in der Planung. Mit dieser Checkliste klären Sie alles, was für ein belastbares Angebot und einen reibungslosen Aufbau nötig ist.',
  body: () => `
<h2 id="bedarf">1. Bedarf: Was soll gekühlt werden?</h2>
<p>Am Anfang steht die Ware. Welche Produkte lagern Sie, bei welcher Temperatur und in welcher Menge? Für viele Lebensmittel gibt das Lebensmittelrecht Höchsttemperaturen vor, etwa +7 °C für Fleisch oder −18 °C für Tiefkühlware. Ebenso wichtig ist der Rhythmus: Wie oft wird geliefert, wie oft die Tür geöffnet, und wird Ware warm eingelagert? All das erhöht den Kältebedarf.</p>
<p>Brauchen Sie Kühlung und Tiefkühlung, planen Sie beides zusammen: als Kombizelle oder als Anlage mit mehreren Zellen. Beides können Sie im Konfigurator zusammenstellen.</p>
<h2 id="standort">2. Standort und Untergrund</h2>
<p>Steht die Zelle im Gebäude oder im Freien? Im Freien brauchen Zelle und Technik Schutz vor Witterung und direkter Sonne. Baurechtliche Fragen klären Sie am besten frühzeitig mit dem Bauamt. Der Untergrund muss eben und tragfähig sein, Bodenelemente dürfen nur auf einer ebenen, waagerechten Fläche stehen. Zu Gebäudewänden und Decke sehen Hersteller einen Abstand vor, zum Beispiel mindestens 50 mm bei Plus- und 100 mm bei Minustemperaturen.</p>
<h2 id="masse">3. Maße: Außen- und Innenmaß</h2>
<p>Unterscheiden Sie zwischen Außenmaß (was der Raum hergeben muss) und Innenmaß (was Sie nutzen). Innen fehlt auf jeder Seite die Paneelstärke, bei 100-mm-Paneelen also 20 cm in Länge und Breite. Für die Höhe gilt: Raumhöhe minus Abstand zur Decke. Unser Konfigurator rechnet mit Außenmaßen und den verfügbaren Paneelhöhen von 2,10 bis 4,70 m. Sobald Sie eine Paneelstärke wählen, zeigt er die rechnerischen Innenmaße an.</p>
${werkzeug('Größenfinder', 'Aus Regalmetern oder Europaletten das nötige Innenmaß und das Außenmaß für den Konfigurator berechnen.', '/rechner/kuehlzelle-groesse/', 'Größe berechnen')}
<h2 id="boden">4. Boden</h2>
<p>Für Pluskühlung können Sie zwischen Bodenelement und Aufstellung auf dem vorhandenen Boden wählen. Ohne Bodenelement fahren Rollwagen ebenerdig hinein. Mit Bodenelement ist die Zelle auch nach unten gedämmt und hat am Eingang eine Schwelle. Für Tiefkühlung ist ein gedämmter Boden immer vorgesehen. Nennen Sie uns außerdem, was auf dem Boden stehen und fahren soll, zum Beispiel Regale, Hubwagen oder Paletten. Die Ausführung prüfen wir im Angebot.</p>
<h2 id="tuer">5. Tür: Position, Breite, Anschlag</h2>
<p>Wo liegt der kürzeste Weg zur Küche oder zum Lager? Was muss durch die Tür: Personen mit Kisten, Rollwagen oder Hubwagen? Danach richten sich Bauart und Breite: Drehtüren für kleinere Zellen, Schiebetüren für breite Öffnungen. Geben Sie die Anschlagseite von außen gesehen an und entscheiden Sie, ob eine Schwelle stören würde. Kühlraumtüren müssen sich nach DIN 8986 jederzeit von innen öffnen lassen. Mehr dazu im Ratgeber <a href="/ratgeber/kuehlraumtuer-planen/">Die richtige Tür für die Kühlzelle</a> und in der Lagerliste der <a href="/kuehlhaustueren/">Kühlhaustüren</a>.</p>
<h2 id="kaelte">6. Kältetechnik, Strom und Abwärme</h2>
<p>Das Aggregat braucht einen Platz, Luft und Strom. Steckerfertige Geräte geben ihre Wärme an den Aufstellraum ab, er muss gut belüftet sein. Bei Split-Anlagen steht der Verflüssigungssatz außerhalb, dafür werden Kältemittelleitungen verlegt. Der Verdampfer erzeugt Kondenswasser, das abgeleitet werden muss. Den Stromanschluss nach den Anforderungen des Aggregats stellt eine Elektrofachkraft her. Die Bauformen vergleicht der Ratgeber <a href="/ratgeber/monoblock-oder-split/">Monoblock, Huckepack oder Split?</a></p>
<h2 id="einbringung">7. Einbringweg und Montage</h2>
<p>Die Paneele werden einzeln angeliefert und vor Ort montiert. Prüfen Sie deshalb den Weg vom Lieferfahrzeug zum Aufstellort: Zufahrt, Türbreiten, Treppen, Kurven, Aufzug. Eine freie Fläche zum Ablegen der Paneele beschleunigt die Montage. Übliche Zellengrößen stehen in den meisten Fällen an einem Tag.</p>
<h2 id="betrieb">8. Betrieb und Sicherheit</h2>
<p>Denken Sie an den Alltag nach der Übergabe: Temperaturüberwachung und Dokumentation gehören zum HACCP-Konzept des Betreibers. Für Tiefkühlware verlangt die TLMV eine regelmäßige Überwachung der Lufttemperatur. Die DIN EN 378-1 sieht für Kühlräume über 10 m³ unter 0 °C eine Alarmeinrichtung vor, je nach Größe und Temperatur kommen nach DIN 8986 Notruf- und Beleuchtungseinrichtungen hinzu. Welche Einrichtungen für Ihre Zelle nötig sind, prüfen wir im Angebot. Eine Temperaturüberwachung können Sie im Konfigurator als Zubehör vormerken.</p>
<h2 id="checkliste">Die Checkliste zum Abhaken</h2>
${checks([
  'Ware, Solltemperatur und Menge festgelegt',
  'Liefer- und Öffnungsrhythmus abgeschätzt',
  'Aufstellort: innen oder außen, Untergrund eben und tragfähig',
  'Außenmaße, Raumhöhe und Abstände geprüft',
  'Boden: mit oder ohne Bodenelement, Nutzung bekannt',
  'Tür: Bauart, Breite, Anschlagseite, Schwelle',
  'Aggregat: Aufstellort, Lüftung, Kondenswasser, Stromanschluss',
  'Einbringweg und Zufahrt geprüft',
  'Temperaturüberwachung und Sicherheitseinrichtungen angesprochen',
])}
<p>Sie müssen nicht alle Punkte allein lösen. Für einen ersten Richtpreis genügen Kühlart, Boden, Maße und Tür. Den Rest klären wir gemeinsam beim Aufmaß. Wie Planung und Montage bei uns ablaufen, lesen Sie unter <a href="/kuehlzellen-montage/">Planung &amp; Montage</a>. Typische Stolperfallen sammelt der Ratgeber <a href="/ratgeber/kuehlzelle-fehler-vermeiden/">Häufige Fehler bei Planung und Kauf</a>.</p>
${konfig('Maße, Boden, Paneelstärke und Tür wählen, Netto-Richtpreis sofort sehen.')}`,
  faq: [
    { q: 'Muss ich alle Punkte vor der Anfrage geklärt haben?', a: 'Nein. Für einen Richtpreis reichen Kühlart, Boden, Maße und Tür. Alles Weitere klären wir im Gespräch und beim Aufmaß.' },
    { q: 'Brauche ich für eine Kühlzelle eine Baugenehmigung?', a: 'Für Kühlzellen in einem Gebäude ist das selten ein Thema. Bei Aufstellung im Freien hängt es von Größe, Standort und Landesbauordnung ab. Klären Sie das frühzeitig mit dem zuständigen Bauamt.' },
  ],
  related: [
    { href: '/kuehlzellen-montage/', tag: 'Service', title: 'Planung & Montage', text: 'So läuft ein Projekt bei uns ab.' },
    { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlhaustüren', text: 'Formate, Anschlag und Schwelle.' },
    { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Bauformen und Abwärme.' },
  ],
});

/* ------------------------------------------------------------------ 4 Kühlraum bauen */
const kuehlraum = article({
  path: '/ratgeber/kuehlraum-bauen/', short: 'Kühlraum bauen', topic: 'Grundlagen', photo: 'kuehlzelle-anthrazit-fliesenboden',
  teaser: 'Vorhandenen Raum dämmen oder Kühlzelle aus Paneelen aufstellen: Dämmung, Feuchteschutz, Hygiene und Aufwand im Vergleich.',
  title: 'Kühlraum bauen: Raum dämmen oder Kühlzelle? | Europaneel',
  description: 'Kühlraum bauen: Raum dämmen oder Kühlzelle aus Paneelen? Dämmung, Feuchteschutz, Hygiene und Aufwand im Vergleich, plus Hinweise für Selbstbauer.',
  h1: 'Kühlraum bauen: Raum dämmen oder Kühlzelle aus Paneelen?',
  lead: 'Wer einen gewerblichen Kühlraum braucht, hat zwei Wege: einen vorhandenen Raum nachträglich dämmen und mit Kältetechnik ausstatten oder eine Kühlzelle aus Sandwichpaneelen in den Raum stellen. Beide funktionieren, unterscheiden sich aber deutlich in Aufwand, Risiko und Hygiene.',
  body: () => `
<h2 id="begriffe">Kühlraum oder Kühlzelle: Was ist was?</h2>
<p>Im Alltag werden beide Begriffe oft gleich verwendet. Gemeint ist ein gedämmter, aktiv gekühlter Raum. Eine <strong>Kühlzelle</strong> ist dabei eine eigenständige Konstruktion aus vorgefertigten <a href="/sandwichpaneele/">Sandwichpaneelen</a>, die in einen Raum oder eine Halle gestellt wird. Ein <strong>ausgebauter Kühlraum</strong> nutzt dagegen die vorhandenen Wände, Decken und Böden des Gebäudes, die nachträglich gedämmt werden. Die Begriffe im Überblick stehen im <a href="/ratgeber/#glos-t">Glossar</a>.</p>
<h2 id="raum">Weg 1: Einen vorhandenen Raum ausbauen</h2>
<p>Beim Ausbau wird der Raum von innen gedämmt und mit Kühlraumtür und Aggregat ausgestattet. Klingt einfach, verlangt aber Sorgfalt an mehreren Stellen:</p>
<ul>
  <li><strong>Feuchteschutz:</strong> Wasserdampf wandert von warm nach kalt. Ohne dichte Dampfbremse auf der warmen Seite kann Feuchte in die Dämmung und ins Mauerwerk gelangen, mit dem Risiko von Durchfeuchtung, Schimmel und Eis.</li>
  <li><strong>Wärmebrücken:</strong> Anschlüsse an Decke, Boden und Innenwände sind schwer lückenlos zu dämmen.</li>
  <li><strong>Boden:</strong> Gerade bei Minustemperaturen muss auch der Boden gedämmt werden, sonst zieht der Frost in den Untergrund.</li>
  <li><strong>Hygiene:</strong> Im Lebensmittelbereich müssen Wände und Böden leicht zu reinigen, wasserundurchlässig und abriebfest sein. Die Oberflächen müssen also zusätzlich hergestellt werden.</li>
</ul>
<h2 id="zelle">Weg 2: Eine Kühlzelle aus Sandwichpaneelen</h2>
<p>Bei der Kühlzelle kommen Dämmung, Feuchteschutz und Oberfläche aus einem Bauteil: Das Paneel hat einen definierten U-Wert, die Deckschichten aus beschichtetem Stahlblech sind dampfdicht und abwaschbar, die Elemente werden an den Stößen dicht verbunden. Die Zelle steht mit Abstand zu den Gebäudewänden und lässt sich je nach baulicher Situation erweitern oder wieder demontieren.</p>
<h2 id="vergleich">Beide Wege im Vergleich</h2>
${cmp(['Kriterium', 'Raum ausbauen', 'Kühlzelle aus Paneelen'], [
  ['Dämmwirkung', 'abhängig von Ausführung und Wärmebrücken', 'definiert durch Paneel und Fugen'],
  ['Feuchteschutz', 'Dampfbremse nötig, fehleranfällig', 'Stahldeckschichten dampfdicht'],
  ['Hygiene', 'Oberflächen müssen nachgerüstet werden', 'glatte, abwaschbare Oberflächen'],
  ['Aufwand', 'mehrere Gewerke nacheinander', 'Montage aus einer Hand, übliche Größen meist an einem Tag'],
  ['Rückbau, Umzug, Erweiterung', 'kaum möglich', 'demontierbar, Erweiterung je nach Situation möglich'],
], { label: 'Vergleich Raumausbau und Kühlzelle' })}
<h2 id="selbst">Selbst bauen? Was Sie beachten müssen</h2>
<p>Paneele zu montieren ist mechanische Arbeit. Anders sieht es bei der Technik aus: Arbeiten an Kältekreisläufen mit fluorierten Kältemitteln, etwa das Verlegen und Befüllen von Leitungen bei Split-Anlagen, sind nach der F-Gase-Verordnung zertifiziertem Fachpersonal vorbehalten. Steckerfertige Aggregate kommen dagegen werkseitig befüllt. Den elektrischen Anschluss stellt eine Elektrofachkraft her. Und unabhängig davon, wer baut: Die Tür muss sich nach DIN 8986 jederzeit von innen öffnen lassen.</p>
<p>Material erhalten Sie bei uns auch ohne Montage: Zellen zur Lieferung oder zur Abholung in Bottrop, <a href="/sandwichpaneele/">Sandwichpaneele</a> im Einzelverkauf und <a href="/kuehlhaustueren/">Kühlhaustüren</a> aus der Lagerliste.</p>
<h2 id="profi">Wann der Fachbetrieb die bessere Wahl ist</h2>
<p>Je kälter, größer und hygienisch anspruchsvoller der Kühlraum ist, desto mehr spricht für eine fachgerecht geplante Kühlzelle: bei Tiefkühlung, bei Lebensmittelbetrieben mit amtlicher Kontrolle, bei mehreren Temperaturzonen oder wenn der Betrieb nicht lange stillstehen darf. Wie wir dabei vorgehen, lesen Sie unter <a href="/kuehlzellen/">Kühlzellen nach Maß</a> und <a href="/kuehlhausbau/">Kühlhausbau</a>.</p>
${konfig('Was eine Kühlzelle in Ihren Maßen als Richtpreis kostet, sehen Sie sofort.')}`,
  faq: [
    { q: 'Kann ich einen kühlen Keller als Kühlraum nutzen?', a: 'Ein kühler Keller allein hält keine definierte Temperatur. Für Lebensmittel mit gesetzlichen Höchsttemperaturen braucht es aktive Kühlung. Eine Kühlzelle lässt sich aber gut in einem Keller aufbauen, sofern die Paneele durch Türen und Treppen passen.' },
    { q: 'Was ist günstiger: Raum ausbauen oder Kühlzelle?', a: '<p>Das lässt sich nicht pauschal sagen. Der Raumausbau verteilt sich auf mehrere Gewerke und birgt Feuchterisiken. Einen Richtpreis für eine Kühlzelle sehen Sie sofort im <a href="/kalkulator.html">Konfigurator</a>.</p>' },
  ],
  related: [
    { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Der Weg mit Sandwichpaneelen.' },
    { href: '/ratgeber/kuehlzelle-planen/', tag: 'Ratgeber', title: 'Kühlzelle planen', text: 'Checkliste vor dem Aufmaß.' },
    { href: '/kuehlhausbau/', tag: 'Projekte', title: 'Kühlhausbau', text: 'Mehrzellige Anlagen und Kühllager.' },
  ],
});

/* ------------------------------------------------------------------ 5 Monoblock oder Split */
const aggregat = article({
  path: '/ratgeber/monoblock-oder-split/', short: 'Monoblock oder Split?', topic: 'Kältetechnik', photo: 'kuehlanlage-aggregat-schiebetueren', published: NEU,
  teaser: 'Wo die Technik sitzt, wohin die Abwärme geht und wie aufwendig die Installation ist: die drei Bauformen im Vergleich.',
  title: 'Monoblock oder Split? Aggregat für Kühlzellen | Europaneel',
  description: 'Monoblock, Huckepack oder Split: Wo die Kältetechnik sitzt, wohin die Abwärme geht, wie aufwendig die Installation ist und wann welche Bauform passt.',
  h1: 'Monoblock, Huckepack oder Split? Welches Kälteaggregat zur Kühlzelle passt',
  lead: 'Alle drei Bauformen kühlen zuverlässig. Der Unterschied liegt im Aufstellort der Technik, im Weg der Abwärme und im Aufwand für die Installation. Dieser Artikel ordnet die Unterschiede ein. Die Auslegung selbst gehört in die Fachplanung.',
  body: () => `
${note('Kurz gesagt', '<p>Kleinere und mittlere Zellen kommen meist mit einem steckerfertigen Huckepack- oder Monoblock-Gerät aus, das ist der einfachste Weg. Eine Split-Lösung lohnt sich, wenn der Kältebedarf groß ist, der Aufstellraum warm ist oder die Abwärme ins Freie soll.</p>', 'red', 'info')}
<h2 id="bauformen">Die drei Bauformen</h2>
<h3 id="huckepack">Huckepack</h3>
<p>Ein steckerfertiges Gerät, das in die Zellenwand eingehängt wird. Vor Ort werden keine Kältemittelleitungen verlegt. Die Abwärme geht in den Raum, in dem die Zelle steht.</p>
<h3 id="monoblock">Monoblock</h3>
<p>Ein kompaktes Gerät mit werkseitig gefülltem, geschlossenem Kältekreis. Auch hier entfallen Kältemittelleitungen vor Ort, und auch hier bleibt die Abwärme im Aufstellraum.</p>
<h3 id="split">Split</h3>
<p>Der Verflüssigungssatz steht außerhalb, der Verdampfer sitzt in der Zelle. Beide sind über Kältemittelleitungen verbunden, die vor Ort von zertifiziertem Fachpersonal verlegt werden. Die Abwärme entsteht dort, wo der Verflüssigungssatz steht, zum Beispiel im Freien.</p>
<h2 id="vergleich">Der Vergleich auf einen Blick</h2>
${cmp(['', 'Huckepack', 'Monoblock', 'Split'], [
  ['Aufbau', 'steckerfertig, in die Zellenwand eingehängt', 'kompakt, geschlossener Kältekreis ab Werk', 'Verflüssigungssatz außen, Verdampfer in der Zelle'],
  ['Abwärme', 'in den Aufstellraum', 'in den Aufstellraum', 'am Standort des Verflüssigungssatzes'],
  ['Installation', 'gering, keine Kältemittelleitungen vor Ort', 'gering, keine Kältemittelleitungen vor Ort', 'höher, Kältemittelleitungen verlegt zertifiziertes Fachpersonal'],
  ['Typisch für', 'kleinere und mittlere Zellen', 'kleinere und mittlere Zellen', 'hoher Kältebedarf, warmer Aufstellraum, Kühlhaus'],
], { label: 'Vergleich der Aggregat-Bauformen' })}
${werkzeug('Kältetechnik-Berater', 'Vier Fragen zu Aufstellort, Abwärme, Geräusch und Kältebedarf zeigen, welche Bauform zu Ihren Angaben passt.', '/rechner/kaeltetechnik/', 'Berater öffnen')}
<h2 id="auswahl">Woran sich die Wahl entscheidet</h2>
<h3 id="kaeltebedarf">Kältebedarf</h3>
<p>Volumen, Solltemperatur, Häufigkeit der Türöffnungen und die Menge täglich eingelagerter Ware bestimmen, wie viel Kälteleistung nötig ist. Das Volumen allein reicht für die Auswahl nicht aus. Deshalb nennt der Konfigurator kein Aggregatmodell, sondern nimmt Ihren Wunsch und die Randbedingungen für das Angebot auf.</p>
<h3 id="aufstellort">Aufstellort und Abwärme</h3>
<p>Ein steckerfertiges Gerät gibt seine Wärme in den Aufstellraum der Zelle ab. Ohne ausreichende Belüftung wird dieser Raum wärmer, und das Aggregat arbeitet weniger wirtschaftlich. Soll es am Aufstellort leise bleiben oder fehlt der Platz für die Abwärme, kommt ein außen aufgestellter Verflüssigungssatz infrage.</p>
<h3 id="tiefkuehlung">Tiefkühlung</h3>
<p>Im Tiefkühlbereich vereist der Verdampfer und wird deshalb regelmäßig abgetaut. Abtauung und Kältemittel werden bei der Auslegung mit festgelegt. Mehr zum Minusbereich unter <a href="/tiefkuehlzellen/">Tiefkühlzellen</a>.</p>
<h2 id="fgase">Kältemittel und F-Gase-Verordnung</h2>
<p>Welche Kältemittel in neuen Geräten zulässig sind, regelt die F-Gase-Verordnung (EU) 2024/573. Sie schränkt klimaschädliche Kältemittel schrittweise ein, weshalb steckerfertige Geräte heute häufig mit natürlichen Kältemitteln wie Propan (R290) arbeiten. Bestehende Anlagen dürfen weiter betrieben werden. Die Fristen im Einzelnen stehen auf der Seite <a href="/kaelteaggregate/">Kälteaggregate</a>. Diese Übersicht ersetzt keine Rechtsberatung.</p>
<h2 id="angaben">Welche Angaben wir für das Angebot brauchen</h2>
${checks([
  'Maße der Zelle und gewünschte Solltemperatur',
  'Welche Ware, wie viel davon täglich neu und wie warm sie eingelagert wird',
  'Wie oft die Tür geöffnet wird',
  'Aufstellort: im Gebäude oder im Freien, Belüftung des Raums',
  'Stromanschluss vor Ort: 230 V oder 400 V, falls bekannt',
  'Wohin das Kondenswasser abgeleitet werden kann',
])}
<p>Im Konfigurator geben Sie Bauform, Aufstellort, Stromanschluss und Türöffnungen als Wunsch an oder wählen „Beratung gewünscht“. Das passende Aggregat nennen wir im schriftlichen Angebot, zusammen mit Zelle, Tür, Lieferung und Montage. Die Bauformen und unser Angebot finden Sie unter <a href="/kaelteaggregate/">Kälteaggregate</a>.</p>
${konfig('Zelle konfigurieren und die gewünschte Kältetechnik gleich mit angeben. Die Kältetechnik ist im Richtpreis nicht enthalten.')}`,
  faq: [
    { q: 'Zeigt der Konfigurator einen Preis für die Kältetechnik?', a: 'Nein. Der Richtpreis umfasst Paneele und Tür. Die Kältetechnik nehmen wir dort als Wunsch auf und bieten sie nach Prüfung Ihrer Angaben schriftlich an.' },
    { q: 'Wohin geht die Abwärme?', a: 'Huckepack- und Monoblock-Geräte erwärmen den Aufstellraum der Zelle, der deshalb gut belüftet sein muss. Bei einer Split-Anlage fällt die Wärme am Verflüssigungssatz an, der zum Beispiel im Freien steht.' },
    { q: 'Lässt sich ein vorhandenes Aggregat an einer neuen Zelle weiterverwenden?', a: 'Das entscheiden Zustand, Leistung und Kältemittel des Geräts. Bestehende Anlagen dürfen grundsätzlich weiter betrieben werden. Ob das Gerät zur neuen oder erweiterten Zelle passt, prüfen wir im Einzelfall.' },
  ],
  related: [
    { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Huckepack, Monoblock und Split bei Europaneel.' },
    { href: '/ratgeber/kuehlzelle-stromverbrauch/', tag: 'Ratgeber', title: 'Stromverbrauch einer Kühlzelle', text: 'Wovon der Energiebedarf abhängt.' },
    { href: '/kuehlhausbau/', tag: 'Projekte', title: 'Kühlhausbau', text: 'Kältetechnik für mehrzellige Anlagen.' },
  ],
});

/* ------------------------------------------------------------------ 6 Tür planen */
const tuer = article({
  path: '/ratgeber/kuehlraumtuer-planen/', short: 'Kühlraumtür planen', topic: 'Türen', photo: 'kuehlzelle-anthrazit-schiebetuer', published: NEU,
  teaser: 'Drehtür oder Schiebetür, Durchgangsbreite nach Transportmittel, Anschlag, Schwelle und die Tür für den Tiefkühlbereich.',
  title: 'Kühlraumtür planen: Drehtür oder Schiebetür? | Europaneel',
  description: 'Kühlraumtür planen: Drehtür oder Schiebetür, Durchgangsbreite nach Transportmittel, Anschlag links oder rechts, Schwelle und Tür für den Tiefkühlbereich.',
  h1: 'Die richtige Tür für die Kühlzelle: Bauart, Breite, Anschlag',
  lead: 'Die Tür ist das meistgenutzte Bauteil einer Kühlzelle und zugleich die größte Schwachstelle für Kälteverluste. Fünf Entscheidungen legen fest, ob sie zum Arbeitsalltag passt.',
  body: () => `
<h2 id="bauart">1. Drehtür oder Schiebetür?</h2>
<p>Entscheidend sind die Öffnungsbreite, der Platz vor der Zelle und was durch die Tür bewegt wird. Eine Drehtür schwenkt nach außen und braucht dafür freien Raum vor der Tür. Eine Schiebetür gleitet seitlich an der Wand entlang und braucht freie Wandfläche neben der Öffnung.</p>
${cmp(['', 'Drehtür', 'Schiebetür'], [
  ['Öffnung', 'schwenkt nach außen', 'gleitet seitlich an der Wand entlang'],
  ['Platzbedarf', 'Schwenkbereich vor der Tür', 'freie Wandfläche neben der Öffnung'],
  ['Übliche Breiten', '75 bis 120 cm', '150 bis 250 cm, auf Anfrage'],
  ['Verkehr', 'Personen, Rollwagen', 'Rollwagen, Hubwagen, Stapler'],
  ['Typischer Einsatz', 'kleinere und mittlere Zellen', 'Kühllager, Kühlhäuser, mehrzellige Anlagen'],
], { label: 'Vergleich Drehtür und Schiebetür' })}
<h2 id="breite">2. Durchgangsbreite nach Transportmittel</h2>
<p>Überlegen Sie, was regelmäßig durch die Tür muss. Für Personen mit Kisten und für Rollwagen genügt in der Regel eine Drehtür. Wo Hubwagen oder Stapler fahren, sind die breiten Öffnungen einer Schiebetür die bessere Wahl. Messen Sie das breiteste Transportmittel samt Ladung und planen Sie Bewegungsraum ein. Eine zu schmale Tür bremst jeden Arbeitstag.</p>
<p>Drehtüren wählen Sie im Konfigurator in neun Formaten von 75 × 175 bis 120 × 220 cm (Breite × Höhe). Schiebetüren bieten wir auf Anfrage an, Format und Verfügbarkeit nennen wir im Angebot. Die Formatübersicht steht unter <a href="/kuehlhaustueren/">Kühlhaustüren</a>. Sondermaße sind auf Anfrage möglich. Achten Sie darauf, dass die Türhöhe zur Wandhöhe der Zelle passt.</p>
<h2 id="anschlag">3. Anschlag links oder rechts</h2>
<p>Mit Anschlag ist die Seite gemeint, auf der die Bänder der Tür montiert sind. Geben Sie ihn mit Blick von außen auf die Tür an: Bänder links bedeutet Anschlag links. Wählen Sie die Seite so, dass die geöffnete Tür den Laufweg nicht versperrt. Wir liefern beide Varianten.</p>
<h2 id="schwelle">4. Mit oder ohne Schwelle</h2>
<p>Eine Schwelle verbessert den unteren Abschluss. Fahren Rollwagen oder Hubwagen durch die Tür, ist die Ausführung ohne Schwelle häufig die praktischere. Hat die Zelle ein Bodenelement, liegt der Zellenboden höher als der Hallenboden, der Zugang erfolgt dann über eine Schwelle. Ohne Bodenelement ist der Zugang ebenerdig.</p>
<h2 id="tiefkuehl">5. Türen für den Tiefkühlbereich</h2>
<p>Jede Tür aus unserem Programm gibt es auch in der Ausführung für den Tiefkühlbereich. Für den Minusbereich werden Türen üblicherweise mit Rahmenheizung ausgeführt, damit die Dichtungen nicht anfrieren. Dazu gehört ein Druckausgleichsventil in der Zelle: Nach dem Schließen kühlt die eingeströmte Luft ab und zieht sich zusammen, das Ventil gleicht den Unterdruck aus, damit sich die Tür leicht öffnen lässt. Die Tiefkühl-Ausstattung nennen wir im Angebot. Mehr unter <a href="/tiefkuehlzellen/">Tiefkühlzellen</a>.</p>
<h2 id="sicherheit">Sicherheit und Kälteverlust</h2>
<p>Eine Kühlraumtür muss sich jederzeit von innen öffnen lassen, auch wenn sie von außen verschlossen ist. Welche Sicherheitseinrichtungen darüber hinaus nötig sind, ist je nach Anlage, Aufstellung und Hersteller zu prüfen; wir klären das im Angebot. Jede Türöffnung lässt außerdem warme Luft in die Zelle. Dichtungen in gutem Zustand und kurze Öffnungszeiten begrenzen diesen Verlust. Bei häufigem Öffnen hilft ein Streifenvorhang hinter der Tür, den Sie im Konfigurator als Zubehör vormerken können (Preis auf Anfrage).</p>
<h2 id="konfigurator">Tür im Konfigurator platzieren</h2>
<p>Im Konfigurator wählen Sie Bauart und Format, legen die Wand, die Position und den Anschlag fest und sehen die Tür in der 3D-Ansicht und im Grundriss. Drehtüren sind mit ihrem Aufpreis im Richtpreis enthalten, Schiebetüren und weitere Türen bieten wir auf Anfrage an.</p>
${konfig('Tür auswählen, auf der Wand verschieben und den Richtpreis sofort sehen.')}`,
  faq: [
    { q: 'Kann ich eine Kühlhaustür einzeln kaufen?', a: 'Ja, Türen bieten wir auch ohne Zelle an. Format und Verfügbarkeit nennen wir auf Anfrage, die Tür wird geliefert oder in Bottrop abgeholt.' },
    { q: 'Welche Tür gehört an eine Tiefkühlzelle?', a: 'Die Tür wird für den Minusbereich ausgeführt, üblicherweise mit Rahmenheizung, damit Dichtungen nicht anfrieren. Alle Türen aus unserem Programm sind auch für den Tiefkühlbereich lieferbar.' },
    { q: 'Sind Türen im Richtpreis des Konfigurators enthalten?', a: 'Drehtüren können Sie im Konfigurator direkt auswählen, ihr Aufpreis ist im Richtpreis enthalten. Schiebetüren bieten wir auf Anfrage an.' },
  ],
  related: [
    { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlhaustüren', text: 'Formate, Ausführungen und Anfrage.' },
    { href: '/ratgeber/kuehlzelle-planen/', tag: 'Ratgeber', title: 'Kühlzelle planen', text: 'Checkliste vor dem Aufmaß.' },
    { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Zelle und Tür als Einheit planen.' },
  ],
});

/* ------------------------------------------------------------------ 7 Stromverbrauch */
const strom = article({
  path: '/ratgeber/kuehlzelle-stromverbrauch/', short: 'Stromverbrauch', topic: 'Energie', photo: 'kuehlanlage-gruen-praxis', published: NEU,
  teaser: 'Dämmung, Temperaturdifferenz, Türöffnungen, Ware und Aufstellort: die Einflussgrößen, ohne Fantasiezahlen.',
  title: 'Stromverbrauch Kühlzelle: wovon er abhängt | Europaneel',
  description: 'Wie viel Strom braucht eine Kühlzelle? Die Einflussgrößen im Überblick: Dämmung, Temperaturdifferenz, Türöffnungen, eingelagerte Ware und Aufstellort.',
  h1: 'Wie viel Strom braucht eine Kühlzelle?',
  lead: 'Eine ehrliche Antwort kommt ohne Pauschalzahl aus. Der Stromverbrauch einer Kühlzelle ergibt sich aus der Wärme, die in die Zelle gelangt, und aus der Kältetechnik, die sie wieder abführt. Dieser Artikel erklärt die Einflussgrößen und woran Sie selbst drehen können.',
  body: () => `
${note('Warum hier keine Zahl steht', '<p>Zwei Zellen mit gleichen Maßen können sehr unterschiedlich viel Strom brauchen, je nach Temperatur, Umgebung, Nutzung und Aggregat. Eine seriöse Verbrauchsangabe setzt die Auslegung der Kältetechnik für den konkreten Fall voraus. Deshalb nennen wir an dieser Stelle keine Werte.</p>', 'red', 'info')}
<h2 id="prinzip">Das Prinzip: Wärme, die hineinkommt, muss wieder hinaus</h2>
<p>Ein Kälteaggregat erzeugt keine Kälte, es transportiert Wärme aus der Zelle nach draußen. Je mehr Wärme in die Zelle gelangt, desto länger läuft das Aggregat. Die Wärme kommt auf fünf Wegen hinein.</p>
<h2 id="daemmung">1. Dämmung: Paneelstärke und Fläche</h2>
<p>Durch Wände, Decke und Boden fließt ständig Wärme, auch wenn die Tür geschlossen bleibt. Wie viel, bestimmen die Paneelfläche und der U-Wert des Paneels. Dickere Paneele lassen weniger Wärme durch. Wie der U-Wert zu lesen ist, zeigt der Ratgeber <a href="/ratgeber/paneelstaerke-kuehlzelle/">Welche Paneelstärke braucht eine Kühlzelle?</a></p>
${werkzeug('Stromverbrauchsrechner', 'Den Wärmestrom durch die Hülle Ihrer Zelle abschätzen und Stromkosten aus den Daten Ihres Aggregats berechnen. Schätzwerte mit offenen Annahmen.', '/rechner/kuehlzelle-stromverbrauch/', 'Rechner öffnen')}
<h2 id="differenz">2. Temperaturdifferenz: Solltemperatur und Umgebung</h2>
<p>Der Wärmestrom durch die Hülle wächst mit dem Unterschied zwischen Innen- und Außentemperatur. Eine Tiefkühlzelle arbeitet gegen eine deutlich größere Differenz als eine Kühlzelle. Dieselbe Zelle braucht neben einer warmen Küche mehr Energie als in einem kühlen Lager. Die Umgebung gehört deshalb genauso in die Planung wie die Solltemperatur.</p>
<h2 id="tuer">3. Türöffnungen</h2>
<p>Türen und Fugen gehören zu den größten Wärmeeinträgen einer Kühlzelle. Bei jedem Öffnen strömt warme, feuchte Luft hinein. Wie stark das ins Gewicht fällt, hängt davon ab, wie oft und wie lange die Tür offen steht. Intakte Dichtungen, kurze Öffnungszeiten und bei häufigem Öffnen ein Streifenvorhang verringern den Eintrag. Zur Auswahl der Tür: <a href="/ratgeber/kuehlraumtuer-planen/">Die richtige Tür für die Kühlzelle</a>.</p>
<h2 id="ware">4. Warm eingebrachte Ware</h2>
<p>Ware, die wärmer ist als die Zelle, bringt Wärme mit. Entscheidend sind die Menge, die täglich neu hineinkommt, und ihre Temperatur beim Einlagern. Ein Betrieb mit täglicher Anlieferung fordert die Kältetechnik stärker als ein Lager mit seltenem Warenwechsel.</p>
<h2 id="aufstellort">5. Aufstellort und Abwärme des Aggregats</h2>
<p>Steckerfertige Huckepack- und Monoblock-Geräte geben ihre Abwärme an den Raum ab, in dem die Zelle steht. Ist der Raum klein oder schlecht belüftet, heizt er sich auf und das Aggregat arbeitet ineffizient. Bei einer Split-Anlage steht der Verflüssigungssatz außerhalb, die Abwärme bleibt also draußen. Die Bauformen vergleicht der Ratgeber <a href="/ratgeber/monoblock-oder-split/">Monoblock, Huckepack oder Split?</a></p>
<h2 id="tiefkuehlung">Besonderheit Tiefkühlung</h2>
<p>Im Minusbereich kommen Verbraucher hinzu, die es bei Pluskühlung nicht gibt: Tiefkühlaggregate tauen den Verdampfer regelmäßig ab, Tiefkühltüren werden üblicherweise mit Rahmenheizung ausgeführt, und das Druckausgleichsventil ist beheizt. Zusammen mit der größeren Temperaturdifferenz erklärt das, warum eine <a href="/tiefkuehlzellen/">Tiefkühlzelle</a> bei gleichen Maßen mehr Energie braucht als eine Kühlzelle.</p>
<h2 id="senken">Was Sie selbst beeinflussen können</h2>
${checks([
  'Paneelstärke passend zu Solltemperatur und Umgebung wählen',
  'Zelle nicht größer und nicht kälter betreiben als nötig',
  'Aufstellort möglichst kühl und gut belüftet wählen',
  'Türöffnungen kurz halten, Dichtungen in Ordnung halten',
  'Bei häufigem Öffnen einen Streifenvorhang vorsehen',
  'Ware möglichst vorgekühlt einlagern',
])}
<h2 id="angebot">Wie Sie zu einer belastbaren Aussage kommen</h2>
<p>Für die Auslegung der <a href="/kaelteaggregate/">Kältetechnik</a> brauchen wir Maße, Solltemperatur, Ware, Öffnungshäufigkeit und Aufstellort. Im Konfigurator können Sie diese Angaben zusammen mit der Zelle erfassen. Sie ändern den Richtpreis nicht, fließen aber in das Angebot ein. Mit dem ausgelegten Aggregat lässt sich dann auch über den zu erwartenden Verbrauch sprechen.</p>
${konfig('Zelle konfigurieren und Angaben zu Temperatur, Türöffnungen und Aufstellort gleich mitgeben.')}`,
  faq: [
    { q: 'Warum nennt Europaneel keinen Stromverbrauch pro Kubikmeter?', a: 'Weil eine solche Zahl ohne Temperatur, Umgebung, Nutzung und Aggregat nichts aussagt. Eine belastbare Angabe braucht die Auslegung der Kältetechnik für den konkreten Fall.' },
    { q: 'Braucht eine Tiefkühlzelle mehr Strom als eine Kühlzelle?', a: 'Bei gleichen Maßen und gleicher Nutzung ja: Die Temperaturdifferenz zur Umgebung ist größer, dazu kommen Abtauung, Rahmenheizung der Tür und das beheizte Druckausgleichsventil.' },
    { q: 'Spart ein dickeres Paneel Strom?', a: 'Ein dickeres Paneel lässt weniger Wärme durch die Fläche. Wie viel das im Betrieb ausmacht, hängt davon ab, welchen Anteil Türöffnungen und eingelagerte Ware am gesamten Wärmeeintrag haben.' },
  ],
  related: [
    { href: '/kaelteaggregate/', tag: 'Kältetechnik', title: 'Kälteaggregate', text: 'Bauformen, Abwärme und Auslegung.' },
    { href: '/ratgeber/paneelstaerke-kuehlzelle/', tag: 'Ratgeber', title: 'Welche Paneelstärke?', text: 'Dämmstärke und U-Wert.' },
    { href: '/kuehlhaustueren/', tag: 'Komponenten', title: 'Kühlhaustüren', text: 'Dreh- und Schiebetüren ab Lager.' },
  ],
});

/* ------------------------------------------------------------------ 8 Häufige Fehler */
const fehler = article({
  path: '/ratgeber/kuehlzelle-fehler-vermeiden/', short: 'Häufige Fehler', topic: 'Planung', photo: 'kuehlzelle-tuerreihe-praxis', pos: 'center 40%', published: NEU,
  teaser: 'Acht typische Stolperfallen von der Paneelstärke bis zum Einbringweg, und wie Sie sie vor der Bestellung ausräumen.',
  title: 'Kühlzelle kaufen: 8 häufige Fehler vermeiden | Europaneel',
  description: 'Acht häufige Fehler bei Planung und Kauf einer Kühlzelle: zu dünne Paneele, fehlender Boden, Abwärme, zu schmale Tür, Einbringweg. So vermeiden Sie sie.',
  h1: 'Die häufigsten Fehler bei Planung und Kauf einer Kühlzelle',
  lead: 'Die meisten Probleme lassen sich vor der Bestellung ausräumen. Diese acht Punkte tauchen in der Praxis immer wieder auf. Zu jedem steht, worauf es ankommt und wo Sie mehr dazu finden.',
  body: () => `
<h2 id="paneel">1. Paneelstärke zu knapp gewählt</h2>
<p>Ist ein Paneel für die Temperaturdifferenz zu dünn, steigt der Kältebedarf dauerhaft. Außerdem kann die Außenseite so kalt werden, dass sich Kondensat bildet, an Fugen und Anschlüssen auch Eis. Maßgeblich sind Solltemperatur, Umgebung und die Freigabe des Paneelherstellers. Für den Tiefkühlbereich sind in der Regel dickere Paneele als 80 mm nötig. Mehr dazu: <a href="/ratgeber/paneelstaerke-kuehlzelle/">Welche Paneelstärke braucht eine Kühlzelle?</a></p>
<h2 id="boden">2. Tiefkühlung ohne gedämmten Boden geplant</h2>
<p>Ohne Bodendämmung zieht der Frost in den Untergrund. Eine <a href="/tiefkuehlzellen/">Tiefkühlzelle</a> hat deshalb immer ein isoliertes Bodenelement. Der Konfigurator setzt es bei Tiefkühlung automatisch. Wer eine Pluskühlzelle ohne Boden später auf Tiefkühlung umstellen will, kommt in der Regel nicht ohne Umbau aus.</p>
<h2 id="untergrund">3. Untergrund nicht geprüft</h2>
<p>Eine Zelle ohne Bodenelement braucht einen ebenen, tragfähigen Boden. Auch Bodenelemente dürfen nur auf einer ebenen, waagerechten Fläche stehen. Ein unebener Untergrund muss vor der Montage ausgeglichen werden. Das ist eine bauseitige Leistung, die im Zeitplan stehen sollte.</p>
<h2 id="abwaerme">4. Abwärme des Aggregats vergessen</h2>
<p>Steckerfertige Aggregate geben ihre Wärme an den Raum ab, in dem die Zelle steht. In einem kleinen oder schlecht belüfteten Raum heizt sich die Luft auf, das Aggregat arbeitet ineffizient. Klären Sie früh, wohin die Abwärme gehen kann, oder planen Sie eine Split-Lösung. Mehr dazu: <a href="/ratgeber/monoblock-oder-split/">Monoblock, Huckepack oder Split?</a></p>
<h2 id="tuer">5. Tür zu schmal oder falsch angeschlagen</h2>
<p>Die Tür richtet sich nach dem, was hindurch muss: Personen, Rollwagen, Hubwagen oder Stapler. Eine zu schmale Tür bremst jeden Arbeitstag, ein falscher Anschlag versperrt den Laufweg. Geben Sie die Anschlagseite immer von außen gesehen an. Mehr dazu: <a href="/ratgeber/kuehlraumtuer-planen/">Die richtige Tür für die Kühlzelle</a>.</p>
<h2 id="einbringung">6. Einbringweg nicht bedacht</h2>
<p>Die Paneele werden einzeln angeliefert und vor Ort montiert. Passen sie nicht durch Zufahrt, Türen, Treppenhaus oder Aufzug, steht die Montage. Prüfen Sie den Weg vom Lieferfahrzeug bis zum Aufstellort und halten Sie eine Fläche zum Ablegen frei.</p>
<h2 id="abstand">7. Kein Abstand zu Wand und Decke</h2>
<p>Zu Gebäudewänden und zur Decke braucht die Zelle Abstand, damit Luft zirkulieren kann. Wie viel, ist je nach Anlage, Aufstellung und Hersteller zu prüfen; wir klären das im Angebot. Wer das Außenmaß der Zelle exakt auf die Raummaße legt, hat diesen Abstand nicht. Rechnen Sie ihn bei Länge, Breite und Höhe ein.</p>
<h2 id="anschluesse">8. Strom, Kondenswasser und Sicherheit zu spät geklärt</h2>
<p>Das Aggregat braucht einen passenden Stromanschluss, den eine Elektrofachkraft herstellt. Der Verdampfer erzeugt Kondenswasser, das abgeleitet werden muss. Und die Tür muss sich jederzeit von innen öffnen lassen. Je nach Größe und Temperatur kommen Sicherheitseinrichtungen hinzu, die im Angebot geprüft werden. Die Temperaturüberwachung und ihre Dokumentation liegen beim Betreiber.</p>
<h2 id="vorgehen">So gehen Sie sicher vor</h2>
${checks([
  'Ware, Solltemperatur und Öffnungsrhythmus notieren',
  'Aufstellort, Untergrund und Abstände prüfen',
  'Tür nach Transportmittel wählen, Anschlag von außen gesehen angeben',
  'Aufstellort des Aggregats und Abführung der Abwärme klären',
  'Einbringweg vom Lieferfahrzeug bis zum Aufstellort ablaufen',
])}
<p>Die ausführliche Fassung steht in der <a href="/ratgeber/kuehlzelle-planen/">Checkliste zum Planen einer Kühlzelle</a>. Offene Punkte klären wir mit Ihnen im Gespräch und beim Aufmaß, mehr dazu unter <a href="/kuehlzellen-montage/">Planung &amp; Montage</a>.</p>
${konfig('Mit Maßen, Boden und Tür in wenigen Minuten zum Netto-Richtpreis.')}`,
  faq: [
    { q: 'Was ist der teuerste Fehler?', a: 'Das lässt sich nicht pauschal sagen. Aufwendig zu korrigieren sind vor allem Entscheidungen an der Hülle: eine zu knappe Paneelstärke oder ein fehlender gedämmter Boden lassen sich später in der Regel nur mit Umbau beheben.' },
    { q: 'Hilft Europaneel bei der Planung?', a: 'Ja. Beratung, Aufmaß, Planung, Lieferung und Montage kommen von uns, auf Wunsch inklusive Kältetechnik. Für einen ersten Richtpreis genügen Kühlart, Boden, Maße und Tür im Konfigurator.' },
  ],
  related: [
    { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Aufbau, Optionen und Ablauf.' },
    { href: '/kuehlzellen-montage/', tag: 'Service', title: 'Planung & Montage', text: 'Aufmaß, Lieferung und Aufbau.' },
    { href: '/kontakt.html', tag: 'Kontakt', title: 'Projekt besprechen', text: 'Fragen direkt mit uns klären.' },
  ],
});

/* ------------------------------------------------------------------ Übersicht */
const ARTICLES = [kosten, planen, staerke, aggregat, tuer, strom, fehler, kuehlraum];
const GLOSSAR = [
  ['Kühlzelle', 'Eigenständige, begehbare Konstruktion aus Sandwichpaneelen, die in einen Raum oder eine Halle gestellt und aktiv gekühlt wird. Mehr unter <a href="/kuehlzellen/">Kühlzellen</a>.'],
  ['Kühlraum', 'Im Alltag oft gleichbedeutend mit Kühlzelle. Im engeren Sinn ein Raum des Gebäudes, dessen Wände, Decke und Boden nachträglich gedämmt wurden. Siehe <a href="/ratgeber/kuehlraum-bauen/">Kühlraum bauen</a>.'],
  ['Kühlhaus', 'Größere Anlage mit mehreren Zellen oder Temperaturzonen, meist in einer Halle und mit Schiebetüren für den Warenfluss. Siehe <a href="/kuehlhausbau/">Kühlhausbau</a>.'],
  ['Kombizelle', 'Kühlbereich und Tiefkühlbereich nebeneinander in einer Anlage.'],
  ['U-Wert', 'Wärmedurchgangskoeffizient in W/(m²·K): wie viel Wärme pro Quadratmeter und Kelvin Temperaturunterschied durch ein Bauteil fließt. Kleiner ist besser.'],
  ['Sandwichpaneel', 'Bauelement aus zwei Deckschichten, meist beschichtetes Stahlblech, und einem Dämmkern aus PUR, PIR oder Mineralwolle.'],
  ['Unterfrierschutz', 'Maßnahmen, die verhindern, dass bei Tiefkühlung Frost in den Untergrund zieht, etwa gedämmte Bodenelemente oder eine Bodenheizung.'],
  ['Druckausgleichsventil', 'Beheiztes Ventil in Tiefkühlzellen, das den Unterdruck nach dem Schließen der Tür ausgleicht.'],
  ['Rahmenheizung', 'Heizung im Türrahmen von Tiefkühltüren, die verhindert, dass Dichtungen anfrieren.'],
  ['Huckepack-Aggregat', 'Steckerfertiges Kälteaggregat, das in die Zellenwand eingehängt wird.'],
  ['Monoblock', 'Kompaktes Kälteaggregat mit werkseitig gefülltem, geschlossenem Kältekreis.'],
  ['Split-Anlage', 'Kältetechnik mit getrenntem Verflüssigungssatz (außen) und Verdampfer (in der Zelle), verbunden über Kältemittelleitungen.'],
];
const hub = {
  path: '/ratgeber/', title: 'Kühlzellen-Ratgeber: Kosten, Technik, Planung | Europaneel',
  description: 'Fachwissen zu Kühlzellen und Kühlräumen: Kosten, Paneelstärke, Planung, Türen, Kältetechnik und Stromverbrauch. Sachlich erklärt von Europaneel.',
  updated: UPD, pageType: 'CollectionPage', crumbs: [['Ratgeber', '/ratgeber/']], ogPhoto: 'kuehlanlage-schiebetuer-praxis',
  render: () => `${serviceHero({
    eyebrow: 'Ratgeber',
    title: 'Fachwissen rund um Kühlzellen und Kühlräume',
    lead: 'Antworten auf die Fragen, die vor jedem Kühlzellen-Projekt stehen: Was kostet das, welche Paneelstärke passt, welche Tür, welches Aggregat? Sachlich, nachvollziehbar und ohne Verkaufsfloskeln.',
    photo: 'kuehlanlage-schiebetuer-praxis', cap: 'Mehrteilige Kühlanlage mit Schiebetür in einer Halle',
    facts: [
      ['Umfang', `${ARTICLES.length} Fachartikel`],
      ['Themen', 'Kosten, Technik, Planung'],
      ['Stand', 'Dezember 2026'],
      ['Herausgeber', 'Europaneel GmbH, Bottrop'],
    ],
  })}
<section class="sec" aria-labelledby="art-t"><div class="container">
  ${secHead({ eyebrow: 'Artikel', id: 'art-t', title: 'Alle Ratgeber-Artikel', text: 'Jeder Artikel beantwortet eine Frage und führt zu den passenden Leistungsseiten und zum Konfigurator.' })}
  <div class="mcards" style="margin-top:0">${ARTICLES.map((a, i) => mediaCard({ href: a.path, photo: a.photo, pos: a.pos, alt: '', title: a.article.headline, text: `<span class="sol__tag">${a.topic}</span><br>${a.teaser}`, more: 'Artikel lesen', d: i % 3 })).join('')}</div>
</div></section>
${konfigBand({ title: 'Vom Wissen zum Richtpreis.', text: 'Im Konfigurator wählen Sie Kühlart, Maße, Boden, Paneelstärke und Tür. Der Netto-Richtpreis für Paneele und Tür steht sofort daneben, die Zelle sehen Sie in 3D und im Grundriss.' })}
<section class="sec" aria-labelledby="tools-t"><div class="container">
  ${secHead({ eyebrow: 'Planungshilfen', id: 'tools-t', title: 'Rechner und Berater', text: 'Vier Werkzeuge für die Fragen vor der Anfrage. Sie rechnen im Browser, ohne Registrierung, mit offenen Annahmen.' })}
  <div class="tool-cards">${WERKZEUGE.map((w, i) => `<a class="card card--link tool-card" href="${w.p.path}" data-reveal${i % 2 ? ' data-reveal-d="1"' : ''}><span class="card__icon">${icon(w.ic)}</span><h3>${w.name}</h3><p>${w.text}</p><span class="link-arrow">Öffnen${icon('arrow-right')}</span></a>`).join('')}</div>
</div></section>
<section class="sec sec--surface" aria-labelledby="glos-t"><div class="container split">
  <div>${secHead({ eyebrow: 'Glossar', id: 'glos-t', title: 'Begriffe kurz erklärt', stack: true, text: 'Kühlzelle, Kühlraum, Kühlhaus: Die drei Begriffe werden oft gleich verwendet. Hier steht, was jeweils gemeint ist.' })}</div>
  <dl class="glossary" data-reveal>${GLOSSAR.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>
</div></section>
<section class="sec--sm"><div class="container">${related([
  { href: '/kuehlzellen/', tag: 'Lösungen', title: 'Kühlzellen nach Maß', text: 'Pluskühlung, mit oder ohne Boden.' },
  { href: '/tiefkuehlzellen/', tag: 'Minusbereich', title: 'Tiefkühlzellen', text: 'Mit isoliertem Boden und Tiefkühltür.' },
  { href: '/kuehlzellen-montage/', tag: 'Service', title: 'Planung & Montage', text: 'Aufmaß, Lieferung und Aufbau.' },
])}</div></section>
${ctaBand()}`,
};

export default [hub, ...ARTICLES];
