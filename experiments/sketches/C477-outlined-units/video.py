# C477 · Video (15 fps, one frame per 80 steps, 20,000 steps), spread 1%, seed 1: mark only, border cells let go, border cells pull together.
# Cells dimly coloured by their unit (the heartbeat they fire for), brighter with charge (so the waves show); border cells (type 1) white.
import json, colorsys, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
P = [('mark', 'mark only'), ('let-go', 'border cells let go'), ('tighten', 'border cells pull together')]; W = H = 380; TW, TH = 3 * W, 60 + H
def colour(s, b):
  if s < 0: return (40, 40, 40)
  h = (s * 0.61803) % 1; r, g, bb = colorsys.hsv_to_rgb(h, 0.6, 0.9); m = 0.35 + 0.55 * b; return (int(r * 255 * m), int(g * 255 * m), int(bb * 255 * m))
FR = [json.load(open(f'out/frames-{a}-spread0.01-s1.json')) for a, _ in P]; nf = min(len(f) for f in FR)
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-outlined-units.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  k = FR[0][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C477 outlined units · spread 1% · seed 1 · step {k}', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'cells coloured by their unit (the heartbeat they fire for), brighter with charge; white = border cells', fill=(190, 190, 190), font=F)
  for n, (_, lab) in enumerate(P):
    ox, oy = n * W, 60; sc = (W - 40) / 1.0; rr = 0.018 * sc; d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), lab, fill=(220, 220, 220), font=F)
    for c in FR[n][f][1]:
      X = ox + W / 2 + c[0] / 1e4 * sc; Y = oy + H / 2 + 8 - c[1] / 1e4 * sc; d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(245, 245, 245) if c[2] else colour(c[3], c[4] / 100))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-outlined-units.part.mp4', 'video-outlined-units.mp4'); print('ok')
