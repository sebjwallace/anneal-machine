# C400 · arm instead of period: python3 video.py <arm> [--still]. From the try:
# Try: the 2D clock growth in the usual square view (cells as discs; core orange, border blue, brightening through each half of the cycle;
# unfrozen cells smaller; tail ring white). python3 video.py <T> [--still]  → video-T<T>.mp4 (or still-T<T>.png of the last frame)
import json, sys, math, subprocess, os
from PIL import Image, ImageDraw, ImageFont
T = sys.argv[1]; fr = json.load(open(f'out/frames-{T}.json')); S = 1080
ext = max(max(abs(c[0]), abs(c[1])) for f in fr for c in f['c']) + 2; sc = S / (2 * ext)
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 24)
def col(p, dim):
  h = 0 if p < math.pi else 1; u = (p % math.pi) / math.pi; base = (255, 150, 40) if h == 0 else (60, 140, 255)
  return tuple(int(v * (0.45 + 0.55 * u) * dim) for v in base)
def frame(f):
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((20, 8), f"C400 settled modules · {T} rules · period 300 · step {f['t']}", fill=(230, 230, 230), font=F)
  for c in f['c']:
    X, Y = S / 2 + c[0] * sc, 40 + S / 2 + c[1] * sc
    if c[4]: r = sc * 0.3; d.ellipse([X - r, Y - r, X + r, Y + r], fill=(255, 255, 255)); continue
    r = sc * (0.48 if c[3] else 0.3); d.ellipse([X - r, Y - r, X + r, Y + r], fill=col(c[2], 1.0 if c[3] else 0.8))
  return im
if '--still' in sys.argv: frame(fr[-1]).save(f'still-T{T}.png'); print('ok'); sys.exit()
tmp, out = f'video-T{T}.part.mp4', f'video-T{T}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for f in fr: p.stdin.write(frame(f).tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
