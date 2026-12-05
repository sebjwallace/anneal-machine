# C406 · Wires: every try's path drawn over the tissue (grey cells), coloured by its start module (successes solid, failures thin and dark, with an x where they stopped);
# module centres ringed in their colour. Panels: one per arm. python3 render.py <arm> [<arm> ...] <out.png>
import json, sys, colorsys
from PIL import Image, ImageDraw, ImageFont
arms, outp = sys.argv[1:-1], sys.argv[-1]; S = 620
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18)
C = json.load(open('tissue/s2.json'))['cells']; mods = [24, 25, 26, 27, 28, 29, 30]
cols = {u: tuple(int(255 * v) for v in colorsys.hsv_to_rgb((k * 0.618034) % 1, 0.8, 1.0)) for k, u in enumerate(mods)}
xs = [c['x'] for c in C]; ys = [c['y'] for c in C]; cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; ext = max(max(xs) - min(xs), max(ys) - min(ys)) / 2 + 0.02; sc = S / (2 * ext)
im = Image.new('RGB', (S * len(arms), S + 34), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, a in enumerate(arms):
  r = json.load(open(f'out/{a}.json')); ox = k * S
  P = lambda i: (ox + S / 2 + (C[i]['x'] - cx) * sc, 34 + S / 2 + (C[i]['y'] - cy) * sc)
  title = {'7': '7 sources', '3': f"3 sources ({','.join(str(u) for u in r['active'])})", 'random': 'random walk'}[a]
  d.text((ox + 10, 6), f"{title} · reached {r['success']:.0%} of {r['tries']}", fill=(225, 225, 225), font=F)
  for i in range(len(C)): X, Y = P(i); d.ellipse([X - 1.8, Y - 1.8, X + 1.8, Y + 1.8], fill=(55, 55, 64))
  for q in sorted(r['list'], key=lambda q: q['ok']):
    pts = [P(i) for i in q['path']]; c = cols[q['from']]
    if len(pts) > 1: d.line(pts, fill=c if q['ok'] else tuple(v // 3 for v in c), width=2 if q['ok'] else 1)
    if not q['ok']: X, Y = pts[-1]; d.line([X - 4, Y - 4, X + 4, Y + 4], fill=(230, 230, 230)); d.line([X - 4, Y + 4, X + 4, Y - 4], fill=(230, 230, 230))
  for i, c in enumerate(C):
    if c['unit'] in cols and c['role'] == 'centre': X, Y = P(i); d.ellipse([X - 3, Y - 3, X + 3, Y + 3], outline=cols[c['unit']])
im.save(outp); print('ok', outp)
