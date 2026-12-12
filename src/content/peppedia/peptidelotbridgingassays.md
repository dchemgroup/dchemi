---
title: 'Bridging a New Peptide Lot to an Existing Assay'
description: 'How to bridge a new peptide lot to an existing assay: sample pair, concentrations, acceptance window and record.'
seoTitle: 'Bridging a New Peptide Lot to an Assay | DCHEMI Peppedia'
seoDescription: 'How to bridge a new peptide lot to an existing assay: sample pair, concentrations, acceptance window and record.'
category: analytics
tags: ['bridging', 'lot change', 'assay', 'comparability', 'QA']
publishedAt: 2026-12-07
updatedAt: 2026-12-12
readingMinutes: 9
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
    a: 'That is a result, not a formality. Repeat once to exclude a handling error, then log it as a deviation and involve the supplier before consuming more material.'
  - q: 'Should the bridge use the same kit for both lots?'
    a: 'Use one kit per lot if possible, from the same pack size, so fill volume and headspace are identical. Mixing pack sizes introduces a concentration variable that the bridge is meant to exclude.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

A new lot arrives with a certificate that looks identical to the last one. That tells you the material is in specification. It does not tell you the assay will give the same answer, and the difference between those two statements is what a bridging study measures.

## What is a bridging study actually testing?

A bridging study asks one question: did changing the lot change the result? It answers that by running the outgoing and incoming lots side by side, on the same plate and the same day, at concentrations that span the response of interest — so that time, plate and operator variation cancel out and only the material differs.

**Direct answer.** Whether changing the lot changed the result. It compares the outgoing and incoming lots side by side, in the same plate and the same day, at concentrations that span the response of interest.

| Element | Purpose |
| --- | --- |
| Both lots, same plate | Removes day-to-day and plate-to-plate variation |
| Three concentrations | Detects a shifted curve, not just a shifted baseline |
| Same stock preparation | Removes operator variation |
| Pre-agreed criterion | Prevents defining success after seeing data |
| Written record | Makes the conclusion auditable later |

The design point is co-analysis. Running one lot this week and the other next week produces a comparison dominated by time, not by the material.

## How many concentrations are enough?

Three points are the practical minimum, and their placement matters more than their number: one below the response, one near the middle, one above. That arrangement catches a uniform potency shift and a changed maximum, which are the two failure modes that matter most in a routine incoming check.

**Direct answer.** Three: one clearly below the response, one near the middle, one clearly above. If the assay has a steep slope, four points give a better view of any shift.

A three-point bridge is enough to catch a uniform potency shift, a changed maximum response, and a change in baseline at low concentration. It will not catch a subtle shift in slope, which is why a full curve is used when the assay is the primary readout of a study, rather than a routine check.

| Assay type | Points | Why |
| --- | --- | --- |
| Colorimetric / fluorescent | 3 | Response is stable and monotonic |
| Cell viability | 4 | Biological variability dominates near the ends |
| Binding | 4–6 | Low-concentration adsorption distorts the bottom |
| Enzyme kinetics | Full curve | Slope is the readout, not a single point |

## What acceptance criterion should be set?

The criterion is a policy decision, and its value matters less than the fact that it was written before the data existed. A ±15–20 % window on the readout at each concentration is common; biological assays often widen it because the noise floor does.

**Direct answer.** A percentage window on the readout at each concentration, agreed before the experiment, with a stated action if it is missed. A typical window is plus or minus fifteen to twenty percent around the reference lot.

| Readout | Typical window | Notes |
| --- | --- | --- |
| Colorimetric or fluorescent intensity | ±15 % | Wider where the assay is noisy |
| Cell viability | ±20 % | Biological variability dominates |
| Binding signal | ±25 % at low concentration | Adsorption adds variance |
| Chromatographic purity | Per certificate specification | A material property, not an assay one |

The window is a policy choice. What is not a choice is setting it afterwards.

## Why is a certificate comparison not a bridge?

A certificate answers a specification question; a bridge answers a behavioural one. Two lots can pass every certificate field and still differ in aggregation state, counter-ion distribution or residual solvent — and those differences show up in an assay, not on a document.

**Direct answer.** Because it measures the material, not the behaviour. Two lots with the same purity, content and water can differ in aggregation state, counter-ion distribution or residual solvent — all of which change an assay.

The certificate answers: is this in specification? The bridge answers: does this behave like the last one? A purchasing process needs both, and most stop at the first.

## How to source the two lots

The bridge needs the outgoing lot and the incoming lot, in the same pack size, ideally ordered as separate kits so each has its own certificate. For a peptide such as [BPC-157](/peptides/bpc-157) a 5 mg kit is a sensible bridge size: ten vials is enough for three concentrations in triplicate with material to spare, and the pack size does not change between lots unless you change it.

| Consideration | Recommended practice |
| --- | --- |
| Pack size | Same size for both lots |
| Kit count | One kit per lot, retained separately |
| Certificate | One per lot, filed with the bridge record |
| Storage | Both lots at −20 °C before the run |
| Blinding | Label A/B, decode after the readout |

For longer studies, the same logic applies to [Semaglutide](/peptides/semaglutide) or [Retatrutide](/peptides/retatrutide): the bridge is cheap compared with repeating a month of work on a lot that behaves differently.

## What should the record contain?

One page is enough if seven items are present, and the page is what makes the conclusion defensible six months later. The record should stand alone: someone who was not in the laboratory should be able to read it and reach the same conclusion.

**Direct answer.** Both lot numbers, both certificates, the plate design, the raw readouts, the pre-agreed criterion, the outcome, and the decision. One page is enough if those seven items are present.

1. Product and both lot numbers.
2. Certificates for both lots, attached.
3. Assay description and plate layout.
4. Raw values, including the reference lot.
5. Criterion, restated from the protocol.
6. Outcome, pass or fail, without interpretation.
7. Decision and signature with the date.

| Item | Common omission |
| --- | --- |
| Raw values | Only means reported |
| Criterion | Written after the run |
| Plate layout | Not recorded, so positions are unknown |
| Signature | Unsigned, undated page |

## What do you do when the bridge fails?

A failure is information. Repeat once to exclude a handling error, then log it as a deviation: the material, the handling or the assay drifted, and the repeat separates the last two from the first. Do not keep consuming the lot to reach a friendlier answer.

**Direct answer.** Repeat once to exclude a handling error, then log it as a deviation. Do not consume more of the lot to reach a different answer.

A failure means one of three things: the material differs, the handling differed, or the assay drifted. The repeat distinguishes the second and third; if both runs agree, the material is the difference and the supplier conversation begins. The documentation side of that conversation is covered in [When a Peptide Lot Fails](/peppedia/peptidelotdeviationclaims).

## Related reading

- [How Many Vials Should You Test](/peppedia/peptidelotsamplingplans) — the incoming check that precedes the bridge.
- [Purity vs Content](/peppedia/purityvscontent) — why identical certificates can still differ.
- [How to Read a Peptide COA](/peppedia/readingapeptidecoa) — the certificate fields that feed the record.

## Replication and sample size

A bridge run in singlicate measures the assay as much as the lot. Triplicate wells per concentration per lot is the usual minimum, because it gives a within-lot variance estimate that the acceptance window can be judged against; without it, a 15 % difference cannot be separated from plate noise.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
