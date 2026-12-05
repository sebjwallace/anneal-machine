# C431 · Video: three arms side by side. Cells grey; cells that can contract outlined by colour; contraction shown from grey to red; firing white; bonds as thin blue lines.
# 1 frame per 5 steps, 30 fps. python3 video.py <seed> [suffix] [arm,arm,arm] [label|label|label]
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
seed = sys.argv[1]; sfx = sys.argv[2] if len(sys.argv) > 2 else ''
G = (sys.argv[3] if len(sys.argv) > 3 else 'steady,pulsed-one,pulsed-both').split(',')
LAB = (sys.argv[4] if len(sys.argv) > 4 else 'top side contracts, steadily|top side contracts as each pulse passes|every cell contracts as each pulse passes').split('|')
FR = {g: json.load(open(f'out/frames-{g}{sfx}-s{seed}.json')) for g in G}; W, H = 520, 520; sc = W / 2.0
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
tmp, out = f'video-curling{sfx}-s{seed}.part.mp4', f'video-curling{sfx}-s{seed}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{3*W}x{H+44}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
for f in range(min(len(FR[g]) for g in G)):
  im = Image.new('RGB', (3 * W, H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); t = FR[G[0]][f][0]
  d.text((12, 12), f"C431 curling from inside{sfx} · step {t} · " + ('settling' if t < 400 else 'running'), fill=(235, 235, 235), font=Fb)
  for k, g in enumerate(G):
    ox, oy = k * W, 44; tt, cells, bonds = FR[g][f]; N = len(cells)
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 10, oy + 8), LAB[k], fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + c[1] / 1e4 * sc) for c in cells]
    for key in bonds: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(70, 150, 210), width=1)
    for (X, Y), c in zip(P, cells):
      a = c[2] / 9; col = (255, 255, 255) if c[4] else (int(170 + 85 * a), int(170 - 120 * a), int(180 - 130 * a)) if c[3] else (150, 150, 160)
      d.ellipse([X - 3, Y - 3, X + 3, Y + 3], fill=col, outline=(255, 120, 60) if c[3] and not c[4] else None)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
