# Reading added after looking at the pictures (not in the hypothesis): arrivals per unit (in-degree), share of arrivals at the top two units, units that receive none.
import json, collections
for s in (1, 2):
  for L in (3, 8):
    r = json.load(open(f'out/s{s}-L{L}.json')); c = collections.Counter(t['target'] for t in r['tipsOut'] if t['target'] >= 0)
    ind = sorted(c.values(), reverse=True); tot = sum(ind)
    print(f"tissue {s} reach {L}: units {r['units']} · top in-degrees {ind[:3]} · arrivals at top two {round((ind[0] + ind[1]) / tot, 2)} · units receiving none {r['units'] - len(c)}")
