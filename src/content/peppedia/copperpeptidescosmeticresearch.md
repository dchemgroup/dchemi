---
title: 'Copper Peptides (GHK-Cu, AHK-Cu) in Cosmetic Raw-Material Research'
description: 'Copper peptide chemistry: Cu(II) coordination, the blue colour, copper content and lot checks.'
seoTitle: 'Copper Peptides (GHK-Cu, AHK-Cu) — PepPedia'
seoDescription: 'Copper peptide chemistry: Cu(II) coordination, the blue colour and how to verify copper content.'
category: chemistry
tags: ['GHK-Cu', 'copper peptide', 'cosmetic raw material', 'ICP-MS']
publishedAt: 2026-09-01
updatedAt: 2026-12-12
readingMinutes: 8
relatedPeptides: ['ghk-cu', 'ahk-cu']
faqs:
  - q: 'Why is GHK-Cu blue?'
    a: 'The blue colour comes from Cu(II) coordinated to the peptide backbone — a d–d transition in the copper complex. Colour intensity is a rough visual indicator of complexation, but it is not a quantitative assay.'
  - q: 'What is the copper-to-peptide ratio in GHK-Cu?'
    a: 'The complex is conventionally described as 1:1, with Cu(II) bound through the N-terminal amine and the histidine imidazole. In practice, batch certificates should state the measured copper content rather than assume stoichiometry.'
  - q: 'Can copper peptides be combined with vitamin C or strong chelators?'
    a: 'Not in the same phase without compatibility testing. Ascorbic acid reduces Cu(II) and chelators strip the metal, both of which change the complex. Sequential application or separate phases are the usual formulation strategies.'
  - q: 'How much copper should a GHK-Cu certificate report?'
    a: 'For a 1:1 complex with the catalogue formula C14H24CuN6O4 and MW 403.93 Da, copper is 63.55/403.93 = 15.7 % of the mass. A measured value well below that indicates free peptide or a different stoichiometry; well above it suggests residual copper salts.'
  - q: 'Is a darker blue powder a stronger product?'
    a: 'No. Colour depth is not a potency measure. Very dark material can indicate excess free copper, and pale material can indicate incomplete complexation. The measured copper content and the HPLC profile decide, not the shade.'
references:
  - text: "Pickart L, Margolina A. Regenerative and Protective Actions of the GHK-Cu Peptide. Int J Mol Sci. 2018;19(7):1987"
    url: "https://doi.org/10.3390/ijms19071987"
  - text: "Lintner K, Peschard O. Biologically active peptides: from a laboratory bench curiosity to a functional skin care product. Int J Cosmet Sci. 2000;22(3):207"
    url: "https://doi.org/10.1046/j.1467-2494.2000.00010.x"
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

Copper peptides occupy a niche between peptide chemistry and inorganic coordination chemistry. They are sold as cosmetic raw materials and research reagents, and their analytical profile is unusual: the interesting part is not only the peptide, but the metal bound to it.

## The complex, not just the peptide

GHK-Cu is a tripeptide (glycyl-histidyl-lysine) complexed with copper(II); AHK-Cu follows the same pattern with alanine in place of glycine. In both, the metal is held by the N-terminal amine and the histidine imidazole, and that coordination is what produces the characteristic blue colour.

Two practical consequences follow. First, **the colour is the complex**: a batch that is pale, grey or greenish may be partially uncomplexed or oxidised, while a very dark batch may carry excess free copper. Second, **the mass you weigh is the complex, not the peptide** — so every molarity calculation must use the copper-containing molecular weight.

| Parameter | GHK-Cu (catalogue) | AHK-Cu (catalogue) |
| --- | --- | --- |
| CAS | 89030-95-5 | 300801-03-0 |
| Molecular formula | C14H24CuN6O4 | — |
| Molecular weight | 403.93 Da | 415.94 Da |
| Copper share of mass (1:1) | 15.7 % | 15.3 % |
| Appearance | Blue lyophilized powder | Blue lyophilized powder |

The MW difference is the arithmetic check worth remembering: GHK-Cu at 403.93 Da and AHK-Cu at 415.94 Da differ by 12 Da, which is exactly one CH2 — the glycine-to-alanine substitution. If a certificate reports the wrong one, the identity claim is wrong before any assay is run.

## What belongs on the certificate

A copper peptide certificate has to describe two things at once: the peptide and the metal. Most commercial certificates describe only the first, which is why a "GHK-Cu ≥99 %" line with no copper assay tells you almost nothing about whether the material is the complex you ordered.

| Parameter | Method | Why it matters |
| --- | --- | --- |
| Peptide identity | ESI-MS (peptide portion) | Confirms the sequence |
| Copper content | ICP-MS or AAS | Confirms complexation ratio |
| Appearance | Visual | Blue to deep-blue powder or solution |
| Purity (HPLC) | RP-HPLC | Peptide-related impurities |
| Water content | Karl Fischer | Powder handling and stability |
| Counter-ion | Stated | Typically acetate |

A certificate that reports only "GHK-Cu ≥99 %" without a copper assay is describing the peptide, not the complex. The reverse is also true: a copper assay without an HPLC purity figure cannot distinguish intact complex from degraded peptide that still binds metal.

