# C428 · Pictures: state 1 orange, state 0 blue. python3 render.py <run> [<run> ...] <out.png>         (end states)
#                                              python3 render.py --snap <run> <out.png>          (that run at the moment all cells settled, and at the end)
import json, sys
from PIL import Image, ImageDraw, ImageFont
S = 420; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); sc = (S / 2 - 10) / 1.6
def draw(d, k, cells, label):
  d.text((k * S + 8, 6), label, fill=(225, 225, 225), font=F)
  for x, y, u in cells: X, Y = k * S + S / 2 + x * sc, 30 + S / 2 + y * sc; d.ellipse([X - 1.5, Y - 1.5, X + 1.5, Y + 1.5], fill=(255, 150, 60) if u >= 0.5 else (80, 150, 240))
if sys.argv[1] == '--snap':
  name, outp = sys.argv[2], sys.argv[3]; r = json.load(open(f'out/{name}.json')); fr = json.load(open(f'out/frames-{name}.json'))
  f = min(fr, key=lambda q: abs(q[0] - r['snapStep'])); im = Image.new('RGB', (S * 2, S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
  draw(d, 0, [(c[0] / 1e4, c[1] / 1e4, c[3]) for c in f[1]], f"{name} · all settled (step {f[0]})"); draw(d, 1, r['pos'], f"{name} · end (step 8000)")
else:
  runs, outp = sys.argv[1:-1], sys.argv[-1]; im = Image.new('RGB', (S * len(runs), S + 30), (8, 8, 12)); d = ImageDraw.Draw(im)
  for k, name in enumerate(runs): r = json.load(open(f'out/{name}.json')); draw(d, k, r['pos'], f"{name} · grouping {r['grouping']} · moved 1:{r['moved1']} 0:{r['moved0']}")
im.save(outp); print('ok', outp)
