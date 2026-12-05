# C423 · Video of two bodies: fast kind orange, slow kind blue, firing cells white. One frame per 20 steps, 30 fps; view centred on the start.
# python3 video.py <run>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; fr = json.load(open(f'out/frames-{name}.json')); S = 720; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20); sc = (S / 2 - 10) / 1.3; COL = [(230, 130, 50), (70, 140, 230)]
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for t, cells in fr[::2]:
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C423 rhythm as a push · {name} · step {t} · orange fast (towards), blue slow", fill=(225, 225, 225), font=F)
  for c in cells: X, Y = S / 2 + c[0] / 1e4 * sc, 40 + S / 2 + c[1] / 1e4 * sc; d.ellipse([X - 2, Y - 2, X + 2, Y + 2], fill=(255, 255, 255) if c[2] else COL[c[3]])
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
