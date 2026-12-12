---
title: 'How Many Vials Should You Test From a Lot?'
description: 'How many vials to test from a peptide lot: square-root sampling and how to document an incoming check.'
seoTitle: 'Peptide Lot Sampling Plans for Incoming QC | DCHEMI Peppedia'
seoDescription: 'How many vials to test from a peptide lot: square-root sampling and how to document an incoming check.'
category: analytics
tags: ['sampling', 'incoming QC', 'lot testing', 'statistics', 'QA']
publishedAt: 2026-12-06
updatedAt: 2026-12-12
readingMinutes: 9
relatedPeptides: ['bpc-157', 'tirzepatide', 'ghk-cu', 'nad-plus']
faqs:
  - q: 'How many vials should be tested from a kit of ten?'
    a: 'For routine confirmation, one or two vials are typical. The square-root rule gives three for a kit of ten, which is more than most laboratories need for a catalogue reagent but appropriate for a study lot.'
  - q: 'Does testing one vial tell you about the others?'
    a: 'It tells you that the lot was dispensed from one bulk material, provided the supplier can show that. Vial-to-vial variation comes from fill weight and moisture, not usually from the peptide itself.'
  - q: 'What should an incoming check actually measure?'
    a: 'Identity and purity at minimum, plus fill weight. Water content matters where the material will be stored for months; endotoxin matters where it will contact cells.'
  - q: 'Is a sampling plan required for research reagents?'
    a: 'Not by regulation for research-use material, but a written plan is what turns an ad hoc check into a record that can be defended later. Buyers ask for the plan during an audit.'
  - q: 'When should a lot be rejected outright?'
    a: 'When the sample fails a specification that the purchase order named, or when the certificate cannot be reconciled with the material. Do not average a failure away across a kit.'
  - q: 'Should the sample come from the kit that will be used?'
    a: 'Yes. Pulling the sample from a different carton tests a different lot and breaks the link between the result and the material in your freezer. Record which kit and which vial position the sample came from.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

A kit of ten vials arrives. You are not going to test all ten, and testing none is not a plan either. The question is how much evidence you need per lot, and how to record it so that it still means something in two years.

## How many vials does a sampling plan normally require?

The square-root rule gives a defensible starting number: sample size equal to the square root of the containers in the lot. For a kit of ten that is three, which is more than a routine incoming check needs and about right for a study lot that will be consumed over months.

**Direct answer.** For catalogue quantities, one or two vials per lot is the working norm. The square-root rule — sample size equal to the square root of the number of containers — gives three from a kit of ten and is a defensible written standard.

| Containers in lot | Square-root sample | Practical reading |
| --- | --- | --- |
| 10 (one kit) | 3 | Test 1 routinely, 2–3 for a study lot |
| 50 | 7 | Test 3–5 |
| 100 | 10 | Test 5 |
| 500 | 22 | Test 10, plus fill-weight audit |

The rule is a starting point, not a regulation. For research reagents the important part is that the plan is written down before the lot arrives, so the decision is not made after seeing a result.

## What does one tested vial prove?

A single vial tested well proves that the bulk material met specification at release. It does not prove that every vial is identical, because the differences between vials come from the filling and closing steps rather than from the peptide synthesis.

**Direct answer.** That the bulk material from which the lot was dispensed met specification. It does not prove the other vials are identical; vial-to-vial variation comes from fill weight, moisture uptake and container closure, not usually from the peptide.

That distinction tells you what to check on the vials you did not test:

- **Fill weight** varies vial to vial and is the most common real difference.
- **Water content** rises with each opening, so an unopened vial is not the same as an opened one.
- **Peptide identity** rarely varies within a lot.

So a sensible split is: one vial for identity and purity, a few for gravimetric fill, and the rest left sealed and recorded.

| Attribute | Varies within a lot? | How to cover it |
| --- | --- | --- |
| Identity | Rarely | One vial by ESI-MS |
| Purity | Rarely | Same vial as identity |
| Fill weight | Yes | Weigh 3–5 vials |
| Water | Only after opening | Karl Fischer on one sealed vial |
| Appearance | Occasionally | Visual check of every vial |

## What should an incoming check measure?

