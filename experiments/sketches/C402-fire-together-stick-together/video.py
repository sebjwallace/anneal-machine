# C402 · Video: cells in region colours (dim), firing cells white; one frame per 8 steps, 30 fps. python3 video.py <run>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; r = json.load(open(f'out/{name}.json')); fr = json.load(open(f'out/frames-{name}.json')); S = 720
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
REG = [(240, 120, 60), (90, 200, 120), (90, 140, 240), (200, 120, 220)]; reg = [p[2] for p in r['start']]
pts = [p for f in fr for p in f['p'][::7]]; xs = [p[0] for p in pts]; ys = [p[1] for p in pts]; cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; ext = max(max(xs) - min(xs), max(ys) - min(ys)) / 2 + 1; sc = S / (2 * ext)
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for f in fr:
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C402 fire together, stick together · tissue {r['tissue']} · θ {r['theta']} · step {f['t']}", fill=(225, 225, 225), font=F)
  for i, q in enumerate(f['p']):
    X, Y = S / 2 + (q[0] - cx) * sc, 40 + S / 2 + (q[1] - cy) * sc
    col = (255, 255, 255) if q[2] == 1 else REG[reg[i] % 4]; rr = 3 if q[2] == 1 else 2.4
    d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
