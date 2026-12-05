# C429 · End states: fluid cells blue, set cells sand; view fitted to the colony. python3 render.py <run> [<run> ...] <out.png>
import json, sys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 420; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14)
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); P = r['pos']; e = r['track'][-1]
  d.text((k * S + 8, 6), f"{r['arm']} s{r['seed']} · {e['living']} cells · set {e['set']} · pieces {e['pieces']}", fill=(225, 225, 225), font=F)
  xs = [p[0] for p in P]; ys = [p[1] for p in P]; mx, my = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; sc = (S - 30) / max(max(xs) - min(xs), max(ys) - min(ys), 0.5)
  for p, s in zip(P, r['set']): X, Y = k * S + S / 2 + (p[0] - mx) * sc, 30 + S / 2 + (p[1] - my) * sc; d.ellipse([X - 1.6, Y - 1.6, X + 1.6, Y + 1.6], fill=(225, 190, 120) if s else (90, 150, 230))
im.save(outp); print('ok', outp)
