# C438 · Video (built on C437's) (15 fps, one frame per 10 steps): six arms (3 × 2). Classes orange, blue, green; fibers thin lines in the classes' colours (grey across classes).
# python3 video.py <seed>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
seed = sys.argv[1]
A = [('ring-0.25', 'ring, push x1 (as before)'), ('ring-0.5', 'ring, push x2'), ('ring-1', 'ring, push x4'), ('ring-2', 'ring, push x8'), ('three-0.25', 'blue expands | grey neutral | orange contracts'), ('three-1', 'the same, push x4')]
R = {a: json.load(open(f'out/{a}-s{seed}.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}-s{seed}.json')) for a, _ in A}; W, H = 400, 400; sc = W / 2.4
COL = [(255, 150, 60), (80, 150, 240), (185, 185, 195)]; LCOL = [(150, 95, 50), (55, 95, 150), (110, 110, 118)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
name = f'video-push-and-clumps-s{seed}'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{3*W}x{2*H+44}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
for f in range(0, len(FR['ring-0.25']), 2):
  t = FR['ring-0.25'][f][0]; im = Image.new('RGB', (3 * W, 2 * H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C438 stronger push and three clumps · step {t}", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    ox, oy = (k % 3) * W, 44 + (k // 3) * H; tt, cells, fib = FR[a][f]; N = len(cells); kd = R[a]['kind']
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + 10 + c[1] / 1e4 * sc) for c in cells]; one = False
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(110, 110, 120) if (one or kd[i] != kd[j]) else LCOL[kd[i]], width=1)
    for (X, Y), kk in zip(P, kd): d.ellipse([X - 2.6, Y - 2.6, X + 2.6, Y + 2.6], fill=(200, 200, 210) if one else COL[kk])
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok', name)
