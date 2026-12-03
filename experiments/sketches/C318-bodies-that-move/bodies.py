# C318 · bodies, following, pictures and films from the frames run.js wrote. python3 bodies.py (Part 1); PART=2 python3 bodies.py (Part 2, λ 3 and 4 at range 2)
import os, json, numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw
W, K, B, CW = 96, 3, 4, 24
D = os.environ.get('FRAMES_DIR', '/tmp/c318-frames')
PAL = np.array([[22, 22, 28], [232, 93, 74], [76, 170, 220], [240, 200, 70]], dtype=np.uint8)
PART2 = os.environ.get('PART') == '2'
LAMS, SEEDS, COH, RS = (['3', '4'], [1, 2, 3, 4], [1, 2], [2]) if PART2 else (['0', '0.5', '1', '2'], [1, 2, 3, 4], [1, 2], [1, 2])
TAG = '-ext' if PART2 else ''
def frames(r, c, s, l): return np.fromfile(f'{D}/r{r}-c{c}-s{s}-l{l}.bin', dtype=np.uint8).reshape(-1, W, W)
def clusters(mask):  # 8-connected, wrapped: label, then merge across the edges
    lab, n = ndimage.label(mask, structure=np.ones((3, 3)))
    parent = list(range(n + 1))
    def find(a):
        while parent[a] != a: parent[a] = parent[parent[a]]; a = parent[a]
        return a
    for i in range(W):
        for d in (-1, 0, 1):
            j = (i + d) % W
            for a, b in ((lab[i, 0], lab[j, W - 1]), (lab[0, i], lab[W - 1, j])):
                if a and b: parent[find(a)] = find(b)
    roots = np.array([find(a) for a in range(n + 1)]); return roots[lab]
def centroid(ys, xs):
    ang = 2 * np.pi / W
    cy = np.angle(np.exp(1j * ys * ang).mean()) / ang % W; cx = np.angle(np.exp(1j * xs * ang).mean()) / ang % W; return cy, cx
def wrapd(a, b): d = (b - a + W / 2) % W - W / 2; return d
def bodies_of(f):  # list per kind of (set of flat indices, centroid)
    out = []
    for k in range(1, K + 1):
        lab = clusters(f == k); ids, counts = np.unique(lab[lab > 0], return_counts=True); bs = []
        for i, c in zip(ids, counts):
            if c < 12: continue
            ys, xs = np.nonzero(lab == i); bs.append((set((ys * W + xs).tolist()), centroid(ys, xs)))
        out.append(bs)
    return out
def track(F):  # F: frames of the late window (every 20 sweeps); tracks of 5 steps (100 sweeps) starting at every 5th frame
    per = [bodies_of(f) for f in F]; res = []
    for start in range(0, len(F) - 5, 5):
        for k in range(K):
            for body in per[start][k]:
                cur, path = body, [body[1]]
                for t in range(start + 1, start + 6):
                    best, bo = None, 0
                    for nb in per[t][k]:
                        o = len(cur[0] & nb[0])
                        if o >= 0.3 * len(cur[0]) and o > bo: best, bo = nb, o
                    if best is None: break
                    cur = best; path.append(best[1])
                if len(path) == 6:
                    steps = [np.hypot(wrapd(a[0], b[0]), wrapd(a[1], b[1])) for a, b in zip(path, path[1:])]
                    net = np.hypot(sum(wrapd(a[0], b[0]) for a, b in zip(path, path[1:])), sum(wrapd(a[1], b[1]) for a, b in zip(path, path[1:])))
                    res.append({'size': len(body[0]), 'net': float(net), 'path': float(sum(steps))})
    starts = sum(len(per[s][k]) for s in range(0, len(F) - 5, 5) for k in range(K))
    return res, starts
def fields(f):
    n = f.shape[0]; out = np.zeros((n, K, CW * CW))
    for k in range(K): out[:, k] = (f == k + 1).reshape(n, CW, B, CW, B).sum(axis=(2, 4)).reshape(n, -1)
    return out
