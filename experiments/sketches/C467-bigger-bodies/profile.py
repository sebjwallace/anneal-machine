# C467 · Type-1 share by depth over time: disc in 8 rings from centre to rim; strip in 6 bands from midline to edge. python3 profile.py
import json, math
for a in ['relay-only-disc','both-disc','relay-only-strip','both-strip']:
  for s in (1,2):
    fr=json.load(open(f'out/frames-{a}-s{s}.json')); r=json.load(open(f'out/{a}-s{s}.json')); tr=r['track']
    print(f"{a} s{s}: type-1 count per 1000 steps {[x['type1'] for x in tr][1::2]}")
    print("   flips up/down per 1000", [(tr[i]['flipsUp']+tr[i+1]['flipsUp'], tr[i]['flipsDown']+tr[i+1]['flipsDown']) for i in range(0,len(tr)-1,2)][3:])
    for step in range(4000,12001,1000):
      f=min(fr,key=lambda q:abs(q[0]-step)); c=f[1]; N=len(c); mx=sum(q[0] for q in c)/N; my=sum(q[1] for q in c)/N
      if 'disc' in a: d=[math.hypot(q[0]-mx,q[1]-my) for q in c]; nb=8
      else: d=[abs(q[1]-my) for q in c]; nb=6
      R=max(d); bins=[[0,0] for _ in range(nb)]
      for q,dd in zip(c,d): b=bins[min(nb-1,int(dd/R*nb))]; b[0]+=q[2]; b[1]+=1
      print(f"   step {f[0]:5d} green share centre→edge:", ' '.join(f"{b[0]/b[1]:.2f}" if b[1] else ' -- ' for b in bins))
