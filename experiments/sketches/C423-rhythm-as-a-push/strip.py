# C423 · Five moments of one run (fast orange, slow blue, firing white). python3 strip.py <run>
import json, sys
from PIL import Image, ImageDraw
name = sys.argv[1]; fr = json.load(open(f'out/frames-{name}.json')); S = 300; sc = (S / 2 - 6) / 1.3; COL = [(230, 130, 50), (70, 140, 230)]
im = Image.new('RGB', (S * 5, S), (6, 6, 9)); d = ImageDraw.Draw(im)
for k, i in enumerate([0, 50, 125, 250, len(fr) - 1]):
  t, cells = fr[i]
  for c in cells: X, Y = k * S + S / 2 + c[0] / 1e4 * sc, S / 2 + c[1] / 1e4 * sc; d.ellipse([X - 1.3, Y - 1.3, X + 1.3, Y + 1.3], fill=(255, 255, 255) if c[2] else COL[c[3]])
  d.text((k * S + 6, 4), f"step {t}", fill=(220, 220, 220))
im.save(f'strip-{name}.png'); print('ok')
