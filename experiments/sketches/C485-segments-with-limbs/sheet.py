# C485 · Sheet: every arm (columns) and seed (rows) at the last frame, coloured by territory (the pacemaker whose wave a cell last fired in).
# The founders' axis is left-right (x). Each panel is scaled to its own furthest cell.
import json, colorsys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
A = [('polar', 'fade across only'), ('polar16', 'fade across, slowly along'), ('even8', 'fade equally (C483 full)'), ('nofade', 'never fade')]; W = 340
im = Image.new('RGB', (4 * W, 2 * W + 24), (8, 8, 12)); d = ImageDraw.Draw(im)
def terr(s):
  if s < 0: return (60, 60, 60)
  r, g, b = colorsys.hsv_to_rgb((s * 0.61803) % 1, 0.6, 0.9); return (int(r * 255), int(g * 255), int(b * 255))
for a_, (a, lab) in enumerate(A):
  for s in (1, 2):
    fr = json.load(open(f'out/frames-{a}-s{s}.json'))[-1]; ext = max(max(abs(c[0]), abs(c[1])) for c in fr[1]) / 1e4; sc = (W / 2 - 14) / max(ext, 0.3); r = max(1.6, 0.017 * sc)
    ox, oy = a_ * W, (s - 1) * W + 24; d.text((ox + 5, oy + 3), f'{a} · {lab} · s{s}', fill=(220, 220, 220), font=F)
    for c in fr[1]:
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + W / 2 + 8 - c[1] / 1e4 * sc
      d.ellipse([X - r, Y - r, X + r, Y + r], fill=terr(c[2]))
d.text((5, 4), 'C485 segments with limbs · step 149,950 · colour = territory · the founders\' axis is left-right', fill=(200, 200, 200), font=F)
im.save('sheet.png')
