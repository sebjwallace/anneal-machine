# C462 · Builds the sweep's genes. Two kinds: matrix (0, most cells) and nodes (1, on a regular sub-lattice, every k-th cell in both directions, or every k-th row).
# Short strong attraction S(a): triangle from 0.035 to 0.07. Long weak term L(a, R): triangle from 0.035 to R (positive attracts, negative pushes). python3 make-genes.py
import json
SC = 0.25  # every strength below is scaled by this (at full scale the cohesion collapsed the packing: a first trial, disclosed)
S = lambda a: {'shape': 'tri', 'a': a * SC, 'lo': 0.035, 'hi': 0.07}
L = lambda a, R: {'shape': 'tri', 'a': a * SC, 'lo': 0.035, 'hi': R}
def gene(name, desc, MM, NN, MN, nodes):
  return {'name': name, 'from': f'C462: force motifs (no fibers). {desc}', 'kinds': 2, 'count': 300, 'personal': {'strength': 5, 'radius': 0.035}, 'steps': 5000,
          'pairs': [{'of': [0, 0], 'terms': MM}, {'of': [1, 1], 'terms': NN}, {'of': [0, 1], 'terms': MN}], 'nodes': nodes}
G = []
# A · reference: uniform short cohesion, nodes identical to matrix
G.append(gene('A-uniform', 'uniform short strong cohesion; nodes are the same as matrix', [S(1)], [S(1)], [S(1)], {'every': 3}))
# B · a node net: nodes also attract each other at a longer reach, weakly
for k in (2, 3):
  for R in (0.15, 0.25):
    G.append(gene(f'B-node-net-k{k}-R{int(R*100)}', f'uniform short cohesion; nodes (every {k}th) also attract each other weakly out to {R}', [S(1)], [S(1), L(0.15, R)], [S(1)], {'every': k}))
# C · nodes reach out to the matrix
G.append(gene('C-node-to-matrix', 'uniform short cohesion; nodes (every 3rd) attract matrix cells weakly out to 0.2', [S(1)], [S(1)], [S(1), L(0.05, 0.2)], {'every': 3}))
# D · nodes keep their distance
G.append(gene('D-node-spacing', 'uniform short cohesion; nodes (every 3rd) push each other weakly out to 0.25', [S(1)], [S(1), L(-0.15, 0.25)], [S(1)], {'every': 3}))
# E · two reaches everywhere: near together, far apart (the Turing idea)
for R in (0.15, 0.25):
  G.append(gene(f'E-near-pull-far-push-R{int(R*100)}', f'every pair: short strong cohesion plus a weak push out to {R}', [S(1), L(-0.03, R)], [S(1), L(-0.03, R)], [S(1), L(-0.03, R)], {'every': 3}))
# F · two reaches everywhere: near strong and far weak, both pulling
G.append(gene('F-near-and-far-pull', 'every pair: short strong cohesion plus a weak pull out to 0.2', [S(1), L(0.02, 0.2)], [S(1), L(0.02, 0.2)], [S(1), L(0.02, 0.2)], {'every': 3}))
# G · two classes stick to their own; half are nodes with a long weak pull to each other
G.append(gene('G-sorted-net', 'matrix and nodes stick to their own kind (1.0) more than to each other (0.2); nodes (every 2nd) also attract each other weakly out to 0.25', [S(1)], [S(1), L(0.1, 0.25)], [S(0.2)], {'every': 2}))
# H · a fluid matrix with a node skeleton
G.append(gene('H-fluid-matrix-skeleton', 'matrix weakly cohesive (0.3); nodes (every 3rd) hold matrix strongly (1.0) and attract each other weakly out to 0.25', [S(0.3)], [S(1), L(0.15, 0.25)], [S(1)], {'every': 3}))
# I · sticky points in a soft matrix
G.append(gene('I-sticky-points', 'matrix softly cohesive (0.5); nodes (every 3rd) hold their matrix neighbours strongly (1.5)', [S(0.5)], [S(0.5)], [S(1.5)], {'every': 3}))
# J · nodes in rows rather than spots
G.append(gene('J-rows-pull', 'uniform short cohesion; nodes in every 3rd row attract each other weakly out to 0.25', [S(1)], [S(1), L(0.15, 0.25)], [S(1)], {'rows': 3}))
G.append(gene('J-rows-push', 'uniform short cohesion; nodes in every 3rd row push each other weakly out to 0.25', [S(1)], [S(1), L(-0.15, 0.25)], [S(1)], {'rows': 3}))
# K · matrix spaces itself at mid range; nodes pull far
G.append(gene('K-matrix-spacing-node-pull', 'matrix: short cohesion plus a weak push out to 0.15; nodes (every 3rd) attract each other weakly out to 0.3', [S(1), L(-0.05, 0.15)], [S(1), L(0.15, 0.3)], [S(1)], {'every': 3}))
for g in G: json.dump(g, open(f"genes/{g['name']}.json", 'w'), indent=1)
print(len(G), 'genes')
