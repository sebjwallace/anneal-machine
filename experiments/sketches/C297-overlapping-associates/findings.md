# C297 · Overlapping associates: findings

Run: `node lab/test-gated.js` (9 tests) first; then `WORLD=families|none node run.js` (about 10 minutes each). The check:
`CHECK=1 WORLD=… node run.js` (writes `check-*.txt` only; it reproduced the learning exactly). Deterministic. Design in
hypothesis.md, written before the run code. Date: 2026-12-02. **Where it sits: exploratory. The main run went as designed;
the check was added after it and is disclosed.**

## In short

**The substrate didn't choose between a hub's two associates. It bound them. When a hub was cued, its associates came
back together far more often than chance (both came in 5 of 105 cues, against 0.4 expected if each came independently),
and every time they came *at once*, never one after the other. They had wired to each other although the world never showed
them together on purpose (88 gates between siblings, about 4 per family against 0.9 in the control). The check shows how:
during learning, when a hub was shown with one associate, the hub relayed the absent one in 10.6% of episodes (1.4% for a
thing outside the family), and the cells on together grew links. So the substrate filled in the family from what the world
showed, a link nobody taught, and recall then treats the family as one unit. The links ran one way in practice: associates
never brought their hub back (0 of 126 cues, at every gain). The hub, shown twice as often, sits under higher thresholds
(offsets 3.14 against 2.38). No wandering appeared: tiring did not turn recall into a sequence within 150 sweeps (2 switches
in 315 hub cues). Modulation raised recall and noise together, as in C295, and brought no choice.**

| | families world | control (random pairs) |
|---|---|---|
| gates: hub–associate (into hubs / into associates) | **799** (357 / 442); 19.0 per link | 36; 0.9 per link |
| gates between siblings (never shown together on purpose) | **88**; 4.2 per family | 19; 0.9 per family |
| other gates, per ordered pair of things | 0.26 | 0.37 |
| learned offsets: hub cells / associate cells / the loner | **3.14 / 2.38** / 0.34 | 2.62 / 2.28 / −0.33 |
| during learning, absent sibling active when hub shown with one associate | **10.6%** of 965 episodes (outside thing 1.4%) | 4.3% of 23 (outside 2.4%) |

Hub cues (105: each of 21 hubs 5 times; 150 sweeps free) and associate cues (126: each associate 3 times):

| gain | world | hub cue: B / C / either | both (independence predicts) | at once / one after the other | switches | associate cue: hub / sibling | a given other thing |
|---|---|---|---|---|---|---|---|
| 0 | families | 5 / 8 / 8 | **5 (0.4)** | 5 / 0 | 2 | **0** / 2 | 0.3% |
| 0 | control | 0 / 1 / 1 | 0 (0.0) | 0 / 0 | 0 | 0 / 1 | 0.8% |
| 0.1 | families | 10 / 9 / 15 | 4 (0.9) | 4 / 0 | 0 | 0 / 2 | 1.2% |
| 0.1 | control | 0 / 8 / 8 | 0 | 0 / 0 | 0 | 0 / 2 | 1.7% |
| 0.2 | families | 12 / 9 / 16 | 5 (1.0) | 5 / 0 | 0 | 0 / 6 | 2.4% |
| 0.2 | control | 0 / 10 / 10 | 0 | 0 / 0 | 0 | 0 / 5 | 3.1% |

- **Recall is weak overall.** Links are thinner than C296's pairs (19 gates per link against about 46), and a hub cue
  brought either associate in only 8 of 105 cues at gain 0. At the module level (the check, one pass at gain 0), a hub cue lit
  its associates' modules 3.0% of the time against 2.4% in the control: over 150 sweeps the floor of things lighting by
  themselves is close. The family shows up in *things* becoming active (2 of 4 modules at once), not in single modules.
- **The control's floor is uneven.** At gains 0.1 and 0.2, one or two control "associates" lit repeatedly (8 and 10 cues,
  only ever C). So at those gains the families' single counts are not clearly above the control; what stays clear is
  **both together** (4 to 5 against 0) and its timing (always at once).
- **Bound, not chosen:** wherever both associates came, they were on in the same sweep at least once, and never only one
  after the other. Choice would have shown as "one or the other", below independence for "both"; the counts are above it.

## Reading it

**Filling in the family.** The world showed hub with B, and hub with C, never B with C. But once hub–B and hub–C routes
existed, showing the hub with B also relayed C (about one episode in ten), and the local rule, which grows links between
cells on together, then linked B and C. It's learning one step beyond what was shown: the substrate inferred that things
sharing an associate belong together. It's the same rule as before, only acting on what the substrate itself produced.

**Why binding, not choice.** Choice needs the two associates to restrain each other. Here they excite each other through the
sibling links they grew, and modulation (C295's form, along each cell's own sources) restrains a module only through what
it listens to; associates listen to the hub and to each other, so a busy sibling restrains its sibling *and* is what drives
it. Within the gains tried, excitation won.

**Why the hub isn't recalled from its associates.** The hub is shown twice as often (it is in both of the family's
pairings), so self-balancing restrains it more (offsets 0.76 higher than its associates', against 0.34 in the control),
and its cells must listen to two associates with the same four slots (8.5 gates per link into hubs against 10.5 into
associates). An associate's cue, with half the routes, can't lift a more restrained hub. The regulator turned "seen more
often" into "harder to wake", the opposite of what frequency usually means for memory.

**No wandering.** Tiring could have let a cued family move on (B tires, the hub or C takes over), but recall was too weak
and brief for a sequence to form: what came, came at once and faded.

## What it means (observations for the table)

- **Associations the world didn't show:** with overlapping associates, local co-activity learning links things that share
  an associate (siblings), through relay during learning (10.6% against 1.4%), without them ever being shown together.
- **Overlap binds rather than competes:** a hub's associates are recalled together, never one after the other; local
  inhibitory modulation at these gains doesn't turn that into choice.
- **Frequency restrains:** a thing shown more often is held under higher thresholds by self-balancing and is not recalled from
  its associates.

## Noted, not pursued

A world where associates are shown apart in time (would sibling links still grow?); stronger or different modulation (or
modulation between siblings) against binding; chains (A–B, B–C, C–D) to look for wandering, with recall strong enough to
sustain it; a regulator that doesn't penalise frequency (set points, B-44); more seeds and more cues per hub.
