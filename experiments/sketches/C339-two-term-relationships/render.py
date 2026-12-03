# C339 · every run's settled state (rows: outer–outer short pull o 0, 0.3, 0.6, 1, with long push −0.5; columns: seeds). Core red, middle blue, outer yellow. python3 render.py
import json
from PIL import Image, ImageDraw
D = '/tmp/c339-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60)]
def tile(s, sd, S=300):
    P = json.load(open(f'{D}/o{s}-seed{sd}.json')); im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); r = max(1.3, S / 320)
    for k in [2, 1, 0]:
        for x, y, kk in P:
            if kk == k: X, Y = x * S, 16 + y * S; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[kk])
    d.text((4, 2), f'outer short pull {s}, long push −0.5 · seed {sd}', fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (4 * (S + 4), 4 * (S + 20)), (255, 255, 255))
for i, s in enumerate(['0', '0.3', '0.6', '1']):
    for j, sd in enumerate([1, 2, 3, 4]): im.paste(tile(s, sd, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for s, sd in [('0.6', 1), ('1', 1)]: tile(s, sd, 800).save(f'large-o{s}-seed{sd}.png')
print('ok')
