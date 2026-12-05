# C415 · The tip seen from above: each organ at its distance (log scale, so old and young organs fit) and angle, sized by distance; colour by order modulo 13
# (a 13-spiral family shows as stripes of one colour if divergence is golden). python3 render.py <run> [<run> ...] <out.png>
import json, sys, math, colorsys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 480
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17)
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); O = r['organsList']; ox = k * S + S / 2; oy = 30 + S / 2
  d.text((k * S + 8, 6), f"{r['arm']} · reach λ {r['lam']} · divergence {r['medianDivergence']}°", fill=(225, 225, 225), font=F)
  shown = [o for o in O if math.log(o[0]) < 4.0]; L = max(math.log(o[0]) for o in shown) + 0.3
  for n, o in enumerate(O):
    if math.log(o[0]) >= 4.0: continue
    rho = (math.log(o[0]) + 0.3) / (L + 0.3) * (S / 2 - 12); X, Y = ox + rho * math.cos(o[1]), oy + rho * math.sin(o[1])
    c = tuple(int(255 * v) for v in colorsys.hsv_to_rgb((n % 13) / 13, 0.75, 1.0)); rr = 2 + 7 * rho / (S / 2)
    d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=c)
im.save(outp); print('ok', outp)
