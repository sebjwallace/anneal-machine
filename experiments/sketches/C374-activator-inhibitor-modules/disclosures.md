# C374 · Disclosures

## Crutches carried in
C373's (growth clock, body share-out, commit at a set step, role forces), with the spacing step replaced. The activator–inhibitor rates and spreads were chosen in three pilots on C373's settled tissue, looked at as pictures. Role levels by hand: core above half the activator's maximum; middle within 2 sp of a core cell.

## Places the code could be wrong
- `run.js` is C373's edited by text substitution (checked: old spacing names gone, syntax checked). The activator is stored in C373's `u` array.
- Modules are counted as core clusters of at least 3 cells; units that fuse through their middle layers still count separately, so the count misses fusion (seen by eye at w 3).
- The pilots ran on a fixed tissue; the experiment runs the reaction on a moving one (30 rounds a step). It worked, but the two are not the same.
- Seeds offset by 74 from C373's.
