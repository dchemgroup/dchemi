---
title: 'GH Secretagogues: DAC, Salt Form and Assay'
description: 'Quotes for GH secretagogues are only comparable once three things are fixed: whether the sequence carries a DAC, which salt form it is supplied as, and the HPLC method behind the purity figure.'
seoTitle: 'GH Secretagogues: DAC, Salt Form and Assay — PepPedia'
seoDescription: 'CJC-1295 with and without DAC differ by a 279 Da modification. How salt form, acetate content and HPLC method change what a GH secretagogue quote actually buys.'
category: analytics
tags: ['GH secretagogue', 'CJC-1295', 'ipamorelin', 'DAC', 'acetate']
publishedAt: 2026-11-30
readingMinutes: 7
relatedPeptides: ['cjc-1295-with-dac', 'cjc-1295-without-dac', 'ipamorelin', 'tesamorelin', 'sermorelin-acetate', 'ghrp-2']
faqs:
  - q: 'Are CJC-1295 with DAC and without DAC the same product?'
    a: 'No. The DAC version carries a maleimidopropionyl modification that raises the molecular weight from about 3368 to about 3647 Da. They are different molecules with different handling, and one certificate cannot stand in for the other.'
  - q: 'Why does acetate content matter in a quote?'
    a: 'Acetate is mass that is not peptide. A high acetate content means the vial contains less of the sequence than the nominal weight implies, so two "5 mg" vials can differ in the amount you actually dissolve.'
  - q: 'Can I compare purity figures from two suppliers directly?'
    a: 'Only if the column, gradient, wavelength and integration rules match. A figure measured at 214 nm and one measured at 280 nm are not the same measurement, and a broad or split peak from one method may not appear in the other.'
  - q: 'Which strengths should a first order use?'
    a: 'Match the strength to how much you will consume per session and how many sessions the study needs. Larger vials lower the cost per milligram but raise the cost of a failed lot and the risk of repeated freeze–thaw on a partially used vial.'
references:
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Three checks separate a comparable GH secretagogue quote from a number on a page: whether the sequence carries a DAC, which salt form it is supplied as, and the analytical method behind the purity figure. Buyers who skip them end up comparing a modified peptide against an unmodified one, or a 5 mg vial of acetate salt against a 5 mg vial of a different salt.

## DAC changes the molecule, not just the label

CJC-1295 is sold in two forms, and they are not variants of the same specification:

| Property | CJC-1295 (with DAC) | CJC-1295 (without DAC) |
| --- | --- | --- |
| CAS | 446262-90-4 | 863288-34-0 |
| Molecular weight | ≈ 3647 Da | ≈ 3368 Da |
| Difference | maleimidopropionyl group, ≈ +279 Da | — |
| Catalogue strengths | 2 mg, 5 mg, 10 mg | 2 mg, 5 mg, 10 mg |

The mass difference is not cosmetic. A certificate that reports identity for the DAC-free sequence does not cover the DAC-bearing one, and a purity method developed for one may resolve the other differently. When a quotation says "CJC-1295" without qualification, ask which CAS the lot is released against.

## Salt form and acetate content

Several entries in the catalogue are named with their salt: **Sermorelin Acetate** and **Hexarelin Acetate** carry it in the product name, while others are acetate salts without the word in the title. Two consequences follow for procurement:

- **Mass balance.** Acetate adds mass per charged residue. A vial labelled 5 mg that is largely acetate contains less peptide than a vial of the same nominal weight with a lower counter-ion load.
- **pH on reconstitution.** Acetate salts give a mildly acidic solution; TFA salts give a more strongly acidic one. If the diluent is fixed by the method, the salt form is part of the specification.

Ask for acetate content as a percentage on the certificate. Suppliers who report only purity cannot answer the question, and that is itself an answer about how much they know their own material.

## What the purity number compares

Purity is an area percentage at a chosen wavelength, so the method is part of the number.

| Peptide class | Common analytical issue | What to ask |
| --- | --- | --- |
| Small secretagogues (GHRP-2, GHRP-6, ipamorelin) | closely eluting diastereomers, poor retention | column chemistry and gradient |
| Modified secretagogues (CJC-1295 with DAC, tesamorelin) | lipophilic modification, broad peak | wavelength and integration rules |
| Acetate salts (sermorelin, hexarelin) | counter-ion tailing, fronting | whether acetate is included in integration |

None of these are fail conditions on their own. They are reasons to compare like with like; a 98.5% figure on a method that resolves the main impurity is worth more than a 99.2% figure on a method that does not.

## Strength ladder and kit economics

Each catalogue kit holds ten vials, and strength choice drives the cost per milligram far more than the tier discount does.

| Product | Strengths | Per-vial cost at 1–9 kits |
| --- | --- | --- |
| Ipamorelin | 2 mg / 5 mg / 10 mg | $2.58 / $3.83 / $5.64 |
| CJC-1295 (without DAC) | 2 mg / 5 mg / 10 mg | $4.03 / $7.17 / $12.40 |
| Tesamorelin | 2 mg to 20 mg | from $5.71 per vial |

The per-milligram cost falls sharply as the vial gets stronger, but a large vial that is opened repeatedly accumulates handling risk. For a first order, one kit at the strength you will actually consume beats a stronger vial used across many sessions. The arithmetic of that trade-off is worked through in [Normalising Peptide Quotes](/peppedia/peptidepricepermg).

## Six questions that make a quote comparable

1. **DAC status** — with or without, and which CAS the lot is released against.
2. **Salt form** — acetate, TFA, or free base, and the counter-ion percentage.
3. **Purity method** — column, gradient, wavelength and integration threshold.
4. **Identity method** — mass spectrometry, with observed versus theoretical mass.
5. **Lot certificate** — the certificate for the lot being shipped, not a sample from an earlier batch.
6. **Strength and kit count** — with the kit defined as ten vials.

A supplier who answers all six is selling a specification. A supplier who answers two is selling a price, and the price will not survive the first comparison.

## Where the risk sits

The recurring failure in this product family is not contamination but substitution: a DAC-free certificate presented for a DAC-bearing lot, or an acetate salt quoted against a TFA weight. Both look correct on an invoice. Both are caught only by reading the certificate against the CAS and the salt form — which is why the comparison belongs in the quotation stage, not in the receiving bay.

For the document side, see [How to Read a Peptide Certificate of Analysis](/peppedia/readingapeptidecoa). For method-specific issues on the GLP-1 class, see [Analytical Testing of GLP-1 and GIP Peptides](/peppedia/glp1peptideanalytics).

> Analytical and procurement discussion only. All products are supplied for research, laboratory and analytical use; not for human or veterinary use. CAS numbers, molecular weights, strengths and prices shown on this site reflect our catalogue at the time of writing — confirm them against the lot certificate of analysis and the signed quotation before purchase.
