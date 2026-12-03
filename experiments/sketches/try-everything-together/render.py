# Pictures for the try. Each region has its own colour family; shades within it show the region's own pattern:
# core (rings) blues, inner layer (filled-cells) reds, layer (polar-grains) greens, outer shell (modules) core orange / middle yellow / rim pale.
# Unswitched cells are drawn dim in their region's base colour. filmstrip.png: snapshots through development; final-s<seed>.png: the end, large.
import json, math, sys
from PIL import Image, ImageDraw, ImageFont
FAM = {1: [(40, 110, 230), (90, 190, 250), (30, 60, 160), (150, 220, 255)],
       0: [(200, 50, 45), (250, 140, 120)],
       3: [(40, 150, 70), (120, 220, 110), (20, 100, 60), (180, 240, 150)],
       2: [(240, 110, 20), (250, 205, 60), (245, 235, 200)]}
BASE = {0: (235, 70, 60), 1: (60, 150, 240), 2: (250, 200, 60), 3: (90, 210, 110)}
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16); w = lambda d: d - round(d)
def colour(p):
  reg, k, on = p[2], p[3], p[4]
  return FAM[reg][k % len(FAM[reg])] if on and k is not None and k >= 0 else BASE[reg]
def panel(cells, S, ext=None, cxy=None):
  T = 2*math.pi
  cx, cy = cxy or (math.atan2(sum(math.sin(T*p[0]) for p in cells), sum(math.cos(T*p[0]) for p in cells))/T, math.atan2(sum(math.sin(T*p[1]) for p in cells), sum(math.cos(T*p[1]) for p in cells))/T)
  ext = ext or max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in cells) + 0.02
  im = Image.new('RGB', (S, S), (14, 14, 18)); d = ImageDraw.Draw(im); pr = S/(2*ext)*0.0032
  for p in cells: X, Y = (w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S; d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=colour(p))
  return im
for seed in sys.argv[1:] or ['1']:
  r = json.load(open(f'out/s{seed}.json')); T = 2*math.pi
  fin = [[p[0], p[1], p[2], p[6] if p[2] == 2 else p[3], p[5]] for p in r['cells']]  # the true end state (the step-5,800 snapshot was never taken: the loop stops at 5,799)
  r['snaps'].append({'step': 5800, 'cells': fin})
  cxy = (math.atan2(sum(math.sin(T*p[0]) for p in fin), sum(math.cos(T*p[0]) for p in fin))/T, math.atan2(sum(math.sin(T*p[1]) for p in fin), sum(math.cos(T*p[1]) for p in fin))/T)
  ext = max(max(abs(w(p[0]-cxy[0])), abs(w(p[1]-cxy[1]))) for s in r['snaps'] for p in s['cells']) + 0.02
  S = 380; strip = Image.new('RGB', (4*S + 30, 2*(S + 30) + 40), (10, 10, 12)); d = ImageDraw.Draw(strip)
  d.text((10, 10), f'Everything together · seed {seed} · development from 50 to 1,600 cells (same scale throughout)', fill=(230, 230, 230), font=F)
  for k, s in enumerate(r['snaps']):
    x0, y0 = (k % 4)*(S + 10), 40 + (k // 4)*(S + 30); strip.paste(panel(s['cells'], S, ext, cxy), (x0, y0 + 24)); d.text((x0, y0 + 4), f"step {s['step']} · {len(s['cells'])} cells", fill=(200, 200, 200), font=F)
  strip.save(f'filmstrip-s{seed}.png')
  big = Image.new('RGB', (1000, 1040), (10, 10, 12)); dd = ImageDraw.Draw(big); big.paste(panel(fin, 1000, None, cxy), (0, 40))
  dd.text((10, 10), f'Everything together · seed {seed} · core: rings (blues) · layers: filled-cells (reds), polar-grains (greens) · outer shell: repeated modules (orange core, yellow middle, pale rim)', fill=(230, 230, 230), font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13))
  big.save(f'final-s{seed}.png'); print('ok', seed)
