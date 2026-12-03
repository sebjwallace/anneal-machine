# C363 · sheet (rows: graded, graded two, flag two; columns: tables 2, 4), zoomed on the body (window 0.34); the axis drawn from the centre towards the cap kind; graded coloured by signal A, flag two by kind. python3 render.py
import json
from PIL import Image, ImageDraw
D = '/tmp/c363-pos'; FLAG = [(240, 80, 70), (245, 245, 245), (250, 200, 60), (70, 130, 240)]
def heat(s): return (int(60 + 195 * s), int(80 + 120 * (1 - abs(2 * s - 1))), int(240 - 200 * s))
def tile(a, t, S=420, W=0.34):
    d0 = json.load(open(f'{D}/{a}-t{t}.json')); P, C = d0['parents'], d0['children']; bcx, bcy, ux, uy = d0['axis']
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im)
    def pos(x, y): dx, dy = (x - bcx + 0.5) % 1 - 0.5, (y - bcy + 0.5) % 1 - 0.5; return (dx / W + 0.5) * S, 16 + (dy / W + 0.5) * S, abs(dx) <= W / 2 and abs(dy) <= W / 2
    for x, y, k in P:
        X, Y, ok = pos(x, y)
        if ok: r = S / 220; d.ellipse((X - r, Y - r, X + r, Y + r), outline=(55, 55, 65))
    for x, y, rk, c, s, sb in C:
        X, Y, ok = pos(x, y)
        if ok: r = S / 190; d.ellipse((X - r, Y - r, X + r, Y + r), fill=FLAG[c] if a == 'flag2' else heat(s))
    X0, Y0 = S / 2, 16 + S / 2; L = 0.12 / W * S; d.line((X0, Y0, X0 + ux * L, Y0 + uy * L), fill=(255, 255, 255), width=2); d.ellipse((X0 + ux * L - 4, Y0 + uy * L - 4, X0 + ux * L + 4, Y0 + uy * L + 4), fill=(255, 255, 255))
    d.text((4, 2), f'{a} · table {t} · white line: axis towards the cap', fill=(230, 230, 230)); return im
S = 420; im = Image.new('RGB', (2 * (S + 4), 3 * (S + 20)), (255, 255, 255))
for i, a in enumerate(['graded', 'graded2', 'flag2']):
    for j, t in enumerate([2, 4]): im.paste(tile(a, t, S), (j * (S + 4), i * (S + 20)))
im.save('sheet.png')
for a in ['graded2', 'flag2']:
    for t in [2, 4]: tile(a, t, 800).save(f'large-{a}-t{t}.png')
print('ok')
