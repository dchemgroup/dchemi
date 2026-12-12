---
title: 'Labelling a Peptide for an Assay: Biotin and Dye'
description: 'Labelling a peptide: biotin and fluorescent tags, conjugation chemistry, and what the COA must state.'
seoTitle: 'Biotin and Fluorescent Labelling of Peptides | DCHEMI Peppedia'
seoDescription: 'Labelling a peptide: biotin and fluorescent tags, conjugation chemistry, and what the COA must state.'
category: chemistry
tags: ['biotinylation', 'fluorescent labelling', 'conjugation', 'assay', 'custom synthesis']
publishedAt: 2026-12-07
updatedAt: 2026-12-12
readingMinutes: 9
relatedPeptides: ['bpc-157', 'ghk-cu', 'thymosin-alpha-1', 'll-37', 'ss-31-elamipretide']
faqs:
  - q: 'Where should a biotin be attached?'
    a: 'Usually at the N-terminus or on a lysine side chain, away from the binding region. Attaching at a residue inside the active site can abolish activity, so the position is a design decision, not a default.'
  - q: 'Does labelling change the molecular weight?'
    a: 'Yes, by a defined amount that depends on the chemistry. Biotin adds about 244 Da through a standard NHS ester; a fluorescent dye adds several hundred. The theoretical mass on the certificate must be recalculated for the conjugate.'
  - q: 'How is the degree of labelling reported?'
    a: 'As a molar ratio of label to peptide, measured spectrophotometrically for dyes or by mass spectrometry for biotin. The certificate should state the method and the average ratio.'
  - q: 'Will a labelled peptide behave like the parent?'
    a: 'Not always. The tag adds hydrophobicity, can change solubility and can introduce nonspecific binding. A labelled peptide is a different molecule and needs its own validation.'
  - q: 'Is a labelled peptide still for research use?'
    a: 'Yes. Labelling changes the analytical use, not the regulatory status. It remains a research reagent and is not for diagnostic or therapeutic use.'
  - q: 'How much biotin is added per peptide molecule?'
    a: 'In a controlled NHS reaction the target is usually one to two labels per molecule. Higher ratios increase avidity but also aggregation and nonspecific binding, so the degree of labelling should be specified with an acceptance range rather than left open.'
references:
  - text: "ISO 9001:2015, Quality management systems — Requirements"
    url: "https://www.iso.org/standard/62085.html"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

A labelled peptide is a different molecule from its parent. The tag adds mass, changes solubility, and can move the binding behaviour. Buying one is a synthesis specification exercise, not a catalogue selection.

## What are the common labelling chemistries?

The chemistry decides which residue carries the tag, and therefore whether the product is a single defined conjugate or a mixture. NHS chemistry labels every accessible amine, maleimide chemistry needs a free thiol, and click chemistry needs a handle built into the sequence.

**Direct answer.** Biotin through an NHS ester on a lysine or the N-terminus; fluorescent dyes through the same route or through a maleimide on a cysteine; and enzymatic or click chemistries where site specificity matters.

| Chemistry | Attaches to | Typical use | Caveat |
| --- | --- | --- | --- |
| NHS-biotin | Primary amine | Capture, detection | Labels every accessible amine |
| Maleimide dye | Cysteine thiol | Site-specific dye | Requires a free cysteine |
| Click chemistry | Azide or alkyne handle | Precise positioning | Needs the handle in the sequence |
| Enzymatic ligation | A recognition tag | Native-like product | Sequence constraint |

The choice is driven by the sequence: a peptide with several lysines labelled by NHS-biotin will carry a mixture of products unless the reaction is controlled.

## How does labelling change the certificate?

Every value that depends on mass changes with the tag, and a certificate that still quotes the parent mass is describing a different molecule. The conjugate has its own theoretical mass, its own content basis and its own retention time.

**Direct answer.** Every value that depends on mass changes: the theoretical molecular weight, the peptide content base, and the concentration calculation. A certificate that still quotes the unmodified mass is describing the wrong molecule.

The fields that must be recalculated or added:

1. **Theoretical mass** for the conjugate, stated to two decimals.
2. **Degree of labelling**, as a molar ratio with the method.
3. **Purity by RP-HPLC**, which usually shifts retention and splits the peak.
4. **Counter-ion and water**, unchanged in principle but re-measured on the new lot.
5. **Solubility**, because the tag changes it.

| Field | Parent peptide | Biotin conjugate | Dye conjugate |
| --- | --- | --- | --- |
| Theoretical mass | Sequence only | +244 Da per label | +400–700 Da per label |
| Retention | Baseline | Later, more hydrophobic | Later; dye may dominate |
| Detection | 214 nm | 214 nm, biotin invisible | Dye wavelength |
| Content basis | Peptide | Conjugate | Conjugate |

