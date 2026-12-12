---
title: 'Bacteriostatic Water and Reconstitution Solvents'
description: 'Which preserved water to order, how the diluent meets the salt form, and which release tests the vial carries.'
seoTitle: 'Bacteriostatic Water and Reconstitution Solvents — PepPedia'
seoDescription: 'Bacteriostatic water vs 0.9% benzyl alcohol, acetic acid water, and the release tests to request before ordering.'
category: chemistry
tags: ['bacteriostatic water', 'benzyl alcohol', 'acetic acid', 'solvent', 'reconstitution']
publishedAt: 2026-11-27
updatedAt: 2026-12-12
readingMinutes: 9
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
  - q: 'How much diluent should be added to a 5 mg vial?'
    a: 'The volume is set by the target concentration, not by the vial. For a 1 mg/mL working stock, add 5 mL to a 5 mg vial; for 2 mg/mL, add 2.5 mL. Adding a fixed volume "because that is what we always do" is how concentration errors enter a study.'
  - q: 'Does the preservative interfere with cell-based assays?'
    a: 'It can. Benzyl alcohol is active against cells as well as microbes, so a preserved diluent is a poor choice for a dilution that goes straight into culture. Use unpreserved water for cell work and keep preserved water for stock solutions that are handled repeatedly.'
references:
  - text: "USP General Chapter <921>, Water Determination"
    url: "https://www.usp.org/usp-nf"
  - text: "USP General Chapter <788>, Particulate Matter in Injections"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Solvent is the cheapest line on a peptide order and the one most often specified by habit. The three questions that actually decide the purchase are: which preserved water the vial contains, whether its pH suits the peptide's salt form, and which release tests the lot carries. Everything else — vial size, kit count, label wording — follows from those.

## The three "bacteriostatic water" SKUs are not interchangeable

A catalogue that lists several entries with almost the same name is not padding; the differences are real and they change the experiment. One is a finished diluent, one is the same diluent with the preservative concentration in the name, and one is the preservative solution itself.

| Catalogue entry | What it is | Typical use |
| --- | --- | --- |
| [Bacteriostatic Water](/peptides/bacteriostatic-water) (3 mL, 10 mL) | preserved aqueous diluent, kit of 10 vials | routine reconstitution where a preservative is acceptable |
| [Bacteriostatic Water 0.9% Benzyl Alcohol](/peptides/bacteriostatic-water-0-9-percent-benzyl-alcohol) (3 mL, 10 mL) | the same class, with the preservative concentration stated on the label | buyers who need the preservative identity and strength recorded |
| [Benzyl Alcohol 0.9%](/peptides/benzyl-alcohol-0-9-percent) (3 mL, 5 mL, 10 mL) | the preservative solution itself, not a finished diluent | laboratories that prepare their own diluent |

The naming trap is the percentage. **0.9 % refers to benzyl alcohol, not sodium chloride** — benzyl alcohol is CAS 100-51-6, molecular weight 108.14. A buyer who assumes "0.9 % = saline" has ordered the wrong material, and no certificate will flag the mistake because the product is exactly what its label says.

| Label | Preservative | What it is not |
| --- | --- | --- |
| Bacteriostatic Water | Benzyl alcohol (preserved) | Not saline, not sterile water for irrigation |
| Bacteriostatic Water 0.9 % | 0.9 % benzyl alcohol | Not 0.9 % NaCl |
| Benzyl Alcohol 0.9 % | Preservative concentrate | Not a finished diluent |

## Preserved water is not sterile water

A preserved solution and a sterile solution are different claims, and a supplier can hold one without the other. For laboratory work the specification you want on the lot certificate covers five items, each of which is a separate test rather than a line of marketing.

- **Sterility** — membrane filtration, no growth over the incubation period
- **Bacterial endotoxin** — LAL, reported against a limit
- **Particulate matter** — visible and sub-visible counts
- **pH** — the diluent's own pH, before it meets the peptide
- **Preservative assay** — the actual benzyl alcohol content, not the nominal one

Ask for the assay of the preservative specifically. A solution labelled 0.9 % that assays at 0.7 % will behave differently on repeated opening, because the preservative's job is to hold the solution after the first puncture.

| Test | Method | What to accept |
| --- | --- | --- |
| Sterility | USP <71> membrane filtration | No growth |
| Endotoxin | LAL | Below the stated limit |
| Particulate | USP <788> | Within the stated count |
| pH | Potentiometric | Stated value ± tolerance |
| Preservative | HPLC or titration | 90–110 % of label |

