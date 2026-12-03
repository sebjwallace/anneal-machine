# C328 · added after the run (disclosed): how well a band (two thresholds) on mean cross-pull separates self-limiting tables from the rest. python3 band.py
import json, numpy as np
R = json.load(open('results-uncut.json'))
out = lambda r: 'collapse' if r['end'] < 50 else ('self-limiting' if r['growthLast500'] < 0.10 else 'unlimited')
v = np.array([np.mean([r['M'][a][b] for a in range(4) for b in range(4) if a != b]) for r in R]); y = np.array([out(r) == 'self-limiting' for r in R])
best = (0, 0, 0)
for lo in np.unique(v):
    for hi in np.unique(v):
        if hi <= lo: continue
        acc = (((v >= lo) & (v <= hi)) == y).mean()
        if acc > best[0]: best = (acc, lo, hi)
inband = (v >= best[1]) & (v <= best[2])
lines = [f'best band on mean cross-pull: {best[1]:+.2f} to {best[2]:+.2f}: correct {best[0]:.2f} (baseline {max(y.mean(), 1 - y.mean()):.2f}); in band: {inband.sum()} tables, {(y & inband).sum()} of them self-limiting, {y.sum()} self-limiting in all',
         'leave-one-out check (band refitted without each table, then that table judged):']
hits = 0
for i in range(len(R)):
    m = np.ones(len(R), bool); m[i] = False; b = (0, 0, 0)
    for lo in np.unique(v[m]):
        for hi in np.unique(v[m]):
            if hi <= lo: continue
            acc = (((v[m] >= lo) & (v[m] <= hi)) == y[m]).mean()
            if acc > b[0]: b = (acc, lo, hi)
    hits += ((b[1] <= v[i] <= b[2]) == y[i])
lines.append(f'  correct {hits}/{len(R)} = {hits / len(R):.2f}')
by = {g: sorted(v[[out(r) == g for r in R]].round(2).tolist()) for g in ['unlimited', 'self-limiting', 'collapse']}
for g, vals in by.items(): lines.append(f'{g}: {vals}')
open('out-band.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
