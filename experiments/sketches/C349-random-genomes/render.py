# C349 · one sheet of all 32 worlds (8 columns × 4 rows), headings drawn as short lines; python3 render.py [world ...] for large pictures
import json, math, sys
from PIL import Image, ImageDraw
D = '/tmp/c349-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
def tile(w, S=260):
    d0 = json.load(open(f'{D}/w{w}.json')); P = d0['p']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); L = 0.010 * S
    for x, y, k, th in P:
        X, Y = x * S, 16 + y * S; dx, dy = math.cos(th) * L, math.sin(th) * L
        d.line((X - dx, Y - dy, X + dx, Y + dy), fill=COLS[k], width=2 if S > 400 else 1)
    d.text((4, 2), f'world {w} · {d0["cls"]}', fill=(230, 230, 230)); return im
S = 260; im = Image.new('RGB', (8 * (S + 4), 4 * (S + 20)), (255, 255, 255))
for w in range(1, 33): im.paste(tile(w, S), (((w - 1) % 8) * (S + 4), ((w - 1) // 8) * (S + 20)))
im.save('sheet.png')
for w in sys.argv[1:]: tile(int(w), 800).save(f'large-w{w}.png')
print('ok')
