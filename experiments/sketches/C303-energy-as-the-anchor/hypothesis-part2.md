# C303 Part 2 · Energy with a corrected excitability scale

Written after Part 1 and before Part 2 ran. Date: 2026-12-02.

## Why

Part 1: every energy arm stayed dark for all 50,000 sweeps (no links, activity 0, energy full). The scale was wrong: a full cell's
offset was −5, and a silent module needs about −5.3 to −5.5 before a chance firing can ignite it (C298, C299); at −5 single cells
fire rarely (about one somewhere on the sheet every 65 sweeps) and never light their module. A null caused by the structure chosen,
so per the practice: change it in a disclosed part.

## The one change

Offset = **15** × (0.5 − energy) instead of 10: full energy gives −7.5 (a silent module's gate margin cancelled: a full module is ready
to fire), half gives 0, empty +7.5. Everything else as Part 1, the same four energy arms. (The target arm is unaffected and not rerun.)

## The arithmetic

A full cell now fires readily; firing spends 0.02 a sweep; a module should drop out once its cells fall below roughly E = 0.85 (offset
−5.3). So cells should hover near E ≈ 0.85, where refilling (supply × 0.15) balances spending: activity ≈ supply × 0.15 / 0.02 = 7.5 ×
supply, about **0.004, 0.011, 0.034** at the three supplies, the high supply near the old target. Upkeep of 12 links (0.0006) exceeds the
low supply's refill at E = 0.85 (0.000075) eight times over, and the middle's (0.000225) nearly three times: **heavily wired cells
should starve at low and middle supply**, so I expect little wiring there, and more at high supply. Bursts and exhaustion cycles remain
possible.

## What counts

As Part 1.
