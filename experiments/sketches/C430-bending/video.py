# C430 · Video: the four bond genes side by side (2 × 2). Cells grey, pushed ends orange; bonds drawn as thin lines. 1 frame per 10 steps, 30 fps.
# python3 video.py <seed> [suffix]
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
seed = sys.argv[1]; sfx = sys.argv[2] if len(sys.argv) > 2 else ''; G = ['liquid', 'elastic', 'plastic', 'soft']
LAB = {'liquid': 'no bonds', 'elastic': 'bonds never break', 'plastic': 'bonds break under strain', 'soft': 'bonds break easily'}
FR = {g: json.load(open(f'out/frames-{g}{sfx}-s{seed}.json')) for g in G}; W, H = 540, 420; sc = W / 2.1
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 17); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
tmp, out = f'video-bending{sfx}-s{seed}.part.mp4', f'video-bending{sfx}-s{seed}.mp4'
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{2*W}x{2*H+44}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', tmp], stdin=subprocess.PIPE)
n = min(len(FR[g]) for g in G)
for f in range(n):
  im = Image.new('RGB', (2 * W, 2 * H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); t = FR['liquid'][f][0]
  bend_end = 2900 if sfx else 1900; phase = 'settling' if t < 400 else ('BENDING: orange ends pushed up and inwards' if t < bend_end else 'RELEASED: no outside force')
  d.text((12, 12), f"C430 bending · step {t} · {phase}", fill=(235, 235, 235), font=Fb)
  for k, g in enumerate(G):
    ox, oy = (k % 2) * W, 44 + (k // 2) * H; tt, cells, bonds = FR[g][f]; N = len(cells)
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 10, oy + 8), LAB[g], fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H * 0.7 + c[1] / 1e4 * sc) for c in cells]
    for key in bonds: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(90, 200, 255), width=1)
    for (X, Y), c in zip(P, cells): col = (255, 160, 60) if c[2] else (200, 200, 210); d.ellipse([X - 2.5, Y - 2.5, X + 2.5, Y + 2.5], fill=col)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(tmp, out); print('ok', out)
