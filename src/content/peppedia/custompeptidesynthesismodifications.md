---
title: 'Custom Peptide Synthesis: Modifications and Feasibility'
description: 'Custom peptide synthesis: how acetylation, lipidation, PEGylation and cyclisation change cost and QC.'
seoTitle: 'Custom Peptide Synthesis: Modifications Guide | DCHEMI'
seoDescription: 'Custom peptide synthesis: how acetylation, lipidation, PEGylation and cyclisation change cost and QC.'
category: chemistry
tags: ['custom synthesis', 'modifications', 'PEGylation', 'cyclisation', 'QC']
publishedAt: 2026-12-06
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
references:
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Off-the-shelf catalogue compounds are the minority of what a laboratory actually needs. A custom sequence usually differs from a catalogue item by one or two deliberate changes — an acetylated N-terminus, an amidated C-terminus, a lipid chain, a PEG moiety, a cyclised backbone — and each change carries its own synthesis risk, purification cost and analytical consequence.

## Which modifications are routine and which are not?

**Direct answer.** Terminal capping is routine and inexpensive; lipidation and PEGylation are routine but expensive; cyclisation and non-natural backbone chemistry are sequence-dependent and can fail feasibility review outright.

| Modification | Effect on the molecule | Synthesis difficulty | QC consequence |
|---|---|---|---|
| N-terminal acetylation | Blocks the N-terminus | Low | Mass shift of +42 Da |
| C-terminal amidation | Blocks the C-terminus | Low | Mass shift of −1 Da |
| Fatty-acid lipidation | Adds an albumin-binding chain | Moderate | Hydrophobicity changes the HPLC gradient |
| PEGylation | Adds a polydisperse chain | High | Mass becomes a distribution, not a single figure |
| Disulfide cyclisation | Constrains the backbone | Moderate–high | Requires oxidation control and isomer analysis |
| Non-natural residues | Alters stability or potency | Moderate–high | Co-elution risk with deletion sequences |

A catalogue item such as [Semaglutide](/peptides/semaglutide) already carries a lipid chain and non-natural residues — the price per milligram reflects that. A custom request that adds a second modification on top of such a scaffold is a different exercise from modifying a plain linear peptide.

## What changes at the release-testing stage?

**Direct answer.** Any modification that changes hydrophobicity changes the chromatographic behaviour, so the gradient and the impurity profile have to be redeveloped rather than inherited from the parent sequence.

Three practical consequences:

1. **Retention moves.** A lipidated peptide can require a steeper organic gradient; a highly acidic peptide may need ion-pairing to stay on the column.
2. **Co-elution risk rises.** Deletion sequences that differ by one residue can elute under the main peak on an inherited method, which inflates the reported purity.
3. **Identity becomes more important.** Observed mass must match the modified theoretical mass, and for PEG conjugates the report should state the mass distribution rather than a single number.

The certificate reading conventions are in [How to Read a Peptide Certificate of Analysis](/peppedia/readingapeptidecoa); the counter-ion implications in [TFA vs Acetate Peptide Salts](/peppedia/tfavsacetatesaltforms).

## Where do custom projects actually go wrong?

**Direct answer.** Most failures are specification failures: the theoretical mass was not recalculated for the modification, the purity method was inherited, or the deliverable quantity ignored the purification yield loss.

A pattern worth recognising:

- **Mass not recalculated.** Acetylation adds 42 Da; amidation removes 1 Da; a lipid chain adds hundreds. A certificate that still quotes the unmodified mass is a red flag.
- **Yield not planned.** A 40-residue lipopeptide at 95% purity may deliver a fraction of the crude mass. Ordering 100 mg and expecting 100 mg of pure material is the most common mismatch.
- **Salts not specified.** A conjugation step can leave the product as a different salt from the one assumed; see [TFA vs Acetate Peptide Salts](/peppedia/tfavsacetatesaltforms).
- **Stability not considered.** A PEGylated or lipidated analogue may need different storage from the parent sequence.

## How should a custom request be written?

**Direct answer.** As a specification, not a description. State the sequence, every modification with its position, the theoretical mass calculated from that structure, the purity method and limit, the salt form, the quantity of *pure* material required, and the documentation expected.

A workable request template:

- **Sequence** in one-letter code, with non-natural residues defined.
- **Modifications** itemised by position, including terminal caps and any linker.
- **Theoretical mass** recalculated for the modified structure, to two decimals.
- **Purity** with the method stated: column chemistry, gradient, wavelength.
- **Counter-ion** named, with a residual limit for the exchange ion.
- **Deliverable quantity** of released material, not crude.
- **Documentation**: certificate with purity, identity, water, content and counter-ion.

## Which catalogue compounds illustrate the trade-offs?

**Direct answer.** The existing catalogue already contains one example of each modification class, which makes it a useful reference for what a custom analogue will cost.

- [PEG-MGF](/peptides/peg-mgf) shows the PEGylation case: the PEG chain extends circulation behaviour in laboratory systems and adds both reagent cost and purification difficulty.
- [MGF (Mechano Growth Factor)](/peptides/mgf-mechano-growth-factor) is the unmodified parent, a useful comparison for what the PEG actually changed.
- [SS-31 (Elamipretide)](/peptides/ss-31-elamipretide) is a short aromatic peptide whose behaviour is dominated by the aromatic residues rather than by length.
- [GHK-Cu](/peptides/ghk-cu) is a metal complex, where the copper is part of the specification rather than a counter-ion in the usual sense.

## FAQ

**What is the most common custom modification?**
N-terminal acetylation and C-terminal amidation, because they are cheap to add and stabilise the termini against exopeptidase attack in laboratory systems.

**Does a modification change the molecular weight on the certificate?**
Yes. Every modification adds or removes mass, so the theoretical molecular weight must be recalculated and stated on the specification before synthesis starts.

**Why does PEGylation cost so much more?**
The PEG chain is a separate reagent, the conjugation is a second reaction step, and purification of a conjugate with a mass distribution is harder than purifying a single molecular species.

**How many residues before synthesis difficulty rises sharply?**
There is no single threshold, but coupling efficiency and deletion-sequence load rise noticeably beyond roughly thirty residues, and every additional residue compounds the effect.

**Can a supplier guarantee a custom sequence will work?**
No. Feasibility is an assessment based on sequence motifs, not a guarantee. The deliverable is a specification and a lot that meets it, not a biological outcome.

## Related reading

- [Peptide Sequence Notation](/peppedia/peptidesequencenotation) — how to write the sequence unambiguously.
- [TFA vs Acetate Peptide Salts](/peppedia/tfavsacetatesaltforms) — the salt decision that follows synthesis.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