def corr(x, y): x = x - x.mean(); y = y - y.mean(); d = np.sqrt((x * x).sum() * (y * y).sum()); return float((x * y).sum() / d) if d else 0.0
rows, lines = [], []
for r in RS:
    R = {(x['coh'], x['seed'], x['lambda']): x for x in json.load(open(f'results-r{r}{TAG}.json'))}
    for c in COH:
        for s in SEEDS:
            for l in LAMS:
                f = frames(r, c, s, l)[100:]; tr, starts = track(f); A = R[(c, s, float(l))]['A']
                Fd = fields(f); fol = {}
                for a in range(K):
                    for b in range(a + 1, K):
                        fol[f'{a+1}{b+1}'] = float(np.mean([corr(Fd[t, b], Fd[t + 1, a]) - corr(Fd[t, a], Fd[t + 1, b]) for t in range(len(Fd) - 1)]))
                mv = [t for t in tr if t['net'] >= 6]
                row = {'r': r, 'coh': c, 'seed': s, 'lambda': float(l), 'bodies_started': starts, 'tracked': len(tr), 'moving': len(mv),
                       'median_net': float(np.median([t['net'] for t in tr])) if tr else None,
                       'directedness_moving': float(np.median([t['net'] / t['path'] for t in mv])) if mv else None,
                       'median_size': float(np.median([t['size'] for t in tr])) if tr else None,
                       'persistence': R[(c, s, float(l))]['persistence'], 'following': fol, 'A': {'12': A[0][1], '13': A[0][2], '23': A[1][2]}}
                rows.append(row)
json.dump(rows, open(f'bodies{TAG}.json', 'w'), indent=1)
lines.append('r c seed λ    persistence  bodies(started/tracked/moving)  median net  directedness(moving)  median size')
for x in rows:
    lines.append(f"{x['r']} {x['coh']} {x['seed']}    {str(x['lambda']).ljust(4)} {x['persistence']:.3f}        {x['bodies_started']:4d} / {x['tracked']:4d} / {x['moving']:3d}"
                 f"            {('%.2f' % x['median_net']) if x['median_net'] is not None else '-':>6}      {('%.2f' % x['directedness_moving']) if x['directedness_moving'] is not None else '-':>5}           {x['median_size'] if x['median_size'] else '-'}")
noise = 0.0006 if PART2 else max(abs(v) for x in rows if x['lambda'] == 0 for v in x['following'].values())  # Part 2 uses Part 1's noise scale
clear = [(np.sign(x['following'][k]) == np.sign(x['A'][k])) for x in rows if x['lambda'] > 0 for k in x['following'] if abs(x['following'][k]) > noise]
lines.append(f'following: noise scale (largest |F| at λ 0) {noise:.4f}; clear pairs {len(clear)}, sign matches {sum(clear)}')
open(f'out-bodies{TAG}.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
# pictures: final frame of every run, one image per range
def img(g, sc): return Image.fromarray(PAL[g]).resize((W * sc, W * sc), Image.NEAREST)
for r in RS:
    sc, pad, top, left = 2, 6, 22, 70
    im = Image.new('RGB', (left + len(LAMS) * (W * sc + pad), top + 8 * (W * sc + pad)), (250, 250, 250)); d = ImageDraw.Draw(im)
    for j, l in enumerate(LAMS): d.text((left + j * (W * sc + pad) + 70, 5), f'lopsided {l}', fill=(0, 0, 0))
    for i, (c, s) in enumerate([(c, s) for c in COH for s in SEEDS]):
        d.text((5, top + i * (W * sc + pad) + 90), f'cohesion {c}\nseed {s}', fill=(0, 0, 0))
        for j, l in enumerate(LAMS): im.paste(img(frames(r, c, s, l)[-1], sc), (left + j * (W * sc + pad), top + i * (W * sc + pad)))
    im.save(f'final-r{r}{TAG}.png')
def film(r, c, s, out, lams=LAMS):
    fs = [frames(r, c, s, l) for l in lams]; sc, pad, top = 2, 6, 18; ims = []
    for f in range(fs[0].shape[0]):
        im = Image.new('RGB', (4 * (W * sc + pad), top + W * sc), (250, 250, 250)); d = ImageDraw.Draw(im)
        for j, l in enumerate(lams):
            im.paste(img(fs[j][f], sc), (j * (W * sc + pad), top)); d.text((j * (W * sc + pad) + 4, 3), f'lopsided {l}  sweep {f*20}', fill=(0, 0, 0))
        ims.append(im.convert('P', palette=Image.ADAPTIVE, colors=8))
    ims[0].save(out, save_all=True, append_images=ims[1:], duration=90, loop=0, optimize=True)
if PART2:  # chosen after Part 1 was read (disclosed): cohesion 1, seed 2, the dial from 1 to 4
    film(2, 1, 2, 'film-r2-c1-seed2.gif', ['1', '2', '3', '4'])
else:
    film(2, 2, 1, 'film-r2-c2-seed1.gif')
