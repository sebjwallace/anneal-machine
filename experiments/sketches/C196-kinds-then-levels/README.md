# C196 · Kinds, then levels

Going up from C195. Arm A runs C195's association procedure over level-1 units; arm B first binds units into kinds by
how much their fringes overlap (average linkage, no centres), then runs it over the kinds. Kinds are 80–89% pure by part
of speech (scoring only) and the level-2 cores over them look like phrases (`the` + {mouse, queen, king…},
{she, they} + {had, went on, felt…}). But level-2 edges are no better with kinds than without, and the plain recursion
was not the noise predicted. Mixed.

- [hypothesis.md](hypothesis.md) · [findings.md](findings.md) · `run.js` · `tag.py` (scoring only)
- `out-burgess.txt`, `out-carroll.txt`, `-sim05` arms
- Needs `gutenberg.zip` from NLTK data, and NLTK with `averaged_perceptron_tagger_eng` for scoring.
