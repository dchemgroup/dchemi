---
title: 'Analytical Testing of GLP-1, GIP and Amylin-Class Peptides'
description: 'Why lipidated metabolic peptides defeat generic HPLC: aggregation, deamidation, carryover and method choices.'
seoTitle: 'Analytical Testing of GLP-1 and GIP Peptides — PepPedia'
seoDescription: 'Why lipidated metabolic peptides defeat generic HPLC: aggregation, deamidation, carryover and method choices.'
category: analytics
tags: ['GLP-1', 'LC-MS', 'aggregation', 'method development']
publishedAt: 2026-09-08
updatedAt: 2026-12-12
readingMinutes: 9
relatedPeptides: ['semaglutide', 'tirzepatide', 'retatrutide', 'cagrilintide']
faqs:
  - q: 'Why do GLP-1-class peptides show broad or split peaks on HPLC?'
    a: 'Common causes are on-column aggregation, partial deamidation, disulfide scrambling in cysteine-containing analogues, and slow equilibration between conformers. A shallow gradient and a heated column usually resolve the question.'
  - q: 'Is UV purity enough for a lipidated peptide?'
    a: 'Not on its own. Lipidated analogues may carry impurities with similar chromophores but different acylation states. Mass confirmation, and ideally a second orthogonal method, is needed to establish identity and purity together.'
  - q: 'What causes carryover between injections?'
    a: 'Hydrophobic, lipidated peptides adsorb to tubing, seals and the column inlet. Blank injections and a stronger wash solvent are the standard mitigations, and both should be part of method validation.'
  - q: 'Can one method cover semaglutide, tirzepatide and retatrutide?'
    a: 'Not reliably. The three differ in acylation, chain length and hydrophobicity, so retention and carryover behave differently. A method developed for one can be used as a starting point, but each needs its own gradient and wash verified before release testing.'
  - q: 'How should a deamidated variant be reported?'
    a: 'As a separate peak with its own relative area, not folded into the main-peak percentage. Deamidation adds 1 Da and often co-elutes under generic gradients, which is why a shallow gradient or a mass-based check is needed to see it.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Metabolic peptides — GLP-1, GIP and amylin analogues — are among the most commercially visible products in the research catalogue and among the least forgiving analytically. They combine high hydrophobicity, site-specific modification and a strong tendency to self-associate. A method optimised for a simple linear peptide will often report a confident number that does not survive a second look.

## What makes this class different

Four structural features separate these molecules from a plain linear peptide, and each one has a specific analytical consequence. Lipidation drives retention and carryover; length creates truncation variants; Asn/Gln residues create deamidation variants; and self-association produces concentration-dependent peak shapes that can look like impurities.

| Feature | Analytical consequence |
| --- | --- |
| Lipid/acyl chains (semaglutide, tirzepatide, cagrilintide) | Strong retention, carryover, poor peak shape in high-water gradients |
| Long sequences (30–40 residues) | More deletion/truncation variants with similar retention |
| Deamidation-prone Asn/Gln | +1 Da variants that co-elute with the main peak |
| Disulfide or lactam constraints | Scrambling and isoform formation during sample prep |
| Self-association | Concentration-dependent peak splitting and apparent "impurity" |

None of these are defects in the product by default. They are defects in the *method* if the method does not account for them, and the difference shows up as a purity figure that changes when the sample concentration changes.

## Sample preparation

Sample preparation decides more of the result than the column does. Concentration, solvent strength and age of the prepared solution all move the apparent purity, which is why the method description matters as much as the number it produces.

- **Dissolve at low concentration** (0.1–0.5 mg/mL) to reduce on-column aggregation.
- **Use a solvent that matches the mobile-phase starting condition**, not pure water, to avoid an injection-solvent strength mismatch that distorts early peaks.
- **Prepare fresh.** A sample left on the autosampler at room temperature for 24 hours is not the same sample.
- **Filter or centrifuge** if the peptide is not fully dissolved; undissolved aggregate shows up as a low recovery, not a low purity.

| Preparation choice | Effect on the result | Correct approach |
| --- | --- | --- |
| 2 mg/mL stock | On-column aggregation, split peak | 0.1–0.5 mg/mL |
| Pure water as injection solvent | Early-peak distortion | Match the gradient start |
| Overnight on the autosampler | Deamidation, oxidation | Prepare fresh, run within hours |
| Unfiltered haze | Low recovery read as low purity | Centrifuge or 0.22 µm filter |

## Chromatography

For lipidated analogues, four parameters do most of the work: a shallow gradient, a heated column, an ion-pairing agent, and a wash step that controls carryover. Everything else is secondary, but without these four the method will report a single sharp peak and call it purity.

