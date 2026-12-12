---
title: 'Custom Peptide Synthesis: Modifications and Feasibility'
description: 'Custom peptide synthesis: how acetylation, lipidation, PEGylation and cyclisation change cost and QC.'
seoTitle: 'Custom Peptide Synthesis: Modifications Guide | DCHEMI'
seoDescription: 'Custom peptide synthesis: how acetylation, lipidation, PEGylation and cyclisation change cost and QC.'
category: chemistry
tags: ['custom synthesis', 'modifications', 'PEGylation', 'cyclisation', 'QC']
publishedAt: 2026-12-06
updatedAt: 2026-12-12
readingMinutes: 9
relatedPeptides: ['semaglutide', 'peg-mgf', 'mgf-mechano-growth-factor', 'ghk-cu', 'ss-31-elamipretide']
faqs:
  - q: 'What is the most common custom modification?'
    a: 'N-terminal acetylation and C-terminal amidation, because they are cheap to add and stabilise the termini against exopeptidase attack in laboratory systems.'
  - q: 'Does a modification change the molecular weight on the certificate?'
    a: 'Yes. Every modification adds or removes mass, so the theoretical molecular weight must be recalculated and stated on the specification before synthesis starts.'
  - q: 'Why does PEGylation cost so much more?'
    a: 'The PEG chain is a separate reagent, the conjugation is a second reaction step, and purification of a conjugate with a mass distribution is harder than purifying a single molecular species.'
  - q: 'How many residues before synthesis difficulty rises sharply?'
    a: 'There is no single threshold, but coupling efficiency and deletion-sequence load rise noticeably beyond roughly thirty residues, and every additional residue compounds the effect.'
  - q: 'Can a supplier guarantee a custom sequence will work?'
    a: 'No. Feasibility is an assessment based on sequence motifs, not a guarantee. The deliverable is a specification and a lot that meets it, not a biological outcome.'
  - q: 'What yield should I expect from a custom batch?'
    a: 'For a 20-residue linear peptide, 30-50 percent of the crude mass may survive purification to 95 percent. For a lipidated 40-residue sequence, 10-20 percent is realistic. Order the released quantity, not the crude quantity.'
references:
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
---

Off-the-shelf catalogue compounds are the minority of what a laboratory actually needs. A custom sequence usually differs from a catalogue item by one or two deliberate changes — an acetylated N-terminus, an amidated C-terminus, a lipid chain, a PEG moiety, a cyclised backbone — and each change carries its own synthesis risk, purification cost and analytical consequence.

## Which modifications are routine and which are not?

Terminal capping is a routine step that most synthesisers handle without special attention. Lipidation and PEGylation are also routine in the sense that they work, but they add reagent cost and a conjugation step. Cyclisation and non-natural backbone chemistry are the group that can fail feasibility review before a quote is issued.

**Direct answer.** Terminal capping is routine and inexpensive; lipidation and PEGylation are routine but expensive; cyclisation and non-natural backbone chemistry are sequence-dependent and can fail feasibility review outright.

| Modification | Effect on the molecule | Synthesis difficulty | QC consequence |
| --- | --- | --- | --- |
| N-terminal acetylation | Blocks the N-terminus | Low | Mass shift of +42 Da |
| C-terminal amidation | Blocks the C-terminus | Low | Mass shift of −1 Da |
| Fatty-acid lipidation | Adds an albumin-binding chain | Moderate | Hydrophobicity changes the HPLC gradient |
| PEGylation | Adds a polydisperse chain | High | Mass becomes a distribution, not a single figure |
| Disulfide cyclisation | Constrains the backbone | Moderate–high | Requires oxidation control and isomer analysis |
| Non-natural residues | Alters stability or potency | Moderate–high | Co-elution risk with deletion sequences |

A catalogue item such as [Semaglutide](/peptides/semaglutide) already carries a lipid chain and non-natural residues — the price per milligram reflects that. A custom request that adds a second modification on top of such a scaffold is a different exercise from modifying a plain linear peptide.

## What changes at the release-testing stage?

Any modification that changes hydrophobicity changes the chromatographic behaviour. The gradient, the wash step and the impurity profile have to be redeveloped rather than inherited from the parent sequence, and that redevelopment is part of the project cost rather than an afterthought.

**Direct answer.** Any modification that changes hydrophobicity changes the chromatographic behaviour, so the gradient and the impurity profile have to be redeveloped rather than inherited from the parent sequence.

Three practical consequences:

1. **Retention moves.** A lipidated peptide can require a steeper organic gradient; a highly acidic peptide may need ion-pairing to stay on the column.
2. **Co-elution risk rises.** Deletion sequences that differ by one residue can elute under the main peak on an inherited method, which inflates the reported purity.
3. **Identity becomes more important.** Observed mass must match the modified theoretical mass, and for PEG conjugates the report should state the mass distribution rather than a single number.

The certificate reading conventions are in [How to Read a Peptide Certificate of Analysis](/peppedia/readingapeptidecoa); the counter-ion implications in [TFA vs Acetate Peptide Salts](/peppedia/tfavsacetatesaltforms).

