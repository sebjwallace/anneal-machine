# C355 · sheet.png: the end of each genome (5 × 2), by kind with a dot at each front (hollow = still moving); strips.png: snapshots at 100, 300, 700, 1,500 and the end. python3 render.py [genome ...]
import json, math, sys
from PIL import Image, ImageDraw
D = '/tmp/c355-pos'; GENS = ['halo', 'ring', 'cell', 'branch', 'random1', 'random2', 'random3', 'random4', 'random5', 'random6']
COL = [(235, 70, 60), (90, 210, 110), (90, 170, 250)]
def tile(P, label, S=300):
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); L = 0.011 * S; r = max(1.5, S / 200)
    for x, y, k, th, fz, ln in P:
        X, Y = x * S, 16 + y * S; dx, dy = math.cos(th) * L, math.sin(th) * L
        d.line((X - dx, Y - dy, X + dx, Y + dy), fill=COL[k], width=2 if S > 400 else 1)
        if fz: d.ellipse((X + dx - r / 2, Y + dy - r / 2, X + dx + r / 2, Y + dy + r / 2), fill=(255, 255, 255))
        else: d.ellipse((X - r, Y - r, X + r, Y + r), outline=COL[k])
    d.text((4, 2), label, fill=(230, 230, 230)); return im
S = 300; sh = Image.new('RGB', (5 * (S + 4), 2 * (S + 20)), (255, 255, 255)); st = Image.new('RGB', (5 * (S + 4), len(GENS) * (S + 20)), (255, 255, 255))
for i, g in enumerate(GENS):
    d0 = json.load(open(f'{D}/{g}.json'))
    sh.paste(tile(d0['end'], f'{g} · end (step {d0["steps"]})', S), ((i % 5) * (S + 4), (i // 5) * (S + 20)))
    for j, t in enumerate(['100', '300', '700', '1500', 'end']):
        P = d0['end'] if t == 'end' else d0['snaps'].get(t)
        if P is None: P = d0['end']; t = f'end ({d0["steps"]})'
        st.paste(tile(P, f'{g} · {t}', S), (j * (S + 4), i * (S + 20)))
sh.save('sheet.png'); st.save('strips.png')
for g in sys.argv[1:]: d0 = json.load(open(f'{D}/{g}.json')); tile(d0['end'], f'{g} · end', 800).save(f'large-{g}.png')
print('ok')
