# C429 Part 1 · Pull and release, end states: pulled-left quarter red, pulled-right quarter green, the rest grey. python3 render.py <run> [<run> ...] <out.png>
import json, sys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 360; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); sc = (S / 2 - 10) / 0.95
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); fr = json.load(open(f'out/frames-{name}.json')); side = [c[2] for c in fr[-1][1]]
  d.text((k * S + 6, 6), f"{r['arm']} s{r['seed']} · kept {r['kept']} · neighbours {r['neighboursKept']}", fill=(225, 225, 225), font=F)
  for (x, y), s in zip(r['pos'], side): X, Y = k * S + S / 2 + x * sc, 30 + S / 2 + y * sc; d.ellipse([X - 1.6, Y - 1.6, X + 1.6, Y + 1.6], fill=(230, 90, 80) if s < 0 else (90, 200, 120) if s > 0 else (150, 150, 160))
im.save(outp); print('ok', outp)
