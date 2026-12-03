# C317 · pictures and films from the frames run.js wrote (default /tmp/c317-frames).
# python3 render.py   → final-T0.2.png, final-T0.6.png (every seed × λ at sweep 3000), film-seed1.gif (seeds 1, 4, 5 at T 0.2, λ 0 / 0.5 / 1 / 2 side by side)
import os, sys, numpy as np
from PIL import Image, ImageDraw
W, FR = 96, 151
D = os.environ.get('FRAMES_DIR', '/tmp/c317-frames')
PAL = np.array([[22, 22, 28], [232, 93, 74], [76, 170, 220], [240, 200, 70]], dtype=np.uint8)  # empty, kind 1, 2, 3
LAMS = ['0', '0.5', '1', '2']
def frames(T, s, l):
    a = np.fromfile(f'{D}/T{T}-s{s}-l{l}.bin', dtype=np.uint8)
    return a.reshape(-1, W, W)
def img(g, scale):
    return Image.fromarray(PAL[g]).resize((W * scale, W * scale), Image.NEAREST)
def grid(T, out):
    sc, pad, top, left = 2, 6, 22, 52
    im = Image.new('RGB', (left + 4 * (W * sc + pad), top + 6 * (W * sc + pad)), (250, 250, 250)); d = ImageDraw.Draw(im)
    for j, l in enumerate(LAMS): d.text((left + j * (W * sc + pad) + 70, 5), f'lopsided {l}', fill=(0, 0, 0))
    for i, s in enumerate(range(1, 7)):
        d.text((5, top + i * (W * sc + pad) + 90), f'seed {s}', fill=(0, 0, 0))
        for j, l in enumerate(LAMS): im.paste(img(frames(T, s, l)[-1], sc), (left + j * (W * sc + pad), top + i * (W * sc + pad)))
    im.save(out)
def film(T, s, out, every=1):
    fs = [frames(T, s, l) for l in LAMS]; sc, pad, top = 2, 6, 18; ims = []
    for f in range(0, fs[0].shape[0], every):
        im = Image.new('RGB', (4 * (W * sc + pad), top + W * sc), (250, 250, 250)); d = ImageDraw.Draw(im)
        for j, l in enumerate(LAMS):
            im.paste(img(fs[j][f], sc), (j * (W * sc + pad), top)); d.text((j * (W * sc + pad) + 4, 4), f'lopsided {l}   sweep {f * 20}', fill=(0, 0, 0))
        ims.append(im.convert('P', palette=Image.ADAPTIVE, colors=8))
    ims[0].save(out, save_all=True, append_images=ims[1:], duration=90, loop=0, optimize=True)
if __name__ == '__main__':
    grid('0.2', 'final-T0.2.png'); grid('0.6', 'final-T0.6.png')
    film('0.2', 1, 'film-seed1.gif'); film('0.2', 4, 'film-seed4.gif'); film('0.2', 5, 'film-seed5.gif')  # 4 and 5 chosen after the run (disclosed)
