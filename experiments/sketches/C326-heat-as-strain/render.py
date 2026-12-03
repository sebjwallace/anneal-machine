# C326 · strips over time and films from run.js's frames (default /tmp/c325-frames). python3 render.py
# Colour = kind; brightness falls as a particle heats (hot particles drawn dim and white-edged).
import os, json, numpy as np
from PIL import Image, ImageDraw
D = os.environ.get('FRAMES_DIR', '/tmp/c326-frames')
COLS = [(235, 70, 60), (60, 140, 240), (250, 200, 60), (90, 210, 110)]
def load(label):
    sizes = json.load(open(f'{D}/{label}.json'))['sizes']; raw = np.fromfile(f'{D}/{label}.bin', dtype=np.float32); fr, o = [], 0
    for n in sizes: fr.append(raw[o:o + 3 * n].reshape(n, 3)); o += 3 * n
    return fr
def draw(f, S, title, lo=-0.4, hi=1.4):
    im = Image.new('RGB', (S, S + 16), (12, 12, 18)); d = ImageDraw.Draw(im); rad = max(1.2, S / 330)
    for x, y, v in f:
        k = int(v); h = v - k; c = tuple(int(cc * (1 - 0.6 * h) + 255 * 0.3 * h) for cc in COLS[k])  # kind + heat fraction (fixed packing)
        X, Y = (x - lo) / (hi - lo) * S, 16 + (y - lo) / (hi - lo) * S; d.ellipse((X - rad, Y - rad, X + rad, Y + rad), fill=c)
    d.text((4, 2), title, fill=(230, 230, 230)); return im
def strip(labels, out, steps=(500, 1500, 2500, 2520, 3200, 3999), S=250):
    im = Image.new('RGB', (len(steps) * (S + 4), len(labels) * (S + 20)), (255, 255, 255))
    for i, l in enumerate(labels):
        fr = load(l)
        for j, t in enumerate(steps): im.paste(draw(fr[min(len(fr) - 1, t // 20)], S, f'{l} step {t}'), (j * (S + 4), i * (S + 20)))
    im.save(out)
def film(label, out, S=480):
    fr = load(label); ims = [draw(f, S, f'{label} step {k * 20}').convert('P', palette=Image.ADAPTIVE, colors=32) for k, f in enumerate(fr)]
    ims[0].save(out, save_all=True, append_images=ims[1:], duration=40, loop=0, optimize=True)
if __name__ == '__main__':
    strip(['H1.5-b0.3-s1', 'H1.5-b0.3-s1-cut', 'H3-b0.3-s1', 'H3-b0.3-s1-cut', 'H1.5-b0-s1', 'H3-b0-s1'], 'strips-seed1.png')
    film('H1.5-b0.3-s1-cut', 'film-H1.5-b0.3-s1-cut.gif')
