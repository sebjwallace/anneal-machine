# Try: each texture inside the frozen body (left, parents dimmed) and in a square of the same area (right). python3 render.py
import json, math
from PIL import Image, ImageDraw
D = '/tmp/try-tex'; L1 = json.load(open('/tmp/c366-pos/level1.json')); COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
TC = {'spots': (230, 140, 255), 'rings': (120, 240, 230), 'filaments': (255, 200, 90), 'salt-pepper': None}
def tile(t, w, S=420, W=0.24):
    d0 = json.load(open(f'{D}/{t}-{w}.json')); bx, by = d0['bx'], d0['by']; im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    pos = lambda x, y: ((((x - bx + 0.5) % 1 - 0.5) / W + 0.5) * S, 16 + (((y - by + 0.5) % 1 - 0.5) / W + 0.5) * S)
    if w == 'body':
        for x, y, k in L1: X, Y = pos(x, y); r = S / 300; d.ellipse((X - r, Y - r, X + r, Y + r), fill=tuple(int(q * 0.28) for q in COLS[k]))
    else:
        h = d0['side'] / 2 / W * S; d.rectangle((S / 2 - h, 16 + S / 2 - h, S / 2 + h, 16 + S / 2 + h), outline=(70, 70, 80))
    for x, y, th, u in d0['p']:
        X, Y = pos(x, y)
        if t in ('rings', 'filaments'): L = S / 140; d.line((X - math.cos(th) * L, Y - math.sin(th) * L, X + math.cos(th) * L, Y + math.sin(th) * L), fill=TC[t], width=2)
        elif t == 'salt-pepper': r = S / 130 if u > 0.5 else S / 260; d.ellipse((X - r, Y - r, X + r, Y + r), fill=(240, 80, 70) if u > 0.5 else (90, 150, 240))
        else: r = S / 220; d.ellipse((X - r, Y - r, X + r, Y + r), fill=TC[t])
    d.text((4, 2), f'{t} · {"inside the body" if w == "body" else "square, same area"}', fill=(230, 230, 230)); return im
S = 420; T = ['spots', 'rings', 'filaments', 'salt-pepper']; im = Image.new('RGB', (2 * (S + 4), len(T) * (S + 20)), (255, 255, 255))
for i, t in enumerate(T):
    for j, w in enumerate(['body', 'square']): im.paste(tile(t, w, S), (j * (S + 4), i * (S + 20)))
im.save('texture-in-body.png'); print('ok')
