---
title: 'Bridging a New Peptide Lot to an Existing Assay'
description: 'Bridging a new peptide lot to an existing assay: the sample pair, the acceptance window and the record.'
seoTitle: 'Bridging a New Peptide Lot to an Assay | DCHEMI Peppedia'
seoDescription: 'Bridging a new peptide lot to an existing assay: the sample pair, the acceptance window and the record.'
category: analytics
tags: ['bridging', 'lot change', 'assay', 'comparability', 'QA']
publishedAt: 2026-12-07
readingMinutes: 7
relatedPeptides: ['bpc-157', 'semaglutide', 'retatrutide', 'ghk-cu']
faqs:
  - q: 'What is a lot bridging study?'
    a: 'A side-by-side comparison of the outgoing and incoming lots in the same assay, run at the same time, to show that results remain comparable. It answers whether the change of lot changed the answer.'
  - q: 'How many concentrations should a bridge use?'
    a: 'Three is the usual minimum: one below, one near, and one above the response of interest. A single concentration cannot distinguish a shifted curve from a shifted baseline.'
  - q: 'What acceptance criterion is normal?'
    a: 'Most laboratories use a percentage window on the readout at each concentration, agreed in advance. The number matters less than agreeing it before the data exist.'
  - q: 'Can a bridging study be replaced by a certificate comparison?'
    a: 'No. A certificate describes the material; a bridge describes its behaviour in your system. Two lots with identical certificates can still differ in an assay.'
  - q: 'What if the new lot fails the bridge?'
    a: 'That is a result, not a formality. Repeat once to exclude a handling error, then record it as a deviation and involve the supplier before consuming more material.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

A new lot arrives with a certificate that looks identical to the last one. That tells you the material is in specification. It does not tell you the assay will give the same answer, and the difference between those two statements is what a bridging study measures.

## What is a bridging study actually testing?

**Direct answer.** Whether changing the lot changed the result. It compares the outgoing and incoming lots side by side, in the same plate and the same day, at concentrations that span the response of interest.

| Element | Purpose |
|---|---|
| Both lots, same plate | Removes day-to-day and plate-to-plate variation |
| Three concentrations | Detects a shifted curve, not just a shifted baseline |
| Same stock preparation | Removes operator variation |
| Pre-agreed criterion | Prevents defining success after seeing data |
| Written record | Makes the conclusion auditable later |

The design point is co-analysis. Running one lot this week and the other next week produces a comparison dominated by time, not by the material.

## How many concentrations are enough?

**Direct answer.** Three: one clearly below the response, one near the middle, one clearly above. If the assay has a steep slope, four points give a better view of any shift.

A three-point bridge is enough to catch:

- A uniform potency shift.
- A changed maximum response.
- A change in baseline at low concentration.

It will not catch a subtle shift in slope, which is why a full curve is used when the assay is the primary readout of a study, rather than a routine check.

## What acceptance criterion should be set?

**Direct answer.** A percentage window on the readout at each concentration, agreed before the experiment, with a stated action if it is missed. A typical window is plus or minus fifteen to twenty percent around the reference lot.

| Readout | Typical window | Notes |
|---|---|---|
| Colorimetric or fluorescent intensity | ±15% | Wider where the assay is noisy |
| Cell viability | ±20% | Biological variability dominates |
| Binding signal | ±25% at low concentration | Adsorption adds variance |
| Chromatographic purity | Per certificate specification | A material property, not an assay one |

The window is a policy choice. What is not a choice is setting it afterwards.

## Why is a certificate comparison not a bridge?

**Direct answer.** Because it measures the material, not the behaviour. Two lots with the same purity, content and water can differ in aggregation state, counter-ion distribution or residual solvent — all of which change an assay.

The certificate answers: is this in specification? The bridge answers: does this behave like the last one? A purchasing process needs both, and most stop at the first.

## What should the record contain?

**Direct answer.** Both lot numbers, both certificates, the plate design, the raw readouts, the pre-agreed criterion, the outcome, and the decision. One page is enough if those seven items are present.

A bridging record:

1. Product and both lot numbers.
2. Certificates for both lots, attached.
3. Assay description and plate layout.
4. Raw values, including the reference lot.
5. Criterion, restated from the protocol.
6. Outcome, pass or fail, without interpretation.
7. Decision and signature with the date.

## What do you do when the bridge fails?

**Direct answer.** Repeat once to exclude a handling error, then record it as a deviation. Do not consume more of the lot to reach a different answer.

A failure means one of three things: the material differs, the handling differed, or the assay drifted. The repeat distinguishes the second and third; if both runs agree, the material is the difference and the supplier conversation begins. The documentation side of that conversation is covered in [When a Peptide Lot Fails](/peppedia/peptidelotdeviationclaims).

## FAQ

**What is a lot bridging study?**
A side-by-side comparison of the outgoing and incoming lots in the same assay, run at the same time, to show that results remain comparable. It answers whether the change of lot changed the answer.

**How many concentrations should a bridge use?**
Three is the usual minimum: one below, one near, and one above the response of interest. A single concentration cannot distinguish a shifted curve from a shifted baseline.

**What acceptance criterion is normal?**
Most laboratories use a percentage window on the readout at each concentration, agreed in advance. The number matters less than agreeing it before the data exist.

**Can a bridging study be replaced by a certificate comparison?**
No. A certificate describes the material; a bridge describes its behaviour in your system. Two lots with identical certificates can still differ in an assay.

**What if the new lot fails the bridge?**
That is a result, not a formality. Repeat once to exclude a handling error, then record it as a deviation and involve the supplier before consuming more material.

## Related reading

- [How Many Vials Should You Test](/peppedia/peptidelotsamplingplans) — the incoming check that precedes the bridge.
- [Purity vs Content](/peppedia/purityvscontent) — why identical certificates can still differ.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
