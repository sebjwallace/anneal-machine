# Gallery of genes and patterns found in the organic-form thread (C330 to C365): textures.png and body-plans.png, one tile per entry, built from each experiment's saved pictures. python3 make.py
from PIL import Image, ImageDraw
B = '..'
def crop(path, box): return Image.open(f'{B}/{path}').convert('RGB').crop(box)
def img(path): return Image.open(f'{B}/{path}').convert('RGB')
TEX = [
 ('1 · Spots lattice (C337)', img('C337-ranges/large-reference-s1.png')),
 ('2 · Stripes, fingerprint lanes (C340)', img('C340-shapes-with-ranges/large-reference-triangles-s1.png')),
 ('3 · Salt-and-pepper (C364)', img('C364-lateral-inhibition/large-A-L0.075-s1.png')),
 ('4 · Rims on a branching network (C364)', img('C364-lateral-inhibition/large-B-coupled-s1.png')),
 ('5 · Rings, all turning one way (C351)', img('C351-polar-facing/large-polar-side-s2.png')),
 ('6 · Inward stars (C351)', img('C351-polar-facing/large-polar-front-s2.png')),
 ('7 · Spirals and vortices (C349)', img('C349-random-genomes/large-w14.png')),
 ('8 · Filaments and bundles (C347)', img('C347-facing/large-own-ends-s2.png')),
 ('9 · Segmented ribbons (C347)', img('C347-facing/large-own-ends-cross-sides-s4.png')),
 ('10 · Woven heading domains (C348)', img('C348-alignment/large-cross-perp-s2.png')),
 ('11 · Polar grains (C350)', img('C350-polar-alignment/large-polar-both-s2.png')),
 ('12 · Small open rings and knots (C342)', img('C342-capacity-and-spacing/large-v2-p-0.2-n400-s4.png')),
 ('13 · Petal blobs (C359, top left)', crop('C359-growing-into-the-plan/sheet.png', (0, 0, 400, 416))),
 ('14 · Micelles and bilayers (C331)', img('C331-membranes/large-designed-L3-s1.png')),
]
BODY = [
 ('1 · Rosettes (C346)', img('C346-gathering-by-kind/large-w0.05-r0.2-s2.png')),
 ('2 · Core, rings and cap (C357 t4)', img('C357-same-plan-every-time/large-k4-t4-s1.png')),
 ('3 · Onion, optional lobe (C357 t2)', crop('C357-same-plan-every-time/sheet-k4.png', (304, 320, 604, 636))),
 ('4 · Segmented body (C357, six kinds)', img('C357-same-plan-every-time/large-k6-t2-s1.png')),
 ('5 · Filled cells (C352)', img('C352-filled-cells/large-inside-s1.png')),
 ('6 · Three-layer cells (C353)', img('C353-tissues/large-coat-long-s1.png')),
 ('7 · Tissue of rings (C351)', crop('C351-polar-facing/sheet.png', (304, 640, 604, 956))),
 ('8 · One body of units (C344)', img('C344-ranges-at-three-scales/large-q0.05-s3.png')),
 ('9 · Nested dandelions (C354)', img('C354-growth/large-layered.png')),
 ('10 · Fronds (C355)', img('C355-birth-in-the-genome/large-branch.png')),
 ('11 · Concentric bands by signal (C362)', img('C362-expression-by-position/large-flag-t4.png')),
 ('12 · Radially graded flower (C362)', img('C362-expression-by-position/large-graded-t2.png')),
 ('13 · Head, middle, tail-sheath (C363)', img('C363-two-signals/large-flag2-t2.png')),
 ('14 · Membrane-and-nucleus cell (C361)', img('C361-compartments/large-hard-t4.png')),
 ('15 · Body inside its own core (C365)', img('C365-genes-as-modules/large-body-t4-core-s1-lit.png')),
]
def sheet(items, name, cols=4, T=380):
    rows = (len(items) + cols - 1) // cols; W, H = cols * (T + 8) + 8, rows * (T + 40) + 8
    im = Image.new('RGB', (W, H), (245, 245, 245)); d = ImageDraw.Draw(im)
    for n, (label, pic) in enumerate(items):
        w, h = pic.size; s = min(T / w, T / h); p = pic.resize((int(w * s), int(h * s)))
        X, Y = 8 + (n % cols) * (T + 8), 8 + (n // cols) * (T + 40)
        im.paste(Image.new('RGB', (T, T), (12, 12, 18)), (X, Y)); im.paste(p, (X + (T - p.size[0]) // 2, Y + (T - p.size[1]) // 2))
        d.text((X + 4, Y + T + 8), label, fill=(20, 20, 20))
    im.save(name)
sheet(TEX, 'textures.png'); sheet(BODY, 'body-plans.png')
print('ok')
