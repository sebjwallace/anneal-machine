# C392 · Probabilistic cells: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-101, B-105. **Where it sits: exploratory.**

## Question

C391: on dense wiring with deterministic cells, the tissue sits on a knife edge: at threshold 4 a pulse spreads everywhere and ends; any brake or inhibition at all kills it, because inputs are whole numbers. Real neurons fire by chance, more often the more input they get. With **probabilistic cells**, do brake and inhibition become dials that set how far a pulse spreads?

## Design

C391's dense connectomes (copied unchanged), start, refractory 8, delayed fibres. A cell receiving input x (x > 0) fires with probability 1 / (1 + e^−(x − θ) / 0.5), θ = 4 (so 3 inputs: 12%, 4: 50%, 5: 88%); no input, no firing.
- Arms: **none**; **brake** (θ = 4 + β × share fired last step), β 5, 10, 20, 40; **wide inhibition** (C390's sprinkled 20%, H 1), g 0.5, 1, 2.
- Two tissues × 3 repeats (different chance draws): 48 runs. A video of one contained run if any.

## Readings

Per arm, means over repeats: ever fired, far red units reached (of 6), firing in the last 50 steps, share of runs contained (under 50% fired, at least one far unit, quiet at the end).

## Predictions

- None: the pulse spreads to most of the tissue (at least 60%).
- Graded: the share fired falls step by step across β 5, 10, 20, 40, with at least three distinct values between 10% and 90%, in both tissues.
- At least one brake or inhibition setting contained in most repeats of both tissues, reaching at least half of the far units on average.
