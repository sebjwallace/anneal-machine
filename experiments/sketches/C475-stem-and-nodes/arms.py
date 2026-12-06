# C475 · Arm count: around the densest point of the body at 700 cells (the cell with the most cells within 0.1), count separate clusters of cells (touching within 0.06)
# in rings at radii 0.3, 0.45 and 0.6 (ring width 0.06). Arms leaving a hub show as clusters crossing the ring. python3 arms.py <dir with out/> → prints a table
import json, math, sys
base = sys.argv[1] if len(sys.argv) > 1 else '.'
def clusters(P, R=0.06):
  n = len(P); seen = [0] * n; c = 0
  for i in range(n):
    if seen[i]: continue
    c += 1; st = [i]; seen[i] = 1
    while st:
      a = st.pop()
      for b in range(n):
        if not seen[b] and math.dist(P[a], P[b]) < R: seen[b] = 1; st.append(b)
  return c
import glob, os
for f in sorted(glob.glob(f'{base}/out/frames-*.json')):
  name = os.path.basename(f)[7:-5]; r = json.load(open(f'{base}/out/{name}.json')); cap = max(t['cells'] for t in r['track']); full = next((t['step'] for t in r['track'] if t['cells'] >= cap), 0)
  fr = json.load(open(f)); k, c = min(fr, key=lambda q: abs(q[0] - full)); P = [(q[0] / 1e4, q[1] / 1e4) for q in c]
  dens = [sum(1 for q in P if math.dist(p, q) < 0.1) for p in P]; h = P[dens.index(max(dens))]
  out = []
  for rad in (0.3, 0.45, 0.6):
    ring = [p for p in P if abs(math.dist(p, h) - rad) < 0.03]; out.append(clusters(ring) if ring else 0)
  print(f'{name}: at {cap} cells (step {k}); hub density {max(dens)} cells within 0.1; arms crossing rings 0.3 / 0.45 / 0.6: {out[0]} / {out[1]} / {out[2]}')
