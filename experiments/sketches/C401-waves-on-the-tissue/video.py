# C401 · Video of waves: cells dim in their region's colour; a firing cell bright white, fading back over its resting time (8 steps). One frame per step, 30 fps.
# python3 video.py <run> <first step> <steps>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name, t0, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
r = json.load(open(f'out/{name}.json')); C = json.load(open(f"tissue/s{r['tissue']}.json"))['cells']; E = json.load(open(f'out/events-{name}.json'))
S = 720; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
REG = [(240, 120, 60), (90, 200, 120), (90, 140, 240), (200, 120, 220)]
xs = [c['x'] for c in C]; ys = [c['y'] for c in C]; cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; ext = max(max(xs) - min(xs), max(ys) - min(ys)) / 2 + 0.02; sc = S / (2 * ext)
by = {}
for t, i in E: by.setdefault(t, []).append(i)
last = [-99] * len(C)
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for t in range(0, t0 + n):
  for i in by.get(t, []): last[i] = t
  if t < t0: continue
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C401 waves · tissue {r['tissue']} · fires on {r['theta']} firing neighbour(s) · step {t}", fill=(225, 225, 225), font=F)
  for i, c in enumerate(C):
    X, Y = S / 2 + (c['x'] - cx) * sc, 40 + S / 2 + (c['y'] - cy) * sc; age = t - last[i]; base = tuple(int(v * 0.35) for v in REG[c['region'] % 4])
    if age <= 8: u = 1 - age / 9; col = tuple(int(b + (255 - b) * u) for b in base); rr = 3.2
    else: col, rr = base, 2.6
    d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
