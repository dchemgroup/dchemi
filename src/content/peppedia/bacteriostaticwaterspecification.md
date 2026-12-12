---
title: 'Bacteriostatic Water and Reconstitution Solvents'
description: 'Three solvent questions decide whether a peptide dissolves cleanly: which preserved water you ordered, how the diluent interacts with the salt form, and which release tests the vial carries.'
seoTitle: 'Bacteriostatic Water and Reconstitution Solvents — PepPedia'
seoDescription: 'Bacteriostatic water vs 0.9% benzyl alcohol, acetic acid water for basic peptides, and the sterility and endotoxin tests to request before ordering.'
category: chemistry
tags: ['bacteriostatic water', 'benzyl alcohol', 'acetic acid', 'solvent', 'reconstitution']
publishedAt: 2026-11-27
readingMinutes: 6
relatedPeptides: ['bacteriostatic-water', 'bacteriostatic-water-0-9-percent-benzyl-alcohol', 'benzyl-alcohol-0-9-percent', 'acetic-acid-water-0-6-percent']
faqs:
  - q: 'Does 0.9% in "Bacteriostatic Water 0.9%" mean saline?'
    a: 'No. It refers to the benzyl alcohol concentration, not sodium chloride. A 0.9% benzyl alcohol solution is a preserved diluent; 0.9% saline is a different product entirely. Read the label for the preservative, not the percentage alone.'
  - q: 'When should acetic acid water be used instead of plain diluent?'
    a: 'When the peptide carries basic residues and dissolves poorly at neutral pH. A dilute acetic acid diluent (0.6% in our catalogue) lowers the pH and improves wetting, at the cost of a more acidic final solution.'
  - q: 'Is bacteriostatic water sterile?'
    a: 'It should be supplied as a sterile, preserved solution, but the specification is what matters: ask for sterility, bacterial endotoxin, particulate matter, pH and preservative assay on the lot certificate. A preserved solution is not the same claim as a sterile one.'
  - q: 'Can preserved water be frozen?'
    a: 'No. Our specification stores it at 2–8 °C, protected from light, and explicitly says not to freeze. Freezing can concentrate the preservative and crack the container.'
references:
  - text: "USP General Chapter <921>, Water Determination"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Solvent is the cheapest line on a peptide order and the one most often specified by habit. The three questions that actually decide the purchase are: which preserved water the vial contains, whether its pH suits the peptide's salt form, and which release tests the lot carries. Everything else — vial size, kit count, label wording — follows from those.

## The three "bacteriostatic water" SKUs are not interchangeable

A catalogue that lists several entries with almost the same name is not padding; the differences are real and they change the experiment.

| Catalogue entry | What it is | Typical use |
| --- | --- | --- |
| Bacteriostatic Water (3 mL, 10 mL) | preserved aqueous diluent, kit of 10 vials | routine reconstitution where a preservative is acceptable |
| Bacteriostatic Water 0.9% Benzyl Alcohol (3 mL, 10 mL) | the same class, with the preservative concentration stated on the label | buyers who need the preservative identity and strength recorded |
| Benzyl Alcohol 0.9% (3 mL, 5 mL, 10 mL) | the preservative solution itself, not a finished diluent | laboratories that prepare their own diluent |

The naming trap is the percentage. **0.9% refers to benzyl alcohol, not sodium chloride** — benzyl alcohol is CAS 100-51-6, molecular weight 108.14. A buyer who assumes "0.9% = saline" has ordered the wrong material, and no certificate will flag the mistake because the product is exactly what its label says.

## Preserved water is not sterile water

A preserved solution and a sterile solution are different claims, and a supplier can hold one without the other. For laboratory work the specification you want on the lot certificate covers five items:

- **Sterility** — membrane filtration, no growth over the incubation period
- **Bacterial endotoxin** — LAL, reported against a limit
- **Particulate matter** — visible and sub-visible counts
- **pH** — the diluent's own pH, before it meets the peptide
- **Preservative assay** — the actual benzyl alcohol content, not the nominal one

Ask for the assay of the preservative specifically. A solution labelled 0.9% that assays at 0.7% will behave differently on repeated opening, because the preservative's job is to hold the solution after the first puncture.

## Acetic acid water: when a low-pH diluent is required

Basic peptides — those with several arginine or lysine residues — often wet out poorly at neutral pH. A dilute acetic acid diluent lowers the pH and improves dissolution. Our catalogue carries **Acetic Acid Water 0.6%** in 3 mL and 10 mL vials, and **Acetic Acid** in 3 mL, 5 mL and 10 mL.

Two consequences to plan for:

1. The final solution is acidic. If the downstream assay is pH-sensitive, the diluent choice is a method decision, not a purchasing convenience.
2. Acetic acid is volatile. An open vial left on the bench will change concentration. Decant what you need and close the stock.

## Matching the diluent to the salt form

Peptides arrive as acetate or trifluoroacetate salts, and the counter-ion is acidic. Reconstituting an acetate salt in an acidic diluent pushes the solution further from neutral; reconstituting the same peptide in plain preserved water gives a different starting pH. Neither is wrong, but they are not interchangeable across a study.

| Salt form | Diluent effect | Watch for |
| --- | --- | --- |
| Acetate | mild pH drop, good solubility for most sequences | foam on vortexing |
| TFA | stronger pH drop, can inhibit sensitive assays | aggregation at high concentration |
| Free base / no counter-ion | poor wetting, needs acid or organic co-solvent | incomplete dissolution |

If your protocol specifies a molarity, the solvent choice changes the volume you add and therefore the concentration. Decide the diluent before the peptide is ordered, not after it arrives.

## Vial size economics

Preserved water is sold in kits of ten vials, in 3 mL, 5 mL and 10 mL sizes. Smaller vials are the better buy for anything opened once and discarded, because a 10 mL vial that is punctured repeatedly accumulates contamination risk faster than a 3 mL vial that is finished in a week. The per-millilitre price favours the large vial; the contamination risk favours the small one. For most laboratory workflows the 3 mL vial wins on cost of failure, not on cost per millilitre.

## A short specification checklist

Before ordering solvent, confirm:

1. **Preservative identity and concentration** stated on the label and asserted on the certificate.
2. **Sterility and endotoxin results** on the lot certificate, not just "sterile" in the product title.
3. **pH of the diluent** as supplied.
4. **Storage statement** — our preserved waters are 2–8 °C, protected from light, not frozen.
5. **Vial size** matched to how often the vial will be punctured.

For how the diluent interacts with the numbers on the peptide certificate, see [Purity vs Content](/peppedia/purityvscontent). For handling after reconstitution, see [Handling and Storing Lyophilised Peptides](/peppedia/lyophilizedpeptidehandling).

> Solvent and raw-material chemistry only. All products are supplied for research, laboratory and analytical use; not for human or veterinary use. Preservative concentrations, storage statements and prices shown on this site reflect our catalogue at the time of writing — confirm them against the lot certificate of analysis and the signed quotation before purchase.
