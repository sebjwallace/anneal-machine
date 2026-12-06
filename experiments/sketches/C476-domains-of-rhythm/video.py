# C476 · Video (15 fps, one frame per 40 steps, first 8,000 steps): the waves, each cell coloured by the heartbeat whose wave it last fired for, brighter with charge; white flash = a heartbeat firing on its own.
# Panels: Part 1 (only rim cells can beat; gain 0.013, kick 0.08, seed 1: churning wedges) and Part 2 (every cell can beat; kick 0.12; gain spread 1%, 2%, 4%; seed 1).
import json, colorsys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
P = [('part1/out/frames-g0.013-k0.08-s1.json', 'rim cells only (Part 1)'), ('out/frames-g0.013-k0.12-flat-spread0.01-s1.json', 'every cell · spread 1%'), ('out/frames-g0.013-k0.12-flat-s1.json', 'every cell · spread 2%'), ('out/frames-g0.013-k0.12-flat-spread0.04-s1.json', 'every cell · spread 4%')]
W = H = 340; TW, TH = 4 * W, 60 + H
def colour(s, b):
  if s < 0: return (30, 30, 30)
  h = (s * 0.61803) % 1; r, g, bb = colorsys.hsv_to_rgb(h, 0.65, 0.95); m = 0.3 + 0.7 * b; return (int(r * 255 * m), int(g * 255 * m), int(bb * 255 * m))
FR = [[f for f in json.load(open(p)) if len(f[1][0]) == 5 and f[0] <= 8000] for p, _ in P]; nf = min(len(f) for f in FR)
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-domains-of-rhythm.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  k = FR[0][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C476 domains of rhythm · seed 1 · step {k}', fill=(235, 235, 235), font=Fb); d.text((10, 32), "each cell coloured by the heartbeat whose wave it last fired for (brighter = more charged); white = a heartbeat firing", fill=(190, 190, 190), font=F)
  for n, (_, lab) in enumerate(P):
    ox, oy = n * W, 60; cells = FR[n][f][1]; sc = (W - 30) / 1.0; rr = 0.018 * sc
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), lab, fill=(220, 220, 220), font=F)
    for c in cells:
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + H / 2 + 8 - c[1] / 1e4 * sc; d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 255, 255) if c[4] == 2 else colour(c[2], c[3] / 100))
  p.stdin.write(im.tobytes())
  if f == nf - 1: im.save('still-step8000.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-domains-of-rhythm.part.mp4', 'video-domains-of-rhythm.mp4'); print('ok')
