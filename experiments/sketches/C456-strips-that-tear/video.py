# C456 · Video (15 fps, one frame per 20 steps): left column the plain curling strip (6 x 44), right column the meander strip (6 x 88, zoomed out further);
# rows: fibers never break, then break past strain 1.2, 1.0, 0.6, 0.3. Orange contracting, blue expanding; fibers still standing drawn faint (reaching ones purple). Seed 1.
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
ROWS = [('never', 'fibers never break'), ('120', 'break past 120% stretch'), ('100', 'break past 100%'), ('60', 'break past 60%'), ('30', 'break past 30%')]
COLS = [('plain', 'plain curling strip', 1 / 2.3), ('meander', 'meander strip (zoomed out)', 1 / 3.9)]
COL = [(255, 150, 60), (80, 150, 240)]; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17)
W1, H1 = 480, 270; TW = 2 * W1; TH = 64 + 5 * H1
arms = [(f'{c}-break-{r}', rl, ci, ri, z) for ri, (r, rl) in enumerate(ROWS) for ci, (c, _, z) in enumerate(COLS)]
FR = {a: json.load(open(f'out/frames-{a}-s1.json')) for a, *_ in arms}; RS = {a: json.load(open(f'out/{a}-s1.json')) for a, *_ in arms}
name = 'video-strips-that-tear'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
nf = min(len(FR[a]) for a, *_ in arms)
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  t = FR[arms[0][0]][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C456 strips that tear · step {t} · orange contracts, blue expands", fill=(235, 235, 235), font=Fb)
  for ci, (_, lab, _) in enumerate(COLS): d.text((ci * W1 + 10, 38), lab, fill=(200, 200, 200), font=F)
  for a, rl, ci, ri, z in arms:
    sc = W1 * z; ox, oy = ci * W1, 64 + ri * H1; tt, cells, fib = FR[a][f]; N = len(cells); kd = RS[a]['kind']; lost = RS[a]['fibersStart'] - len(fib)
    d.rectangle([ox, oy, ox + W1 - 1, oy + H1 - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), f"{rl} · fibers lost {lost}", fill=(220, 220, 220), font=F)
    P = [(ox + W1 / 2 + c[0] / 1e4 * sc, oy + H1 / 2 + 10 + c[1] / 1e4 * sc) for c in cells]
    for key in fib: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(65, 65, 75) if abs(P[i][0] - P[j][0]) + abs(P[i][1] - P[j][1]) < 0.06 * sc * 1.4 else (105, 60, 125), width=1)
    r = 2.0 if z > 0.3 else 1.6
    for (X, Y), k in zip(P, kd): d.ellipse([X - r, Y - r, X + r, Y + r], fill=COL[k])
  p.stdin.write(im.tobytes())
  if f == nf - 1 and not os.path.exists('still-end.png'): im.save('still-end.png')
  if t == 200 and not os.path.exists('still-early.png'): im.save('still-early.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
