---
title: "Briefing a Contract Lab: Scoping Peptide Testing Properly"
description: "How to write a peptide testing brief a contract lab can quote and deliver: scope, methods, criteria, reporting."
seoTitle: "Briefing a Contract Lab for Peptide Testing"
seoDescription: "How to write a peptide testing brief a contract lab can quote and deliver: scope, methods, criteria, reporting."
category: sourcing
tags: ["contract lab", "statement of work", "outsourcing", "testing", "procurement"]
publishedAt: 2026-12-10
readingMinutes: 8
featured: false
relatedPeptides: ["bpc-157", "semaglutide", "thymosin-alpha-1", "glow-blend-bpc-157-ghk-cu-tb-500"]
faqs:
  - q: "What should a testing brief contain?"
    a: "The molecule and its expected identity values, the tests required, the method if you have one, the acceptance criteria, the sample format and the reporting requirements."
  - q: "Should I specify the method or let the lab choose?"
    a: "Specify it when you need comparability with your own data. Let the lab choose when you are testing a new product and want their standard approach."
  - q: "How many samples should I send?"
    a: "Two per lot: one for testing and one retained. Send them with a lot number, a storage instruction and a chain-of-custody note."
  - q: "What is the most common reason a brief fails?"
    a: "Acceptance criteria left to the laboratory. Without a stated limit, the lab reports a number and the buyer has nothing to compare it against."
references:
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Outsourcing peptide testing usually begins with an email that says "please test this for purity and identity". What comes back is a certificate that answers a slightly different question, and the buyer discovers the gap only when the result has to be compared with something else.

A short, specific brief prevents most of that. It is not a procurement formality; it is the document that determines whether the result is comparable, defensible and useful. This article sets out what to include and why.

## The five sections of a usable brief

A brief that gets a good quotation and a usable report has five parts: the sample, the question, the methods, the acceptance criteria, and the reporting format.

| Section | Content | Why it matters |
|---|---|---|
| Sample | Molecule, expected identity, lot, matrix, quantity | Prevents the wrong test panel |
| Question | What decision the result will support | Sets the depth of testing |
| Methods | Required methods, or "your standard method" | Determines comparability |
| Criteria | Pass/fail limits, stated in advance | Makes the report actionable |
| Reporting | Data format, raw data, turnaround | Determines usability |

Most briefs contain the first section and skip the rest.

## Stating the molecule properly

For a peptide, "identity" is not a single number. Give the laboratory what it needs to check the right things.

| Item | Example | Note |
|---|---|---|
| Name and code | BPC-157, BC | Use the catalogue name |
| CAS | 137525-51-0 | From the product page |
| Formula and mass | C62H98N16O22, 1,419.5 Da | Calculated, not measured |
| Salt form | Acetate | Affects mass and retention |
| Expected purity | ≥98% by area at 214 nm | Sets the comparison |

If the salt form is unknown, say so. A laboratory that assumes trifluoroacetate will report a mass match against the wrong entity and may call a correct sample a failure.

## Specifying methods without over-specifying

There is a trade-off. Specifying your own method gives comparability with your historical data; letting the laboratory use its standard method may give better sensitivity and a faster turnaround.

| Situation | Specify the method? | Reason |
|---|---|---|
| Comparing with in-house results | Yes | Same method, comparable numbers |
| First look at a new product | No | The lab's standard panel is broader |
| Dispute or claim | Yes, plus raw data | Defensibility |
| Routine release | Either | Agree once, then keep it stable |

Whichever you choose, ask for the method summary in the report: column, mobile phase, gradient, wavelength and injection volume. A purity figure without those is not comparable with anything.

## Acceptance criteria are the brief

This is the section that most often goes missing, and it is the one that determines whether the report is useful.

| Test | Criterion example | Rationale |
|---|---|---|
| Purity | ≥95% by area, 214 nm | Release threshold for research grade |
| Identity | Observed mass within 0.1% of calculated | Catches sequence and salt errors |
| Water | ≤8% by Karl Fischer | Weighing accuracy and stability |
| Endotoxin | ≤5 EU/mg, if cell work | Cannot be removed downstream |
| Solvents | Below ICH Q3C limits | Cell toxicity and assay interference |

