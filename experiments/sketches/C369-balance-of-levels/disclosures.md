# C369 · Disclosures

## Crutches carried in
All of C368's: cell clock, asymmetric division, λ from measured spacing, body pull shared out by 100 / N. Nothing added or removed.

## Places the code could be wrong
- `run.js` is C368's file with the texture order, seed offset and output name changed by text substitution (checked: five substitutions applied, syntax checked). Swapped runs use different seeds from plain runs (offset 50), so plain against swapped also differs by seed.
- Regions 0 and 3 sit at nearly the same radius in every run, so the strict rank order reading is decided by that fragile pair; the core and cap were read by eye as well.
- Two seeds per arm; w 3 swapped ends still moving a little (end/peak 0.05 to 0.07).
