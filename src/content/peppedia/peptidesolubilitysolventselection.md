---
title: 'Choosing a Solvent for Peptide Dissolution'
description: 'How to pick a solvent for a research peptide: water, dilute acetic acid, DMSO or ethanol, and the order to try.'
seoTitle: 'Choosing a Solvent for Peptide Dissolution | DCHEMI Peppedia'
seoDescription: 'How to pick a solvent for a research peptide: water, dilute acetic acid, DMSO or ethanol, and the order to try.'
category: handling
tags: ['solubility', 'reconstitution', 'DMSO', 'acetic acid', 'handling']
publishedAt: 2026-12-06
readingMinutes: 8
relatedPeptides: ['ll-37', 'aod-9604', 'ghk-cu', 'melanotan-ii-mt-2', 'bpc-157']
faqs:
  - q: 'Why does a peptide that dissolves in water still need a solvent other than water?'
    a: 'Usually because of concentration, not solubility. A peptide may go into solution at 0.1 mg/mL in water but aggregate at 2 mg/mL, and a small amount of acetonitrile or dilute acid keeps it apart.'
  - q: 'Is DMSO always acceptable as a stock solvent?'
    a: 'Only if the final DMSO concentration is compatible with your system and you have run the vehicle control. Above roughly 1% in a cell assay, the solvent effect can exceed the peptide effect.'
  - q: 'Does adding acetic acid change the peptide?'
    a: 'At low percentage it lowers pH and helps solubilise basic peptides. It can also shift the counter-ion balance toward acetate over time, so state whether acetate is the intended salt form.'
  - q: 'What is the most common dissolution mistake?'
    a: 'Adding the full volume of solvent at once and vortexing hard. Dribbling solvent onto the cake and allowing time without shear dissolves more peptide with less aggregation.'
  - q: 'Should I filter a peptide solution before use?'
    a: 'Filter only if particles are visible or the assay requires it. Peptides adsorb to many membrane materials, and a 0.22 micron filter can remove a meaningful fraction of a dilute solution.'
references:
  - text: "ICH Q3C(R8), Impurities: Guideline for Residual Solvents (2021)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Solubility problems are rarely about the peptide being insoluble. They are about the concentration the assay needs, the ionic strength of the buffer it goes into, and how the powder was first wetted. The solvent decision sits at the front of that chain, and getting it wrong shows up later as a flat curve or a precipitate nobody can explain.

## Which solvent should be tried first?

**Direct answer.** Water first, then water with a small amount of dilute acetic acid or ammonium hydroxide depending on the peptide's charge, then a water-miscible organic such as acetonitrile or ethanol, and only then DMSO. Each step adds a variable you have to control.

| Solvent | Best for | Main risk |
|---|---|---|
| Water | Hydrophilic, net-neutral or slightly acidic peptides | Poor wetting of a hydrophobic cake |
| 0.1% acetic acid | Basic peptides with Arg or Lys | Lower pH shifts some assays |
| 0.1% ammonium hydroxide | Acidic peptides that will not go into water | Volatile; pH drifts on standing |
| Acetonitrile/water | Hydrophobic fragments | Solvent toxicity in cell work |
| DMSO | Hydrophobic peptides and stock solutions | Vehicle effect above about 1% |
| Ethanol/water | Intermediate polarity, low toxicity ceiling | Evaporation changes concentration |

## How does peptide sequence predict solubility?

**Direct answer.** Count the charged residues against the hydrophobic ones. A peptide dominated by Arg, Lys, Asp and Glu will usually go into water; a peptide dominated by Leu, Ile, Phe, Trp and Val will need an organic co-solvent.

Concrete examples from the catalogue:

