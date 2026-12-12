---
title: "Incoming QC for Research Peptide Lots: A Lab Protocol"
description: "How to run incoming QC on peptide lots: RP-HPLC at 214 nm, ESI-MS identity, water content and pass/fail criteria."
seoTitle: "Incoming QC for Research Peptide Lots"
seoDescription: "How to run incoming QC on peptide lots: RP-HPLC at 214 nm, ESI-MS identity, water content and pass/fail criteria."
category: analytics
tags: ["incoming QC", "RP-HPLC", "ESI-MS", "Karl Fischer", "lot release"]
publishedAt: 2026-12-09
readingMinutes: 9
featured: false
relatedPeptides: ["bpc-157", "semaglutide", "tirzepatide", "ghk-cu"]
faqs:
  - q: "Do I need a mass spectrometer to run incoming QC?"
    a: "Not necessarily. A mass confirmation can be outsourced per lot while HPLC and water content are run in house. If you outsource, keep the raw spectra rather than a one-line certificate, because the observed m/z is what proves identity."
  - q: "What purity should I require for a research peptide?"
    a: "For most synthetic peptides, 95% by area at 214 nm is a reasonable floor and 98% is common for catalogue grade. The number is only meaningful with the method attached: column, gradient, wavelength and injection load."
  - q: "How many vials should be sampled from a kit?"
    a: "A kit of ten vials is normally treated as one lot. Sample one vial for full testing and retain a second for repeat analysis. If the kit is blended from more than one lot, test one vial per lot."
  - q: "What if the delivered mass is lower than the label?"
    a: "Weigh the vial, subtract the tare, then correct for water and counter-ion content. A 5-10% shortfall is usually explained by water; a shortfall beyond that is a specification question for the supplier."
  - q: "Can I release a lot on the supplier COA alone?"
    a: "For non-critical work, sometimes. For anything that will generate data you intend to publish or defend, run at least an identity check and a purity check locally. The supplier certificate documents their batch, not your vial."
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
---

Incoming quality control is the step most laboratories skip, and it is the cheapest insurance in the whole workflow. A supplier certificate describes the batch the supplier tested. It does not prove that the vial in your freezer contains that batch, that it survived transit, or that the material behaves the same way in your assay buffer.

This protocol covers what a small laboratory can realistically run without a dedicated QC department: a reverse-phase HPLC check at 214 nm, a mass confirmation, a water determination, and a small set of acceptance criteria that turn three numbers into a release decision. It assumes 1–20 vials per delivery, not a production scale.

## What incoming QC has to prove

Incoming QC answers three questions: is this the molecule on the label, is it pure enough for the intended assay, and is the amount in the vial what was paid for. Everything else — sterility, endotoxin, residual solvents — is either a supplier specification or a separate test with its own cost.

That framing keeps the protocol small. Identity, purity and quantity can be established with an HPLC, a mass spectrometer (in-house or outsourced), a moisture balance or Karl Fischer titrator, and an analytical balance. The rest is documentation discipline.

## RP-HPLC: the primary check

Run every lot at 214 nm on a C18 column with a trifluoroacetic acid gradient, and report the main-peak area percentage together with the method conditions. The wavelength matters: most peptides have no useful absorbance at 280 nm, so a 280 nm method can look clean simply because it cannot see the peptide.

A practical starting method for a 1–3 kDa peptide: 150 × 4.6 mm C18, 5 µm; mobile phase A 0.1% TFA in water, B 0.1% TFA in acetonitrile; 5→60% B over 30 minutes; 1.0 mL/min; 214 nm; 20 µL injection at 1 mg/mL. Adjust the gradient window to the peptide's retention, but keep the shallow slope — deletion sequences elute close to the parent.

| Parameter | Typical acceptance | Why it matters |
|---|---|---|
| Main peak area (214 nm) | ≥95% (≥98% catalogue grade) | Impurity load that co-elutes with the product |
| Largest single impurity | ≤2.0% | A single 5% impurity is a process problem, not noise |
| Retention time vs standard | ±0.2 min | Confirms the peak is the expected molecule |
| Peak symmetry | 0.8–1.8 | Tailing suggests column overload or a second species |
| Mass confirmation | Within 0.1% of calculated | Sequence and salt identity |

Two practical notes. First, run a blank injection after a high-concentration standard; small peptides carry over. Second, do not integrate the solvent front — a purity figure that includes the injection peak is not a purity figure.

## Mass confirmation

The observed mass is the only direct evidence of sequence and counter-ion. For a peptide of 1,400 Da, [M+H]+ appears near m/z 1,401 and the sodium adduct near 1,423; both should be present and separated by about 22 units. For larger peptides, deconvolute the charge envelope rather than reading the tallest peak.

Compare the observed mass with the calculated value for the stated salt form, not the free base. A 2 Da offset commonly means a disulfide or an incomplete deprotection; a 17 Da offset usually means N-terminal pyroglutamate; a 16 Da offset means oxidation. These are diagnosable, which is why a single "MS consistent" line on a certificate is weak evidence.

## Water content and net mass

