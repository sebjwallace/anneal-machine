# C438 · Video (built on C437's) (15 fps, one frame per 10 steps): six arms (3 × 2). Classes orange, blue, green; fibers thin lines in the classes' colours (grey across classes).
# python3 video.py <seed>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
seed = sys.argv[1]
import os
SET = os.environ.get('SET', '1')
A = [('pull0.1-push0.25', 'weak pull orange->blue, push x1'), ('pull0.1-push1.0', 'weak pull, push x4'), ('pull0.3-push0.25', 'strong pull, push x1'), ('pull0.3-push1.0', 'strong pull, push x4')] if SET == '1' else [('pull0.003-push1.0', 'very gentle pull (0.003), push x4'), ('pull0.01-push1.0', 'gentle pull (0.01), push x4'), ('pull0.03-push1.0', 'moderate pull (0.03), push x4'), ('pull0.1-push1.0', 'the weak pull above (0.1), push x4')]
R = {a: json.load(open(f'out/{a}-s{seed}.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}-s{seed}.json')) for a, _ in A}; W, H = 400, 400; sc = W / 2.4
COL = [(255, 150, 60), (80, 150, 240), (185, 185, 195)]; LCOL = [(150, 95, 50), (55, 95, 150), (110, 110, 118)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
name = f'video-contract-into-expand{"" if SET == "1" else "-gentle"}-s{seed}'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{4*W}x{H+44}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
for f in range(0, len(FR[A[0][0]]), 2):
  t = FR[A[0][0]][f][0]; im = Image.new('RGB', (4 * W, H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"sandbox: contracting clump pulled into the expanding one · step {t}", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    ox, oy = k * W, 44; tt, cells, fib = FR[a][f]; N = len(cells); kd = R[a]['kind']
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + 10 + c[1] / 1e4 * sc) for c in cells]; one = False
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(110, 110, 120) if (one or kd[i] != kd[j]) else LCOL[kd[i]], width=1)
    for (X, Y), kk in zip(P, kd): d.ellipse([X - 2.6, Y - 2.6, X + 2.6, Y + 2.6], fill=(200, 200, 210) if one else COL[kk])
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok', name)
