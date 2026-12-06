# C474 · The body sets its own beat: hypothesis

Date: 2026-12-05. Backlog B-128. Proposed after C472 and agreed by the owner: turn the dial into something the body sets for itself.

## The question
C473 mapped one number, the kick (how strongly a firing cell passes the beat on), against form:
- weak kicks give stars with broad lobes;
- 0.2 gives two opposite arms;
- strong kicks give one thin finger.

There the kick was fixed for the whole body and the whole run. Here **each cell sets its own kick from its own state.** The beat shapes the body, and the body (through its cells' ages or how often they're hit) shapes how the beat travels. Does the body change its plan as it grows, making forms no fixed kick makes?

## The setup
- C473's sim: growth at the heartbeat, starting from 60 cells and stopping at 500. 60,000 steps, two seeds.
- When a cell fires, its kick to its neighbours depends on its own state, between 0.15 and 0.3. These are the ends of C473's map, the lobes end and the finger end.

**Arms:**
- **fixed 0.2:** the reference, C473's two-armed body.
- **age-weakens:** a newborn cell passes on strongly (0.3); over its first 10,000 steps that falls evenly to 0.15. Young tips act like fingers; the old body like lobes.
- **age-strengthens:** the reverse, 0.15 rising to 0.3.
- **use-strengthens:** each cell keeps C466's slow tally of how many of its touching cells fire (per 1,000 steps, a memory of 3,000 steps). Its kick is 0.15 + 0.15 × min(1, tally / 30). Cells the beat passes through often pass it on better, like a path wearing in.
- **use-tires:** the reverse, 0.3 − 0.15 × min(1, tally / 30). Busy cells tire.

**Measures:** the form at the end (sheet, video), spread, growth time, and where the heartbeats are over time.

## Expectations
- **age-weakens:** the tip is young and passes strongly, so a finger grows. The finger's older parts and the knob pass weakly, so the tip's waves fade there and their rims can beat for themselves, sprouting side lobes. The result is a **finger that branches behind its tip, like a tree**, with lobes on old parts.
- **age-strengthens:** the young front passes weakly, so many heartbeats sit at the front and it spreads as broad lobes. The older middle passes strongly and is driven as one. The result is a **broad, lobed edge round a solid core**, perhaps fanning out.
- **use-strengthens:** the main path from the heartbeat wears in, so that heartbeat dominates more and more: **a finger, perhaps thicker than C468's**. Rarely hit rims stay weak and might keep small lobes of their own.
- **use-tires:** the main path tires, the dominant heartbeat's waves stop carrying, and another heartbeat takes over. Growth then **switches between places**: several arms grown in turns, or an arm that stops and a new one that starts. The most likely arm to keep changing.
- **fixed 0.2:** two arms, as in C473.

## Doubts
- The tally depends on the number of neighbours: interior cells about 27, rims lower (C466). Use-based kicks may then just mean "inside strong, rim weak", which is age-strengthens by another route.
- Ages are uneven because growth is fast at weak kicks, so "old" may mean the start knob only.
