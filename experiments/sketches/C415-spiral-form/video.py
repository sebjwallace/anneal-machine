# C415 · Video of a tip making organs: organs appear on the rim (white ring) and drift outward with growth; colour by order modulo 13; linear scale out to 4 tip radii. 30 fps.
# python3 video.py <run> [frames]
import json, sys, math, subprocess, os, colorsys
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; r = json.load(open(f'out/{name}.json')); O = r['organsList']; g = r['g']; T = r['steps']; nf = int(sys.argv[2]) if len(sys.argv) > 2 else 600; S = 720
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20); sc = (S / 2 - 10) / 4.0
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for f in range(nf):
  t = int(T * (f + 1) / nf)
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im); cx, cy = S / 2, 40 + S / 2
  d.text((12, 8), f"C415 spirals in form · {r['arm']} · reach λ {r['lam']} · step {t}", fill=(225, 225, 225), font=F)
  d.ellipse([cx - sc, cy - sc, cx + sc, cy + sc], outline=(200, 200, 200), width=1)
  for n, o in enumerate(O):
    if o[2] > t: continue
    rad = (1 + g) ** (t - o[2])
    if rad > 4.2: continue
    X, Y = cx + rad * sc * math.cos(o[1]), cy + rad * sc * math.sin(o[1]); rr = 3 + 5 * rad
    d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=tuple(int(255 * v) for v in colorsys.hsv_to_rgb((n % 13) / 13, 0.75, 1.0)))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
