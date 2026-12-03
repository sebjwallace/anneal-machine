# C359 · sheet (rows: arms none, spots, rings; columns: tables 2, 4), zoomed on the body (window 0.3); founders faint, children bright (headings in the rings arm). python3 render.py
import json, math
from PIL import Image, ImageDraw
D = '/tmp/c359-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
def tile(a, t, S=400, W=0.3):
    P = json.load(open(f'{D}/{a}-t{t}.json'))['p']; F = P[:400]
    best = max(F, key=lambda p: sum(1 for q in F if abs((q[0] - p[0] + 0.5) % 1 - 0.5) < 0.05 and abs((q[1] - p[1] + 0.5) % 1 - 0.5) < 0.05)); cx, cy = best[0], best[1]
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for idx, (x, y, k, th) in enumerate(P):
        dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
        if abs(dx) > W / 2 or abs(dy) > W / 2: continue
        X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; c = COLS[k % 4]
        if k < 4: r = S / 260; d.ellipse((X - r, Y - r, X + r, Y + r), outline=tuple(int(q * 0.45) for q in c))
        elif a == 'rings': L = S / 160; d.line((X - math.cos(th) * L, Y - math.sin(th) * L, X + math.cos(th) * L, Y + math.sin(th) * L), fill=c, width=2)
        else: r = S / 220; d.ellipse((X - r, Y - r, X + r, Y + r), fill=c)
    d.text((4, 2), f'{a} · table {t} · founders faint, children bright', fill=(230, 230, 230)); return im
S = 400; im = Image.new('RGB', (2 * (S + 4), 3 * (S + 20)), (255, 255, 255))
for i, a in enumerate(['none', 'spots', 'rings']):
    for j, t in enumerate([2, 4]): im.paste(tile(a, t, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for a in ['none', 'spots', 'rings']: tile(a, 4, 800).save(f'large-{a}-t4.png')
print('ok')
