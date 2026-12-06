# C484 · Sheet for one seed (argv[1], default 1) at the last frame: top row coloured by territory (the pacemaker whose wave a cell last fired in),
# bottom row by pace f (blue slow 0.8, white 1.0, red fast 1.2).
import json, colorsys, sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
A = ['even', 'nofade', 'h8', 'h4']; W = 340; seed = int(sys.argv[1]) if len(sys.argv) > 1 else 1
im = Image.new('RGB', (4 * W, 2 * W + 24), (8, 8, 12)); d = ImageDraw.Draw(im)
def terr(s):
  if s < 0: return (60, 60, 60)
  r, g, b = colorsys.hsv_to_rgb((s * 0.61803) % 1, 0.6, 0.9); return (int(r * 255), int(g * 255), int(b * 255))
def pace(fv):
  u = max(-1, min(1, (fv / 100 - 1) / 0.2))
  return (255, int(255 * (1 - u)), int(255 * (1 - u))) if u > 0 else (int(255 * (1 + u)), int(255 * (1 + u)), 255)
for a_, a in enumerate(A):
  fr = json.load(open(f'out/frames-{a}-s{seed}.json'))[-1]; ext = max(max(abs(c[0]), abs(c[1])) for c in fr[1]) / 1e4; sc = (W / 2 - 14) / max(ext, 0.3); r = max(1.6, 0.017 * sc)
  for row in (0, 1):
    ox, oy = a_ * W, row * W + 24; d.text((ox + 5, oy + 3), f'{a} · s{seed} · {"territory" if row == 0 else "pace (blue slow, red fast)"} · {len(fr[1])} cells', fill=(220, 220, 220), font=F)
    for c in fr[1]:
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + W / 2 + 8 - c[1] / 1e4 * sc
      d.ellipse([X - r, Y - r, X + r, Y + r], fill=terr(c[2]) if row == 0 else pace(c[4]))
d.text((5, 4), f'C484 uneven paces · step {fr[0]} · even = all paces equal (C483); nofade, h8, h4 = paces 1 ± 0.2 inherited, waves never fade / fade after 8 / after 4 relays', fill=(200, 200, 200), font=F)
im.save(f'sheet-s{seed}.png')
