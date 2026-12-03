# C344 · Disclosures

C342's code (capacity 2, push −0.2 to 0.2, N 400) plus a triangular pull Q in a band 0.2 to 0.45 for every pair; neighbour search replaced with all pairs (identical numbers at Q 0, so the change is safe).
**Faulty reading**: the declared groups-of-units reading used a link distance of 0.2, longer than the lattice's unit spacing (0.13), so it joins the lattice into one group too and reported 1 group everywhere;
it cannot tell a lattice from a body. The verdicts on groups are by eye from the sheet. Not fixed in a Part 2: the empty share separates the two cases, and the pictures leave no doubt that each world holds one body.
The long pull acts on bonded and unbonded pairs alike, which is why capacity is bypassed (a design choice, now known to matter). 7 of 16 runs hit the cap (all at Q 0 and 0.02).
