# C467 · Disclosures

## Crutches
- **Carried in:** C466's rule, genes and thresholds, unchanged. The sim is copied, with only the body sizes and seeds changed.
- **Added:** a logging switch (`PACELOG`) that records cells firing on their own. A rerun with it on gave identical results.
- **Removed:** the forces-only arm, which over-packs.

## Possibly faulty or misleading
- **Thresholds kept from C466:** the pilot showed the same inside and rim values, but they weren't retuned for the bigger bodies. The tally still drifts upward over the run (the reference disc's median goes from 22 at step 4,000 to 31 to 35 at the end), so late changes may partly be drift.
- **End-state classification** in `out-seeds.txt` is a crude threshold on the depth profile. The strip's "mixed" labels mostly mean the frame is thicker than one band, so the profiles themselves are the evidence.
- **The gap explanation** for relay-only refills is a reading, not a measurement.
- **The video framing:** the first render was zoomed in too far and the disc spilled over its panel. It was re-rendered.
- **Seeds:** two for the references and six for the changing arms. The relay-only disc split is 2, 2 and 2, which is too few seeds to say how often each outcome happens.

## Fit with the main line (genome → expression engine → phenotype)
As C466: type is a state the engine reads every step, changed by a signal in the sim's hook, with the numbers kept in the gene.
