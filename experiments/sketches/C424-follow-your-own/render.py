# C424 · End states: fast kind orange, slow kind blue; view centred on the start. python3 render.py <run> [<run> ...] <out.png>
import json, sys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 420; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); sc = (S / 2 - 10) / 1.3; COL = [(255, 150, 60), (90, 160, 255)]
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); d.text((k * S + 8, 6), f"{r['arm']} s{r['seed']} · mixing {r['mixing']} · pieces {len(r['pieces'])}", fill=(225, 225, 225), font=F)
  for p, kk in zip(r['pos'], r['kind']): X, Y = k * S + S / 2 + p[0] * sc, 30 + S / 2 + p[1] * sc; d.ellipse([X - 1.5, Y - 1.5, X + 1.5, Y + 1.5], fill=COL[kk])
im.save(outp); print('ok', outp)
