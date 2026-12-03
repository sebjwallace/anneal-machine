# C336 · every run's settled state: shapes with coloured corners and grey edges; singles as small dots in their kind's colour. python3 render.py
import json, numpy as np
from PIL import Image, ImageDraw
D = '/tmp/c336-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60)]; SIDE = 0.05
def corners(n):
    if n == 1: return [(0, 0)]
    if n == 2: return [(-SIDE / 2, 0), (SIDE / 2, 0)]
    rad = SIDE / (2 * np.sin(np.pi / n)); return [(rad * np.cos(2 * np.pi * k / n), rad * np.sin(2 * np.pi * k / n)) for k in range(n)]
def tile(k, sg, s, S=300):
    A = json.load(open(f'{D}/k{k}-singles{sg}-s{s}.json')); im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for n, x, y, th, kinds in A:
        c, sn = np.cos(th), np.sin(th); pts = [((x + c * ox - sn * oy) * S, 16 + (y + sn * ox + c * oy) * S) for ox, oy in corners(n)]
        if n == 1: X, Y = pts[0]; d.ellipse((X - 1.2, Y - 1.2, X + 1.2, Y + 1.2), fill=tuple(int(v * 0.7) for v in COLS[kinds[0]])); continue
        if max(p[0] for p in pts) - min(p[0] for p in pts) > S / 2 or max(p[1] for p in pts) - min(p[1] for p in pts) > S / 2: continue
        d.line(pts + ([pts[0]] if n > 2 else []), fill=(130, 130, 145), width=1); r = max(1.5, S / 260)
        for (X, Y), kk in zip(pts, kinds): d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[kk])
    d.text((4, 2), f'core {k} · singles {sg} · seed {s}', fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (4 * (S + 4), 4 * (S + 20)), (255, 255, 255))
for i, (k, sg) in enumerate([(0, 0), (0, 240), (10, 0), (10, 240)]):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(k, sg, s, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for k, sg, s in [(10, 240, 3), (10, 240, 4), (10, 240, 2), (10, 0, 3)]: tile(k, sg, s, 800).save(f'large-core{k}-singles{sg}-s{s}.png')
print('ok')
