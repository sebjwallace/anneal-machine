# C334 · corrected overlap reading (added after the run, disclosed): share of assemblies with another assembly's particle strictly inside the shape
# (polygons: inside the polygon; sticks: within 0.01 of the stick between its ends). Also pictures. python3 inside.py
import json, numpy as np, sys
from PIL import Image, ImageDraw
D = '/tmp/c334-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60)]
def corners(n, side):
    if n == 2: return np.array([(-side / 2, 0), (side / 2, 0)])
    rad = side / (2 * np.sin(np.pi / n)); return np.array([(rad * np.cos(2 * np.pi * k / n), rad * np.sin(2 * np.pi * k / n)) for k in range(n)])
def load(k, side, n, s):
    A = json.load(open(f'{D}/k{k}-side{side}-{n}-s{s}.json')); P = []
    for ai, (nn, x, y, th, kinds) in enumerate(A):
        c, sn = np.cos(th), np.sin(th)
        for (ox, oy), kk in zip(corners(nn, float(side)), kinds): P.append((x + c * ox - sn * oy, y + sn * ox + c * oy, kk, ai))
    return A, np.array(P)
def wrapd(d): return d - np.round(d)
def inside_share(A, P, side):
    hit = 0
    for ai, (n, x, y, th, kinds) in enumerate(A):
        others = P[P[:, 3] != ai]; dx = wrapd(others[:, 0] - x); dy = wrapd(others[:, 1] - y)
        c, sn = np.cos(-th), np.sin(-th); lx, ly = c * dx - sn * dy, sn * dx + c * dy  # into the shape's own frame
        if n == 2: ins = (np.abs(lx) < side / 2) & (np.abs(ly) < 0.01)
        else:
            poly = corners(n, side); ins = np.ones(len(lx), bool)
            for q in range(n):
                (x1, y1), (x2, y2) = poly[q], poly[(q + 1) % n]; ins &= ((x2 - x1) * (ly - y1) - (y2 - y1) * (lx - x1)) > 0  # left of every edge (counter-clockwise)
        hit += bool(ins.any())
    return hit / len(A)
def tile(k, side, n, s, S=300):
    A, P = load(k, side, n, s); im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for ai, (nn, x, y, th, kinds) in enumerate(A):
        pts = [(px * S, 16 + py * S) for px, py, kk, a in P[P[:, 3] == ai]]
        if max(p[0] for p in pts) - min(p[0] for p in pts) > S / 2 or max(p[1] for p in pts) - min(p[1] for p in pts) > S / 2: continue
        d.line(pts + ([pts[0]] if nn > 2 else []), fill=(120, 120, 135), width=1); r = max(1.4, S / 280)
        for (X, Y), kk in zip(pts, kinds): d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[kk])
    d.text((4, 2), f'core {k} · side {side} · {nn}-gon · seed {s}' if nn > 2 else f'core {k} · side {side} · sticks · seed {s}', fill=(230, 230, 230)); return im
if __name__ == '__main__':
    side = sys.argv[1] if len(sys.argv) > 1 else '0.05'; ks = sys.argv[2].split(',') if len(sys.argv) > 2 else ['0', '0.5', '1']; tag = sys.argv[3] if len(sys.argv) > 3 else ''
    lines = []
    for k in ks:
        for n in [2, 3, 4, 5]:
            vals = [inside_share(*load(k, side, n, s)[:2], float(side)) for s in [1, 2, 3, 4]]
            lines.append(f'core {k} side {side} shape {n}: inside overlap ' + ' · '.join(f'{v:.2f}' for v in vals))
    open(f'out-inside{tag}.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
    S = 300
    for k in ks:
        im = Image.new('RGB', (4 * (S + 4), 4 * (S + 20)), (255, 255, 255))
        for i, n in enumerate([2, 3, 4, 5]):
            for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(k, side, n, s, S), (j * (S + 4), i * (S + 20)))
        im.save(f'sheet-core{k}-side{side}.png')
