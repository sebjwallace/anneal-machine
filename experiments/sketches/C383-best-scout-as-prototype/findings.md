# C383 · The best scout as prototype: findings

8 runs (two composite tissues; control and scouts; long and short signal reach). Part 1 as designed; Part 2 (disclosed) lowered the sensing limit. One code fix in Part 2 (disclosed): the scouts' steps and records had been commented out.

## Part 1
The sensing limit (0.001) was above the signal's level near every source at **both** reaches (about 1e-7 long, 1e-11 short), so no tip sensed anything near home: only 1 to 4% reached the opposite unit in every arm. Outputs in `part1/`.

## Part 2 readings (sensing limit 1e-9, between the two reaches' levels near the sources)

| Tissue · reach · arm | Reached opposite | Steps per success | Median path (sp) | Bundling (sp) | Scouts that reached a layer unit |
|---|---|---|---|---|---|
| 1 · long · control | 53% | 127 | 42.5 | 1.24 | — |
| 1 · long · scouts | 44% | 215 | 18.5 | 1.47 | 89% |
| 1 · short · control | 44% | 63 | 19.0 | 0.72 | — |
| 1 · short · scouts | 34% | 117 | 18.5 | 0.92 | 67% |
| 2 · long · control | 56% | 87 | 37.0 | 1.00 | — |
| 2 · long · scouts | 46% | 182 | 34.0 | 1.89 | 60% |
| 2 · short · control | 44% | 67 | 29.5 | 0.73 | — |
| 2 · short · scouts | 39% | 129 | 28.5 | 0.99 | 49% |

Median angle error was the same in every pair (28° in tissue 1, 14° in tissue 2).

## Predictions

- **Long reach: scouts reach opposite at least as often, with no longer paths: no and yes.** They reach opposite less often (44 and 46% against 53 and 56%); paths are shorter (18.5 against 42.5 in tissue 1) or similar (34 against 37).
- **Short reach: control under 40%: no** (44% in both). The short signal still guided tips once they left home: the manipulation was too weak. **Scouts at least 70%: no** (34 and 39%).
- **Short reach: scouts cheaper per success: no** (117 and 129 against 63 and 67).
- **Long reach: scouts dearer per success: yes** (215 and 182 against 127 and 87).

## By eye
- With scouts identical to connections, the prototype traces are now smooth (`sheet-long.png`, white), unlike C382's wiggly ones, and the connections follow them closely.
- Many failures happen **on the way**: the trace passes close to other layer units, and connections that brush against them connect there (any contact connects). A lone connection steered by the target's signal is pulled away from those units; a follower on a trace that skirts them is not.
- Following one trace makes all of a unit's connections share one bet: when the best of 12 scouts reached a target short of opposite, every follower went there too.
