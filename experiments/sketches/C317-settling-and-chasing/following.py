# C317 Part 2 · who follows whom, from the saved frames (see hypothesis.md, Part 2). python3 following.py
import json, numpy as np
from render import frames
B, CW, K = 4, 24, 3
def fields(f):  # frames × kind × blocks
    n = f.shape[0]; out = np.zeros((n, K, CW * CW))
    for k in range(K): out[:, k] = (f == k + 1).reshape(n, CW, B, CW, B).sum(axis=(2, 4)).reshape(n, -1)
    return out
def corr(x, y): x = x - x.mean(); y = y - y.mean(); return float((x * y).sum() / np.sqrt((x * x).sum() * (y * y).sum()))
lines, res = [], []
for T in ['0.2', '0.6']:
    R = json.load(open(f'results-T{T}.json'))
    for r in R:
        s, l = r['seed'], r['lambda']; A = r['A']
        F = fields(frames(T, s, str(l) if l != int(l) else str(int(l)))[100:])  # sweeps 2000..3000
        out = {}
        for a in range(K):
            for b in range(a + 1, K):
                fab = np.mean([corr(F[t, b], F[t + 1, a]) - corr(F[t, a], F[t + 1, b]) for t in range(F.shape[0] - 1)])
                out[f'{a+1}{b+1}'] = (fab, A[a][b])
        res.append({'T': T, 'seed': s, 'lambda': l, 'F': {k: v[0] for k, v in out.items()}, 'A': {k: v[1] for k, v in out.items()}})
json.dump(res, open('following.json', 'w'), indent=1)
for T in ['0.2', '0.6']:
    noise = max(abs(v) for r in res if r['T'] == T and r['lambda'] == 0 for v in r['F'].values())
    lines.append(f'T {T}: noise scale (largest |F| at λ 0) {noise:.4f}')
    lines.append('seed λ    F(1→2) A12   F(1→3) A13   F(2→3) A23   clear pairs matching sign')
    for r in res:
        if r['T'] != T: continue
        cells, m, c = [], 0, 0
        for k in ['12', '13', '23']:
            f, a = r['F'][k], r['A'][k]; cells.append(f'{f:+.4f} {a:+.2f}')
            if r['lambda'] > 0 and abs(f) > noise: c += 1; m += (np.sign(f) == np.sign(a))
        lines.append(f"{r['seed']}    {str(r['lambda']).ljust(4)} " + '   '.join(cells) + (f'   {m}/{c}' if r['lambda'] > 0 else ''))
    tot = [(np.sign(r['F'][k]) == np.sign(r['A'][k])) for r in res if r['T'] == T and r['lambda'] > 0 for k in r['F'] if abs(r['F'][k]) > noise]
    lines.append(f'T {T}: clear pairs {len(tot)}, sign matches {sum(tot)}')
open('out-following.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
