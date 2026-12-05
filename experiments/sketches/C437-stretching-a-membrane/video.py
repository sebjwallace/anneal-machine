# C437 · Video (built on C436's) (15 fps, one frame per 10 steps): six arms (3 × 2). Classes orange, blue, green; fibers thin lines in the classes' colours (grey across classes).
# python3 video.py <seed>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
seed = sys.argv[1]
A = [('side', 'side by side: blue swells, orange pulls together'), ('ring', 'blue core swells inside an orange ring'), ('ring-sparse', 'the same, orange ring fibered 25% (weak)'), ('ring-still', 'comparison: core does not swell')]
R = {a: json.load(open(f'out/{a}-s{seed}.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}-s{seed}.json')) for a, _ in A}; W, H = 400, 400; sc = W / 1.9
COL = [(255, 150, 60), (80, 150, 240), (90, 210, 120)]; LCOL = [(150, 95, 50), (55, 95, 150), (60, 130, 80)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
name = f'video-membrane-s{seed}'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{4*W}x{H+44}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
for f in range(0, len(FR['side']), 2):
  t = FR['side'][f][0]; im = Image.new('RGB', (4 * W, H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C437 stretching a membrane · step {t}", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    ox, oy = k * W, 44; tt, cells, fib = FR[a][f]; N = len(cells); kd = R[a]['kind']
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + 10 + c[1] / 1e4 * sc) for c in cells]; one = False
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(110, 110, 120) if (one or kd[i] != kd[j]) else LCOL[kd[i]], width=1)
    for (X, Y), kk in zip(P, kd): d.ellipse([X - 2.6, Y - 2.6, X + 2.6, Y + 2.6], fill=(200, 200, 210) if one else COL[kk])
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok', name)
