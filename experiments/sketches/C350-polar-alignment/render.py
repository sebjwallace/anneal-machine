# C350 · sheet (rows: arms; columns: seeds); each particle a short line along its heading with a dot at its front. python3 render.py [arm:seed ...]
import json, math, sys
from PIL import Image, ImageDraw
D = '/tmp/c350-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
ARMS = ['control', 'two-lobed-both', 'polar-own', 'polar-both', 'polar-own-cross-opposite']
def tile(t, s, S=300):
    P = json.load(open(f'{D}/{t}-s{s}.json'))['p']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); L = 0.012 * S; r = max(1, S / 400)
    for x, y, k, th in P:
        X, Y = x * S, 16 + y * S; dx, dy = math.cos(th) * L, math.sin(th) * L
        d.line((X - dx, Y - dy, X + dx, Y + dy), fill=COLS[k], width=2 if S > 400 else 1)
        d.ellipse((X + dx - r, Y + dy - r, X + dx + r, Y + dy + r), fill=(255, 255, 255))
    d.text((4, 2), f'{t} · seed {s}', fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (4 * (S + 4), len(ARMS) * (S + 20)), (255, 255, 255))
for i, t in enumerate(ARMS):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(t, s, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for t, s in [a.split(':') for a in sys.argv[1:]]: tile(t, int(s), 800).save(f'large-{t}-s{s}.png')
print('ok')
