# C417 · End states: cells coloured by state (1 orange, 0 blue, blended between). python3 render.py <run> [<run> ...] <out.png>
import json, sys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 460; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17)
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im); sc = S / 2 / 1.5
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json'))
  d.text((k * S + 8, 6), f"{r['arm']} s{r['seed']} · grouping {r['grouping']} · pieces {r['pieces']}", fill=(225, 225, 225), font=F)
  for p in r['pos']:
    u = p[2]; c = (int(70 + 180 * u), int(130 + 10 * u), int(240 - 200 * u)); X, Y = k * S + S / 2 + p[0] * sc, 30 + S / 2 + p[1] * sc; d.ellipse([X - 2, Y - 2, X + 2, Y + 2], fill=c)
im.save(outp); print('ok', outp)
