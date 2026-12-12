---
title: 'How Many Vials Should You Test From a Lot?'
description: 'How many vials to test from a peptide lot: square-root sampling and how to document an incoming check.'
seoTitle: 'Peptide Lot Sampling Plans for Incoming QC | DCHEMI Peppedia'
seoDescription: 'How many vials to test from a peptide lot: square-root sampling and how to document an incoming check.'
category: analytics
tags: ['sampling', 'incoming QC', 'lot testing', 'statistics', 'QA']
publishedAt: 2026-12-06
readingMinutes: 7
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
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

A kit of ten vials arrives. You are not going to test all ten, and testing none is not a plan either. The question is how much evidence you need per lot, and how to record it so that it still means something in two years.

## How many vials does a sampling plan normally require?

**Direct answer.** For catalogue quantities, one or two vials per lot is the working norm. The square-root rule — sample size equal to the square root of the number of containers — gives three from a kit of ten and is a defensible written standard.

| Containers in lot | Square-root sample | Practical reading |
|---|---|---|
| 10 (one kit) | 3 | Test 1 routinely, 2–3 for a study lot |
| 50 | 7 | Test 3–5 |
| 100 | 10 | Test 5 |
| 500 | 22 | Test 10, plus fill-weight audit |

The rule is a starting point, not a regulation. For research reagents the important part is that the plan is written down before the lot arrives, so the decision is not made after seeing a result.

## What does one tested vial prove?

**Direct answer.** That the bulk material from which the lot was dispensed met specification. It does not prove the other vials are identical; vial-to-vial variation comes from fill weight, moisture uptake and container closure, not usually from the peptide.

That distinction tells you what to check on the vials you did not test:

- **Fill weight** varies vial to vial and is the most common real difference.
- **Water content** rises with each opening, so an unopened vial is not the same as an opened one.
- **Peptide identity** rarely varies within a lot.

So a sensible split is: one vial for identity and purity, a few for gravimetric fill, and the rest left sealed and recorded.

## What should an incoming check measure?

**Direct answer.** Identity, purity and fill weight as the minimum; water and endotoxin where the intended use justifies them. Each additional test should answer a question the study will actually ask.

| Test | Question it answers | When it is worth doing |
|---|---|---|
| ESI-MS identity | Is this the compound named? | Always |
| RP-HPLC purity | Is the main peak the expected proportion? | Always |
| Gravimetric fill | Does the vial hold what the label says? | Always |
| Karl Fischer water | Will it be stable in storage? | Long studies, humid climates |
| LAL endotoxin | Is it safe for cell work? | Any cell-based assay |
| Sterility | Is it free of viable organisms? | Only where the claim is made |

## How should the result be recorded?

**Direct answer.** Against the lot number, with the method, the acceptance criterion and the outcome, signed and dated. A record that cannot be reconstructed months later is not a record.

The fields that make a receiving record usable:

1. Lot number exactly as printed on the vial.
2. Product name and strength.
3. Date received and container condition.
4. Tests performed, method and result.
5. Acceptance criterion, stated before the result.
6. Decision: accepted, accepted with note, or quarantined.
7. Name and date of the person who decided.

## When should a lot be rejected rather than investigated?

**Direct answer.** When it fails a specification the purchase order named, or when the certificate cannot be reconciled with the material. In both cases the decision is documentary, not statistical.

Rejection triggers:

- Identity by mass outside the stated tolerance.
- Purity below the agreed limit.
- Fill weight outside the agreed window.
- A certificate that does not match the vial label, or that carries no lot number.
- Visible cake damage that suggests moisture ingress.

An investigation is appropriate when a single result is marginal and everything else is consistent; a rejection is appropriate when the documentary chain breaks.

## What does sampling cost, and who pays?

**Direct answer.** The sample, the assay time and the delay. A vial consumed for testing is a tenth of a kit; the assay itself may cost more than the vial. That is why sampling plans scale with the consequence, not with the container count.

Practical arithmetic for a ten-vial kit: testing one vial consumes 10% of the lot. Testing three consumes 30%. For a study that needs all ten vials, sampling is a real cost and should be planned into the purchase, not discovered afterwards.

## A sampling checklist

1. Write the plan before the lot arrives: how many vials, which tests, which criteria.
2. Pull the sample from the same kit, not from a different carton.
3. Record the lot number and the vial position.
4. State the acceptance criterion before running the test.
5. Keep the tested vial's certificate with the record.
6. Decide and sign; do not leave a result undecided.
7. For repeat orders, keep the same plan so results compare across lots.

## FAQ

**How many vials should be tested from a kit of ten?**
For routine confirmation, one or two vials are typical. The square-root rule gives three for a kit of ten, which is more than most laboratories need for a catalogue reagent but appropriate for a study lot.

**Does testing one vial tell you about the others?**
It tells you that the lot was dispensed from one bulk material, provided the supplier can show that. Vial-to-vial variation comes from fill weight and moisture, not usually from the peptide itself.

**What should an incoming check actually measure?**
Identity and purity at minimum, plus fill weight. Water content matters where the material will be stored for months; endotoxin matters where it will contact cells.

**Is a sampling plan required for research reagents?**
Not by regulation for research-use material, but a written plan is what turns an ad hoc check into a record that can be defended later. Buyers ask for the plan during an audit.

**When should a lot be rejected outright?**
When the sample fails a specification that the purchase order named, or when the certificate cannot be reconciled with the material. Do not average a failure away across a kit.

## Related reading

- [How to Read a Peptide Certificate of Analysis](/peppedia/readingapeptidecoa) — the document your result will be compared against.
- [Measuring Peptide Content](/peppedia/quantifyingpeptidecontentassays) — the assay behind a content figure.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
