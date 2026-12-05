# C407 · Start (left) and end (right): tissue cells dim in region colours, migrants bright white, the target's starting place as a ring. python3 render.py <arm> [<arm> ...] <out.png>
import json, sys, math
from PIL import Image, ImageDraw, ImageFont
arms, outp = sys.argv[1:-1], sys.argv[-1]; S = 520
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17)
REG = [(240, 120, 60), (90, 200, 120), (90, 140, 240), (200, 120, 220)]
im = Image.new('RGB', (2 * S, (S + 30) * len(arms)), (8, 8, 12)); d = ImageDraw.Draw(im)
T2 = 2 * math.pi; cm = lambda v: (math.atan2(sum(math.sin(T2 * q) for q in v), sum(math.cos(T2 * q) for q in v)) / T2) % 1; w = lambda v: v - round(v)
for k, a in enumerate(arms):
  r = json.load(open(f'out/{a}.json')); y0 = k * (S + 30); cx, cy = cm([p[0] for p in r['startPos']]), cm([p[1] for p in r['startPos']]); sc = S / 0.9
  d.text((10, y0 + 4), f"{a} · distance to target {r['distStart']} → {r['distEnd']} ({r['change']:+.0%}) · near target {r['nearTarget']:.0%}", fill=(220, 220, 220), font=F)
  for c, key in [(0, 'startPos'), (1, 'endPos')]:
    Q = lambda p: (c * S + S / 2 + w(p[0] - cx) * sc, y0 + 30 + S / 2 + w(p[1] - cy) * sc)
    for i, p in enumerate(r[key]):
      if r['mig'][i]: continue
      X, Y = Q(p); col = tuple(v // 2 for v in REG[r['reg'][i] % 4]); d.ellipse([X - 2, Y - 2, X + 2, Y + 2], fill=col)
    for i, p in enumerate(r[key]):
      if r['mig'][i]: X, Y = Q(p); d.ellipse([X - 3, Y - 3, X + 3, Y + 3], fill=(255, 255, 255))
    X, Y = Q(r['startPos'][r['target']]); d.ellipse([X - 10, Y - 10, X + 10, Y + 10], outline=(255, 230, 80), width=2)
im.save(outp); print('ok', outp)
