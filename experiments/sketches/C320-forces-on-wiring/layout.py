# C320 Part 2 reading (added after the run, disclosed): each connectome drawn in its own geometry, a force layout of the undirected wiring
# (networkx spring_layout, fixed seed), nodes coloured by type. python3 layout.py
import json, numpy as np, networkx as nx
from PIL import Image, ImageDraw
D = '/tmp/c320-wiring'; COLS = [(240, 90, 80), (80, 170, 235), (245, 200, 70), (120, 210, 120)]
ARMS = ['length', 'coop', 'table', 'table-coop0.25', 'table-coop0.5', 'table-coop1', 'lopsided-coop0.5']
tiles = []
for arm in ARMS:
    d = json.load(open(f'{D}/{arm}-s1.json')); k = d['k']; t = d['type']; o = np.array(d['outs']).reshape(-1, k); N = len(t)
    G = nx.Graph(); G.add_nodes_from(range(N)); G.add_edges_from((i, int(j)) for i in range(N) for j in o[i])
    pos = nx.spring_layout(G, seed=1, iterations=200); P = np.array([pos[i] for i in range(N)])
    P = (P - P.min(0)) / (P.max(0) - P.min(0) + 1e-9); S = 420
    im = Image.new('RGB', (S, S + 20), (14, 14, 20)); dr = ImageDraw.Draw(im)
    for (a, b) in G.edges():
        dr.line((P[a, 0] * (S - 20) + 10, P[a, 1] * (S - 20) + 30, P[b, 0] * (S - 20) + 10, P[b, 1] * (S - 20) + 30), fill=(60, 62, 75))
    for i in range(N):
        x, y = P[i, 0] * (S - 20) + 10, P[i, 1] * (S - 20) + 30; dr.ellipse((x - 1.8, y - 1.8, x + 1.8, y + 1.8), fill=COLS[t[i]])
    dr.text((6, 4), f'{arm} (seed 1)', fill=(230, 230, 230)); tiles.append(im)
im = Image.new('RGB', (4 * 424, 2 * 444), (255, 255, 255))
for n, tl in enumerate(tiles): im.paste(tl, ((n % 4) * 424, (n // 4) * 444))
im.save('layouts.png')
