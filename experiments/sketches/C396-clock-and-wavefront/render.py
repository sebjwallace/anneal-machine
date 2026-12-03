# C396 · Strands coloured by frozen phase: first half of the cycle orange, second half blue, brightness rising through each half; unfrozen cells grey, tail cells white. Rows: one per run. python3 render.py <name> [<name> ...] <out.png>
import json, sys, math, colorsys
from PIL import Image, ImageDraw, ImageFont
names, outp = sys.argv[1:-1], sys.argv[-1]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 22); SC, PADX, ROWH = 14, 20, 150
runs = [json.load(open(f'out/{n}.json')) for n in names]
W = int(max(max(c[0] for c in r['final']) for r in runs) * SC) + 2 * PADX + 20
im = Image.new('RGB', (W, ROWH * len(runs) + 10), (8, 8, 12)); d = ImageDraw.Draw(im)
def col(p):
  h = 0 if p < math.pi else 1; u = (p % math.pi) / math.pi; base = (255, 150, 40) if h == 0 else (60, 140, 255)
  return tuple(int(v * (0.45 + 0.55 * u)) for v in base)
for k, r in enumerate(runs):
  y0 = k * ROWH + 40; ymin = min(c[1] for c in r['final'])
  d.text((PADX, y0 - 34), f"period {r['T']} · coupling {r['K']} · seed {r['seed']} · expected {r['expected']} cells · measured {r['wavelength']} · stripes {r['stripes']} · full width {r['fullWidth']}", fill=(225, 225, 225), font=F)
  for c in r['final']:
    X, Y = PADX + c[0] * SC, y0 + (c[1] - ymin) * SC + 8
    fill = (255, 255, 255) if c[4] else (col(c[2]) if c[3] else (90, 90, 100))
    d.ellipse([X - SC * 0.45, Y - SC * 0.45, X + SC * 0.45, Y + SC * 0.45], fill=fill)
im.save(outp); print('ok', outp)
