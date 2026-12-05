# C428 · A skeleton from a pattern: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-04. Chosen by me as the day's last experiment. **Where it sits: frontier (the first deliberate combination of today's three findings).** On the main line.

## Question

Today's work suggests a division of labour: **pulses draw** a pattern (C417: state from wave timing), **settling records** it (C419: cells stop reacting after a number of waves; a spiral wave became nested spiral strips), and **setting holds** it (C426, C427: a narrow bond between set cells holds a tissue's form while other parts move). Here they are joined: the cells a spiral wave puts in state 1 bond to each other (the gene's blend `AA` relationship weighted by their state, so state-1 cells set as a side effect of the pattern), while state-0 cells stay loose and, once settled, keep **crawling** towards each passing wave, so the tissue keeps churning. Does the pattern survive as a **skeleton** inside moving tissue?

## Design

- **Gene** `genes/skeleton-from-a-pattern.json`: C419's (one kind, type-blind cohesion, a push between cells of different state, state set by wave timing, settling after 60 waves) plus a narrow bond between state-1 cells (blend AA: a = 0.8 over 0.033 to 0.043, C426 Part 2).
- **Pulses**: C419's spiral wave (started from a broken front), 3,000 cells, disc world radius 2.0; 300 settling steps then 8,000 pulse steps (C419 had 6,000), so the tissue runs well past settling.
- **Motion after settling**: settled cells in state 0 (u below 0.5) crawl towards each wave's source (0.1 for 6 steps; C421's crawl) every time they fire.
- **Arms** (seeds 1 and 2):
  - **still** (C419: no bond, no crawl), **churn** (crawl, no bond), **churn + bond** (crawl and bond).

## Readings
- From the moment every cell has settled (snapshot) to the end: mean distance moved by state-1 and state-0 cells; **grouping** (share of a cell's touching neighbours in the same state) at the snapshot and at the end; pieces; pictures and a video.

## Predictions
- **churn** (no bond): the strips erode: grouping falls by at least 0.05 from the snapshot, and state-1 cells move at least 60% as far as state-0 cells.
- **churn + bond**: the strips hold: grouping falls by at most 0.02, and state-1 cells move at most 30% as far as state-0 cells.
- **still**: grouping as C419 (about 0.99), little movement in either state.
