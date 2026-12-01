# B-24 · Receivers and senders: follow-ups

Status: **parked**. Parked by: C274.

## The question

C274's growth split cells into receivers and pure senders by wiring alone, but receivers landed wherever early luck put
them. What if something keeps receivers apart, so they lay out in a pattern? What wiring grows on C273's kinds? What does
pruning (connections removed over time, a limited supply that withdraws) add? And, later, what does activity do on a sheet
of receivers and pure senders?

## What's known

C274: rich-get-richer at α 1.5 to 2 left 1,000 to 3,000 of 4,096 cells receiving nothing; at reach 4 the rest split into
a group filled to 32 to 48 (two humps); at reach 16, a few giants (up to about 785) and a long tail; across the sheet, a
star. Hub spacing showed no repeat. C273: lateral inhibition made kinds in a band; connections sorted by kind into two
interleaved networks. Growth towards a signal released by other cells was in B-21 and not yet tried.

## A starting design (a sketch, not binding)

One thread at a time. Keeping receivers apart: a cell's chance of being picked also falls with the number of receivers
near it (lateral inhibition on popularity). Growth on kinds: C273's kinds, with the pull applying within or across kinds.
Pruning: connections removed at a rate, in proportion to (received)^−β, alongside growth.

## Builds on

C274's `run.js`, `make-viewer.js` and `lab/random.js` (and C273's for kinds).

## Watch out for

Map, don't tune. Say whether a result is a pattern in space or a split into kinds.
