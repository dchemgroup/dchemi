---
title: "The Cost of Quality: Budgeting Peptide Testing Per Lot"
description: "What each peptide test costs, which to run on every lot, and how to split a QC budget without wasting it."
seoTitle: "Cost of Quality: Budgeting Peptide Testing"
seoDescription: "What each peptide test costs, which to run on every lot, and how to split a QC budget without wasting it."
category: analytics
tags: ["QC budget", "testing strategy", "cost per lot", "sampling", "risk"]
publishedAt: 2026-12-09
readingMinutes: 8
featured: false
relatedPeptides: ["bpc-157", "semaglutide", "glutathione", "nad-plus"]
faqs:
  - q: "How much should QC cost as a share of peptide spend?"
    a: "For research-grade material, five to ten per cent is a reasonable working range. Above that you are testing for a regulator; below it you are trusting a certificate."
  - q: "Which single test gives the most information per dollar?"
    a: "RP-HPLC at 214 nm. It catches identity errors, purity loss and most handling damage in one run, and a laboratory that already has an HPLC pays only for column time."
  - q: "Can I skip identity testing if purity is high?"
    a: "No. A high purity figure for the wrong molecule is entirely possible, and identity is the cheaper of the two tests when outsourced as a single mass confirmation."
  - q: "Is third-party testing worth the premium?"
    a: "For a dispute, a first lot from a new supplier, or a customer audit, yes. For routine release testing of a known supplier, an in-house method with an in-house standard is usually enough."
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

Quality testing is usually discussed as a technical question and budgeted as an afterthought. The result is predictable: a laboratory either tests everything on every lot and spends more on QC than on peptide, or tests nothing and discovers the problem in an assay that cannot be repeated.

This article treats testing as a budget allocation problem. It sets out what each test costs in practice, what it can and cannot tell you, and a risk-based split that puts the money where the decisions are.

## The three tiers of testing

Every test falls into one of three tiers by purpose: release (is this lot acceptable), investigation (why did this fail), and defence (can I prove it to someone else). Most budgets over-spend on defence and under-spend on release.

| Tier | Purpose | Typical tests |
|---|---|---|
| Release | Accept or reject a lot | HPLC purity, mass identity |
| Investigation | Explain an anomaly | SEC, MS/MS, water, residual solvent |
| Defence | Support a claim or an audit | Third-party laboratory, full panel |

The tiers cost very different amounts, and they answer different questions. A release test that is not run cannot be replaced by an investigation later, which is why release is the tier that should never be skipped.

## What each test costs in practice

Prices vary by region and by laboratory, so the figures below are orders of magnitude rather than quotations. They are useful for allocation, not for procurement.

| Test | In-house cost driver | Outsourced (typical order) |
|---|---|---|
| RP-HPLC purity | Column time, mobile phase, analyst | Low, per sample |
| ESI-MS identity | Instrument time, interpretation | Low to moderate |
| Karl Fischer water | Reagents, calibration | Low |
| SEC aggregates | Column, method development | Moderate |
| Endotoxin (LAL) | Kit cost per sample | Moderate |
| Residual solvents (GC) | Instrument time | Moderate to high |
| Full panel | Everything above | High |

The pattern is that the in-house tests are dominated by instrument time, and the outsourced tests are dominated by fixed per-sample charges. That asymmetry drives the allocation: run what you can run in-house, outsource what you cannot, and outsource in batches to spread the fixed cost.

## A risk-based split

Not every lot deserves the same panel. The following split puts the money where the decision risk is.

| Situation | Release tests | Extra |
|---|---|---|
| New supplier, first lot | HPLC + MS + water | Full panel if the product feeds a regulated assay |
| Established supplier, routine lot | HPLC + MS | Water on every fifth lot |
| Lot that looks different on arrival | HPLC + MS + water | SEC and visual inspection |
| Lot after a supplier change notification | HPLC + MS + side-by-side assay | Bridging data |
| Lot in dispute | Third-party full panel | Keep the raw data |

