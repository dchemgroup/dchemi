---
title: 'Purity vs. Content: The Two Numbers Buyers Confuse'
description: 'HPLC purity and peptide content are different measurements: what a 99% pure vial really holds.'
seoTitle: 'Purity vs Content: Two Numbers Buyers Confuse — PepPedia'
seoDescription: 'HPLC purity and peptide content differ: what a 99% pure vial really holds, and why salt and water matter.'
category: analytics
tags: ['purity', 'content', 'mass balance', 'salt form']
publishedAt: 2026-09-22
updatedAt: 2026-12-12
readingMinutes: 8
relatedPeptides: ['bpc-157', 'cjc-1295-without-dac', 'semaglutide']
faqs:
  - q: 'If purity is 99%, is the vial 99% peptide?'
    a: 'No. Purity is a chromatographic area percentage — it compares the target peak with other UV-absorbing peaks. It says nothing about counter-ion mass, residual water or non-UV-absorbing material.'
  - q: 'How is peptide content measured?'
    a: 'Typically by mass balance: gross vial mass, net powder mass, then correction for water (Karl Fischer), counter-ion (ion chromatography or titration) and, in some labs, nitrogen content by elemental analysis.'
  - q: 'Does salt form really change the weight that much?'
    a: 'It can. Acetate and TFA salts add mass per charged residue; for a highly charged peptide the counter-ion can account for a meaningful percentage of the powder you weigh out.'
  - q: 'Which number should be used for molarity calculations?'
    a: 'Net peptide content, corrected for water and counter-ion. Purity tells you how clean the peptide is; content tells you how much peptide is present. A certificate reporting only purity is insufficient for quantitative work.'
  - q: 'Can two suppliers report 99% purity and still differ in potency by 15%?'
    a: 'Yes. Area percentage excludes water, counter-ion and non-chromophoric material. Two lots can both integrate to 99% while carrying different water and salt loads, so the peptide mass per milligram of powder differs.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "USP General Chapter <921>, Water Determination"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ICH Q3C(R8), Impurities: Guideline for Residual Solvents (2021)"
    url: "https://www.ich.org/page/quality-guidelines"
---

Two certificates can both say "≥99 %" and still describe vials that differ by 15 % in the amount of peptide you can actually dissolve. The confusion comes from reading purity, content and net weight as the same thing. They are three different measurements taken at three different stages.

## Purity is relative

HPLC purity is an **area percentage**: the target peak divided by the sum of all integrated peaks, measured at a chosen wavelength. The denominator only contains things that absorb UV at that wavelength, which is why purity is a statement about the chromatogram rather than about the powder.

Three consequences follow. A peptide that is 99 % pure by area can still be 80 % peptide by mass, because the remaining 20 % is counter-ion, water and non-chromophoric material that never appears in the chromatogram. Purity says nothing about the absolute amount of material, so a 10 mg vial of 99 % pure peptide and a 10 mg vial of 85 % pure peptide weigh the same. And two "99 %" figures from different wavelengths or gradients are not comparable at all.

| What the certificate says | What it measures | What it cannot tell you |
| --- | --- | --- |
| Purity 99 % (area) | Share of UV-absorbing peak area | Peptide mass in the vial |
| Content 85 % | Peptide fraction of the powder | Whether impurities are present |
| Net fill 10 mg | Total powder mass | How much of it is peptide |
| Water 3.2 % | Moisture by Karl Fischer | Counter-ion share |

## Content is absolute

**Peptide content** answers a different question: of the powder in this vial, what fraction is the peptide molecule itself? It is derived by mass balance, subtracting everything that is not peptide.

```
net powder mass
  − water (Karl Fischer)
  − counter-ion (acetate / TFA / chloride)
  − residual solvents & inorganics
  = peptide mass
```

Content is the number you need when preparing a solution of known molarity. Purity tells you how clean the peptide is; content tells you how much of it is there. A certificate that reports only the first is incomplete for quantitative work, and a certificate that reports neither is a datasheet with a purity line.

## Why salt form matters more than people expect

Peptides carry charges, and each charged residue drags a counter-ion into the powder. Acetate (≈59 g/mol) and TFA (≈113 g/mol) are the usual partners, and the difference is not cosmetic: it changes the mass, the pH after reconstitution and the compatibility of the solution with a cell assay.

| Item | Acetate salt | TFA salt |
| --- | --- | --- |
| Counter-ion mass per charge | ~59 g/mol | ~113 g/mol |
| pH after reconstitution | mildly acidic | strongly acidic |
| Cell-culture compatibility | usually preferred | can inhibit sensitive assays |
| Hygroscopicity | moderate | often higher |

