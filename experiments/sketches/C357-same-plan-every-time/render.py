# C357 · sheets per kind count (rows: tables; columns: starts), zoomed on the main body's centre (window 0.4 wide). python3 render.py
import json, math
from PIL import Image, ImageDraw
D = '/tmp/c357-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110), (190, 110, 230), (240, 240, 240)]
def tile(K, t, s, S=300, W=0.4):
    P = json.load(open(f'{D}/k{K}-t{t}-s{s}.json'))['p']; T = 2 * math.pi
    # centre: densest point by circular mean of the largest cluster approximated by the mean of all particles weighted by local count
    cx = math.atan2(sum(math.sin(T * p[0]) for p in P), sum(math.cos(T * p[0]) for p in P)) / T; cy = math.atan2(sum(math.sin(T * p[1]) for p in P), sum(math.cos(T * p[1]) for p in P)) / T
    best = max(P, key=lambda p: sum(1 for q in P if abs((q[0] - p[0] + 0.5) % 1 - 0.5) < 0.05 and abs((q[1] - p[1] + 0.5) % 1 - 0.5) < 0.05)); cx, cy = best[0], best[1]
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); r = max(1.5, S / 180)
    for x, y, k in P:
        dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
        if abs(dx) > W / 2 or abs(dy) > W / 2: continue
        X, Y = (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), f'{K} kinds · table {t} · start {s} (zoomed)', fill=(230, 230, 230)); return im
S = 300
for K in [4, 6]:
    im = Image.new('RGB', (4 * (S + 4), 4 * (S + 20)), (255, 255, 255))
    for i, t in enumerate([1, 2, 3, 4]):
        for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(K, t, s, S), (j * (S + 4), i * (S + 20)))
    im.save(f'sheet-k{K}.png')
tile(4, 4, 1, 800).save('large-k4-t4-s1.png'); tile(6, 2, 1, 800).save('large-k6-t2-s1.png')
print('ok')
