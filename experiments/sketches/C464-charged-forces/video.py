# C464 · Video (15 fps, one frame per 20 steps, 8,000 steps): four discs, two classes (A orange, B blue), each cell as bright as its charge (its forces' strength). Seed 1. python3 video.py
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
A = [('constant', 'forces always full (reference)'), ('charged', 'forces x charge, same charging'), ('faster-a', 'forces x charge, orange charges twice as fast'), ('steady', 'forces x charge, charge never fires')]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
W = 360; TW, TH = 2 * W, 60 + 2 * W; sc = W / 0.75
FR = {a: json.load(open(f'out/frames-{a}-s1.json')) for a, _ in A}; KD = {a: json.load(open(f'out/{a}-s1.json'))['kind'] for a, _ in A}
BASE = [(255, 150, 50), (70, 140, 255)]
name = 'video-charged-forces'; p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
nf = min(len(v) for v in FR.values())
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  t = FR['constant'][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f"C464 charged forces · step {t}", fill=(235, 235, 235), font=Fb); d.text((10, 32), "orange and blue classes; bright = charged (strong forces), dark = just fired (no force)", fill=(190, 190, 190), font=F)
  for k, (a, lab) in enumerate(A):
    cells = FR[a][f][1]; N = len(cells); mx = sum(q[0] for q in cells) / N / 1e4; my = sum(q[1] for q in cells) / N / 1e4; ox, oy = (k % 2) * W, 60 + (k // 2) * W
    d.rectangle([ox, oy, ox + W - 1, oy + W - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), lab, fill=(220, 220, 220), font=F)
    for q, kk in zip(cells, KD[a]):
      X = ox + W / 2 + (q[0] / 1e4 - mx) * sc; Y = oy + W / 2 + 8 + (q[1] / 1e4 - my) * sc; b = 0.25 + 0.75 * q[2] / 100
      d.ellipse([X - 3.2, Y - 3.2, X + 3.2, Y + 3.2], fill=tuple(int(c * b) for c in BASE[kk]))
  p.stdin.write(im.tobytes())
  if f == nf - 1: im.save('still-end.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
