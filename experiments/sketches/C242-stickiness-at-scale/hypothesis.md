# C242 · Stickiness at scale: design and expectations

Written before any code was run. Date: 2026-12-01. The last re-check of the foundations on the larger substrate, agreed
with the owner.

## Where this comes from

**C227** (one cell per symbol per place, an assembly cell per item): when the evidence on the page doesn't decide,
whatever was on before does (history in the state, the owner's stubbornness or resilience). With balanced evidence the
incumbent won 99 to 100% of the time; with lopsided evidence (3 places against 1) the page won, though a minority
incumbent survived alongside in about one run in six. Noise erased history (7% history effect at the warmest setting).
How strongly symbols excluded each other made no difference (CLM-87).

## The question

On the larger substrate, does history still decide when evidence doesn't, does the page still win when it is lopsided,
and do noise and exclusion still act as C227 found?

## Setup

This folder's own copies of the lab substrate and of C240's layout and forming. Six places, 12 symbols, columns of 64
cells; each run forms 10 random items with strain felt (C239), s = 4, two of which, X and Y, differ at every place.
Dynamics: θ 1.5 s, exclusion by cell.

**Evidence**, C227's nine compositions: (X's places, Y's places) = (4, 0), (3, 1), (2, 2), (1, 3), (0, 4), (2, 0),
(1, 1), (0, 2), (0, 0); those places held with X's or Y's symbol (whole columns), the rest free.

**Three starting states**: X's cells on, Y's cells on, nothing on. Then 100 sweeps.

**End state**, read at the free places: X is present if at least half of X's cells there are on, likewise Y; "other" if
another symbol holds a free place and neither is present; "nothing". **History effect**: the share of paired runs (the
same items and page, started from X and from Y) that end differently.

**Settings**: temperature 0.05, 0.1, 0.2, 0.3 (× s) with exclusion 3 per rival cell (as C238 to C241); and exclusion 1.5
and 6 at temperature 0.1. 50 runs per composition, start and setting.

## Expectations, worked out from the numbers (to be checked, not to steer)

On this substrate an item holds itself up through its own cells, and holds each free place with s cells, which exclude
a rival by 3 per cell: 12 against any rival cell there.

- **Balanced evidence (2, 2), (1, 1), (0, 0):** the incumbent's free cells have support from its own held places and
  from each other (12 or more against θ = 6); the rival's are called by its own held places but refused by the
  incumbent's cells. History decides, as in C227.
- **Lopsided evidence (3, 1) from Y:** X's free cells have 12 support from its three held places and lose 12 to Y's cells
  at each free place: drive 12 − 12 − 6 < 0. Y's free cells hold each other up (support 4 + 7 = 11 > 6). So I expect
  **Y to hold against the page**, where C227 let X win. Even at (4, 0), Y's free cells hold each other (7 > 6) and X's
  are refused (16 − 12 − 6 < 0): **the incumbent may resist any evidence the page can give.** If so, the larger
  substrate is much stickier than C227's: stubborn rather than resilient.
- **Noise** should erase it as before, but needs to be strong enough to knock out several of the incumbent's cells at
  once.
- **Exclusion** should matter here, unlike C227: weaker exclusion (1.5 per cell) should let lopsided evidence win;
  stronger (6) should make the incumbent even harder to move.
