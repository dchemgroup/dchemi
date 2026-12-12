---
title: "A Warm Shipment: Excursion Assessment and Disposition"
description: "When a peptide parcel arrives warm: thermal load, molecule sensitivity and the retest-or-reject decision."
seoTitle: "Temperature Excursion: Assessment and Disposition"
seoDescription: "When a peptide parcel arrives warm: thermal load, molecule sensitivity and the retest-or-reject decision."
category: handling
tags: ["cold chain", "temperature excursion", "receiving", "disposition", "stability"]
publishedAt: 2026-12-09
readingMinutes: 8
featured: false
relatedPeptides: ["hgh-somatropin-191aa", "hcg-human-chorionic-gonadotropin", "igf-1-lr3", "semaglutide"]
faqs:
  - q: "Is a warm parcel always a lost parcel?"
    a: "No. Lyophilised powder tolerates short excursions far better than solution. A 24-48 hour transit at ambient temperature is usually recoverable for a lyophilised peptide; the same excursion for a liquid product is more serious."
  - q: "What evidence should I collect before opening the box?"
    a: "Photograph the parcel, the temperature indicator and the inner packaging, and record the time of arrival. Once the box is open and the material equilibrates, the evidence is gone."
  - q: "Should I retest or reject?"
    a: "Retest when the excursion is short and the molecule is a lyophilised powder; reject when the product is a solution, when the indicator shows a breach, or when the excursion exceeded 72 hours."
  - q: "Does a cold excursion matter as much as a warm one?"
    a: "Less often, but freezing a liquid formulation can cause aggregation and freeze-thaw damage. A solution that arrived frozen should be inspected for particulates before use."
references:
  - text: "ICH Q1A(R2), Stability Testing of New Drug Substances and Products (2003)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "WHO Technical Report Series 961, Annex 2: Guidelines on the international packaging and shipping of vaccines (2005)"
    url: "https://www.who.int/publications/i/item/WHO-TRS-961"
---

Most peptide shipments arrive in spec. The ones that do not arrive become a decision problem: the material is in your hands, the experiment is waiting, and the honest question is whether the excursion changed anything that matters. Answering it from evidence takes an hour; answering it from optimism takes a failed experiment and a wasted lot.

This article sets out a disposition process: collect evidence before opening, estimate the thermal load, classify the molecule, test if the answer is unclear, and record the decision. It applies to lyophilised powders and to the smaller number of solution products in a research catalogue.

## The first thirty minutes

Photograph the parcel and the temperature indicator before opening, record the arrival time, and note the ambient temperature. If the parcel contains a data logger, download it before the material equilibrates. Everything after opening is inference; everything before is evidence.

Then check the inner packaging. A phase-change material that is still partly frozen, a vacuum-sealed pouch that is intact, and a product that is visibly a dry cake are three good signs. A collapsed or shrunken cake, condensation inside the vial, or a liquid product with visible particles are three bad ones.

## Estimating the thermal load

An excursion is not a single temperature but an integral: how long, at what temperature, in what form. A 48-hour transit that peaked at 32 °C for six hours is a different event from 48 hours held at 32 °C.

| Excursion profile | Thermal load | Typical concern |
|---|---|---|
| <24 h, <30 °C | Low | Minimal for lyophilised powder |
| 24–48 h, <30 °C | Low–moderate | Check cake and indicator |
| 24–72 h, 30–40 °C | Moderate | Retest before use |
| >72 h, or >40 °C | High | Reject unless data supports otherwise |
| Any duration, product is liquid | Elevated | Inspect and retest; solutions degrade faster |

