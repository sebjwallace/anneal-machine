# C384 · Prototypes with matching contact: design and what might happen

Written before any code for the run was written or run. Date: 2026-12-03. Backlogs B-96, B-97. **Where it sits: exploratory.**

## Question

C383: followers of the best scout's route reached the opposite unit less often than lone connections, because any contact connected (a shared route skirting other units handed followers to them) and because one prototype is one bet. Brains connect only on a molecular match. With **matching contact** (a tip connects only to a unit it matches, and passes others by), do the owner's prototypes pay, and do **several prototypes** per unit spread the bet?

## Design

C383 Part 2's run, long reach only (loss 0.002, sensing limit 1e-9), with:
- **Matching contact** for every tip (scouts and connections): a tip connects only to a layer unit whose match weight is at least half of the best match weight available to its source; touching any other unit does nothing (it still cannot enter units, as before).
- Arms: **control** (20 lone connections per unit), **one prototype** (12 scouts, best one laid as a trace, 20 followers), **three prototypes** (the best three scouts' traces; followers split evenly across them).
- Two composite tissues: 6 runs.

## Readings

C383's: **connected** (with matching, a connection lands only on a match), reached opposite (within 45°), steps per success (scouts plus connections), median path, bundling.

## Predictions

- All arms connect more often than in C383 (matching removes capture on the way).
- Prototype arms: followers connect at least as often as control's lone connections, with shorter median paths.
- Three prototypes connect more often than one.
- Steps per success: prototype arms lower than control **counting connections only**; higher counting the scouts too (20 followers per unit do not repay 12 scouts).
