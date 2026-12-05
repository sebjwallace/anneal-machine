# C445 · Video (15 fps, one frame per 10 steps): five strips stacked, each panel full width, scaled to the longest strip so lengths compare directly.
# Orange contracting, blue expanding; fibers faint (far ones purple).
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
A = [('across-33-44', '6 rows, 44 long'), ('across-33-88', '6 rows, 88 long'), ('across-33-132', '6 rows, 132 long'), ('across-55-44', '10 rows, 44 long'), ('across-55-88', '10 rows, 88 long')]
R = {a: json.load(open(f'out/{a}.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}.json')) for a, _ in A}; W, H = 1500, 230; sc = W / 5.6
COL = [(255, 150, 60), (80, 150, 240)]; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
name = 'video-fold-wavelength'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{5*H+44}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
for f in range(0, min(len(FR[a]) for a, _ in A), 2):
  t = FR[A[0][0]][f][0]; im = Image.new('RGB', (W, 5 * H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C445 fold wavelength · step {t} · fibers across the strip · orange contracts, blue expands", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    oy = 44 + k * H; tt, cells, fib = FR[a][f]; N = len(cells); kd = R[a]['kind']; d.rectangle([0, oy, W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((8, oy + 6), f"{lab} · folds at the end: {R[a]['folds']['count']}", fill=(220, 220, 220), font=F)
    P = [(W / 2 + c[0] / 1e4 * sc, oy + H / 2 + 10 + c[1] / 1e4 * sc) for c in cells]
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(60, 60, 70) if abs(P[i][0] - P[j][0]) + abs(P[i][1] - P[j][1]) < 14 else (110, 60, 130), width=1)
    for (X, Y), kk in zip(P, kd): d.ellipse([X - 2, Y - 2, X + 2, Y + 2], fill=COL[kk])
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
