# C379 pictures: tissue dimmed; units as rings coloured by their tag (top of the tissue red, bottom violet), filled for sources (left half), open for targets (right half);
# each thread in its source's tag colour, ending in a dot coloured by the target's tag (matching colours at both ends = a well-ordered map). Columns: matched, control, inverted.
import json, math, colorsys
from PIL import Image, ImageDraw, ImageFont
RC = [(70, 35, 32), (70, 62, 30), (25, 40, 62)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); w = lambda d: d - round(d)
def panel(r, S):
  c = r['cells']; T = 2*math.pi
  cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
  ext = max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02; f = lambda p: ((w(p[0]-cx)+ext)/(2*ext)*S, (w(p[1]-cy)+ext)/(2*ext)*S)
  im = Image.new('RGB', (S, S), (10, 10, 14)); d = ImageDraw.Draw(im); pr = S/(2*ext)*0.003
  for p in c: X, Y = f(p); d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=RC[p[2]])
  tg = r['tag']; lo, hi = min(tg), max(tg); col = lambda t: tuple(int(255*v) for v in colorsys.hsv_to_rgb(0.78*(t-lo)/(hi-lo+1e-9), 0.75, 1.0))
  X0 = f([cx, 0])[0]; d.line([(X0, 0), (X0, S)], fill=(60, 60, 70), width=1)
  for t in r['tipsOut']:
    pts = [f(p) for p in t['trail']]
    for a, b in zip(pts, pts[1:]):
      if abs(a[0]-b[0]) < S/3 and abs(a[1]-b[1]) < S/3: d.line([a, b], fill=col(tg[t['from']]), width=2)
    if t['target'] >= 0: X, Y = pts[-1]; d.ellipse([X-5, Y-5, X+5, Y+5], fill=col(tg[t['target']]), outline=(255, 255, 255))
  for k, uc in enumerate(r['unitCentres']):
    X, Y = f(uc)
    if r['side'][k] == 0: d.ellipse([X-8, Y-8, X+8, Y+8], fill=col(tg[k]))
    else: d.ellipse([X-8, Y-8, X+8, Y+8], outline=col(tg[k]), width=4)
  return im
S = 600; im = Image.new('RGB', (3*S + 20, 2*(S + 30) + 40), (8, 8, 10)); d = ImageDraw.Draw(im)
d.text((10, 10), 'C379 topographic map · sources (filled) left, targets (open) right · colour = tag from the top of the tissue (red) to the bottom (violet) · arrival dot in the target\'s colour', fill=(230, 230, 230), font=F)
for row, s_ in enumerate((1, 2)):
  for col_, m in enumerate(['matched', 'control', 'inverted']):
    r = json.load(open(f'out/s{s_}-{m}.json')); x0, y0 = col_*(S + 10), 40 + row*(S + 30); im.paste(panel(r, S), (x0, y0 + 24))
    d.text((x0, y0 + 2), f"tissue {s_} · {m} · map order {r['mapOrder']} · tag error {r['tagErr']} · on target {round(100*r['onTarget'])}%", fill=(210, 210, 210), font=F)
im.save('sheet.png'); print('ok')
