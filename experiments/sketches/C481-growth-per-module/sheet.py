# C481 · Sheet: every arm and seed at one step (default the last frame). Cells coloured by start module (born cells by the module that grew them), born cells brighter; cores white-ringed.
import json, colorsys, sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
A = ['c1', 'c0.4', 'c0.25', 'random']; W = 330; step = int(sys.argv[1]) if len(sys.argv) > 1 else None
im = Image.new('RGB', (4 * W, 2 * W + 20), (8, 8, 12)); d = ImageDraw.Draw(im)
def col(m, b):
  if m < 0: return (60, 60, 60)
  r, g, bb = colorsys.hsv_to_rgb((m * 0.61803) % 1, 0.6, 0.95); k = 0.55 if not b else 1.0; return (int(r * 255 * k), int(g * 255 * k), int(bb * 255 * k))
for a_, a in enumerate(A):
  for s in (1, 2):
    R = json.load(open(f'out/{a}-s{s}.json')); FR = json.load(open(f'out/frames-{a}-s{s}.json'))
    f = FR[-1] if step is None else min(FR, key=lambda q: abs(q[0] - step))
    home = {}  # module per cell index is not in frames; use birth log to colour by grower: frames hold srcMod (wave) at index 3
    ox, oy = a_ * W, (s - 1) * W + 20; sc = W / 2.2
    d.text((ox + 5, oy + 3), f'{a} · s{s} · step {f[0]} · {len(f[1])} cells', fill=(220, 220, 220), font=F)
    for c in f[1]:
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + W / 2 - c[1] / 1e4 * sc; r = 2.6
      d.ellipse([X - r, Y - r, X + r, Y + r], fill=col(c[3], c[5]), outline=(240, 240, 240) if c[2] == 0 else None)
d.text((5, 3), 'C481 growth per module · colour = module whose wave the cell last fired in; brighter = born during the run; white rings = core', fill=(200, 200, 200), font=F)
im.save('sheet.png' if step is None else f'sheet-at-{step}.png')
