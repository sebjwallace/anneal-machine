# C243 · Shared structure in families: findings

Run: `node run.js` (about four minutes); `node lab/test.js` first, eight tests. Deterministic. Design and expectations
in hypothesis.md, written before any code was run. Date: 2026-12-01.

**One check added after the first run (disclosed):** recall blurred even where members barely shared cells. The check
repeats recall on the same substrates (same seeds, identical structure) at two cooler temperatures. The main table is
unchanged from the first run (`out-first-run.txt`). The check also exposed a flaw in the design, below.

**A flaw in the recall measure for a core of 4 (disclosed, not fixed):** with a core of four places, a member has only
two varying places, so the recall cue is its own cells at **one** place: 4 cells of support, below θ = 6. At the usual
temperature the member came back only through noise; cooler, nothing came back at all (0% clean, 0% blurred). The core-
of-4 recall numbers are therefore not a fair reading of precision and are left out of the conclusions. The core-of-3
cue (two places, 8 cells) is above threshold and stands.

**Accepted crutches:** families built by the code (a fixed core plus random symbols); forming by "the s most driven cells
win", once per member; λ, θ, T and exclusion set by hand; the recall page in context (the code writes the member's own
cells).

## In short

- **A shared part forms only when strain is loosened, and seeing more members splits it rather than growing it.** For
  every setting with strain on, the number of separate cell sets a family uses at its core rose with the number of
  members. Repetition didn't tighten a shared core.
- **With strain switched off, one shared part forms per family, but it is shared with other families too** (58 to 100%
  of core cells leak across). The boundary between families goes with it.
- **Sharing costs recall.** Recalling one member from part of its own cells gets worse as its family grows and as strain
  is loosened, and the errors are blurs: the shared cells call every member that shares them.
- **The cause, as far as these runs show:** strain counts a family's own variety as contradiction. Every member's
  different symbol at a varying place refuses the cells the members would share, so the variety that defines a family
  pushes its members apart.

## Results (10 runs per setting; 8 families per run, all members interleaved)

Shared part: separate cell sets a family uses in each core column (1 = one shared part; N = nothing shared). Group:
members per core cell. Leak: core cells also used by another family. Recall (core of 3 only, see the flaw above): a
member from its own cells at two of its three varying places; clean / blurred.

**Core of 3 places**

| λ (strain) | N = 2 | N = 4 | N = 8 | N = 16 | leak | recall clean, N = 2 → 16 |
|---|---|---|---|---|---|---|
| 1 (felt, C239) | 1.8 | 3.0 | 4.8 | 7.3 | 1 to 4% | 88%, 82%, 53%, 21% |
| 0.75 | 1.0 | 2.0 | 3.5 | 5.5 | 3 to 9% | 90%, 71%, 43%, 12% |
| 0.5 | 1.0 | 1.7 | 2.5 | 3.7 | 4 to 18% | 90%, 66%, 35%, 6% |
| 0.25 | 1.0 | 1.2 | 1.7 | 2.3 | 21 to 47% | 86%, 62%, 28%, 3% |
| 0 (plain) | 1.0 | 1.0 | 1.0 | 1.0 | 58 to 100% | 67%, 19%, 1%, 0% |

**Core of 4 places** (shared part only; recall not read, see above)

| λ | N = 2 | N = 4 | N = 8 | N = 16 | leak |
|---|---|---|---|---|---|
| 1 | 1.0 | 1.8 | 2.9 | 3.9 | 0 to 2% |
| 0.75 | 1.0 | 1.6 | 2.3 | 3.2 | 1 to 4% |
| 0.5 | 1.0 | **1.0** | 1.8 | 2.3 | 6 to 14% |
| 0.25 | 1.0 | 1.0 | 1.1 | 1.4 | 25 to 45% |
| 0 | 1.0 | 1.0 | 1.0 | 1.0 | 54 to 93% |

Group sizes and every row in `out.txt`.

## More members split the shared part

