---
title: 'Reading Peptide Sequences: One-Letter Codes, Salts and Aliases'
description: 'Decode a peptide sequence line: one-letter codes, acetylation, amidation, D-residues, salts and aliases.'
seoTitle: 'Reading Peptide Sequences — PepPedia'
seoDescription: 'Decode a peptide sequence line: one-letter codes, acetylation, amidation, D-residues, salts and aliases.'
category: chemistry
tags: ['sequence', 'nomenclature', 'modifications', 'aliases']
publishedAt: 2026-08-25
updatedAt: 2026-12-12
readingMinutes: 8
relatedPeptides: ['bpc-157', 'tb-500-thymosin-beta-4-fragment', 'cjc-1295-without-dac', 'cjc-1295-with-dac']
faqs:
  - q: 'What does a trailing “-NH2” mean in a peptide name?'
    a: 'It indicates C-terminal amidation: the free carboxylic acid is replaced by an amide. This removes a negative charge, changes the molecular mass, and often improves stability against carboxypeptidases.'
  - q: 'Why do two products with the same sequence have different names?'
    a: 'Because they differ in modification, salt form or formulation rather than sequence. Brand names often encode a delivery or half-life modification that the sequence line does not show.'
  - q: 'Are one-letter and three-letter codes always interchangeable?'
    a: 'For standard residues, yes. Ambiguities appear with non-standard residues and modifications, which is why certificates usually include both the sequence and the calculated mass.'
  - q: 'How do I sanity-check a sequence against its reported molecular weight?'
    a: 'Add the residue masses (roughly 110 Da average per residue), subtract 18.02 Da for the peptide bond formed at each junction, then add or subtract the modifications listed. A reported mass that differs by more than about 1 Da from the arithmetic deserves an explanation.'
  - q: 'Does the salt form change the sequence?'
    a: 'No. The sequence is the same; the counter-ion changes the mass, the pH in solution and the price per milligram. Acetate and TFA salts of the same peptide are different catalogue items for comparison purposes.'
references:
  - text: "USP General Chapter <621>, Chromatography"
    url: "https://www.usp.org/usp-nf"
  - text: "ICH Q2(R2), Validation of Analytical Procedures (2023)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "ISO/IEC 17025:2017, General requirements for the competence of testing and calibration laboratories"
    url: "https://www.iso.org/standard/66912.html"
---

A sequence line is a compressed specification. Once you can read it, several common confusions disappear — including the ones that make buyers think two different products are the same thing.

## One-letter and three-letter codes

Both encodings describe the same chain, and either can be converted to the other without loss. The one-letter form is compact and standard in databases; the three-letter form is more readable and is what most certificates use for short peptides. `H-` marks the free N-terminus and `-OH` the free C-terminus.

```
One-letter:   GEPPPGKPADDAGLV
Three-letter: H-Gly-Glu-Pro-Pro-Pro-Gly-Lys-Pro-Ala-Asp-Asp-Ala-Gly-Leu-Val-OH
```

The example is a 15-residue chain. Counting residues in the one-letter string is the first check on any certificate: a sequence that is one residue shorter than the product name implies is a different molecule, even if the name on the label is unchanged.

| Code | Residue | Mass (free, Da) | Note |
| --- | --- | ---: | --- |
| G | Glycine | 75.07 | Smallest residue; common in collagen fragments |
| A | Alanine | 89.09 | One CH2 larger than glycine |
| P | Proline | 115.13 | Constrains backbone geometry |
| K | Lysine | 146.19 | Positive charge; acylation site |
| D | Aspartic acid | 133.10 | Negative charge |
| L | Leucine | 131.17 | Hydrophobic; isobaric with isoleucine |

## The modifications that change everything

Modifications are written as prefixes or suffixes around the sequence, and each one moves the mass. A certificate that reports the mass of the bare chain while the product carries a modification is internally inconsistent, and that inconsistency is usually visible in the arithmetic before any instrument is involved.

| Notation | Meaning | Consequence |
| --- | --- | --- |
| `Ac-` | N-terminal acetylation | Blocks the N-terminus; +42 Da |
| `-NH2` | C-terminal amidation | Removes a charge; −1 Da vs free acid |
| `pGlu` | Pyroglutamate | Cyclised N-terminal Glu; −18 Da |
| `[D-Ala²]` | D-amino acid at position 2 | Alters folding and stability |
| `(Cys2–Cys7)` | Disulfide bridge | Constrains conformation |
| `PEG-` | PEGylation | Large mass increase, slower clearance in vivo |
| `-lipid` / acyl chain | Lipidation | Strong hydrophobicity, albumin binding |

Each modification changes the molecular mass. That is why a certificate should quote the **theoretical mass of the modified sequence**, not of the bare chain — and why a 1 Da discrepancy is worth an email, while a 100 Da discrepancy is usually a missing modification rather than a bad batch.

## Sequence is not the whole product

This is where most procurement confusion originates. The sequence identifies the chain; the product is the chain plus its modifications, its salt and its presentation. Three catalogue examples make the point.

