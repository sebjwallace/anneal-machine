# C460 · A tighter arc: hypothesis

Date: 2026-12-05.

## The question
C459's 2x strip (dense contracting top over an expanding bottom spaced twice apart) bent into a smooth, even arc, but only to about -137 degrees. The owner asked what stops it bending more. My reading: the arc's bend is set by how much the layers differ in length, and the top layer, staying an intact band, can't shorten much because its own fibers resist being squashed below the length they formed at (it shortened only about 15%). If so, setting the top's fibers to want a shorter length should bend the arc further and keep it even.

## The set-up
C459's 2x strip unchanged (sim unchanged), 12,000 steps, deterministic so one run each. The orange-orange fibers' set point is a share of their formation length: 1.0 (the reference, as C459), 0.9, 0.8, 0.7, 0.6 (`restScaleBy`, from C458). Fibers between the layers and within the blue layer unchanged.

## Expectations (written before running)
- **The arc tightens step by step**: total turn rising from -137 towards a full circle, roughly in proportion to how much shorter the top wants to be (if the top really shortens by its set point's share, 0.8 should give about twice the reference's mismatch).
- **It stays even** (turning similar along the strip) as long as the orange layer stays a band.
- **At the strongest (0.6), the orange band may bead into knots** (a band pulled hard on itself, as in C441's rosettes), and the even arc would give way to scrolls or bumps.

## Measures
Total turn, layer lengths (as C458), and the turning between the strip's 11 stretches (as C459's `analyse-bend.py`, here for every arm); video.
