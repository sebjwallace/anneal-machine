# C418 · End states: living cells coloured by age in waves (young yellow, old violet). python3 render.py <run> [<run> ...] <out.png>
import json, sys, colorsys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 420; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16)
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); P = r['pos']; d.text((k * S + 8, 6), f"{r['arm']} s{r['seed']} · living {r['living']} · ring {r['ringIndex']}", fill=(225, 225, 225), font=F)
  if not P: continue
  mx = sum(p[0] for p in P) / len(P); my = sum(p[1] for p in P) / len(P); sc = (S / 2 - 10) / 0.85; A = max(max(p[2] for p in P), 1)
  for p in P:
    u = min(1, p[2] / 14); c = tuple(int(255 * v) for v in colorsys.hsv_to_rgb(0.15 + 0.6 * u, 0.8, 1 - 0.4 * u)); X, Y = k * S + S / 2 + (p[0] - mx) * sc, 30 + S / 2 + (p[1] - my) * sc; d.ellipse([X - 2, Y - 2, X + 2, Y + 2], fill=c)
im.save(outp); print('ok', outp)
