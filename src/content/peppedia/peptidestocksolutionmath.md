---
title: 'Stock Solution Math: From Milligrams to Molarity'
description: 'Peptide stock solution math: mg to molarity, dilution series that hold, and the arithmetic that breaks an assay.'
seoTitle: 'Peptide Stock Solution Math and Dilutions | DCHEMI Peppedia'
seoDescription: 'Peptide stock solution math: mg to molarity, dilution series that hold, and the arithmetic that breaks an assay.'
category: handling
tags: ['dilution', 'molarity', 'stock solution', 'assay design', 'lab math']
publishedAt: 2026-12-06
updatedAt: 2026-12-12
readingMinutes: 9
relatedPeptides: ['bpc-157', 'semaglutide', 'tb-500-thymosin-beta-4-fragment', 'mots-c', 'ghk-cu']
faqs:
  - q: 'How do I convert milligrams of peptide to micromolar?'
    a: 'Divide the mass in milligrams by the molecular weight in g/mol to get micromoles, then divide by the volume in litres to get micromolar. A 2 mg vial of a 1,419.5 g/mol peptide is 1.41 micromol; in 2 mL that is 705 micromolar.'
  - q: 'Does the counter-ion change the molarity calculation?'
    a: 'It changes the mass you actually have. Use peptide content, not the label weight, if you need an accurate molar figure. A vial at 87% content holds 13% less peptide than the label suggests.'
  - q: 'Why does my dilution series drift at the low end?'
    a: 'Adsorption. At nanomolar concentrations a meaningful fraction of the peptide binds to plastic, so nominal and actual concentrations diverge. A carrier protein or low-binding tubes reduce the loss.'
  - q: 'Should I make a single concentrated stock or several?'
    a: 'A single stock at the highest workable concentration, split into single-use aliquots, is more reproducible than re-dissolving a vial each time. Repeated freeze-thaw is the larger error source.'
  - q: 'Is a ten-fold serial dilution always appropriate?'
    a: 'Only when the assay response spans several orders of magnitude. For a narrow window, half-log or two-fold steps give better curve resolution with fewer points lost at the extremes.'
  - q: 'Why does adding 10 µL to 990 µL give 1:100 rather than 1:99?'
    a: 'Because the final volume is 1,000 µL, not 990. Dilution factor is total volume divided by added volume, so 1,000/10 = 100. Calculating against the buffer volume alone understates every concentration by about one percent and more at higher additive fractions.'
references:
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Most failed assays do not fail because the peptide was wrong. They fail because the concentration on the worksheet was not the concentration in the well. The arithmetic is simple; the places it goes wrong are not.

## How do you convert a peptide mass into a molar concentration?

Mass divided by molecular weight gives moles, and moles divided by volume gives molarity. The two traps are the unit conversion — milligrams and micromoles — and the peptide content correction, which changes the mass before the division rather than after it.

**Direct answer.** Divide the mass in milligrams by the molecular weight in g/mol to obtain micromoles, then divide by the volume in litres to obtain micromolar. A 5 mg vial of a 4,731 g/mol peptide is 1.057 µmol, which in 5 mL is 211 µM.

| Step | Formula | Worked example |
| --- | --- | --- |
| Mass to micromoles | mg ÷ (g/mol) × 1000 | 5 ÷ 4,731 × 1000 = 1.057 µmol |
| Micromoles to molarity | µmol ÷ mL = mM | 1.057 ÷ 5 = 0.211 mM |
| Molarity in micromolar | mM × 1000 | 0.211 mM = 211 µM |
| Correction for content | ÷ peptide content fraction | 211 ÷ 0.872 = 242 µM actual |

That last line is the step most worksheets skip. The certificate states peptide content, and 5 mg of powder at 87.2% content is 4.36 mg of peptide, not 5 mg. If the study compares concentrations across suppliers, the correction is not optional.

## What is the difference between stock, intermediate and working solutions?

Each transfer is a chance to introduce an error, and a three-step chain multiplies that chance. The practical fix is to keep the stock concentrated, make one intermediate in the assay buffer, and deliver a small volume into the well.

**Direct answer.** A stock is the highest concentration the peptide tolerates in a defined solvent; an intermediate is a single dilution off the stock; the working solution is what enters the assay. Each transfer multiplies the error, so fewer steps is better.

Three rules that keep the chain intact:

1. **Make the stock at the highest concentration that stays in solution**, so the volume added to the assay stays below 1% of the well.
2. **Prepare intermediates in the assay buffer**, not in water, so the final matrix matches.
3. **Record the actual volume delivered**, not the nominal pipette setting.

A stock at 1 mM added at 1:1000 gives 1 µM. A stock at 10 µM added at 1:1000 gives 10 nM — and at that concentration adsorption to the tube becomes a real variable.

| Level | Typical concentration | Volume added to well |
| --- | --- | --- |
| Stock | 1–10 mM | None directly |
| Intermediate | 10–1,000 µM | 1–10 µL per 1 mL |
| Working | 1 nM–10 µM | — |

## How many points should a dilution series have?

