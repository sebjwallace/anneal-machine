# C428 · Video: state 1 orange, state 0 blue, firing white. One frame per 20 steps, 30 fps. python3 video.py <run>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; fr = json.load(open(f'out/frames-{name}.json')); S = 720; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20); sc = (S / 2 - 10) / 1.6
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for t, cells in fr[::2]:
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im); d.text((12, 8), f"C428 a skeleton from a pattern · {name} · step {t}", fill=(225, 225, 225), font=F)
  for c in cells: X, Y = S / 2 + c[0] / 1e4 * sc, 40 + S / 2 + c[1] / 1e4 * sc; col = (255, 255, 255) if c[2] else ((255, 150, 60) if c[3] >= 0.5 else (80, 150, 240)); d.ellipse([X - 2, Y - 2, X + 2, Y + 2], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
