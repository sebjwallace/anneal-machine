# C425 · Five moments of a run (cells blue, firing white). python3 strips.py <run> [<run> ...]
import json, sys
from PIL import Image, ImageDraw
for name in sys.argv[1:]:
  fr = json.load(open(f'out/frames-{name}.json')); r = json.load(open(f'out/{name}.json')); cx, cy = r['centre']; S = 300; sc = (S / 2 - 6) / 1.15
  im = Image.new('RGB', (S * 5, S), (6, 6, 9)); d = ImageDraw.Draw(im)
  for k, i in enumerate([0, 25, 60, 125, len(fr) - 1]):
    t, cells = fr[i]
    for c in cells: X, Y = k * S + S / 2 + (c[0] / 1e4 - cx) * sc, S / 2 + (c[1] / 1e4 - cy) * sc; d.ellipse([X - 1.2, Y - 1.2, X + 1.2, Y + 1.2], fill=(255, 255, 255) if c[2] else (60, 100, 170))
    d.text((k * S + 6, 4), f"step {t}", fill=(220, 220, 220))
  im.save(f'strip-{name}.png')
