# C427 · Video: fluid cells blue, set cells sand, firing cells white. One frame per 20 steps, 30 fps; view fixed, fitted to the end state. python3 video.py <run>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; fr = json.load(open(f'out/frames-{name}.json')); S = 720; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
last = fr[-1][1]; xs = [c[0] / 1e4 for c in last]; ys = [c[1] / 1e4 for c in last]; mx, my = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; sc = (S - 40) / max(max(xs) - min(xs), max(ys) - min(ys))
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for t, cells in fr[::2]:
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im); d.text((12, 8), f"C427 setting in motion · {name} · step {t} · {len(cells)} cells · blue fluid, sand set", fill=(225, 225, 225), font=F)
  for c in cells: X, Y = S / 2 + (c[0] / 1e4 - mx) * sc, 40 + S / 2 + (c[1] / 1e4 - my) * sc; col = (255, 255, 255) if c[2] else ((215, 180, 110) if c[3] else (70, 130, 220)); d.ellipse([X - 2, Y - 2, X + 2, Y + 2], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
