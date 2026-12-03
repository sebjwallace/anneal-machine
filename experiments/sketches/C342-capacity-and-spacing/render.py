# C342 · every run: one sheet per density (rows: v 2 no push, v 2 push, v 3 no push, v 3 push; columns: seeds); bonds grey. python3 render.py
import json
from PIL import Image, ImageDraw
D = '/tmp/c342-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
def tile(v, s, S=300, p='0', n='400'):
    d0 = json.load(open(f'{D}/v{v}-p{p}-n{n}-s{s}.json')); P, B = d0['p'], d0['b']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for i, j in B:
        (x1, y1, _), (x2, y2, _) = P[i], P[j]
        if abs(x1 - x2) < 0.5 and abs(y1 - y2) < 0.5: d.line((x1 * S, 16 + y1 * S, x2 * S, 16 + y2 * S), fill=(120, 120, 135), width=1)
    r = max(1.3, S / 320)
    for x, y, k in P: X, Y = x * S, 16 + y * S; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), f'capacity {v} · push {p} · N {n} · seed {s}', fill=(230, 230, 230)); return im
S = 300
for n in ['400', '800']:
    im = Image.new('RGB', (4 * (S + 4), 4 * (S + 20)), (255, 255, 255))
    for i, (v, p) in enumerate([('2', '0'), ('2', '-0.2'), ('3', '0'), ('3', '-0.2')]):
        for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(v, s, S, p, n), (j * (S + 4), i * (S + 20)))
    im.save(f'sheet-n{n}.png')
for v, p, n, s in [('2', '-0.2', '400', 4), ('3', '-0.2', '400', 2), ('3', '0', '400', 2)]: tile(v, s, 800, p, n).save(f'large-v{v}-p{p}-n{n}-s{s}.png')
print('ok')
