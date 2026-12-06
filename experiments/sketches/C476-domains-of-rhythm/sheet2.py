# C476 · Part 2 sheet: domain maps at the last window (steps 18,000 to 20,000), flat leak, kick 0.12, by gain spread (columns) and seed (rows). Colours as sheet.py.
import json, colorsys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16); W = H = 250
COLS = [('-spread0.005', '0.5%'), ('-spread0.01', '1%'), ('', '2%'), ('-spread0.04', '4%'), ('-spread0.08', '8%')]
def colour(s):
  if s < 0: return (40, 40, 40)
  h = (s * 0.61803) % 1; r, g, b = colorsys.hsv_to_rgb(h, 0.65, 0.95); return (int(r * 255), int(g * 255), int(b * 255))
im = Image.new('RGB', (5 * W, 60 + 2 * H), (8, 8, 12)); d = ImageDraw.Draw(im)
d.text((10, 6), 'C476 domains of rhythm · Part 2 (every cell can beat) · domain maps at step 20,000', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'columns: how much cells differ in pace (gain spread); each colour = the cells one heartbeat drives (white = the heartbeat)', fill=(190, 190, 190), font=F)
for ci, (tag, lab) in enumerate(COLS):
  for s in (1, 2):
    fr = [f for f in json.load(open(f'out/frames-g0.013-k0.12-flat{tag}-s{s}.json')) if len(f[1][0]) == 3]; k, cells = fr[-1]; ox, oy = ci * W, 60 + (s - 1) * H
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); n = len(set(c[2] for c in cells)); d.text((ox + 5, oy + 4), f'spread {lab} · s{s} · {n} domains', fill=(220, 220, 220), font=F)
    sc = (W - 30) / 1.0; rr = 0.018 * sc
    for i, c in enumerate(cells):
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + H / 2 + 8 - c[1] / 1e4 * sc; d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 255, 255) if c[2] == i else colour(c[2]))
im.save('sheet-part2-domains.png'); print('ok')