## The copper mass balance

For a 1:1 complex, copper is 63.55/403.93 = 15.7 % of the mass. That number is the fastest sanity check available, because it does not require a reference standard — only the measured copper percentage and the stated molecular weight.

| Measured copper | Reading |
| --- | --- |
| 15–16 % | Consistent with a 1:1 complex |
| 12–14 % | Possible partial decomplexation or excess peptide |
| Above 17 % | Possible residual copper salts or a different stoichiometry |
| Not reported | The certificate does not describe the complex |

These ranges are arithmetic, not a pharmacopoeial specification: they tell you whether the number is plausible, not whether the batch is acceptable. The acceptance criterion still has to come from the supplier's written specification.

## Formulation compatibility

Copper complexes are sensitive to anything that competes for the metal or reduces it, and the incompatibilities are predictable from the chemistry rather than discovered by trial. Ascorbic acid and thiols reduce Cu(II) to Cu(I); EDTA and high citrate strip the metal; high pH promotes hydrolysis and copper hydroxide formation; anionic surfactants can precipitate the complex through charge interaction.

| Ingredient class | Effect on the complex | Usual mitigation |
| --- | --- | --- |
| Ascorbic acid, thiols | Reduces Cu(II), bleaches the colour | Separate phase or sequential steps |
| EDTA, high citrate | Strips copper from the peptide | Avoid in the same phase |
| High pH (> 7) | Hydrolysis, Cu(OH)2 formation | Buffer mildly acidic to neutral |
| Anionic surfactants | Charge-driven precipitation | Non-ionic or amphoteric systems |
| Strong oxidisers | Peptide oxidation, colour loss | Exclude from the formula |

The standard approach is to formulate the copper peptide in a separate phase, or to sequence application in separate steps, and to confirm compatibility with a short accelerated check rather than assuming it. A formulation that turns from blue to pale green within days has already answered the compatibility question.

## Analytical checks a formulator can run

Not every laboratory has ICP-MS, and incoming inspection still has to happen. Four low-cost checks catch most problems before a batch reaches a formulation bench: a visible-range scan, a colour comparison against a retained reference, the pH of a dilute solution, and a solubility check in the intended vehicle.

1. **UV-Vis scan** — the complex absorbs in the visible region; a shift or loss of the band indicates decomposition.
2. **Colour comparison against a retained reference sample** — crude but effective for incoming inspection.
3. **pH of a 1 % solution** — a large drift from the reference suggests a different salt form or partial decomplexation.
4. **Solubility check** — uncomplexed peptide and the complex do not behave identically in water/glycol systems.

None of these replace a copper assay, but together they make a counterfeit batch expensive to produce: matching colour, pH, solubility and chromatographic behaviour at once is harder than matching colour alone.

## What the catalogue stocks

The two copper peptides are supplied as lyophilised powder in 10-vial kits, priced per vial. GHK-Cu is the lower-cost entry point; AHK-Cu carries the alanine substitution and a higher price per vial at the same mass.

| Product | Pack sizes | Per vial | Per kit (10 vials) |
| --- | --- | ---: | ---: |
| [GHK-Cu](/peptides/ghk-cu) | 50 mg, 100 mg | $2.65 – $3.00 | $26.46 – $30.04 |
| [AHK-Cu](/peptides/ahk-cu) | 50 mg, 100 mg | $7.09 – $9.79 | $70.90 – $97.86 |

Per milligram, the GHK-Cu 100 mg kit is about half the unit cost of the 50 mg kit, which is the usual reason a formulator moves to the larger pack size once the compatibility work is done.

## Sourcing notes

Copper peptides are among the most counterfeited cosmetic raw materials, largely because a blue powder is easy to imitate with dye. The two questions that filter most of it out:

- Can you provide the copper content by ICP-MS for this lot?
- Does the HPLC method resolve the peptide peak from free histidine and copper-free GHK?

If the answer to either is "we will ask the factory", the material is being brokered, not manufactured. A third question is worth adding for repeat buyers: does the supplier keep a retained sample of the previous lot, so that a colour or solubility drift can be checked against something real rather than a memory.

## Storage and handling

The lyophilised complex is hygroscopic and light-sensitive. Store it at −20 °C, protected from light and moisture, and let the vial reach room temperature before opening to avoid condensation on the powder. A stock solution is best prepared fresh; if it is held, protect it from light and check the visible spectrum before use, because a faded solution is a decomplexed one.

## Counter-ion and the copper complex

Copper peptides are usually supplied as the acetate salt, and the counter-ion is not a detail. Acetate keeps the solution in a mildly acidic range where the complex is stable; a switch to a stronger acid counter-ion can lower the pH enough to promote dissociation, and a switch to a chloride-rich environment can introduce competing ligands. When a supplier changes counter-ion between lots without telling you, the colour and the visible spectrum may look the same while the reconstitution pH moves by half a unit — enough to change how the material behaves in a formulation.

The practical rule is to specify the counter-ion in the purchase order and to verify that the certificate names it. "GHK-Cu" without a salt statement is not a complete identity, even when the copper assay is correct.

> This article discusses raw-material chemistry for research and formulation development. Products are supplied for laboratory and analytical use only; not for human or veterinary use.
