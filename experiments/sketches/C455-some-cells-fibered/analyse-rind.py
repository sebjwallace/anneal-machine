# C455 · Core and rind: in each piece (cells joined by gaps under 0.06, at least 10 cells) holding both kinds, the fibered cells' mean distance from the piece's centre
# over the free cells'; and how many free cells sit in such mixed pieces. Reads out/frames-<arm>-s<seed>.json (rebuilt by sim.js). python3 analyse-rind.py
import json, math
def an(a, s):
  fr = json.load(open(f'out/frames-{a}-s{s}.json')); kd = json.load(open(f'out/{a}-s{s}.json'))['kind']
  c = [(p[0] / 1e4, p[1] / 1e4) for p in fr[-1][1]]; N = len(c); nb = [[] for _ in range(N)]
  for i in range(N):
    for j in range(i + 1, N):
      if math.dist(c[i], c[j]) < 0.06: nb[i].append(j); nb[j].append(i)
  seen = [0] * N; ratios = []; inside = 0
  for i in range(N):
    if seen[i]: continue
    g = []; q = [i]; seen[i] = 1
    while q:
      x = q.pop(); g.append(x)
      for y in nb[x]:
        if not seen[y]: seen[y] = 1; q.append(y)
    F = [k for k in g if kd[k] == 0]; R = [k for k in g if kd[k] == 1]
    if len(g) < 10 or not F or not R: continue
    mx = sum(c[k][0] for k in g) / len(g); my = sum(c[k][1] for k in g) / len(g)
    ratios.append(round(sum(math.dist(c[k], (mx, my)) for k in F) / len(F) / (sum(math.dist(c[k], (mx, my)) for k in R) / len(R)), 2)); inside += len(R)
  return ratios, inside, kd.count(1)
for a in ['A2-half-scattered', 'A3-quarter-scattered', 'A5-half-scattered-grain', 'B2-half-scattered', 'B3-quarter-scattered', 'B4-half-bunched', 'B5-half-scattered-grain']:
  for s in (1, 2, 3):
    r, ins, fr = an(a, s); print(a, s, 'fibered/free radius in mixed pieces', r, 'free cells in mixed pieces', ins, 'of', fr)
