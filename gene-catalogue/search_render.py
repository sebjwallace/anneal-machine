# Ranked thumbnail sheet for the small search: the best materials and the best objects, box start 1 and the disc for each.
import json, glob, sys
from PIL import Image, ImageDraw, ImageFont
COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110), (190, 110, 230)]
res = sum((json.load(open(f)) for f in sorted(glob.glob('search/results-*.json'))), [])
mats = sorted([r for r in res if r['type'] == 'material'], key=lambda r: -r['overall'])[:8]
objs = sorted([r for r in res if r['type'] == 'object'], key=lambda r: -r['overall'])[:4]
S, PAD, LAB = 300, 14, 46
try: F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15)
except Exception: F = ImageFont.load_default()
def panel(run):
  im = Image.new('RGB', (S, S), (18, 18, 22)); d = ImageDraw.Draw(im)
  if run['world'] == 'disc':
    R = run['R']; f = lambda v: (v + R) / (2 * R) * (S - 8) + 4; d.ellipse([4, 4, S - 4, S - 4], outline=(70, 70, 80))
  else: f = lambda v: v * (S - 8) + 4
  for x, y, k, th, u in run['p']: X, Y = f(x), f(y); d.ellipse([X - 3, Y - 3, X + 3, Y + 3], fill=COLS[k % 5])
  return im
def row(rs, title):
  cols = 4; W = cols * (2 * S + PAD) + PAD; rows = (len(rs) + cols - 1) // cols
  im = Image.new('RGB', (W, 40 + rows * (S + LAB + PAD)), (10, 10, 12)); d = ImageDraw.Draw(im); d.text((PAD, 10), title, fill=(230, 230, 230), font=F)
  for i, r in enumerate(rs):
    runs = json.load(open(f"search/runs/{r['name']}.json")); cx, cy = PAD + (i % cols) * (2 * S + PAD), 40 + (i // cols) * (S + LAB + PAD)
    im.paste(panel(runs[0]), (cx, cy)); im.paste(panel(runs[2]), (cx + S, cy))
    d.text((cx, cy + S + 4), f"{r['name']} · {r['kinds']} kinds · structure {r['structure']} ({r['structureKind']})", fill=(220, 220, 220), font=F)
    d.text((cx, cy + S + 23), f"repeat {r['repeatability']} · compose {r['composability']} · settled {r['settled']}/3", fill=(160, 160, 170), font=F)
  return im
row(mats, 'Search sample · best 8 materials (hard-edged, oriented family) · box start 1 | disc').save('search/materials.png')
row(objs, 'Search sample · best 4 objects (smooth ladder family) · box start 1 | disc').save('search/objects.png')
print('mats', [r['name'] for r in mats]); print('objs', [r['name'] for r in objs])
