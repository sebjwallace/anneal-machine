# C408 · Disclosures

## Crutches carried in
None from the particle world: a **new minimal model** (overdamped, type-blind repulsion below 1 and attraction 1 to 2). C405's channels (one per type) and C401's waves (fire on one firing neighbour, rest 8). **Added**: random wave starts per cell on its type's channel, a crawl towards where the wave came from, relay all or own.

## Fixes (one, Part 2)
- Crawl raised from 0.1 for 5 steps to 0.5 for 10 steps after Part 1 showed no movement past neighbours. Written into the hypothesis before Part 2 ran.

## Places the code could be wrong
- In the own arm, waves of a type still reach other-type cells' neighbours but are not passed on by them; other-type cells never respond to them (each type responds only to its own type's waves in every arm).
- The scrambled control tears the tissue, so its low sorting partly reflects a broken tissue.
- Two seeds per arm, one tissue size.

## Fit with the main line (genome → expression engine → phenotype)
Added 4 December 2026 at the owner's request.
- **Not on the main line.** A new minimal model with its own physics in cell units, outside the gene format and the expression engine. The type-blind cohesion can be written as a catalogue gene (done in C413); the pulse channels, response table and crawl would need a new gene section (a 'signal' section was first tried in C413).
