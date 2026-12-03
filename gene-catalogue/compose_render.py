# Composition picture: the whole body (parents dimmed, children in normal colours), then one panel per region with only that region's children lit.
# Fit = share of a region's children whose nearest parent belongs to that region. python3 compose_render.py <name>...
import json, sys, math
from PIL import Image, ImageDraw, ImageFont
COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110), (190, 110, 230)]
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 18); f2 = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15)
w = lambda d: d - round(d)
for name in sys.argv[1:]:
  c = json.load(open(f'compositions/{name}.json')); L1 = c['level1']
  mx = math.atan2(sum(math.sin(2*math.pi*p[0]) for p in L1), sum(math.cos(2*math.pi*p[0]) for p in L1)) / (2*math.pi)
  my = math.atan2(sum(math.sin(2*math.pi*p[1]) for p in L1), sum(math.cos(2*math.pi*p[1]) for p in L1)) / (2*math.pi)
  # centre on the densest parent (stray groups would skew a mean), crop to the parents within 0.2 of it
  dens = lambda q: sum(math.hypot(w(q[0]-p[0]), w(q[1]-p[1])) < 0.06 for p in L1); ctr = max(L1, key=dens); mx, my = ctr[0], ctr[1]
  ext = max(max(abs(w(p[0]-mx)), abs(w(p[1]-my))) for p in L1 if math.hypot(w(p[0]-mx), w(p[1]-my)) < 0.2) + 0.035
  def fit(r):
    own = 0
    for p in r['p']:
      q = min(L1, key=lambda q: math.hypot(w(p[0]-q[0]), w(p[1]-q[1]))); own += q[2] == r['region']
    return own / len(r['p'])
  def draw(S, regions, dimall=False):
    im = Image.new('RGB', (S, S), (14, 14, 18)); d = ImageDraw.Draw(im); f = lambda x, y: ((w(x-mx)+ext)/(2*ext)*S, (w(y-my)+ext)/(2*ext)*S); pr = S/(2*ext)*0.0022
    for p in L1:
      X, Y = f(p[0], p[1]); col = tuple(int(v*0.28 + 30) for v in COLS[p[2] % 5]); d.ellipse([X-pr*2.2, Y-pr*2.2, X+pr*2.2, Y+pr*2.2], fill=col)
    for r in regions:
      for p in r['p']: X, Y = f(p[0], p[1]); d.ellipse([X-pr, Y-pr, X+pr, Y+pr], fill=COLS[p[2] % 5])
    return im
  R = c['regions']; S, s = 900, 450; cols = 2; H = 40 + S + 10 + ((len(R)+1)//2) * (s + 30)
  W = max(S, cols * s + 10); im = Image.new('RGB', (W, H), (10, 10, 12)); d = ImageDraw.Draw(im)
  d.text((10, 10), f"{name} · whole body · parents dimmed, children in their own colours", fill=(225, 225, 225), font=F); im.paste(draw(S, R), (0, 40))
  for i, r in enumerate(R):
    x0, y0 = (i % cols) * (s + 10), 40 + S + 10 + (i // cols) * (s + 30); im.paste(draw(s, [r]), (x0, y0 + 24))
    gname = r['gene'].split('/')[-1].replace('.json', ''); dimc = tuple(int(v*0.28 + 30) for v in COLS[r['region'] % 5])
    d.rectangle([x0, y0 + 4, x0 + 14, y0 + 18], fill=dimc); d.text((x0 + 20, y0 + 2), f"region {r['region']} · {gname} · fit {fit(r):.2f}", fill=(210, 210, 210), font=f2)
  im.save(f'compositions/{name}.png'); print(name, ' '.join(f"r{r['region']}:{fit(r):.2f}" for r in R))
