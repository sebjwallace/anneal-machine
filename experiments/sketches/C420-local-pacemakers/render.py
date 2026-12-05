# C420 · End states: cells by fixed state (orange 1, blue 0), cells that ignore pulses drawn darker; cells that fired on their own (pacemakers) ringed white. python3 render.py <run> [<run> ...] <out.png>
import json, sys
from PIL import Image, ImageDraw, ImageFont
runs, outp = sys.argv[1:-1], sys.argv[-1]; S = 460; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17)
im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im); sc = S / 2 / 1.9
for k, name in enumerate(runs):
  r = json.load(open(f'out/{name}.json')); last = r['track'][-1]
  d.text((k * S + 8, 6), f"{name} · pieces≥20 {last['pieces20']}, with own pacemaker {last['pieces20WithPacemaker']}", fill=(225, 225, 225), font=F)
  for p in r['pos']:
    c = (250, 140, 50) if p[2] >= 0.5 else (70, 140, 240)
    if not p[3]: c = tuple(v // 2 for v in c)
    X, Y = k * S + S / 2 + p[0] * sc, 30 + S / 2 + p[1] * sc; d.ellipse([X - 1.8, Y - 1.8, X + 1.8, Y + 1.8], fill=c)
  for p in r['pos']:
    if p[4]: X, Y = k * S + S / 2 + p[0] * sc, 30 + S / 2 + p[1] * sc; d.ellipse([X - 3, Y - 3, X + 3, Y + 3], outline=(255, 255, 255))
im.save(outp); print('ok', outp)
