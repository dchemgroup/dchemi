---
title: 'Dual Sourcing a Peptide: Second-Source Strategy'
description: 'Dual sourcing peptides: when to qualify a second supplier, how to split volume, and how to bridge lots.'
seoTitle: 'Dual Sourcing Peptides: A Second-Source Strategy | DCHEMI Peppedia'
seoDescription: 'Dual sourcing peptides: when to qualify a second supplier, how to split volume, and how to bridge lots.'
category: sourcing
tags: ['dual sourcing', 'second source', 'risk', 'allocation', 'qualification']
publishedAt: 2026-12-07
updatedAt: 2026-12-12
readingMinutes: 9
relatedPeptides: ['bpc-157', 'semaglutide', 'tirzepatide', 'mots-c']
faqs:
  - q: 'When should a laboratory qualify a second peptide supplier?'
    a: 'When the compound is used continuously and a gap in supply would stop work, or when the current source has shown a quality or timing problem. For one-off or exploratory work, a second source adds cost without adding resilience.'
  - q: 'How much volume should go to the second source?'
    a: 'Enough to keep it active and to prove its process, typically twenty to thirty percent. A second source that receives one order a year is not a qualified source, it is a name on a list.'
  - q: 'Can two suppliers be compared directly?'
    a: 'Only on the same assay, the same method and the same time point. Otherwise the comparison measures the method, not the supplier.'
  - q: 'Does dual sourcing reduce quality risk?'
    a: 'It reduces supply risk and can increase quality risk, because two processes mean two sets of variability. The mitigation is a documented bridging test on each lot, not an assumption of equivalence.'
  - q: 'What is the cheapest way to keep a second source warm?'
    a: 'One small order per quarter of the compound with the highest consumption, tested in-house and recorded. That keeps the account active and the documentation current.'
  - q: 'Should results from two sources be pooled in one dataset?'
    a: 'Only if a bridging study has shown the lots behave equivalently in your assay. Without that, pooling introduces a variance term you cannot attribute, and the source of every outlier becomes a guess.'
references:
  - text: "ISO 9001:2015, Quality management systems — Requirements"
    url: "https://www.iso.org/standard/62085.html"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

Single sourcing is efficient until the day it is not. A supplier that stops shipping, changes a purification method or fails a lot can halt a study with no warning. Dual sourcing is the insurance, and like insurance it costs something every year whether or not it is used.

## When does a second source earn its cost?

A second source is worth qualifying when the compound is used continuously and a gap would stop work, or when the incumbent has already shown a quality or delivery problem. For exploratory work, the qualification cost usually exceeds the risk it mitigates.

**Direct answer.** When the compound is used continuously, when a supply gap would stop work, and when the value at risk exceeds the cost of qualifying and maintaining the alternative.

| Situation | Single source | Dual source |
| --- | --- | --- |
| Exploratory screening, one lot | Adequate | Unnecessary |
| Continuous assay running weekly | Fragile | Worth it |
| Compound in a publication pipeline | Fragile | Worth it |
| Supplier with a quality history | Acceptable | Optional |
| Supplier with a delivery history | Fragile | Worth it |

The trigger is usually an event: a late shipment, a failed lot, or a price move. By then the second source is being qualified under pressure, which is the worst time to do it.

## How is a second source qualified?

Qualification is the same process the first source went through, compressed: documents, a small order, an identity and purity check, then a functional bridge in your own assay. The bridge is what separates a qualified source from one that merely has a price.

**Direct answer.** The same way the first one was: documentation review, a test lot, and a bridging comparison in your own assay. The bridging comparison is what distinguishes a qualified source from an approved one.

A qualification sequence that holds:

1. Documentation review: certificate structure, retention policy, change control.
2. Sample or small order of the compound in question.
3. Identity and purity check against the incumbent's method.
4. Bridging test in your own assay at two or three concentrations.
5. Commercial check: lead time, terms, MOQ.
6. Written record of the decision and its date.

The first-source audit is covered in [Supplier Qualification](/peppedia/supplierqualificationpeptidecdmo); the bridging assay is the part that most programmes skip.

## What does qualification actually cost?

The cost is mostly laboratory time, not material. A single kit of the compound plus two days of assay work is a realistic budget for one compound, and that figure should be compared against the cost of a stopped study rather than against the invoice.

