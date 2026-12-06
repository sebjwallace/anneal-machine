# C479 · Video, seed 1, steps 2,000 to 3,500 (one frame per 3 steps, 30 fps). Three panels: rim conducts fully (one tissue);
# Part 1 rim at 0.5 (rim also charges at half: it never fires, modules are cut apart); Part 2 rim at 0.25 (rim keeps its charge and beats).
# Cells coloured by the module whose wave they last fired in, bright when firing; core cells ringed white; rim cells drawn smaller.
import json, colorsys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
P = [('out', 1, 'rim conducts fully'), ('part1/out', 0.5, 'Part 1 · rim at 0.5, silent'), ('out', 0.25, 'Part 2 · rim at 0.25, beating')]; W = H = 420; TW, TH = 3 * W, 64 + H
def colour(m, b):
  if m < 0: return (40, 40, 40)
  r, g, bb = colorsys.hsv_to_rgb((m * 0.61803) % 1, 0.65, 0.95); k = 0.18 + 0.82 * b; return (int(r * 255 * k), int(g * 255 * k), int(bb * 255 * k))
R = [json.load(open(f'{d}/c{c}-s1.json')) for d, c, _ in P]; FR = [json.load(open(f'{d}/frames-c{c}-s1.json')) for d, c, _ in P]; nf = min(len(f) for f in FR)
xs = [c[0] for c in R[0]['cells']]; ys = [c[1] for c in R[0]['cells']]; cx, cy = (min(xs) + max(xs)) / 2, (min(ys) + max(ys)) / 2; sc = (W - 30) / max(max(xs) - min(xs), max(ys) - min(ys))
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '30', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-modules-keep-their-beat.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(nf)) + [nf - 1] * 45:
  im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C479 do modules keep their own beat? · C375 module tissue, seed 1 · step {FR[0][f][0]}', fill=(235, 235, 235), font=Fb)
  d.text((10, 34), "colour = the module whose wave a cell last fired in; bright = firing; white rings = module cores; small dots = rim", fill=(190, 190, 190), font=F)
  for n, (_, _c, lab) in enumerate(P):
    ox, oy = n * W, 64; d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), lab, fill=(220, 220, 220), font=F)
    for i, (cell, st) in enumerate(zip(R[n]['cells'], FR[n][f][1])):
      X = ox + W / 2 + (cell[0] - cx) * sc; Y = oy + H / 2 + 8 - (cell[1] - cy) * sc; rr = 2.2 if cell[2] == 2 else 3.4
      d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=colour(st[1], st[0] / 100), outline=(235, 235, 235) if cell[2] == 0 else None)
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-modules-keep-their-beat.part.mp4', 'video-modules-keep-their-beat.mp4'); print('ok')
