---
title: 'Measuring Peptide Content: Assay Methods Compared'
description: 'Peptide content assays compared: elemental nitrogen, A280 and gravimetric, and where each one misleads.'
seoTitle: 'Measuring Peptide Content: Assay Methods | DCHEMI Peppedia'
seoDescription: 'Peptide content assays compared: elemental nitrogen, A280 and gravimetric, and where each misleads.'
category: analytics
tags: ['peptide content', 'elemental analysis', 'A280', 'assay', 'quantification']
publishedAt: 2026-12-06
updatedAt: 2026-12-12
readingMinutes: 9
relatedPeptides: ['bpc-157', 'tb-500-thymosin-beta-4-fragment', 'semaglutide', 'ghk-cu']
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
  - q: 'Can copper peptides be quantified by elemental nitrogen?'
    a: 'Yes, with care. The nitrogen comes from the peptide, so the theoretical percentage must use the copper-containing molecular weight. For GHK-Cu at 403.93 Da with six nitrogen atoms, the theoretical nitrogen is 20.8 percent.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "USP General Chapter <921>, Water Determination"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

Purity and content are different numbers, and confusing them is the most common quantitative mistake in peptide procurement. Purity says what fraction of the peptide-related material is the target sequence. Content says how much of the powder is peptide at all. Only the second one tells you how much material you actually have.

## What does each assay actually measure?

Each method is a proxy, and each proxy carries a different assumption about what else is in the vial. Elemental nitrogen assumes the only nitrogen is peptide nitrogen; A280 assumes the sequence contains aromatic residues; gravimetric fill assumes the powder is what the label says it is.

**Direct answer.** Elemental nitrogen measures the nitrogen fraction; A280 measures aromatic absorbance in solution; gravimetric fill measures total powder mass. Each is a proxy for peptide content with a different set of assumptions.

| Method | Measures | Needs | Fails when |
| --- | --- | --- | --- |
| Elemental analysis (N %) | Nitrogen fraction of the sample | Known sequence and nitrogen content | Non-peptide nitrogen present |
| UV A280 | Aromatic residues in solution | Trp or Tyr in the sequence | Peptide has no aromatic residues |
| Gravimetric fill | Total mass in the vial | Accurate balance and tare | Water and counter-ion inflate it |
| Nitrogen by combustion | Total nitrogen, similar to elemental | Same as elemental | Volatile nitrogen contaminants |

## Why does elemental nitrogen dominate for lyophilised peptides?

Nitrogen is the one element that comes almost entirely from the peptide in a lyophilised powder. Water contains none, acetate contains none, and the usual counter-ions contain none, so the nitrogen signal tracks the backbone rather than the whole powder — which is exactly the property you want in a content assay.

**Direct answer.** Because it is insensitive to water and counter-ion in a useful way: water and acetate contain no nitrogen, so the nitrogen signal tracks the peptide backbone rather than the whole powder.

The calculation is straightforward. If a sequence contains a known number of nitrogen atoms and a known molecular weight, the theoretical nitrogen percentage follows, and the measured percentage divided by the theoretical gives the peptide content.

Take [GHK-Cu](/peptides/ghk-cu): six nitrogen atoms at 14.007 Da each is 84.04 Da, over a molecular weight of 403.93 Da, which is 20.8 % nitrogen. A measured 18.1 % therefore corresponds to 18.1 / 20.8 = 87 % peptide content. A 39-residue peptide at 87 % content means roughly 13 % of the powder is water, counter-ion and residual solvent.

| Sample | Theoretical N % | Measured N % | Implied content |
| --- | ---: | ---: | ---: |
| GHK-Cu (6 N, 403.93 Da) | 20.8 % | 18.1 % | 87 % |
| GHK-Cu (6 N, 403.93 Da) | 20.8 % | 19.8 % | 95 % |
| GHK-Cu (6 N, 403.93 Da) | 20.8 % | 17.0 % | 82 % |

That arithmetic, and the way it reconciles with purity, is worked through in [Purity vs Content](/peppedia/purityvscontent).

## When can A280 be used?

A280 works when the sequence contains tryptophan or tyrosine and you know the extinction coefficient. It is excellent for comparing concentrations across a dilution series, because the measurement is fast and non-destructive, and useless for a peptide with no aromatic residues.

