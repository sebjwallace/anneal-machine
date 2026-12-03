# C388 · Disclosures

## Crutches carried in
The connectome is generated from C387 (wall endings) by `build-connectome.js`: local links undirected with delay 1; fibres one way, one link per joined pair of cells, weight = number of grown fibres on it, delay = length / 3 sp (signals at about one local link per step). The cell model (Greenberg–Hastings, one step active, 8 steps refractory) and the start (all centre cells of the lowest-numbered red unit) are set by hand.

## Places the code could be wrong
- Fibre delays use the median-length fibre of each group, drawn on its routed path; one fibre in tissue 2 has delay 79 (a long route).
- Arrival at red units counts any centre cell of the unit firing; at θ 1 most arrivals are by the local wave, not by fibres.
- The video draws each fibre pulse at its position along the path by elapsed fraction of its delay; the pulse's effect happens at arrival in the simulation, as drawn.
