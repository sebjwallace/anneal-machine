# C412 · Video of a colony growing: cells coloured by birth time (violet first, yellow last); fixed view sized to the final colony; 30 fps. python3 video.py <run>
import json, sys, subprocess, os, colorsys
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; fr = json.load(open(f'out/frames-{name}.json')); r = json.load(open(f'out/{name}.json')); S = 720
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20)
P = r['pos']; mx = sum(p[0] for p in P) / len(P); my = sum(p[1] for p in P) / len(P); sc = (S / 2 - 10) / max(r['rmax'], 20); TT = max(p[2] for p in P) or 1
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for t, cells in fr + [fr[-1]] * 60:
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C412 branching · nutrient {r['n0']} · step {t} · {len(cells)} cells", fill=(225, 225, 225), font=F)
  for c in cells:
    u = c[2] / TT; col = tuple(int(255 * v) for v in colorsys.hsv_to_rgb(0.75 - 0.6 * u, 0.8, 0.45 + 0.55 * u))
    X, Y = S / 2 + (c[0] - mx) * sc, 40 + S / 2 + (c[1] - my) * sc; rr = max(1.2, 0.47 * sc); d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
