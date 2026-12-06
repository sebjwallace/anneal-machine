# C468 · Sheet: end state of every run (rows: pacemaker, wave-end, random; columns: seeds 1 to 3). Colour by birth time (dark = early, bright yellow = late); the 40 starting cells grey.
# Each panel scaled to fit its own body (scale bar in the corner). python3 sheet.py
import json
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
ARMS = [('pacemaker', 'divides at the pacemaker'), ('wave-end', 'divides where the wave ends'), ('random', 'divides at random (control)')]; W = H = 330
def col(b, last):
  if b <= 0: return (120, 120, 130)
  f = b / last; return (int(60 + 195 * f), int(40 + 180 * f), int(140 - 100 * f))
def panel(d, ox, oy, cells, last, title):
  d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), title, fill=(220, 220, 220), font=F)
  xs = [c[0] / 1e4 for c in cells]; ys = [c[1] / 1e4 for c in cells]; cx = (max(xs) + min(xs)) / 2; cy = (max(ys) + min(ys)) / 2; span = max(max(xs) - min(xs), max(ys) - min(ys), 0.5)
  sc = (W - 40) / span; rr = max(1.2, 0.017 * sc)
  for c, X0, Y0 in zip(cells, xs, ys):
    X = ox + W / 2 + (X0 - cx) * sc; Y = oy + H / 2 + 8 - (Y0 - cy) * sc; d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 255, 255) if c[3] else col(c[4], last))
  L = 0.25 * sc; d.line([ox + 10, oy + H - 12, ox + 10 + L, oy + H - 12], fill=(200, 200, 200), width=2); d.text((ox + 14 + L, oy + H - 20), '0.25', fill=(160, 160, 160), font=F)
  return sc
if __name__ == '__main__':
  im = Image.new('RGB', (3 * W, 60 + 3 * H), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), 'C468 growth at the heartbeat · end (400 cells)', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'grey = the 40 starting cells; purple to yellow = early to late births; white = firing on its own; each panel scaled to fit', fill=(190, 190, 190), font=F)
  for r, (a, lab) in enumerate(ARMS):
    for s in (1, 2, 3):
      fr = json.load(open(f'out/frames-{a}-s{s}.json')); k, cells = fr[-1]; panel(d, (s - 1) * W, 60 + r * H, cells, k, f'{lab} · seed {s}')
  im.save('sheet-end.png'); print('ok')
