# C238 · Wholes without a cell of their own

**Start of a lab substrate for the assembly dynamics line.** From 1 December 2026, at the owner's request, the
experiments look at the dynamics at larger scale and with better code. C216 to C237 each built a small network in dense
one-line code, with one cell per symbol per place and, from C217, one cell per assembly. This experiment starts a
small, tested substrate (`lab/`): sparse bonds, support kept up to date as cells switch, one seeded random generator and
one definition of strain. It runs tens of thousands of cells. Later experiments copy it into their own folders, so each
stays standalone.

The question: C217 concluded that an assembly has to be a whole with a cell of its own, because pair bonds among
shared digit cells couldn't hold a sum. Is that still true when each digit is a column of many cells and each sum uses
a few of them?

- `hypothesis.md`: design and expectations, written before any code was run
- `findings.md`: results, disclosed changes, what it means
- `run.js` (`node run.js`, about three minutes), `arithmetic.js` (sums laid on the substrate)
- `lab/` (`node lab/test.js`): the substrate, the random generator, the tests
- `out.txt`, `results.json`; `out-first-run-*.txt` (as designed, before the disclosed changes); `out-B-600-sweeps.txt`
  (the longer-hold check)
