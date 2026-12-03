# C391 · Disclosures

## Crutches carried in
The frozen composite tissues; C387's wiring rules with a budget of 20 within 5 sp (half of a centre or wall cell's budget from the other role first); C384's fibres; C390's model (threshold 4, refractory 8), brake and wide inhibition.

## Part 2
Brake β 1, 2, 5, 10 and inhibition g 0.1, 0.25, 0.5 (H 1) added after every Part 1 setting stopped the wave. Part 1 and Part 2 outputs are in `part1/` and `part2/`.

## Places the code could be wrong
- The brake adds β × share fired to the threshold; with integer inputs any positive addition is equivalent to threshold 5.
- `build.js` repeats C387's unit and wiring logic (copied, not shared).
