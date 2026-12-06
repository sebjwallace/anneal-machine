# C474 · The body sets its own beat: findings

Date: 2026-12-05. The hypothesis is in `hypothesis.md`.

**Setup:**
- C473's growth at the heartbeat, from 60 cells to 500, two seeds.
- Each firing cell's kick (how strongly it passes the beat on) is set by its own state, between 0.15 (C473's lobes end) and 0.3 (its finger end).

**Outputs:**
- `sheet-at-500.png`: every body at 500 cells, each cell coloured by its own kick.
- Video: `video-the-body-sets-its-beat.mp4`, both seeds.
- Numbers: `out-all.txt`, `out-measures.txt`.

## What happened (both seeds alike in each arm; forms by eye, numbers measured)

| arm | form at 500 cells | weak cells | weak cells sit… | steps to 500 |
|---|---|---|---|---|
| **fixed 0.2** | two or three long arms, as in C473 | 0% | – | 29,000 to 33,500 |
| **old cells pass weakly** | **a dense hub with thin tendrils radiating out**: the old core is weak (blue), the young tendrils strong (orange). Seed 1 has two long tendrils on opposite sides; seed 2 has a hub with four or five. | 48 to 52% | inside (0.46 to 0.54 of the strong cells' distance) | 18,500 to 20,500 |
| **old cells pass strongly** | **a solid core ringed by broad lobes**: a flower or rosette. Strong (orange) core, weak (blue) lobes. | 33 to 42% | outside (1.6 to 1.8) | 10,000 |
| **busy cells pass strongly** | **thick limbs**: two to four fat arms, knobbed at their ends, nearly all strong | 0 to 3% | at the very ends | 24,000 to 32,000 |
| **busy cells tire** | **a hub with thin tendrils**, like "old cells pass weakly": the busy inside tires and goes weak, and strong tendrils come off it | 63 to 69% | inside (0.37 to 0.48) | 14,000 to 15,500 |

**New forms.** C473's fixed kicks gave stars, crosses, arms and fingers. Letting cells set their own kick gave forms no fixed kick made:
- **a hub with tendrils** (a neuron-like or spider-like shape);
- **a rosette** (a solid core ringed by lobes);
- **thick limbs with knobbed ends.**

**Two routes, one form.** "Old cells pass weakly" and "busy cells tire" give the same kind of body. In both the inside passes weakly and the outside strongly: the old cells are inside, and the inside is where cells are hit most. The doubt in the hypothesis was right that a use-based kick partly maps onto position.

The other pair differs, though:
- "old cells pass strongly" makes a rosette: a strong core with weak lobes all round.
- "busy cells pass strongly" makes thick limbs: nearly everything strong except the tips.

The rosette's young, weak front grows everywhere at once (it reached 500 in 10,000 steps). In the limbs, the paths the beat uses wear in and become strong, the tips stay a little weaker, and growth goes into a few fat arms.

## Against the expectations
| expectation | result |
|---|---|
| **old cells pass weakly: a finger that branches behind its tip (a tree)** | **partly met**: the branches come off the old core, not along the finger. The result is a hub with tendrils rather than a tree. |
| **old cells pass strongly: a broad lobed edge round a solid core** | **met** (the rosette) |
| **busy cells pass strongly: a finger, perhaps thicker** | **partly met**: thicker, but several fat limbs rather than one finger |
| **busy cells tire: growth switching between places, arms in turns** | **not seen as switching**: a hub with tendrils. Whether the tendrils grew in turns is not measured. |
| **doubt: use-based kicks just follow position** | **met for "busy cells tire"**, not for "busy cells pass strongly" |

## What this says
1. **Letting each cell set how well it passes the beat on gives forms that fixed settings can't.** The body becomes a map of its own conduction: weak where the beat must not carry, strong where it should.
2. **Weak inside and strong outside makes hubs with tendrils.** The hub can't carry one heartbeat's beat across, so several heartbeats hold their own round it, and each sends out a strong, thin tendril that its beat runs along.
3. **Strong inside and weak outside makes rosettes.** One beat drives the core; the weak rim has many heartbeats, each growing a lobe.
4. **Paths that wear in make limbs.** When the beat strengthens the cells it uses, a few routes dominate and fatten.
