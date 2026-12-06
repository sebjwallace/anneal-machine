# C476 · Sheet: domain maps at the last window (steps 18,000 to 20,000) for every gain, kick and seed. Each domain its own colour (by its source cell); seam cells darker; the domain's source cell white.
import json, colorsys, sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
W = H = 230; GAINS = ['0.01', '0.013']; KICKS = ['0.08', '0.12', '0.2']; WIN = int(sys.argv[1]) if len(sys.argv) > 1 else -1
def colour(s):
  if s < 0: return (40, 40, 40)
  h = (s * 0.61803) % 1; r, g, b = colorsys.hsv_to_rgb(h, 0.65, 0.95); return (int(r * 255), int(g * 255), int(b * 255))
im = Image.new('RGB', (6 * W, 60 + 2 * H), (8, 8, 12)); d = ImageDraw.Draw(im)
for gi, g in enumerate(GAINS):
  for ki, kk in enumerate(KICKS):
    for s in (1, 2):
      fr = [f for f in json.load(open(f'out/frames-g{g}-k{kk}-s{s}.json')) if len(f[1][0]) == 3]; k, cells = fr[WIN]; col = gi * 3 + ki; ox, oy = col * W, 60 + (s - 1) * H
      d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 5, oy + 4), f'gain {g} · kick {kk} · s{s}', fill=(220, 220, 220), font=F)
      dom = [c[2] for c in cells]; sc = (W - 30) / 1.0; rr = 0.018 * sc
      for i, c in enumerate(cells):
        X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + H / 2 + 8 - c[1] / 1e4 * sc; base = colour(c[2])
        d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 255, 255) if c[2] == i else base)
d.text((10, 6), f'C476 domains of rhythm · domain maps, window ending step {k + 1}', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'each colour = the cells driven by one heartbeat (white = that heartbeat); left three columns gain 0.01 (only rim cells can beat), right three gain 0.013', fill=(190, 190, 190), font=F)
name = f'sheet-domains-{"end" if WIN == -1 else k + 1}.png'; im.save(name); print(name)
