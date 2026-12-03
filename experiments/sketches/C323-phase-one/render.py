# C323 · contact sheets from the final positions run.js wrote (default /tmp/c323-pos). python3 render.py
# One sheet per (kinds, particles): rows are biases, columns tables; each tile is the settled state in a fixed window [-0.25, 1.25]; a red frame marks a pre-declared candidate.
import os, json, numpy as np
from PIL import Image, ImageDraw
D = os.environ.get('POS_DIR', '/tmp/c323-pos')
COLS = [(235, 70, 60), (60, 140, 240), (250, 200, 60), (90, 210, 110)]
R = {(r['K'], r['bias'], r['N'], r['table']): r for r in json.load(open('results.json'))}
def tile(K, b, N, t, S=230):
    f = np.fromfile(f'{D}/K{K}-b{b}-N{N}-t{t}.bin', dtype=np.float32).reshape(-1, 3)
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); lo, hi = -0.25, 1.25; rad = 2.2 if N == 200 else 1.6
    for x, y, k in f:
        if lo <= x <= hi and lo <= y <= hi: X, Y = (x - lo) / (hi - lo) * S, 16 + (y - lo) / (hi - lo) * S; d.ellipse((X - rad, Y - rad, X + rad, Y + rad), fill=COLS[int(k)])
    r = R[(K, b, N, t)]
    d.text((4, 2), f"b {b} t{t}  one {r['oneBody']:.2f}  layer {r['layering']:.2f}", fill=(230, 230, 230))
    if r['candidate']: d.rectangle((0, 0, S - 1, S + 15), outline=(255, 80, 0), width=3)
    return im
for K in [3, 4]:
    for N in [200, 600]:
        S = 230; im = Image.new('RGB', (6 * (S + 4), 3 * (S + 20)), (255, 255, 255))
        for i, b in enumerate([0, 0.3, 0.6]):
            for j, t in enumerate(range(1, 7)): im.paste(tile(K, b, N, t, S), (j * (S + 4), i * (S + 20)))
        im.save(f'sheet-K{K}-N{N}.png')
print('ok')
