# C458 · Video (15 fps, one frame per 40 steps, 12,000 steps): five strips, orange top (contracting) on blue bottom (expanding); fibers faint. Each view centred on the strip's mean position.
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
A = [('equal', 'equal density (reference)'), ('sparse-15', 'top spaced 1.5x, fibers hold that spacing'), ('sparse-20', 'top spaced 2x, fibers hold that spacing'), ('sparse-15-pull', 'top spaced 1.5x, top fibers pull to normal spacing'), ('sparse-20-pull', 'top spaced 2x, top fibers pull to normal spacing')]
COL = [(255, 150, 60), (80, 150, 240)]; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17)
W, H = 720, 300; TH = 44 + 5 * H; sc = W / 2.4
FR = {a: json.load(open(f'out/frames-{a}-s1.json')) for a, _ in A}; RS = {a: json.load(open(f'out/{a}-s1.json')) for a, _ in A}
name = 'video-density-strip'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
nf = min(len(FR[a]) for a, _ in A)
for f in list(range(0, nf, 4)) + [nf - 1] * 30:
  t = FR[A[0][0]][f][0]; im = Image.new('RGB', (W, TH), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C458 sparse top on dense bottom · step {t}", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    oy = 44 + k * H; tt, cells, fib = FR[a][f][:3]; N = len(cells); kd = RS[a]['kind']; mx = sum(c[0] for c in cells) / N / 1e4; my = sum(c[1] for c in cells) / N / 1e4
    d.rectangle([0, oy, W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((8, oy + 6), lab, fill=(220, 220, 220), font=F)
    P = [(W / 2 + (c[0] / 1e4 - mx) * sc, oy + H / 2 + 10 + (c[1] / 1e4 - my) * sc) for c in cells]
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(60, 60, 70), width=1)
    for (X, Y), kk in zip(P, kd): d.ellipse([X - 2.4, Y - 2.4, X + 2.4, Y + 2.4], fill=COL[kk])
  p.stdin.write(im.tobytes())
  if f == nf - 1 and not os.path.exists('still-end.png'): im.save('still-end.png')
  if t == 0 and not os.path.exists('still-start.png'): im.save('still-start.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
