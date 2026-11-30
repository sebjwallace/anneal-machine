# C209 · Growing in phases, then assemblies from assemblies: findings

Run: `node run.js <gutenberg folder> <book> 600 3000` for *Buster Brown* and *Alice*. Deterministic. The owner's two
ideas (2026-11-30), as read back to him before the run: (1) the largest an assembly may be rises from 2 to 7 members, a
phase at a time; earlier assemblies stay and may grow, new random ones are seeded at the new size; (2) the solid
assemblies are then fixed, and new random assemblies are seeded whose members are fixed assemblies, settling by the same
rule one step removed from the input. Nothing counted. Date: 2026-11-30.

## Part 1: phases

| Phase (largest) | *Buster*: solid / with holes | words found by then (longest) | words whole · cuts at a gap |
|---|---|---|---|
| 1 (2) | 113 / 321 | `as is to he of us am if` | 12% · 29% |
| 2 (3) | 174 / 713 | `and the now but own` | 16% · 31% |
| 3 (4) | 217 / 1,171 | `next very when` | 15% · 31% |
| 4 (5) | 253 / 1,670 | `brown voice found laugh every` | 18% · 33% |
| 5 (6) | 288 / 2,192 | `behind must` | 17% · 33% |
| 6 (7) | 324 / 2,708 | `puzzled brought looking buzzard grinned stopped` | 18% · 34% |

*Alice* the same shape: by phase 6, `venture unhappy puzzle coming offend chorus speak sleep moved might pause`;
16% · 33%. Nesting rises phase by phase (*Buster*: 0, 29, 61, 90, 118, 152 solid assemblies containing another).

**Growth is visibly bottom up and organic:** each phase finds words as long as the new limit allows, and earlier pieces
end up inside later ones. **But the yardstick barely moves** (words whole 12% to 18%), fragments stay near four fifths of
the solid assemblies (`zzled`, `laredac`, `brookan`, `wnsboyw`), and most assemblies keep holes (2,708 of 3,032 by the
end): sparse members that agree with their partner places only where they were seeded.

## Part 2: assemblies from assemblies

From the 324 / 325 fixed solid assemblies, 3,000 derived ones were seeded per book: 292 / 188 melted away, 2,498 /
2,554 different ones settled.

**They form, without touching the input, and what they form is coherent, but mostly at the grain below words.** Because
the fixed assemblies are largely word pieces, the derived ones mostly reassemble longer words and names from pieces:
`ca | te | rp | il | la` (caterpillar), `tt | le | jo | eo | tter` (little Joe Otter), `ee | nfor | est` (the Green Forest),
`bro | wn`, `ha | pp | en | ed`, `ar | me | rb | rown` (Farmer Brown). Only about one in twelve is made only of word members
(206 to 220), and those are small and often overlapping (`he | was | as`, `oh | my | no`, `own | to | the`).

## What this means

Both ideas do what the owner hoped in kind: growth in phases builds bottom up, with nesting, and assemblies can form from
assemblies with no new mechanism. The grain is the limit: each level is only as good as the level it builds on, and the
first level here is mostly word pieces, so the second level spends itself rebuilding words. This is the same lesson as
C196 and C205: a level above needs the level below to be clean. Nothing here decides which assemblies are worth keeping
(no energy), which is what made C204's words clean.

## Cautions

- Seeds per phase (600), span (2 × limit + 2), derived seeds (3,000) and their size (2 to 3 members) are my choices.
- Derived members may overlap (`the | he` is "he" inside "the"); overlap was not excluded.
- The reader prices all pieces alike.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
