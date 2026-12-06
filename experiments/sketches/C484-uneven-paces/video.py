# C484 · Video, seed 1, steps 0 to 100,000 (one frame per 150 steps, 30 fps), then the end held. Four arms in columns; top row coloured by territory
# (the pacemaker whose wave a cell last fired in), bottom row by pace (blue slow 0.8, white 1.0, red fast 1.2). Firing cells flash pale (top row).
import json, colorsys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
P = [('even', 'even paces (as C483)'), ('nofade', 'uneven, waves never fade'), ('h8', 'uneven, waves fade after 8'), ('h4', 'uneven, waves fade after 4')]; W = 340; TW, TH = 4 * W, 64 + 2 * W
def terr(s, fire):
  if s < 0: return (60, 60, 60)
  r, g, b = colorsys.hsv_to_rgb((s * 0.61803) % 1, 0.25 if fire else 0.65, 1.0 if fire else 0.85); return (int(r * 255), int(g * 255), int(b * 255))
def pace(fv):
  u = max(-1, min(1, (fv / 100 - 1) / 0.2)); return (255, int(255 * (1 - u)), int(255 * (1 - u))) if u > 0 else (int(255 * (1 + u)), int(255 * (1 + u)), 255)
FR = [[f for f in json.load(open(f'out/frames-{a}-s1.json')) if f[0] <= 100000][::3] for a, _ in P]; nf = min(len(f) for f in FR)
EXT = [max(0.3, max(max(abs(c[0]), abs(c[1])) for fr in Fs for c in fr[1]) / 1e4) for Fs in FR]
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-uneven-paces.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(nf)) + [nf - 1] * 60:
  im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C484 uneven paces · seed 1 · step {FR[0][f][0]}', fill=(235, 235, 235), font=Fb)
  d.text((10, 34), 'top: each colour patch is one pacemaker\'s territory (pale flash = firing) · bottom: each cell\'s pace, inherited from its parent (blue slow, red fast)', fill=(190, 190, 190), font=F)
  for n, (a, lab) in enumerate(P):
    fr = FR[n][f][1]; sc = (W / 2 - 14) / EXT[n]; r = max(1.8, 0.018 * sc)
    for row in (0, 1):
      ox, oy = n * W, 64 + row * W; d.rectangle([ox, oy, ox + W - 1, oy + W - 1], outline=(40, 40, 50))
      if row == 0: d.text((ox + 6, oy + 5), f'{lab} · {len(fr)} cells', fill=(220, 220, 220), font=F)
      for c in fr:
        X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + W / 2 + 8 - c[1] / 1e4 * sc
        d.ellipse([X - r, Y - r, X + r, Y + r], fill=terr(c[2], c[3]) if row == 0 else pace(c[4]))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-uneven-paces.part.mp4', 'video-uneven-paces.mp4'); print('ok')
