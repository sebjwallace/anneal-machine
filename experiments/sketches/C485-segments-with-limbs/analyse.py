# C485 · Territories at the end (sources owning 10+ cells, over the last 10 frames), how they line up along x (the founders' axis), the body's extents and the axis drift.
import json, math, statistics as st
print('arm seed: territories (min-max over last 10 frames) | territory centres: spread along x / across (sd ratio) | body extent along x, across y | axis angle spread (sd, rad)')
for a in ['polar', 'polar16', 'even8', 'nofade']:
  for s in (1, 2):
    FR = json.load(open(f'out/frames-{a}-s{s}.json'))[-10:]; counts = []
    for f in FR:
      m = {}
      for c in f[1]: m[c[2]] = m.get(c[2], 0) + 1
      counts.append(sum(1 for v in m.values() if v >= 10))
    f = FR[-1][1]; m = {}
    for c in f: m.setdefault(c[2], []).append(c)
    cen = [(sum(c[0] for c in v) / len(v) / 1e4, sum(c[1] for c in v) / len(v) / 1e4) for v in m.values() if len(v) >= 10]
    sx = st.pstdev([q[0] for q in cen]) if len(cen) > 1 else 0; sy = st.pstdev([q[1] for q in cen]) if len(cen) > 1 else 0
    xs = [c[0] / 1e4 for c in f]; ys = [c[1] / 1e4 for c in f]; th = [c[4] / 100 for c in f]; th = [t - 2 * math.pi if t > math.pi else t for t in th]
    print(f"{a} s{s}: territories {min(counts)}-{max(counts)} | sd ratio {sx / max(sy, 1e-9):.2f} | extent x {max(xs) - min(xs):.2f}, y {max(ys) - min(ys):.2f} | axis sd {st.pstdev(th):.2f}")
