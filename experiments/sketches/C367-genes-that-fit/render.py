# C367 · sheets (rows: genes; columns: regions core, green, red, cap), one per scale; parents dimmed, gene particles in normal colours (rings drawn with headings). python3 render.py
import json, math
from PIL import Image, ImageDraw
D = '/tmp/c367-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]; GCOL = {'spots': (230, 140, 255), 'rings': (120, 240, 230)}
GENES = ['body-t4', 'body-t2', 'spots', 'rings']; ENVS = ['core', 'green', 'red', 'cap']
L1 = json.load(open('/tmp/c366-pos/level1.json'))
best = max(L1, key=lambda p: sum(1 for q in L1 if abs((q[0] - p[0] + 0.5) % 1 - 0.5) < 0.05 and abs((q[1] - p[1] + 0.5) % 1 - 0.5) < 0.05)); CX, CY = best[0], best[1]
def tile(g, e, lam, S=300, W=0.3):
    P = json.load(open(f'{D}/{g}-{e}-l{lam}.json'))['p']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    pos = lambda x, y: ((((x - CX + 0.5) % 1 - 0.5) / W + 0.5) * S, 16 + (((y - CY + 0.5) % 1 - 0.5) / W + 0.5) * S)
    for x, y, k in L1: X, Y = pos(x, y); r = S / 220; d.ellipse((X - r, Y - r, X + r, Y + r), fill=tuple(int(q * 0.3) for q in COLS[k]))
    rr = S / 170
    for x, y, k, th in P:
        X, Y = pos(x, y); c = COLS[k] if g.startswith('body') else GCOL[g]
        if g == 'rings': L = rr * 1.8; d.line((X - math.cos(th) * L, Y - math.sin(th) * L, X + math.cos(th) * L, Y + math.sin(th) * L), fill=c, width=2)
        else: d.ellipse((X - rr, Y - rr, X + rr, Y + rr), fill=c)
    d.text((4, 2), f'{g} · {e} · scale {lam}', fill=(230, 230, 230)); return im
S = 300
for lam in ['0.6', '0.37']:
    im = Image.new('RGB', (4 * (S + 4), 4 * (S + 20)), (255, 255, 255))
    for i, g in enumerate(GENES):
        for j, e in enumerate(ENVS): im.paste(tile(g, e, lam, S), (j * (S + 4), i * (S + 20)))
    im.save(f'sheet-scale{lam}.png')
for g, e in [('body-t4', 'red'), ('rings', 'red'), ('spots', 'red'), ('body-t2', 'green')]: tile(g, e, '0.6', 800).save(f'large-{g}-{e}.png')
print('ok')
