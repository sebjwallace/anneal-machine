# C385 · Disclosures

## Crutches carried in
The frozen composite tissue; roles read from region and sub-kind (centre, wall, ring, other); units as C381; walls given to the unit of the nearest centre cell within 3 sp; a budget of 6 connections per cell; the role table by hand.

## Places the code could be wrong
- Readings count only edges between cells in units; wall cells beyond 3 sp of any centre (the grey mesh) are outside units, so their edges are left out of the inside share.
- Edges are undirected (the union of each cell's six choices), so a cell can have more than six.
- Modularity is computed over cells in units with units as communities (the given partition, not a best partition found by search).
