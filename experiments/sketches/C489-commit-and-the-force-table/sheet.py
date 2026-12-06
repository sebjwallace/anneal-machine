# C486 · Sheet at the last frame for one seed (argv[1], default 1): columns = arms; top row coloured by kind (core dark red, middle orange, rim pale),
# bottom row by territory with territory seams visible. Each panel scaled to its own furthest cell.
import json, colorsys, sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
A = [('commit', 'commit (stickiness, no table)'), ('committable', 'commit + force table'), ('table', 'force table, no commit')]; W = 380; seed = int(sys.argv[1]) if len(sys.argv) > 1 else 1
KC = [(200, 40, 50), (240, 150, 50), (235, 225, 190)]
im = Image.new('RGB', (3 * W, 2 * W + 24), (8, 8, 12)); d = ImageDraw.Draw(im)
def terr(s):
  if s < 0: return (60, 60, 60)
  r, g, b = colorsys.hsv_to_rgb((s * 0.61803) % 1, 0.6, 0.9); return (int(r * 255), int(g * 255), int(b * 255))
for a_, (a, lab) in enumerate(A):
  fr = json.load(open(f'out/frames-{a}-s{seed}.json'))[-1]; ext = max(max(abs(c[0]), abs(c[1])) for c in fr[1]) / 1e4; sc = (W / 2 - 14) / max(ext, 0.3); r = max(1.6, 0.017 * sc)
  for row in (0, 1):
    ox, oy = a_ * W, row * W + 24; d.text((ox + 5, oy + 3), f'{lab} · s{seed} · {"kind" if row == 0 else "territory"}', fill=(220, 220, 220), font=F)
    for c in fr[1]:
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + W / 2 + 8 - c[1] / 1e4 * sc
      d.ellipse([X - r, Y - r, X + r, Y + r], fill=KC[c[4]] if row == 0 else terr(c[2]))
d.text((5, 4), 'C489 commit, then the force table · step 149,950 · kind from the beat\'s delay: core (dark red) near the pacemaker, middle (orange), rim (pale) at the edge', fill=(200, 200, 200), font=F)
im.save(f'sheet-s{seed}.png')
