# C356 · sheet (rows: triangle, exponential, inverse square; columns: seeds), coloured by kind (reach 0.3 red, 0.15 blue, 0.075 yellow, 0.04 green). python3 render.py [shape:seed ...]
import json, sys
from PIL import Image, ImageDraw
D = '/tmp/c356-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]; SH = ['triangle', 'exponential', 'inverse']
def tile(t, s, S=300):
    P = json.load(open(f'{D}/{t}-s{s}.json'))['p']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); r = max(1.6, S / 200)
    for x, y, k in P: X, Y = x * S, 16 + y * S; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), f'{t} · seed {s}', fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (4 * (S + 4), 3 * (S + 20)), (255, 255, 255))
for i, t in enumerate(SH):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(t, s, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for t, s in [a.split(':') for a in sys.argv[1:]]: tile(t, int(s), 800).save(f'large-{t}-s{s}.png')
print('ok')
