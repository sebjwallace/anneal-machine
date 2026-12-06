# C479 · Disclosures

## Crutches carried in
- C375's tissue is held still: a snapshot, nothing moves or grows. This is a test of beats on a fixed layout only.
- Modules are found the way C375 finds them (core clusters of 3 or more; each cell belongs to the nearest one). Some "modules" near the edge are small, and pairs of modules that share middle cells behave as one.
- The charge is C476 Part 2's flat leak, so every cell is an oscillator with ±2% pace spread.

## Crutches added
- Conduction per role, as a product of sender's and receiver's conduction. It is a per-kind number the genome could carry.
- In Part 1, the rim's charge was scaled by the same number. That choice silenced the rim. It was removed in Part 2.

## Possibly faulty code or measures
- **Touch distance.** The first run used 1.5 of C375's spacing, which left 56 cells with no neighbours: the spacing was measured while the tissue was still growing, and it packed differently afterwards. The rerun uses 2 spacings (every cell has neighbours, mean 12.5). The first run is kept in `bug-touch1.5/`.
- **Own-beat share** follows each firing back through the last kicker to a cell that fired without a kick in the 5 steps before. If two waves meet, a cell is credited to whichever kicked it last.
- **"Wave starts per cycle"** counts first starts per module more than 60 steps apart. Rim cells belong to a module too, so it is a rough count and is not used in the findings.
- **Periods** group a module's core firings that are more than 60 steps apart.

## Fit with the main line (genome → expression engine → phenotype)
- It fits: per-role charge and conduction are numbers per kind, which the genome could carry, and the expression engine would read them like any other per-kind setting.
- It does not fit yet: the tissue is a fixed snapshot loaded from C375's run, not expressed by the engine in the same run. The charge runs on its own loop, outside `engine.js`.
