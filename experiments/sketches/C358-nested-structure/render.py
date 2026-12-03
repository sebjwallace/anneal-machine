# C358 · sheet (rows: arm × table; columns: starts), zoomed on the densest point (window 0.45); short kinds drawn smaller, with heading lines in the rings arm. python3 render.py
import json, math
from PIL import Image, ImageDraw
D = '/tmp/c358-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110), (190, 110, 230), (240, 240, 240)]
def tile(arm, t, s, S=300, W=0.45):
    P = json.load(open(f'{D}/{arm}-t{t}-s{s}.json'))['p']
    best = max(P, key=lambda p: sum(1 for q in P if abs((q[0] - p[0] + 0.5) % 1 - 0.5) < 0.06 and abs((q[1] - p[1] + 0.5) % 1 - 0.5) < 0.06)); cx, cy = best[0], best[1]
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for x, y, k, th in P:
        dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
        if abs(dx) > W / 2 or abs(dy) > W / 2: continue
        X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; r = (S / 170) if k < 3 else (S / 260)
        if arm == 'rings' and k >= 3: L = S / 90; d.line((X - math.cos(th) * L, Y - math.sin(th) * L, X + math.cos(th) * L, Y + math.sin(th) * L), fill=COLS[k], width=1)
        else: d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), f'{arm} · table {t} · start {s}', fill=(230, 230, 230)); return im
S = 300; rows = [(a, t) for t in [1, 2, 3, 4] for a in ['smooth', 'mixed', 'rings']]
im = Image.new('RGB', (2 * (S + 4), len(rows) * (S + 20)), (255, 255, 255))
for i, (a, t) in enumerate(rows):
    for j, s in enumerate([1, 2]): im.paste(tile(a, t, s, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for a in ['smooth', 'mixed', 'rings']: tile(a, 2, 1, 800).save(f'large-{a}-t2-s1.png')
print('ok')
