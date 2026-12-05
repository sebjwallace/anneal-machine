# C460 (from C459) · Where the bend is: turning (degrees) between successive stretches of the strip's midline (11 stretches by column, as the total turn), last frame; and the orange layer's width (rows deep, as the spread across the local direction). python3 analyse-bend.py
import json, math
for a in ['top-set-100', 'top-set-90', 'top-set-80', 'top-set-70', 'top-set-60']:
  fr = json.load(open(f'out/frames-{a}-s1.json')); r = json.load(open(f'out/{a}-s1.json')); kd = r['kind']; cells = fr[-1][1]; N = len(cells)
  xs0 = [c[0] for c in fr[0][1]]; lo, hi = min(xs0), max(xs0); SEG = 11
  seg = [min(SEG - 1, int((xs0[i] - lo) / (hi - lo + 1e-9) * SEG)) for i in range(N)]
  cx = [0] * SEG; cy = [0] * SEG; n = [0] * SEG
  for i in range(N): cx[seg[i]] += cells[i][0] / 1e4; cy[seg[i]] += cells[i][1] / 1e4; n[seg[i]] += 1
  cx = [cx[g] / n[g] for g in range(SEG)]; cy = [cy[g] / n[g] for g in range(SEG)]
  ang = [math.atan2(cy[g] - cy[g - 1], cx[g] - cx[g - 1]) for g in range(1, SEG)]
  tu = [round(math.degrees((ang[g] - ang[g - 1] + math.pi) % (2 * math.pi) - math.pi)) for g in range(1, len(ang))]
  print(a, 'turn between stretches:', tu)
