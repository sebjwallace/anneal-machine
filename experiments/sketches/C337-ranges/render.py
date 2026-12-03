# C337 · every run's settled state (rows: one range, ranges per pair, short together / long apart; columns: seeds). python3 render.py
import json
from PIL import Image, ImageDraw
D = '/tmp/c337-pos'; COLS = [(235, 70, 60), (60, 150, 240), (250, 200, 60), (90, 210, 110)]
names = {'one': 'one range', 'pairs': 'ranges per pair', 'reference': 'short together, long apart'}
def tile(arm, s, S=300):
    P = json.load(open(f'{D}/{arm}-s{s}.json')); im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); r = max(1.3, S / 320)
    for x, y, k in P: X, Y = x * S, 16 + y * S; d.ellipse((X - r, Y - r, X + r, Y + r), fill=COLS[k])
    d.text((4, 2), f'{names[arm]} · seed {s}', fill=(230, 230, 230)); return im
S = 300; im = Image.new('RGB', (4 * (S + 4), 3 * (S + 20)), (255, 255, 255))
for i, arm in enumerate(['one', 'pairs', 'reference']):
    for j, s in enumerate([1, 2, 3, 4]): im.paste(tile(arm, s, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for arm, s in [('pairs', 1), ('pairs', 3), ('reference', 1)]: tile(arm, s, 800).save(f'large-{arm}-s{s}.png')
print('ok')
