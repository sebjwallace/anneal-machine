# C224 · The balance checked: design and expectations

Written before any code was run. Date: 2026-11-30. The owner asked for checks on C223 before relying on it.

## What is being checked

C223 found that completion and separation are two sides of one balance: below a similarity threshold, strain outweighs
support and similar experiences get separate codes (more apart than chance); above it, support wins and they merge. The
owner liked the symmetry. **The worry**: the rule chosen for strain ("lose one for each refused symbol") mirrors the rule
for support ("gain one for each shared symbol"), so the symmetry may have been put in, not found. Four checks:

1. **How much a refused symbol counts (w).** Drive = wiring + shared learned symbols − w × refused learned symbols, for
   w = 0 (plain), 0.25, 0.5, 1 (C223), 1.5, 2, 3. If the balance is real, the boundary should slide smoothly with w, and
   separation beyond chance should appear for any w > 0, not only at w = 1.
2. **Real dynamics instead of "top 4".** Pool cells come on stochastically (temperature 0.2) with their drive, less a push
   from every other pool cell that is on (1 each), less a threshold (0.5), for 60 sweeps. Whatever is on is the code. The
   code's size is not fixed. Overlap is measured as shared cells over all cells in either code. w = 1.
3. **A gap is not a contradiction.** Store one experience. Then give a cue sharing s of its six places, either with the
   other places **blank** or with **different symbols** written there. If the balance is real: blanks let the stored
   assembly complete from s places (completion); contradictions push it out below a threshold (separation). Same s,
   opposite outcomes.
4. **Does experience move the boundary?** Before the test pair, store a family of F experiences (F = 0, 3, 8) that all
   share the same 3 places with the first of the pair, with the other 3 varied. Then show a new experience sharing s
   places with it. Does a larger family pull new experiences in (the boundary moves down), or not?

Everything else is C223's setup: six places of 12 symbols, a pool of 100 cells with random wiring from about a fifth of
the symbol cells, codes of 4 (in checks 1, 3, 4), one forming step per experience, 300 trials per point.

## Expectations

1. The boundary slides up as w rises: at w = 0, merging from about 3 shared; at w = 3, perhaps never below 5. Separation
   below chance for any w > 0.
2. The same shape under real dynamics, noisier, with codes of varying size.
3. Blanks complete at every s ≥ 3; contradictions separate below about 4.
4. A family pulls new experiences in more readily: the merge point moves to fewer shared places.

If (1) shows separation only at w = 1, or (2) loses the shape, the symmetry was built in.
