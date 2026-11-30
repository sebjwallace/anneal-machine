# C206 · Assemblies settle themselves: findings

Run: `node run.js <gutenberg folder> burgess-busterbrown.txt <assemblies>` with 300 and 3,000. Deterministic (seeded).
The owner's idea, 2026-11-30, refined in conversation before the run: no head, no levels, no counting. Random assemblies
seeded on the page settle by one rule, intercomparing with partner places (one partner is enough; with several, all are
compared, any disagreement counts). Bonds break where members don't match the best partner place (melting) and form
where the cell beyond an edge, or in a hole, is the same at the own place and every partner. Date: 2026-11-30.

## Results (*Buster Brown*, learnt nine tenths, no spaces)

- 300 seeded: none melted away entirely; they settled into 298 different assemblies; 497 members melted, 890 bonds
  formed; 231 settled with a hole (a slot where their places differ). Of the 67 solid ones: 4 single words (`up`,
  `dreaming`, `mumbled`, `altogether`), 40 runs of words, 23 fragments. 14 of the 67 contain another (nesting).
- 3,000 seeded: 1,210 different assemblies (1,790 settled onto one another), 984 with holes.
- Read with the solid assemblies, the unseen tenth: coverage 4% (300) and 21% (3,000); words whole 5% and 7%; cuts at a
  word gap at chance (25 to 27%).

## What it showed

**They settle fast and find real, specific structure, but it is phrases, not words.** Solid assemblies are recurring
stretches of the story: `hemovedontothenextlittlepool`, `theedgeofthegreenforest`, `jollyroundredmrsun`,
`grumblyrumblyvoice`, `veryearlythenextmorning`, `littlejoeotterandbusterbear`. Each was learnt from as few as one other
place where it occurs: the owner's point holds, nothing was counted, and something heard twice was held at once.

**With one or two partner places, comparison finds the whole shared stretch.** Two particular places that share a
phrase agree for as long as the phrase lasts, so the edges fall at the ends of the shared episode, not at word gaps.
Words come out when a piece is compared across many different places (C204: every place a cue occurs), because only
then do the places disagree just beyond the word. So this is not counting against comparing: comparing two places gives
**specific** structure (this phrase, this episode); comparing many gives **general** structure (the word). Both are
intercomparing; they differ in grain.

**Holes appear: slots where the partner places differ** (`t···jo`, `the····t`, `dbillymink··o·a`). These are exactly where
"instead of" bonds (kinds) would form, which the owner chose to leave out of this first run.

**Some nesting falls out without levels** (`knowthatbusteris` contains `knowthatbuster`; `hemovedontothenextlittlepool`
contains `thenextlittlepool`), from assemblies that settled at different sizes around the same text.

**As a reading of new text it is weak**, because the specific phrases rarely occur in the unseen tenth. The yardstick
rewards general structure; this run made specific structure.

## Cautions

- The span for seeding (16 cells), sizes (2 to 12) and the growth limit (24) are my choices, declared.
- Nothing here competes beyond merging identical assemblies; overlapping assemblies were not made to compete for cells.
- The yardstick's reader prices pieces by their number of partner places: a use of counts in the reader only, disclosed.

## Afterwards: small assemblies (the owner's request, 2026-11-30)

`SMALL=1`: seeded with 2 to 4 members (about 3, near short-term memory's limit of about four chunks; Miller's seven plus
or minus two is the older, larger figure), and capped at 7 members however far they could grow. 3,000 seeded per book.

- *Buster*: settled at a median of 3 members (quarter 2 to 4), median span 9 cells; 2,613 different assemblies, of which
  2,457 have holes; 156 solid: 27 words (`he`, `in`, `to`, `believe`, `very`, `all`), 9 runs, 120 parts (`th`, `gree`,
  `terribl`, `ster`, `ing`). **Nesting: 64 of 156 contain another** (`terribl` contains `te`, `ri`, `ter`, `er`; `gree`
  contains `ee`, `re`, `gr`), against 14 of 67 with large seeds. Unseen tenth: words whole 20%, cuts at a gap 34%,
  coverage 67%.
- *Alice*: the same shape: median 3 members, 154 solid, 55 nested (`itpuzzl` contains `puzzl`, `pu`, `it`); words whole
  13%, cuts at a gap 30%.

**Smaller seeds turned the direction round.** Large seeds snapped onto phrases (top down); small seeds settle on pairs,
word pieces and short words, and nesting appears far more often (bottom up). The size of the assembly sets the grain.
Neither size finds words well on its own: large ones overshoot to phrases, small ones stop short in word pieces, and
the cap of 7 stops long words. Most small assemblies keep holes: scattered members agree at their partner place only
where they were seeded, and nothing fills between them.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