The test menu should follow the study, not the catalogue. Identity and purity answer whether the material is what was ordered; fill weight answers whether the vial holds what the label claims; water and endotoxin answer questions that only matter for some uses.

**Direct answer.** Identity, purity and fill weight as the minimum; water and endotoxin where the intended use justifies them. Each additional test should answer a question the study will actually ask.

| Test | Question it answers | When it is worth doing |
| --- | --- | --- |
| ESI-MS identity | Is this the compound named? | Always |
| RP-HPLC purity | Is the main peak the expected proportion? | Always |
| Gravimetric fill | Does the vial hold what the label says? | Always |
| Karl Fischer water | Will it be stable in storage? | Long studies, humid climates |
| LAL endotoxin | Is it safe for cell work? | Any cell-based assay |
| Sterility | Is it free of viable organisms? | Only where the claim is made |

## How should the result be recorded?

A record is only useful if someone else can reconstruct the decision from it. That means the lot number, the method, the criterion and the outcome, signed and dated, on the same page as the raw data.

**Direct answer.** Against the lot number, with the method, the acceptance criterion and the outcome, signed and dated. A record that cannot be reconstructed months later is not a record.

The fields that make a receiving record usable:

1. Lot number exactly as printed on the vial.
2. Product name and strength.
3. Date received and container condition.
4. Tests performed, method and result.
5. Acceptance criterion, stated before the result.
6. Decision: accepted, accepted with note, or quarantined.
7. Name and date of the person who decided.

| Field | Common omission |
| --- | --- |
| Criterion | Written after the result |
| Method | "HPLC" with no column or wavelength |
| Vial position | Sample origin unknown |
| Signature | Undated initials |

## When should a lot be rejected rather than investigated?

Rejection is a documentary decision: the material failed something the purchase order named, or the certificate cannot be reconciled with the vial. An investigation is for the marginal case where one result is off and everything else is consistent.

**Direct answer.** When it fails a specification the purchase order named, or when the certificate cannot be reconciled with the material. In both cases the decision is documentary, not statistical.

Rejection triggers:

- Identity by mass outside the stated tolerance.
- Purity below the agreed limit.
- Fill weight outside the agreed window.
- A certificate that does not match the vial label, or that carries no lot number.
- Visible cake damage that suggests moisture ingress.

An investigation is appropriate when a single result is marginal and everything else is consistent; a rejection is appropriate when the documentary chain breaks.

## What does sampling cost, and who pays?

Sampling consumes material, and on a ten-vial kit that consumption is visible. Testing one vial removes 10 % of the lot; testing three removes 30 %. For a study that needs all ten vials, the sample has to be planned into the purchase rather than taken out of the experiment.

**Direct answer.** The sample, the assay time and the delay. A vial consumed for testing is a tenth of a kit; the assay itself may cost more than the vial. That is why sampling plans scale with the consequence, not with the container count.

Practical arithmetic for a ten-vial kit: testing one vial consumes 10% of the lot. Testing three consumes 30%. For a study that needs all ten vials, sampling is a real cost and should be planned into the purchase, not discovered afterwards.

| Lot size | Vials tested | Material consumed |
| --- | ---: | ---: |
| 1 kit (10 vials) | 1 | 10 % |
| 1 kit (10 vials) | 3 | 30 % |
| 5 kits (50 vials) | 3 | 6 % |
| 10 kits (100 vials) | 5 | 5 % |

## A sampling checklist

Seven steps turn sampling into a record, and the first one is the only one that has to happen before the lot arrives. The rest are done at the bench and take less than an hour.

1. Write the plan before the lot arrives: how many vials, which tests, which criteria.
2. Pull the sample from the same kit, not from a different carton.
3. Record the lot number and the vial position.
4. State the acceptance criterion before running the test.
5. Keep the tested vial's certificate with the record.
6. Decide and sign; do not leave a result undecided.
7. For repeat orders, keep the same plan so results compare across lots.

## Related reading

- [How to Read a Peptide Certificate of Analysis](/peppedia/readingapeptidecoa) — the document your result will be compared against.
- [Measuring Peptide Content](/peppedia/quantifyingpeptidecontentassays) — the assay behind a content figure.
- [Bridging a New Lot](/peppedia/peptidelotbridgingassays) — what to do after the incoming check passes.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
