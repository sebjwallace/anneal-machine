# C402 · Before and after: cells in region colours; links of the starting tissue coloured by length now over length then (orange: shorter, blue: longer, grey: unchanged).
# Rows: runs; columns: start, end. python3 render.py <run> [<run> ...] <out.png>
import json, sys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 560
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18)
REG = [(240, 120, 60), (90, 200, 120), (90, 140, 240), (200, 120, 220)]
def lc(r):
  if r < 1: u = min(1, (1 - r) / 0.4); return (int(90 + 165 * u), int(90 + 60 * u), int(90 - 50 * u))
  u = min(1, (r - 1) / 0.4); return (int(90 - 40 * u), int(90 + 60 * u), int(90 + 165 * u))
im = Image.new('RGB', (2 * S, (S + 30) * len(runs)), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); y0 = k * (S + 30)
  pts = r['start'] + r['end']; xs = [p[0] for p in pts]; ys = [p[1] for p in pts]; cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; ext = max(max(xs) - min(xs), max(ys) - min(ys)) / 2 + 1; sc = S / (2 * ext)
  d.text((10, y0 + 4), f"tissue {r['tissue']} · θ {r['theta']} · {r['arm']} · left: start · right: after 6,000 steps (links: orange shorter, blue longer)", fill=(220, 220, 220), font=F)
  for col, P in [(0, r['start']), (1, r['end'])]:
    Q = lambda p: (col * S + S / 2 + (p[0] - cx) * sc, y0 + 30 + S / 2 + (p[1] - cy) * sc)
    for a, b, ratio, orig, alive in r['links']:
      if not orig or not alive: continue
      d.line([Q(P[a]), Q(P[b])], fill=lc(1 if col == 0 else ratio), width=1)
    for p in P:
      X, Y = Q(p); c = REG[p[2] % 4]; d.ellipse([X - 2.2, Y - 2.2, X + 2.2, Y + 2.2], fill=c)
im.save(outp); print('ok', outp)
