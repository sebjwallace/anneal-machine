# C360 · sheet (rows: arm × table; columns: starts), zoomed on the body (window 0.4); each assembly drawn as its outline with coloured corners. python3 render.py [prefix]
import json, math, sys
from PIL import Image, ImageDraw
D = '/tmp/c360-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]; SIDE = 0.05; PFX = sys.argv[1] if len(sys.argv) > 1 else ''
def corners(n):
    if n == 2: return [(-SIDE / 2, 0), (SIDE / 2, 0)]
    rad = SIDE / (2 * math.sin(math.pi / n)); return [(rad * math.cos(2 * math.pi * k / n), rad * math.sin(2 * math.pi * k / n)) for k in range(n)]
def tile(name, S=400, W=float(sys.argv[2]) if len(sys.argv) > 2 else 0.4):
    A = json.load(open(f'{D}/{name}.json'))
    best = max(A, key=lambda a: sum(1 for b in A if abs((b[1] - a[1] + 0.5) % 1 - 0.5) < 0.06 and abs((b[2] - a[2] + 0.5) % 1 - 0.5) < 0.06)); cx, cy = best[1], best[2]
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for n, x, y, th, ks in A:
        dx, dy = (x - cx + 0.5) % 1 - 0.5, (y - cy + 0.5) % 1 - 0.5
        if abs(dx) > W / 2 or abs(dy) > W / 2: continue
        c, s = math.cos(th), math.sin(th); pts = [((dx + c * ox - s * oy) / W + 0.5) * S for ox, oy in corners(n)]
        P = [(((dx + c * ox - s * oy) / W + 0.5) * S, 16 + ((dy + s * ox + c * oy) / W + 0.5) * S) for ox, oy in corners(n)]
        d.line(P + [P[0]] if n > 2 else P, fill=(150, 150, 160), width=1)
        for (X, Y), k in zip(P, ks): r = S / 160; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), name, fill=(230, 230, 230)); return im
S = 400; rows = [(a, t) for a in ['onekind', 'mixed'] for t in [2, 4]]
im = Image.new('RGB', (2 * (S + 4), len(rows) * (S + 20)), (255, 255, 255))
for i, (a, t) in enumerate(rows):
    for j, s in enumerate([1, 2]): im.paste(tile(f'{PFX}{a}-t{t}-s{s}', S), (j * (S + 4), i * (S + 20)))
im.save(f'sheet{"-" + PFX.rstrip("-") if PFX else ""}.png')
print('ok')
