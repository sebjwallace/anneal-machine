# Sandbox video: four scenarios side by side (2 × 2). Type 0 orange, type 1 blue; in the strips, the pushed ends are yellow and bonds are drawn faintly.
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
import sys
SETS = {'1': [('sort', 'sorting: same types pull, different types push'), ('coreshell', 'core and shell: orange pulls hard, blue weakly'),
      ('stripNear', 'strip, bonds to nearest neighbours only, bent'), ('stripFar', 'strip, near and distant bonds, bent')],
  '2': [('stripNear', 'near bonds only (as before)'), ('stripHoldNear', 'plus distant bonds that hold length, within 0.25'),
      ('stripHoldAny', 'plus distant bonds that hold length, anywhere'), ('sortHold', 'sorting with holding distant bonds')]}
WHICH = sys.argv[1] if len(sys.argv) > 1 else '1'; SC = SETS[WHICH]; NAME = 'video-bond-medium' + ('' if WHICH == '1' else '-step2')
D = {s: json.load(open(f'out/{s}-s1.json')) for s, _ in SC}; W, H = 520, 420; sc = W / 2.0
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 18)
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{2*W}x{2*H+44}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', NAME + '.part.mp4'], stdin=subprocess.PIPE)
for f in range(max(len(D[s]['frames']) for s, _ in SC)):
  im = Image.new('RGB', (2 * W, 2 * H + 44), (8, 8, 12)); d = ImageDraw.Draw(im); t = f * 10
  ph = '' if t < 400 else (' · strips: ends pushed up and inwards' if t < 2900 else ' · strips: released')
  d.text((12, 12), f"bond medium (sandbox{', step 2' if WHICH == '2' else ''}) · step {t}{ph}", fill=(235, 235, 235), font=Fb)
  for k, (s, lab) in enumerate(SC):
    fr = D[s]['frames']; tt, cells = fr[min(f, len(fr) - 1)]; N = len(cells); ox, oy = (k % 2) * W, 44 + (k // 2) * H
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 10, oy + 8), lab, fill=(220, 220, 220), font=F)
    P = [(ox + W / 2 + c[0] / 1e4 * sc, oy + H * (0.62 if s.startswith('strip') else 0.5) + c[1] / 1e4 * sc) for c in cells]
    if s.startswith('strip'):
      for key in D[s]['bonds']: i, j = divmod(key, N); d.line([P[i], P[j]], fill=(45, 70, 100), width=1)
      for key in D[s].get('held', []): i, j = divmod(key, N); d.line([P[i], P[j]], fill=(150, 90, 170), width=1)
    for (X, Y), c in zip(P, cells): d.ellipse([X - 3, Y - 3, X + 3, Y + 3], fill=(255, 220, 80) if c[3] else ((255, 150, 60) if c[2] == 0 else (80, 150, 240)))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(NAME + '.part.mp4', NAME + '.mp4'); print('ok')