## Why does the chromatogram look different?

The tag changes hydrophobicity and, for dyes, adds absorbance at the detection wavelength. A biotinylated peptide can shift several minutes; a dye-labelled one can dominate the chromatogram, and the peak that looks like product may be the tag.

**Direct answer.** Because the tag changes hydrophobicity and, for dyes, adds absorbance at the detection wavelength. A biotinylated peptide can shift several minutes; a dye-labelled one can dominate the chromatogram.

Practical consequences:

- The gradient may need to be steeper to elute the conjugate.
- A dye with absorbance near 214 nm will produce a large peak that is not peptide.
- Unreacted peptide and multiply labelled species appear as separate peaks, so purity must be defined against the conjugate, not the parent.

Ask for the chromatogram, not just the number.

## When is labelling the wrong choice?

A label is a tool, and it changes what the assay measures. When the readout depends on size, charge or membrane interaction, the tag can alter the result more than the peptide does, and a label-free method is usually the better route.

**Direct answer.** When the assay does not need it, or when the tag would change the property being measured. A labelled peptide is heavier, more hydrophobic and often more prone to nonspecific binding.

Cases where the label costs more than it gives:

- A cell-based readout where the tag changes uptake.
- A binding assay where the label sits near the interface.
- A quantitative assay calibrated against the unlabelled peptide.

In those cases, a detection antibody or a label-free method is usually the better route.

## What should a purchase specification say?

The specification has to define the product, not the intent. Sequence, label, position, expected mass, degree of labelling and purity method are the six fields that make a conjugate order reproducible; missing any one of them leaves the supplier to choose.

**Direct answer.** The parent sequence, the label, the attachment position, the expected mass, the degree of labelling, and the purity method. Without the position, the specification does not define the product.

A specification that survives synthesis:

- Parent sequence with the attachment residue named.
- Label identity and the reactive group.
- Expected mass of the conjugate, calculated.
- Target degree of labelling, with an acceptance range.
- Purity method, including the wavelength, since dyes interfere.
- Salt form and counter-ion of the conjugate.
- Storage conditions, which may differ from the parent.

| Specification line | Weak | Strong |
| --- | --- | --- |
| Position | "Biotinylated" | "N-terminal biotin" |
| Mass | "Conjugate mass" | "Expected 1,663.5 Da" |
| Labelling | "1–2 biotin" | "1.0–1.5 mol/mol, by MS" |
| Purity | "≥95 %" | "≥95 % at 214 nm, conjugate peak" |

## Which products are commonly labelled?

Short, well-behaved sequences are the usual candidates, because the chemistry is easier and the conjugate is easier to characterise. Longer or metal-containing peptides can be labelled, but the conjugate then needs its own solubility and identity work.

**Direct answer.** Short peptides used in binding or cellular uptake studies, where a tag is the only practical detection route. The chemistry is easier on short, well-behaved sequences.

- [BPC-157](/peptides/bpc-157) is often biotinylated for capture assays; the pentadecapeptide has accessible amines for NHS chemistry.
- [LL-37](/peptides/ll-37) is labelled for membrane-binding studies, where the amphipathic character already drives adsorption.
- [SS-31 (Elamipretide)](/peptides/ss-31-elamipretide) is small and aromatic, which makes dye labelling straightforward but also shifts its behaviour.
- [Thymosin Alpha-1](/peptides/thymosin-alpha-1) is longer and acidic; labelling is feasible but the conjugate needs its own solubility check.
- [GHK-Cu](/peptides/ghk-cu) is a copper complex, so labelling competes with the metal centre and the copper content has to be re-established afterwards.

## A labelling checklist

Seven items take a conjugate from an idea to a specification, and each one is cheaper to settle before synthesis than after. The last item is the one most often skipped: the conjugate is a new molecule in every assay that follows.

1. Decide the attachment position before requesting a quote.
2. Confirm the expected mass of the conjugate.
3. Agree the target degree of labelling and its acceptance range.
4. Specify the purity method, including wavelength.
5. Ask for the chromatogram of the conjugate, not the parent.
6. Check solubility of the conjugate separately.
7. Read the labelled peptide as a new molecule in every subsequent assay.

## Related reading

- [Custom Peptide Synthesis](/peppedia/custompeptidesynthesismodifications) — the modifications this builds on.
- [Peptide Sequence Notation](/peppedia/peptidesequencenotation) — how to write the attachment position unambiguously.

For a dye conjugate, the degree of labelling is usually measured by absorbance at the dye maximum against a standard curve; for biotin, mass spectrometry is more direct because biotin has no useful chromophore. Asking which method was used is a quick way to tell whether the supplier measured the conjugate or assumed it.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
