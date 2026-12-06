# C462 · Range profiles: the force between two cells against their distance, for each kind pair, from the gene's pair terms (positive pulls together, negative pushes
# apart); personal space drawn grey (the same for every pair). python3 ranges.py
import json
import numpy as np
import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
arms = ['A-uniform', 'E-near-pull-far-push-R15', 'E-near-pull-far-push-R25', 'F-near-and-far-pull', 'B-node-net-k2-R25', 'G-sorted-net', 'K-matrix-spacing-node-pull', 'D-node-spacing']
tri = lambda d, lo, hi, a: np.where((d > lo) & (d < hi), a * (1 - np.abs(2 * (d - lo) / (hi - lo) - 1)), 0.0)
d = np.linspace(0.001, 0.32, 800); ps = np.where(d < 0.035, -5 * (1 - d / 0.035), 0)
fig, axs = plt.subplots(4, 2, figsize=(9, 12), facecolor='#0b0b10')
for ax, a in zip(axs.flat, arms):
  g = json.load(open(f'genes/{a}.json')); T = {}
  for p in g['pairs']: T[tuple(p['of'])] = p['terms']
  ax.set_facecolor('#0b0b10'); ax.axhline(0, color='#555', lw=0.8); ax.fill_between(d, 0, np.maximum(ps, -0.3), color='#555', alpha=0.5, label='personal space (push)')
  for key, lab, col in (((0, 0), 'matrix with matrix', '#9ab4e0'), ((1, 1), 'node with node', '#ffa040'), ((0, 1), 'matrix with node', '#7fd08a')):
    F = sum(tri(d, t['lo'], t['hi'], t['a']) for t in T[key]); ax.plot(d, F, color=col, lw=2, label=lab)
  ax.set_ylim(-0.12, 0.3); ax.set_xlim(0, 0.32); ax.set_title(a, color='w', fontsize=10); ax.tick_params(colors='#aaa', labelsize=8)
  for s in ax.spines.values(): s.set_color('#444')
  ax.set_xlabel('distance (one cell is about 0.037)', color='#aaa', fontsize=8); ax.set_ylabel('pull (+) / push (−)', color='#aaa', fontsize=8)
axs.flat[0].legend(fontsize=7, facecolor='#1a1a22', labelcolor='w', edgecolor='#444')
fig.suptitle('C462 · force against distance for each pair of kinds', color='w'); fig.tight_layout(); fig.savefig('still-ranges.png', dpi=110, facecolor=fig.get_facecolor())