These bands are a planning heuristic, not a specification. The right threshold comes from your own accelerated stability data for that molecule, which is exactly the study described in [Accelerated Stability Testing](https://dchemi.com/peppedia/acceleratedstabilitypeptides).

## Molecule sensitivity is not uniform

Lyophilised powders are stable because the water that drives hydrolysis has been removed. That protection is why a short warm excursion often does nothing measurable. The exceptions are molecules whose degradation is not hydrolysis: oxidation, deamidation and aggregation all proceed in the solid state.

| Product class | Example | Excursion sensitivity |
|---|---|---|
| Small synthetic peptide, dry | [BPC-157](https://dchemi.com/peptides/bpc-157) | Low; tolerant of short excursions |
| Methionine-containing peptide | [MOTS-c](https://dchemi.com/peptides/mots-c) | Moderate; oxidation proceeds dry |
| Recombinant protein | [HGH](https://dchemi.com/peptides/hgh-somatropin-191aa) | High; aggregation and deamidation |
| Glycoprotein | [HCG](https://dchemi.com/peptides/hcg-human-chorionic-gonadotropin) | High; subunit dissociation risk |
| Growth factor | [IGF-1 LR3](https://dchemi.com/peptides/igf-1-lr3) | High; aggregation-prone |
| Peptide in solution | [Semaglutide](https://dchemi.com/peptides/semaglutide) | Moderate–high; hydrolysis in solution |

The pattern is that molecular size and the presence of a folded structure dominate. A 1.4 kDa linear peptide has little to lose; a 22 kDa recombinant protein has quaternary structure, and warm excursions are exactly the condition that promotes aggregation.

## What to test, and when

Testing is warranted when the excursion falls in the moderate band and the material matters. A minimal panel: appearance and cake integrity, HPLC purity against the lot's original value, mass confirmation, and — for proteins — size-exclusion chromatography for aggregates.

| Test | What it detects | Turnaround |
|---|---|---|
| Visual inspection | Cake collapse, particulates, colour change | Minutes |
| RP-HPLC 214 nm | Purity loss, new impurity peaks | Hours |
| SEC-HPLC | Aggregates and fragments | Hours |
| ESI-MS | Oxidation, deamidation, truncation | Hours to days |
| Reconstitution clarity | Insoluble aggregate | Minutes |

Compare against the lot's day-0 result, not against a catalogue specification. A purity drop from 98.1% to 97.9% is noise; a drop to 93% with a new peak at +16 Da is a finding.

## The disposition matrix

| Situation | Disposition | Documentation |
|---|---|---|
| Low load, dry powder, indicator intact | Release | Log the excursion and the reasoning |
| Moderate load, dry powder, purity within 1 point | Conditional release | Note the excursion; use for non-critical work |
| Moderate load, purity 1–3 points down | Retest and re-evaluate | Keep the chromatograms with the lot |
| High load, or any liquid product | Quarantine | Do not open further vials |
| Visible damage or indicator breach | Reject | Photograph, claim, do not use |

A conditional release is not a compromise; it is the correct answer for material that is probably fine and cannot be proven perfect. The value of writing it down is that the next person to use the lot knows the history.

## Preventing the next one

Three changes remove most excursion risk: order in quantities that arrive before the material is needed, require an indicator in the parcel, and ship to a receiving address where someone signs for the parcel rather than leaving it on a dock. The packaging and routing side of this is covered in [Shipping and Receiving Research Peptides](https://dchemi.com/peppedia/peptideshippingcoldchain).

For a laboratory that receives frequently, a one-page receiving form — date, time, ambient temperature, indicator state, packaging state, decision — turns a recurring argument into a routine record.

## Two worked cases

**Case one: a lyophilised kit, two days in summer transit.** A ten-vial kit of a 1.4 kDa peptide arrives after 52 hours, with an indicator that has changed colour but not reached its threshold. Ambient forecast peaked at 33 °C. The cake is intact and there is no condensation inside the vials. Disposition: conditional release after an HPLC check showing purity within one point of the lot value. Action taken: recorded, and the next order upgraded to an insulated shipper with a phase-change panel.

**Case two: a solution product, one day in transit.** A 10 mL solution arrives at 28 °C after 30 hours, with the parcel warm throughout. The liquid is clear but the excursion window covers the entire transit. Disposition: quarantine and retest by HPLC and SEC. The retest shows a new peak at about 1% and a small aggregate shoulder. Action taken: rejected, replaced, and the product moved to a cold-chain-only routing with an indicator inside the box.

The difference between the two cases is not the temperature; it is the physical form and the size of the molecule. A dry small peptide had little to lose; a solution of a larger molecule had several routes to degradation open to it.

## What to record

A one-page record per event is enough: date and time of arrival, carrier, ambient temperature, indicator state, package condition, product, lot, visual findings, tests run, result against the lot baseline, disposition, and the name of the person who decided. Keep it with the lot file, not in an email thread.

That record has three uses. It justifies the decision at the time, it shows a pattern if excursions recur with one carrier, and it answers the question that arrives six months later when someone finds a vial with no history.

## Frequently asked questions

**Is a warm parcel always a lost parcel?**
No. Lyophilised powder tolerates short excursions far better than solution. A 24–48 hour transit at ambient temperature is usually recoverable for a lyophilised peptide; the same excursion for a liquid product is more serious.

**What evidence should I collect before opening the box?**
Photograph the parcel, the temperature indicator and the inner packaging, and record the time of arrival. Once the box is open and the material equilibrates, the evidence is gone.

**Should I retest or reject?**
Retest when the excursion is short and the molecule is a lyophilised powder; reject when the product is a solution, when the indicator shows a breach, or when the excursion exceeded 72 hours.

**Does a cold excursion matter as much as a warm one?**
Less often, but freezing a liquid formulation can cause aggregation and freeze-thaw damage. A solution that arrived frozen should be inspected for particulates before use.

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
