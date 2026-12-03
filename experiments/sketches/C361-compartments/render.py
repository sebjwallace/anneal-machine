# C361 · sheet (rows: control, hard, smooth; columns: tables 2, 4), zoomed on the body (window 0.32): parents as faint marks coloured by region, children bright by child kind (three shades per region). python3 render.py
import json
from PIL import Image, ImageDraw
D = '/tmp/c361-pos'; REG = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
SH = [1.0, 0.62, 0.3]  # child kinds: full colour, mid, pale (mixed towards white)
def child_col(rk, c): base = REG[rk]; t = [0, 0.45, 0.8][c]; return tuple(int(q + (255 - q) * t) if c else q for q in base) if c != 2 else tuple(int(q * 0.45) for q in base)
def tile(a, t, S=420, W=0.32):
    d0 = json.load(open(f'{D}/{a}-t{t}.json')); P, C = d0['parents'], d0['children']
    best = max(P, key=lambda p: sum(1 for q in P if abs((q[0] - p[0] + 0.5) % 1 - 0.5) < 0.05 and abs((q[1] - p[1] + 0.5) % 1 - 0.5) < 0.05)); cx, cy = best[0], best[1]
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for x, y, k in P:
        dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
        if abs(dx) > W / 2 or abs(dy) > W / 2: continue
        X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; r = S / 220; d.ellipse((X - r, Y - r, X + r, Y + r), outline=tuple(int(q * 0.35) for q in REG[k]))
    for x, y, rk, c in C:
        dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
        if abs(dx) > W / 2 or abs(dy) > W / 2: continue
        X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; r = S / 200; d.ellipse((X - r, Y - r, X + r, Y + r), fill=child_col(rk, c))
    d.text((4, 2), f'{a} · table {t}', fill=(230, 230, 230)); return im
S = 420; im = Image.new('RGB', (2 * (S + 4), 3 * (S + 20)), (255, 255, 255))
for i, a in enumerate(['control', 'hard', 'smooth']):
    for j, t in enumerate([2, 4]): im.paste(tile(a, t, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for a in ['control', 'hard', 'smooth']: tile(a, 4, 800).save(f'large-{a}-t4.png')
print('ok')
