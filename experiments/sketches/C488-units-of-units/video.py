# C488 · Video, seed 1, steps 0 to 120,000 (one frame per 200 steps, 30 fps), then the end held. Three arms. Top: cells coloured by group (the slow pacemaker whose wave
# they last fired in), flashing pale when the fast beat fires (so each unit's waves show inside its group). Bottom: kind (reds inner units, blues outer units).
import json, colorsys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
P = [('one', 'one level (fast beat only)'), ('two', 'two levels'), ('clefts', 'two levels, outer rim weak')]; W = 400; TW, TH = 3 * W, 64 + 2 * W
KC = [(190, 35, 45), (235, 140, 45), (230, 220, 185), (110, 50, 160), (60, 110, 210), (170, 200, 235)]
def grp(s, a, fire):
  if a == 'one' or s < 0: base = (110, 110, 110)
  else: r, g, b = colorsys.hsv_to_rgb((s * 0.61803) % 1, 0.6, 0.85); base = (int(r * 255), int(g * 255), int(b * 255))
  return tuple(min(255, int(q * 0.45 + 150)) for q in base) if fire else base
FR = [json.load(open(f'out/frames-{a}-s1.json'))[::2] for a, _ in P]; nf = min(len(f) for f in FR)
EXT = [max(0.3, max(max(abs(c[0]), abs(c[1])) for fr in Fs for c in fr[1]) / 1e4) for Fs in FR]
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-units-of-units.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(nf)) + [nf - 1] * 60:
  im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C488 units of units · seed 1 · step {FR[0][f][0]}', fill=(235, 235, 235), font=Fb)
  d.text((10, 34), 'top: colour = group (slow beat), pale flashes = the fast beat\'s waves inside each unit · bottom: kind (reds = units at a group\'s centre, blues = outer units)', fill=(190, 190, 190), font=F)
  for n, (a, lab) in enumerate(P):
    fr = FR[n][f][1]; sc = (W / 2 - 14) / EXT[n]; r = max(1.5, 0.017 * sc)
    for row in (0, 1):
      ox, oy = n * W, 64 + row * W; d.rectangle([ox, oy, ox + W - 1, oy + W - 1], outline=(40, 40, 50))
      if row == 0: d.text((ox + 6, oy + 5), f'{lab} · {len(fr)} cells', fill=(220, 220, 220), font=F)
      for c in fr:
        X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + W / 2 + 8 - c[1] / 1e4 * sc
        d.ellipse([X - r, Y - r, X + r, Y + r], fill=grp(c[5], a, c[3]) if row == 0 else KC[c[4]])
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-units-of-units.part.mp4', 'video-units-of-units.mp4'); print('ok')
