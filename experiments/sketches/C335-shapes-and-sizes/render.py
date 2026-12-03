# C335 · per shape, rows = side 0.03, 0.05, 0.08 and columns = seeds, at core 10 (C334's run.js wrote the states to /tmp/c334-pos). python3 render.py
import sys; sys.path.insert(0, '../C334-a-body-for-each-shape')
from inside import tile, load, inside_share
from PIL import Image
S = 300; names = {2: 'sticks', 3: 'triangles', 4: 'squares', 5: 'pentagons'}; lines = []
for n in [2, 3, 4, 5]:
    im = Image.new('RGB', (4 * (S + 4), 3 * (S + 20)), (255, 255, 255))
    for i, side in enumerate(['0.03', '0.05', '0.08']):
        for j, s in enumerate([1, 2, 3, 4]): im.paste(tile('10', side, n, s, S), (j * (S + 4), i * (S + 20)))
        lines.append(f'{names[n]} side {side}: inside overlap ' + ' · '.join(f'{inside_share(*load("10", side, n, s)[:2], float(side)):.2f}' for s in [1, 2, 3, 4]))
    im.save(f'sheet-{names[n]}.png')
open('out-inside.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
