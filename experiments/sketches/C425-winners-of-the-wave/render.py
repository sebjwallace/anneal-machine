# C425 · End states: cells grey-blue, switched cells yellow; the pacemaker's place marked with a red ring. python3 render.py <run> [<run> ...] <out.png>
import json, sys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 420; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); sc = (S / 2 - 10) / 1.15
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); cx, cy = r['centre']
  lab = f"{r['arm']} s{r['seed']} · " + (f"switched {r['switchedCount']} · rows {r['align']}" if r['switchedCount'] else f"clumping {r['clump']}")
  d.text((k * S + 8, 6), lab, fill=(225, 225, 225), font=F)
  for (x, y), s in sorted(zip(r['pos'], r['switched']), key=lambda q: q[1]):
    X, Y = k * S + S / 2 + (x - cx) * sc, 30 + S / 2 + (y - cy) * sc; rr = 2.6 if s else 1.5; d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 215, 60) if s else (70, 110, 170))
  X, Y = k * S + S / 2, 30 + S / 2; d.ellipse([X - 8, Y - 8, X + 8, Y + 8], outline=(255, 60, 60), width=2)
im.save(outp); print('ok', outp)