The series has to cover the response, not a round number of steps. Eight to twelve points spaced half-log usually resolves a sigmoid curve, while a ten-fold series spends most of its points outside the responsive window.

**Direct answer.** Enough to define the top and bottom of the response, with at least two points on the linear portion. Eight to twelve points across the range, spaced half-log, resolves most concentration-response data better than a wider ten-fold series.

| Series | Steps | Range covered | Best for |
| --- | --- | --- | --- |
| Two-fold | 8 | 128× | Narrow response window |
| Half-log | 8 | ~3,000× | Most cell assays |
| Ten-fold | 8 | 10⁷ | Screening, wide-range binding |
| Single point | 1 | — | Only with a validated reference |

The practical constraint is solubility at the top and adsorption at the bottom. If the highest point is not fully dissolved, the curve is describing a suspension.

## Where does the arithmetic actually break?

Four errors account for most wrong concentrations, and all four are visible before the assay runs. The first two change the number, the third changes the denominator, and the fourth changes the volume actually delivered.

**Direct answer.** Four places: content not corrected, counter-ion ignored, dilution volume miscalculated when adding to a well, and unit confusion between mg/mL and mM.

The errors, in order of how often they appear:

- **Content not corrected.** A 13% gap between label mass and peptide mass shifts every point.
- **mM versus µM.** A factor of 1,000 that usually shows up as "the assay did nothing".
- **Dilution into the well.** Adding 10 µL of stock to 990 µL is a 1:100 dilution of the *total*, not of the buffer; the well volume after addition is the denominator.
- **Volume excluded.** Pipetting 5 µL of a viscous DMSO stock is less accurate than 50 µL of an aqueous one; adjust the stock so the accurate volume range is used.

| Error | Effect on nominal concentration |
| --- | --- |
| Content 87 % not applied | 13 % too high |
| mm vs µM confusion | 1,000× |
| 10 µL into 990 µL read as 1:99 | 1 % too high |
| 5 µL pipette on viscous stock | 5–15 % variable |

A worked failure: a 10 mM stock in DMSO diluted 1:100 in buffer gives 100 µM, then 1:100 in the well gives 1 µM. If the second step was calculated against the buffer volume only, the true concentration is 0.99 µM — small here, but at high additive fractions the error grows.

## Which products make the arithmetic harder?

Molecular weight decides how much a milligram matters, and content decides how much of that milligram is peptide. Short peptides and metal complexes are where the two effects combine.

**Direct answer.** Short peptides with low molecular weight, metal complexes, and anything with a low peptide content. The first two change the mass-to-mole ratio; the third changes the mass itself.

| Product | MW | 5 mg is | Note |
| --- | ---: | ---: | --- |
| [GHK-Cu](/peptides/ghk-cu) | 403.93 | 12.4 µmol | Copper included in the mass |
| [TB-500](/peptides/tb-500-thymosin-beta-4-fragment) | 889 | 5.6 µmol | Light fragment; easy to over-concentrate |
| [BPC-157](/peptides/bpc-157) | 1,419.5 | 3.5 µmol | Common stock error at 5 mg/mL |
| [MOTS-c](/peptides/mots-c) | 2,174.6 | 2.3 µmol | Often handled at high µM |
| [Semaglutide](/peptides/semaglutide) | 4,114 | 1.2 µmol | Small volume errors matter less |

- [BPC-157](/peptides/bpc-157) is 1,419.5 g/mol, so a 5 mg vial is a substantial molar amount — it is easy to make a stock far more concentrated than intended.
- [TB-500](/peptides/tb-500-thymosin-beta-4-fragment) at 889 g/mol is lighter still; the same milligram figure is a much larger molar quantity.
- [Semaglutide](/peptides/semaglutide) sits near 4,114 g/mol, so a 5 mg vial is roughly 1.2 µmol and small volume errors matter less.
- [GHK-Cu](/peptides/ghk-cu) is a copper complex: the molar figure depends on whether you count the complex or the free peptide, and the copper content is on the certificate.
- [MOTS-c](/peptides/mots-c) at 2,174.6 g/mol falls between the two extremes and is a common source of unit slips because it is often handled at high micromolar.

## A dilution checklist before the assay

Seven items turn the arithmetic into a record, and the first two are the ones that change the number rather than the procedure.

1. Read the molecular weight and the peptide content from the lot certificate.
2. Compute the molar amount from corrected mass, not label mass.
3. Choose a stock concentration that keeps the assay addition below 1% of well volume.
4. Prepare intermediates in the assay buffer.
5. Record the delivered volume, not the set volume.
6. Run a vehicle-only control at the same additive percentage.
7. Confirm the lowest concentration against the adsorption threshold for that peptide.

## Related reading

- [Choosing a Solvent for Peptide Dissolution](/peppedia/peptidesolubilitysolventselection) — the step before this one.
- [Purity vs Content](/peppedia/purityvscontent) — why the content figure feeds the calculation.
- [Peptides in Cell Culture](/peppedia/peptidecellculturehandling) — where adsorption changes the effective concentration.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
