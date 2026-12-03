# C308 Part B3 · A second source on a wider sheet

Written after Parts A to B2 ran, before this part ran. Date: 2026-12-02.

## Why

Part B1 put a second source of A at the right edge of the 64-wide sheet. A in the middle stayed above the first threshold everywhere
(the two gradients overlap: decay length 16 on a sheet only 4 decay lengths wide), so every cell took band 0 along A: the left-right axis
was erased rather than mirrored. My arithmetic put the middle on the knife-edge of the threshold (about 0.27 against 0.27); it fell on the
wrong side. Mirror duplication needs room between the sources for the gradients to fall through the thresholds. A null caused by the size
chosen, so: a disclosed new part.

## The change

A sheet **128 wide** (64 tall), everything else as before: the same thresholds (absolute: A's values at x = 21 and 43 from one source), the
same decay lengths, noise and chemistry (new per-cell draws, as the sheet is new), 5 seeds. Two arms: **one source** (left edge) and **two
sources** (left and right edges).

## The arithmetic

One source: bands 0 (x < 21), 1 (21 to 43), 2 (beyond 43, most of the sheet), so a wide band-2 region. Two sources: A in the middle (x = 64) is
about 2 × e^(−4) ≈ 0.04, below the second threshold (A at 43, about 0.07): so **0-1-2-1-0**, the pattern mirrored about the middle, with organisers
at four vertical boundaries and repeats placed symmetrically: mirror correlation high (above 0.7), and the right half a copy of the left.
