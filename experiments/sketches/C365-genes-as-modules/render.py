# C365 · nested pictures, everything fully lit: level 1 (frozen) as plain dots, level 2 as dots with a white rim, zoomed on level 1's body; free arm: level 2 alone, scaled up. python3 render.py
import json, math
from PIL import Image, ImageDraw
D = '/tmp/c365-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
def tile(tag, S=420):
    d0 = json.load(open(f'{D}/{tag}.json')); L1, L2, lam = d0['l1'], d0['l2'], d0['lambda']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    if not d0['wrap']:
        cx = sum(p[0] for p in L2) / len(L2); cy = sum(p[1] for p in L2) / len(L2); W = 0.32 * lam
        for x, y, k in L2: X, Y = ((x - cx) / W + 0.5) * S, 16 + ((y - cy) / W + 0.5) * S; r = S / 170; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    else:
        best = max(L1, key=lambda p: sum(1 for q in L1 if abs((q[0] - p[0] + 0.5) % 1 - 0.5) < 0.05 and abs((q[1] - p[1] + 0.5) % 1 - 0.5) < 0.05)); cx, cy = best[0], best[1]; W = 0.3
        for x, y, k in L1:
            dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
            if abs(dx) < W / 2 and abs(dy) < W / 2: X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; r = S / 170; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
        for x, y, k in L2:
            dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
            if abs(dx) < W / 2 and abs(dy) < W / 2: X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; r = max(1.6, S / 170 * math.sqrt(lam)); d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k], outline=(255, 255, 255))
    d.text((4, 2), f'{tag} · scale {lam:.2f}', fill=(230, 230, 230)); return im
S = 420; rows = [(m, a) for m in ['body-t4', 'body-t2'] for a in ['free', 'core', 'body']]
im = Image.new('RGB', (2 * (S + 4), len(rows) * (S + 20)), (255, 255, 255))
for i, (m, a) in enumerate(rows):
    for j, s in enumerate([1, 2]): im.paste(tile(f'{m}-{a}-s{s}', S), (j * (S + 4), i * (S + 20)))
im.save('sheet-lit.png')
for tg in ['body-t4-core-s1', 'body-t4-body-s1', 'body-t4-free-s1']: tile(tg, 800).save(f'large-{tg}-lit.png')
print('ok')
