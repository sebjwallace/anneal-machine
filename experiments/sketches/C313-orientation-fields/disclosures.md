# C313 · Disclosures

## Model and crutches

New in the chemistry lab: each cell a direction, updated by the sum of sines of differences with its four neighbours (the XY model's rule), plus a cue term and
small noise. Given by hand: the rate (0.1), noise (±0.05), the cue strengths (0.2, 0.05), and the cues: a uniform direction (left to right), or the direction
down the slope of C307's organisers C + D, weighted by the slope relative to its largest value. C307's organisers carried in with its draws.

## Changed after the run

Nothing. No checks added.

## Weak spots in the code and design

- **My prediction of defects at the cores' centres was wrong** (the cue there is weak); reported as run.
- **Defect detection** uses the winding around each square of four cells; noise makes short-lived pairs possible at the moment of reading (one snapshot).
- **Likeness** compares directions cell by cell; it is high for the uniform arm by construction.
- **Order** is low for the organiser arm because its directions vary by design; it is not a measure of disorder there.
- Five seeds; 5,000 steps (alignment-only defects were still falling slowly).