**Direct answer.** When the sequence contains tryptophan or tyrosine and the extinction coefficient is known. It is excellent for comparing concentrations across a dilution series and useless for a peptide with no aromatic residues.

Catalogue examples make the distinction concrete:

- [Semaglutide](/peptides/semaglutide) contains tryptophan and can be followed at 280 nm in solution.
- [BPC-157](/peptides/bpc-157) has no tryptophan and no tyrosine, so A280 is essentially blind to it.
- [TB-500](/peptides/tb-500-thymosin-beta-4-fragment) likewise lacks aromatic residues; a colorimetric or nitrogen method is required.
- [GHK-Cu](/peptides/ghk-cu) absorbs strongly in the visible because of the copper centre, which interferes with simple UV quantification unless the wavelength is chosen carefully.

A practical rule: if the sequence has no Trp and no Tyr, do not report A280 as a content measurement.

| Sequence feature | A280 usable? | Alternative |
| --- | --- | --- |
| Trp present | Yes, with ε known | Nitrogen or gravimetric |
| Tyr only | Yes, weaker signal | Nitrogen |
| No aromatic residues | No | Nitrogen or colorimetric |
| Metal complex | Only off-peak | Nitrogen, or visible-region method |

## How should the two numbers be reconciled?

Content and purity multiply, and the product is the only figure that compares across suppliers. A 5 mg fill at 87 % content and 99.4 % purity holds 4.32 mg of the target sequence, not 5 mg — and that difference is larger than most tier discounts.

**Direct answer.** Multiply them. Peptide content times purity gives the fraction of the powder that is the target sequence, which is the only figure that compares across suppliers.

A worked example: 5 mg nominal fill, 87% peptide content, 99.4% purity. The actual target peptide is about 4.32 mg, not 5 mg. That is why comparing two quotes on price per milligram without the content figure is comparing two different denominators.

| Nominal fill | Content | Purity | Target peptide |
| ---: | ---: | ---: | ---: |
| 5 mg | 87 % | 99.4 % | 4.32 mg |
| 5 mg | 95 % | 99.0 % | 4.70 mg |
| 10 mg | 87 % | 99.4 % | 8.64 mg |
| 10 mg | 80 % | 98.5 % | 7.88 mg |

## What do disagreements between methods tell you?

Disagreement is not noise; it localises the missing mass. A low nitrogen content with an on-target fill points at water or counter-ion; a low fill with normal content points at the filling line; a low A280 against a normal nitrogen result points at the method rather than the material.

**Direct answer.** They localise the problem. If nitrogen-based content is low but the fill weight is on target, the missing mass is water or counter-ion. If both are low, the fill itself is short.

| Observation | Likely cause | Next question |
| --- | --- | --- |
| Content low, fill correct | Water or counter-ion load | What are the Karl Fischer and ion chromatography results? |
| Content correct, fill high | Overfill compensating for purity | Is the purity figure lot-specific? |
| A280 much lower than nitrogen | Adsorption or no aromatic residues | Is the method appropriate to the sequence? |
| Both low | Underfill | What is the gravimetric verification method? |

## A quantification checklist for incoming lots

Six checks turn a certificate into a comparable number, and each one addresses a different way the arithmetic can go wrong. The order matters: method first, then sequence compatibility, then the mass balance.

1. Confirm the certificate states the method, not just the result.
2. Check the sequence has the residues the method requires.
3. Reconcile content, water and counter-ion against 100 %.
4. Convert nominal fill to target peptide mass before comparing prices.
5. Record the extinction coefficient if A280 is used in-house.
6. Re-run the same method at retest so the two data points are comparable.

| Check | If it fails |
| --- | --- |
| Method named | Ask for the method before accepting the result |
| Sequence compatible | Do not use the result for quantification |
| Mass balance closes | Ask for water and counter-ion results |
| Fill converted to peptide mass | Price comparison is invalid |
| ε recorded | A280 results are not comparable over time |

## Related reading

- [Purity vs Content](/peppedia/purityvscontent) — the two numbers this article reconciles.
- [How to Read a Peptide Certificate of Analysis](/peppedia/readingapeptidecoa) — where the method should be stated.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
