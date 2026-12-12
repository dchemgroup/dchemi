---
title: "Data Integrity in a Small Peptide QC Lab: What to Record and Why"
description: "The records that make a peptide result defensible: raw data, audit trail, integration settings, attribution."
seoTitle: "Data Integrity in Peptide QC"
seoDescription: "The records that make a peptide result defensible: raw data, audit trail, integration settings, attribution."
category: analytics
tags: ["data integrity", "audit trail", "ALCOA", "raw data", "records"]
publishedAt: 2026-12-11
readingMinutes: 8
featured: false
relatedPeptides: ["bpc-157", "semaglutide", "tirzepatide", "nad-plus"]
faqs:
  - q: "Does a small lab need an electronic audit trail?"
    a: "If the instrument produces one, keep it enabled. If it does not, a bound notebook plus timestamped raw files gives most of the same protection."
  - q: "What are the ALCOA principles?"
    a: "Attributable, legible, contemporaneous, original, accurate. Each one maps to a practical habit: sign your work, write clearly, record at the time, keep the raw file, do not transcribe from memory."
  - q: "Can I delete a failed chromatogram?"
    a: "No. Failed runs are part of the record. Keep them, annotate why they were rejected, and link them to the investigation."
  - q: "How long should raw data be kept?"
    a: "As long as the results they support. For research data, five years is a working default; for anything published or supplied to a customer, longer."
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

Data integrity sounds like a regulatory topic and is really a practical one: can you show, six months from now, that the number you reported came from the sample you say it came from, analysed the way you say it was? If the answer depends on memory, the data are not defensible.

This article sets out what a small peptide QC laboratory needs to record, how to keep it with the minimum of bureaucracy, and the three habits that prevent most integrity problems.

## The five attributes, in practice

The ALCOA framework is usually presented as a compliance requirement. It is more useful as a checklist of habits.

| Attribute | Meaning | Practical habit |
|---|---|---|
| Attributable | Someone owns the record | Sign and date every page |
| Legible | Readable later | Write in pen, not pencil |
| Contemporaneous | Recorded at the time | Write during the run, not after |
| Original | The first record | Keep the instrument file, not a transcription |
| Accurate | Reflects what happened | Correct with a strike-through and initials, never overwrite |

None of these requires software. They require a bench notebook and the discipline to use it while the work is happening.

## What to keep per analysis

| Record | Where it lives | Why |
|---|---|---|
| Method version | LIMS or notebook | Determines comparability |
| Instrument file | Instrument PC, backed up | The original data |
| Integration parameters | Method file | Changes here change results |
| Sample weights | Notebook | The arithmetic starts here |
| Standard assignment | Standard log | Anchors the response |
| Analyst and date | Every record | Attribution |

The integration parameters are the field most often lost and most often changed. A purity figure integrated with a different baseline is a different number, and without the parameters nobody can tell.

## The audit trail question

Modern chromatography software produces an audit trail that records who changed what and when. Three practical rules apply.

1. **Leave it on.** Disabling it is indefensible if the data are ever questioned.
2. **Review it before release.** A two-minute check of the trail catches accidental method edits.
3. **Back it up with the data.** An audit trail that lives only on the instrument PC is not a record.

If the software has no audit trail, the fallback is a manual log of method changes with times, names and reasons.

## Common integrity failures and their fixes

| Failure | How it happens | Fix |
|---|---|---|
| Overwritten values | Correcting a number by typing over it | Strike through, initial, date |
| Backdated records | Writing up a week of work on Friday | Record at the time; if late, mark the actual record date |
| Deleted failed runs | Cleaning up before a review | Keep and annotate |
| Unattributed files | Shared instrument login | Individual logins or a sign-out log |
| Transcribed results | Copying from screen to notebook | Attach the printout or export the file |

Each of these is a habit rather than a system, which is why they are cheap to fix and easy to drift back into.

## Backups that survive

An instrument PC that fails takes the raw data with it. A simple backup rule prevents most losses.

| Data | Backup | Frequency |
|---|---|---|
| Instrument files | Network folder or external drive | Weekly |
| Method files | Same | On change |
| Notebook | Photograph the pages | Monthly |
| Standards log | Spreadsheet copy | Monthly |

The photograph of the notebook sounds crude and works: a timestamped image is a legible backup that survives a spill.

## What a reviewer will ask

Three questions come up in any audit, internal or external.

**Show me the raw data for this result.** If the answer is a transcription, the review is over.

**Show me the method used.** If two method versions exist and the version is not recorded, comparability is lost.

**Show me what changed in the integration.** Without an audit trail or a parameter record, the answer is memory.

A laboratory that can answer all three in five minutes has data integrity in practice, whatever its paperwork says.

## Products where the record matters most

High-value materials justify the extra discipline. [Semaglutide](https://dchemi.com/peptides/semaglutide) and [Tirzepatide](https://dchemi.com/peptides/tirzepatide) are analysed with methods sensitive to integration, and a purity figure can move by a percentage point on baseline settings alone.

Hygroscopic materials need the weighing record more than the chromatogram. [NAD+](https://dchemi.com/peptides/nad-plus) gains weight on the balance within minutes; the recorded mass and the time it was taken are part of the result.

For a robust peptide such as [BPC-157](https://dchemi.com/peptides/bpc-157), the chromatogram is stable and the record is simple. That simplicity is why it is a good product on which to establish the habit.

## When the record is already incomplete

Most laboratories discover data integrity when they need a record that does not exist. The useful response is not to reconstruct it, which is worse than the gap, but to document the gap and fix the process.

| Situation | Acceptable response |
|---|---|
| A chromatogram was deleted | Record that it existed and why it was removed, if known; do not recreate it |
| A notebook page is missing | Note the gap in the next entry with the date range affected |
| A method version is unknown | State the uncertainty; re-run a standard to confirm current performance |
| An analyst is unidentified | Note the likely operator and the basis for that conclusion |

The principle is that an acknowledged gap is a record, and a reconstructed one is a fabrication. Reviewers accept the first and do not accept the second.

The follow-on action is procedural: individual logins, a method change log, and a monthly backup that a second person checks. None of these is expensive, and together they prevent the next gap.

## A minimum standard for a small laboratory

Not every laboratory needs a validated electronic system. Every laboratory needs four things.

One: a notebook with numbered pages, written in pen, dated. Two: instrument files kept unedited with the method that generated them. Three: a standard log with assignments and dates. Four: a backup that a second person has seen.

That is the whole minimum. It costs a notebook, a folder and ten minutes a week, and it answers the three audit questions described above. Larger systems add convenience and control, not a different principle.

## The cost of getting it right

The bureaucratic reading of data integrity is a system purchase. The practical reading is four habits: sign your work, record at the time, keep the original file, and back it up where a colleague can find it.

A laboratory that does those four things will pass most reviews without a software project, and will be able to answer the question that matters: what exactly did we measure, on which sample, with which method. Everything else is documentation of that answer.

## Frequently asked questions

**Does a small lab need an electronic audit trail?**
If the instrument produces one, keep it enabled. If it does not, a bound notebook plus timestamped raw files gives most of the same protection.

**What are the ALCOA principles?**
Attributable, legible, contemporaneous, original, accurate. Each one maps to a practical habit: sign your work, write clearly, record at the time, keep the raw file, do not transcribe from memory.

**Can I delete a failed chromatogram?**
No. Failed runs are part of the record. Keep them, annotate why they were rejected, and link them to the investigation.

**How long should raw data be kept?**
As long as the results they support. For research data, five years is a working default; for anything published or supplied to a customer, longer.

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
