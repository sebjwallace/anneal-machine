# C477 · Disclosures

## Crutches
**Carried in:**
- C476 Part 2's tissue: flat leak, gain spread, source tracking.
- C462 cohesion.
- C466's slow average and two thresholds.

**Added:**
- The border signal:
  - Part 1: driven from opposite sides.
  - Part 2: at least 85% of touching cells resting when the cell fires.
- The border type and its pull per arm, as the gene's pair terms.

**Removed:** none.

## Possibly faulty or misleading
- **Part 2's check settled a detail before any arm ran.** "Resting" includes cells that fire in the same step, and the check runs after the whole step's firings are set. The first version (earlier steps only, in list order) found one border cell.
- **A run-launch slip:** the first launch of the arms forgot to pass the spread, so it ran the 2% spread twice and wrote no logs. It was stopped and relaunched correctly. Its outputs were overwritten by the correct runs.
- **The slow average** assumes about one firing per 40 steps (`share += (opp − share) × 40 / memory`), so the memory is only roughly 1,500 steps.
- **"Near a seam"** counts a border cell that is on a seam or next to a seam cell, which is generous. Seams themselves are two cells wide, one on each side.
- **Pieces** are unit cells grouped by touching within 0.05. Loose border cells aren't counted.
- **The engine's kind array** is changed in the hook, as in C466.
- **Seeds:** two per setting.

## Fit with the main line (genome → expression engine → phenotype)
- The border type is a kind the engine reads, with its pulls in the gene.
- The border signal and the charge are in the sim's hook, with their numbers in the gene (`border`, `domains`, `charge`).
