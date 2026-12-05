# C419 · Disclosures

## Crutches carried in
C417 Part 2 entirely (gene with blend push, engine with the state passed to the hook, world radius 2.0 with the tissue started at radius 1.05, pacemaker or hand-started spiral wave, state from wave timing). **Added**: settling (a cell stops updating its state after hearing a set number of waves; it keeps relaying).

## Places the code could be wrong
- "Pieces" counts touching groups; spiral strips that touch at a few points count as one piece, so the counts understate the separation seen by eye.
- The spiral's period reading is a running median and changed in one run (32 in spiral all s1, 14 to 16 in the others); states settle on whatever period was in use.
- The never-settle reference is C417's runs (same code before settling was added), not rerun.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line as C417: gene in the catalogue's format with the engine's blend section, expressed by the engine; the signal layer (proposed gene section) adds the settling rule. The rotating wave is started by an experimenter's one-off stimulus, outside any gene.