- [LL-37](/peptides/ll-37) is amphipathic and cationic: it dissolves in water but aggregates at higher concentration, and benefits from a low-ionic-strength buffer rather than saline.
- [AOD-9604](/peptides/aod-9604) is a short fragment with a hydrophobic character; it wets slowly and often needs a brief sonication rather than more solvent.
- [Melanotan II](/peptides/melanotan-ii-mt-2) is handled in the microgram range and adsorbs to plastic; a carrier protein or a low-bind tube matters more than the solvent itself.
- [GHK-Cu](/peptides/ghk-cu) is a copper complex — it dissolves readily in water, but chelating agents and reducing agents in the buffer can strip the copper and change the colour.
- [BPC-157](/peptides/bpc-157) is a short, largely hydrophilic peptide that dissolves cleanly in water at working concentrations.

## What is the correct dissolution procedure?

**Direct answer.** Add the solvent to the powder, not the powder to the solvent; add it slowly against the vial wall; let it stand without vortexing; and only then swirl. Shear and foaming denature and aggregate peptides more reliably than concentration does.

A sequence that works for most lyophilised peptides:

1. Equilibrate the vial to room temperature before opening.
2. Add roughly 80% of the intended solvent volume down the wall.
3. Let it stand for two to five minutes without agitation.
4. Swirl gently; avoid vortexing and avoid foaming.
5. Make up to volume, then inspect against a light for particles.
6. Record the actual concentration achieved, not the intended one.

The storage side of the same problem is covered in [Handling and Storing Lyophilised Peptides](/peppedia/lyophilizedpeptidehandling).

## When is a co-solvent the right answer?

**Direct answer.** When the peptide dissolves but does not stay in solution, or when the required concentration is far above the solubility limit. A small percentage of acetonitrile or ethanol often solves both without introducing a toxicity problem.

Two rules keep this predictable: keep the organic fraction constant across the whole dilution series so the vehicle is not a variable, and run a solvent-only control at the highest organic percentage used.

## What about DMSO?

**Direct answer.** DMSO is the right answer for hydrophobic peptides at high stock concentration and the wrong answer for anything going into a cell system above about 1% final concentration, unless the vehicle has been controlled for.

Practical limits: freeze DMSO stocks in single-use aliquots, since repeated freeze-thaw is hygroscopic and concentrates the solute; keep stocks protected from light; and record the final DMSO percentage in the assay, because reviewers will ask.

## A dissolution checklist before the assay

1. Confirm the intended final concentration against the reported solubility.
2. Choose the lowest-complexity solvent that reaches it.
3. Prepare a vehicle-only control at the same solvent percentage.
4. Inspect the solution against light before and after dilution.
5. Record the solvent, percentage, temperature and any sonication.
6. Confirm the peptide's counter-ion is compatible with the solvent; see [TFA vs Acetate Peptide Salts](/peppedia/tfavsacetatesaltforms).

## FAQ

**Why does a peptide that dissolves in water still need a solvent other than water?**
Usually because of concentration, not solubility. A peptide may go into solution at 0.1 mg/mL in water but aggregate at 2 mg/mL, and a small amount of acetonitrile or dilute acid keeps it apart.

**Is DMSO always acceptable as a stock solvent?**
Only if the final DMSO concentration is compatible with your system and you have run the vehicle control. Above roughly 1% in a cell assay, the solvent effect can exceed the peptide effect.

**Does adding acetic acid change the peptide?**
At low percentage it lowers pH and helps solubilise basic peptides. It can also shift the counter-ion balance toward acetate over time, so state whether acetate is the intended salt form.

**What is the most common dissolution mistake?**
Adding the full volume of solvent at once and vortexing hard. Dribbling solvent onto the cake and allowing time without shear dissolves more peptide with less aggregation.

**Should I filter a peptide solution before use?**
Filter only if particles are visible or the assay requires it. Peptides adsorb to many membrane materials, and a 0.22 micron filter can remove a meaningful fraction of a dilute solution.

## Related reading

- [Handling and Storing Lyophilised Peptides](/peppedia/lyophilizedpeptidehandling) — what to do after it dissolves.
- [Bacteriostatic Water Specification](/peppedia/bacteriostaticwaterspecification) — when the diluent itself needs a specification.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
