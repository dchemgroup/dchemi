---
title: 'Peptides in Cell Culture: Media, Filtration, Losses'
description: 'Peptides in cell culture: serum binding, plate adsorption, and the controls that keep results reproducible.'
seoTitle: 'Peptides in Cell Culture: Media and Losses | DCHEMI Peppedia'
seoDescription: 'Peptides in cell culture: serum binding, plate adsorption, and the controls that keep results reproducible.'
category: handling
tags: ['cell culture', 'adsorption', 'sterile filtration', 'media', 'assay']
publishedAt: 2026-12-07
updatedAt: 2026-12-12
readingMinutes: 9
relatedPeptides: ['bpc-157', 'll-37', 'thymosin-alpha-1', 'ghk-cu', 'semax']
faqs:
  - q: 'Does serum in the medium affect a peptide?'
    a: 'Yes. Serum proteins bind peptides, which reduces the free fraction available to cells and can buffer the effective concentration. That is one reason a serum-free and a serum-containing format can give different curves for the same nominal concentration.'
  - q: 'Should I filter a peptide solution before adding it to cells?'
    a: 'Filter only if particles are visible or the protocol demands sterility. Many peptides adsorb to membrane materials, so a 0.22 micron filter can remove a meaningful share of a dilute solution. Filter the medium, not the peptide, where possible.'
  - q: 'Why does the same concentration give different results in different plates?'
    a: 'Surface chemistry and protein coating differ. Low-binding plates, untreated polystyrene and coated plates lose different amounts of peptide, and the difference matters most at low nanomolar concentrations.'
  - q: 'Do I need a vehicle control for a peptide in culture?'
    a: 'Yes, at the same solvent percentage and the same volume added. If the peptide is added in DMSO or a dilute acid, the vehicle is a variable and must be controlled.'
  - q: 'How long is a peptide stable in complete medium?'
    a: 'It varies with the sequence, the temperature and the medium. Peptidases in serum shorten the half-life substantially, which is why many protocols replace medium rather than rely on a single addition.'
  - q: 'Does medium pre-incubation change the effective concentration?'
    a: 'Yes. If the peptide is diluted into complete medium and left before plating, serum binding and peptidase activity both act during that interval. Add the peptide to the cells promptly, or pre-incubate for a fixed time across every well so the loss is at least constant.'
references:
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

A peptide that behaved perfectly in buffer can behave differently the moment it meets serum, plastic and a filtration membrane. None of those effects show up on a certificate, and all of them change the concentration the cells actually see.

## What happens to a peptide in complete medium?

Four processes act on a peptide in culture: serum proteins bind it, peptidases cleave it, the plate surface adsorbs it, and any filter used during preparation removes some of it. The nominal concentration is therefore an upper bound rather than the concentration at the cell surface.

**Direct answer.** Serum proteins bind it, peptidases degrade it, and the plate surface adsorbs it. The nominal concentration is therefore an upper bound, and the gap widens as concentration falls and as incubation lengthens.

| Effect | What it does | Practical control |
| --- | --- | --- |
| Serum protein binding | Reduces the free fraction | Run serum-free and serum-containing arms |
| Peptidase degradation | Shortens the exposure window | Replace medium, or use a shorter incubation |
| Plastic adsorption | Removes peptide from solution | Low-binding plates, carrier protein |
| Filter adsorption | Loses peptide during sterilisation | Filter medium, not the peptide |

The first two are biological and unavoidable; the second two are handling and largely avoidable.

## How much peptide is lost to the plate?

Adsorption is a surface phenomenon, so its share depends on the ratio of surface to volume and on the total amount of peptide present. At micromolar concentrations the loss is small; at nanomolar and below it can shift an EC50 by a factor of two.

**Direct answer.** At micromolar concentrations, little. At nanomolar and below, a measurable fraction — enough to shift an EC50 by a factor of two or more on a low-surface-area format.

The variables that matter:

1. **Concentration.** Loss is a surface phenomenon, so it dominates when the total amount is small.
2. **Surface-to-volume ratio.** A 96-well plate with 100 µL has more surface per microlitre than a 6-well plate with 2 mL.
3. **Surface treatment.** Low-binding and non-treated plates differ from standard tissue-culture treated polystyrene.
4. **Carrier protein.** Adding 0.1% bovine serum albumin or a defined carrier competes for the surface.

A practical rule: if the assay runs below 10 nM, assume a surface loss unless you have measured otherwise.

| Format | Volume | Relative surface loss |
| --- | ---: | --- |
| 6-well | 2 mL | Low |
| 24-well | 1 mL | Moderate |
| 96-well | 100 µL | High |
| 384-well | 25 µL | Highest |

## Should the peptide be sterile-filtered?

