# C450 · Video (built on C449's): three bands stacked (15 fps, one frame per 10 steps): five sheets; region with horizontal grain teal, vertical grain pink (both kinds are the same swelling cells); far fibers faint purple.
import json, subprocess, os, math
from PIL import Image, ImageDraw, ImageFont
A = [('n900', 'band 22 rows, 900 cells, reach 7 cells'), ('n1800', 'band 22 rows, 1,800 cells, reach 7 cells'), ('n900-reach40', 'band 22 rows, 900 cells, reach 11 cells')]
G = {a: [0, 0] for a, _ in A}
R = {a: json.load(open(f'out/{a}-s1.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}-s1.json')) for a, _ in A}
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
W1, H1 = 1400, 360; TW = W1; TH = 44 + 3 * H1
name = 'video-wide-band'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
for f in range(0, len(FR[A[0][0]]), 2):
  t = FR[A[0][0]][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C450 wide band · step {t} · pushing fibers (horizontal) vs attracting cells", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    ox, oy, W, H, sc = 0, 44 + k * H1, W1, H1, W1 / 4.2
    tt, cells, fib = FR[a][f]; N = len(cells); kd = R[a]['kind']; d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + 8 + c[1] / 1e4 * sc) for c in cells]
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(55, 55, 65) if abs(P[i][0] - P[j][0]) + abs(P[i][1] - P[j][1]) < 16 else (95, 55, 115), width=1)
    for (X, Y), kk in zip(P, kd): d.ellipse([X - 2.4, Y - 2.4, X + 2.4, Y + 2.4], fill=(200, 200, 210))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
