# C414 (from C413) · Video: cells dim by kind (kind 0 teal, kind 1 violet: slow to recover); firing cells white, resting cells fading. One frame per 6 steps, 30 fps. python3 video.py <run> [frames]
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]; r = json.load(open(f'out/{name}.json')); fr = json.load(open(f'out/frames-{name}.json')); n = int(sys.argv[2]) if len(sys.argv) > 2 else len(fr); S = 720
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 20); K = [(40, 140, 140), (120, 70, 170)]; sc = S / 2 / 0.78
tmp, out = f'video-{name}.part.mp4', f'video-{name}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{S}x{S+40}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for t, cells in fr[:n]:
  im = Image.new('RGB', (S, S + 40), (6, 6, 9)); d = ImageDraw.Draw(im)
  d.text((12, 8), f"C414 anchored spirals · {r["arm"]} · seed {r['seed']} · step {t}", fill=(225, 225, 225), font=F)
  for i, c in enumerate(cells):
    X, Y = S / 2 + c[0] / 1e4 * sc, 40 + S / 2 + c[1] / 1e4 * sc; s = c[2]
    col = (255, 255, 255) if s == 1 else (tuple(int(v * 0.5 + 60) for v in K[r['kind'][i]]) if s > 1 else K[r['kind'][i]])
    d.ellipse([X - 2.6, Y - 2.6, X + 2.6, Y + 2.6], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
