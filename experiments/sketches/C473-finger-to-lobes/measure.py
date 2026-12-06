# C473 · Measures per run: step reaching 400 cells; growing points (births in each 3,000-step window while growing, grouped by place: single linkage within 0.12; groups of 3 or more births count);
# the form at 400 cells (elongation, reach = farthest / rms size, size). python3 measure.py
import json, math
KICKS = ['0.12', '0.15', '0.18', '0.2', '0.22', '0.25', '0.3']
def groups(pts, R=0.12):
  n = len(pts); seen = [0] * n; out = []
  for i in range(n):
    if seen[i]: continue
    st = [i]; seen[i] = 1; c = 0
    while st:
      a = st.pop(); c += 1
      for b in range(n):
        if not seen[b] and math.dist(pts[a], pts[b]) < R: seen[b] = 1; st.append(b)
    out.append(c)
  return out
def form(c):
  P = [(q[0] / 1e4, q[1] / 1e4) for q in c]; n = len(P); mx = sum(p[0] for p in P) / n; my = sum(p[1] for p in P) / n
  sxx = sum((p[0] - mx) ** 2 for p in P) / n; syy = sum((p[1] - my) ** 2 for p in P) / n; sxy = sum((p[0] - mx) * (p[1] - my) for p in P) / n; tr = sxx + syy; det = sxx * syy - sxy * sxy
  l1 = tr / 2 + math.sqrt(max(0, tr * tr / 4 - det)); l2 = tr / 2 - math.sqrt(max(0, tr * tr / 4 - det)); s = math.sqrt(tr)
  return math.sqrt(l1 / l2), max(math.dist(p, (mx, my)) for p in P) / s, s
print('kick seed | reached 400 at step | growing points per 3,000-step window while growing (mean, and the list) | at 400 cells: elongation, reach, size')
rows = []
for kk in KICKS:
  for s in (1, 2):
    r = json.load(open(f'out/kick{kk}-s{s}.json')); fr = json.load(open(f'out/frames-kick{kk}-s{s}.json'))
    full = next((t['step'] for t in r['track'] if t['cells'] >= 400), None) or 60000
    # births with the parent's place: parent position from the nearest frame
    pos = {}; living = set(range(60)); bl = r['birthLog']; b = 0
    for k, cells in fr:
      while b < len(bl) and bl[b][0] <= k: living.add(bl[b][2]); b += 1
      for i, c in zip(sorted(living), cells): pos[(k, i)] = (c[0] / 1e4, c[1] / 1e4)
    gp = []
    for w0 in range(0, full, 3000):
      pts = [pos[((k // 100) * 100, i)] for k, i, j in bl if w0 <= k < w0 + 3000 and ((k // 100) * 100, i) in pos]
      if len(pts) >= 3: gp.append(sum(1 for g in groups(pts) if g >= 3))
    f400 = min(fr, key=lambda q: abs(q[0] - full)); e, reach, size = form(f400[1])
    rows.append((kk, s, full, sum(gp) / len(gp) if gp else 0, gp, e, reach, size))
    print(f'{kk} s{s} | {full} | {sum(gp) / len(gp) if gp else 0:.1f} {gp} | {e:.2f}, {reach:.2f}, {size:.3f}')
json.dump(rows, open('out-measures.json', 'w'))
