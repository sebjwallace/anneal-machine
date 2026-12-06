# C462 · Contact sheet: every arm at one step (seed 1), 4 x 4; matrix grey-blue, nodes orange. python3 sheet.py <step> <file>
import json, sys, glob
from PIL import Image, ImageDraw, ImageFont
step, name = int(sys.argv[1]), sys.argv[2]
arms = sorted(f.split('/')[-1][:-8] for f in glob.glob('out/*-s1.json') if 'frames-' not in f)
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12); W = 260; sc = W / 1.0
im = Image.new('RGB', (4 * W, 4 * W), (8, 8, 12)); d = ImageDraw.Draw(im)
for k, a in enumerate(arms):
  fr = json.load(open(f'out/frames-{a}-s1.json')); kd = json.load(open(f'out/{a}-s1.json'))['kind']; f = min(len(fr) - 1, step // 10); cells = fr[f][1]; N = len(cells)
  mx = sum(c[0] for c in cells) / N / 1e4; my = sum(c[1] for c in cells) / N / 1e4; ox, oy = (k % 4) * W, (k // 4) * W
  d.rectangle([ox, oy, ox + W - 1, oy + W - 1], outline=(40, 40, 50)); d.text((ox + 5, oy + 4), a, fill=(220, 220, 220), font=F)
  for c, kk in sorted(zip(cells, kd), key=lambda q: q[1]):
    X = ox + W / 2 + (c[0] / 1e4 - mx) * sc; Y = oy + W / 2 + 8 + (c[1] / 1e4 - my) * sc; r = 3.4 if kk else 3.0
    d.ellipse([X - r, Y - r, X + r, Y + r], fill=(255, 150, 60) if kk else (120, 150, 200))
im.save(name)
