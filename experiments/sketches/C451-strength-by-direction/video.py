# C451 · Video (15 fps, one frame per 10 steps): seven arms. Fibers drawn by stiffness: stiff (60) bright, soft (10) faint, uniform (30) mid.
# Discs: same swelling cells (grey). Strips: orange contracting, blue expanding. Bands: attracting cells (grey).
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
import math
A = [('disc-uniform', 'swelling disc, fibers uniform', 'sheet'), ('disc-stiff-horizontal', 'swelling disc, horizontal fibers stiff', 'sheet'), ('band-random-uniform', 'band, random reaching fibers, uniform', 'sheet'), ('band-random-stiff-horizontal', 'band, random reaching, horizontal stiff', 'sheet'),
     ('strip-uniform', 'strip, nearest fibers, uniform', 'strip'), ('strip-stiff-along', 'strip, fibers along stiff', 'strip'), ('strip-stiff-across', 'strip, fibers across stiff', 'strip')]
def load(a, kind): return (json.load(open(f'out/{a}' + ('-s1' if kind == 'sheet' else '') + '.json')), json.load(open(f'out/frames-{a}' + ('-s1' if kind == 'sheet' else '') + '.json')))
D = {a: load(a, k) for a, _, k in A}; GEN = {a: json.load(open(f'genes/{a}.json')) for a, _, _ in A}
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
W, H = 460, 380; TW, TH = 4 * W, 44 + 2 * H
name = 'video-strength-by-direction'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
n = min(len(D[a][1]) for a, _, _ in A)
for f in range(0, n, 2):
  im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im); t = D[A[0][0]][1][f][0]; d.text((12, 12), f"C451 strength by direction · step {t} · bright fibers stiff, faint fibers soft", fill=(235, 235, 235), font=Fb)
  for k, (a, lab, kind) in enumerate(A):
    ox, oy = (k % 4) * W, 44 + (k // 4) * H; res, fr = D[a]; tt, cells, fib = fr[f]; N = len(cells); kd = res['kind']; sc = W / (1.6 if a.startswith('disc') else 2.6)
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + 8 + c[1] / 1e4 * sc) for c in cells]
    SA = GEN[a]['fibers'].get('stiffnessByAxis')
    for key in fib:
      i, j = divmod(key, N); dx, dy = P[j][0] - P[i][0], P[j][1] - P[i][1]
      col = (110, 100, 140)
      if SA: col = (200, 150, 255) if abs(math.cos(math.atan2(dy, dx) - SA['axis'])) >= math.cos(SA['window']) and SA['along'] > SA['across'] or abs(math.cos(math.atan2(dy, dx) - SA['axis'])) < math.cos(SA['window']) and SA['across'] > SA['along'] else (55, 50, 70)
      d.line([P[i], P[j]], fill=col, width=1)
    for (X, Y), kk in zip(P, kd): d.ellipse([X - 2.2, Y - 2.2, X + 2.2, Y + 2.2], fill=((255, 150, 60) if kk == 0 else (80, 150, 240)) if kind == 'strip' else (200, 200, 210))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
