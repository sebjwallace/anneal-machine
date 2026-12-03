# C320 Part 2 reading (added after the run, disclosed): beads on strings. Graph of the finest Louvain communities (two linked if any connection joins them):
# share of communities with 1, 2, 3+ neighbouring communities, and the share of connections inside communities. python3 beads.py
import json, numpy as np, networkx as nx
from networkx.algorithms.community import louvain_partitions
ARMS = ['length', 'coop', 'table', 'table-coop0.25', 'table-coop0.5', 'table-coop1', 'lopsided-coop0.5']
lines = ['arm                seed  inside  community neighbours: 1 / 2 / 3-4 / 5+   median']
for arm in ARMS:
    for s in [1, 2, 3]:
        d = json.load(open(f'/tmp/c320-wiring/{arm}-s{s}.json')); k = d['k']; o = np.array(d['outs']).reshape(-1, k); N = len(d['type'])
        G = nx.Graph(); G.add_nodes_from(range(N)); G.add_edges_from((i, int(j)) for i in range(N) for j in o[i])
        lab = np.zeros(N, int)
        for n, c in enumerate(next(iter(louvain_partitions(G, seed=1)))):
            for i in c: lab[i] = n
        inside = np.mean([lab[a] == lab[b] for a, b in G.edges()])
        H = nx.Graph(); H.add_nodes_from(set(lab)); H.add_edges_from((lab[a], lab[b]) for a, b in G.edges() if lab[a] != lab[b])
        deg = np.array([H.degree(n) for n in H.nodes()])
        f = lambda m: np.mean(m)
        lines.append(f"{arm.ljust(18)} {s}     {inside:.2f}    {f(deg == 1):.2f} / {f(deg == 2):.2f} / {f((deg >= 3) & (deg <= 4)):.2f} / {f(deg >= 5):.2f}          {np.median(deg):.0f}")
open('out-beads.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
