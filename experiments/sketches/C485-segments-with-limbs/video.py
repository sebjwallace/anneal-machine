# C485 · Video, seed 2, steps 0 to 100,000 (one frame per 150 steps, 30 fps), then the end held. Four arms; cells coloured by territory, firing cells flash pale.
# The founders' axis is left-right. Each panel is scaled to its own furthest cell.
import json, colorsys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
P = [('polar', 'waves fade across the axis only'), ('polar16', 'fade across, slowly along'), ('even8', 'fade equally (C483)'), ('nofade', 'never fade')]; W, H = 360, 360; TW, TH = 4 * W, 64 + H
def colour(s, fire):
  if s < 0: return (60, 60, 60)
  r, g, b = colorsys.hsv_to_rgb((s * 0.61803) % 1, 0.25 if fire else 0.65, 1.0 if fire else 0.85); return (int(r * 255), int(g * 255), int(b * 255))
FR = [[f for f in json.load(open(f'out/frames-{a}-s2.json')) if f[0] <= 100000][::3] for a, _ in P]; nf = min(len(f) for f in FR)
EXT = [max(0.3, max(max(abs(c[0]), abs(c[1])) for fr in Fs for c in fr[1]) / 1e4) for Fs in FR]
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-segments-with-limbs.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(nf)) + [nf - 1] * 60:
  im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C485 segments with limbs · Part 2 (growth at a local wave end) · seed 2 · step {FR[0][f][0]}', fill=(235, 235, 235), font=Fb)
  d.text((10, 34), 'each colour patch is one pacemaker\'s territory (pale flash = firing) · every cell inherits an axis, starting left-right · growth at a random place where the last wave stopped', fill=(190, 190, 190), font=F)
  for n, (a, lab) in enumerate(P):
    ox, oy = n * W, 64; d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); fr = FR[n][f][1]
    d.text((ox + 6, oy + 5), f'{lab} · {len(fr)} cells', fill=(220, 220, 220), font=F); sc = (W / 2 - 14) / EXT[n]; r = max(1.8, 0.018 * sc)
    for c in fr:
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + H / 2 + 8 - c[1] / 1e4 * sc
      d.ellipse([X - r, Y - r, X + r, Y + r], fill=colour(c[2], c[3]))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-segments-with-limbs.part.mp4', 'video-segments-with-limbs.mp4'); print('ok')
