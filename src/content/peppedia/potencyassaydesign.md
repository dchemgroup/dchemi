---
title: "Designing a Cell-Based Potency Assay for Research Peptides"
description: "How to build a peptide potency assay that reproduces: reference standard, curve fitting, controls and reporting."
seoTitle: "Designing a Peptide Potency Assay"
seoDescription: "How to build a peptide potency assay that reproduces: reference standard, curve fitting, controls and reporting."
category: analytics
tags: ["potency assay", "EC50", "four-parameter", "bioassay", "receptor"]
publishedAt: 2026-12-11
readingMinutes: 8
featured: false
relatedPeptides: ["semaglutide", "tirzepatide", "melanotan-ii-mt-2", "bpc-157"]
faqs:
  - q: "What is the difference between purity and potency?"
    a: "Purity is the proportion of the intended molecule in the vial. Potency is how much biological response that material produces. A 99% pure lot can be low potency if it has lost activity in handling."
  - q: "How many points does a concentration-response curve need?"
    a: "Eight to twelve points across the responsive range, in duplicate, with the top and bottom plateaus included. Fewer points give an EC50 with an unusable confidence interval."
  - q: "Should I use a four-parameter fit?"
    a: "Yes for almost all receptor assays. The four-parameter logistic handles asymmetry that a three-parameter fit misrepresents, and it is available in every standard curve-fitting package."
  - q: "How do I express potency?"
    a: "As an EC50 with a confidence interval, and as a relative potency against a reference standard. The second is what makes lots comparable across days."
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

A purity certificate tells you what fraction of the material is the intended molecule. It does not tell you whether that molecule still works. Potency assays fill that gap, and they are the part of peptide QC most often improvised — a single concentration, a single plate, no reference standard, and an EC50 calculated from four points.

This article sets out a potency assay that reproduces across days and operators: the reference standard, the curve, the controls, and the numbers worth reporting.

## What a potency assay must deliver

A potency assay answers a comparative question: how much response does this lot produce relative to a reference? Everything in the design follows from that.

| Requirement | Why |
|---|---|
| A reference standard | Without one, potency numbers are not comparable across days |
| A full concentration-response curve | Single points cannot distinguish potency from assay noise |
| Plate and day controls | Assay performance varies; controls make that visible |
| A defined readout | cAMP, reporter, viability — chosen for the mechanism |

