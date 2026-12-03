# C347 · sheet (rows: arms; columns: seeds); each particle drawn as a short line along its heading. python3 render.py [arm:seed ...] for large pictures
import json, math, sys
from PIL import Image, ImageDraw
D = '/tmp/c347-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
ARMS = ['control', 'own-ends', 'own-ends-cross-ends', 'own-ends-cross-sides']
def tile(t, s, S=300):
    P = json.load(open(f'{D}/{t}-s{s}.json'))['p']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); L = 0.012 * S
    for x, y, k, th in P:
        X, Y = x * S, 16 + y * S; dx, dy = math.cos(th) * L, math.sin(th) * L
        d.line((X - dx, Y - dy, X + dx, Y + dy), fill=COLS[k], width=max(1, S // 300 + (1 if S > 400 else 0)))
    d.text((4, 2), f'{t} · seed {s}', fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (4 * (S + 4), len(ARMS) * (S + 20)), (255, 255, 255))
for i, t in enumerate(ARMS):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(t, s, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for t, s in [a.split(':') for a in sys.argv[1:]]: tile(t, int(s), 800).save(f'large-{t}-s{s}.png')
print('ok')
