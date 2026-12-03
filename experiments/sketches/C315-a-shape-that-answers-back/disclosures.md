# C315 · Disclosures

## Model and crutches

New: tissue on a 128 × 128 space, C306's chemistry only on tissue cells, diffusion only between tissue cells (zero flux at the tissue's edge in Part 1); growth by hand
rule: an empty cell touching the tissue becomes tissue with a set chance when its most activated tissue neighbour is above the tissue's mean activator (loop), or with a
quarter of that chance whatever the chemistry (control); new cells copy that neighbour's chemistry. The starting disc, chances, interval and target set beforehand.

## Changed after the first run (disclosed)

- **Part 2** (after Part 1's growth stopped): the second chemical drained into empty space. My note called it an inhibitor; **it isn't**: in Schnakenberg's reaction it is the
  activator's fuel (consumed by u²v). Draining it starved the edge; no growth.
- **Part 3**: the second chemical supplied from outside at 1.8 (note written before it ran). The activator ran away at the fed edge: values undefined (detected because the
  "spots" count equalled the area, possible only with an undefined mean). Its pictures were removed.
- **Part 3b**: a retry at 1.2. **I ran it before writing its note** (hypothesis-part3b.md says so); it blew up the same way. A breach of the hypothesis-first practice for this
  retry, disclosed here.
- Three parts after the first are more than the practice usually needs; the main finding is Part 1's.

## Weak spots in the code and design

- **Compactness** (perimeter² ÷ area with the perimeter counted in cell edges) is inflated by rough edges: the control's ragged blob scores higher than the lobed bodies, so it
  doesn't measure lobing. The pictures carry that reading.
- **Arms** (pieces crossing a ring at 70% of the furthest reach) is crude for small bodies.
- No check for undefined values in the chemistry; Parts 3 and 3b's blow-up was found from an impossible reading.
- Five seeds; one growth interval; the loop arms stopped at the step limit, so "stopped" means no growth in the final stretch as seen in the pictures and areas, not a measured
  rate (I didn't log growth over time).
