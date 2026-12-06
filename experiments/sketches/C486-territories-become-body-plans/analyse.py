# C486 · At the end: territories, cells per territory, layered share (core < middle < rim mean distance from the territory's pacemaker, i.e. its source cell),
# core compactness (share of core cells with over half their contacts core), mean contacts, kind counts.
import json, math
print('arm seed: territories | cells per territory | layered share | core compactness | mean contacts | core/middle/rim | elongation')
for a in ['labels', 'layers', 'strong']:
  for s in (1, 2):
    R = json.load(open(f'out/{a}-s{s}.json')); FR = json.load(open(f'out/frames-{a}-s{s}.json')); f = FR[-1][1]; n = len(f)
    P = [(c[0] / 1e4, c[1] / 1e4) for c in f]
    nb = [[] for _ in range(n)]
    for i in range(n):
      for j in range(i + 1, n):
        if math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) < 0.05: nb[i].append(j); nb[j].append(i)
    terr = {}
    for i, c in enumerate(f): terr.setdefault(c[2], []).append(i)
    T = {k: v for k, v in terr.items() if len(v) >= 10}
    # pacemaker position: the territory's source is a cell index of the simulation, not of this frame; use the centre of its core cells (kind 0), else of all cells
    lay = 0; tot = 0
    for k, v in T.items():
      cores = [i for i in v if f[i][4] == 0]; base = cores if cores else v
      cx = sum(P[i][0] for i in base) / len(base); cy = sum(P[i][1] for i in base) / len(base)
      md = []
      for kd in (0, 1, 2):
        m = [math.hypot(P[i][0] - cx, P[i][1] - cy) for i in v if f[i][4] == kd]; md.append(sum(m) / len(m) if m else None)
      tot += 1
      if all(q is not None for q in md) and md[0] < md[1] < md[2]: lay += 1
    core = [i for i in range(n) if f[i][4] == 0]; comp = sum(1 for i in core if nb[i] and sum(1 for j in nb[i] if f[j][4] == 0) > len(nb[i]) / 2) / max(1, len(core))
    kc = [sum(1 for c in f if c[4] == k) for k in range(3)]
    print(f"{a} s{s}: {len(T)} | {n / max(1, len(T)):.0f} | {lay}/{tot} | {comp:.2f} | {sum(len(q) for q in nb) / n:.1f} | {kc[0]}/{kc[1]}/{kc[2]} | {R['track'][-1]['elongation']}")
