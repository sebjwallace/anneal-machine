# C345 · sheets (rows: arms; columns: seeds): sheet.png (Part 1), sheet-part2.png (Part 2). python3 render.py [arm:seed ...] for large pictures
import json
from PIL import Image, ImageDraw
D = '/tmp/c345-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
import sys
ARMS2 = ['q0.1-t3', 'q0.1-f0.05', 'q0.1-f0.1', 'q0.2-t3', 'q0.2-f0.1', 'q0.2-f0.2']
ARMS = ['t1', 't2', 't3', 't4-f0.03', 't4-f0.06', 'control']
def tile(t, s, S=300):
    P = json.load(open(f'{D}/{t}-s{s}.json'))['p']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); r = max(1.3, S / 320)
    for x, y, k in P: X, Y = x * S, 16 + y * S; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), f'{t} · seed {s}', fill=(230, 230, 230)); return im
S = 300
for name, arms in [('sheet.png', ARMS), ('sheet-part2.png', ARMS2)]:
    im = Image.new('RGB', (4 * (S + 4), len(arms) * (S + 20)), (255, 255, 255))
    for i, t in enumerate(arms):
        for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(t, s, S), (j * (S + 4), i * (S + 20)))
    im.save(name)
for t, s in [a.split(':') for a in sys.argv[1:]]: tile(t, int(s), 800).save(f'large-{t}-s{s}.png')
print('ok')
