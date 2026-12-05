# C425 · Video: cells blue, switched yellow, firing white; pacemaker place in red. One frame per 20 steps, 30 fps. python3 video.py <run>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; fr = json.load(open(f'out/frames-{name}.json')); r = json.load(open(f'out/{name}.json')); cx, cy = r['centre']; S = 720; F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20); sc = (S / 2 - 10) / 1.15
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for t, cells in fr[::2]:
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im); d.text((12, 8), f"C425 winners of the wave · {name} · step {t}", fill=(225, 225, 225), font=F)
  for c in cells: X, Y = S / 2 + (c[0] / 1e4 - cx) * sc, 40 + S / 2 + (c[1] / 1e4 - cy) * sc; col = (255, 255, 255) if c[2] else ((255, 215, 60) if c[3] else (60, 100, 170)); d.ellipse([X - 2, Y - 2, X + 2, Y + 2], fill=col)
  d.ellipse([S / 2 - 9, 40 + S / 2 - 9, S / 2 + 9, 40 + S / 2 + 9], outline=(255, 60, 60), width=2); p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
