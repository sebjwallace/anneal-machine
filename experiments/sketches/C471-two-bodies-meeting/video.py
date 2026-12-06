# C471 · Video (15 fps, one frame per 40 steps, 20,000 steps), seed 1, Part 2 (blocks face to face). Panels: same beat, close beat, far beat, far beat with fixed grip, far beat with strong waves across.
# A blue, B orange, brighter with charge; white = heartbeat (firing on its own); a green ring = a cell's grip on the other body above one half.
import json, subprocess, os
from PIL import Image, ImageDraw, ImageFont
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
P = [('same', 'same beat'), ('close', 'close beat (B 5% faster)'), ('far', 'far beat (B 30% faster)'), ('far-fixed', 'far beat, fixed grip (control)'), ('far-strong', 'far beat, strong waves across')]
W, H = 400, 300; TW, TH = 3 * W, 60 + 2 * H; sc = W / 0.95
FR = [json.load(open(f'out/frames-{a}-s1.json')) for a, _ in P]; nf = min(len(f) for f in FR); BASE = [(70, 130, 255), (255, 150, 50)]
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', 'video-two-bodies-meeting.part.mp4'], stdin=subprocess.PIPE)
for f in list(range(0, nf, 2)) + [nf - 1] * 30:
  k = FR[0][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f'C471 two bodies meeting · seed 1 · step {k}', fill=(235, 235, 235), font=Fb); d.text((10, 32), 'A blue, B orange (brighter = more charged); white = heartbeat; green ring = holding on to the other body', fill=(190, 190, 190), font=F)
  for n, (a, lab) in enumerate(P):
    ox, oy = (n % 3) * W, 60 + (n // 3) * H; cells = FR[n][f][1]; mx = sum(q[0] for q in cells) / len(cells) / 1e4; my = sum(q[1] for q in cells) / len(cells) / 1e4
    d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50)); d.text((ox + 6, oy + 5), lab, fill=(220, 220, 220), font=F); rr = 0.0175 * sc
    for q in cells:
      X = ox + W / 2 + (q[0] / 1e4 - mx) * sc; Y = oy + H / 2 + 8 - (q[1] / 1e4 - my) * sc; b = 0.35 + 0.65 * q[3] / 100
      d.ellipse([X - rr, Y - rr, X + rr, Y + rr], fill=(255, 255, 255) if q[4] else tuple(int(c * b) for c in BASE[q[2]]), outline=(80, 240, 110) if q[5] > 50 else None, width=2)
  ox, oy = 2 * W, 60 + H; d.rectangle([ox, oy, ox + W - 1, oy + H - 1], outline=(40, 40, 50))
  for i, line in enumerate(['Each body beats from its own heartbeats.', 'Waves cross the face weakly (0.1),', 'or strongly (0.3) in the last panel.', '', 'A cell holds on to the other body only', 'while their beats arrive together', '(in step within 6 steps).', '', 'B beats faster in the far and close', 'panels; the same beat in the first.']): d.text((ox + 14, oy + 20 + 22 * i), line, fill=(200, 200, 200), font=F)
  p.stdin.write(im.tobytes())
  if f == nf - 1: im.save('still-end.png')
  if k == 2000: im.save('still-step2000.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace('video-two-bodies-meeting.part.mp4', 'video-two-bodies-meeting.mp4'); print('ok')
