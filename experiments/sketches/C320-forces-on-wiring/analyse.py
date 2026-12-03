# C320 · structure readings and pictures from the wiring run.js wrote (default /tmp/c320-wiring). python3 analyse.py
import os, json, numpy as np, networkx as nx
from networkx.algorithms.community import louvain_partitions, modularity
from PIL import Image, ImageDraw
D = os.environ.get('WIRING_DIR', '/tmp/c320-wiring')
ARMS = ['length', 'coop', 'table', 'table-coop0.25', 'table-coop0.5', 'table-coop1', 'lopsided-coop0.5']
TYPE_COLS = [(240, 90, 80), (80, 170, 235), (245, 200, 70), (120, 210, 120)]
def load(arm, s):
    d = json.load(open(f'{D}/{arm}-s{s}.json')); W, k = d['W'], d['k']; t = np.array(d['type']); o = np.array(d['outs']).reshape(-1, k); return W, k, t, o
def wrapc(vals, W):  # circular mean
    a = 2 * np.pi * np.asarray(vals) / W; return (np.angle(np.exp(1j * a).mean()) / (2 * np.pi) * W) % W
def analyse(arm, s):
    W, k, t, o = load(arm, s); N = W * W; G = nx.Graph()
    G.add_nodes_from(range(N)); G.add_edges_from((i, int(j)) for i in range(N) for j in o[i])
    levels = list(louvain_partitions(G, seed=1)); qs = [modularity(G, p) for p in levels]
    comms = [c for c in levels[0] if len(c) >= 10]; share = np.bincount(t, minlength=4) / N
    comp = np.array([np.bincount(t[list(c)], minlength=4) / len(c) for c in comms])
    spec = float(np.abs(comp - share).sum(axis=1).mean())
    dev = comp - share; nrm = np.linalg.norm(dev, axis=1); ok = nrm > 0; u = dev[ok] / nrm[ok, None]
    S = u @ u.T; m = len(u); rep = float((S.sum() - m) / (m * (m - 1)))
    radii = []
    for c in comms:
        xs = [i % W for i in c]; ys = [i // W for i in c]; cx, cy = wrapc(xs, W), wrapc(ys, W)
        dx = (np.array(xs) - cx + W / 2) % W - W / 2; dy = (np.array(ys) - cy + W / 2) % W - W / 2; radii.append(np.hypot(dx, dy).mean())
    # finest communities (level 0) sizes, and how many top-level groups
    return {'arm': arm, 'seed': s, 'levels': len(levels), 'Q': [round(q, 3) for q in qs], 'communities': len(levels[0]), 'top': len(levels[-1]),
            'median_size': float(np.median([len(c) for c in levels[0]])), 'radius': float(np.mean(radii)), 'specificity': spec, 'repetition': rep,
            'comp': comp.round(3).tolist()}, (W, k, t, o, levels)
def picture(arm, s, W, k, t, o, levels, out):
    S = 8; P = W * S; im = Image.new('RGB', (3 * P + 40, P + 24), (250, 250, 250)); d = ImageDraw.Draw(im)
    # 1: wiring on the sheet, edges coloured by source type (short-way, wrapped edges skipped across the seam)
    a = Image.new('RGB', (P, P), (14, 14, 20)); da = ImageDraw.Draw(a)
    for i in range(W * W):
        x0, y0 = (i % W + .5) * S, (i // W + .5) * S
        for j in o[i]:
            x1, y1 = (j % W + .5) * S, (j // W + .5) * S
            if abs(x1 - x0) < P / 2 and abs(y1 - y0) < P / 2: da.line((x0, y0, x1, y1), fill=TYPE_COLS[t[i]] + (0,), width=1)
    for i in range(W * W): x0, y0 = (i % W + .5) * S, (i // W + .5) * S; da.ellipse((x0 - 1.5, y0 - 1.5, x0 + 1.5, y0 + 1.5), fill=TYPE_COLS[t[i]])
    # 2: communities (finest level), random colours
    rng = np.random.default_rng(7); lab = np.zeros(W * W, int)
    for n, c in enumerate(levels[0]):
        for i in c: lab[i] = n
    cols = rng.integers(40, 230, size=(len(levels[0]), 3))
    b = Image.fromarray(cols[lab].reshape(W, W, 3).astype(np.uint8)).resize((P, P), Image.NEAREST)
    # draw type as a dot on top
    db = ImageDraw.Draw(b)
    for i in range(W * W): x0, y0 = (i % W + .5) * S, (i // W + .5) * S; db.ellipse((x0 - 1.6, y0 - 1.6, x0 + 1.6, y0 + 1.6), fill=TYPE_COLS[t[i]])
    # 3: connection matrix ordered by top level, then finest level, then type
    top = np.zeros(W * W, int)
    for n, c in enumerate(levels[-1]):
        for i in c: top[i] = n
    order = sorted(range(W * W), key=lambda i: (top[i], lab[i], t[i])); pos = np.empty(W * W, int); pos[order] = np.arange(W * W)
    M = np.full((P, P, 3), 255, np.uint8); sc = P / (W * W)
    for i in range(W * W):
        for j in o[i]: M[int(pos[i] * sc), int(pos[j] * sc)] = TYPE_COLS[t[i]]
    c = Image.fromarray(M)
    for x, img in enumerate([a, b, c]): im.paste(img, (x * (P + 20), 24))
    d.text((4, 5), f'{arm} seed {s}: wiring (edge colour = source type) · communities (dot = type) · connections ordered by community', fill=(0, 0, 0))
    im.save(out)
rows = []
for arm in ARMS:
    for s in [1, 2, 3]:
        r, g = analyse(arm, s); rows.append(r)
        if s == 1: picture(arm, s, *g, f'wiring-{arm}.png')
json.dump(rows, open('structure.json', 'w'), indent=1)
R = {}
for f in ['results-part1.json', 'results-part2.json']:
    for x in json.load(open(f)): R[(x['arm'], x['seed'])] = x
lines = ['arm                seed levels  Q by level            communities  median size  radius  specificity  repetition']
for r in rows:
    lines.append(f"{r['arm'].ljust(18)} {r['seed']}    {r['levels']}       {str(r['Q']).ljust(22)} {r['communities']:4d}         {r['median_size']:5.0f}       {r['radius']:.2f}    {r['specificity']:.3f}        {r['repetition']:+.3f}")
lines.append('')
lines.append('realised table (share of a type\'s connections going to each type) against P, seed 1:')
for arm in ['table', 'table-coop0.5', 'lopsided-coop0.5']:
    x = R[(arm, 1)]; lines.append(f'{arm}:'); [lines.append(f"  type {a}: realised {x['realised'][a]}  P {[round(v, 2) for v in x['P'][a]]}") for a in range(4)]
open('out-structure.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
