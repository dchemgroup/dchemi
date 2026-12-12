---
title: "Out-of-Specification Results in Peptide QC: A Workable Investigation"
description: "How to investigate an OOS peptide result: phase one lab check, phase two hypothesis testing, and the report."
seoTitle: "OOS Investigation for Peptide QC"
seoDescription: "How to investigate an OOS peptide result: phase one lab check, phase two hypothesis testing, and the report."
category: analytics
tags: ["OOS", "investigation", "deviation", "QC", "root cause"]
publishedAt: 2026-12-11
readingMinutes: 8
featured: false
relatedPeptides: ["bpc-157", "semaglutide", "tirzepatide", "ghk-cu"]
faqs:
  - q: "What counts as an OOS result for a peptide?"
    a: "Any result outside the specification or acceptance criterion set before testing: purity below the limit, mass outside tolerance, water above the limit, or a failed system suitability check that was not resolved before samples ran."
  - q: "Can I just re-run the sample?"
    a: "Only after a documented phase one check. Re-running without a hypothesis is the practice that regulators regard as data manipulation, and it hides real problems."
  - q: "How long should an investigation take?"
    a: "Phase one within two working days, phase two within thirty. If the root cause is not found by then, document the hypotheses tested and close with a corrective action."
  - q: "Does an OOS always mean the lot is bad?"
    a: "No. Laboratory error, sample handling and method issues account for a large share. The investigation exists to separate those from a genuine product failure."
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

An out-of-specification result is a decision point, not a number. The laboratory has a result that says the material fails, and it must decide whether the material is bad, the method is bad, or the sample was mishandled. Handled well, the investigation takes two days and produces a defensible record. Handled badly, it takes a month and produces a re-run.

This article sets out a two-phase investigation that a small laboratory can run without a quality department: a quick laboratory check to rule out the obvious, then a structured hypothesis phase.

## What makes a result OOS

The definition matters because it determines when the clock starts.

| Result type | OOS when |
|---|---|
| Purity | Below the release limit set in advance |
| Identity | Mass outside the stated tolerance |
| Water | Above the limit |
| Endotoxin | Above the limit |
| System suitability | Fails and samples were already injected |

The last row is the one people forget. If the standard's retention time shifted and the batch was still reported, every result in that batch is suspect, whether or not the numbers look reasonable.

## Phase one: the laboratory check

Phase one answers one question: is there an obvious laboratory cause? It should be completed within two working days and documented even when the answer is no.

| Check | What to look for |
|---|---|
| System suitability | Retention time drift, tailing, resolution loss |
| Mobile phase | Preparation date, pH, filtration, degassing |
| Column | Age, injection count, previous sample carryover |
| Sample preparation | Weighing record, dilution arithmetic, vial labelling |
| Instrument | Lamp hours, detector baseline, autosampler precision |
| Data processing | Integration parameters changed between runs |

If a clear cause emerges — a mobile phase prepared at the wrong pH, a column at the end of its life — the result is invalidated, the cause is corrected, and the sample is re-run under a documented rationale.

If no cause emerges, the result stands and the investigation moves to phase two.

## Phase two: hypothesis and testing

Phase two asks whether the product is genuinely out of specification. It is a structured search, not a fishing trip.

| Hypothesis | Test | Outcome |
|---|---|---|
| Sampling error | Re-sample from a second vial of the same lot | Agreement means the first sample was unrepresentative |
| Method bias | Run a known-good standard alongside | Standard passes means the method is behaving |
| Degradation in transit | Check the lot's arrival record and storage log | A warm excursion supports the hypothesis |
| Genuine failure | Repeat with an independent method or laboratory | Agreement means the lot fails |

