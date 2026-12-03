# C316 · Disclosures

## Model and crutches

Part A: C315's closed loop (Schnakenberg, growth out of spots) with a hand-made cut. Part B: Gierer–Meinhardt with saturation (constants chosen by me: inhibitor
diffusion 30, saturation 0.01, inhibitor decay 1.5), γ from a calibration on a fixed square before the main runs (`calibrate.txt`: γ 1 gives about 11 cells apart),
growth as C315, the inhibitor leaking (empty side counted as zero) or not.

## Not an exact reproduction (found from the results)

Part A's bodies before the cut (γ 1: 1,332, 772, 711, 672, 848 cells) are not C315's (1,033, 1,076, 1,219, 1,151, 733). C315 drew a random number for every edge cell at
every growth check; this code draws only when the cell's neighbour is in a spot, so the growth stream runs differently. The rules are the same; the bodies are different
instances.

## Clamps added

The activator is held at 0 or above and the second substance at 10⁻⁶ or above each step (to keep Gierer–Meinhardt's division defined). For Schnakenberg in Part A these
never act (its values stay positive).

## Changed after the run

Nothing. No checks added.

## Weak spots

- "Arms" and "tips" for the leak arm count fringe at the scale of single cells, not fingers.
- Five seeds; one leak strength; one cut (a slice from one side).
- The growth rule ("above the tissue's mean") lets a whole lit rim count as a peak; a local-maximum rule wasn't tried.
