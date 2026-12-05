# C451 · Disclosures

## Crutches
- **Engine**: `fibers.stiffnessByAxis = { axis, window, along, across }`, set per fiber from its direction at formation and kept. Genes without it are unchanged (checked on a test gene without fibers and on C429's bond gene).
- **Carried in**: C444's disc, C443's strip (nearest layout, fixed), C450's band (with its reaching fibers made random in direction).
- **Removed**: none.

## Code that could be faulty or could have skewed the result
- **A fiber's stiffness is decided by its direction when it forms**, not as it turns; fibers that rotate keep their stiffness.
- **One run per arm**; random reaching partners in the bands.
- **Total stiffness differs** between uniform (30) and directional (60 for about a third, 10 for the rest), so the directional arms are also slightly softer overall; not separated.
- The video draws fibers bright or faint by their current direction, which may differ from their direction at formation.

## Fit with the main line (genome → expression engine → phenotype)
- On the main line: directional stiffness is a gene value in the engine's fiber section; the axis is set by hand (as C444).
