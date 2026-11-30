# C208 · The two directions meet: findings

Run: `node run.js <gutenberg folder> <book> 3000`. Deterministic. The owner's request (2026-11-30): try both directions
at once, small assemblies growing up and large ones splitting down, to see if they meet at words. Design stated before
the run. Date: 2026-11-30.

## Design

C206's settling, twice: 3,000 large random assemblies (2 to 12 members) settle onto phrases, top down; 3,000 small ones
(2 to 4, capped at 7) settle onto word pieces, bottom up. Meeting: each small solid piece lying inside a phrase grows
within the phrase to the smallest stretch around it that is closed on the page (C204's both-edges test: at every place
the stretch occurs, the letters just before and just after fan out). The stretches found are where the two meet. Nothing
else counted. The reader prices every stretch alike.

## Results (unseen last tenth)

| | stretches | words | runs | fragments | words whole | cuts at a gap | coverage |
|---|---|---|---|---|---|---|---|
| *Buster* | 424 | 20% | 7% | 73% | **30%** | **45%** | 91% |
| *Alice* | 402 | 19% | 5% | 76% | **26%** | **41%** | 91% |

Compared: small assemblies alone (C206 arm) 20% / 34% and 13% / 30%; wholes split against each other (C207 strict)
17% / 35% and 15% / 31%; C204, comparing all the places a cue occurs, 44% / 59% and 37% / 57%.

## What it showed

**Meeting helps: better than either direction alone,** and coverage rises to 91%. Where the two met, the stretches include
real words (`the`, `and`, `that`, `buster`, `little`, `said`, `alice`, `very`) and real names and phrases (`thegreenforest`,
`littlejoeotter`, `themockturtle`, `theking`, `youknow`).

**But "the smallest closed stretch" stops too early.** Most meetings stop at two-letter pieces that are themselves closed
(`th`, `er`, `nd`, `ea`): at every place "th" occurs, what comes before and after both vary, so it passes the test, and
growth stops there before reaching the word. So the meeting rule favours whatever closes first, which is usually shorter
than a word. Fragments stay near three quarters.

**Still below C204,** where every both-edges stretch proposed by comparing all the places a cue occurs competed in one
reading and the one currency kept what paid.

## What this means

The two directions do meet, and the meeting is better than either alone. What decides *where* they should meet is not yet
right: the first closure is too small. C204's answer was to let all the closed stretches compete and keep what pays
(energy), which picks "the" over "th" because "the" explains more. That is the piece missing here, and it is not
counting: it is checkpoint 02's one currency.

## Cautions

- "Smallest closed stretch" is my meeting rule, declared; the largest would overshoot to phrases.
- The reader prices all stretches alike (nothing counted), unlike C204's.
- Closure uses C204's "at least two different letters, each at least twice", the minimum any comparison needs.


## Note: a known fault in the random generator (added 2026-11-30)

This experiment uses a random generator, `seed = (seed * 1103515245 + 12345) % 2147483648`, that falls into a cycle of about 11 million draws in JavaScript (the product exceeds what a number holds exactly). Found in C227 (ledger INC-18) and fixed there and in C216 to C226. This experiment was **not** re-run: it draws far fewer random numbers (seeds and starting choices, thousands rather than millions), so the impact is assumed to be minimal. If a result here ever matters, replace the generator (as in C227) and re-run before relying on it.
