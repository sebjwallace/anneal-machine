# C293 · Local modulation: findings

Run: `node lab/test-gated.js` first; then `PART=a node run.js` and `PART=b node run.js` (about 8 minutes each, side by
side). Deterministic. Design in hypothesis.md, written before the code. Date: 2026-12-02. Backlog B-46, brought forward in
the modulation thread. **Where it sits: exploratory. Nothing was changed after the run, and no checks were added.** One
omission to disclose: the flood of quarter 0 ran (sweeps 3,000 to 3,200) but the code reads only sweeps 2,000 to 3,000, so
its effects weren't measured (see disclosures).

## In short

**Sending discomfort along the wiring instead of broadcasting it by region changed what modulation does. With local
inhibition that carries direction, the whole-sheet lock-in of C291 never came, even at gains well past where C291 locked
in. Instead the sheet broke into a mosaic: busy modules and dark modules side by side, and modules joined by a bundle
turned from moving together to moving against each other (from +0.20 at weak gain to −0.20 and −0.25 at gain 0.8):
competition along the wiring, not between regions. And at the weakest gains, local inhibition gave the first hint in this
thread of the owner's picture: in all four runs at gains 0.05 and 0.1, collective discomfort was lower (5.5 to 7.5) than in
both unmodulated runs (8.4 and 12.9). Excitation still tipped, now in a strange order: dark, then a churning checkerboard,
then flooded, then dark again.**

| coupling, signal | 0.05 | 0.1 | 0.2 | 0.4 | 0.8 |
|---|---|---|---|---|---|
| none (gain 0) | near set points, 8.4 / 12.9 | | | | |
| inhibitory, signed | near, **7.5 / 5.5** | near, other, **6.7 / 6.5** | near, 10.8 / 11.3 | **mosaic**, 29.0 / 27.1 | **mosaic**, 49.0 / 49.3 |
| inhibitory, unsigned | near, 8.5 / 9.2 | near, other, 9.2 / 8.5 | busier, 24.3 / 22.1 | dark | dark |
| excitatory, signed | dark | **churning checkerboard**, 146 / 128 | flooded | dark | dark |
| excitatory, unsigned | mostly dark; near, 17.3 / 24.4 | churning checkerboard, 159 / 160 | flooded | flooded | flooded |

(Collective discomfort: the sum over quarters of their mean |discomfort|, in points, sweeps 2,000 to 3,000; two seeds.
"Mosaic": quarters active above their targets, about 40% to 55% of modules dark and 30% to 40% busy.)

**Modules joined by a bundle, against pairs at the same distance not joined** (correlation of activity over time):

| | gain 0 | 0.05 | 0.1 | 0.2 | 0.4 | 0.8 |
|---|---|---|---|---|---|---|
| inhibitory, signed | 0.22, 0.27 (unjoined −0.03, 0.05) | 0.20, 0.20 | 0.15, 0.14 | 0.03, 0.04 | −0.12, −0.05 | **−0.20, −0.25** (unjoined about −0.03) |

- **Relay already coordinates joined modules.** Without modulation, modules joined by a bundle moved together (0.22 and
  0.27) while unjoined ones didn't (−0.03 and 0.05): the bundle carries activity.
- **Local inhibition turns cooperation into competition along the wiring.** As gain rose, joined modules' correlation fell
  through zero and turned negative: a busy module restrains the ones it reaches, so they take turns. At 0.4 and 0.8 the
  quarters stayed active (shares about 2 to 3 times their targets) with nearly half the modules dark and a third busy,
  and the spread of activity between modules within a quarter grew from about 0.05 to 0.2 or more. No whole-sheet state.
- **A first hint of collective calm.** At gains 0.05 and 0.1, local inhibition with direction gave collective discomfort of
  5.5 to 7.5 in all four runs, below both unmodulated runs (8.4, 12.9). Two seeds; the effect is small and the seeds'
  own spread is large, so it is a hint, not a finding.
- **Without direction, inhibition still collapses.** Local unsigned inhibition was near set points at weak gains, busier at
  0.2, and dark everywhere from 0.4: discomfort from dark modules suppresses whatever they reach.
- **Excitation in a strange order.** With direction: dark at 0.05 (quiet modules raise their receivers' thresholds and
  silence spreads), a churning state at 0.1 (about 80% of modules busy, quarters strongly anti-correlated, a checkerboard
  in space with patchiness −0.34 and −0.43), flooded at 0.2, dark again at 0.4 and 0.8. Without direction: churning at 0.1
  (patchiness −0.32 and −0.54), flooded from 0.2.
- **Patterns in space.** The clearest spatial pattern was excitation's churning checkerboard at 0.1; local inhibition at
  0.4 and 0.8 gave a milder one (patchiness −0.19 to −0.26). Without modulation, patchiness was about 0.05 to 0.09.

## Reading it

**Why lock-in gave way to a mosaic.** A module hears only the few modules that send it bundles (up to four). A region-wide
signal let every busy part of a region push against every other region at once, so one region could win the whole sheet.
Locally, a busy module restrains only the modules it reaches, and those restrain the ones they reach. Competition happens
everywhere at once, in small neighbourhoods defined by the wiring, and many local winners coexist. The quarter's average
then tells little: inside it, modules are split between busy and dark.

**Why joined modules come to move against each other.** At gain 0, a bundle carries activity, so source and receiver light
together. With inhibition, the same bundle also carries the source's discomfort when it's too busy, raising the
receiver's threshold. As the gain grows, the second effect outweighs the first: when the source is busy the receiver is
held off, and when the source is quiet the receiver is free. The same connection carries both "join in" (activity) and
"hold back" (modulation), and the balance between them sets whether neighbours cooperate or take turns.

**Excitation's strange order.** With direction, excitation spreads whatever a module feels: quiet modules make others
quieter, busy ones make others busier. At the weakest gain the sheet starts quiet and silence spreads. At 0.1 the two
spread against each other and the sheet churns. At 0.2 busyness wins. At 0.4 and above, the early quiet wins before
anything can light (both seeds), and the sheet stays dark. Which state wins depends on what the sheet is doing when the
signals become strong enough to matter.

## What it means (observations for the table)

- **Modulation through the wiring makes local competition instead of whole-sheet decisions**: inhibition along bundles gave
  a mosaic of busy and dark modules, with no lock-in even at gains well past where region-wide signals locked in.
- **One connection can carry both cooperation and competition**: a bundle relays activity and, with inhibitory modulation,
  restraint; as the restraint grows, joined modules go from moving together to taking turns.
- **Weak local inhibition hinted at collective calm** (lower discomfort than without modulation in all four runs), the
  first such hint in the thread; two seeds only.
- **Local excitation is unstable in a different way**: spreading silence, churning checkerboards, floods, depending on gain
  and on the sheet's state when the signals take hold.

## Noted, not pursued

More seeds for the weak-gain calm; the flood's effect (not read here); a relative measure of discomfort; the mosaic's
dynamics over time (do busy and dark modules swap, travel, or stay?); local modulation on a learned substrate (B-47, after
T-01): does competition along the wiring make recall choose?
