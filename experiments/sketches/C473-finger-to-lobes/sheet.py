# C473 · Sheet: the body when it reaches 400 cells, for each kick (columns) and seed (rows). Colour by birth time (purple early, yellow late; grey = start). Each panel scaled to fit, scale bar 0.25.
import json
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
KICKS = ['0.12', '0.15', '0.18', '0.2', '0.22', '0.25', '0.3']; W = H = 240
rows = {(r[0], r[1]): r for r in json.load(open('out-measures.json'))}
im = Image.new('RGB', (7 * W, 60 + 2 * H), (8, 8, 12)); d = ImageDraw.Draw(im)
d.text((10, 6), 'C473 finger to lobes · each body at 400 cells', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'columns: how strongly a firing cell passes the beat on (kick), weak to strong; rows: seeds 1, 2; grey = start, purple to yellow = early to late births', fill=(190, 190, 190), font=F)
for ci, kk in enumerate(KICKS):
  for s in (1, 2):
    fr = json.load(open(f'out/frames-kick{kk}-s{s}.json')); full = rows[(kk, s)][2]; k, cells = min(fr, key=lambda q: abs(q[0] - full)); ox, oy = ci * W, 60 + (s - 1) * H
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), f'kick {kk} · s{s} · step {k}', fill=(220, 220, 220), font=F)
    xs = [c[0] / 1e4 for c in cells]; ys = [c[1] / 1e4 for c in cells]; cx = (max(xs) + min(xs)) / 2; cy = (max(ys) + min(ys)) / 2; span = max(max(xs) - min(xs), max(ys) - min(ys), 0.5); sc = (W - 30) / span; rr = max(1.1, 0.017 * sc)
    for c, X0, Y0 in zip(cells, xs, ys):
      X = ox + W / 2 + (X0 - cx) * sc; Y = oy + H / 2 + 8 - (Y0 - cy) * sc; b = c[4]
      fill = (120, 120, 130) if b <= 0 else (lambda f: (int(60 + 195 * f), int(40 + 180 * f), int(140 - 100 * f)))(b / max(k, 1))
      d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 255, 255) if c[3] else fill)
    L = 0.25 * sc; d.line([ox + 8, oy + H - 10, ox + 8 + L, oy + H - 10], fill=(200, 200, 200), width=2)
im.save('sheet-at-400.png'); print('ok')
