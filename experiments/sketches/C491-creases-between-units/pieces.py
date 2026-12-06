# C491 · Pieces at the end and first split; seam contacts (mean contacts to cells of another unit, per seam cell).
import json, math
def nbs(f):
  P = [(c[0] / 1e4, c[1] / 1e4) for c in f]; n = len(P); g = {}
  for i, p in enumerate(P): g.setdefault((int(p[0] // 0.05), int(p[1] // 0.05)), []).append(i)
  nb = [[] for _ in range(n)]
  for i, p in enumerate(P):
    gx, gy = int(p[0] // 0.05), int(p[1] // 0.05)
    for dx in (-1, 0, 1):
      for dy in (-1, 0, 1):
        for j in g.get((gx + dx, gy + dy), []):
          if j > i and math.hypot(P[j][0] - p[0], P[j][1] - p[1]) < 0.05: nb[i].append(j); nb[j].append(i)
  return nb
def pieces(f, nb):
  n = len(f); seen = [0] * n; out = []
  for i in range(n):
    if seen[i]: continue
    q = [i]; seen[i] = 1; m = 0
    while q:
      x = q.pop(); m += 1
      for y in nb[x]:
        if not seen[y]: seen[y] = 1; q.append(y)
    out.append(m)
  return sorted(out, reverse=True)
print('arm seed: pieces (10+ cells) | first split of 10+ | seam cells | contacts across seams per seam cell')
for a in ['p03', 'p05', 'p07']:
  for s in (1, 2):
    FR = json.load(open(f'out/frames-{a}-s{s}.json')); f = FR[-1][1]; nb = nbs(f); pc = pieces(f, nb)
    first = None
    for fr in FR[::10]:
      nn = nbs(fr[1]); pp = pieces(fr[1], nn)
      if len(pp) > 1 and pp[1] >= 10: first = fr[0]; break
    seam = [i for i in range(len(f)) if any(f[j][2] != f[i][2] for j in nb[i])]; cross = sum(sum(1 for j in nb[i] if f[j][2] != f[i][2]) for i in seam)
    print(f"{a} s{s}: {sum(1 for p in pc if p >= 10)} ({' '.join(str(p) for p in pc if p >= 10)}) | {first} | {len(seam)} | {cross / max(1, len(seam)):.2f}")
