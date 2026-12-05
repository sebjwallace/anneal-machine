# C454 · Video (15 fps, one frame per 20 steps): ten sheets, left column A (pulling fibers vs pushing cells), right column B (pushing fibers vs attracting cells).
# Rows: no force grain (C448 reference), force grain alone, aligned, force at 45, crossed. Each view is centred on the body's mean position. Far fibers faint purple.
# Corner marks: orange bar = the axis along which the field force is strong; purple bar = the fiber grain (none if random).
import json, subprocess, os, math
from PIL import Image, ImageDraw, ImageFont
ROWS = [('0-fibers-h-no-force-grain', 'no force grain', None, 0), ('1-force-h-fibers-random', 'force grain only', 0, None), ('2-aligned', 'aligned', 0, 0), ('3-force-45', 'force at 45°', 45, 0), ('4-crossed', 'crossed', 90, 0)]
COLS = [('A', 'A: pulling fibers, pushing cells'), ('B', 'B: pushing fibers, attracting cells')]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17)
W1 = H1 = 360; TW = 2 * W1; TH = 64 + 5 * H1; sc = W1 / 1.7
arms = [(c + r[0], r, ci, ri) for ri, r in enumerate(ROWS) for ci, (c, _) in enumerate(COLS)]
FR = {a: json.load(open(f'out/frames-{a}-s1.json')) for a, *_ in arms}
name = 'video-force-grain'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
def bar(d, cx, cy, deg, col):
  a = math.radians(deg); dx, dy = 14 * math.cos(a), 14 * math.sin(a); d.line([cx - dx, cy - dy, cx + dx, cy + dy], fill=col, width=4)  # screen y points down, as the cells are drawn
nf = len(FR[arms[0][0]])
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  t = FR[arms[0][0]][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C454 force grain vs fiber grain · step {t}", fill=(235, 235, 235), font=Fb)
  for ci, (_, lab) in enumerate(COLS): d.text((ci * W1 + 10, 38), lab, fill=(200, 200, 200), font=F)
  for a, (rk, rl, fdeg, bdeg), ci, ri in arms:
    ox, oy = ci * W1, 64 + ri * H1; cells = FR[a][f][1]; fib = FR[a][0][2]; N = len(cells)
    mx = sum(c[0] for c in cells) / N / 1e4; my = sum(c[1] for c in cells) / N / 1e4
    d.rectangle([ox, oy, ox + W1 - 1, oy + H1 - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), rl, fill=(220, 220, 220), font=F)
    P = [(ox + W1 / 2 + (c[0] / 1e4 - mx) * sc, oy + H1 / 2 + 8 + (c[1] / 1e4 - my) * sc) for c in cells]
    for key in fib:
      i, j = divmod(key, N)
      if abs(P[i][0] - P[j][0]) + abs(P[i][1] - P[j][1]) < 12: d.line([P[i], P[j]], fill=(50, 50, 60), width=1)
      else: d.line([P[i], P[j]], fill=(95, 55, 115), width=1)
    for X, Y in P: d.ellipse([X - 2.2, Y - 2.2, X + 2.2, Y + 2.2], fill=(205, 205, 215))
    if fdeg is not None: bar(d, ox + W1 - 26, oy + 22, fdeg, (240, 150, 40))
    if bdeg is not None: bar(d, ox + W1 - 62, oy + 22, bdeg, (170, 90, 210))
  p.stdin.write(im.tobytes())
  if f == nf - 1 and not os.path.exists('still-end.png'): im.save('still-end.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