## Acetic acid water: when a low-pH diluent is required

Basic peptides — those with several arginine or lysine residues — often wet out poorly at neutral pH. A dilute acetic acid diluent lowers the pH and improves dissolution. Our catalogue carries [Acetic Acid Water 0.6 %](/peptides/acetic-acid-water-0-6-percent) in 3 mL and 10 mL vials, and [Acetic Acid](/peptides/acetic-acid) in 3 mL, 5 mL and 10 mL.

Two consequences to plan for. The final solution is acidic, so if the downstream assay is pH-sensitive the diluent choice is a method decision rather than a purchasing convenience. And acetic acid is volatile: an open vial left on the bench will change concentration, so decant what you need and close the stock.

| Diluent | pH as supplied | Best for | Watch for |
| --- | --- | --- | --- |
| Preserved water | near neutral | routine stocks handled repeatedly | preservative in cell assays |
| Acetic acid water 0.6 % | acidic | basic, poorly wetting peptides | pH shift in sensitive assays |
| Plain water (unpreserved) | near neutral | cell work, single-use dilutions | no preservative after puncture |

## Matching the diluent to the salt form

Peptides arrive as acetate or trifluoroacetate salts, and the counter-ion is acidic. Reconstituting an acetate salt in an acidic diluent pushes the solution further from neutral; reconstituting the same peptide in plain preserved water gives a different starting pH. Neither is wrong, but they are not interchangeable across a study.

| Salt form | Diluent effect | Watch for |
| --- | --- | --- |
| Acetate | mild pH drop, good solubility for most sequences | foam on vortexing |
| TFA | stronger pH drop, can inhibit sensitive assays | aggregation at high concentration |
| Free base / no counter-ion | poor wetting, needs acid or organic co-solvent | incomplete dissolution |

If your protocol specifies a molarity, the solvent choice changes the volume you add and therefore the concentration. Decide the diluent before the peptide is ordered, not after it arrives.

## Vial size economics

Preserved water is sold in kits of ten vials, in 3 mL, 5 mL and 10 mL sizes. Smaller vials are the better buy for anything opened once and discarded, because a 10 mL vial that is punctured repeatedly accumulates contamination risk faster than a 3 mL vial that is finished in a week.

| Vial | Per-vial price | Per mL | When it wins |
| --- | ---: | ---: | --- |
| 3 mL | $0.94 | $0.31 | Frequent puncturing, small batches |
| 10 mL | $1.13 | $0.11 | One-off dilution, used in a day |

The per-millilitre price favours the large vial; the contamination risk favours the small one. For most laboratory workflows the 3 mL vial wins on cost of failure, not on cost per millilitre — a contaminated 10 mL vial costs more than three clean 3 mL vials.

## A short specification checklist

Before ordering solvent, confirm five things. Each is a field on the certificate rather than a claim in the product title, and together they decide whether the diluent can be used in a documented study.

1. **Preservative identity and concentration** stated on the label and asserted on the certificate.
2. **Sterility and endotoxin results** on the lot certificate, not just "sterile" in the product title.
3. **pH of the diluent** as supplied.
4. **Storage statement** — our preserved waters are 2–8 °C, protected from light, not frozen.
5. **Vial size** matched to how often the vial will be punctured.

For how the diluent interacts with the numbers on the peptide certificate, see [Purity vs Content](/peppedia/purityvscontent). For handling after reconstitution, see [Handling and Storing Lyophilised Peptides](/peppedia/lyophilizedpeptidehandling).

## Preparing your own diluent

Some laboratories buy the preservative concentrate and prepare their own preserved water, which is cheaper per millilitre but moves the specification onto the buyer. The arithmetic is simple — 0.9 mL of benzyl alcohol made up to 100 mL gives a 0.9 % solution — but the documentation is not: the water used must be suitable for the application, and the prepared solution needs its own sterility and endotoxin results before it can be used in a documented study.

| Approach | Cost | Documentation burden |
| --- | --- | --- |
| Finished preserved water | Higher per mL | Supplier certificate |
| Concentrate + own water | Lower per mL | In-house prep record, filtration, testing |
| Unpreserved water | Lowest | No preservative after puncture |

For most laboratories the finished vial is the cheaper option once the testing time is counted, and the concentrate is worth it only where the volume is large and the preparation is routine.

> Solvent and raw-material chemistry only. All products are supplied for research, laboratory and analytical use; not for human or veterinary use. Preservative concentrations, storage statements and prices shown on this site reflect our catalogue at the time of writing — confirm them against the lot certificate of analysis and the signed quotation before purchase.
