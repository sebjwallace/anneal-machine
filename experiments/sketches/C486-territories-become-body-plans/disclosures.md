# C486 · Disclosures

## Crutches carried in
Everything in C483's disclosures:
- parked cells;
- a hold-off at a straight-line distance;
- fading as a relay count;
- growth at the region's last wave end.

## Crutches added
- **Kind from the delay:**
  - a running average of the relay number at each firing (rate 0.3);
  - thresholds 1.5 and 4.5 chosen by reasoning before the run (core = the pacemaker and its touching cells; rim = beyond half of the fading reach); not tuned;
  - daughters take the parent's average and kind.
- **Stickiness by kind:** hard-edged pulls over 0.035 to 0.07. This is **differential stickiness, not checkpoint 19's smooth long-range forces with a ladder of reach.** C482 showed long reaches squeeze a growing body. So the "body plan" here is built by sorting, a different mechanism from the one that made checkpoint 19's bodies.
- The layering is largely set by construction: kind follows the delay, which follows distance. The labels arm shows how much.

## Possibly faulty code or measures
- **Layered share** measures distances from the centre of each territory's core cells (the pacemaker's own position isn't in the frames), so cores are close to the reference by definition. It confirms order, not quality.
- **Core compactness** uses contacts within 0.05 at the last frame only.
- The video shows seed 2; seed 1 is in `sheet-s1.png`.

## Fit with the main line (genome → expression engine → phenotype)
- It fits well: kinds read from a signal the cell receives (one genome expressed by position, as C362) and stickiness per kind pair (a gene table). Every number is per kind.
- It does not fit fully: the beat, delay reading and growth run in the engine's hook, and growth uses parked cells.
