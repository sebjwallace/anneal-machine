# C403 · Video: cells in region colours, firing cells white, pacemaker starting place(s) marked; one frame per 6 steps, 30 fps. The view is fixed (the tissue's starting centre).
# python3 video.py <arm>
import json, sys, math, subprocess, os
from PIL import Image, ImageDraw, ImageFont
a = sys.argv[1]; r = json.load(open(f'out/{a}.json')); fr = json.load(open(f'out/frames-{a}.json')); S = 720
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
REG = [(240, 120, 60), (90, 200, 120), (90, 140, 240), (200, 120, 220)]
T2 = 2 * math.pi; cm = lambda v: (math.atan2(sum(math.sin(T2 * q) for q in v), sum(math.cos(T2 * q) for q in v)) / T2) % 1
cx, cy = cm([p[0] for p in r['startPos']]), cm([p[1] for p in r['startPos']]); w = lambda v: v - round(v); sc = S / 0.8
tmp, out = f'video-{a}.part.mp4', f'video-{a}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for t, cells in fr:
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C403 cells crawl towards the waves · {a} · step {t}", fill=(225, 225, 225), font=F)
  for q in r['pacers']:
    X, Y = S / 2 + w(r['startPos'][q][0] - cx) * sc, 40 + S / 2 + w(r['startPos'][q][1] - cy) * sc; d.ellipse([X - 10, Y - 10, X + 10, Y + 10], outline=(120, 120, 120), width=1)
  for i, c in enumerate(cells):
    X, Y = S / 2 + w(c[0] / 1e4 - cx) * sc, 40 + S / 2 + w(c[1] / 1e4 - cy) * sc; col = (255, 255, 255) if c[2] else REG[r['reg'][i] % 4]
    d.ellipse([X - 2.4, Y - 2.4, X + 2.4, Y + 2.4], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
