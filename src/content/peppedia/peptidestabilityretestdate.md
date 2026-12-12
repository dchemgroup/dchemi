---
title: 'Retest Date vs Expiry Date on a Peptide Certificate'
description: 'Retest vs expiry date on peptide certificates: what stability data supports each and what to ask a supplier.'
seoTitle: 'Retest Date vs Expiry Date on Peptide COAs | DCHEMI'
seoDescription: 'Retest vs expiry date on peptide certificates: what stability data supports each and what to ask a supplier.'
category: handling
tags: ['stability', 'retest date', 'shelf life', 'storage', 'QA']
publishedAt: 2026-12-06
updatedAt: 2026-12-12
readingMinutes: 9
relatedPeptides: ['bpc-157', 'semaglutide', 'ghk-cu', 'semax', 'nad-plus']
faqs:
  - q: 'Is a retest date the same as an expiry date?'
    a: 'No. A retest date says the material should be re-analysed before further use; an expiry date says it must not be used after that point. Lyophilised research peptides are usually released with a retest date.'
  - q: 'How long is a lyophilised peptide stable at -20 degrees C?'
    a: 'It depends on the sequence, the residual moisture and the container closure. Suppliers typically assign a retest interval of two to three years on the basis of real-time data and accelerated studies, and extend it only with evidence.'
  - q: 'Does an accelerated study prove shelf life?'
    a: 'It supports an assignment; it does not replace real-time data. Accelerated conditions are useful for ranking formulation and packaging options and for flagging degradation pathways.'
  - q: 'What changes a retest interval?'
    a: 'Water content, the presence of a hygroscopic counter-ion, the container closure, and any history of degradation at the specified storage condition.'
  - q: 'What should a lab do at the retest date?'
    a: 'Re-run identity and purity on the retained material, compare against the release data, and record the outcome before using the lot further.'
  - q: 'Can an expired lot still be used for a non-critical assay?'
    a: 'Only with a documented re-test that shows identity and purity are unchanged, and only if the change would not affect that specific assay. Expiry is a decision about acceptable risk, not a fixed physical event.'
references:
  - text: "ICH Q1A(R2), Stability Testing of New Drug Substances and Products (2003)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ICH Q1E, Evaluation of Stability Data (2003)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "WHO Technical Report Series 961, Annex 2: Guidelines on the international packaging and shipping of vaccines (2005)"
    url: "https://www.who.int/publications/i/item/WHO-TRS-961"
---

A certificate that carries a retest date instead of an expiry date is not being vague — it is describing a different kind of claim. Understanding which claim is being made changes what a laboratory does with a lot that has been in the freezer for two years, and what a buyer should ask before accepting a short interval.

## What is the difference between a retest date and an expiry date?

A retest date is a condition on future use: the material may continue to be used if it is re-analysed and still meets specification. An expiry date is a hard stop. The two are different risk positions, and the certificate's wording is the only place that says which one you have.

**Direct answer.** A retest date states the point at which the material should be re-analysed before further use; an expiry date states that the material must not be used beyond it. For lyophilised research peptides the retest convention is standard, because the material is a well-characterised solid whose degradation can be measured directly.

| | Retest date | Expiry date |
| --- | --- | --- |
| Meaning | Re-analyse before further use | Do not use beyond this point |
| Typical for | Lyophilised research peptides | Formulated drug products |
| Supported by | Stability-indicating methods on the lot | Formal shelf-life study programme |
| Action at the date | Re-test identity and purity, then extend or retire | Retire |
| Appears on a COA | Commonly | Rarely |

## How is stability actually assessed for these materials?

Two tracks run in parallel: real-time storage at the labelled condition, and accelerated storage at elevated temperature or humidity to expose degradation pathways. The retest interval is assigned from the combination, not from either alone, and it should be revisited whenever the container or the process changes.

**Direct answer.** Two tracks run in parallel: real-time storage at the labelled condition, and accelerated storage at elevated temperature or humidity to expose degradation pathways. The retest interval is assigned from the combination, not from either alone.

The methods that must be stability-indicating are the same ones used at release:

- **RP-HPLC at 214 nm** for purity and impurity trend — the primary indicator, because deamidation, oxidation and aggregation all move the chromatogram.
- **ESI-MS** for identity, to confirm that the main peak is still the intended mass.
- **Karl Fischer** for water, since moisture uptake is the usual first step in solid-state degradation.
- **Appearance and solubility** as a low-cost early warning; a lot that no longer dissolves cleanly has changed.