For a peptide with several basic residues, the TFA salt can weigh measurably more than the acetate salt of the same sequence. If your protocol assumes "10 mg of peptide" and the vial contains the TFA salt, your molarity is off before you start. This is not a small effect at the top end: a peptide with four basic residues carries roughly 236 g/mol of TFA against 236 g/mol of acetate — the same charge count, but a different molecular partner and a different solution pH.

## Water content is the quiet third variable

Lyophilised powder is not anhydrous. Karl Fischer values of 2–5 % are routine; above that the material is both diluted and less stable, because residual water drives deamidation and aggregation. A vial at 6 % water has 6 % less peptide per milligram of powder than the nominal fill weight suggests, and that error compounds when a stock solution is prepared by mass.

| Water (KF) | Peptide lost per 10 mg powder | Stability signal |
| ---: | ---: | --- |
| 2 % | 0.2 mg | Typical for a well-dried lot |
| 3–5 % | 0.3–0.5 mg | Routine range |
| 6–8 % | 0.6–0.8 mg | Drying or storage problem |
| Above 8 % | 0.8 mg + | Reject or re-dry before use |

## A worked reconciliation

Suppose a quote offers "BPC-157 10 mg" at one price and a competitor offers "BPC-157 10 mg acetate, 92 % content" at a higher price. The first looks cheaper per milligram until the content is applied: at 92 % content, the second vial holds 9.2 mg of peptide, and the first vial — if its content is 80 % — holds 8.0 mg. The price per milligram of peptide reverses the ranking.

That is the entire argument for normalising before comparing. The arithmetic is simple; the missing number is usually the one the cheaper quote does not publish.

## A practical reconciliation

When a quote and a certificate disagree, reconcile in this order: gross versus net weight, salt form and charge count, water content, then the purity method. Each step removes one source of discrepancy, and the remaining difference is usually the real commercial one.

1. **Gross vs net** — is the quoted weight the fill weight of peptide, or the total powder mass including salt and water?
2. **Salt form** — acetate or TFA, and how many charges does the sequence carry?
3. **Water content** — subtract it before comparing to a competitor's "10 mg".
4. **Purity method** — same wavelength, same gradient? If not, read the numbers as ordinal, not absolute.

None of this requires a QC laboratory on your side. It requires the supplier to state four things on the certificate: net peptide content, salt form, water content and the HPLC method. Suppliers who cannot are usually reselling — and the ones who can will usually tell you the content figure before you ask, because it is the number that makes their product comparable.

## Content in practice: preparing a 1 mM stock

The difference between purity and content becomes concrete at the bench. Take BPC-157, molecular weight 1419.5 Da. A 1 mM solution needs 1.4195 mg of peptide per millilitre; if the powder is 100 % peptide, that is 1.4195 mg of powder. At 85 % content it is 1.67 mg of powder, and at 80 % it is 1.77 mg — a 25 % difference in the mass on the balance for the same nominal concentration.

| Content | Powder for 1 mM BPC-157 | Error if ignored |
| ---: | ---: | ---: |
| 100 % | 1.42 mg/mL | — |
| 92 % | 1.54 mg/mL | −8 % concentration |
| 85 % | 1.67 mg/mL | −15 % concentration |
| 80 % | 1.77 mg/mL | −20 % concentration |

The error is silent: the solution looks identical, the absorbance reads plausibly, and the only evidence is a number the certificate did not print.

## Where certificates get it wrong

Three failure patterns account for most of the confusion in this category. The first is reporting purity under a heading labelled "assay", which makes an area percentage look like a content figure. The second is quoting a fill weight as "10 mg peptide" when the vial holds 10 mg of powder at 85 % content. The third is omitting water entirely, which is the most common omission because Karl Fischer is the test most often skipped on a rush lot.

| Certificate wording | What it actually means | What to ask for |
| --- | --- | --- |
| "Assay 99 %" | Usually HPLC area purity | "Is this area % or content %?" |
| "10 mg/vial" | Powder fill weight | "Net peptide content of this lot?" |
| "Water: pass" | Tested against a limit, value not shown | "KF result in percent" |
| "TFA salt" | Counter-ion named, mass not corrected | "Peptide content corrected for TFA?" |

None of these is necessarily dishonest; each is a place where a buyer can read more certainty than the document contains. The fix is a single question per line, asked before the order rather than after the first failed assay.

> This article covers analytical interpretation only. All products are supplied for research, laboratory and analytical use; not for human or veterinary use.
