# C215 · A local energy rule: hypothesis and design

Written before the run. Date: 2026-11-30. The owner chose this after C214.

## The problem

The energy rule keeps a piece if it explains more than it costs. The cost of using a piece is its price, log2(total /
uses), where total is the uses of every held piece across the whole book. So a piece's price at any one place depends on
how often it, and everything else, is used everywhere. That is the one book-wide tally left in the rules, and both of
C214's remaining problems trace back to it. Rare but right pieces ("give", used seven times) can't beat common pieces that
happen to fit ("ven", from "even", "seven", "given"). And longer phrases never pay, so the run stops climbing.

## The one change

Every piece costs the same to use: one symbol (a letter's worth), whatever it is and however often it is used anywhere
else. A loose letter also costs one symbol. So reading a place with a piece costs one symbol where spelling it out costs
one per letter. The saving at that place is the piece's length less one, and it depends on nothing outside that place.

The rest of the rule is unchanged: holding a piece costs its length (it has to be spelled out once), and a piece is kept
if the savings at the places where the cheapest reading uses it add up to more than holding it. With two places, the
least intercomparing needs, any piece of three letters or more pays; a two-letter piece needs three places. Uses still
add up, but there is no book-wide price: no total, no share of all uses.

Heat follows: a letter inside a piece costs 1/length of a symbol, a loose letter a full symbol. Loosening (C214's best
arm, at unexplained letters) is unchanged.

## Arms

| | energy rule | loosening at unexplained places |
|---|---|---|
| G (C214's best, re-run) | book-wide price | yes |
| L | flat price (local) | yes |
| L0 | flat price (local) | no |

Same measures as C214, plus the trouble spots and the longest phrases. The phrase display is fixed to split letters into
the most common words (C213's correction), so displayed phrases can be trusted.

## Predictions

The book-wide price is what made short common pieces cheaper than long rare ones. Without it, the cheapest reading
prefers the fewest symbols, so long pieces win wherever they exist. I expect a flood of long runs ("busterbearhad"),
words whole to fall sharply, and phrases to rise. Only the both-edges rule and the phase cap stand in the way. "Give"
and the other rare words should mend. The run may climb (longer pieces keep paying), but I expect it to climb into runs
that cross phrase edges as readily as phrases, which would show the book-wide tally was doing real work that a local
rule needs to do some other way. If the both-edges rule alone holds the edges in the right places, that would be a
strong result for intercomparing.
