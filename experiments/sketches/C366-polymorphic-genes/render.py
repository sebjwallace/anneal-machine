# C366 · sheet (rows: genes; columns: environments core, green, red, cap, free), everything fully lit: frozen level-1 particles plain, level-2 gene particles with a white rim (headings for rings). python3 render.py
import json, math
from PIL import Image, ImageDraw
D = '/tmp/c366-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]; GCOL = [(255, 120, 200), (255, 120, 200), (200, 140, 255), (120, 240, 230)]
GENES = ['body-t4', 'body-t2', 'spots', 'rings']; ENVS = ['core', 'green', 'red', 'cap', 'free']
L1 = json.load(open(f'{D}/level1.json'))
best = max(L1, key=lambda p: sum(1 for q in L1 if abs((q[0] - p[0] + 0.5) % 1 - 0.5) < 0.05 and abs((q[1] - p[1] + 0.5) % 1 - 0.5) < 0.05)); CX, CY = best[0], best[1]
def tile(g, e, S=300, W=0.3):
    d0 = json.load(open(f'{D}/{g}-{e}.json')); P = d0['p']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    if d0['free']:
        cx = sum(p[0] for p in P) / len(P); cy = sum(p[1] for p in P) / len(P); Wf = 0.12; pos = lambda x, y: (((x - cx) / Wf + 0.5) * S, 16 + ((y - cy) / Wf + 0.5) * S); rr = S / 90
    else:
        for x, y, k in L1:
            dx, dy = (x - CX + 0.5) % 1 - 0.5, (y - CY + 0.5) % 1 - 0.5
            if abs(dx) < W / 2 and abs(dy) < W / 2: X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; r = S / 220; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
        pos = lambda x, y: ((((x - CX + 0.5) % 1 - 0.5) / W + 0.5) * S, 16 + (((y - CY + 0.5) % 1 - 0.5) / W + 0.5) * S); rr = S / 170
    for x, y, k, th in P:
        X, Y = pos(x, y); c = COLS[k] if g.startswith('body') else GCOL[GENES.index(g)]
        if g == 'rings': L = rr * 1.6; d.line((X - math.cos(th) * L, Y - math.sin(th) * L, X + math.cos(th) * L, Y + math.sin(th) * L), fill=(255, 255, 255), width=3); d.line((X - math.cos(th) * L, Y - math.sin(th) * L, X + math.cos(th) * L, Y + math.sin(th) * L), fill=c, width=1)
        else: d.ellipse((X - rr, Y - rr, X + rr, Y + rr), fill=c, outline=(255, 255, 255))
    d.text((4, 2), f'{g} · {e}' + (' (zoomed in)' if d0['free'] else ''), fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (5 * (S + 4), 4 * (S + 20)), (255, 255, 255))
for i, g in enumerate(GENES):
    for j, e in enumerate(ENVS): im.paste(tile(g, e, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for g, e in [('rings', 'core'), ('rings', 'red'), ('body-t2', 'green'), ('spots', 'cap')]: tile(g, e, 800).save(f'large-{g}-{e}.png')
print('ok')
