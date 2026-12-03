# C324 · pictures: every run, each particle with its sites drawn as spokes, coloured by kind. python3 render.py   (PART=2 for Part 2)
import os, numpy as np
from PIL import Image, ImageDraw
PART2 = os.environ.get('PART') == '2'; D = '/tmp/c324-pos-p2' if PART2 else '/tmp/c324-pos'; TAG = '-part2' if PART2 else ''
COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60)]
def tile(n, s, S=300, scale=1.0):
    f = np.fromfile(f'{D}/n{n}-s{s}.bin', dtype=np.float32).reshape(-1, 4)
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for x, y, ph, k in f:
        X, Y = x * S, 16 + y * S; c = COLS[int(k)]
        if n > 1:
            for q in range(n): a = ph + 2 * np.pi * q / n; d.line((X, Y, X + 5 * scale * np.cos(a), Y + 5 * scale * np.sin(a)), fill=c, width=1)
        d.ellipse((X - 1.8 * scale, Y - 1.8 * scale, X + 1.8 * scale, Y + 1.8 * scale), fill=c)
    d.text((4, 2), f'sites {n} (1 = same all round) · seed {s}', fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (4 * (S + 4), 4 * (S + 20)), (255, 255, 255))
for i, n in enumerate([1, 2, 3, 4]):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(n, s, S), (j * (S + 4), i * (S + 20)))
im.save(f'sheet{TAG}.png')
for n, s in ([(3, 1), (2, 1)] if not PART2 else [(2, 1), (3, 1), (4, 1)]): tile(n, s, 800, 1.6).save(f'large-n{n}-s{s}{TAG}.png')
print('ok')
