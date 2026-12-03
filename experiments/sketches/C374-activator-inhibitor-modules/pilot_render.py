# picture of the pilot: activator level per cell (dark low, bright high), one panel per inhibitor diffusion rate
import json, math, sys
from PIL import Image, ImageDraw, ImageFont
c = json.load(open('../C373-repeated-modules/part3/out/control-s1.json'))['cells']; P = json.load(open(sys.argv[1] if len(sys.argv) > 1 else 'pilot.json'))
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 16); w = lambda d: d - round(d); T = 2*math.pi
cx = math.atan2(sum(math.sin(T*p[0]) for p in c), sum(math.cos(T*p[0]) for p in c))/T; cy = math.atan2(sum(math.sin(T*p[1]) for p in c), sum(math.cos(T*p[1]) for p in c))/T
ext = max(max(abs(w(p[0]-cx)), abs(w(p[1]-cy))) for p in c) + 0.02; keys = [k for k in P if k != 'sp']; S = 520
im = Image.new('RGB', (S*len(keys), S+30), (10, 10, 12)); d = ImageDraw.Draw(im)
for n, k in enumerate(keys):
  a = P[k]; mx = max(a); pr = S/(2*ext)*0.0035
  for p, v in zip(c, a):
    X, Y = (w(p[0]-cx)+ext)/(2*ext)*S + n*S, (w(p[1]-cy)+ext)/(2*ext)*S + 30; t = v/mx
    d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=(int(40+215*t), int(40+150*t*t), int(70*(1-t)+30)))
  d.text((n*S+8, 6), f'{k}', fill=(230, 230, 230), font=F)
out = sys.argv[2] if len(sys.argv) > 2 else 'pilot.png'; im.save(out); print('ok', out)
