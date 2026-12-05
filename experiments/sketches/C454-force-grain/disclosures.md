# C454 · Disclosures

## Crutches
- Carried in: C448's set-up: fibers laid out at once in a packed disc (`layout`, formRate 0, never breaking), and one class written as two identical kinds.
- Added: none in the sim. The force grain is an engine addition (below), set by the gene.
- Removed: none.

## Engine change
- `gene-catalogue/engine.js` gains optional `forceGrain = { axis, along, across }`. It multiplies the field force between a pair (pair terms and blend terms) by along·cos² + across·sin² of the pair's angle to the axis. Personal space is left the same all round. Genes without the section are unchanged: the C426 and C429 checks gave identical output.
- **These forces no longer come from a single energy.** The strength depends on direction but there is no matching sideways force, so the field is not conservative. The force is still equal and opposite, along the line between the pair, so the total push and turn on a body stay zero: nothing can crawl or spin on its own. But energy is not guaranteed to fall, so steady churning is possible. The small lasting movement inside B shapes (most in B3) may be this, or slow settling. Not separated here.
- Facing and alignment terms (not used here) would be scaled together with the rest; their turning forces would not be. Untested combination.

## Possibly faulty or misleading
- **Piece counting in A4**: rows are spaced wider than the 0.06 gap used to join cells into pieces, so the count says 4 to 6 pieces for a body that looks whole. Ignore the A4 piece count.
- Width/height here is spread along x over spread along y. C448's table did not record how its width/height was measured; A0 and B0 seed 1 match C448's figures (0.45, 6.43), so the measure appears the same.
- B0 varies a lot by seed (3.07 to 6.43): the three-knot row is not the same each time. B2 and B3 vary too (one seed each makes a second piece).
- The video centres each panel on the body's mean position; none of the bodies drifted, so this hides nothing.
- A video-script bug drew the 45-degree bar mirrored (screen y points down) and then a comment swallowed the drawing call; both fixed before the final render.
- One run per seed; three seeds per arm. 3,000 steps; A arms had stopped; B arms had settled their outlines.

## Fit with the main line (genome → expression engine → phenotype)
The force grain is one more gene section, read by the expression engine like the fiber grain (C444). It is a property of the gene, not a hand-placed shape. It is one global direction per gene here; a cell-by-cell direction (by kind, region or state) would be the natural next step and would fit the same way. The non-conservative force is a change to the engine's physics that the owner should know about: the particle world's field was, until now, always from one energy.
