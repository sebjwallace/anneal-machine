# C472 · Sheet: the bud arm (top) and grow-only (bottom), seeds 1 to 3, at a given step (argv, default the end). Colour by birth time; white = heartbeat; red ring = has been driven from opposite sides.
import json, sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16); W = H = 330
ARMS = [a for a in (sys.argv[2].split(',') if len(sys.argv) > 2 else ['bud', 'grow-only'])]; STEP = int(sys.argv[1]) if len(sys.argv) > 1 else None
def col(b, last):
  if b <= 0: return (120, 120, 130)
  f = b / max(last, 1); return (int(60 + 195 * f), int(40 + 180 * f), int(140 - 100 * f))
im = Image.new('RGB', (3 * W, 60 + len(ARMS) * H), (8, 8, 12)); d = ImageDraw.Draw(im)
for r, a in enumerate(ARMS):
  for s in (1, 2, 3):
    fr = json.load(open(f'out/frames-{a}-s{s}.json')); k, cells = fr[-1] if STEP is None else min(fr, key=lambda q: abs(q[0] - STEP)); ox, oy = (s - 1) * W, 60 + r * H
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), f'{a} · seed {s}', fill=(220, 220, 220), font=F)
    xs = [c[0] / 1e4 for c in cells]; ys = [c[1] / 1e4 for c in cells]; cx = (max(xs) + min(xs)) / 2; cy = (max(ys) + min(ys)) / 2; span = max(max(xs) - min(xs), max(ys) - min(ys), 0.5); sc = (W - 40) / span; rr = max(1.2, 0.017 * sc)
    for c, X0, Y0 in zip(cells, xs, ys):
      X = ox + W / 2 + (X0 - cx) * sc; Y = oy + H / 2 + 8 - (Y0 - cy) * sc; d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 255, 255) if c[3] else col(c[4], k), outline=(230, 60, 60) if c[5] else None)
    L = 0.25 * sc; d.line([ox + 10, oy + H - 12, ox + 10 + L, oy + H - 12], fill=(200, 200, 200), width=2); d.text((ox + 14 + L, oy + H - 20), '0.25', fill=(160, 160, 160), font=F)
d.text((10, 6), f'C472 budding · step {k}', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'grey = start; purple to yellow = early to late births; white = heartbeat; red ring = driven from opposite sides; each panel scaled to fit', fill=(190, 190, 190), font=F)
name = f'sheet-{"end" if STEP is None else STEP}.png'; im.save(name); print(name)
