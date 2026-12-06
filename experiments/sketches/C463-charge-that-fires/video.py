# C463 · Video (15 fps, one frame per 20 steps of the charge run, 8,000 steps): left the disc, right the strip; rows: firing does nothing, firing pulls, firing pushes.
# Each cell coloured by its charge (dark red at 0 to yellow at the threshold); white flash when it fires. Each view centred on the body's mean position. Seed 1.
# Uses whatever out/frames-* hold (after Part 2: pull and push at force 0.2; none unchanged). python3 video.py <name>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]
ROWS = [('none', 'firing does nothing'), ('pull', 'firing pulls neighbours in'), ('push', 'firing pushes neighbours away')]; COLS = [('disc', 1 / 1.1), ('strip', 1 / 2.4)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
W, H = 360, 360; TW, TH = 2 * W, 60 + 3 * H
FR = {f'{c}-{r}': json.load(open(f'out/frames-{c}-{r}-s1.json')) for r, _ in ROWS for c, _ in COLS}
def col(q, fl):
  if fl: return (255, 255, 255)
  q = min(q / 100, 1); return (int(70 + 185 * q), int(10 + 200 * q * q), int(20 + 20 * q))
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
nf = min(len(v) for v in FR.values())
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  t = FR['disc-none'][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f"C463 charge that fires · step {t}", fill=(235, 235, 235), font=Fb); d.text((10, 32), "colour = charge (dark red empty, yellow full) · white = firing", fill=(190, 190, 190), font=F)
  for ri, (r, lab) in enumerate(ROWS):
    for ci, (c, z) in enumerate(COLS):
      cells = FR[f'{c}-{r}'][f][1]; N = len(cells); mx = sum(q[0] for q in cells) / N / 1e4; my = sum(q[1] for q in cells) / N / 1e4; ox, oy = ci * W, 60 + ri * H; sc = W * z
      d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), f"{c} · {lab}", fill=(220, 220, 220), font=F)
      for q in cells:
        X = ox + W / 2 + (q[0] / 1e4 - mx) * sc; Y = oy + H / 2 + 8 + (q[1] / 1e4 - my) * sc; rr = 3.0 if c == 'disc' else 2.4
        if ox < X < ox + W and oy < Y < oy + H: d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=col(q[2], q[3]))
  p.stdin.write(im.tobytes())
  if f == nf - 1: im.save('still-end.png')
  if t == 1000: im.save('still-step1000.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
