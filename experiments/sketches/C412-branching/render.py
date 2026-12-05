# C412 · End states: cells coloured by birth time (dark violet first, yellow last). python3 render.py <run> [<run> ...] <out.png>
import json, sys, colorsys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 460
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17)
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); P = r['pos']; mx = sum(p[0] for p in P) / len(P); my = sum(p[1] for p in P) / len(P); T = max(p[2] for p in P) or 1
  sc = (S / 2 - 8) / max(r['rmax'], 20)
  d.text((k * S + 8, 6), f"nutrient {r['n0']} · seed {r['seed']} · compactness {r['compactness']}", fill=(225, 225, 225), font=F)
  for p in P:
    u = p[2] / T; c = tuple(int(255 * v) for v in colorsys.hsv_to_rgb(0.75 - 0.6 * u, 0.8, 0.45 + 0.55 * u))
    X, Y = k * S + S / 2 + (p[0] - mx) * sc, 30 + S / 2 + (p[1] - my) * sc; rr = max(1.2, 0.47 * sc); d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=c)
im.save(outp); print('ok', outp)
