# C406 · Video: all tips of one arm growing together, one step per frame (15 fps, the end held 2 s); colours by start module; stopped tips marked x.
# python3 video.py <arm>
import json, sys, subprocess, os, colorsys
from PIL import Image, ImageDraw, ImageFont
a = sys.argv[1]; r = json.load(open(f'out/{a}.json')); C = json.load(open('tissue/s2.json'))['cells']; S = 720; mods = [24, 25, 26, 27, 28, 29, 30]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
cols = {u: tuple(int(255 * v) for v in colorsys.hsv_to_rgb((k * 0.618034) % 1, 0.8, 1.0)) for k, u in enumerate(mods)}
xs = [c['x'] for c in C]; ys = [c['y'] for c in C]; cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; ext = max(max(xs) - min(xs), max(ys) - min(ys)) / 2 + 0.02; sc = S / (2 * ext)
P = lambda i: (S / 2 + (C[i]['x'] - cx) * sc, 40 + S / 2 + (C[i]['y'] - cy) * sc)
T = min(120, max(len(q['path']) for q in r['list']))
tmp, out = f'video-{a}.part.mp4', f'video-{a}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for t in list(range(T + 1)) + [T] * 30:
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C406 wiring by pulses · {a} {'sources' if a != 'random' else 'walk'} · step {t}", fill=(225, 225, 225), font=F)
  for i in range(len(C)): X, Y = P(i); d.ellipse([X - 2, Y - 2, X + 2, Y + 2], fill=(50, 50, 58))
  for i, c in enumerate(C):
    if c['unit'] in cols and c['role'] == 'centre': X, Y = P(i); d.ellipse([X - 3.5, Y - 3.5, X + 3.5, Y + 3.5], outline=cols[c['unit']])
  for q in r['list']:
    pts = [P(i) for i in q['path'][:t + 1]]
    if len(pts) > 1: d.line(pts, fill=cols[q['from']], width=2)
    X, Y = pts[-1]
    if not q['ok'] and t >= len(q['path']) - 1: d.line([X - 4, Y - 4, X + 4, Y + 4], fill=(230, 230, 230)); d.line([X - 4, Y + 4, X + 4, Y - 4], fill=(230, 230, 230))
    elif t < len(q['path']) - 1: d.ellipse([X - 3, Y - 3, X + 3, Y + 3], fill=(255, 255, 255))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
