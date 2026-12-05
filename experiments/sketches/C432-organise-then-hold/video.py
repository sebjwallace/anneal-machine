# C432 · Video: never hold, hold from the start, hold after, side by side. Orange and blue types; squeezed quarters outlined white during the squeeze; holding bonds faint purple.
# python3 video.py <seed>
import json, sys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
seed = sys.argv[1]; A = [('never', 'distant bonds pull (never hold)'), ('start', 'distant bonds hold from the start'), ('after', 'pull first, hold from step 1,500')]
D = {a: json.load(open(f'out/{a}-s{seed}.json')) for a, _ in A}; FR = {a: json.load(open(f'out/frames-{a}-s{seed}.json')) for a, _ in A}; W, H = 480, 480; sc = W / 1.3
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{3*W}x{H+44}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', f'video-organise-then-hold-s{seed}.part.mp4'], stdin=subprocess.PIPE)
for f in range(len(FR['never'])):
  t = FR['never'][f][0]; ph = 'organising' if t < 1500 else 'holding bonds made (third panel)' if t < 2000 else 'SQUEEZE: left and right quarters pushed inwards' if t < 2800 else 'RELEASED'
  im = Image.new('RGB', (3 * W, H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); d.text((12, 12), f"C432 organise, then hold · step {t} · {ph}", fill=(235, 235, 235), font=Fb)
  for k, (a, lab) in enumerate(A):
    ox, oy = k * W, 44; cells = FR[a][f][1]; N = len(cells); d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 10, oy + 8), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H / 2 + 10 + c[1] / 1e4 * sc) for c in cells]
    held = D[a]['held'] if (a == 'start' or (a == 'after' and t >= 1500)) else []
    for key in held: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(90, 60, 110), width=1)
    for (X, Y), c in zip(P, cells): d.ellipse([X - 3.5, Y - 3.5, X + 3.5, Y + 3.5], fill=(255, 150, 60) if c[2] == 0 else (80, 150, 240), outline=(255, 255, 255) if (c[3] and 2000 <= t < 2800) else None)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(f'video-organise-then-hold-s{seed}.part.mp4', f'video-organise-then-hold-s{seed}.mp4'); print('ok')
