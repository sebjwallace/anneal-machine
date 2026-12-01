# Experiments backlog

One file per item, so nothing parked gets lost and any item can be handed to someone (or an agent) cold. Three kinds of
item: **frontiers** (directions calling to be explored, `F-`), **gaps** (something missing that keeps showing up, `G-`)
and **parked experiments** (concrete next experiments, `B-`).
Started 2026-12-01. The earlier single list (up to C91) is kept as [earlier-list.md](earlier-list.md).

## Choosing what to pick up (the owner's guidance, 1 December 2026)

**By default, pick the item that reaches the most fundamental mechanics**: the deeper, more elemental structures whose
discovery would explain a whole range of other findings, rather than niche, surface-level phenomena. A sign of a
fundamental item: its answer would explain or connect several results already in the ledger, the way self-balancing
(C275 to C277) turned out to do the job tiring had been doing by hand, showing tiring to be one surface form of a deeper
mechanic. Frontiers and gaps usually rank above parked experiments for this reason; among parked experiments, prefer those
that test a mechanism over those that refine a detail. The exploratory rules still apply in full: map, don't tune; aim
for no particular result.

## How it's kept

- **Adding:** whenever an experiment parks something worth coming back to ("Noted, not pursued"), it gets a file here:
  the question, what's known, a starting design, what it builds on, anything to watch out for. Small asides stay in the
  experiment's own findings.
- **Status:** parked, taken (by which experiment), done (answered by which experiment), or retired (overtaken, or the
  owner set it aside). Items are updated, not deleted, so the trail stays.
- **The line is exploratory.** An item is a question, never a result to get. Some items record the owner's own ideas
  that he asked not to chase; those say so and wait for him.

## Rules for whoever picks one up

The same as every experiment: a new folder `experiments/sketches/Cnnn-name/` with its own copy of the lab code (nothing
shared); `hypothesis.md` written before any code runs; `run.js`, `out.txt`, `results.json`, `findings.md`, `README.md`;
any change or check after the first run disclosed, first-run outputs kept; a fixed iteration limit on any loop that
might not halt; the ledger updated (`docs/ledger/records.js`, then `node docs/ledger/build.js`); dates fine, no times.
Then mark the item here as taken or done.

**Say where it sits (from 1 December 2026, the owner's request):** every hypothesis carries one line, written before the run,
placing the experiment on the spectrum from **exploratory** (trying something new to see what turns up) to **objective
search** (trying variations to reach an intended result), or **in between**, with a sentence on what, if anything, it's
seeking. Experiments before C279 aren't labelled.

**Hunting for the balance (from C270):** across the arc, interesting behaviour has tended to live in a narrow balance
of settings, with dead outcomes either side. Where an item may depend on a balance, map the setting across its range in
even steps chosen beforehand and report every step, rather than tuning one setting until something appears; say how
wide the band was where anything happened.

**A caveat that runs through many items:** C269 found that the blinking, rhythms, resonance and regions of C249 to C268
were driven by held cues relighting tired memories. Items built on those results should say which findings depend on a
held cue, and consider flashed cues too.

## Frontiers

| item | title | raised by | status |
|---|---|---|---|
| [F-01](F-01-a-substrate-that-keeps-its-own-balance.md) | A substrate that keeps its own balance | big-picture review after C274 | open (C275, C276, C277 done; see B-25, B-26) |
| [F-02](F-02-the-substrates-own-life.md) | The substrate's own life | big-picture review after C274 | open (C277: robust circulation; see B-26) |
| [F-03](F-03-a-balance-for-structure.md) | A balance for structure | C280 | open (the next chapter) |

## Gaps

| item | title | raised by | status |
|---|---|---|---|
| [G-01](G-01-co-occurrence-never-learned.md) | Co-occurrence never learned | big-picture review after C274 | open (C279, C280 done; see F-03) |

## Parked experiments


| item | title | parked by | status |
|---|---|---|---|
| [B-01](B-01-between-latch-and-dark.md) | Between latch and dark | C269 | done (C269 Part 3) |
| [B-02](B-02-second-cue-on-a-latch.md) | A second cue on a latched sheet | C269 | parked |
| [B-03](B-03-spill-into-uncued-memories.md) | The spill into uncued memories | C268, C269 | parked |
| [B-04](B-04-rivalry-reach-and-sparser-sheets.md) | Rivalry with a different reach, and sparser sheets | C255, C268 | parked |
| [B-05](B-05-a-push-on-a-broken-sheet.md) | An outside rhythm on a broken-up sheet | C264, C266, C268 | parked |
| [B-06](B-06-is-a-rhythm-a-memorys-own.md) | Is a memory's rhythm its own? | C265 | parked |
| [B-07](B-07-selection-by-rhythm.md) | Selection by rhythm (the owner's idea, held loosely) | C264, C265 | parked |
| [B-08](B-08-chains-and-rings.md) | Chains and rings of memories | C266 | parked |
| [B-09](B-09-avalanches-and-the-edge.md) | Avalanches and the edge | C262 | partly done (C262 Part 2) |
| [B-10](B-10-activity-flowing-along-connections.md) | Conserved activity that flows along connections | C263 | parked |
| [B-11](B-11-seeded-domains.md) | Seeded domains | C261 | parked |
| [B-12](B-12-heat-and-plasticity-variants.md) | Heat and plasticity variants | C259, C260 | parked |
| [B-13](B-13-modulation.md) | Modulation: something fundamental, not bolted on | owner, after C244 | parked |
| [B-14](B-14-a-trace-tipping-rivals.md) | A trace of use tipping rivals | C257 | parked |
| [B-15](B-15-changing-the-cue-partway.md) | Changing what's cued partway through | C251, C253, C254 | parked |
| [B-16](B-16-varies-or-contradicts.md) | Telling 'varies' from 'contradicts' | C243 | parked |
| [B-17](B-17-forming-with-pairs-in-reach.md) | Self-forming with usual pairs in reach | C252, C258 | done (C279) |
| [B-18](B-18-the-in-between-window.md) | The in-between window | C270 | done (C271) |
| [B-19](B-19-grown-assemblies-meet-a-world.md) | Grown assemblies meet a world | C271 | done (C272) |
| [B-20](B-20-activity-that-keeps-itself-going.md) | Activity that keeps itself going | C269 Part 3 | parked |
| [B-21](B-21-connections-that-grow-by-rules.md) | Connections that grow by simple rules | owner (architecture) | done in part (C274) |
| [B-22](B-22-wiring-cost-and-modules.md) | Wiring cost and modules | owner (architecture) | parked |
| [B-23](B-23-kinds-sorting-follow-ups.md) | Kinds and sorting: follow-ups | C273 | parked |
| [B-24](B-24-receivers-and-senders-follow-ups.md) | Receivers and senders: follow-ups | C274 | parked |
| [B-25](B-25-self-balancing-follow-ups.md) | Self-balancing: follow-ups | C275 | parked |
| [B-26](B-26-what-the-circulating-sheet-does.md) | What the circulating sheet does | C277 | parked |
| [B-27](B-27-diversity-of-set-points.md) | Diversity of set points | owner's homeostatic picture, after C277 | done (C278) |
| [B-28](B-28-heat-through-self-regulating-parts.md) | Heat through self-regulating parts | owner's homeostatic picture, after C277 | parked |
| [B-29](B-29-pruning-as-the-counterforce.md) | Pruning as the counterforce | owner, after C280 (frontier F-03) | parked |
