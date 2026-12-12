---
title: 'Normalising Peptide Quotes: Price per Milligram'
description: 'Two suppliers quoting the same peptide rarely mean the same thing. The only comparable figure is cost per milligram of net peptide, after strength, salt form, water content and freight are aligned.'
seoTitle: 'Peptide Quotes: Price per Milligram — PepPedia'
seoDescription: 'Why $/kit cannot be compared across strengths, how salt form and water content distort $/mg, and the tier-break arithmetic that decides a bulk order.'
category: sourcing
tags: ['pricing', 'cost per mg', 'tier pricing', 'procurement', 'kit']
publishedAt: 2026-12-04
readingMinutes: 7
relatedPeptides: ['semaglutide', 'bpc-157', 'ipamorelin', 'nad-plus', 'ghk-cu']
faqs:
  - q: 'Why is a price per kit not comparable between suppliers?'
    a: 'Because the kit is a container, not a quantity. It holds ten vials, but the strength, the salt form and the water content determine how much peptide those vials contain. Two identical-looking kits can differ by a third in net peptide.'
  - q: 'How do I calculate price per milligram?'
    a: 'Divide the kit price by the total peptide mass in the kit: vials per kit multiplied by milligrams per vial, then adjusted for salt and water content. A 2 mg kit of ten vials holds 20 mg before correction.'
  - q: 'Do larger strengths always cost less per milligram?'
    a: 'Almost always, and often by a wide margin, because packaging and handling are a fixed cost per vial. The trade-off is that a larger vial opened repeatedly carries more handling risk.'
  - q: 'When does a bulk order actually save money?'
    a: 'When the tier discount exceeds the storage and handling cost of holding the stock. The 10–49 and 50+ bands are typically worth several percent, which is easy to lose again on a lot that degrades in storage.'
references:
  - text: "ISO 9001:2015, Quality management systems — Requirements"
    url: "https://www.iso.org/standard/62085.html"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Two quotations for "5 mg BPC-157" can differ by 30% and still both be honest, because the kit is a container rather than a quantity. The only figure that survives comparison is **cost per milligram of net peptide**, and reaching it takes three adjustments: strength, salt and water, and landed cost.

## The kit is not a unit of quantity

Every catalogue kit holds **ten vials**. What those vials contain depends on the strength:

| Product | Strength | Kit price (1–9 kits) | Peptide per kit | Cost per mg |
| --- | --- | --- | --- | --- |
| BPC-157 | 2 mg | $27.08 | 20 mg | ≈ $1.35 |
| BPC-157 | 10 mg | $50.14 | 100 mg | ≈ $0.50 |
| Semaglutide | 2 mg | $25.06 | 20 mg | ≈ $1.25 |
| Semaglutide | 10 mg | $47.36 | 100 mg | ≈ $0.47 |
| Ipamorelin | 10 mg | $56.40 | 100 mg | ≈ $0.56 |

The 2 mg kit and the 10 mg kit are the same box, the same number of vials, the same shipping cost — and a **2.7× difference in cost per milligram**. A buyer comparing kits compares packaging.

## Adjustment one: strength

The calculation is one line:

```
cost per mg = kit price ÷ (vials per kit × mg per vial)
```

Do this for every line in a quotation before reading the total. A quotation that looks cheaper per kit is frequently more expensive per milligram, and the ranking often flips once strength is normalised.

## Adjustment two: salt form and water

The first calculation uses the **nominal** weight on the label. The peptide actually in the vial is less than that, by the counter-ion and the residual water.

- An acetate salt carries roughly 59 g/mol of counter-ion per charge; a trifluoroacetate salt roughly 113 g/mol. For a peptide with several basic residues the difference is material.
- Lyophilised powder holds 2–5% water routinely. At 5% water, 100 mg of powder contains 95 mg of solids before the counter-ion is even considered.
- A conservative correction of 10–15% for a typical acetate salt with normal water content is realistic; the certificate, not the label, supplies the real number.

If two suppliers quote the same nominal strength but different salt forms, the corrected cost per milligram can move by more than the tier discount. Normalise before you negotiate.

## Adjustment three: landed cost

Freight, duty and clearance belong in the comparison. Under **DDP** they are already inside the invoiced price; under **EXW** they are not, and a cheap ex-works quote can become the most expensive landed one. Add freight and duty, then divide by the corrected milligram figure.

```
landed cost per mg = (goods + freight + duty) ÷ net peptide mass
```

For small orders the freight term dominates: a 1 kg air shipment spread across two kits can double the effective cost per milligram, while the same shipment spread across twenty kits barely moves it. This is the real argument for consolidating an order, not the tier discount.

## The tier breaks

Catalogue pricing runs in three bands — **1–9, 10–49, 50+ kits** — and the discount is progressive but modest:

| Product | 1–9 kits | 10–49 kits | 50+ kits | Step from band 1 to 3 |
| --- | --- | --- | --- | --- |
| Semaglutide 2 mg | $25.06 | $23.06 | $21.30 | ≈ 15% |
| BPC-157 2 mg | $27.08 | $24.92 | $23.02 | ≈ 15% |
| NAD+ 100 mg | $28.56 | $26.28 | $24.28 | ≈ 15% |

Fifteen percent is real money, but it is smaller than the strength effect (2.7×) and smaller than the error from comparing an acetate salt against a TFA salt. **Order of operations: first normalise strength, then salt, then apply the tier.** Negotiating tier before normalising is negotiating the wrong number.

## What bulk actually costs

Holding stock has a price that does not appear on the invoice:

- **Storage** — a freezer at −20 °C, monitored, with desiccant.
- **Handling risk** — every re-opening of a large vial adds moisture.
- **Obsolescence** — a lot bought at a 15% discount and used over two years may cost more in degraded material than the discount saved.

The break-even is straightforward: if the material will be consumed within the certificate's retest window and storage is controlled, take the tier. If not, the discount is financing a loss.

## A comparison sheet that works

Before accepting a quotation, fill one row per supplier:

1. **Product and CAS** — the same molecule, not just the same name
2. **Strength and vials per kit** — nominal milligrams per kit
3. **Salt form and acetate content** — percentage from the certificate
4. **Water content** — percentage from the certificate
5. **Corrected net peptide per kit** — nominal minus salt and water
6. **Kit price at your band** — 1–9, 10–49 or 50+
7. **Freight and duty to your door** — or "included" if DDP
8. **Landed cost per mg** — the only number worth ranking

Sorted by row eight, quotations that looked far apart usually converge — and the ones that do not are either a different molecule or a different salt.

For the purity and content distinction behind rows three and four, see [Purity vs Content](/peppedia/purityvscontent). For the questions to put to a supplier before ordering, see the [B2B peptide RFQ checklist](/peppedia/rfqchecklist). For the shipping terms that decide whether freight belongs in the comparison, see [Shipping and Receiving Research Peptides](/peppedia/peptideshippingcoldchain).

> Commercial and analytical discussion only. All products are supplied for research, laboratory and analytical use; not for human or veterinary use. Strengths, prices and tier bands shown on this site reflect our catalogue at the time of writing — confirm them against the lot certificate of analysis and the signed quotation before purchase.
