# C473 · Disclosures

## Crutches
**Carried in:** C472's sim (C468's growth at the heartbeat, parking, C463's charge), with the cut switched off.

**Added:**
- The kick set per run.
- A log of where cells fire on their own.

**Removed:** none.

## Possibly faulty or misleading
- **Arm counts and form descriptions** are by eye from `sheet-at-400.png`. The automatic growing-points measure (births grouped within 0.12) failed: it lumps a small body's whole rim into one group. Its numbers are in `out-measures.txt` but aren't used.
- **Comparing at 400 cells** compares at very different times: 4,500 to 42,000 steps.
- **Seeds:** two per kick. The neighbouring kicks overlap, so a single run doesn't fix where one form ends and the next begins.
- **The collision count** in the logs is unused here.

## Fit with the main line (genome → expression engine → phenotype)
As C468: growth emulated by parking cells. The kick would be a gene number.