**CJC-1295 with and without DAC.** Both share a core sequence, but the drug-affinity complex that binds albumin is attached in one and absent in the other. Different mass, different stability, different price. A quote that says only "CJC-1295" is ambiguous, and the two are separate pages: [CJC-1295 (no DAC)](/peptides/cjc-1295-without-dac) and [CJC-1295 with DAC](/peptides/cjc-1295-with-dac).

**TB-500.** Described as a fragment of thymosin β4, not the full protein. The fragment boundaries are part of the specification, and a supplier who quotes "thymosin beta-4" without the fragment number is quoting a different molecule.

**Semaglutide.** Carries a lipid chain and a non-natural residue; the sequence line alone does not capture the delivery behaviour that makes the molecule what it is.

## Salt form: the invisible half of the name

Salt form is the part of the name that changes the mass without changing the sequence. "BPC-157 acetate" and "BPC-157 TFA" are the same peptide with different counter-ions; the peptide content per milligram differs, and so does the price per milligram of peptide.

| Written form | What it tells you |
| --- | --- |
| BPC-157 | Salt not specified — ask |
| BPC-157 acetate | Acetate counter-ion; the usual research form |
| BPC-157 TFA | Trifluoroacetate; residual TFA is a known impurity concern |
| GHK-Cu | Not a salt — a copper complex |

When comparing quotes, normalise to the same salt form before comparing price per milligram. Two quotes that differ by 20 % in price per milligram often differ only in counter-ion and water content.

## Aliases and what they hide

The research market uses several parallel naming systems, and a buyer searching for one may miss the other three. The catalogue keeps one canonical name per product and exposes the aliases in structured data, so search and comparison do not conflict.

- **INN / generic names** — bremelanotide, cibinetide, elamipretide.
- **Code names** — PT-141, ARA-290, SS-31, LY3437943.
- **Descriptive names** — "HGH fragment 176-191", "thymosin beta-4 fragment".
- **Trivial trade names** — which we deliberately do not use in product titles or structured data.

A catalogue item should expose its aliases (for search) while keeping one canonical name (for comparison, URLs and structured data). That is exactly what this site does: `alternateName` in JSON-LD lists the aliases, and the canonical slug stays stable.

## A quick decoding workflow

The workflow below is the one to run before accepting a quote, and it takes about two minutes per product. It works because every step is arithmetic or a lookup rather than a judgement: count residues, note the modifications, add the mass, confirm the salt, match the identifier.

1. Read the sequence and count residues.
2. Note every prefix/suffix and any bracketed modification.
3. Check the theoretical mass against the modifications you found.
4. Confirm the salt form.
5. Compare against the CAS number or INN if one is published.

| Check | Typical failure it catches |
| --- | --- |
| Residue count | Wrong fragment length, truncation |
| Modification list | Missing acetylation or amidation |
| Theoretical vs reported mass | Wrong identity, wrong modification |
| Salt form | Price comparison across different counter-ions |
| CAS or INN match | Alias confusion between two products |

If the certificate's theoretical mass does not match the sequence plus modifications you can see, one of the three is wrong — and that is worth an email before you order.

## Worked examples from the catalogue

Two catalogue entries show how far the same reading method stretches. [BPC-157](/peptides/bpc-157) is a 15-residue chain, GEPPPGKPADDAGLV, with a free N-terminus and a free C-terminus, and the catalogue mass is 1419.5 Da. [GHK-Cu](/peptides/ghk-cu) is a 3-residue chain — Gly-His-Lys — but the catalogue mass is 403.93 Da, not the 340.4 Da of the free tripeptide, because the copper atom (63.55 Da) is part of the molecule.

| Product | Residues | Sequence | Catalogue mass | What the mass includes |
| --- | ---: | --- | ---: | --- |
| BPC-157 | 15 | GEPPPGKPADDAGLV | 1419.5 Da | peptide only |
| GHK-Cu | 3 | GHK + Cu(II) | 403.93 Da | peptide + copper |
| CJC-1295 (no DAC) | 29 | modified GRF analogue | — | peptide + modifications |

The GHK-Cu case is the one that trips people: three residues cannot weigh 404 Da unless something else is attached, and that something is the metal. A certificate that quotes 340 Da for GHK-Cu is describing the peptide, not the product.

## Reading a certificate line by line

A certificate is not a document to skim. Five lines carry almost all of the information, and each one has a specific failure mode when it is missing or inconsistent. Reading them in order takes less time than writing the email that follows.

| Line | Good practice | Failure mode |
| --- | --- | --- |
| Sequence | One-letter or three-letter, with modifications | Bare chain for a modified product |
| Theoretical mass | Calculated for the modified sequence | Mass of the unmodified chain |
| Observed mass | ESI-MS with the charge state | "Confirmed" without numbers |
| Counter-ion | Named (acetate, TFA) | Absent, so mass cannot be reconciled |
| Lot and date | Traceable to the vial label | Certificate for a different lot |

> Nomenclature guidance only. Products are supplied for research, laboratory and analytical use; not for human or veterinary use.