| Condition | Purpose | Limitation |
| --- | --- | --- |
| 25 °C / 60 % RH | Real-time baseline | Slow; years to a conclusion |
| 40 °C / 75 % RH | Accelerated degradation | Not the storage condition |
| −20 °C, sealed | The labelled condition | Needs a long study |
| Cycling freeze–thaw | Handling robustness | Not a storage claim |

## Why moisture, not time, is the real variable

Time is a proxy; moisture is the mechanism. A lyophilised peptide stored dry at −20 °C degrades slowly; the same cake exposed to repeated opening in a humid room degrades on a different curve entirely. The retest interval assumes the container has stayed sealed and dry.

**Direct answer.** A lyophilised peptide stored dry at -20 °C degrades slowly; the same cake exposed to repeated opening in a humid room degrades on a different curve entirely. The retest interval assumes the container has stayed sealed and dry.

Practical controls that preserve the interval:

1. Store at -20 °C, protected from light, as stated on the certificate.
2. Let the vial reach room temperature before opening, so condensation forms on the outside rather than inside.
3. Subdivide only under dry conditions, into containers that will be used once.
4. Do not return an opened vial to the freezer repeatedly.
5. Log every opening against the lot, so a retest decision has a history behind it.

The handling sequence is set out in [Handling and Storing Lyophilised Peptides](/peppedia/lyophilizedpeptidehandling); the transit side in [Shipping and Receiving Research Peptides](/peppedia/peptideshippingcoldchain).

## What determines the interval a supplier assigns?

Four inputs decide the printed date: the sequence's known liability, the residual water on the lot, the container closure, and the accumulated stability data on that product family. None of them is a property of the calendar, which is why two peptides in the same freezer can carry very different intervals.

**Direct answer.** Four inputs: the sequence's known liability, the residual water on the lot, the container closure, and the accumulated stability data on that product family.

Some concrete examples of sequence-driven liability:

- [Semaglutide](/peptides/semaglutide) and other lipidated analogues are handled carefully because the lipid chain and the non-natural residues change the degradation map relative to a plain linear peptide.
- [BPC-157](/peptides/bpc-157) is a short linear peptide with a straightforward stability profile in the solid state.
- [GHK-Cu](/peptides/ghk-cu) is a copper complex: the counter-ion is part of the structure, and copper release or moisture-driven colour change is the thing to watch.
- [NAD+](/peptides/nad-plus) is hygroscopic and hydrolytically labile, and is routinely handled with more care than a simple peptide.
- [Semax](/peptides/semax) is short and modified at the N-terminus, which is the part of the molecule most exposed to hydrolysis.

| Liability | Effect on interval | Watch |
| --- | --- | --- |
| High residual water | Shorter | Karl Fischer at release |
| Hygroscopic material | Shorter once opened | Opening log |
| Lipid or non-natural residues | Shorter | HPLC impurity trend |
| Simple linear sequence | Longer | Routine retest |
| Metal complex | Depends on colour | Visible spectrum |

## What a lab should do at the retest date

At the retest date the material is not automatically retired; it is re-qualified. The work is small — identity, purity, water and appearance on the retained sample — and the result is either an extension with evidence or a retirement with a record.

**Direct answer.** Re-run identity and purity on the retained material, compare against the release data, and record the outcome before using the lot further. If the results match, the lot can be extended; if they do not, it is retired.

| Re-test result | Decision |
| --- | --- |
| Purity within specification, mass matches | Extend the interval, record the new date |
| Purity lower but above limit | Extend with a note; do not use for quantitative work |
| Purity below limit | Retire the lot |
| Water above limit | Re-dry or retire; do not extend |
| Appearance changed | Investigate before any extension |

## A buyer's checklist for the stability section

Six questions turn a printed date into a decision, and each has a documentary answer. A supplier who can answer all six has a stability programme; one who answers two has a template.

1. Confirm whether the certificate states a retest date or an expiry date, and read the wording.
2. Ask what data supports the interval: real-time, accelerated, or an assumption from the product family.
3. Check the water content on the lot — a high figure shortens the practical interval regardless of the printed date.
4. Confirm the container closure and whether a desiccant is included.
5. Agree what happens at the retest date: who re-tests, against what method, and how the result is recorded.
6. Keep the certificate with the lot, since a retest decision without release data has nothing to compare against.

## Related reading

- [Handling and Storing Lyophilised Peptides](/peppedia/lyophilizedpeptidehandling) — the opening and storage sequence.
- [Purity vs Content](/peppedia/purityvscontent) — reading the two numbers a retest will compare.
- [Accelerated Stability Studies](/peppedia/acceleratedstabilitypeptides) — how the elevated-condition data is generated.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