Weigh the vial, subtract the tare recorded at packing, and you have gross powder mass. Correct it for water (Karl Fischer, or a halogen moisture balance if KF is unavailable) and for counter-ion content. The remainder is net peptide.

For a hygroscopic tripeptide, water of 5–10% is routine and is not a defect. For a 5 mg label claim, 8% water means 4.6 mg of peptide, which changes the molarity of every solution made from that vial. Record the corrected value in the lot file and use it for solution calculations rather than the label figure.

## Sampling and documentation

Handle a ten-vial kit as one lot unless the supplier states otherwise. Test one vial fully, retain a second sealed vial for repeat analysis, and photograph the vials and labels on receipt. Record: lot number, date received, appearance, gross mass, HPLC result, mass result, water result and the release decision.

If the supplier's certificate and your result disagree, the disagreement itself is data. Re-run before escalating: a fresh column, a fresh mobile phase and a known standard will separate an analytical problem from a material problem. Only then is it a supplier conversation — the process for that is set out in [When a Peptide Lot Fails](https://dchemi.com/peppedia/peptidelotdeviationclaims).

## A three-way release decision

| Outcome | Criteria | Action |
|---|---|---|
| Release | Identity confirmed, purity ≥ limit, mass within 5% | Use; file the record |
| Conditional | Purity within 2 points of limit, or mass 5–10% low | Use for non-critical work; note the caveat; request a replacement quote |
| Reject | Identity mismatch, purity >2 points below limit, mass >10% low | Quarantine; do not open further vials; raise a deviation |

The conditional band exists because most real lots land there. A binary pass/fail rule pushes people to release marginal material quietly, which is worse than a documented conditional release.

## Applying the protocol to common products

The same three tests cover most of the catalogue, but the expected values differ by molecule. A 1.4 kDa peptide such as [BPC-157](https://dchemi.com/peptides/bpc-157) gives a clean single-charge mass and a narrow HPLC peak; a 4.1 kDa peptide gives a charge envelope that must be deconvoluted, and the integration window has to be wider. The table below shows what to expect for four representative products.

| Product | Nominal mass | HPLC note | Mass note |
|---|---|---|---|
| [BPC-157](https://dchemi.com/peptides/bpc-157) | 1,419 Da | Sharp peak; watch for des-Gly | [M+2H]2+ dominates; deconvolute |
| [Semaglutide](https://dchemi.com/peptides/semaglutide) | 4,114 Da | Broad peak, lipophilic tail | Multiple charges; check adducts |
| [Tirzepatide](https://dchemi.com/peptides/tirzepatide) | 4,814 Da | Late elution; long gradient | Deconvolute; confirm no truncation |
| [GHK-Cu](https://dchemi.com/peptides/ghk-cu) | 403 Da (complex) | Blue colour; copper peak | Copper content by ICP if available |

For the copper complex, purity by HPLC is only half the identity question: the metal-to-peptide ratio has to be confirmed separately, which is a different test from anything described above.

## Choosing which lots to test in full

Not every delivery needs the full panel. Test identity and purity on every lot; test water and full mass reconciliation on the first lot from a new supplier, on any lot that looks different on arrival, and on lots where the gross mass looks low. That rule keeps the workload proportional to the risk. The sampling logic is developed further in [How Many Vials Should You Test From a Lot?](https://dchemi.com/peppedia/peptidelotsamplingplans).

## Frequently asked questions

**Do I need a mass spectrometer to run incoming QC?**
Not necessarily. A mass confirmation can be outsourced per lot while HPLC and water content are run in house. If you outsource, keep the raw spectra rather than a one-line certificate, because the observed m/z is what proves identity.

**What purity should I require for a research peptide?**
For most synthetic peptides, 95% by area at 214 nm is a reasonable floor and 98% is common for catalogue grade. The number is only meaningful with the method attached: column, gradient, wavelength and injection load.

**How many vials should be sampled from a kit?**
A kit of ten vials is normally treated as one lot. Sample one vial for full testing and retain a second for repeat analysis. If the kit is blended from more than one lot, test one vial per lot.

**What if the delivered mass is lower than the label?**
Weigh the vial, subtract the tare, then correct for water and counter-ion content. A 5–10% shortfall is usually explained by water; a shortfall beyond that is a specification question for the supplier.

**Can I release a lot on the supplier COA alone?**
For non-critical work, sometimes. For anything that will generate data you intend to publish or defend, run at least an identity check and a purity check locally. The supplier certificate documents their batch, not your vial.

## What this protocol does not cover

It does not cover endotoxin, sterility or residual solvents. Those require separate methods and separate budgets, and for most in vitro work they are supplier specifications rather than in-house tests. If the material will contact cells, add a limulus amebocyte lysate result to the release criteria and make it a hard gate, not a nice-to-have.

It also does not replace the supplier's certificate — it complements it. The certificate tells you what the manufacturer measured on their batch; your incoming QC tells you what is in your freezer. When the two agree, you have a traceable chain. When they disagree, you have a question worth asking before the experiment, not after.

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
