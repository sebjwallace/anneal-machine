# C403 · Start (left) and end (right) of each arm: cells in region colours (module region by role: centre bright, wall mid, rim dim); the pacemaker(s) as white rings.
# python3 render.py <arm> [<arm> ...] <out.png>
import json, sys, math
from PIL import Image, ImageDraw, ImageFont
arms, outp = sys.argv[1:-1], sys.argv[-1]; S = 520
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18)
REG = [(240, 120, 60), (90, 200, 120), (90, 140, 240), (200, 120, 220)]
def col(r, i):
  c = REG[r['reg'][i] % 4]
  if r['reg'][i] == 2 and r['modRole'][i] >= 0: c = tuple(int(v * [1, 0.7, 0.45][r['modRole'][i]]) for v in c)
  return c
im = Image.new('RGB', (2 * S, (S + 30) * len(arms)), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, a in enumerate(arms):
  r = json.load(open(f'out/{a}.json')); y0 = k * (S + 30)
  T2 = 2 * math.pi; cm = lambda v: (math.atan2(sum(math.sin(T2 * q) for q in v), sum(math.cos(T2 * q) for q in v)) / T2) % 1
  cx, cy = cm([p[0] for p in r['startPos']]), cm([p[1] for p in r['startPos']]); w = lambda v: v - round(v); sc = S / 0.8
  d.text((10, y0 + 4), f"{a} · distance to {'pacemaker' if r['pacers'] else 'centre'} {r['start']['meanDist']} → {r['end']['meanDist']} ({r['gatherChange']:+.1%}) · integrity {r['start']['integrity']} → {r['end']['integrity']}", fill=(220, 220, 220), font=F)
  for c, key in [(0, 'startPos'), (1, 'endPos')]:
    for i, p in enumerate(r[key]):
      X, Y = c * S + S / 2 + w(p[0] - cx) * sc, y0 + 30 + S / 2 + w(p[1] - cy) * sc; d.ellipse([X - 2.3, Y - 2.3, X + 2.3, Y + 2.3], fill=col(r, i))
    for q in r['pacers']:
      p = r[key][q]; X, Y = c * S + S / 2 + w(p[0] - cx) * sc, y0 + 30 + S / 2 + w(p[1] - cy) * sc; d.ellipse([X - 9, Y - 9, X + 9, Y + 9], outline=(255, 255, 255), width=2)
im.save(outp); print('ok', outp)
