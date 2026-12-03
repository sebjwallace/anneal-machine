# C328 · A survey of tables: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlog B-75, after C327. **Where it sits: exploratory.**

## Question

C327: under the local heat rule (heat as strain), the table decides whether a body grows without limit, limits itself or burns out. Which tables make self-limiting bodies, and what do
they share?

## Design

C327's model unchanged (heat as strain, H 3, cool 0.3, gentle births, random child kinds, 60 to start, 4,000 steps, no cut), at **one bias, 0.15**, over **60 random tables** (seeds 1 to 60).
Outcomes as C327: self-limiting (last-500 growth under 10%, at least 50 at the end), collapse (under 50), unlimited.

**Table statistics** (declared now), for each 4 × 4 symmetric table: mean self-pull (diagonal); mean cross-pull (off-diagonal); the weakest self-pull; the strongest cross-pull; how many
kinds attract themselves; whether there is a "skin" kind (one that repels itself but attracts the others on average); the spread of the entries.

## Arithmetic

- C327 at bias 0.15: 2 of 6 self-limiting; so about 10 to 20 of 60 expected. Enough to compare means between groups.
- Each run about one second; 60 runs in about a minute.

## Readings

Outcome counts; for each statistic, its mean in each outcome group, and how well the best single threshold on it separates self-limiting from the rest (share classified correctly against
the share of the larger group, which a rule that always says "not self-limiting" would get). A sheet of every self-limiting body.

## Predictions

- Self-limiting in 15% to 35% of tables.
- Self-pull matters most: collapse tables have the strongest mean self-pull (they pack tight and strain), unlimited the weakest, self-limiting in between.
- At least one statistic separates self-limiting from the rest better than chance by 10 points or more.
