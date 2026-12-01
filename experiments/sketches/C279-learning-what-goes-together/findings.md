# C279 · Learning what goes together: findings

Run: `node run.js` (about 10 seconds); `CHECK=1 node run.js` (the check, about 10 seconds); `node lab/test-gated.js`
first (four tests). Deterministic. Design in hypothesis.md, written before any code was run. Date: 2026-12-01. Gap G-01
(first test), backlog B-17. **Where it sits: in between** (testing a suspected cause, not engineering co-occurrence
learning).

**One check added after the first run (disclosed):** in the first run, widening the reach stopped features completing
from a 30% cue at all, which hid whether co-occurrence had been learned. The check repeats everything with a **60% cue**
(`out-check.txt`, `results-check.json`). The first run's outputs are kept (`out.txt`, `results.json`).

**Accepted crutches:** C252's world and forming rule (one gate per cell per experience, binding everything on within reach,
unless already 80% explained); the reaches; 4 worlds; the cue sizes; the near/far split at 16.

## In short

**Distance wasn't the only thing in the way, and widening the reach didn't make far-apart co-occurrence learnable at any
setting. Within reach, a modest preference for usual partners did appear (missed in C252, which didn't separate partners
by distance). But as reach grew, gates bound everything on together: first recall from a part broke (gates too big for a
cue to open), then everything bound to everything (partners and non-partners alike). The likelier deeper cause: forming
binds in one shot, and stops once something is explained, so a pair seen once and a pair seen hundreds of times end up
with much the same structure. Frequency has nowhere to show.**

- **Within reach, usual partners were preferred.** At reach 4 (C252's), features near each other (centres under 16
  apart) lit their usual partners more than near features never paired with them: 91% against 77% (30% cue), 90% against
  77% (60% cue). Far apart, no difference (67% against 69%). At reaches 8 and 16 with the 60% cue, the near preference was
  larger in relative terms (28% against 7%; 51% against 25%), far still none (0% against 0%; 6% against 4%).
- **Widening the reach broke recall from a part.** With a 30% cue, the rest of a feature came back 95% at reach 4, 47% at
  8, 29% at 16, 11% at 32 and 0% across the whole sheet. Gates grew (mean 5 members at reach 4, 13 at 8, 20 at 16, 33 at
  32), and a gate opens only at half its members, so a small cue couldn't open them (C252's floor).
- **With a bigger cue, wide reach bound everything to everything.** With a 60% cue, features completed fully at reaches 4
  to 16, but at reach 32 a cue lit most features, partners and non-partners alike (72% against 68%; far 74% against 68%),
  and across the whole sheet almost nothing (7% of the rest).
- **Far-apart co-occurrence never appeared**: at no reach and with neither cue did far partners come on clearly more than
  far non-partners (the largest gap: 74% against 68% at reach 32, where everything was lit).

## Results (4 worlds; 28 near partner pairs, 64 near non-partner, 116 far partner, 320 far non-partner)

| reach | gates (mean size) | cue 30%: rest · partners · never paired | near: partners vs never | far: partners vs never | cue 60%: rest · near · far |
|---|---|---|---|---|---|
| 4 | 455 (5.2) | 95% · 72% · 70% | **91% vs 77%** | 67% vs 69% | 100% · 90% vs 77% · 67% vs 69% |
| 8 | 285 (13.4) | 47% · 3% · 1% | 16% vs 4% | 0% vs 0% | 100% · **28% vs 7%** · 0% vs 0% |
| 16 | 389 (19.6) | 29% · 5% · 2% | 20% vs 8% | 2% vs 1% | 100% · **51% vs 25%** · 6% vs 4% |
| 32 | 716 (33.3) | 11% · 9% · 6% | 13% vs 6% | 9% vs 6% | 73% · 66% vs 65% · 74% vs 68% |
| sheet | 1151 (26.6) | 0% · 0% · 0% | 2% vs 1% | 0% vs 0% | 7% · 12% vs 9% · 6% vs 5% |

## Reading it

**Distance mattered, but it wasn't the whole story.** Within forming's reach, features that were usually seen together did
end up somewhat more linked than nearby features that weren't. So co-occurrence does leave a trace when the two things are
close enough to be bound. C252 missed it because nearness swamped the comparison.

**Widening the reach traded one problem for two others.** A bigger reach lets far-apart partners be bound, but the rule
binds *everything* on within reach into one gate. That gate then needs half of everything it holds to open: so recall from
a part breaks first, and with a big enough cue, everything that was ever shown together (usual or not) lights together.
There was no reach where far partners were picked out from far non-partners.

**The deeper cause looks like one-shot binding.** Usual pairs were shown together about 13 times each on average; random
pairs about once. But a single showing is enough to form a gate binding a pair, and once a cell's gate is mostly on (the
80% "explained" rule) no more gates form. So a pair seen once and a pair seen thirteen times end up with nearly the same
structure. Nothing in the substrate counts, or lets repetition add more. That's consistent with every learning result so
far: association by place and spread, never by frequency. In the owner's [structure over
strength](../../../docs/theories/structure-over-strength.md) note, reinforcement should be more structure (new context
bonded each time), not stronger bonds; the "explained" rule here stops exactly that happening.

## What it means (observations for the table)

- **Co-occurrence leaves a modest trace when things are within forming's reach** (near usual partners lit more than near
  never-paired ones).
- **Widening reach doesn't let far-apart co-occurrence be learned**: it breaks recall from a part, then binds everything to
  everything.
- **One-shot binding that stops once explained can't tell often from once**, which is the likelier root of gap G-01.

## What was given by hand (how much to trust it)

C252's world (features placed at random, partners mostly far apart), its forming rule, two cue sizes (the second added after
the first run, disclosed), 4 worlds, the near/far split; near pairs are few (28 partner pairs).

## Noted, not pursued (added to G-01)

Forming that lets repetition add structure (no "explained" stop, or a weaker one, so a pair seen often gains more gates
than one seen once), at short and moderate reach; gates that sample a few members rather than binding everything on
(smaller gates that a part can open); long-range links grown by rule (C274) carrying co-occurrence between distant features.
