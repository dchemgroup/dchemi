---
title: 'Designing a Cell-Based Potency Assay for Research Peptides'
description: 'How to build a peptide potency assay that reproduces: reference standard, curve fitting, controls and reporting.'
seoTitle: 'Designing a Peptide Potency Assay'
seoDescription: 'How to build a peptide potency assay that reproduces: reference standard, curve fitting, controls and reporting.'
category: analytics
tags: ['potency assay', 'EC50', 'four-parameter', 'bioassay', 'receptor']
publishedAt: 2026-12-11
updatedAt: 2026-12-12
readingMinutes: 9
featured: false
relatedPeptides: ['semaglutide', 'tirzepatide', 'melanotan-ii-mt-2', 'bpc-157']
faqs:
  - q: 'What is the difference between purity and potency?'
    a: 'Purity is the proportion of the intended molecule in the vial. Potency is how much biological response that material produces. A 99% pure lot can be low potency if it has lost activity in handling.'
  - q: 'How many points does a concentration-response curve need?'
    a: 'Eight to twelve points across the responsive range, in duplicate, with the top and bottom plateaus included. Fewer points give an EC50 with an unusable confidence interval.'
  - q: 'Should I use a four-parameter fit?'
    a: 'Yes for almost all receptor assays. The four-parameter logistic handles asymmetry that a three-parameter fit misrepresents, and it is available in every standard curve-fitting package.'
  - q: 'How do I express potency?'
    a: 'As an EC50 with a confidence interval, and as a relative potency against a reference standard. The second is what makes lots comparable across days.'
  - q: 'What acceptance criterion should a potency assay use?'
    a: 'A relative potency window agreed in advance, typically 0.80 to 1.25 against the reference, with the confidence interval reported alongside. The window is a policy choice; what is not optional is setting it before the plate runs.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

A purity certificate tells you what fraction of the material is the intended molecule. It does not tell you whether that molecule still works. Potency assays fill that gap, and they are the part of peptide QC most often improvised — a single concentration, a single plate, no reference standard, and an EC50 calculated from four points.

This article sets out a potency assay that reproduces across days and operators: the reference standard, the curve, the controls, and the numbers worth reporting.

## What a potency assay must deliver

A potency assay answers a comparative question rather than an absolute one: how much response does this lot produce relative to a reference? Every design choice follows from that, and the reference standard is what makes the comparison meaningful across days and operators.

**Direct answer.** A comparative answer — this lot versus a reference — supported by a full concentration-response curve, plate and day controls, and a readout chosen for the mechanism. Without a reference standard the number cannot be compared with anything.

| Requirement | Why |
| --- | --- |
| A reference standard | Without one, potency numbers are not comparable across days |
| A full concentration-response curve | Single points cannot distinguish potency from assay noise |
| Plate and day controls | Assay performance varies; controls make that visible |
| A defined readout | cAMP, reporter, viability — chosen for the mechanism |

The reference standard is the single most important element. The qualification of one is covered in [Reference Standards for Peptide QC](/peppedia/peptidereferencestandards).

## Choosing the readout

The readout has to match the mechanism rather than the convenience of the laboratory. A viability endpoint cannot resolve a receptor-mediated response, and a reporter assay cannot resolve a repair phenotype.

**Direct answer.** Choose the readout that sits closest to the mechanism: cAMP or a cAMP-responsive reporter for incretin and melanocortin receptors, a migration or proliferation endpoint for repair peptides, and viability for cytotoxic tools.

| Peptide class | Example | Sensible readout |
| --- | --- | --- |
| GLP-1 / GIP agonists | [Semaglutide](/peptides/semaglutide), [Tirzepatide](/peptides/tirzepatide) | cAMP accumulation or CRE-luciferase |
| Melanocortin agonists | [Melanotan II](/peptides/melanotan-ii-mt-2) | cAMP in MC1R or MC4R cells |
| Repair peptides | [BPC-157](/peptides/bpc-157) | Migration or proliferation endpoint |
| Cytotoxic tools | PNC-27 | Viability with a clear lysis window |

A cAMP assay on a receptor-transfected line is the cleanest design in the catalogue: the mechanism is direct, the dynamic range is wide, and the readout is quantitative.

## The curve

The curve is the measurement, and everything else supports it. Eight to twelve points with both plateaus on the plate is the difference between an EC50 with a confidence interval and a number that cannot be defended.

**Direct answer.** Eight to twelve concentrations, half-log or threefold spacing, covering three orders of magnitude around the expected EC50, in duplicate, with both plateaus present and a four-parameter logistic fit.

| Curve feature | Requirement | Common failure |
| --- | --- | --- |
| Points | 8–12 | Six points, no plateau |
| Spacing | Half-log or threefold | Uneven spacing, no low plateau |
| Replicates | Duplicate or triplicate | Single wells |
| Fit | Four-parameter logistic | Linear fit to a sigmoid |
| Report | EC50 with 95% CI | EC50 alone |

The four-parameter fit matters because real curves are asymmetric. A three-parameter fit forces symmetry and biases the EC50, particularly when the top plateau is not fully reached.

## Controls that make the run usable

Controls are what convert a plate into a measurement, and the reference curve on every plate is the one that allows Monday to be compared with Friday. The rest confirm that the cells, the vehicle and the receptor are behaving as expected.

**Direct answer.** A reference standard curve, a vehicle-only well, a positive control agonist, an antagonist control once per cell lot, and an inactive analogue once per study. The reference curve on every plate is what anchors relative potency.

