# C472 · Video (30 fps, one frame per 100 steps, 60,000 steps). Top: Part 1 (waves kick 0.3): bud seeds 1 and 2, grow-only seed 1. Bottom: Part 2 (kick 0.15): bud seeds 1 and 3, grow-only seed 1.
# Red ring = a cell that has been driven from opposite sides (where waves meet).
# Colours as sheet.py; brightness of each cell rises with its charge; white = firing on its own. Each panel zooms out as its body grows (never in), scale bar in the corner.
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
P = [('part1/out', 'bud', 1, 'strong waves · grow + cut · s1'), ('part1/out', 'bud', 2, 'strong waves · grow + cut · s2'), ('part1/out', 'grow-only', 1, 'strong waves · grow only · s1'), ('out', 'bud', 1, 'weak waves · grow + cut · s1'), ('out', 'bud', 3, 'weak waves · grow + cut · s3'), ('out', 'grow-only', 1, 'weak waves · grow only · s1')]
W = H = 340; TW, TH = 3 * W, 60 + 2 * H
FR = [json.load(open(f'{b}/frames-{a}-s{s}.json')) for b, a, s, _ in P]; nf = min(len(f) for f in FR); span = [0.4] * 6; cen = [None] * 6
def col(b, last, q):
  if b <= 0: base = (120, 120, 130)
  else: f = b / max(last, 1); base = (int(60 + 195 * f), int(40 + 180 * f), int(140 - 100 * f))
  m = 0.55 + 0.45 * q / 100; return tuple(int(c * m) for c in base)
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-budding.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(nf)) + [nf - 1] * 45:
  im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im); k = FR[0][f][0]
  d.text((10, 6), f'C472 budding · step {k}', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'grey = start; purple to yellow = early to late births; white = heartbeat; red ring = driven from opposite sides (cut after 3)', fill=(190, 190, 190), font=F)
  for n, (_, a, s, lab) in enumerate(P):
    ox, oy = (n % 3) * W, 60 + (n // 3) * H; cells = FR[n][f][1]; xs = [c[0] / 1e4 for c in cells]; ys = [c[1] / 1e4 for c in cells]
    cx, cy = (max(xs) + min(xs)) / 2, (max(ys) + min(ys)) / 2; span[n] = max(span[n], max(xs) - min(xs), max(ys) - min(ys))
    cen[n] = (cx, cy) if cen[n] is None else (0.9 * cen[n][0] + 0.1 * cx, 0.9 * cen[n][1] + 0.1 * cy)
    sc = (W - 40) / span[n]; rr = max(1.2, 0.017 * sc)
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), lab, fill=(220, 220, 220), font=F)
    for c, X0, Y0 in zip(cells, xs, ys):
      X = ox + W / 2 + (X0 - cen[n][0]) * sc; Y = oy + H / 2 + 8 - (Y0 - cen[n][1]) * sc; r2 = rr * (1.8 if c[3] else 1)
      d.ellipse([X - r2, Y - r2, X + r2, Y + r2], fill=(255, 255, 255) if c[3] else col(c[4], k, c[2]), outline=(230, 60, 60) if c[5] else None)
    L = 0.25 * sc; d.line([ox + 10, oy + H - 12, ox + 10 + L, oy + H - 12], fill=(200, 200, 200), width=2); d.text((ox + 14 + L, oy + H - 20), '0.25', fill=(160, 160, 160), font=F)
  p.stdin.write(im.tobytes())
  if k == 8000: im.save('still-step8000.png')
  if f == nf - 1: im.save('still-end.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-budding.part.mp4', 'video-budding.mp4'); print('ok')
