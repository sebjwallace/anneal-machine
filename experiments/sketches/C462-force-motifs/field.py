# C462 · Force-field videos: the pull and push a test cell would feel at every point, from the gene's own pair terms (personal space left out: it is always a short push).
# Colour: blue where a test cell would be pulled in (a well), red where it would be pushed away (a hill), black where it feels nothing. The field is the summed energy
# U(p) = sum over cells j of the gene's pair energies (triU, the engine's own) for the test cell's kind against j's kind, shown as tanh(U / U0).
# Left column: what a matrix cell feels; right column: what a node cell feels. Part 2 (random start), seed 1. python3 field.py <out name> <arm> <arm> <arm>
import json, sys, subprocess, os, math
import numpy as np
from PIL import Image, ImageDraw, ImageFont
name, arms = sys.argv[1], sys.argv[2:]
U0 = 0.004
def triU(d, lo, hi, a):
  L = hi - lo; u = np.clip((d - lo) / L, 0, None); v = np.where(u < 0.5, 0.5 - u * u, (1 - u) ** 2); return np.where(d >= hi, 0.0, -a * L * v)
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 13); Fb = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', 16)
W = 360; G = 120; span = 1.1; TW, TH = 2 * W, 60 + len(arms) * W
data = {}
for a in arms:
  g = json.load(open(f'genes/{a}.json')); T = {(0, 0): [], (1, 1): [], (0, 1): []}
  for p in g['pairs']: T[tuple(p['of'])] += p['terms']
  T[(1, 0)] = T[(0, 1)]
  data[a] = (T, json.load(open(f'out/frames-{a}-s1.json')), np.array(json.load(open(f'out/{a}-s1.json'))['kind']))
xs = (np.arange(G) + 0.5) / G * span - span / 2
GX, GY = np.meshgrid(xs, xs)
p = subprocess.Popen(['ffmpeg', '-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{TW}x{TH}', '-r', '15', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-pix_fmt', 'yuv420p', name + '.part.mp4'], stdin=subprocess.PIPE)
nf = min(len(v[1]) for v in data.values())
for f in list(range(0, nf, 5)) + [nf - 1] * 30:
  t = data[arms[0]][1][f][0]; im = Image.new('RGB', (TW, TH), (8, 8, 12)); d = ImageDraw.Draw(im)
  d.text((10, 6), f"C462 force fields · step {t}" + (" · stretched at 3,000" if t >= 3000 else ""), fill=(235, 235, 235), font=Fb)
  d.text((10, 30), "blue: pulled in · red: pushed away · left: a matrix cell's view · right: a node's view", fill=(190, 190, 190), font=F)
  for r, a in enumerate(arms):
    T, FR, kd = data[a]; cells = np.array(FR[f][1]) / 1e4; mx, my = cells.mean(0); cx, cy = cells[:, 0] - mx, cells[:, 1] - my
    D = np.hypot(GX[..., None] - cx, GY[..., None] - cy)
    for c, probe in enumerate((0, 1)):
      U = np.zeros((G, G))
      for k in (0, 1):
        Dk = D[..., kd == k]
        for term in T[(probe, k)]: U += triU(Dk, term['lo'], term['hi'], term['a']).sum(-1)
      v = np.tanh(U / U0); rgb = np.zeros((G, G, 3)); rgb[..., 0] = np.clip(v, 0, 1) * 235; rgb[..., 2] = np.clip(-v, 0, 1) * 235; rgb[..., 1] = np.clip(-v, 0, 1) * 90
      tile = Image.fromarray(rgb.astype(np.uint8)).resize((W, W), Image.BILINEAR); ox, oy = c * W, 60 + r * W; im.paste(tile, (ox, oy)); d = ImageDraw.Draw(im)
      sc = W / span
      for X, Y, kk in zip(cx, cy, kd):
        px, py = ox + W / 2 + X * sc, oy + W / 2 + Y * sc
        if ox <= px < ox + W and oy <= py < oy + W: d.ellipse([px - 1.8, py - 1.8, px + 1.8, py + 1.8], fill=(255, 170, 70) if kk else (230, 230, 235))
      d.rectangle([ox, oy, ox + W - 1, oy + W - 1], outline=(50, 50, 60)); d.text((ox + 6, oy + 5), f"{a} · {'matrix' if probe == 0 else 'node'} view", fill=(240, 240, 240), font=F)
  p.stdin.write(im.tobytes())
  if f == nf - 1: im.save(name + '-end.png')
p.stdin.close(); p.wait()
if p.returncode == 0: os.replace(name + '.part.mp4', name + '.mp4'); print('ok')