The last row is the one that ends the investigation. If an independent method or an external laboratory reproduces the failure, the lot is out of specification and the supplier conversation begins — the process described in [When a Peptide Lot Fails](https://dchemi.com/peppedia/peptidelotdeviationclaims).

## What not to do

Three practices turn a routine investigation into a problem.

**Re-running until it passes.** Without a hypothesis, repeated injections are a search for a favourable number. Regulators regard this as a data integrity failure, and a reviewer will ask why the first result was discarded.

**Averaging a pass and a fail.** Two results, one in and one out, do not average to a pass. Each result needs its own explanation.

**Testing a new sample without documenting why.** A fresh vial can resolve a sampling problem, but only if the reason is recorded before the result is known.

## The report

A phase one report is one page. A phase two report is three or four.

| Section | Content |
|---|---|
| Trigger | The result, the date, the analyst |
| Phase one | Checks performed, findings, conclusion |
| Phase two | Hypotheses, tests, results, conclusion |
| Root cause | Confirmed, probable, or not determined |
| Actions | Corrective and preventive, with owners |
| Disposition | Release, reject, re-test, or hold |

The disposition is the point of the exercise. Everything above it exists to justify that one line.

## Preventive actions that actually help

Most OOS events trace back to a small number of causes, and each has a cheap preventive action.

| Cause | Preventive action |
|---|---|
| Mobile phase error | Two-person preparation and a pH log |
| Column ageing | Track injection count, retire at a set number |
| Weighing error | Calibrate weekly, use a draft shield, record actual mass |
| Sample mix-up | Label vials at the bench, not before |
| Integration drift | Lock integration parameters in the method |

None of these is expensive. Together they remove most of the phase one findings a laboratory will ever see.

## Products where OOS events cluster

Peptides that are hard to analyse produce more borderline results. [Semaglutide](https://dchemi.com/peptides/semaglutide) and [Tirzepatide](https://dchemi.com/peptides/tirzepatide) elute late with broad peaks, so small integration changes move the purity figure. [GHK-Cu](https://dchemi.com/peptides/ghk-cu) has a metal centre that shifts colour and retention if the complex is disturbed.

[BPC-157](https://dchemi.com/peptides/bpc-157) is the control case: sharp peak, stable retention, few surprises. When its result moves, the cause is nearly always in the laboratory rather than in the material, which makes it a useful system for practising the investigation workflow.

## A worked example

A 5 mg BPC-157 lot returns 93.4% purity against a 95% limit. Phase one checks the system suitability record: the standard's retention time has drifted 0.4 minutes over three batches, and the column has 1,900 injections on it.

The column is replaced, the system re-suitability passes, and the sample is re-run under a documented rationale. The re-run gives 97.1%, consistent with the certificate. The investigation closes in phase one with a root cause of column ageing, an action to retire columns at 1,500 injections, and a note that the original result was invalidated for a documented laboratory cause.

The alternative — re-running without that record — would have produced the same 97.1% and no protection the next time the column aged.

## What the record protects

A completed investigation protects three things: the result, the analyst and the laboratory. The result is protected because its validity is documented; the analyst because the decision was made against a procedure rather than a hunch; the laboratory because a reviewer can see the reasoning without interviewing anyone.

## Closing an investigation without a root cause

Not every investigation finds a cause, and an investigation that invents one is worse than one that stops.

If phase two produces no confirmed cause after the defined period, close with three statements: the hypotheses tested, the tests performed, and the conclusion that the cause was not determined. Add a corrective action aimed at the most likely cause, and increase the sampling of the next lot.

That is a defensible close. It documents the effort, protects the result, and leaves a trail for the next event — which may be the one that reveals the pattern.

## Frequently asked questions

**What counts as an OOS result for a peptide?**
Any result outside the specification or acceptance criterion set before testing: purity below the limit, mass outside tolerance, water above the limit, or a failed system suitability check that was not resolved before samples ran.

**Can I just re-run the sample?**
Only after a documented phase one check. Re-running without a hypothesis is the practice that regulators regard as data manipulation, and it hides real problems.

**How long should an investigation take?**
Phase one within two working days, phase two within thirty. If the root cause is not found by then, document the hypotheses tested and close with a corrective action.

**Does an OOS always mean the lot is bad?**
No. Laboratory error, sample handling and method issues account for a large share. The investigation exists to separate those from a genuine product failure.

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
