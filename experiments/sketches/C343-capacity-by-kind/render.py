# C343 · one sheet (rows: arms; columns: seeds); bonds grey; kind 0 (red) is the branch or hub kind, kind 3 (green) the cap kind where set. python3 render.py
import json
from PIL import Image, ImageDraw
D = '/tmp/c343-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
ARMS = [('strands', '2,2,2,2'), ('one-branch', '3,2,2,2'), ('one-hub', '4,2,2,2'), ('two-branch', '3,3,2,2'), ('branch-caps', '3,2,2,1')]
def tile(t, c, s, S=300):
    d0 = json.load(open(f'{D}/{t}-s{s}.json')); P, B = d0['p'], d0['b']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for i, j in B:
        (x1, y1, _), (x2, y2, _) = P[i], P[j]
        if abs(x1 - x2) < 0.5 and abs(y1 - y2) < 0.5: d.line((x1 * S, 16 + y1 * S, x2 * S, 16 + y2 * S), fill=(120, 120, 135), width=1)
    r = max(1.3, S / 320)
    for x, y, k in P: X, Y = x * S, 16 + y * S; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), f'{t} ({c}) · seed {s}', fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (4 * (S + 4), 5 * (S + 20)), (255, 255, 255))
for i, (t, c) in enumerate(ARMS):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(t, c, s, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for t, c, s in [('one-hub', '4,2,2,2', 4), ('branch-caps', '3,2,2,1', 1)]: tile(t, c, s, 800).save(f'large-{t}-s{s}.png')
print('ok')
