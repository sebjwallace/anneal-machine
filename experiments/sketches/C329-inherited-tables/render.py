# C329 · final populations coloured by founder lineage, every run. python3 render.py
import json, numpy as np, colorsys
from PIL import Image, ImageDraw
D = '/tmp/c329-frames'; S = 300
im = Image.new('RGB', (4 * (S + 4), 2 * (S + 20)), (255, 255, 255))
for i, mut in enumerate(['0.05', '0']):
    for j, s in enumerate([1, 2, 3, 4]):
        P = json.load(open(f'{D}/mut{mut}-s{s}-final.json')); xs = [p[0] for p in P] or [0.5]; ys = [p[1] for p in P] or [0.5]
        cx, cy = np.mean(xs), np.mean(ys); span = max(0.6, 1.1 * max(max(xs) - min(xs), max(ys) - min(ys)))
        t = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(t)
        lines = sorted(set(p[3] for p in P)); col = {l: tuple(int(255 * c) for c in colorsys.hsv_to_rgb((k * 0.618) % 1, 0.75, 1)) for k, l in enumerate(lines)}
        for x, y, k, l in P:
            X, Y = (x - cx) / span * S + S / 2, 16 + (y - cy) / span * S + S / 2; d.ellipse((X - 1.4, Y - 1.4, X + 1.4, Y + 1.4), fill=col[l])
        d.text((4, 2), f'mutation {mut} seed {s} · {len(P)} · {len(lines)} lineages', fill=(230, 230, 230)); im.paste(t, (j * (S + 4), i * (S + 20)))
im.save('finals-by-lineage.png'); print('ok')
