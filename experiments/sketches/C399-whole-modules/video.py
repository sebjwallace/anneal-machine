# C399 · python3 video.py <T> <id> <seed> <push> <frames json>. From C398:
# C398 · cross adhesion in the title, file names T<T>-c<cross>-s<seed>. From C397:
# C397 · roles named in the title; file names carry on/off. From C396:
# C396 · Video of a growth: every cell coloured by its clock (first half of the cycle orange, second blue, brightening through each half); unfrozen cells drawn smaller
# and with a dark outline so the frozen segments stand out; tail cells white. One frame per 10 steps, 30 fps, piped to ffmpeg. python3 video.py <T> <K> <seed>
import json, sys, math, subprocess, os
from PIL import Image, ImageDraw, ImageFont
T, ID, seed, PU, FJ = sys.argv[1:6]; K, R = '0.05', 'on'; name = f'T{T}-{ID}-push{PU}-s{seed}'
fr = json.load(open(FJ)); SC, PAD, Wd, H = 12, 20, 1280, 300
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 22)
ymin = min(c[1] for f in fr for c in f['c']) - 0.5
def col(p, dim):
  h = 0 if p < math.pi else 1; u = (p % math.pi) / math.pi; base = (255, 150, 40) if h == 0 else (60, 140, 255)
  return tuple(int(v * (0.45 + 0.55 * u) * dim) for v in base)
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{Wd}x{H}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for f in fr:
  im = Image.new('RGB', (Wd, H), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((PAD, 10), f"C399 whole modules · period {T} · identity {ID} · push between segments {PU} · step {f['t']}", fill=(225, 225, 225), font=F)
  d.text((PAD, H - 36), "orange: core · blue: border · small cells are still ticking · white: the growing tail", fill=(160, 160, 170), font=F)
  for c in f['c']:
    X, Y = PAD + 10 + c[0] * SC, 70 + (c[1] - ymin) * SC
    if c[4]: d.ellipse([X - 5, Y - 5, X + 5, Y + 5], fill=(255, 255, 255)); continue
    r = SC * 0.47 if c[3] else SC * 0.3
    d.ellipse([X - r, Y - r, X + r, Y + r], fill=col(c[2], 1.0 if c[3] else 0.85))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
