---
title: 'Measuring Peptide Content: Assay Methods Compared'
description: 'Peptide content assays compared: elemental nitrogen, A280 and gravimetric, and where each one misleads.'
seoTitle: 'Measuring Peptide Content: Assay Methods | DCHEMI Peppedia'
seoDescription: 'Peptide content assays compared: elemental nitrogen, A280 and gravimetric, and where each one misleads.'
category: analytics
tags: ['peptide content', 'elemental analysis', 'A280', 'assay', 'quantification']
publishedAt: 2026-12-06
readingMinutes: 8
relatedPeptides: ['bpc-157', 'tb-500-fragment', 'semaglutide', 'ghk-cu']
faqs:
  - q: 'Why not simply weigh the powder?'
    a: 'Because the powder is peptide plus water plus counter-ion plus residual solvent. Weighing gives the total, not the peptide. The difference can exceed fifteen percent.'
  - q: 'Can I use A280 on every peptide?'
    a: 'No. A280 depends on tryptophan and, less strongly, tyrosine. A peptide with neither, such as BPC-157, has negligible absorbance at 280 nm and cannot be quantified that way.'
  - q: 'What does elemental nitrogen analysis actually measure?'
    a: 'The nitrogen fraction of the sample, which is converted to peptide content using the theoretical nitrogen content of the sequence. It is robust but assumes the sequence is known and pure.'
  - q: 'Which method should a certificate use?'
    a: 'Elemental analysis is the common convention for lyophilised peptides. A280 is useful in solution and for stability trends, but it needs a known extinction coefficient.'
  - q: 'Do the methods disagree?'
    a: 'They can, and that is informative. A large gap between nitrogen-based content and a gravimetric fill usually points to water or counter-ion load rather than to a weighing error.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

Purity and content are different numbers, and confusing them is the most common quantitative mistake in peptide procurement. Purity says what fraction of the peptide-related material is the target sequence. Content says how much of the powder is peptide at all. Only the second one tells you how much material you actually have.

## What does each assay actually measure?

**Direct answer.** Elemental nitrogen measures the nitrogen fraction; A280 measures aromatic absorbance in solution; gravimetric fill measures total powder mass. Each is a proxy for peptide content with a different set of assumptions.

| Method | Measures | Needs | Fails when |
|---|---|---|---|
| Elemental analysis (N%) | Nitrogen fraction of the sample | Known sequence and nitrogen content | Non-peptide nitrogen present |
| UV A280 | Aromatic residues in solution | Trp or Tyr in the sequence | Peptide has no aromatic residues |
| Gravimetric fill | Total mass in the vial | Accurate balance and tare | Water and counter-ion inflate it |
| Nitrogen by combustion | Total nitrogen, similar to elemental | Same as elemental | Volatile nitrogen contaminants |

## Why does elemental nitrogen dominate for lyophilised peptides?

**Direct answer.** Because it is insensitive to water and counter-ion in a useful way: water and acetate contain no nitrogen, so the nitrogen signal tracks the peptide backbone rather than the whole powder.

The calculation is straightforward. If a sequence contains a known number of nitrogen atoms and a known molecular weight, the theoretical nitrogen percentage follows, and the measured percentage divided by the theoretical gives the peptide content. A 39-residue peptide at 87% content means roughly 13% of the powder is water, counter-ion and residual solvent.

That arithmetic, and the way it reconciles with purity, is worked through in [Purity vs Content](/peppedia/purityvscontent).

## When can A280 be used?

**Direct answer.** When the sequence contains tryptophan or tyrosine and the extinction coefficient is known. It is excellent for comparing concentrations across a dilution series and useless for a peptide with no aromatic residues.

Catalogue examples make the distinction concrete:

- [Semaglutide](/peptides/semaglutide) contains tryptophan and can be followed at 280 nm in solution.
- [BPC-157](/peptides/bpc-157) has no tryptophan and no tyrosine, so A280 is essentially blind to it.
- [TB-500 Fragment](/peptides/tb-500-fragment) likewise lacks aromatic residues; a colorimetric or nitrogen method is required.
- [GHK-Cu](/peptides/ghk-cu) absorbs strongly in the visible because of the copper centre, which interferes with simple UV quantification unless the wavelength is chosen carefully.

A practical rule: if the sequence has no Trp and no Tyr, do not report A280 as a content measurement.

## How should the two numbers be reconciled?

**Direct answer.** Multiply them. Peptide content times purity gives the fraction of the powder that is the target sequence, which is the only figure that compares across suppliers.

A worked example: 5 mg nominal fill, 87% peptide content, 99.4% purity. The actual target peptide is about 4.32 mg, not 5 mg. That is why comparing two quotes on price per milligram without the content figure is comparing two different denominators.

## What do disagreements between methods tell you?

**Direct answer.** They localise the problem. If nitrogen-based content is low but the fill weight is on target, the missing mass is water or counter-ion. If both are low, the fill itself is short.

| Observation | Likely cause | Next question |
|---|---|---|
| Content low, fill correct | Water or counter-ion load | What are the Karl Fischer and ion chromatography results? |
| Content correct, fill high | Overfill compensating for purity | Is the purity figure lot-specific? |
| A280 much lower than nitrogen | Adsorption or no aromatic residues | Is the method appropriate to the sequence? |
| Both low | Underfill | What is the gravimetric verification method? |

## A quantification checklist for incoming lots

1. Confirm the certificate states the method, not just the result.
2. Check the sequence has the residues the method requires.
3. Reconcile content, water and counter-ion against 100%.
4. Convert nominal fill to target peptide mass before comparing prices.
5. Record the extinction coefficient if A280 is used in-house.
6. Re-run the same method at retest so the two data points are comparable.

## FAQ

**Why not simply weigh the powder?**
Because the powder is peptide plus water plus counter-ion plus residual solvent. Weighing gives the total, not the peptide. The difference can exceed fifteen percent.

**Can I use A280 on every peptide?**
No. A280 depends on tryptophan and, less strongly, tyrosine. A peptide with neither, such as BPC-157, has negligible absorbance at 280 nm and cannot be quantified that way.

**What does elemental nitrogen analysis actually measure?**
The nitrogen fraction of the sample, which is converted to peptide content using the theoretical nitrogen content of the sequence. It is robust but assumes the sequence is known and pure.

**Which method should a certificate use?**
Elemental analysis is the common convention for lyophilised peptides. A280 is useful in solution and for stability trends, but it needs a known extinction coefficient.

**Do the methods disagree?**
They can, and that is informative. A large gap between nitrogen-based content and a gravimetric fill usually points to water or counter-ion load rather than to a weighing error.

## Related reading

- [Purity vs Content](/peppedia/purityvscontent) — the two numbers this article reconciles.
- [How to Read a Peptide Certificate of Analysis](/peppedia/readingapeptidecoa) — where the method should be stated.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