A laboratory given no criteria will report values and add the word "conforms" to whatever its own default is. That default may be right, but it is not yours.

## Sample logistics

Samples fail for logistical reasons more often than analytical ones.

1. **Send enough.** Two vials per lot: one to consume, one to retain.
2. **Label properly.** Lot number, product name, storage condition, date.
3. **State the storage requirement.** A lyophilised peptide shipped at ambient in winter is usually fine; a solution is not.
4. **Include a chain-of-custody note.** Who sent it, when, and what it is.
5. **Ask about receipt confirmation.** A sample sitting in a goods-in area for a week is a variable.

For a blend such as the [GLOW blend](https://dchemi.com/peptides/glow-blend-bpc-157-ghk-cu-tb-500), say explicitly that it is a fixed composition and list the components. A laboratory that assumes a single analyte will report a purity figure for a mixture, which is meaningless.

## Reading the report you get back

A good report has four characteristics: the method is stated, the raw data are available, the results are compared against your criteria, and any deviation is described.

| Feature | Good sign | Warning sign |
|---|---|---|
| Method | Column, gradient, wavelength listed | "Standard method" |
| Raw data | Chromatograms and spectra attached | Summary table only |
| Comparison | Explicit pass/fail against your limits | "Conforms" |
| Deviations | Described with impact | Not mentioned |

If the report is a single page with a table and no chromatogram, ask for the chromatogram. It costs the laboratory nothing and it is the difference between a number and evidence.

## Cost, turnaround and scope creep

Contract laboratories price by test, not by question. Adding tests is cheap at the quotation stage and expensive afterwards, because a re-test is a new job with a new queue position.

Agree three things in writing: the panel, the turnaround from receipt (not from order), and the cost of a re-test. Then send one brief per lot rather than one brief per question.

For laboratories that test regularly, the economics of doing some of it in-house are covered in [The Cost of Quality](https://dchemi.com/peppedia/peptideqcbudgetcostofquality), and the case for external testing in [Third-Party Testing vs an In-House COA](https://dchemi.com/peppedia/thirdpartypeptidetesting).

## Products where the brief needs extra care

Complex materials need a longer brief. [Semaglutide](https://dchemi.com/peptides/semaglutide) requires a method that resolves its lipophilic impurities; [Thymosin Alpha-1](https://dchemi.com/peptides/thymosin-alpha-1), a 28-residue peptide, needs mass confirmation with deconvolution rather than a single m/z; [BPC-157](https://dchemi.com/peptides/bpc-157) is straightforward and is a good candidate for a standard panel.

Matching the brief to the molecule is most of the skill. A brief written once and reused for every product will be either over-specified for the simple ones or under-specified for the complex ones.

## Comparing two quotations

Two laboratories quote for the same panel and the prices differ by a factor of three. The difference is rarely the test; it is what sits around the test.

| Element | What to compare |
|---|---|
| Panel | Same tests, same methods, or a subset presented as a panel |
| Standards | Included or charged separately |
| Replicates | Single injection or duplicate |
| Reporting | Summary only, or raw data included |
| Turnaround | From receipt or from booking |
| Re-test | Free if the laboratory errs, chargeable otherwise |

The cheapest quotation is often the one that excludes standards, runs single injections and reports a summary table. That is not necessarily bad value — for a screening check it may be exactly right — but it is not comparable with a quotation that includes everything.

The rule that works: ask each laboratory to price the same explicit list, then compare the deliverables line by line rather than the total.

## Frequently asked questions

**What should a testing brief contain?**
The molecule and its expected identity values, the tests required, the method if you have one, the acceptance criteria, the sample format and the reporting requirements.

**Should I specify the method or let the lab choose?**
Specify it when you need comparability with your own data. Let the lab choose when you are testing a new product and want their standard approach.

**How many samples should I send?**
Two per lot: one for testing and one retained. Send them with a lot number, a storage instruction and a chain-of-custody note.

**What is the most common reason a brief fails?**
Acceptance criteria left to the laboratory. Without a stated limit, the lab reports a number and the buyer has nothing to compare it against.

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