## Where do custom projects actually go wrong?

Most custom-project failures are specification failures rather than chemistry failures. The mass was not recalculated, the purity method was inherited, or the ordered quantity ignored the yield loss between crude and released material.

**Direct answer.** Most failures are specification failures: the theoretical mass was not recalculated for the modification, the purity method was inherited, or the deliverable quantity ignored the purification yield loss.

A pattern worth recognising:

- **Mass not recalculated.** Acetylation adds 42 Da; amidation removes 1 Da; a lipid chain adds hundreds. A certificate that still quotes the unmodified mass is a red flag.
- **Yield not planned.** A 40-residue lipopeptide at 95% purity may deliver a fraction of the crude mass. Ordering 100 mg and expecting 100 mg of pure material is the most common mismatch.
- **Salts not specified.** A conjugation step can leave the product as a different salt from the one assumed; see [TFA vs Acetate Peptide Salts](/peppedia/tfavsacetatesaltforms).
- **Stability not considered.** A PEGylated or lipidated analogue may need different storage from the parent sequence.

| Project type | Crude to released | Planning implication |
| --- | ---: | --- |
| 10–15 residues, linear | 40–60 % | Order the released amount plus 20 % |
| 20–30 residues, linear | 30–50 % | Order 1.5× the released amount |
| 40 residues, lipidated | 10–20 % | Order 2–3× and expect a longer lead time |
| PEG conjugate | 20–40 % | Specify mass distribution, not a single mass |

## What the catalogue shows about modification cost

The catalogue already contains a matched pair that isolates one modification: [MGF](/peptides/mgf-mechano-growth-factor) at 2 mg is $61.50 per kit, and [PEG-MGF](/peptides/peg-mgf) at 2 mg is $85.94. The 40 % premium is the PEG reagent, the conjugation step and the harder purification, on an otherwise comparable sequence.

**Direct answer.** MGF 2 mg is $61.50 per kit and PEG-MGF 2 mg is $85.94 — a 40 % premium for one modification. That ratio is the most useful planning number for a custom analogue with a similar change.

| Product | Mass | Kit price | Per vial | Change |
| --- | ---: | ---: | ---: | --- |
| MGF | 2 mg | $61.50 | $6.15 | Parent sequence |
| PEG-MGF | 2 mg | $85.94 | $8.59 | PEG chain added |
| [Semaglutide](/peptides/semaglutide) | 2 mg | $25.06 | $2.51 | Lipid + non-natural residue |
| [GHK-Cu](/peptides/ghk-cu) | 50 mg | $26.46 | $2.65 | Copper complex |

## How should a custom request be written?

A custom request is a specification document, not a paragraph of intent. It states the sequence, every modification with its position, the mass calculated from that structure, the method and limit for purity, the salt form, the quantity of released material and the documentation expected.

**Direct answer.** As a specification, not a description. State the sequence, every modification with its position, the theoretical mass calculated from that structure, the purity method and limit, the salt form, the quantity of *pure* material required, and the documentation expected.

A workable request template:

- **Sequence** in one-letter code, with non-natural residues defined.
- **Modifications** itemised by position, including terminal caps and any linker.
- **Theoretical mass** recalculated for the modified structure, to two decimals.
- **Purity** with the method stated: column chemistry, gradient, wavelength.
- **Counter-ion** named, with a residual limit for the exchange ion.
- **Deliverable quantity** of released material, not crude.
- **Documentation**: certificate with purity, identity, water, content and counter-ion.

| Field | Missing it means |
| --- | --- |
| Position | Supplier chooses where the tag goes |
| Theoretical mass | Identity cannot be checked |
| Purity method | Purity figure is not reproducible |
| Released quantity | You receive crude equivalent |
| Counter-ion | Mass balance cannot close |

## Which catalogue compounds illustrate the trade-offs?

Each modification class already has a catalogue example, which makes the cost of a custom analogue easier to estimate before requesting a quote.

**Direct answer.** The existing catalogue already contains one example of each modification class, which makes it a useful reference for what a custom analogue will cost.

- [PEG-MGF](/peptides/peg-mgf) shows the PEGylation case: the PEG chain extends circulation behaviour in laboratory systems and adds both reagent cost and purification difficulty.
- [MGF (Mechano Growth Factor)](/peptides/mgf-mechano-growth-factor) is the unmodified parent, a useful comparison for what the PEG actually changed.
- [SS-31 (Elamipretide)](/peptides/ss-31-elamipretide) is a short aromatic peptide whose behaviour is dominated by the aromatic residues rather than by length.
- [GHK-Cu](/peptides/ghk-cu) is a metal complex, where the copper is part of the specification rather than a counter-ion in the usual sense.

## Related reading

- [Peptide Sequence Notation](/peppedia/peptidesequencenotation) — how to write the sequence unambiguously.
- [TFA vs Acetate Peptide Salts](/peppedia/tfavsacetatesaltforms) — the salt decision that follows synthesis.
- [Labelling a Peptide](/peppedia/peptidelabellingbiotindye) — biotin and dye conjugation as a special case.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
