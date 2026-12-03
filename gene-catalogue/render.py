# Gene catalogue · pictures. python3 render.py → catalogue/<gene>/strip.png (three starts in the box, one in the disc) and catalogue/index.png (one tile per gene, start 1, with its numbers).
import json, math, os
from PIL import Image, ImageDraw
C = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'catalogue')
COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
def tile(run, gene, S=300):
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); P = run['p']; oriented = gene.get('pairs') and any(('face' in t or 'align' in t) for p in gene['pairs'] for t in p['terms'])
    if run['world'] == 'box': pos = lambda x, y: (x * S, 16 + y * S)
    else: R = run['R']; pos = lambda x, y: ((x / (2 * R) + 0.5) * S, 16 + (y / (2 * R) + 0.5) * S); d.ellipse((0, 16, S, 16 + S), outline=(70, 70, 80))
    for x, y, k, th, u in P:
        X, Y = pos(x, y)
        if gene.get('state'): c = (240, 80, 70) if u > 0.5 else (90, 150, 240); r = S / 110 if u > 0.5 else S / 230; d.ellipse((X - r, Y - r, X + r, Y + r), fill=c); continue
        c = COLS[k % 4]
        if oriented: L = S / 110; d.line((X - math.cos(th) * L, Y - math.sin(th) * L, X + math.cos(th) * L, Y + math.sin(th) * L), fill=c, width=1)
        else: r = S / 260; d.ellipse((X - r, Y - r, X + r, Y + r), fill=c)
    d.text((4, 2), f"{run['world']} · start {run['start']}", fill=(230, 230, 230)); return im
names = sorted(n for n in os.listdir(C) if os.path.isdir(os.path.join(C, n)))
tiles = []
for n in names:
    e = json.load(open(f'{C}/{n}/entry.json')); runs = json.load(open(f'{C}/{n}/runs.json')); gene = json.load(open(f'{C}/../genes/{n}.json')); S = 300
    strip = Image.new('RGB', (4 * (S + 4), S + 16 + 22), (245, 245, 245)); dd = ImageDraw.Draw(strip)
    for j, r in enumerate(runs): strip.paste(tile(r, gene, S), (j * (S + 4), 0))
    dd.text((4, S + 20), f"{n} · {e['type']} · repeatability {e['repeatability']} · composability {e['composability']} · settled {e['settled']}", fill=(20, 20, 20)); strip.save(f'{C}/{n}/strip.png')
    tiles.append((n, e, tile(runs[0], gene, S)))
cols = 4; T = 300; rows = (len(tiles) + cols - 1) // cols
idx = Image.new('RGB', (cols * (T + 8) + 8, rows * (T + 16 + 46) + 8), (245, 245, 245)); d = ImageDraw.Draw(idx)
for k, (n, e, im) in enumerate(tiles):
    X, Y = 8 + (k % cols) * (T + 8), 8 + (k // cols) * (T + 16 + 46); idx.paste(im, (X, Y))
    st = [q for q in e['settleSteps'] if q is not None]; sp = f"settles ~{round(sum(st) / len(st))} steps" if st else 'does not settle by 3,000'
    d.text((X + 2, Y + T + 20), f"{n} · {e['type']}", fill=(20, 20, 20)); d.text((X + 2, Y + T + 34), f"repeat {e['repeatability']} · compose {e['composability']} · {sp}", fill=(70, 70, 70))
idx.save(f'{C}/index.png'); print('ok')
