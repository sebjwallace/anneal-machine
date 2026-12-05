# C435 · Video (15 fps, one frame per 10 steps): eight arms (4 × 2). Top row: one class at 0, 25, 50, 100% fiber density; bottom row: two classes. Cells orange and blue; fibers as thin lines
# (orange–orange light orange, blue–blue light blue, across grey); pulled quarters outlined white during the pull. python3 video.py <seed>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
seed = sys.argv[1]
A = [('one-0', 'one class · no fibers'), ('one-25', 'one class · 25%'), ('one-50', 'one class · 50%'), ('one-100', 'one class · 100%'),
     ('two-same', 'same kind only (100%), none across'), ('two-dense-sparse', 'orange 100%, blue 25%, none across'), ('two-half', '50% everywhere'), ('two-cross', 'across only (100%)')]
R = {a: json.load(open(f'out/{a}-s{seed}.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}-s{seed}.json')) for a, _ in A}; W, H = 400, 340; sc = W / 2.6
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
name = f'video-fibers-s{seed}'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{4*W}x{2*H+44}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
for f in range(0, len(FR['one-0']), 2):
  t = FR['one-0'][f][0]; ph = 'settling (fibers forming)' if t < 600 else 'PULL: left and right quarters pulled apart' if t < 1400 else 'RELEASED'
  im = Image.new('RGB', (4 * W, 2 * H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C435 fibers · step {t} · {ph}", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    ox, oy = (k % 4) * W, 44 + (k // 4) * H; tt, cells, fib = FR[a][f]; N = len(cells); kd = R[a]['kind']
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + 8 + c[1] / 1e4 * sc) for c in cells]
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(200, 140, 90) if kd[i] == kd[j] == 0 else (110, 160, 220) if kd[i] == kd[j] == 1 else (120, 120, 130), width=1)
    one = a.startswith('one')
    for (X, Y), c, kk in zip(P, cells, kd): d.ellipse([X - 2.6, Y - 2.6, X + 2.6, Y + 2.6], fill=(200, 200, 210) if one else ((255, 150, 60) if kk == 0 else (80, 150, 240)), outline=(255, 255, 255) if (c[2] and 600 <= t < 1400) else None)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok', name)
