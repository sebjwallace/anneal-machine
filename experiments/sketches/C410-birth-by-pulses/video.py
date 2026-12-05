# C410 · Video of growth: cells in their type's colour; the view zooms to fit the tissue each frame; one frame per 10 steps, 30 fps. python3 video.py <run>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; fr = json.load(open(f'out/frames-{name}.json')); S = 720
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20); COL = [(250, 110, 70), (80, 200, 120), (90, 140, 250)]
ext_final = max(max(abs(c[0] - sum(q[0] for q in fr[-1][1]) / len(fr[-1][1])), abs(c[1] - sum(q[1] for q in fr[-1][1]) / len(fr[-1][1]))) for c in fr[-1][1]) + 2
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
trig = {'own': 'each type born on its own pulses', 'cycle': 'A born on B\'s pulses, B on C\'s, C on A\'s', 'random': 'born at random'}[name.split('-')[0]]
sc = (S / 2) / ext_final
for t, cells in fr:
  mx = sum(c[0] for c in cells) / len(cells); my = sum(c[1] for c in cells) / len(cells)
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C410 birth by pulses · {trig} · step {t} · {len(cells)} cells", fill=(225, 225, 225), font=F)
  for c in cells:
    X, Y = S / 2 + (c[0] - mx) * sc, 40 + S / 2 + (c[1] - my) * sc; rr = 0.46 * sc; d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=COL[c[2]])
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
