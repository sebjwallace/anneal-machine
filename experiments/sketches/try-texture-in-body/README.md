# Try: a texture inside a body plan (3 December 2026; not a numbered experiment)

The owner asked to try, without a full experiment, whether a texture holds up inside a body plan. C357's table-4 body (frozen, from C366's cache) was filled with 400 particles of one texture at the body's spacing (scale 0.37),
confined to the body's outline (within 0.012 of a parent; parents exert no force); the same texture in a square of the same area at the same density for comparison. `TEX=… WHERE=body|square node try.js`; `python3 render.py`
→ `texture-in-body.png`.

- **spots** hold up: evenly spaced spots arranged to the round body (one in the middle, a ring of spots inside the rim), with a lining of particles along the edge; the square gives a square lattice of spots.
- **salt-and-pepper** (lateral inhibition) holds up perfectly in both (about a quarter of the particles A, evenly spaced). Its inhibition reach had to be shortened to about 1.5 neighbour spacings (0.075 → 0.035 in the module's units)
  after a first try produced no A at this density (the same failure as C364's longer reaches).
- **filaments** hold up roughly: two bundles crossing the body diagonally (more frayed than in the square's two straight bundles).
- **rings** break apart inside the body (a tangle, no rings), while the square gives three clean nested rings. Likely cause: the body's outline is built from the frozen parents' positions and is rough (small gaps between
  parents), and rings need smooth turning and room to rotate; refusing steps at a rough edge jams them. Untested.
