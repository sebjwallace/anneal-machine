# C321 · variety reading, films and stills from run.js's frames (default /tmp/c321-frames). python3 render.py
import os, json, numpy as np
from PIL import Image, ImageDraw
D = os.environ.get('FRAMES_DIR', '/tmp/c321-frames'); SIG = ['0', '0.008', '0.024', '0.064']
COLS = [(240, 90, 80), (80, 170, 235), (245, 200, 70), (120, 210, 120), (190, 120, 230), (240, 150, 200)]
R = json.load(open('results-mutual.json')) + json.load(open('results-lopsided.json'))
# variety: standardised window signatures (share, log count, log largest, log speed), mean pairwise distance of a run's late windows
sig = lambda w: [w['share'], np.log1p(w['count']), np.log1p(w['largest']), np.log(w['speed'] + 1e-9)]
allw = np.array([sig(w) for r in R for w in r['windows']]); mu, sd = allw.mean(0), allw.std(0) + 1e-9
lines = ['kind      seed σ       late/peak speed  in clusters  clusters  largest  variety  table moved (mean |late − start|)']
for r in R:
    L = np.array([(np.array(sig(w)) - mu) / sd for w in r['windows'] if w['t'] > 2500])
    var = float(np.mean([np.linalg.norm(a - b) for i, a in enumerate(L) for b in L[i + 1:]]))
    moved = float(np.mean(np.abs(np.array(r['tables'][-1]) - np.array(r['M0']))))
    r['variety'] = var
    lines.append(f"{r['kind'].ljust(9)} {r['seed']}    {str(r['sigma']).ljust(6)}  {r['ratio']:.4f}           {r['share']:.2f}         {r['count']:5.1f}    {r['largest']:5.0f}    {var:.2f}     {moved:.2f}")
open('out-variety.txt', 'w').write('\n'.join(lines) + '\n'); print('\n'.join(lines))
def load(label):
    m = json.load(open(f'{D}/{label}.json')); f = np.fromfile(f'{D}/{label}.bin', dtype=np.float32).reshape(m['frames'], m['n'], 2); return m, f
def draw(m, pos, S, title):
    im = Image.new('RGB', (S, S + 18), (14, 14, 20)); d = ImageDraw.Draw(im)
    for i, (x, y) in enumerate(pos): X, Y = x * S, 18 + y * S; d.ellipse((X - 1.6, Y - 1.6, X + 1.6, Y + 1.6), fill=COLS[m['group'][i]])
    d.text((5, 3), title, fill=(220, 220, 220)); return im
def film(kind, seed, out, every=3, S=300):
    runs = [load(f'{kind}-s{seed}-sig{s}') for s in SIG]; ims = []
    for k in range(0, runs[0][1].shape[0], every):
        im = Image.new('RGB', (4 * (S + 4), S + 18), (255, 255, 255))
        for j, (m, f) in enumerate(runs): im.paste(draw(m, f[k], S, f'drift {SIG[j]}  step {k * 10}'), (j * (S + 4), 0))
        ims.append(im.convert('P', palette=Image.ADAPTIVE, colors=32))
    ims[0].save(out, save_all=True, append_images=ims[1:], duration=50, loop=0, optimize=True)
def strip(label, out, steps=(1000, 2000, 3000, 4000, 5000), S=240):
    m, f = load(label); im = Image.new('RGB', (len(steps) * (S + 4), S + 18), (255, 255, 255))
    for j, t in enumerate(steps): im.paste(draw(m, f[t // 10], S, f'{label} step {t}'), (j * (S + 4), 0))
    im.save(out)
if __name__ == '__main__':
    film('mutual', 1, 'film-mutual-seed1.gif'); film('lopsided', 1, 'film-lopsided-seed1.gif')
    strip('mutual-s1-sig0.008', 'strip-mutual-s1-slow.png'); strip('lopsided-s1-sig0.008', 'strip-lopsided-s1-slow.png')
