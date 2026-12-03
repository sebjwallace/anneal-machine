# C304: damage sizes by doubling bin, grown wiring against long links removed, one panel per wiring (made after the runs, from saved results)
import json, matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
arms=[('target-r8','fixed target, reach 8'),('target-r16','fixed target, reach 16'),('target-r32','fixed target, reach 32'),('target-r16-noprune','fixed target, reach 16, no pruning'),
      ('e-low-r8','energy, low supply, reach 8'),('e-mid-r8','energy, middle supply, reach 8'),('e-high-r8','energy, high supply, reach 8'),('e-mid-r16','energy, middle supply, reach 16')]
labels=['0','1','2','4','8','16','32','64','128','256','512','1k']
fig,axes=plt.subplots(2,4,figsize=(16,7),sharey=True)
for ax,(a,t) in zip(axes.flat,arms):
    r=json.load(open(f'results-{a}.json')); g=r['withLinks']['bins'][:12]; b=r['bare']['bins'][:12]; x=range(12)
    ax.bar([i-0.2 for i in x],g,width=0.38,color='#257de0',label='grown wiring')
    ax.bar([i+0.2 for i in x],b,width=0.38,color='#f47230',label='long links removed')
    ax.set_title(t,fontsize=11,color='#333'); ax.set_xticks(list(x)); ax.set_xticklabels(labels,fontsize=8,color='#555')
    for s in ['top','right']: ax.spines[s].set_visible(False)
    ax.spines['left'].set_color('#bbb'); ax.spines['bottom'].set_color('#bbb'); ax.tick_params(colors='#777'); ax.grid(axis='y',color='#eee'); ax.set_axisbelow(True)
for ax in axes[1]: ax.set_xlabel('cells changed by one nudge (bins start at)',fontsize=9,color='#555')
for ax in axes[:,0]: ax.set_ylabel('trials (of 64)',fontsize=9,color='#555')
h,l=axes[0,0].get_legend_handles_labels(); fig.legend(h,l,loc='upper center',ncol=2,frameon=False,fontsize=11)
fig.tight_layout(rect=[0,0,1,0.94]); fig.savefig('damage-all.png',dpi=110,facecolor='white')
