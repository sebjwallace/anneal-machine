# C462 · Video (15 fps, one frame per 40 steps): all 16 motifs (seed 1), 4 x 4; matrix grey-blue, nodes orange; the stretch happens at step 3,000.
# python3 video.py <name>  (uses whatever out/frames-* hold: Part 2's random start unless rerun)
import json, sys, glob, subprocess, os
from PIL import Image, ImageDraw, ImageFont
name = sys.argv[1]
arms = sorted(f.split('/')[-1][:-8] for f in glob.glob('out/*-s1.json') if 'frames-' not in f)
FR = {a: json.load(open(f'out/frames-{a}-s1.json')) for a in arms}; KD = {a: json.load(open(f'out/{a}-s1.json'))['kind'] for a in arms}
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 12); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16); W = 260; sc = W / 1.1; TW, TH = 4 * W, 4 * W + 34
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
nf = min(len(v) for v in FR.values())
for f in list(range(0, nf, 4)) + [nf - 1] * 30:
  t = FR[arms[0]][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 8), f"C462 force motifs · step {t}" + (" · stretched at 3,000" if t >= 3000 else ""), fill=(235, 235, 235), font=Fb)
  for k, a in enumerate(arms):
    cells = FR[a][f][1]; N = len(cells); mx = sum(c[0] for c in cells) / N / 1e4; my = sum(c[1] for c in cells) / N / 1e4; ox, oy = (k % 4) * W, 34 + (k // 4) * W
    d.rectangle([ox, oy, ox + W - 1, oy + W - 1], outline=(40, 40, 50)); d.text((ox + 5, oy + 4), a, fill=(220, 220, 220), font=F)
    for c, kk in sorted(zip(cells, KD[a]), key=lambda q: q[1]):
      X = ox + W / 2 + (c[0] / 1e4 - mx) * sc; Y = oy + W / 2 + 8 + (c[1] / 1e4 - my) * sc; r = 3.0 if kk else 2.7
      d.ellipse([X - r, Y - r, X + r, Y + r], fill=(255, 150, 60) if kk else (120, 150, 200))
  p.stdin.write(im.tobytes())
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
