# C370 · Disclosures

## Crutches carried in
C369's (clock for divisions, asymmetric division, λ from spacing, body share-out). **Removed**: the clock for the switch. **Added**: the neighbourhood rule (5 of 6, every 50 steps, permanent).

## Places the code could be wrong
- `run.js` is C369's file edited by text substitution; a first edit put a comment over a closing brace (syntax error, caught by the check, fixed before any run).
- The runs were done twice: the second time only to save each cell's switched flag for the pictures. The engine is deterministic and the readings were identical.
- Sorting now counts switched cells only, so it is not strictly comparable with C368 and C369 (which counted all cells, all switched).
- Seeds differ from the clock arms (offset 7), so clock against signal also differs by seed.
