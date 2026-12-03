# C364 · sheet (rows: Part A at L 0.075, Part B coupled, Part B control; columns: seeds 1 to 4): A particles (u > 0.5) large and red, B small and blue, undecided grey. python3 render.py
import json
from PIL import Image, ImageDraw
D = '/tmp/c364-pos'
def tile(tag, s, S=300):
    P = json.load(open(f'{D}/{tag}-s{s}.json')); im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    for x, y, u in sorted(P, key=lambda q: q[2]):
        X, Y = x * S, 16 + y * S
        if u > 0.5: r = S / 110; c = (240, 80, 70)
        elif u < 0.2: r = S / 230; c = (80, 140, 240)
        else: r = S / 170; c = (170, 170, 170)
        d.ellipse((X - r, Y - r, X + r, Y + r), fill=c)
    d.text((4, 2), f'{tag} · seed {s}', fill=(230, 230, 230)); return im
S = 300; rows = ['A-L0.075', 'B-coupled', 'B-control']; im = Image.new('RGB', (4 * (S + 4), 3 * (S + 20)), (255, 255, 255))
for i, t in enumerate(rows):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(t, s, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for t in rows: tile(t, 1, 800).save(f'large-{t}-s1.png')
print('ok')
