# Zuschnitte von Projektfotos (Korrekturrunde 5, 12.12.2026). Aufruf: python _build/zuschnitt.py  (braucht Pillow >= 11.3)
# Die Originale in _build/src-img/ bleiben unverändert. Aus jedem Zuschnitt entsteht eine neue Quelldatei in _build/src-img/
# sowie AVIF/WebP in den üblichen Breiten unter assets/img/. Früher veröffentlichte Bildadressen (ALT_NAMEN) werden als
# Kopie des Zuschnitts weiter ausgeliefert, damit keine alte Adresse 404 liefert. In Seiten werden sie nicht verwendet.
import os, shutil
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '_build', 'src-img'); OUT = os.path.join(ROOT, 'assets', 'img')
# neuer Name: (Original, Ausschnitt links/oben/rechts/unten in Pixeln des Originals)
ZUSCHNITTE = {
    'kuehlzelle-drehtuer-ausschnitt': ('kuehlzelle-drehtuer-kompakt', (0, 245, 1200, 1000)),
    'kuehlanlage-wandaggregate-halle': ('kuehlanlage-monoblock-aggregate', (0, 92, 1600, 892)),
}
# alte Bildadresse (ohne Breite und Endung) -> Zuschnitt, dessen Dateien unter dem alten Namen kopiert werden
ALT_NAMEN = {
    'kuehlzelle-drehtuer-auffahrrampe': ('kuehlzelle-drehtuer-ausschnitt', [480, 800, 1200]),
    'kuehlanlage-monoblock-aggregate': ('kuehlanlage-wandaggregate-halle', [480, 800, 1200, 1600]),
}
BREITEN = [480, 800, 1200, 1600]

for name, (orig, box) in ZUSCHNITTE.items():
    im = Image.open(os.path.join(SRC, orig + '.jpeg')).convert('RGB').crop(box)
    im.save(os.path.join(SRC, name + '.jpeg'), quality=92, subsampling=0)
    w, h = im.size
    breiten = sorted(set([b for b in BREITEN if b < w] + [min(w, 1600)]))
    for b in breiten:
        r = im if b == w else im.resize((b, round(h * b / w)), Image.LANCZOS)
        r.save(os.path.join(OUT, f'{name}-{b}.webp'), quality=76, method=6)
        r.save(os.path.join(OUT, f'{name}-{b}.avif'), quality=52, speed=4)
    print(name, w, h, breiten)
for alt, (neu, breiten) in ALT_NAMEN.items():
    for b in breiten:
        for ext in ('webp', 'avif'):
            shutil.copyfile(os.path.join(OUT, f'{neu}-{b}.{ext}'), os.path.join(OUT, f'{alt}-{b}.{ext}'))
    print('alte Adresse', alt, '->', neu)