Filtration is the step most likely to remove peptide without anyone noticing, because the loss is invisible and the solution remains clear. Filter the medium and prepare the stock aseptically; filter the peptide only when particles are visible or the protocol requires it.

**Direct answer.** Only when sterility is required and no other route exists. Filter the medium, prepare the stock in sterile buffer, and add aseptically; filter the peptide solution only if particles are visible.

Where filtration is necessary:

- Use a low-protein-binding membrane (PES or PVDF), not nitrocellulose.
- Discard the first fraction, which carries the highest adsorptive loss.
- Keep the concentration high enough that a small absolute loss stays small in percentage terms.
- Record the filter type on the worksheet, because it is a variable.

## How should the concentration series be prepared for cells?

The dilution scheme decides whether the vehicle is constant across the plate. Prepare a two-times working solution in medium and add an equal volume to each well; that keeps solvent percentage and added volume identical, which is what makes a concentration series comparable.

**Direct answer.** Prepare a concentrated stock, dilute into medium to make a working solution at twice the final concentration, then add an equal volume to the well. This keeps the vehicle percentage constant and the volume added uniform.

A workable sequence:

1. Stock in the smallest volume of solvent that dissolves it.
2. Intermediate in complete medium, at 2× final.
3. Serial dilution in medium, not in water.
4. Add equal volumes to wells already containing medium.
5. Include a vehicle-only well at the highest solvent percentage.

Adding small volumes of a concentrated stock directly to wells produces a solvent gradient across the plate, which is a common source of edge effects.

## What does a good control set look like?

Controls answer the question "what else could produce this signal?" and the vehicle control is the one most often left out. A plate with four controls costs little and prevents most retractions.

**Direct answer.** Vehicle only, medium only, a positive control with a known response, and a no-cell blank. The vehicle control is the one most often omitted and the one most likely to explain an odd curve.

| Control | Purpose |
| --- | --- |
| Vehicle only | Separates solvent effect from peptide effect |
| Medium only | Baseline for the readout |
| Positive control | Confirms the system responded at all |
| No-cell blank | Corrects for medium and plate absorbance |

## Which products behave differently in culture?

Sequence chemistry predicts culture behaviour better than the catalogue category does: amphipathic and cationic peptides adsorb, metal complexes react with medium components, and short peptides are degraded quickly by serum.

**Direct answer.** The ones that adsorb, aggregate, or carry a metal. Sequence chemistry predicts the behaviour better than the catalogue category does.

| Product | Culture behaviour | Watch |
| --- | --- | --- |
| [LL-37](/peptides/ll-37) | Amphipathic, cationic | Strong plastic and serum binding |
| [BPC-157](/peptides/bpc-157) | Small, hydrophilic | Surface loss at low nM |
| [GHK-Cu](/peptides/ghk-cu) | Copper complex | Chelators in medium dissociate it |
| [Thymosin Alpha-1](/peptides/thymosin-alpha-1) | Acidic, hydrophilic | Better behaved; still run vehicle |
| [Semax](/peptides/semax) | Short, N-modified | Serum degradation dominates |

- [LL-37](/peptides/ll-37) is amphipathic and cationic: it adsorbs strongly to plastic and to serum proteins, and its apparent potency shifts with surface.
- [BPC-157](/peptides/bpc-157) is small and hydrophilic, so losses are modest but the working concentration is often low enough for surface effects to matter.
- [GHK-Cu](/peptides/ghk-cu) is a copper complex; medium components that chelate copper can dissociate the complex and change the colour and the behaviour.
- [Thymosin Alpha-1](/peptides/thymosin-alpha-1) is acidic and relatively hydrophilic, which makes it one of the better-behaved peptides in culture.
- [Semax](/peptides/semax) is short and N-terminally modified; degradation in serum is the main variable rather than adsorption.

## A cell-culture handling checklist

Seven items capture the handling variables that a reviewer will ask about, and each one is cheap to record at the bench rather than reconstructed later.

1. Prepare the stock in the smallest solvent volume that dissolves it.
2. Filter the medium, not the peptide, where sterility is required.
3. Dilute into medium at 2× and add equal volumes.
4. Keep the vehicle percentage constant across the plate.
5. Use low-binding plates below 10 nM.
6. Replace medium rather than assuming a single addition persists.
7. Record filter type, plate type, serum percentage and vehicle.

## Related reading

- [Peptide Endotoxin and Bioburden Testing](/peppedia/peptideendotoxinbioburdentesting) — the contamination question before the culture question.
- [Stock Solution Math](/peppedia/peptidestocksolutionmath) — the arithmetic behind the 2× working solution.
- [Solvent Selection](/peppedia/peptidesolubilitysolventselection) — choosing the stock solvent before it reaches medium.

One further variable is timing: a plate dosed in the morning and read in the afternoon has a different exposure than the same plate dosed and read within the hour, and serum peptidases make that difference larger than most protocols assume.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