1. **Shallow gradient** — 0.3–0.5 % B per minute over the elution window, so closely-related variants separate.
2. **Column temperature** — 40–60 °C reduces peak broadening and secondary interactions; check that the peptide tolerates it.
3. **Ion-pairing agent** — TFA at 0.05–0.1 % is standard, though formic acid is preferable when the same method feeds a mass spectrometer.
4. **Wash step** — a high-organic needle wash between injections to control carryover.

Report the wavelength, the gradient and the integration threshold alongside the purity figure. Without them, "99.2 %" is not reproducible, and two suppliers quoting the same number may be measuring different things.

| Parameter | Typical setting | What goes wrong if omitted |
| --- | --- | --- |
| Gradient | 0.3–0.5 % B/min | Variants co-elute into one peak |
| Column temperature | 40–60 °C | Broad peaks, secondary interactions |
| Ion pairing | 0.05–0.1 % TFA or formic acid | Poor peak shape, variable retention |
| Needle wash | High organic | Carryover inflates the next injection |
| Wavelength | 214 nm (peptide bond) | Weak signal, late-eluting impurities missed |

## Mass confirmation

UV alone cannot distinguish a deamidated variant from the parent, or a mono-acylated product from a di-acylated one. **ESI-MS with deconvolution** should be part of release testing for this class, and the certificate should state observed and theoretical mass.

For blends — for example a fixed combination of two metabolic peptides — the analytical question changes: you need a method that resolves both components *and* their individual impurity profiles. A single "purity" figure for a blend is close to meaningless unless it is defined per component.

The three catalogue products illustrate the range: [Semaglutide](/peptides/semaglutide) at 4114 Da carries a lipid chain and a non-natural residue, [Tirzepatide](/peptides/tirzepatide) at 4813 Da is a 39-residue dual agonist with its own acylation pattern, and [Retatrutide](/peptides/retatrutide) at 4731 Da adds a third receptor activity. Each needs its own gradient and its own mass check.

| Product | MW (Da) | Analytical watch-point |
| --- | ---: | --- |
| Semaglutide | 4114 | Acylation state, deamidation of Asn |
| Tirzepatide | 4813 | Long-chain truncation variants |
| Retatrutide | 4731 | Triple-agonist modifications, carryover |

## What a good certificate looks like for this class

A certificate for a lipidated metabolic peptide should let a second laboratory reproduce the number. That means method detail, mass with the modification accounted for, water content, salt form and, for blends, a per-component assay. If any of those is missing, the document supports a price rather than a specification.

- Purity at a stated wavelength, with method details.
- Observed vs theoretical mass, with the modification accounted for in the theoretical value.
- Water content by Karl Fischer.
- Salt form, since these peptides are usually acetate or TFA salts.
- For blends: composition per vial and a per-component assay.

| Field | Minimum acceptable | Why |
| --- | --- | --- |
| Purity | Value + wavelength + gradient | Reproducibility |
| Identity | Observed and theoretical mass | Detects modification errors |
| Water | Karl Fischer percentage | Mass balance |
| Salt form | Named counter-ion | Mass and pH |
| Blend assay | Per component | A single figure hides the ratio |

## A note on comparing suppliers

Because these molecules are in demand, the market contains a wide range of material described with identical-sounding paperwork. The discriminating questions are unglamorous: which column, which gradient, which wavelength, and can you send the chromatogram for this lot? A supplier who can answer in one email is generally the one whose "99 %" means what you think it means.

A second, faster test is to ask for the same lot's mass spectrum and the water result in the same reply. Documents that arrive together were produced together; documents that arrive one at a time, after three reminders, usually come from different places.

## Measuring carryover instead of assuming it

Carryover is the most under-reported error in lipidated-peptide analysis, because it inflates the next injection's purity rather than lowering it. The test is simple: inject a blank immediately after the highest-concentration standard and integrate any peak that appears at the retention time of the analyte.

| Blank result | Reading | Action |
| --- | --- | --- |
| No peak at analyte retention | Carryover below detection | None |
| Small peak < 1 % of previous area | Acceptable for most release testing | Monitor |
| 1–3 % of previous area | Method needs a stronger wash | Add organic needle wash |
| > 3 % of previous area | Results are unreliable | Re-develop the wash step |

A certificate that reports purity without a carryover check is reporting a number that depends on what was injected before it. For a lipidated peptide such as semaglutide or tirzepatide, that is not a theoretical concern: the same column can give two different answers on the same lot depending on injection order.

The practical consequence is a rule: never compare purity figures from two laboratories without also comparing their carryover checks, because the higher number may simply be the one that ran fewer blanks.

> Analytical discussion only. All products are supplied for research, laboratory and analytical purposes; not for human or veterinary use.
