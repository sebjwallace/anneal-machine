# C488 · Sheet at the last frame for one seed (argv[1]): columns = arms; top row coloured by group (the slow pacemaker whose wave a cell last fired in), with
# unit seams (cells touching a cell of another unit) darkened; bottom row by kind: inner core/middle/rim = dark red/orange/cream, outer = purple/blue/pale blue.
import json, colorsys, sys, math
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
A = [('one', 'one level (fast beat only)'), ('two', 'two levels (roles as labels)'), ('clefts', 'two levels, outer rim weak')]; W = 400; seed = int(sys.argv[1]) if len(sys.argv) > 1 else 1
KC = [(190, 35, 45), (235, 140, 45), (230, 220, 185), (110, 50, 160), (60, 110, 210), (170, 200, 235)]
im = Image.new('RGB', (3 * W, 2 * W + 24), (8, 8, 12)); d = ImageDraw.Draw(im)
def grp(s, a):
  if a == 'one' or s < 0: return (120, 120, 120)
  r, g, b = colorsys.hsv_to_rgb((s * 0.61803) % 1, 0.55, 0.95); return (int(r * 255), int(g * 255), int(b * 255))
for a_, (a, lab) in enumerate(A):
  fr = json.load(open(f'out/frames-{a}-s{seed}.json'))[-1]; c_ = fr[1]; ext = max(max(abs(c[0]), abs(c[1])) for c in c_) / 1e4; sc = (W / 2 - 14) / max(ext, 0.3); r = max(1.5, 0.017 * sc)
  P = [(c[0] / 1e4, c[1] / 1e4) for c in c_]; n = len(c_)
  # unit seams
  cell = {}; 
  for i, p in enumerate(P): cell.setdefault((int(p[0] / 0.05), int(p[1] / 0.05)), []).append(i)
  seam = [False] * n
  for i, p in enumerate(P):
    gx, gy = int(p[0] / 0.05), int(p[1] / 0.05)
    for dx in (-1, 0, 1):
      for dy in (-1, 0, 1):
        for j in cell.get((gx + dx, gy + dy), []):
          if j != i and c_[j][2] != c_[i][2] and math.hypot(P[j][0] - p[0], P[j][1] - p[1]) < 0.05: seam[i] = True
  for row in (0, 1):
    ox, oy = a_ * W, row * W + 24; d.text((ox + 5, oy + 3), f'{lab} · s{seed} · {"groups, unit seams dark" if row == 0 else "kind"}', fill=(220, 220, 220), font=F)
    for i, c in enumerate(c_):
      X = ox + W / 2 + P[i][0] * sc; Y = oy + W / 2 + 8 - P[i][1] * sc
      col = grp(c[5], a) if row == 0 else KC[c[4]]
      if row == 0 and seam[i]: col = tuple(int(q * 0.35) for q in col)
      d.ellipse([X - r, Y - r, X + r, Y + r], fill=col)
d.text((5, 4), f'C488 units of units · step {fr[0]} · top: each colour = one group (slow beat), dark lines = seams between units (fast beat) · bottom: kind (reds inner units, blues outer units)', fill=(200, 200, 200), font=F)
im.save(f'sheet-s{seed}.png')
