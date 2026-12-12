---
title: 'How to Read a Peptide Certificate of Analysis (COA)'
description: 'Field-by-field COA walkthrough: lot ID, RP-HPLC purity, ESI-MS mass, Karl Fischer water and the red flags.'
seoTitle: 'How to Read a Peptide COA — PepPedia'
seoDescription: 'Field-by-field COA walkthrough: lot ID, RP-HPLC purity, ESI-MS mass, Karl Fischer water and the red flags.'
category: analytics
tags: ['COA', 'RP-HPLC', 'ESI-MS', 'QA']
publishedAt: 2026-09-29
updatedAt: 2026-12-12
readingMinutes: 9
featured: true
relatedPeptides: ['bpc-157', 'tirzepatide', 'ghk-cu']
faqs:
  - q: 'Does a COA guarantee the next lot will be identical?'
    a: 'No. A COA is lot-specific by definition. It documents one batch. For a recurring study you should request the certificate for every lot you receive and archive them against your results.'
  - q: 'What is the difference between a product datasheet and a COA?'
    a: 'A datasheet describes the catalogue item in general — sequence, molecular weight, typical purity. A COA reports what was measured on one specific batch, with a lot number, methods and acceptance limits.'
  - q: 'Is a chromatogram image required on the COA?'
    a: 'It is good practice but not mandatory. What matters is the reported purity, the method, the wavelength and the retention time; the trace is supporting evidence that helps you sanity-check the number.'
  - q: 'What should I check first when a COA arrives?'
    a: 'The lot number. If the number on the certificate is not the number printed on the vial and the kit box, nothing else on the page applies to your material. Check that first, then identity, purity, water and salt form.'
  - q: 'Can a COA be issued before the batch is released?'
    a: 'A certificate should be issued after release testing, with a release date. A document dated before the batch was filled, or with no date at all, is a template rather than a record of that lot.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

A certificate of analysis is the only document that connects a number on a marketing page to a physical vial in your hand. Most problems with peptide supply are not "the material was fake" — they are "the certificate did not say what the buyer assumed". This page walks through the sections in the order they usually appear.

## Lot identification

The first block has one job: tie the document to a physical object. If the lot number on the certificate does not appear on the vial and the kit box, nothing else on the page applies to your material, and no amount of purity data repairs that.

- **Product name and short code** — matching the label on the vial.
- **Lot / batch number** — one identifier, printed identically on the vial label, the kit box and the certificate. A common scheme is `VC-2026-BC-01`: supplier prefix, year, product code, batch sequence.
- **Manufacture and release dates** — a certificate without a release date cannot be validated against storage time.
- **Quantity and pack format** — "10 vials × 10 mg", not just "10 mg".

| Field | What it must match | Failure mode |
| --- | --- | --- |
| Product name | Vial label | Certificate for a sibling product |
| Lot number | Vial label and kit box | Certificate reused across lots |
| Fill | Stated mass × vial count | "10 mg" with no unit count |
| Release date | After fill and testing | Undated template |

## Identity: mass spectrometry

Identity is confirmed by ESI-MS, comparing the deconvoluted mass with the theoretical mass of the intended sequence. The certificate should print both numbers with a tolerance, because "identity: confirmed" without masses is an assertion rather than a measurement.

The three checks below catch almost every identity problem: the observed mass against the theoretical, the charge-state envelope for internal consistency, and the theoretical mass recalculated for the modifications the product actually carries.

- **Observed mass vs theoretical mass**, both stated, with a tolerance (typically ±0.5 Da).
- **Charge state envelope** — for larger peptides, the multiply-charged series should be internally consistent.
- **Modifications reflected in the mass** — an acetylated or lipidated peptide has a different theoretical mass; if the certificate quotes the unmodified mass, the modification was not verified.

| Product | Theoretical mass | What the certificate should show |
| --- | ---: | --- |
| [BPC-157](/peptides/bpc-157) | 1419.5 Da | Observed within ~0.5 Da |
| [GHK-Cu](/peptides/ghk-cu) | 403.93 Da | Mass includes the copper atom |
| [Tirzepatide](/peptides/tirzepatide) | 4813 Da | Modification reflected in the mass |

## Purity: reversed-phase HPLC

The purity figure normally comes from RP-HPLC with UV detection, reported as area percentage. Four details determine whether the number is meaningful, and all four should appear next to the number rather than in a separate document.

