# C332 · every world's settled state: sticks with head (red), middles (blue), tail (yellow); solvent faint grey. python3 render.py
import json, numpy as np
from PIL import Image, ImageDraw
D = '/tmp/c332-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (70, 75, 90)]; SP = 0.04
def tile(tables, L, s, S=300):
    A = json.load(open(f'{D}/{tables}-L{L}-s{s}.json')); im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for n, x, y, th, kinds in A:
        c, sn = np.cos(th), np.sin(th); pts = [((x + c * (k - (n - 1) / 2) * SP) * S, 16 + (y + sn * (k - (n - 1) / 2) * SP) * S) for k in range(n)]
        if n == 1:
            X, Y = pts[0]; d.ellipse((X - 1.2, Y - 1.2, X + 1.2, Y + 1.2), fill=COLS[3]); continue
        if max(p[0] for p in pts) - min(p[0] for p in pts) > S / 2 or max(p[1] for p in pts) - min(p[1] for p in pts) > S / 2: continue
        d.line(pts, fill=(110, 110, 125), width=1); r = max(1.5, S / 260)
        for (X, Y), k in zip(pts, kinds): d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), f'middles {tables[3:]} · length {L} · seed {s}', fill=(230, 230, 230)); return im
S = 300
for tables in ['mid0.5', 'mid0']:
    im = Image.new('RGB', (4 * (S + 4), 3 * (S + 20)), (255, 255, 255))
    for i, L in enumerate([2, 3, 4]):
        for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(tables, L, s, S), (j * (S + 4), i * (S + 20)))
    im.save(f'sheet-{tables}.png')
for tables, L, s in [('mid0', 4, 1), ('mid0', 3, 1), ('mid0.5', 4, 1), ('mid0.5', 2, 1)]: tile(tables, L, s, 800).save(f'large-{tables}-L{L}-s{s}.png')
print('ok')
