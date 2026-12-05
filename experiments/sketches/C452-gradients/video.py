# C452 · Video (15 fps, one frame per 10 steps): five 66-column strips stacked; orange contracting, blue expanding (shaded by the gradient's value from left to right).
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
A = [('uniform', 'uniform (push x8, fibers uniform)'), ('push-gradient', 'push gradient: none at left, x8 at right'), ('stiffness-gradient', 'fiber stiffness: soft (10) at left, stiff (60) at right'),
     ('grain-gradient', 'grain: along the strip at left, turning to across at right'), ('length-gradient', 'fiber length: 1.0 at left, 1.3 at right')]
R = {a: json.load(open(f'out/{a}.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}.json')) for a, _ in A}
W, H = 1300, 250; sc = W / 3.4; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
name = 'video-gradients'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{5*H+44}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
x0 = [c[0] for c in FR['uniform'][0][1]]; lo, hi = min(x0), max(x0)
for f in range(0, len(FR['uniform']), 2):
  t = FR['uniform'][f][0]; im = Image.new('RGB', (W, 5 * H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C452 gradients along the strip · step {t} · orange contracts, blue expands (blue darker where the gradient is low)", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    oy = 44 + k * H; tt, cells, fib = FR[a][f]; N = len(cells); kd = R[a]['kind']; first = FR[a][0][1]
    d.rectangle([0, oy, W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((8, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(W / 2 + c[0] / 1e4 * sc, oy + H / 2 + c[1] / 1e4 * sc) for c in cells]
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(55, 55, 65) if abs(P[i][0] - P[j][0]) + abs(P[i][1] - P[j][1]) < 16 else (100, 60, 120), width=1)
    for (X, Y), c0, kk in zip(P, first, kd):
      g = (c0[0] - lo) / (hi - lo) if a != 'uniform' else 1; col = (255, 150, 60) if kk == 0 else (int(40 + 40 * g), int(70 + 80 * g), int(120 + 120 * g))
      d.ellipse([X - 2.3, Y - 2.3, X + 2.3, Y + 2.3], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
