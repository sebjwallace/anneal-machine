# C457 · Fibers that weaken

Instead of snapping, fibers lose strength with the worst stretch they've had: like a muscle of many small strands breaking one by one (the owner's idea). A soft curve, half strength at 120%, 100%, 60% or 30% stretch; squashing does nothing. On C456's two strips. Engine: optional `fibers.weaken = { at, width }`.

**Result**: it behaves almost like breaking. A weaker fiber stretches more and weakens more, so the most loaded fibers (the swelling layer's) run down to nearly nothing and the rest stay nearly whole; few end in between. The strip loses its bend about as much as with hard breaking, and the blue cells still scatter. The soft curve also takes strength from moderately loaded fibers, so the meander loses more folds at 60%. A strength that levels off, or recovers, would be needed for a truly soft material.

Files: `hypothesis.md`, `findings.md`, `corollaries.md`, `disclosures.md`; `sim-strip.js`, `genes/`, `video.py`, `analyse-spread.js` (output `out-spread.txt`), `logs/`, `out-all.txt`, stills.
