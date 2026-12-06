# C474 · Sheet: each body when it first reaches 500 cells (columns: arms; rows: seeds). Left half of each cell's colour by birth time is replaced here by its own kick: dark blue = weak (0.15), bright orange = strong (0.3); white = heartbeat.
import json
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
ARMS = [('fixed', 'fixed 0.2'), ('age-weakens', 'old cells pass weakly'), ('age-strengthens', 'old cells pass strongly'), ('use-strengthens', 'busy cells pass strongly'), ('use-tires', 'busy cells tire')]; W = H = 280
def kcol(kk): f = max(0, min(1, (kk / 100 - 0.15) / 0.15)); return (int(40 + 215 * f), int(70 + 90 * f), int(200 - 160 * f))
im = Image.new('RGB', (5 * W, 60 + 2 * H), (8, 8, 12)); d = ImageDraw.Draw(im)
d.text((10, 6), 'C474 the body sets its own beat · each body at 500 cells', fill=(235, 235, 235), font=Fb); d.text((10, 32), "each cell's colour = how strongly it passes the beat on: blue weak (0.15) to orange strong (0.3); white = heartbeat; each panel scaled to fit, bar 0.25", fill=(190, 190, 190), font=F)
for ci, (a, lab) in enumerate(ARMS):
  for s in (1, 2):
    r = json.load(open(f'out/{a}-s{s}.json')); full = next((t['step'] for t in r['track'] if t['cells'] >= 500), 60000); fr = json.load(open(f'out/frames-{a}-s{s}.json')); k, cells = min(fr, key=lambda q: abs(q[0] - full)); ox, oy = ci * W, 60 + (s - 1) * H
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), f'{lab} · s{s} · step {k}', fill=(220, 220, 220), font=F)
    xs = [c[0] / 1e4 for c in cells]; ys = [c[1] / 1e4 for c in cells]; cx = (max(xs) + min(xs)) / 2; cy = (max(ys) + min(ys)) / 2; span = max(max(xs) - min(xs), max(ys) - min(ys), 0.5); sc = (W - 30) / span; rr = max(1.1, 0.017 * sc)
    for c, X0, Y0 in zip(cells, xs, ys):
      X = ox + W / 2 + (X0 - cx) * sc; Y = oy + H / 2 + 8 - (Y0 - cy) * sc; d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 255, 255) if c[3] else kcol(c[5]))
    L = 0.25 * sc; d.line([ox + 8, oy + H - 10, ox + 8 + L, oy + H - 10], fill=(200, 200, 200), width=2)
im.save('sheet-at-500.png'); print('ok')