| Control | Purpose | Frequency |
| --- | --- | --- |
| Reference standard curve | Anchors relative potency | Every plate |
| Vehicle only | Defines the baseline | Every plate |
| Positive control agonist | Confirms the cells respond | Every plate |
| Antagonist control | Confirms receptor mediation | Once per cell lot |
| Scrambled or inactive analogue | Confirms specificity | Once per study |

The reference curve on every plate is what allows day-to-day comparison. Without it, an EC50 from Monday and one from Friday differ for reasons that have nothing to do with the sample.

## Relative potency

Reporting a ratio rather than an absolute EC50 is what makes a potency result portable. The ratio is computed from two curves fitted on the same plate, so plate-to-plate variation largely cancels.

**Direct answer.** Report potency as the reference EC50 divided by the sample EC50, fitted on the same plate, with a confidence interval. A value of 1.0 means the sample behaves like the reference; 0.8 means it needs 25 percent more material for the same response.

Report potency as a ratio to the reference, not as an absolute EC50.

Relative potency = EC50(reference) ÷ EC50(sample), with the two curves fitted on the same plate. A value of 1.0 means the sample behaves like the reference; 0.8 means it needs 25% more material to produce the same response.

| Relative potency | Interpretation |
| --- | --- |
| 0.9–1.1 | Equivalent within assay variability |
| 0.7–0.9 | Reduced potency; investigate handling or lot |
| Below 0.7 | Material likely degraded or mis-handled |
| Above 1.3 | Check the standard; a sample is rarely more potent |

## Sources of irreproducibility

Most of the variability in a potency assay comes from four sources that have nothing to do with the peptide. Each is controllable, and each leaves a signature in the data.

**Direct answer.** Serum lot, cell passage, peptide adsorption and incubation time. A serum change can shift the baseline twofold, receptor density drifts with passage, adsorption removes peptide at nanomolar concentrations, and incubation time changes the apparent EC50 for partial agonists.

**Serum lot.** Serum contains binding proteins and endogenous ligands. A change of lot can shift the baseline by a factor of two.

**Cell passage.** Receptor density drifts with passage. Keep a low-passage stock and record the number.

**Peptide adsorption.** At nanomolar concentrations, peptide adsorbs to plastic. Use low-binding plates and a carrier protein in the dilution buffer.

**Incubation time.** cAMP accumulates and is degraded. A 15-minute and a 60-minute incubation can give different EC50 values for partial agonists.

| Source | Signature in the data | Control |
| --- | --- | --- |
| Serum lot | Whole curve shifts | Same lot across a study |
| Cell passage | Top plateau drifts | Low-passage stock |
| Adsorption | Curve flattens at low nM | Low-binding plates |
| Incubation time | EC50 shifts for partial agonists | Fixed time point |

## Reporting

A potency result should carry six items, and the table below is what a reviewer or a customer actually needs. It takes ten minutes to assemble from data the assay already produces.

**Direct answer.** The sample, the reference, the readout, the fit, the EC50 with its confidence interval, and the relative potency with its interval. Six items, one table, and the conclusion stated in one sentence.

| Item | Example |
| --- | --- |
| Sample | Lot L240118-03, 5 mg |
| Reference | In-house standard, assigned 2026-01-10 |
| Readout | cAMP, 30 min, 37 °C |
| EC50 | 1.4 nM (95% CI 1.1–1.8) |
| Relative potency | 0.94 (95% CI 0.88–1.01) |
| Conclusion | Within assay variability of the reference |

That table is what a reviewer or a customer needs, and it takes ten minutes to assemble from data the assay already produces.

## Normalising the readout

A potency assay compares wells, so the wells have to be comparable. Three normalisations make the difference between a usable curve and a noisy one.

**Direct answer.** Seed a confirmed cell number per well, run a viability check on the plate, keep standards and samples away from edge wells, and normalise luminescence or fluorescence to a cell-number proxy.

**Cell number.** Seed the same number of cells per well, and confirm it. A 20% difference in seeding density shifts the top plateau and biases the EC50.

**Viability.** Run a viability check on the plate. Wells with low viability flatten the curve at the top and look like partial agonism.

**Plate position.** Edge wells evaporate faster and can sit a few degrees cooler. Keep standards and samples away from the outer ring, or accept that the outer wells behave differently.

**Signal normalisation.** If the readout is luminescence or fluorescence, divide by a cell-number proxy — total protein or a viability dye — so well-to-well differences in cell number do not masquerade as potency differences.

These four steps cost minutes and remove most of the day-to-day variability that makes a potency assay feel unreliable.

## When the assay disagrees with the certificate

A lot can pass purity and fail potency, and the reverse. When that happens, the useful question is which measurement is wrong, and the answer usually points at handling rather than at identity.

**Direct answer.** Purity passing with potency failing usually indicates handling damage, while purity failing with potency passing suggests the impurity is inactive in that readout. Confirm identity and test a fresh vial before concluding that the lot is bad.

If purity passes and potency fails, the likely causes are handling damage — freeze-thaw, oxidation, adsorption — rather than a wrong molecule. A mass confirmation rules out identity, and a fresh vial from the same lot rules out handling.

If purity fails and potency passes, the impurity may be an inactive species that does not interfere with the readout. That is a case where the purity limit is doing its job as a proxy, and the potency result explains why the material still works.

Documenting both results, rather than choosing one, is what allows the next lot to be judged.

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
