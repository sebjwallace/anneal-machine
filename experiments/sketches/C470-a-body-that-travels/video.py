# C470 · Video (30 fps, one frame per 100 steps, 60,000 steps). Columns: front-back, front-random, random-back, random-random; rows: seeds 1 and 3.
# Fixed view of the world (side 2.8, centred on the start), so travel shows; the centre's path drawn as a thin line. Grey = starting cells; others coloured by age (yellow = newest, purple = old); white = firing on its own.
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
ARMS = [('front-back', 'grow at heartbeat, remove at wave end'), ('front-random', 'grow at heartbeat, remove at random'), ('random-back', 'grow at random, remove at wave end'), ('random-random', 'both random')]; SEEDS = [1, 3]
W = H = 300; TW, TH = 4 * W, 60 + 2 * H; SIDE = 2.8; sc = W / SIDE
FR = {(a, s): json.load(open(f'out/frames-{a}-s{s}.json')) for a, _ in ARMS for s in SEEDS}; PA = {(a, s): json.load(open(f'out/{a}-s{s}.json'))['path'] for a, _ in ARMS for s in SEEDS}
nf = min(len(v) for v in FR.values())
def col(b, k):
  if b <= 0: return (115, 115, 125)
  age = min(1, (k - b) / 8000); return (int(255 - 175 * age), int(220 - 180 * age), int(60 + 100 * age))
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-a-body-that-travels.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(nf)) + [nf - 1] * 45:
  k = FR[('front-back', 1)][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C470 a body that travels · step {k}', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'grey = starting cells; yellow = newest, fading to purple with age; white = heartbeat; line = path of the centre; fixed view 2.8 across', fill=(190, 190, 190), font=F)
  for ci, (a, lab) in enumerate(ARMS):
    for ri, s in enumerate(SEEDS):
      ox, oy = ci * W, 60 + ri * H; cx, cy = ox + W / 2, oy + H / 2 + 6
      d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 5, oy + 4), f'{lab} · s{s}', fill=(220, 220, 220), font=F)
      pts = [(cx + q[1] * sc, cy - q[2] * sc) for q in PA[(a, s)] if q[0] <= k]
      if len(pts) > 1: d.line(pts, fill=(90, 160, 200), width=1)
      rr = max(1.3, 0.017 * sc)
      for q in FR[(a, s)][f][1]:
        X, Y = cx + q[0] / 1e4 * sc, cy - q[1] / 1e4 * sc
        if X < ox + 2 or X > ox + W - 3 or Y < oy + 18 or Y > oy + H - 3: continue
        d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 255, 255) if q[3] else col(q[4], k))
  p.stdin.write(im.tobytes())
  if k in (6000, 15000, 30000): im.save(f'still-step{k}.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-a-body-that-travels.part.mp4', 'video-a-body-that-travels.mp4'); print('ok')
