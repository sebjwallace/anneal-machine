# C462 · Summary table of the sweep (both seeds). python3 table.py
import json, glob
for f in sorted(g for g in glob.glob('out/*-s1.json') if 'frames-' not in g):
  a = json.load(open(f)); b = json.load(open(f.replace('-s1.json', '-s2.json'))); S, T, S2, T2 = a['settled'], a['stretch'], b['settled'], b['stretch']; nd = S['nodes'] or {}; nd2 = S2['nodes'] or {}
  print(f"{a['arm']:28s} pieces {S['pieces']},{S2['pieces']} · w/h {S['wOverH']:.2f} · size {S['size']:.2f} · packing {S['packing']:.1f} · node nearest {nd.get('nearest')} (cv {nd.get('nearestCV')}) · node-with-node {nd.get('nodeNeighbourShare')},{nd2.get('nodeNeighbourShare')} · flow {S['turnover1000']},{S2['turnover1000']} · move {S['move'][-1]} | kept {T['kept']},{T2['kept']} · rearranged {T['turnoverAfter']},{T2['turnoverAfter']} · pieces after {T['piecesEnd']},{T2['piecesEnd']}")
