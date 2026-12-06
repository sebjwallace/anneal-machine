# C489 · At the last frame: units, cells per unit, core compactness, mean contacts, solidity (area of the body, rasterised at 0.01 with each cell a disc of radius 0.025,
# against the area of its convex hull), and the run's bubbling and committed share.
import json, math
def hull(pts):
  pts = sorted(set(pts)); 
  if len(pts) < 3: return pts
  def cr(o, a, b): return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0])
  lo, up = [], []
  for p in pts:
    while len(lo) >= 2 and cr(lo[-2], lo[-1], p) <= 0: lo.pop()
    lo.append(p)
  for p in reversed(pts):
    while len(up) >= 2 and cr(up[-2], up[-1], p) <= 0: up.pop()
    up.append(p)
  return lo[:-1] + up[:-1]
def area(poly): return abs(sum(poly[i][0] * poly[(i + 1) % len(poly)][1] - poly[(i + 1) % len(poly)][0] * poly[i][1] for i in range(len(poly)))) / 2
print('arm seed: cells | units | cells per unit | core compactness | contacts | solidity | elongation | switches per cell per 10k | committed')
for a in ['commit', 'committable', 'table']:
  for s in (1, 2):
    R = json.load(open(f'out/{a}-s{s}.json')); f = json.load(open(f'out/frames-{a}-s{s}.json'))[-1][1]; n = len(f); P = [(c[0] / 1e4, c[1] / 1e4) for c in f]
    m = {}
    for c in f: m[c[2]] = m.get(c[2], 0) + 1
    U = sum(1 for v in m.values() if v >= 10)
    nb = [[] for _ in range(n)]
    for i in range(n):
      for j in range(i + 1, n):
        if math.hypot(P[i][0] - P[j][0], P[i][1] - P[j][1]) < 0.05: nb[i].append(j); nb[j].append(i)
    core = [i for i in range(n) if f[i][4] == 0]; comp = sum(1 for i in core if nb[i] and sum(1 for j in nb[i] if f[j][4] == 0) > len(nb[i]) / 2) / max(1, len(core))
    g = 0.01; occ = set()
    for (x, y) in P:
      for dx in range(-3, 4):
        for dy in range(-3, 4):
          if (dx * g) ** 2 + (dy * g) ** 2 <= 0.025 ** 2: occ.add((round(x / g) + dx, round(y / g) + dy))
    H = hull([(p[0], p[1]) for p in P]); ha = area(H) + 0.025 * sum(math.hypot(H[i][0] - H[i - 1][0], H[i][1] - H[i - 1][1]) for i in range(len(H))) + math.pi * 0.025 ** 2
    print(f"{a} s{s}: {n} | {U} | {n / max(1, U):.0f} | {comp:.2f} | {sum(len(q) for q in nb) / n:.1f} | {len(occ) * g * g / ha:.2f} | {R['track'][-1]['elongation']} | {R['switchesPerCellPer10k']} | {R['committedShare']}")
