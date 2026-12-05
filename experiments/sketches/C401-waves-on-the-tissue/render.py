# C401 · Maps: left, the tissue (region colours) with its neighbour links; right, firing rate per cell (dark: never; bright: most). python3 render.py <run> [<run> ...] <out.png>
import json, sys, math
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 620
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18)
REG = [(240, 120, 60), (90, 200, 120), (90, 140, 240), (200, 120, 220)]
im = Image.new('RGB', (2 * S, (S + 30) * len(runs)), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); C = json.load(open(f"tissue/s{r['tissue']}.json"))['cells']; y0 = k * (S + 30)
  xs = [c['x'] for c in C]; ys = [c['y'] for c in C]; cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; ext = max(max(xs) - min(xs), max(ys) - min(ys)) / 2 + 0.02; sc = S / (2 * ext)
  P = lambda c, ox: (ox + S / 2 + (c['x'] - cx) * sc, y0 + 30 + S / 2 + (c['y'] - cy) * sc - 15)
  d.text((10, y0 + 4), f"tissue {r['tissue']} · θ {r['theta']} · seed {r['seed']} · links (left) and firing rate (right) · main piece {r['pieceSizes'][0]} of {r['N']} cells", fill=(220, 220, 220), font=F)
  sp = r['spacing']
  for i, a in enumerate(C):
    for j in range(i + 1, len(C)):
      b = C[j]
      if math.hypot(a['x'] - b['x'], a['y'] - b['y']) < 1.5 * sp: d.line([P(a, 0), P(b, 0)], fill=(70, 70, 80), width=1)
  mx = max(r['fires']) or 1
  for i, c in enumerate(C):
    X, Y = P(c, 0); d.ellipse([X - 2.5, Y - 2.5, X + 2.5, Y + 2.5], fill=REG[c['region'] % 4])
    v = r['fires'][i] / mx; X, Y = P(c, S); g = int(30 + 225 * v); d.ellipse([X - 3, Y - 3, X + 3, Y + 3], fill=(g, int(g * 0.85), int(40 + 60 * v)))
im.save(outp); print('ok', outp)
