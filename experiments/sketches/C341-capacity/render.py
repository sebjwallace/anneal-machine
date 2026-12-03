# C341 · every run (rows: capacity unlimited, 1, 2, 3, 4; columns: seeds); bonds drawn as grey lines. python3 render.py
import json
from PIL import Image, ImageDraw
D = '/tmp/c341-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
def tile(v, s, S=300):
    d0 = json.load(open(f'{D}/v{v}-s{s}.json')); P, B = d0['p'], d0['b']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for i, j in B:
        (x1, y1, _), (x2, y2, _) = P[i], P[j]
        if abs(x1 - x2) < 0.5 and abs(y1 - y2) < 0.5: d.line((x1 * S, 16 + y1 * S, x2 * S, 16 + y2 * S), fill=(120, 120, 135), width=1)
    r = max(1.3, S / 320)
    for x, y, k in P: X, Y = x * S, 16 + y * S; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), f'capacity {v} · seed {s}', fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (4 * (S + 4), 5 * (S + 20)), (255, 255, 255))
for i, v in enumerate(['inf', '1', '2', '3', '4']):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(v, s, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for v, s in [('2', 1), ('3', 1)]: tile(v, s, 800).save(f'large-v{v}-s{s}.png')
print('ok')
