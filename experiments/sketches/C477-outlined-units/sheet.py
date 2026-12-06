# C477 · Sheet: the tissue at step 20,000 (or argv step), arms in columns; rows: spread 1% seed 1, spread 1% seed 2, spread 2% seed 1, spread 2% seed 2. Cells dimly coloured by domain (the heartbeat they fire for); border cells (type 1) white.
import json, colorsys, sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16); W = H = 260
ARMS = [('mark', 'mark only'), ('loosen', 'border cells stick weakly'), ('let-go', 'border cells let go'), ('tighten', 'border cells pull together')]; ROWS = [(0.01, 1), (0.01, 2), (0.02, 1), (0.02, 2)]; STEP = int(sys.argv[1]) if len(sys.argv) > 1 else None
def colour(s):
  if s < 0: return (40, 40, 40)
  h = (s * 0.61803) % 1; r, g, b = colorsys.hsv_to_rgb(h, 0.55, 0.55); return (int(r * 255), int(g * 255), int(b * 255))
im = Image.new('RGB', (4 * W, 60 + 4 * H), (8, 8, 12)); d = ImageDraw.Draw(im)
for ci, (a, lab) in enumerate(ARMS):
  for ri, (sp, s) in enumerate(ROWS):
    fr = json.load(open(f'out/frames-{a}-spread{sp}-s{s}.json')); k, cells = fr[-1] if STEP is None else min(fr, key=lambda q: abs(q[0] - STEP)); ox, oy = ci * W, 60 + ri * H
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 5, oy + 4), f'{lab} · spread {int(sp * 100)}% · s{s}', fill=(220, 220, 220), font=F)
    sc = (W - 30) / 1.0; rr = 0.018 * sc
    for c in cells:
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + H / 2 + 8 - c[1] / 1e4 * sc; d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(245, 245, 245) if c[2] else colour(c[3]))
d.text((10, 6), f'C477 outlined units · step {k}', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'cells dimly coloured by the heartbeat they fire for (their unit); white = border cells (among the last their wave reaches)', fill=(190, 190, 190), font=F)
name = f'sheet-{"end" if STEP is None else STEP}.png'; im.save(name); print(name)
