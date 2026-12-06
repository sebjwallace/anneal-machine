# C467 · Video (15 fps, one frame per 40 steps, 12,000 steps): left the disc of 700, right the strip 12 wide; rows: no change, relay only (seeds 1 and 2), both.
# Type 0 blue, type 1 green; each cell brighter as its charge rises. Each view centred on the body's mean position. Seed 1. python3 video.py
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
ROWS = [('no-change', 1, 'no type changes (reference)'), ('relay-only', 1, 'type 1 relays waves weakly'), ('relay-only', 2, 'type 1 relays weakly · seed 2'), ('both', 1, 'type 1 relays weakly and sticks more')]; COLS = [('disc', 1 / 1.12), ('strip', 1 / 2.05)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
W, H = 380, 320; TW, TH = 2 * W, 60 + 4 * H
FR = {f'{r}-{c}-{sd}': json.load(open(f'out/frames-{r}-{c}-s{sd}.json')) for r, sd, _ in ROWS for c, _ in COLS}
BASE = [(80, 140, 255), (80, 230, 120)]
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-bigger-bodies.part.mp4'], stdin=subprocess.PIPE)
nf = min(len(v) for v in FR.values())
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  t = FR['no-change-disc-1'][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f"C467 bigger bodies · step {t}", fill=(235, 235, 235), font=Fb); d.text((10, 32), "blue = type 0, green = type 1 (changed by the waves); brighter = more charged", fill=(190, 190, 190), font=F)
  for ri, (r, sd, lab) in enumerate(ROWS):
    for ci, (c, z) in enumerate(COLS):
      cells = FR[f'{r}-{c}-{sd}'][f][1]; N = len(cells); mx = sum(q[0] for q in cells) / N / 1e4; my = sum(q[1] for q in cells) / N / 1e4; ox, oy = ci * W, 60 + ri * H; sc = W * z
      d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), f"{c} · {lab}", fill=(220, 220, 220), font=F)
      for q in cells:
        X = ox + W / 2 + (q[0] / 1e4 - mx) * sc; Y = oy + H / 2 + 8 + (q[1] / 1e4 - my) * sc; b = 0.35 + 0.65 * q[3] / 100; rr = 2.0 if c == 'disc' else 2.0
        d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=tuple(int(cc * b) for cc in BASE[q[2]]))
  p.stdin.write(im.tobytes())
  if f == nf - 1: im.save('still-end.png')
  if t == 6000: im.save('still-step6000.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-bigger-bodies.part.mp4', 'video-bigger-bodies.mp4'); print('ok')
