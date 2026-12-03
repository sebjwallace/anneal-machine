# C354 · sheet.png: the end of each genome (3 × 3), coloured by generation (founders large); strips.png: snapshots at steps 100, 300, 700, 1,500 and the end, one row per genome (hollow = still moving). python3 render.py [genome ...]
import json, sys
from PIL import Image, ImageDraw
D = '/tmp/c354-pos'; GENS = ['layered', 'clumping', 'shells', 'random1', 'random2', 'random3', 'random4', 'random5', 'random6']
COL = [(250, 200, 60), (235, 70, 60), (90, 170, 250)]; RAD = [5, 3, 2]
def tile(P, label, S=300):
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); k = S / 300
    for x, y, g, fz in sorted(P, key=lambda q: -q[2]):
        X, Y, r = x * S, 16 + y * S, max(1, RAD[g] * k)
        if fz: d.ellipse((X - r, Y - r, X + r, Y + r), fill=COL[g])
        else: d.ellipse((X - r, Y - r, X + r, Y + r), outline=COL[g])
    d.text((4, 2), label, fill=(230, 230, 230)); return im
S = 300; sh = Image.new('RGB', (3 * (S + 4), 3 * (S + 20)), (255, 255, 255)); st = Image.new('RGB', (5 * (S + 4), len(GENS) * (S + 20)), (255, 255, 255))
for i, g in enumerate(GENS):
    d0 = json.load(open(f'{D}/{g}.json'))
    sh.paste(tile(d0['end'], f'{g} · end (step {d0["steps"]})', S), ((i % 3) * (S + 4), (i // 3) * (S + 20)))
    for j, t in enumerate(['100', '300', '700', '1500', 'end']):
        P = d0['end'] if t == 'end' else d0['snaps'].get(t)
        if P is None: P = d0['end']; t = f'end ({d0["steps"]})'
        st.paste(tile(P, f'{g} · {t}', S), (j * (S + 4), i * (S + 20)))
sh.save('sheet.png'); st.save('strips.png')
for g in sys.argv[1:]: d0 = json.load(open(f'{D}/{g}.json')); tile(d0['end'], f'{g} · end', 800).save(f'large-{g}.png')
print('ok')
