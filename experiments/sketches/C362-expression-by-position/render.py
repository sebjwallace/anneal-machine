# C362 · sheet (rows: random, flag, graded; columns: tables 2, 4), zoomed on the body (window 0.32): parents faint; children bright: random by region and kind (C361's shades), flag by expressed kind, graded coloured by signal. python3 render.py
import json
from PIL import Image, ImageDraw
D = '/tmp/c362-pos'; REG = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]; FLAG = [(240, 80, 70), (245, 245, 245), (70, 130, 240)]
def cc(rk, c): base = REG[rk]; return base if c == 0 else (tuple(int(q + (255 - q) * 0.45) for q in base) if c == 1 else tuple(int(q * 0.45) for q in base))
def heat(s): return (int(60 + 195 * s), int(80 + 120 * (1 - abs(2 * s - 1))), int(240 - 200 * s))
def tile(a, t, S=420, W=0.32):
    d0 = json.load(open(f'{D}/{a}-t{t}.json')); P, C = d0['parents'], d0['children']
    best = max(P, key=lambda p: sum(1 for q in P if abs((q[0] - p[0] + 0.5) % 1 - 0.5) < 0.05 and abs((q[1] - p[1] + 0.5) % 1 - 0.5) < 0.05)); cx, cy = best[0], best[1]
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for x, y, k in P:
        dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
        if abs(dx) > W / 2 or abs(dy) > W / 2: continue
        X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; r = S / 220; d.ellipse((X - r, Y - r, X + r, Y + r), outline=(55, 55, 65))
    for x, y, rk, c, s in C:
        dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
        if abs(dx) > W / 2 or abs(dy) > W / 2: continue
        X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; r = S / 190
        col = cc(rk, c) if a == 'random' else (FLAG[c] if a == 'flag' else heat(s)); d.ellipse((X - r, Y - r, X + r, Y + r), fill=col)
    d.text((4, 2), f'{a} · table {t}', fill=(230, 230, 230)); return im
S = 420; im = Image.new('RGB', (2 * (S + 4), 3 * (S + 20)), (255, 255, 255))
for i, a in enumerate(['random', 'flag', 'graded']):
    for j, t in enumerate([2, 4]): im.paste(tile(a, t, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for a in ['flag', 'graded']:
    for t in [2, 4]: tile(a, t, 800).save(f'large-{a}-t{t}.png')
print('ok')
