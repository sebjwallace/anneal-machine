# C469 · Video (15 fps, one frame per 40 steps, 20,000 steps): left the strip, right the disc; rows: nothing lets go, let go where waves collide, the heartbeat lets go, random (same count as collide).
# Sticky cells blue, brighter with charge; white = firing on its own; cells that let go grey; red ring = a cell that has been driven from opposite sides (collisions so far). Seed from argv (default 2).
import json, subprocess, os, sys
from PIL import Image, ImageDraw, ImageFont
SEED = int(sys.argv[1]) if len(sys.argv) > 1 else 2
ROWS = [('none', 'nothing lets go'), ('collision', 'let go where waves collide'), ('heartbeat', 'the heartbeat lets go'), ('random', 'random, same count as collide')]; COLS = [('strip', 1 / 2.5), ('disc', 1 / 1.45)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
W, H = 420, 260; TW, TH = 2 * W, 60 + 4 * H
FR = {f'{r}-{c}': json.load(open(f'out/frames-{r}-{c}-s{SEED}.json')) for r, _ in ROWS for c, _ in COLS}; nf = min(len(v) for v in FR.values())
name = f'video-letting-go-s{SEED}'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  t = FR['none-strip'][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C469 letting go · seed {SEED} · step {t}', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'blue = holding on (brighter = more charged); white = heartbeat; grey = let go; red ring = driven from opposite sides', fill=(190, 190, 190), font=F)
  for ri, (r, lab) in enumerate(ROWS):
    for ci, (c, z) in enumerate(COLS):
      cells = FR[f'{r}-{c}'][f][1]; S = [q for q in cells if not q[2]] or cells; mx = sum(q[0] for q in S) / len(S) / 1e4; my = sum(q[1] for q in S) / len(S) / 1e4
      ox, oy = ci * W, 60 + ri * H; sc = W * z; d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), f'{c} · {lab}', fill=(220, 220, 220), font=F)
      for q in cells:
        X = ox + W / 2 + (q[0] / 1e4 - mx) * sc; Y = oy + H / 2 + 8 - (q[1] / 1e4 - my) * sc
        if X < ox + 2 or X > ox + W - 3 or Y < oy + 20 or Y > oy + H - 3: continue
        rr = 0.0175 * sc
        if q[2]: d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(85, 85, 92)); continue
        b = 0.35 + 0.65 * q[3] / 100; fill = (255, 255, 255) if q[4] else (int(70 * b), int(130 * b), int(255 * b))
        d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=fill, outline=(230, 60, 60) if q[5] else None)
  p.stdin.write(im.tobytes())
  if f == nf - 1: im.save(f'still-end-s{SEED}.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