| Detail | Why it matters |
| --- | --- |
| Wavelength (214 nm vs 280 nm) | 214 nm detects the peptide backbone and shows more impurities; 280 nm only sees aromatic residues |
| Gradient and column | Shallow gradients resolve closely-eluting impurities that fast gradients merge into one peak |
| Integration threshold | Very small peaks can be excluded from area normalisation, inflating the result |
| Retention time | Confirms the main peak is where the method expects it |

Two suppliers can both report "99.2 %" from methods that would give 96 % and 99.2 % on the same sample. Asking for the method is not pedantry; it is the difference between comparable and incomparable numbers.

## Appearance and solubility

Appearance is a cheap early-warning test. A lyophilised peptide should be described as a white to off-white cake or powder, and a copper peptide as blue to blue-green. Discolouration, shrinkage or a melted appearance suggests moisture ingress or a failed lyophilisation cycle.

Solubility in a stated solvent is also worth recording, because it is the first thing your lab will notice. A certificate that says "soluble in water" without specifying the concentration is describing a category rather than a product.

## Water content

Residual moisture is measured by **Karl Fischer titration**. Typical acceptance is ≤5 % for lyophilised powder. Moisture matters for two reasons: it dilutes the peptide mass you are weighing, and it accelerates deamidation and aggregation during storage.

| Water result | Reading |
| --- | --- |
| ≤ 3 % | Well dried, typical of a good lot |
| 3–5 % | Within the usual specification |
| 5–8 % | At or beyond the limit; check storage history |
| Not reported | Mass balance cannot be closed |

## Endotoxin (where applicable)

Bacterial endotoxin is measured by **LAL assay**, usually reported in EU/mg. For cell-culture work this is often the specification that decides whether a lot is usable, and it is frequently missing from cheap certificates.

A certificate that says "endotoxin: pass" without a value is not useful for a cell-based assay, because "pass" refers to a limit the buyer cannot see. Ask for the number and the limit it was tested against.

## Salt form and counter-ion

Acetate, TFA and other counter-ions change the mass, the pH after reconstitution, and the behaviour of the peptide in cell culture. The certificate should state the salt form explicitly — and, for TFA, note that residual TFA can be undesirable in sensitive assays.

Salt form is also the field most often missing from a quotation, which makes a per-milligram price comparison meaningless until it is resolved.

## Authorisation

A released certificate carries a reviewer name or initials, a release date and a statement of the storage condition the release applies to. An unsigned PDF with no date is a template, not a record.

That signature is not decoration: it is the point at which a named person accepted the batch against the specification, which is exactly what an institutional reviewer will look for.

## Red flags worth escalating

Five patterns account for most of the certificates that should not have been accepted. None of them necessarily mean the material is bad — all of them mean you cannot tell, which is the same problem from a documentation standpoint.

1. Purity quoted to two decimals with no method, column or wavelength.
2. The same certificate PDF reused across different lot numbers.
3. Identity "confirmed" without observed and theoretical masses.
4. No water content and no salt form.
5. Sequenced but unreadable lot numbers (handwriting, stickers, "N/A").

If two or more appear in the same document, ask for the raw chromatogram and the mass spectrum for the lot before accepting shipment.

## Reading a certificate against the specification sheet

Two documents arrive with a good lot: the specification sheet, which says what the product is released against, and the certificate, which says what this batch measured. Reading them together is faster than reading either alone, because the comparison shows which fields are controlled and which are merely reported.

| Specification sheet | Certificate | What to check |
| --- | --- | --- |
| Purity limit ≥ 99.0 % | Measured 99.2 % | Measured value is above the limit |
| Water ≤ 5.0 % | Measured 3.1 % | Within the limit |
| Appearance: white powder | White powder | Matches |
| Identity: theoretical 1419.5 Da | Observed 1419.4 Da | Within tolerance |

If a field appears on the certificate but not on the specification sheet, it is informational rather than a release criterion. That distinction matters when a result is close to the limit: a number without a stated limit cannot fail.

A specification sheet without a certificate describes what should have been measured; a certificate without a specification sheet describes measurements with no stated limits. Neither is sufficient alone.

> PepPedia articles describe analytical and procurement practice only. Products are supplied for research, laboratory and analytical use; not for human or veterinary use.
