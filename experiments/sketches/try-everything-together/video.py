# Video of one run from its frame file: every 10th step, 1080 x 1080, 30 fps, piped straight to ffmpeg (no PNG per frame).
# The camera follows the body (centre and size smoothed). Colours as render.py. python3 video.py <tag> [--stills]
import json, math, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
FAM = {1: [(40, 110, 230), (90, 190, 250), (30, 60, 160), (150, 220, 255)], 0: [(200, 50, 45), (250, 140, 120)],
       3: [(40, 150, 70), (120, 220, 110), (20, 100, 60), (180, 240, 150)], 2: [(240, 110, 20), (250, 205, 60), (245, 235, 200)]}  # as render.py
BASE = {0: (235, 70, 60), 1: (60, 150, 240), 2: (250, 200, 60), 3: (90, 210, 110)}
MODFAM = [(225, 50, 150), (245, 140, 200), (240, 220, 235)]  # modules: magenta core, pink middle, pale rim (in either region)
FAM[2] = [(225, 165, 25), (250, 225, 120)]  # cap texture shades when the cap carries a texture
tag = sys.argv[1]; stills = '--stills' in sys.argv; S = 1080; T = 2 * math.pi; w = lambda d: d - round(d)
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 26); F2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
res = json.load(open(f'out/{tag}.json')); modreg = res['modreg']
where = 'inner layer' if modreg == 0 else 'cap'
def phase(n):
  if n < 2000: return 'growing: the body gene sorts cells into regions'
  if n < 2400: return 'each region switches program as a group'
  if n < 3800: return f'textures form; a spacing signal runs in the {where}'
  return f'repeated modules sort in the {where}'
def colour(c):
  reg, k, on = c[2], c[3], c[4]
  fam = MODFAM if reg == modreg else FAM[reg]
  return fam[k % len(fam)] if on and k is not None and k >= 0 else BASE[reg]
frames = [json.loads(l) for l in open(f'out/frames-{tag}.ndjson')]
cam = None
def draw(n, cells):
  global cam
  xs = [c[0] / 1e4 for c in cells]; ys = [c[1] / 1e4 for c in cells]
  cx = math.atan2(sum(math.sin(T * v) for v in xs), sum(math.cos(T * v) for v in xs)) / T; cy = math.atan2(sum(math.sin(T * v) for v in ys), sum(math.cos(T * v) for v in ys)) / T
  ext = max(max(abs(w(a - cx)), abs(w(b - cy))) for a, b in zip(xs, ys)) * 1.12 + 0.02; ext = max(ext, 0.08)
  if cam is None: cam = [cx, cy, ext]
  else: cam = [cam[0] + w(cx - cam[0]) * 0.08, cam[1] + w(cy - cam[1]) * 0.08, cam[2] + (ext - cam[2]) * (0.35 if ext > cam[2] else 0.03)]  # grow the view fast, shrink it slowly
  im = Image.new('RGB', (S, S), (12, 12, 16)); d = ImageDraw.Draw(im); e = cam[2]; pr = S / (2 * e) * 0.0032
  for a, b, c in zip(xs, ys, cells):
    X, Y = (w(a - cam[0]) + e) / (2 * e) * S, (w(b - cam[1]) + e) / (2 * e) * S; d.ellipse([X - pr, Y - pr, X + pr, Y + pr], fill=colour(c))
  d.text((24, 20), phase(n), fill=(235, 235, 235), font=F); d.text((24, S - 44), f'step {n} · {len(cells)} cells', fill=(170, 170, 180), font=F2)
  return im
if stills:
  for k in [len(frames) // 5, 205, 260, len(frames) - 1]:
    cam = None
    for f in frames[max(0, k - 120):k + 1]: im = draw(*f)
    im.save(f'still-{tag}-{frames[k][0]}.png'); print('still', frames[k][0])
  sys.exit()
tmp = f'video-{tag}.part.mp4'
p = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-crf', '18', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for f in frames: p.stdin.write(draw(*f).tobytes())
last = draw(*frames[-1]).tobytes()
for _ in range(60): p.stdin.write(last)
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, f'video-{tag}.mp4'); print('ok', tag, len(frames) + 60, 'frames')
else: print('ffmpeg failed', p.returncode)