With strain on (any λ above 0), a family's core is shared in small groups, and the number of groups rises steadily with
the number of members: with a core of 3 at λ = 0.5, 1.0 set for 2 members, 1.7 for 4, 2.5 for 8, 3.7 for 16. The
closest thing to one shared part that holds its own family and no other is a core of 4 at λ = 0.5: one set for four
members with 7% leak, but it has split into 1.8 sets by 8 members and 2.3 by 16.

The worked numbers in the hypothesis predicted this shape: a core cell already used by m members is refused at the
varying places by every one of them (about 4 m (6 − c) refusals), so each member added makes the shared cells harder to
reuse, and the next member goes elsewhere. They underestimated how much sharing would happen. Even at full strain with a
core of 3, members shared some cells (1.8 sets for 2 members, a group of 2.2 at 16 members), where I predicted none.
The reason: with 12 symbols, two members also agree at one of their varying places about a quarter of the time, which
makes four shared places, C239's merging boundary.

## With strain off, families run into each other

At λ = 0 every family's core is one shared part, at any size, which is what a shared part was meant to be. But it is
also shared with the other families using the same symbols in the same columns (58% of core cells at 2 members, 90 to
100% at 8 and 16): the substrate is back to one cell set per symbol, C239's collapse. Between λ = 0.25 and 0, leaking
across families rises steeply. There was no setting where one shared part per family formed, stayed whole as the family
grew, and stayed within the family.

## Sharing costs recall

Recalling a member from two of its own varying places (core of 3) was clean 86 to 90% for families of two at any
λ above 0, and fell as families grew: at λ = 1, to 53% at 8 members and 21% at 16; looser strain fell faster (6% at
λ = 0.5, 0% at λ = 0, at 16 members). The errors were blurs: the core cells that come back are shared, and they call the
varying cells of every member that shares them, so the left-out place fills with several members' symbols.

The check shows part of the blur is noise filling the core places (C241's finding): at half the temperature, recall at
λ = 1 with 16 members rose from 21% to 42% clean, at λ = 0.5 from 6% to 20%. Most of it is structure. At 16 members the
core columns are also nearly full (16 members × 4 cells in 64-cell columns, before other families), so crowding adds to
sharing there.

## What it means

- **On this substrate, with this forming rule, shared parts don't grow from repetition.** That cuts against the owner's
  picture, in which repeated co-occurrence tightens a shared part into an abstraction (Hebb's rule doing Sagan's
  intercomparison). Here repetition with variety does the opposite.
- **The rule can't tell variety from contradiction.** When a family's members differ at a place, the forming rule reads
  each difference as a refusal of the cells they share. But a member with a different symbol at a varying place doesn't
  contradict the family; that place is simply where the family varies. Strain was designed to separate things that
  conflict (C223, C239), and it does, but it also separates members that merely vary.
- **This points at the owner's own idea about what stays constant and what varies** (his frames and learned inhibition
  notes): things alike in type that vary in one place should attract where they agree and compete only where they
  differ. Here, the difference at a varying place makes the whole member refuse the agreeing part. A substrate that
  formed shared parts would need, somewhere, to know that a place varies within a family without treating that as a
  conflict. This experiment doesn't say how.
- **And sharing has a real cost:** the more a family shares, the less any one member can be told apart from part of
  itself. A shared part helps with what members have in common and hurts with what makes each one itself. That is the
  generic-versus-specific spectrum the owner described for columns and layers, met here at the level of one substrate.

## What was given by hand (how much to trust it)

The families (cores and members made by the code, with random varying symbols); forming by the top-s rule, once per
member, all members interleaved; λ as a single number on refusals; the recall page in context; θ, T and exclusion.
Recall for a core of 4 is flawed (one-place cue below threshold) and not used.

## Noted, not pursued

The owner's guidance after this experiment: the line is exploratory, novelty search, not objective search. Abstraction
from overlapping memories is not a target to engineer towards. It is noted here as not seen, and the experiments move
on to other changes of the substrate's structure and properties, in case it turns up somewhere else, or something better
does. So the following are recorded as questions, not next steps:

- whether anything in a substrate can tell "varies within a family" from "contradicts";
- recall of a core of 4 with a cue above threshold;
- whether shared structure would appear in a substrate built differently (for example in layers, from generic to
  specific).
