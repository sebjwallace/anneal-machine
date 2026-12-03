# C328 · outcomes against table statistics (declared in hypothesis.md), and a sheet of every self-limiting body. python3 analyse.py
import json, numpy as np, os
from PIL import Image, ImageDraw
R = json.load(open('results-uncut.json'))
def outcome(r):
    if r['end'] < 50: return 'collapse'
    return 'self-limiting' if r['growthLast500'] < 0.10 else 'unlimited'
def stats(M):
    M = np.array(M); K = len(M); d = np.diag(M); off = M[~np.eye(K, dtype=bool)]
    rowcross = np.array([np.mean([M[a][b] for b in range(K) if b != a]) for a in range(K)])
    return {'mean self-pull': d.mean(), 'mean cross-pull': off.mean(), 'weakest self-pull': d.min(), 'strongest cross-pull': off.max(),
            'kinds attracting themselves': float((d > 0).sum()), 'skin kind': float(any((d < 0) & (rowcross > 0))), 'spread': M.std()}
rows = [(outcome(r), stats(r['M']), r) for r in R]
groups = ['unlimited', 'self-limiting', 'collapse']
lines = ['outcomes: ' + ', '.join(f"{g} {sum(1 for o, _, _ in rows if o == g)}" for g in groups) + f' (of {len(rows)})', '']
lines.append('statistic                    ' + '  '.join(g.rjust(14) for g in groups) + '   best threshold: correct (baseline)')
y = np.array([o == 'self-limiting' for o, _, _ in rows]); base = max(y.mean(), 1 - y.mean())
for key in rows[0][1]:
    v = np.array([s[key] for _, s, _ in rows])
    means = [np.mean([s[key] for o, s, _ in rows if o == g]) if any(o == g for o, _, _ in rows) else float('nan') for g in groups]
    best = 0
    for t in np.unique(v):
        for sign in (1, -1):
            pred = (v >= t) if sign == 1 else (v <= t); best = max(best, (pred == y).mean())
    lines.append(f'{key.ljust(28)} ' + '  '.join(f'{m:14.3f}' for m in means) + f'   {best:.2f} ({base:.2f})')
# two-statistic view: self-pull and cross-pull, per outcome
lines.append(''); lines.append('per table: seed, outcome, end, mean self-pull, mean cross-pull')
for o, s, r in sorted(rows, key=lambda x: x[1]['mean self-pull']): lines.append(f"  {r['seed']:2d} {o.ljust(13)} {r['end']:5d}  {s['mean self-pull']:+.2f}  {s['mean cross-pull']:+.2f}")
open('out-analysis.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines[:12]))
# sheet of self-limiting bodies (final frames)
D = '/tmp/c328-frames'; COLS = [(235, 70, 60), (60, 140, 240), (250, 200, 60), (90, 210, 110)]
def last(label):
    sizes = json.load(open(f'{D}/{label}.json'))['sizes']; raw = np.fromfile(f'{D}/{label}.bin', dtype=np.float32); o = sum(3 * n for n in sizes[:-1]); return raw[o:o + 3 * sizes[-1]].reshape(-1, 3)
sel = [r for o, _, r in rows if o == 'self-limiting']; S = 220; cols = 6; n = len(sel); rws = max(1, (n + cols - 1) // cols)
im = Image.new('RGB', (cols * (S + 4), rws * (S + 20)), (255, 255, 255))
for idx, r in enumerate(sel):
    f = last(f"H3-b0.15-s{r['seed']}"); t = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(t); lo, hi = -0.4, 1.4
    for x, yy, v in f:
        k = int(v); h = v - k; c = tuple(int(cc * (1 - 0.6 * h) + 255 * 0.3 * h) for cc in COLS[k]); X, Y = (x - lo) / (hi - lo) * S, 16 + (yy - lo) / (hi - lo) * S; d.ellipse((X - 1.3, Y - 1.3, X + 1.3, Y + 1.3), fill=c)
    d.text((4, 2), f"seed {r['seed']} · {r['end']}", fill=(230, 230, 230)); im.paste(t, ((idx % cols) * (S + 4), (idx // cols) * (S + 20)))
im.save('self-limiting-bodies.png'); print('sheet', n)
