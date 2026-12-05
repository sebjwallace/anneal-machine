# C408 · Video: cells in their type's colour (dim); a cell passing on a wave lights up in that wave's type colour. One frame per 8 steps, 30 fps; the view follows the tissue's centre.
# python3 video.py <run>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; r = json.load(open(f'out/{name}.json')); fr = json.load(open(f'out/frames-{name}.json')); S = 720
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20); COL = [(250, 110, 70), (80, 200, 120), (90, 140, 250)]
ext = max(max(abs(c[0]), abs(c[1])) for f in fr for c in f[1]) * 0.75 + 2; sc = (S / 2) / ext
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
relay = {'all': 'every cell passes on every type\'s pulses', 'own': 'only same-type cells pass pulses on'}.get(r['arm'], r['arm'])
for t, cells in fr:
  mx = sum(c[0] for c in cells) / len(cells); my = sum(c[1] for c in cells) / len(cells)
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C408 pulses instead of charges · {relay} · step {t}", fill=(225, 225, 225), font=F)
  for i, c in enumerate(cells):
    X, Y = S / 2 + (c[0] - mx) * sc, 40 + S / 2 + (c[1] - my) * sc; rr = 0.46 * sc
    col = tuple(min(255, int(v * 0.55 + 120)) for v in COL[c[2]]) if c[2] >= 0 else tuple(int(v * 0.45) for v in COL[r['type'][i]])
    d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
