# C415 · Disclosures

## Crutches carried in
None from earlier experiments: a new geometric model (organs as points, a rim, outward drift by a growth factor, inhibition e^(−d/λ), a threshold, ±1° noise). The pulses arm uses C405's idea (arrival time carries distance) as travelling rings.

## Fixes (Part 2)
- Design: the knob changed from growth rate to inhibition reach, after Part 1 showed growth rate cannot change the pattern in this model. Written into the hypothesis before Part 2 ran.
- Bug: a new organ's first pulse came 20 steps late; fixed to the next step. Pulses still bunch.

## Places the code could be wrong
- The rim is sampled at 720 points (0.5°); the new organ goes to the lowest point with ±1° noise.
- The pulses arm reads the mean inhibition over the last 20 steps; a different reading (the latest value) would bunch differently.
- Organs beyond 1 + 8λ are ignored (their inhibition is below e⁻⁸).

## Fit with the main line (genome → expression engine → phenotype)
- **Not on the main line** as built: a geometric model outside the gene format and engine. Its two parts map onto the line differently: lateral inhibition exists in the engine (the state section, C364); growth from a tip (birth at a rim, outward drift) does not. To fit, the engine needs growth (birth) and a tip.
