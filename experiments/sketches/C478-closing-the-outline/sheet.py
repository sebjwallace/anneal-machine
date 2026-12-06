# C478 · Sheet: columns = mark s1, mark s2, let go s1, let go s2; rows = spread 1% at step 6,000, spread 1% at the end, spread 2% at step 6,000, spread 2% at the end.
# Unit cells dimly coloured by their unit (the heartbeat they fire for); border cells white (kind 1) or grey (kind 2, let go).
import json, colorsys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16); W = H = 260
COLS = [('mark', 1), ('mark', 2), ('let-go', 1), ('let-go', 2)]; ROWS = [(0.01, 6000), (0.01, None), (0.02, 6000), (0.02, None)]
def colour(s):
  if s < 0: return (40, 40, 40)
  h = (s * 0.61803) % 1; r, g, b = colorsys.hsv_to_rgb(h, 0.55, 0.6); return (int(r * 255), int(g * 255), int(b * 255))
im = Image.new('RGB', (4 * W, 60 + 4 * H), (8, 8, 12)); d = ImageDraw.Draw(im)
d.text((10, 6), 'C478 closing the outline', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'unit cells coloured by their unit; border cells white (grey once they let go, from step 8,000 in the let-go arm)', fill=(190, 190, 190), font=F)
for ci, (a, s) in enumerate(COLS):
  for ri, (sp, st) in enumerate(ROWS):
    fr = json.load(open(f'out/frames-{a}-spread{sp}-s{s}.json')); k, cells = fr[-1] if st is None else min(fr, key=lambda q: abs(q[0] - st)); ox, oy = ci * W, 60 + ri * H
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 5, oy + 4), f'{a} · spread {int(sp * 100)}% · s{s} · step {k}', fill=(220, 220, 220), font=F)
    xs = [c[0] / 1e4 for c in cells]; ys = [c[1] / 1e4 for c in cells]; span = max(max(xs) - min(xs), max(ys) - min(ys), 0.9); cx = (max(xs) + min(xs)) / 2; cy = (max(ys) + min(ys)) / 2; sc = (W - 30) / span; rr = 0.018 * sc
    for c in cells:
      X = ox + W / 2 + (c[0] / 1e4 - cx) * sc; Y = oy + H / 2 + 8 - (c[1] / 1e4 - cy) * sc; fill = (245, 245, 245) if c[2] == 1 else (120, 120, 125) if c[2] == 2 else colour(c[3])
      d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=fill)
im.save('sheet.png'); print('ok')
