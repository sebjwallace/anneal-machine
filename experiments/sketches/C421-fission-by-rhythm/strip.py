# C421 · Four moments of one run (cells blue, firing white), view fitted to the end. python3 strip.py <run>
import json, sys
from PIL import Image, ImageDraw
name = sys.argv[1]; fr = json.load(open(f'out/frames-{name}.json')); S = 360
last = fr[-1][1]; xs = [c[0] / 1e4 for c in last]; ys = [c[1] / 1e4 for c in last]; mx, my = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; sc = (S - 20) / max(max(xs) - min(xs), max(ys) - min(ys))
im = Image.new('RGB', (S * 4, S), (6, 6, 9)); d = ImageDraw.Draw(im)
for k, i in enumerate([150, 300, 450, len(fr) - 1]):
  t, cells = fr[i]
  for c in cells: X, Y = k * S + S / 2 + (c[0] / 1e4 - mx) * sc, S / 2 + (c[1] / 1e4 - my) * sc; d.ellipse([X - 1.5, Y - 1.5, X + 1.5, Y + 1.5], fill=(255, 255, 255) if c[2] else (60, 120, 200))
  d.text((k * S + 6, 4), f"step {t}", fill=(220, 220, 220))
im.save(f'strip-{name}.png'); print('ok')
