# C455 · Video (15 fps, one frame per 20 steps): ten sheets; left column A (pulling fibers, pushing cells), right column B (pushing fibers, attracting cells).
# Fibered cells orange, free cells blue; fibers faint (reaching ones purple). Each view is centred on the body's mean position. The A column is zoomed out twice as far as B.
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
ROWS = [('1-all', 'all fibered'), ('2-half-scattered', 'half fibered, scattered'), ('3-quarter-scattered', 'quarter fibered, scattered'), ('4-half-bunched', 'half fibered, bunched (left)'), ('5-half-scattered-grain', 'half, scattered, horizontal fibers')]
COLS = [('A', 'A: fibers pull, cells push (zoomed out)', 1 / 2.0), ('B', 'B: fibers push, cells attract', 1 / 1.0)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 14); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 17)
W1 = H1 = 360; TW = 2 * W1; TH = 64 + 5 * H1
arms = [(c + r[0], r[1], ci, ri, z) for ri, r in enumerate(ROWS) for ci, (c, _, z) in enumerate(COLS)]
FR = {a: json.load(open(f'out/frames-{a}-s1.json')) for a, *_ in arms}; KD = {a: json.load(open(f'out/{a}-s1.json'))['kind'] for a, *_ in arms}
name = 'video-some-cells-fibered'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
nf = len(FR[arms[0][0]])
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  t = FR[arms[0][0]][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C455 only some cells fibered · step {t}", fill=(235, 235, 235), font=Fb)
  for ci, (_, lab, _) in enumerate(COLS): d.text((ci * W1 + 10, 38), lab, fill=(200, 200, 200), font=F)
  for a, rl, ci, ri, z in arms:
    sc = W1 * z; ox, oy = ci * W1, 64 + ri * H1; cells = FR[a][f][1]; fib = FR[a][0][2]; N = len(cells); kd = KD[a]
    mx = sum(c[0] for c in cells) / N / 1e4; my = sum(c[1] for c in cells) / N / 1e4
    d.rectangle([ox, oy, ox + W1 - 1, oy + H1 - 1], outline=(40, 40, 50)); d.text((ox + 8, oy + 6), rl, fill=(220, 220, 220), font=F)
    P = [(ox + W1 / 2 + (c[0] / 1e4 - mx) * sc, oy + H1 / 2 + 8 + (c[1] / 1e4 - my) * sc) for c in cells]
    for key in fib:
      i, j = divmod(key, N); far = abs(P[i][0] - P[j][0]) + abs(P[i][1] - P[j][1]) > 0.06 * sc * 1.4
      d.line([P[i], P[j]], fill=(90, 55, 110) if far else (70, 55, 45), width=1)
    r = 2.0 if z < 0.75 else 2.6
    for (X, Y), k in zip(P, kd): d.ellipse([X - r, Y - r, X + r, Y + r], fill=(240, 150, 60) if k == 0 else (110, 170, 240))
  p.stdin.write(im.tobytes())
  if f == nf - 1 and not os.path.exists('still-end.png'): im.save('still-end.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
