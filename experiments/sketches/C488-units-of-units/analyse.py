# C488 · At the last frame: units (fast sources owning 10+ cells), groups (slow sources owning 30+ cells), units per group, nesting (share of units with 80%+ of
# their cells in one group), inner/outer units (by the majority role of their cells), mean contacts, elongation; plus unit counts over the last 10 frames.
import json, math
print('arm seed: cells | units (last 10 frames) | cells per unit | groups | cells per group | units per group | nested units | inner/outer units | mean contacts | elongation')
for a in ['one', 'two', 'clefts']:
  for s in (1, 2):
    R = json.load(open(f'out/{a}-s{s}.json')); FR = json.load(open(f'out/frames-{a}-s{s}.json')); f = FR[-1][1]; n = len(f)
    uc = []
    for fr in FR[-10:]:
      m = {}
      for c in fr[1]: m[c[2]] = m.get(c[2], 0) + 1
      uc.append(sum(1 for v in m.values() if v >= 10))
    U = {}; G = {}
    for i, c in enumerate(f): U.setdefault(c[2], []).append(i); G.setdefault(c[5], []).append(i)
    U = {k: v for k, v in U.items() if len(v) >= 10}; G = {k: v for k, v in G.items() if len(v) >= 30 and k >= 0} if a != 'one' else {}
    nested = 0; per = {}; io = [0, 0]
    for k, v in U.items():
      gc = {}
      for i in v: gc[f[i][5]] = gc.get(f[i][5], 0) + 1
      g, cnt = max(gc.items(), key=lambda q: q[1])
      if cnt / len(v) >= 0.8: nested += 1
      per[g] = per.get(g, 0) + 1
      io[1 if sum(1 for i in v if f[i][4] >= 3) > len(v) / 2 else 0] += 1
    P = [(c[0] / 1e4, c[1] / 1e4) for c in f]; con = 0
    for i in range(n):
      for j in range(i + 1, n):
        if math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) < 0.05: con += 2
    upg = sorted([per.get(g, 0) for g in G], reverse=True)
    print(f"{a} s{s}: {n} | {min(uc)}-{max(uc)} | {n / max(1, len(U)):.0f} | {len(G)} | {', '.join(str(len(v)) for v in sorted(G.values(), key=len, reverse=True))} | {upg} | {nested}/{len(U)} | {io[0]}/{io[1]} | {con / n:.1f} | {R['track'][-1]['elongation']}")
