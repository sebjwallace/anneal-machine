# C310 · Disclosures

## Crutches carried in

C309's (a hand-made straight front, the clock period, the coupling form, the identity rule) and, in Part B, C307's level 0 (sources, thresholds).

## Crutches added

- **The pacemaker**: cells at the right edge given a frequency 10% (or 20%) above the mean, exact, and not pulled by their neighbours.
- **Starting together** (Part C): every clock's phase set to 0 at the start: a shared origin, given.
- **The trunk** (Part B): clocks only in band 1 of gradient B; outside it, no clocks.

## A fault in the code (found from Part C's pictures)

**The pacemaker cells started at random phases and were not coupled to anything, including each other.** So in Part A (one column) and Part C's arm 3 (eight
columns) the "pacemaker" was a set of clocks running at the same fast rate but in disagreement: no single rhythm to spread. Part A's null does not test
pacemakers; it tests this incoherent one. In Part C's arms 1 and 2 all clocks started at 0, so the pacemaker there was coherent. A proper test (pacemaker
cells coupled to each other, or started together, with a random start elsewhere) was not run.

## Changed after the first run (disclosed)

- **Part C** added after Part A's null (`hypothesis-part-c.md`, written before C ran), with the rule for which settings Part B would rerun with.
- Part A's arithmetic expected partial straightening near the pacemaker; there was none, for the reason above.

## Weak spots in the code and design

- Straightness measures stripes straight across the sheet; stripes tilted by waves score lower even when regular.
- Five seeds; one coupling strength in Part C; the front is still hand-made.
- Part B's agreement includes the unsegmented regions (two thirds of the sheet), which agree as in C307; the trunk's own agreement is reported separately.
