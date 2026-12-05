# C443 · Video (built on C441's): strips (3 × 3) or, with argument 'ring', the three rings (15 fps, one frame per 10 steps): the six 4,000-step arms (3 × 2); orange contracting, blue expanding, grey neutral; fibers as faint lines. python3 video.py
# python3 video.py long → the 12,000-step thin strip alone (one frame per 40 steps)
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
RING = len(sys.argv) > 1 and sys.argv[1] == 'ring'; LONG = False
A = [('ring-s0', 'all 6 fibers to nearest'), ('ring-s3', '3 of 6 reach up to 7 cells'), ('ring-s5', '5 of 6 reach up to 7 cells')] if RING else [('strip-as-before', 'fibers as before (forming on contact)'), ('strip-s0', 'all 6 to nearest, fixed'), ('strip-s1-r12', '1 of 6 reaches up to 3 cells'), ('strip-s3-r12', '3 of 6 up to 3 cells'), ('strip-s5-r12', '5 of 6 up to 3 cells'), ('strip-s1-r25', '1 of 6 up to 7 cells'), ('strip-s3-r25', '3 of 6 up to 7 cells'), ('strip-s5-r25', '5 of 6 up to 7 cells')]
R = {a: json.load(open(f'out/{a}' + ('-s1' if RING else '') + '.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}' + ('-s1' if RING else '') + '.json')) for a, _ in A}
COLS = 3; ROWS = 1 if RING else 3; W, H = (520, 480) if RING else (520, 300); sc = W / (2.2 if RING else 2.8)
COL = [(255, 150, 60), (80, 150, 240), (185, 185, 195)]; LC = [(130, 80, 45), (50, 85, 140), (100, 100, 108)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
name = 'video-fiber-reach' + ('-ring' if RING else '-strip'); p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{COLS*W}x{ROWS*H+44}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
for f in range(0, len(FR[A[0][0]]), 8 if LONG else 2):
  t = FR[A[0][0]][f][0]; im = Image.new('RGB', (COLS * W, ROWS * H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C443 fiber reach · step {t} · orange contracts, blue expands", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    ox, oy = (k % COLS) * W, 44 + (k // COLS) * H; tt, cells, fib = FR[a][f]; N = len(cells); kd = R[a]['kind']
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + c[1] / 1e4 * sc) for c in cells]
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(LC[kd[i]] if kd[i] == kd[j] else (90, 90, 98)) if abs(P[i][0] - P[j][0]) + abs(P[i][1] - P[j][1]) < 22 else (130, 70, 150), width=1)
    for (X, Y), kk in zip(P, kd): d.ellipse([X - 2.6, Y - 2.6, X + 2.6, Y + 2.6], fill=COL[kk])
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok', name)