| Cost line | Typical size | Notes |
| --- | --- | --- |
| Test kit | One kit | [BPC-157](/peptides/bpc-157) 5 mg kit is $35.52 |
| Identity and purity check | Half a day | In-house HPLC or outsourced |
| Bridging assay | One to two days | Three concentrations, triplicate |
| Documentation and review | Half a day | Record and sign-off |

For a compound consumed at four kits a quarter, the qualification is roughly one quarter's material plus three days of work — cheap against a two-week study delay.

## How should volume be split?

The split exists to keep both sources current, not to optimise price. The incumbent keeps the majority, and the second source receives enough to remain an active account with recent data and a known lead time.

**Direct answer.** Keep the incumbent at the majority and give the second source enough to stay active and current, usually twenty to thirty percent. The exact split matters less than keeping both lots in rotation.

Rotation matters because a source that ships twice a year has no recent data. A quarterly order keeps the account open, the specification current and the lead time known.

| Quarterly consumption | Second-source share | Order pattern |
| ---: | ---: | --- |
| 4 kits | 25 % | 1 kit per quarter |
| 10 kits | 20–30 % | 2–3 kits per quarter |
| 40 kits | 20 % | 8 kits per quarter |

## What does dual sourcing do to quality risk?

Dual sourcing trades supply risk for quality risk, and the trade should be deliberate. Two processes mean two impurity profiles, two fill-weight behaviours and two counter-ion ratios, so the two sources are not interchangeable even when both meet the same specification.

**Direct answer.** It increases it. Two processes mean two impurity profiles, two fill-weight behaviours and two sets of counter-ion ratios. The benefit is supply resilience, purchased at the cost of added variability.

The mitigation is documentary:

- Separate lot files per source, never merged.
- Bridging test on every lot from the second source for the first year.
- A note on the worksheet recording which source supplied the lot.
- A stated policy on whether results from the two sources are pooled.

Pooling data from two sources without a bridging test is how a study acquires an unexplained variance term.

## How should the two sources be compared?

A comparison is only a comparison when the method, the assay and the time point match. Otherwise the difference you measure is the analyst, the plate or the day, and the supplier conclusion is unsupported.

**Direct answer.** On the same method, the same assay and the same time point, with the lot numbers recorded. Anything else measures the analyst, not the supplier.

| Metric | Measurement | Why it matters |
| --- | --- | --- |
| Purity | Same HPLC method, same wavelength | Comparable only if the method matches |
| Peptide content | Elemental nitrogen or stated method | Drives mass-to-mole conversion |
| Water | Karl Fischer | Drives storage behaviour |
| Counter-ion | Ion chromatography | Explains content differences |
| Assay response | Same plate, same day | The only functional comparison |

A supplier comparison published without the method attached is a preference, not a measurement.

## What should be written into the arrangement?

The arrangement needs three things beyond price: how volume is allocated, what notice a supplier must give before changing a process, and how the second source scales up if the first fails. A second source that cannot scale is a name on a list rather than a contingency.

**Direct answer.** The allocation, the notification obligation, and the exit. A second source that cannot be scaled up when the first fails is not a contingency plan.

1. Volume allocation, reviewed annually.
2. Lead time commitment and what happens when it is missed.
3. Change notification before a process or salt-form change.
4. Retention sample period.
5. Pricing for a rapid scale-up, agreed in advance.
6. Documentation format, so the two files are comparable.

| Clause | Why it matters in practice |
| --- | --- |
| Allocation | Prevents the second source becoming dormant |
| Change notice | A salt or process change can invalidate a bridge |
| Scale-up price | Removes the leverage problem at the worst moment |
| Retention period | Makes a later dispute resolvable |

## Related reading

- [Supplier Qualification](/peppedia/supplierqualificationpeptidecdmo) — the audit behind the decision.
- [When a Peptide Lot Fails](/peppedia/peptidelotdeviationclaims) — the event that usually triggers dual sourcing.
- [Bridging a New Lot](/peppedia/peptidelotbridgingassays) — the test that makes two sources comparable.

The same logic applies to blends and ancillary reagents: a second source for a blend needs a per-component comparison, not a total-mass comparison, because two suppliers can match the total and differ in the ratio. For a fixed-composition blend such as GLOW or KLOW, the ratio check is the qualification.

*All products are supplied for laboratory research use only and are not for human or veterinary diagnostic or therapeutic use.*
