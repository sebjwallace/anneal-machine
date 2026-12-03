# C330 · every world's settled state: each assembly drawn as its shape (thin grey edges) with coloured corners. python3 render.py
import json, numpy as np
from PIL import Image, ImageDraw
D = '/tmp/c330-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60)]; SIDE = 0.05
def corners(n):
    if n == 2: return [(-SIDE / 2, 0), (SIDE / 2, 0)]
    rad = SIDE / (2 * np.sin(np.pi / n)); return [(rad * np.cos(2 * np.pi * k / n), rad * np.sin(2 * np.pi * k / n)) for k in range(n)]
def tile(world, s, S=300, title=None):
    A = json.load(open(f'{D}/{world}-s{s}.json')); im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for n, x, y, th, kinds in A:
        c, sn = np.cos(th), np.sin(th); pts = [((x + c * ox - sn * oy) * S, 16 + (y + sn * ox + c * oy) * S) for ox, oy in corners(n)]
        if max(p[0] for p in pts) - min(p[0] for p in pts) > S / 2 or max(p[1] for p in pts) - min(p[1] for p in pts) > S / 2: continue  # across the wrap seam
        d.line(pts + ([pts[0]] if n > 2 else []), fill=(110, 110, 125), width=1)
        r = max(1.5, S / 260)
        for (X, Y), k in zip(pts, kinds): d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), title or f'{world} · seed {s}', fill=(230, 230, 230)); return im
S = 300; names = {2: 'sticks', 3: 'triangles', 4: 'squares', 5: 'pentagons', 'mixed': 'mixed'}
im = Image.new('RGB', (4 * (S + 4), 5 * (S + 20)), (255, 255, 255))
for i, w in enumerate([2, 3, 4, 5, 'mixed']):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(w, s, S, f'{names[w]} · seed {s}'), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for w, s in [(4, 3), (3, 2), (2, 3), ('mixed', 3)]: tile(w, s, 800, f'{names[w]} · seed {s}').save(f'large-{names[w]}-s{s}.png')
print('ok')