The reference standard is the single most important element. The qualification of one is covered in [Reference Standards for Peptide QC](https://dchemi.com/peppedia/peptidereferencestandards).

## Choosing the readout

The readout must match the mechanism, not the convenience of the laboratory.

| Peptide class | Example | Sensible readout |
|---|---|---|
| GLP-1 / GIP agonists | [Semaglutide](https://dchemi.com/peptides/semaglutide), [Tirzepatide](https://dchemi.com/peptides/tirzepatide) | cAMP accumulation or CRE-luciferase |
| Melanocortin agonists | [Melanotan II](https://dchemi.com/peptides/melanotan-ii-mt-2) | cAMP in MC1R or MC4R cells |
| Repair peptides | [BPC-157](https://dchemi.com/peptides/bpc-157) | Migration or proliferation endpoint |
| Cytotoxic tools | PNC-27 | Viability with a clear lysis window |

A cAMP assay on a receptor-transfected line is the cleanest design in the catalogue: the mechanism is direct, the dynamic range is wide, and the readout is quantitative.

## The curve

Eight to twelve concentrations, half-log or threefold dilutions, covering three orders of magnitude around the expected EC50. Two wells per concentration, and the top and bottom plateaus must be on the plate.

| Curve feature | Requirement | Common failure |
|---|---|---|
| Points | 8–12 | Six points, no plateau |
| Spacing | Half-log or threefold | Uneven spacing, no low plateau |
| Replicates | Duplicate or triplicate | Single wells |
| Fit | Four-parameter logistic | Linear fit to a sigmoid |
| Report | EC50 with 95% CI | EC50 alone |

The four-parameter fit matters because real curves are asymmetric. A three-parameter fit forces symmetry and biases the EC50, particularly when the top plateau is not fully reached.

## Controls that make the run usable

| Control | Purpose | Frequency |
|---|---|---|
| Reference standard curve | Anchors relative potency | Every plate |
| Vehicle only | Defines the baseline | Every plate |
| Positive control agonist | Confirms the cells respond | Every plate |
| Antagonist control | Confirms receptor mediation | Once per cell lot |
| Scrambled or inactive analogue | Confirms specificity | Once per study |

The reference curve on every plate is what allows day-to-day comparison. Without it, an EC50 from Monday and one from Friday differ for reasons that have nothing to do with the sample.

## Relative potency

Report potency as a ratio to the reference, not as an absolute EC50.

Relative potency = EC50(reference) ÷ EC50(sample), with the two curves fitted on the same plate. A value of 1.0 means the sample behaves like the reference; 0.8 means it needs 25% more material to produce the same response.

| Relative potency | Interpretation |
|---|---|
| 0.9–1.1 | Equivalent within assay variability |
| 0.7–0.9 | Reduced potency; investigate handling or lot |
| Below 0.7 | Material likely degraded or mis-handled |
| Above 1.3 | Check the standard; a sample is rarely more potent |

## Sources of irreproducibility

Four variables account for most of the variability in peptide potency assays.

**Serum lot.** Serum contains binding proteins and endogenous ligands. A change of lot can shift the baseline by a factor of two.

**Cell passage.** Receptor density drifts with passage. Keep a low-passage stock and record the number.

**Peptide adsorption.** At nanomolar concentrations, peptide adsorbs to plastic. Use low-binding plates and a carrier protein in the dilution buffer.

**Incubation time.** cAMP accumulates and is degraded. A 15-minute and a 60-minute incubation can give different EC50 values for partial agonists.

## Reporting

A potency result should carry the sample, the reference, the readout, the fit, the EC50 with confidence interval, and the relative potency with its interval. Six items, one table.

| Item | Example |
|---|---|
| Sample | Lot L240118-03, 5 mg |
| Reference | In-house standard, assigned 2026-01-10 |
| Readout | cAMP, 30 min, 37 °C |
| EC50 | 1.4 nM (95% CI 1.1–1.8) |
| Relative potency | 0.94 (95% CI 0.88–1.01) |
| Conclusion | Within assay variability of the reference |

That table is what a reviewer or a customer needs, and it takes ten minutes to assemble from data the assay already produces.

## Normalising the readout

A potency assay compares wells, so the wells have to be comparable. Three normalisations make the difference between a usable curve and a noisy one.

**Cell number.** Seed the same number of cells per well, and confirm it. A 20% difference in seeding density shifts the top plateau and biases the EC50.

**Viability.** Run a viability check on the plate. Wells with low viability flatten the curve at the top and look like partial agonism.

**Plate position.** Edge wells evaporate faster and can sit a few degrees cooler. Keep standards and samples away from the outer ring, or accept that the outer wells behave differently.

**Signal normalisation.** If the readout is luminescence or fluorescence, divide by a cell-number proxy — total protein or a viability dye — so well-to-well differences in cell number do not masquerade as potency differences.

These four steps cost minutes and remove most of the day-to-day variability that makes a potency assay feel unreliable.

## When the assay disagrees with the certificate

A lot can pass purity and fail potency, and the reverse. When that happens, the useful question is which measurement is wrong.

If purity passes and potency fails, the likely causes are handling damage — freeze-thaw, oxidation, adsorption — rather than a wrong molecule. A mass confirmation rules out identity, and a fresh vial from the same lot rules out handling.

If purity fails and potency passes, the impurity may be an inactive species that does not interfere with the readout. That is a case where the purity limit is doing its job as a proxy, and the potency result explains why the material still works.

Documenting both results, rather than choosing one, is what allows the next lot to be judged.

## Frequently asked questions

**What is the difference between purity and potency?**
Purity is the proportion of the intended molecule in the vial. Potency is how much biological response that material produces. A 99% pure lot can be low potency if it has lost activity in handling.

**How many points does a concentration-response curve need?**
Eight to twelve points across the responsive range, in duplicate, with the top and bottom plateaus included. Fewer points give an EC50 with an unusable confidence interval.

**Should I use a four-parameter fit?**
Yes for almost all receptor assays. The four-parameter logistic handles asymmetry that a three-parameter fit misrepresents, and it is available in every standard curve-fitting package.

**How do I express potency?**
As an EC50 with a confidence interval, and as a relative potency against a reference standard. The second is what makes lots comparable across days.

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
