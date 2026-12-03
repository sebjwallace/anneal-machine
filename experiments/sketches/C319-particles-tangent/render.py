# C319 · films and stills from the frames run.js wrote (default /tmp/c319-frames). python3 render.py
import os, json, numpy as np
from PIL import Image, ImageDraw
D = os.environ.get('FRAMES_DIR', '/tmp/c319-frames')
COLS = [(240, 90, 80), (80, 170, 235), (245, 200, 70), (120, 210, 120), (190, 120, 230), (240, 150, 200)]
SIGN = [(240, 90, 80), (80, 170, 235)]
def load(label):
    m = json.load(open(f'{D}/{label}.json')); f = np.fromfile(f'{D}/{label}.bin', dtype=np.float32).reshape(m['frames'], m['n'], 2); return m, f
def draw(m, pos, S=360, title=''):
    im = Image.new('RGB', (S, S + 18), (14, 14, 20)); d = ImageDraw.Draw(im)
    q = m['q']
    for i, (x, y) in enumerate(pos):
        g = m['group'][i]; c = SIGN[g] if q else COLS[g]
        rad = 1.6 if not q else (1.2 + 1.6 * abs(q[i]) if m.get('weighted') else 2.0)
        X, Y = x * S, 18 + y * S; d.ellipse((X - rad, Y - rad, X + rad, Y + rad), fill=c)
    d.text((5, 3), title, fill=(220, 220, 220)); return im
def film(label, out, every=2):
    m, f = load(label); m['weighted'] = label.startswith('B')
    ims = [draw(m, f[k], title=f'{label}  step {k * 10}').convert('P', palette=Image.ADAPTIVE, colors=32) for k in range(0, len(f), every)]
    ims[0].save(out, save_all=True, append_images=ims[1:], duration=60, loop=0, optimize=True)
def stills(labels, out, k=-1):
    ims = []
    for l in labels:
        m, f = load(l); m['weighted'] = l.startswith('B'); ims.append(draw(m, f[k], S=300, title=l))
    W = len(ims) * 304; im = Image.new('RGB', (W, ims[0].height), (255, 255, 255))
    for j, s in enumerate(ims): im.paste(s, (j * 304, 0))
    im.save(out)
if __name__ == '__main__':
    stills(['A-s1', 'A-s2', 'B-s1', 'B-s2'], 'final-charges.png')
    stills([f'C-mutual-s{s}' for s in range(1, 5)], 'final-groups-mutual.png')
    stills([f'C-lopsided-s{s}' for s in range(1, 5)], 'final-groups-lopsided.png')
    for l in ['A-s1', 'B-s1', 'C-mutual-s1'] + [f'C-lopsided-s{s}' for s in range(1, 5)]: film(l, f'film-{l}.gif')
