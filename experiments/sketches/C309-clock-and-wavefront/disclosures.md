# C309 · Disclosures

## Substrate and crutches

The chemistry lab's sheet (64 × 64, four-neighbour) used for phases instead of chemicals; the random generator. Given by hand: the **front** (a
straight line moving at a set speed from a set step), the **clock period**, the **coupling** form (sum of sines of phase differences with four
neighbours), the **identity rule** (the half of the cycle a cell froze in), and the noise levels. The front is not produced by the cells (no
receding gradient), a crutch for this first look.

## Changed after the run

Nothing. No checks added.

## Weak spots in the code and design

- **My arithmetic for the noisy arm** expected order at the left (spread about 0.8 radians at the front's start); straightness there was 0.68. The noise
  also includes 500 warm-up steps before the front and the 20 steps per cell of travel; I didn't check the estimate further.
- **Straightness** is measured per column against vertical stripes; stripes that are regular but tilted or curved score low. It measures "straight
  across", not "striped". Stripe count and width per row carry the "striped" reading.
- **The accelerating front** was only run with coupled, disordered clocks, where its widening is hidden; the ideal clocks would show it cleanly.
- **The cut** is read after 2,000 steps of running clocks: a moment of a moving state, as the hypothesis said.
- Five seeds; one coupling strength; synchronous update of coupled phases.
