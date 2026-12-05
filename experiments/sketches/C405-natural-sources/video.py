# C405 · Video: cells dim grey; a firing cell lit in its source's colour, fading over its resting time; source cells outlined in their colour. One frame per step, 30 fps.
# python3 video.py <run> <first step> <steps>
import json, sys, subprocess, os, colorsys
from PIL import Image, ImageDraw, ImageFont
name, t0, n = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
r = json.load(open(f'out/{name}.json')); C = json.load(open('tissue/s2.json'))['cells']; E = json.load(open(f'out/events-{name}.json'))
S = 720; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 19)
cols = [tuple(int(255 * v) for v in colorsys.hsv_to_rgb((k * 0.618034) % 1, 0.85, 1.0)) for k in range(r['S'])]
src = {}
for k, u in enumerate(r['units']):
  for i, c in enumerate(C):
    if c['unit'] == u and (r['sources'] == 'rings' or c['role'] == 'centre'): src[i] = k
xs = [c['x'] for c in C]; ys = [c['y'] for c in C]; cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; ext = max(max(xs) - min(xs), max(ys) - min(ys)) / 2 + 0.02; sc = S / (2 * ext)
by = {}
for t, i, s in E: by.setdefault(t, []).append((i, s))
last = [(-99, -1)] * len(C)
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
mode = 'waves pass through each other' if r['mode'] == 'channels' else 'waves cancel where they meet'
for t in range(0, t0 + n):
  for i, s in by.get(t, []): last[i] = (t, s)
  if t < t0: continue
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C405 · {r['S']} {r['sources']} as sources · {mode} · step {t}", fill=(225, 225, 225), font=F)
  for i, c in enumerate(C):
    X, Y = S / 2 + (c['x'] - cx) * sc, 40 + S / 2 + (c['y'] - cy) * sc; age = t - last[i][0]
    if age <= 8 and last[i][1] >= 0: u = 1 - age / 10; b = cols[last[i][1]]; col = tuple(int(30 + (v - 30) * u) for v in b); rr = 3.3
    else: col, rr = (38, 38, 46), 2.4
    d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=col)
    if i in src: d.ellipse([X - 4.5, Y - 4.5, X + 4.5, Y + 4.5], outline=cols[src[i]], width=1)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
