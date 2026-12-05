# C410 · End state per run: cells in their type's colour. python3 render.py <run> [<run> ...] <out.png>
import json, sys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 400
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16); COL = [(250, 110, 70), (80, 200, 120), (90, 140, 250)]
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); P = r['pos']; mx = sum(p[0] for p in P) / len(P); my = sum(p[1] for p in P) / len(P)
  ext = max(max(abs(p[0] - mx), abs(p[1] - my)) for p in P) + 1; sc = (S / 2 - 6) / ext
  d.text((k * S + 8, 6), f"{r['arm']} s{r['seed']} · shares {'/'.join(f'{v:.0%}' for v in r['shares'])} · sorting {r['sorting']:.2f}", fill=(225, 225, 225), font=F)
  for i, p in enumerate(P):
    X, Y = k * S + S / 2 + (p[0] - mx) * sc, 30 + S / 2 + (p[1] - my) * sc; rr = max(1.5, 0.45 * sc); d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=COL[r['type'][i]])
im.save(outp); print('ok', outp)