For a laboratory buying ten kits a year, this reduces to: identity and purity on every lot, water on a sample, and a full panel only when something changes.

## Where the money is usually wasted

Three patterns account for most wasted QC spend.

**Testing the same lot twice.** A kit of ten vials from one lot is one lot. Running a full panel on three vials from the same kit triples the cost and adds no information, unless the question is homogeneity.

**Buying a full panel for a screening assay.** A pilot experiment does not need residual solvent data. Match the panel to the consequence of being wrong.

**Re-testing instead of investigating.** When a result looks wrong, the instinct is to run it again. The cheaper path is usually to check system suitability first, then re-run once.

## Where the money is under-spent

Two areas are chronically under-funded.

**Identity.** Many laboratories run HPLC and skip the mass confirmation because the certificate already states the mass. That is the supplier's measurement, not yours, and identity is the one error a purity method cannot detect.

**System suitability.** Running a standard at the start of each batch costs minutes and catches the most common source of bad data: a column that has aged or a mobile phase that was prepared incorrectly.

## Cheap tests that pay for themselves

Some tests cost almost nothing and prevent expensive mistakes.

| Test | Cost | Prevents |
|---|---|---|
| Visual inspection of the cake | Minutes | Collapsed lyophilisation, container problems |
| Weighing the vial | Minutes | Short fills, water uptake |
| Reconstitution clarity | Minutes | Insoluble aggregate, wrong solvent |
| Retention time against a standard | Minutes | Mis-identification, column failure |

None of these replaces an analytical method. All of them catch problems before an assay does.

## Budget as a share of spend

A workable rule for research-grade material is five to ten per cent of peptide spend on QC. Below that, you are relying on supplier documentation for decisions that affect your own data. Above it, you are building evidence for a filing that a research catalogue does not require.

The proportion should rise when a supplier is new, when a product enters a regulated workflow, or when a result has already surprised you. It should fall once a supplier has a two-year record and a change control clause in place.

## Products where the calculus differs

Cheap, robust peptides do not justify a heavy panel. A [BPC-157](https://dchemi.com/peptides/bpc-157) kit costs less than a full outsourced panel, so release testing is HPLC and mass, and everything else is on suspicion.

Expensive or labile materials change the economics. [Semaglutide](https://dchemi.com/peptides/semaglutide) and high-strength [NAD+](https://dchemi.com/peptides/nad-plus) kits carry enough value that a full panel is a small percentage of the lot, and a failed assay is expensive enough to justify it. [Glutathione](https://dchemi.com/peptides/glutathione), a hygroscopic tripeptide, justifies water content on every lot because the water figure moves the effective amount.

## A worked annual budget

Take a laboratory that buys forty kits a year across six products, at an average of $400 per kit — about $16,000 of material. A five per cent QC budget is $800.

That buys roughly forty HPLC runs in house if the instrument already exists, or twenty outsourced purity-plus-identity checks. It does not buy a full outsourced panel on every lot.

The allocation that fits: release testing on all forty lots, water content on the eight lots from the newest supplier, a full panel on two lots — the first from each new supplier — and nothing else unless a result looks wrong. That is a defensible programme for $800, and it answers the questions a laboratory actually asks: is this the right molecule, is it clean enough, and is it the amount I paid for.

The budget should be revisited when the supplier base changes, not on a fixed calendar.

## Frequently asked questions

**How much should QC cost as a share of peptide spend?**
For research-grade material, five to ten per cent is a reasonable working range. Above that you are testing for a regulator; below it you are trusting a certificate.

**Which single test gives the most information per dollar?**
RP-HPLC at 214 nm. It catches identity errors, purity loss and most handling damage in one run, and a laboratory that already has an HPLC pays only for column time.

**Can I skip identity testing if purity is high?**
No. A high purity figure for the wrong molecule is entirely possible, and identity is the cheaper of the two tests when outsourced as a single mass confirmation.

**Is third-party testing worth the premium?**
For a dispute, a first lot from a new supplier, or a customer audit, yes. For routine release testing of a known supplier, an in-house method with an in-house standard is usually enough.

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
