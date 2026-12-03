# C322 · pictures after each phase, and films, from run.js's frames. python3 render.py (Part 1); PART=2 python3 render.py (Part 2)
import os, json, numpy as np
from PIL import Image, ImageDraw
PART2 = os.environ.get('PART') == '2'
D = os.environ.get('FRAMES_DIR', '/tmp/c322-frames-p2' if PART2 else '/tmp/c322-frames')
TAG = '-part2' if PART2 else ''
# two kinds per phase: phase 1 red/orange, phase 2 blues, phase 3 greens, phase 4 pinks/violet
COLS = [(235, 70, 60), (250, 160, 50), (60, 130, 240), (90, 210, 240), (60, 190, 90), (190, 230, 80), (230, 90, 200), (170, 120, 250)]
SIZE = [4.2, 4.2, 3.2, 3.2, 2.4, 2.4, 1.7, 1.7]
def load(label):
    sizes = json.load(open(f'{D}/{label}.json'))['sizes']; raw = np.fromfile(f'{D}/{label}.bin', dtype=np.float32); fr, o = [], 0
    for n in sizes: fr.append(raw[o:o + 3 * n].reshape(n, 3)); o += 3 * n
    return fr
def draw(f, S, title, dim=True):
    im = Image.new('RGB', (S, S + 18), (12, 12, 18)); d = ImageDraw.Draw(im)
    for x, y, k in f:
        kind = int(k) % 8; frozen = k >= 8; c = COLS[kind]
        if frozen and dim: c = tuple(int(v * 0.75) for v in c)
        r = SIZE[kind] * S / 600; X, Y = x * S, 18 + y * S; d.ellipse((X - r, Y - r, X + r, Y + r), fill=c)
    d.text((5, 3), title, fill=(225, 225, 225)); return im
def phase_ends(fr):  # the frame after each phase freezes is where the particle count jumps next, or the last frame
    ends, n = [], [len(f) for f in fr]
    for i in range(1, len(fr)):
        if n[i] != n[i - 1]: ends.append(i - 1)
    ends.append(len(fr) - 1); return ends
def grid(arm, out, S=300):
    rows = []
    for s in [1, 2, 3]:
        fr = load(f'{arm}-s{s}'); ends = phase_ends(fr)
        row = Image.new('RGB', (4 * (S + 4), S + 18), (255, 255, 255))
        for j, e in enumerate(ends[:4]): row.paste(draw(fr[e], S, f'{arm} seed {s} · after phase {j + 1}'), (j * (S + 4), 0))
        rows.append(row)
    im = Image.new('RGB', (rows[0].width, 3 * (S + 22)), (255, 255, 255))
    for i, rw in enumerate(rows): im.paste(rw, (0, i * (S + 22)))
    im.save(out)
def film(label, out, S=520):
    fr = load(label); ims = [draw(f, S, f'{label}  frame {i}').convert('P', palette=Image.ADAPTIVE, colors=32) for i, f in enumerate(fr)]
    ims[0].save(out, save_all=True, append_images=ims[1:], duration=60, loop=0, optimize=True)
def final(label, out, S=900):
    fr = load(label); draw(fr[-1], S, label, dim=False).save(out)
if __name__ == '__main__':
    grid('same', f'phases-same{TAG}.png'); grid('shrinking', f'phases-shrinking{TAG}.png')
    film('shrinking-s1', f'film-shrinking-s1{TAG}.gif'); film('same-s1', f'film-same-s1{TAG}.gif')
    if PART2: film('same-s3', 'film-same-s3-part2.gif'); final('same-s3', 'final-same-s3-part2.png'); final('same-s1', 'final-same-s1-part2.png')
    else: final('shrinking-s1', 'final-shrinking-s1.png'); final('shrinking-s2', 'final-shrinking-s2.png')
