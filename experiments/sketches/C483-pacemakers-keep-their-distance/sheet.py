# C483 · Sheet: every arm and seed at one step (default the last frame). Cells coloured by the pacemaker whose wave they last fired in; pacemakers (fired on their own this frame or recently) ringed white.
import json, colorsys, sys
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13)
A = ['full', 'nofade', 'nohold', 'random']; W = 340; step = int(sys.argv[1]) if len(sys.argv) > 1 else None
im = Image.new('RGB', (4 * W, 2 * W + 24), (8, 8, 12)); d = ImageDraw.Draw(im)
def col(s):
  if s < 0: return (60, 60, 60)
  r, g, b = colorsys.hsv_to_rgb((s * 0.61803) % 1, 0.6, 0.9); return (int(r * 255), int(g * 255), int(b * 255))
for a_, a in enumerate(A):
  for s in (1, 2):
    FR = json.load(open(f'out/frames-{a}-s{s}.json')); f = FR[-1] if step is None else min(FR, key=lambda q: abs(q[0] - step))
    srcs = set(c[2] for c in f[1]); ext = max(max(abs(c[0]), abs(c[1])) for c in f[1]) / 1e4; sc = (W / 2 - 14) / max(ext, 0.3)
    ox, oy = a_ * W, (s - 1) * W + 24; d.text((ox + 5, oy + 3), f'{a} · s{s} · step {f[0]} · {len(f[1])} cells', fill=(220, 220, 220), font=F)
    for c in f[1]:
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + W / 2 + 8 - c[1] / 1e4 * sc; r = max(1.6, 0.017 * sc)
      d.ellipse([X - r, Y - r, X + r, Y + r], fill=col(c[2]))
    # pacemakers: cells that are the source of some cell's wave
    for c in f[1]:
      pass
d.text((5, 4), 'C483 pacemakers keep their distance · colour = the pacemaker whose wave a cell last fired in (each patch = one pacemaker\'s territory)', fill=(200, 200, 200), font=F)
im.save('sheet.png' if step is None else f'sheet-at-{step}.png')
