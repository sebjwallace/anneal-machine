# C442 · Video (15 fps, one frame per 10 steps): four arms (2 × 2). Orange contracting; blue brightens while it swells (state up); white = a wave passing; fibers faint.
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
A = [('strip-steady', 'strip, blue always swelling (comparison)'), ('strip-pulsed', 'strip, blue swells as each wave passes (every 120 steps)'), ('strip-pulsed-fast', 'the same, waves every 60 steps'), ('ring-pulsed', 'core in a ring, core swells with each beat (every 200)')]
R = {a: json.load(open(f'out/{a}.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}.json')) for a, _ in A}; W, H = 620, 400; sc = W / 2.4
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
name = 'video-pulsed-swelling'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{2*W}x{2*H+44}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
for f in range(0, len(FR[A[0][0]]), 2):
  t = FR[A[0][0]][f][0]; im = Image.new('RGB', (2 * W, 2 * H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C442 pulsed swelling · step {t}", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    ox, oy = (k % 2) * W, 44 + (k // 2) * H; tt, cells, fib = FR[a][f]; N = len(cells); kd = R[a]['kind']
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + 10 + c[1] / 1e4 * sc) for c in cells]
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(60, 60, 70), width=1)
    for (X, Y), c, kk in zip(P, cells, kd):
      a_ = c[2] / 9; col = (255, 255, 255) if c[3] else ((255, 150, 60) if kk == 0 else (int(50 + 80 * a_), int(90 + 120 * a_), int(170 + 85 * a_)))
      d.ellipse([X - 2.8, Y - 2.8, X + 2.8, Y + 2.8], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
