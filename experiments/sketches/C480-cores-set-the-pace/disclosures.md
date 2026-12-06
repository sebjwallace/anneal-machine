# C480 · Disclosures

## Crutches carried in
- C375's tissue held still (a snapshot; nothing moves or grows). Modules as C375 finds them. Touch 2 spacings (C479's fix).
- The charge loop runs outside `engine.js`.

## Crutches added
- **Charges per role:** core 0.0145 ± 5%, middle 0.013 ± 2%, rim 0.011 ± 2% (below its leak, so it settles under threshold). The numbers were chosen by reasoning once, before running, not tuned.
- Conduction per role, as in C479.

## Possibly faulty measures
- **Locked pairs:** one module's bursts against the nearest bursts of a touching module, folded into the first module's period; locked if all offsets fit in 15 steps. A pair with one module rarely bursting is left out (3 bursts or fewer).
- **Own-beat share** as in C479: when waves meet, a cell is credited to its last kicker.
- **Periods** group core firings more than 60 steps apart, so a core fired twice per cycle reads as a short period. The findings treat this as crossing, not pace.

## Fit with the main line (genome → expression engine → phenotype)
- It fits: per-role charge and conduction are per-kind numbers a genome can carry. The roles come from the body plan's own expression (C375).
- It does not fit yet: the tissue is loaded as a snapshot, and the beat runs outside the expression engine.
