# C481 · Video, seed 1, 30,000 steps (one frame per 50 steps, 30 fps): one beat (c 1), rim at 0.4, rim at 0.25, random place (c 0.25 timing).
# Cells coloured by the module whose wave they last fired in; bright when firing; cells born during the run drawn lighter-edged; cores ringed white.
import json, colorsys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
P = [('c1', 'one beat (rim conducts fully)'), ('c0.4', 'rim at 0.4'), ('c0.25', 'rim at 0.25'), ('random', 'random place (control)')]; W, H = 400, 300; TW, TH = 4 * W, 64 + H
def colour(m, fire):
  if m < 0: return (70, 70, 70)
  r, g, b = colorsys.hsv_to_rgb((m * 0.61803) % 1, 0.6 if not fire else 0.25, 0.75 if not fire else 1.0); return (int(r * 255), int(g * 255), int(b * 255))
FR = [json.load(open(f'out/frames-{a}-s1.json')) for a, _ in P]; nf = min(len(f) for f in FR)
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-growth-per-module.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(nf)) + [nf - 1] * 60:
  im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C481 growth at each module\'s heartbeat · seed 1 · step {FR[0][f][0]}', fill=(235, 235, 235), font=Fb)
  d.text((10, 34), 'colour = the module whose wave a cell last fired in (pale flash = firing); white rings = core cells; each module\'s own beat grows one cell where its wave ends', fill=(190, 190, 190), font=F)
  for n, (a, lab) in enumerate(P):
    ox, oy = n * W, 64; d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); fr = FR[n][f][1]
    d.text((ox + 6, oy + 5), f'{lab} · {len(fr)} cells', fill=(220, 220, 220), font=F); sc = (W - 20) / 2.0
    for c in fr:
      X = ox + W / 2 + 0.18 * sc + c[0] / 1e4 * sc; Y = oy + H / 2 + 8 - c[1] / 1e4 * sc; r = 2.8
      d.ellipse([X - r, Y - r, X + r, Y + r], fill=colour(c[3], c[4]), outline=(235, 235, 235) if c[2] == 0 else None)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-growth-per-module.part.mp4', 'video-growth-per-module.mp4'); print('ok')
