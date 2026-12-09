---
title: "Bioregulator Peptides: A Technical Guide to the Khavinson Short-Peptide Class"
description: "A technical guide to bioregulator peptides — AEDG, EDR and related short sequences: structures, synthesis, HPLC and MS characterisation, stability and sourcing."
seoTitle: "Bioregulator Peptides: The Khavinson Short-Peptide Class"
seoDescription: "A technical guide to bioregulator peptides — AEDG, EDR and related short sequences: structures, synthesis, HPLC and MS characterisation, stability and sourcing."
category: chemistry
tags: ["bioregulators", "short peptides", "AEDG", "RP-HPLC"]
publishedAt: 2026-12-08
readingMinutes: 16
featured: false
relatedPeptides: ["epitalon-epithalon", "pinealon", "pancragen", "thymalin-thymulin", "cerebrolysin"]
faqs:
  - q: "Are bioregulator peptides the same as peptide hormones?"
    a: "No. Peptide hormones are typically longer, act through defined receptors, and have measurable circulating concentrations and pharmacokinetics. Bioregulator peptides are short fragments whose proposed mechanism is transcriptional rather than receptor-mediated, and whose evidence base is correspondingly less developed."
  - q: "Is Epitalon the same as Epithalamin?"
    a: "No. Epithalamin is a pineal extract; Epitalon (also spelled Epithalon) is the synthetic tetrapeptide AEDG. The catalogue entry for Epitalon is the synthetic peptide, and that distinction should be carried into any literature search."
  - q: "Why does the certificate show 97% purity but 82% content?"
    a: "Because the 18% is water and counter-ion. Purity measures the proportion of the peptide peak within the UV-active material; content measures how much of the vial's mass is the peptide. For small, hygroscopic, highly charged molecules the gap is routinely large."
  - q: "Can these peptides be sterilised by filtration?"
    a: "Yes, 0.22 µm filtration of a solution is standard and does not remove a 400 Da peptide. Filtration does not remove endotoxin, which is why the endotoxin specification must be set at the raw material stage."
  - q: "Do I need a mass spec confirmation for a tetrapeptide?"
    a: "Strongly recommended. The mass confirms the sequence length and composition, catches salt mismatch, and catches the pyroglutamate variant. For a molecule this small, MS is cheap insurance."
---

## Key takeaways

- "Bioregulator" is a term of art from the Russian peptide research tradition associated with V. Kh. Khavinson, applied to short synthetic peptides (two to four residues) proposed to modulate gene expression in a tissue-associated manner.
- The class is structurally trivial and analytically non-trivial: most of these peptides have no chromophore, ionise poorly unless the mobile phase is designed for them, and are too small for the peptide-mapping workflows used on 30-residue molecules.
- Published evidence is uneven. Some members have identifiable primary papers; many have only review-level or conference-level support. The strength of the underlying claim varies by molecule and should be assessed molecule by molecule.
- Specifications should fix sequence, counter-ion, water content, content assay and endotoxin limit. A single "purity ≥98%" line is not a specification for a tripeptide.
- Degradation pathways are predictable: N-terminal cyclisation of Gln/Glu, aspartimide formation at Asp-Gly, oxidation of Met/Trp, and simple moisture uptake during weighing.

## What "bioregulator" means in the literature

The term is used in two overlapping senses. In the narrower, historically specific sense it refers to the short peptides developed within the St Petersburg school of peptide research, where the working hypothesis was that short sequences corresponding to fragments of larger tissue-specific proteins could enter cells and influence transcription in the tissue from which the parent protein was derived. In the broader sense used by suppliers, "bioregulator" has become a category label for any short peptide sold with a geroprotective or tissue-trophic research framing.

The distinction is not academic. The narrower sense carries assumptions — nuclear entry of a tripeptide, sequence-specific DNA binding, tissue selectivity — that can be examined against published data. The broader sense does not, which is why the same catalogue label can cover molecules with twenty years of papers behind them and molecules with none.

The most useful secondary literature to start from is the review work that tries to systematise the class. Khavinson and colleagues published a systematic review in *Molecules* in 2021 on peptide regulation of gene expression that collects many of the short sequences and their reported activities in one place, with references back to the primary studies ([Khavinson et al., 2021](https://doi.org/10.3390/molecules26227053)). Read it as a map of claims, not as confirmation: the individual studies behind each row differ enormously in design, sample size and journal.

A second useful anchor is the 2003 primary study on Epitalon and telomerase, discussed below, because it is one of the few members of the class with a mechanistic paper that can be read in full and criticised on its own terms.

## The structural families

Three families dominate the catalogue.

**Tripeptides.** The best known is Pinealon, Glu-Asp-Arg (EDR), a three-residue peptide that appears in the retinal and pineal research literature. Tripeptides are the smallest members of the class that still carry a recognisable "sequence" claim; they are also the hardest to analyse by conventional peptide methods because there is almost nothing to fragment.

**Tetrapeptides.** Epitalon, Ala-Glu-Asp-Gly (AEDG), is the canonical example and the most studied member. Pancragen, Lys-Glu-Asp-Trp (KEDW), belongs here as well. Tetrapeptides are still small enough that a single missed deprotection or a single aspartimide rearrangement changes the mass by enough to see, which is one reason a mass confirmation is more informative for this class than for longer peptides.

**Longer and composite materials.** Some catalogue entries in the same category are not short synthetic peptides at all. Thymalin is a thymic peptide preparation rather than a defined single sequence. Cerebrolysin is a low-molecular-weight peptide and amino acid mixture derived from porcine brain protein hydrolysate, with a broad molecular weight distribution rather than one structure. These behave like biological extracts analytically: identity is established by fingerprinting and process consistency, not by a single mass.

That heterogeneity is the first thing a specification has to resolve. A buyer who writes one purchase specification for "bioregulator peptides" and applies it across AEDG, EDR, a thymic extract and a hydrolysate will get certificates that cannot be compared with each other.

## Sequences, formulas and the limits of the catalogue

A catalogue can publish a molecular formula without publishing a sequence, and the two are not equivalent. For a peptide, the formula constrains composition but not order; Ala-Glu-Asp-Gly and Ala-Asp-Glu-Gly have the same formula and different properties.

Where the sequence is public, use it. Epitalon is AEDG. Pinealon is EDR. Pancragen is KEDW. For several other entries in this category, the supplier catalogue publishes the CAS number, molecular formula and molecular weight but not the residue order, and the correct handling is to record that as a gap rather than infer it from the formula. If your assay depends on sequence — for example an ELISA with a defined epitope, or a stability study tracking a specific degradation product — sequence disclosure is a hard requirement, not a nice-to-have.

The same caution applies to CAS numbers in this class. A CAS registry number identifies a substance record; for short peptides it is often assigned to a specific salt or hydrate, and a supplier may quote the free-base CAS while shipping the acetate. Check that the certificate, the label and the CAS line on the website agree, and if they do not, ask which entity is being shipped.

## How these molecules are made

All defined short peptides in this class are made by solid-phase peptide synthesis. The process is unglamorous and the failure modes are well understood.

**Coupling and deprotection.** Each residue is added as an Fmoc-protected amino acid, activated (typically with a uronium or phosphonium reagent in the presence of a base) and coupled to the growing chain on resin. Incomplete coupling leaves deletion sequences; over-coupling or repeated activation can cause racemisation, particularly at cysteine and histidine. For a tetrapeptide, a 1% deletion at any one step produces a 1% impurity that is one residue short — a species that is chemically very similar to the target and therefore hard to remove by chromatography.

**Cleavage and side-chain protection.** Acidolytic cleavage releases the peptide and removes side-chain protecting groups simultaneously. The classic side reactions matter here: tryptophan alkylation during cleavage (relevant to KEDW), methionine oxidation, and aspartimide formation when an Asp-Gly or Asp-Pro motif is present. Aspartimide formation is sequence-dependent and is one of the reasons AEDG is more stable than many longer peptides with the same residues in a different order.

**Counter-ion exchange.** Trifluoroacetate is the default counter-ion from reverse-phase purification. Acetate exchange is a separate step, and the completeness of that exchange is measurable — residual TFA shows up in ion chromatography or by 19F NMR, and an incomplete exchange produces a product whose mass spectrum and elemental analysis both look slightly wrong. For cell-culture work, residual TFA is a practical concern because it is cytotoxic at sufficient concentration; for analytical work, it changes retention.

**Lyophilisation.** The final step sets the physical form. A well-run cycle gives a white cake with low residual moisture; a poorly controlled cycle gives a collapsed plug, high moisture, and a product that gains weight on the balance and loses potency on storage.

## Analytical characterisation: what actually works

Short peptides defeat the analytical playbook written for 30-residue molecules. There is no useful peptide map, there are few fragments, and the UV signal is often absent.

**RP-HPLC.** Run at 214 nm rather than 280 nm, because most of these sequences contain no aromatic residue and therefore no 280 nm chromophore. Trp-containing members such as KEDW are the exception. Mobile phases need an ion-pairing agent — TFA at 0.05–0.1% is standard — and shallow gradients, because the retention differences between a tetrapeptide and its des-Gly impurity can be small. Report the chromatographic conditions with the purity figure; a purity number without a method is not comparable across suppliers.

**Mass spectrometry.** ESI-MS in positive mode, usually with a direct-infusion or LC-MS confirmation of the main peak's mass. For a tetrapeptide of about 390 Da, the [M+H]+ ion sits at m/z 391 and the sodium adduct at 413; both should be present and consistent. For very small peptides, matrix effects and in-source fragmentation can mislead, so a confirmatory MS/MS or an orthogonal method is worth the cost.

**Content versus purity.** These are different numbers and the difference is largest for small, hygroscopic, highly charged peptides. Purity is the area percentage of the main peak in the chromatogram. Content (assay) is the mass fraction of the actual peptide in the vial, measured against a reference standard, often by nitrogen determination, amino acid analysis or quantitative NMR. A 98% pure, 80% content material contains 20% water and counter-ion. For a tripeptide with a high charge-to-mass ratio, water content of 5–10% is routine and should be stated, not discovered.

**Counter-ion and residual solvents.** Ion chromatography for trifluoroacetate or acetate; gas chromatography or headspace GC for residual acetonitrile, DMF and dichloromethane from synthesis and purification. For research-grade material these are usually reported as "conforms" rather than with numbers, which is acceptable only if the method and limit are stated.

**Endotoxin and bioburden.** Relevant for anything intended for cell culture. Limulus amebocyte lysate testing gives an endotoxin figure in EU/mg; bioburden is a plate count. The limits should be set by the intended use, not copied from a pharmacopoeial monograph for an injectable.

## Stability, handling and the degradation pathways that matter

Short peptides are not automatically stable. They are small, but they are also often charged, hygroscopic and prone to specific chemical reactions.

**N-terminal cyclisation.** Glutamine and glutamate at the N-terminus can cyclise to pyroglutamate, losing ammonia or water respectively. This is the single most common degradation route for Glu-containing sequences, including both AEDG and EDR, and it is visible as a peak 17–18 Da below the parent mass.

**Aspartimide and isoaspartate.** An Asp-Gly motif undergoes succinimide-mediated rearrangement under acidic and basic conditions, producing isoaspartate and a mass-identical but chromatographically distinct species. Where the sequence contains Asp-Gly, ask whether the certificate reports isoaspartate content.

**Oxidation.** Methionine and tryptophan oxidise. KEDW contains tryptophan and will show a +16 Da species on storage in the presence of oxygen and light.

**Moisture.** Lyophilised short peptides are hygroscopic. Weighing in a humid room introduces error that propagates into every subsequent dilution. Equilibrate vials to room temperature before opening, weigh quickly, and record the actual mass rather than the nominal.

**Storage.** −20 °C, desiccated, protected from light is the working default. Repeated freeze-thaw of solutions is worse than storage of a single aliquot; prepare single-use aliquots at the concentration your assay needs.

## What the primary literature actually shows

The honest summary is that the evidence base is small, uneven, and concentrated in a particular research tradition. That does not make it worthless, and it does not make it settled.

**Epitalon and telomerase.** The most cited mechanistic paper is Khavinson, Bondarev and Butyugov (2003), reporting that the AEDG peptide induced telomerase activity and telomere elongation in human somatic cells ([Bulletin of Experimental Biology and Medicine, 135(6):590–592](https://doi.org/10.1023/a:1025493705728)). Read it with the usual cautions: it is a small in vitro study, from a group with a strong prior, published in a journal with limited reach. It is a starting point for replication, not a demonstrated mechanism.

**AEDG and telomere length in lymphocytes.** A later study examined the effect of the AEDG peptide on telomere length and mitotic index in PHA-stimulated human blood lymphocytes, published in the same journal in 2019 ([doi:10.1007/s10517-019-04664-0](https://doi.org/10.1007/s10517-019-04664-0)). Again: small, in vitro, one group.

**The review literature.** The 2021 *Molecules* systematic review collects reported activities across the class — neuroprotection, immunoregulation, metabolic effects — and is the most convenient entry point for someone who wants to see the breadth of claims in one document. It is a secondary source; each claim should be traced to its primary study before being relied on.

**What is missing.** Independent replication outside the originating group is sparse for most members of the class. Concentration-response data are often absent or reported in units that are hard to convert. Species differences are rarely addressed. And the mechanistic story — how a tripeptide enters a cell and influences transcription — remains a hypothesis with supportive observations rather than a settled pathway.

## Reading a bioregulator certificate: three worked comparisons

Certificates in this class tend to look similar and mean different things. Three typical cases illustrate the problem.

**Case 1 — a synthetic tetrapeptide (AEDG).** The certificate should carry a calculated and an observed mass (the calculated monoisotopic mass of AEDG is 390.14 as the free acid), an HPLC chromatogram at 214 nm with the gradient printed, a water figure by Karl Fischer, and a content assay. If the content assay is missing, the purity figure is being asked to do a job it cannot do. If the water figure is above about 8%, the material will be difficult to weigh accurately and the effective concentration in a cell-culture experiment will be lower than the nominal one.

**Case 2 — a synthetic tripeptide (EDR).** At roughly 418 Da, EDR is small enough that the mass spectrum is dominated by the [M+H]+ and [M+Na]+ ions and in-source fragmentation can be significant. A certificate that reports only "MS: consistent" without the observed m/z is weak evidence. Ask for the observed value. Also check for the pyroglutamate variant, which appears at 17 Da below the parent and is the most likely impurity after des-Arg.

**Case 3 — a thymic or brain-derived preparation.** For materials that are not single sequences, the certificate cannot report one mass. What it can report is the process description (source tissue, extraction method, molecular weight cut-off), a fingerprint chromatogram, total nitrogen or total peptide content, and a bioburden and endotoxin result. Comparing two suppliers on "purity" here is meaningless unless both are quoting the same measurement; comparing them on peptide content per milligram and on endotoxin is not.

The general lesson is that the certificate must match the material. A single-number purity claim applied to an extract is not a shortcut; it is a category error.

## Where these materials sit in a research programme

The defensible uses are the ones that do not depend on the contested claims. Short peptides are useful as:

- **Analytical reference materials.** A well-characterised tetrapeptide is a good system for developing a 214 nm HPLC method, an ion-pairing gradient, or a content assay.
- **Stability study subjects.** The degradation chemistry described above is real and measurable, independent of any biological claim.
- **Cell-culture tool compounds**, where the readout is a defined transcriptional or phenotypic endpoint and the peptide is used as a perturbagen rather than a therapeutic.
- **Synthesis and QC training materials**, because the small scale makes the relationship between coupling efficiency and impurity profile easy to see.

They are not a substitute for a validated drug, and the RUO framing on a research catalogue exists precisely because the clinical evidence is not there.

## Building a specification that survives audit

A practical specification for a bioregulator peptide should pin down the following, in this order.

| Item | What to require | Why it matters |
|---|---|---|
| Sequence | Full residue order, or an explicit statement that it is not disclosed | Identity cannot be confirmed without it |
| Counter-ion | TFA or acetate, with a stated residual | Affects mass balance and cell toxicity |
| Purity | RP-HPLC area %, with method conditions | A number without a method is not comparable |
| Content | Mass fraction of peptide, method stated | Explains the gap between purity and what is in the vial |
| Water | Karl Fischer, % | Dominant error source for hygroscopic tripeptides |
| Identity | ESI-MS mass, observed versus calculated | Catches sequence errors and salt mismatch |
| Endotoxin | LAL, EU/mg, if cell-culture use is intended | Cannot be removed downstream |
| Appearance | White to off-white cake or powder | Collapsed cakes signal a poor lyophilisation cycle |

## Method development for a four-residue peptide

A practical starting point for anyone building an assay around a short peptide.

**Column and gradient.** A 150 × 4.6 mm C18 column with 5 µm particles, or a 100 mm column with sub-3 µm particles if the instrument allows higher pressure. Start with 5% to 40% acetonitrile over 20 minutes in 0.1% trifluoroacetic acid, then adjust. Short peptides generally elute earlier than the gradient suggests, so the useful window is often 8–25% organic.

**Detection.** 214 nm for the peptide bond. Add 280 nm if the sequence contains Trp, Tyr or the Dmt residue of SS-31. Do not rely on 280 nm alone for a peptide with no aromatic residue; the signal will be absent and the chromatogram will look clean for the wrong reason.

**Injection and carryover.** Short peptides are small and diffuse quickly; a blank injection after a high-concentration standard will show whether carryover is a problem. For palmitoylated peptides it always is.

**System suitability.** A three-point check before a batch: retention time reproducible within 0.1 minutes, tailing factor below 2.0, and resolution between the main peak and the nearest impurity above 1.5. If the method cannot meet those on a standard, it will not resolve a des-Gly impurity on a sample.

**Documentation.** Record the lot of the column, the mobile phase preparation date and the instrument. A purity number without these is not reproducible, and reproducibility is the only thing that makes a purity number meaningful.

## Conclusion

The bioregulator class rewards a specific kind of caution. The molecules are simple enough that a competent laboratory can characterise them completely, and the claims attached to them are ambitious enough that characterisation matters. A buyer who insists on sequence, counter-ion, content, water and mass confirmation is not being difficult; they are treating a short peptide as what it is — a small, hygroscopic, chemically reactive molecule with a precise identity and a contested biology.

That framing also keeps the category useful. As analytical reference materials, stability-study subjects and cell-culture perturbagens, these peptides have real value in a laboratory. As clinical agents they do not, and the RUO labelling on this catalogue is the honest expression of that gap.

## Product internal links

| Anchor Text | Target Product | Product URL | Context |
|---|---|---|---|
| Epitalon | Epitalon (Epithalon), AEDG | /peptides/epitalon-epithalon | Telomerase study discussion |
| Pinealon | Pinealon, EDR | /peptides/pinealon | Tripeptide family section |
| Pancragen | Pancragen, KEDW | /peptides/pancragen | Tetrapeptide and Trp oxidation |
| Thymalin | Thymalin (Thymulin) | /peptides/thymalin-thymulin | Composite materials section |
| Cerebrolysin | Cerebrolysin | /peptides/cerebrolysin | Hydrolysate identity discussion |
| Livagen | Livagen | /peptides/livagen | Catalogue breadth of the class |
| Vesugen | Vesugen | /peptides/vesugen | Tripeptide family section |
| Cardiogen | Cardiogen | /peptides/cardiogen | Tissue-specific framing |
| Bronchogen | Bronchogen | /peptides/bronchogen | Tetrapeptide family |
| Cartalax | Cartalax | /peptides/cartalax | Short-peptide analytical notes |

## References

1. Khavinson VK, Popovich IG, Linkova NS, Mironova ES, Ilina AR. Peptide Regulation of Gene Expression: A Systematic Review. *Molecules*. 2021;26(22):7053. doi:10.3390/molecules26227053. PMID: 34834147.
2. Khavinson VK, Bondarev IE, Butyugov AA. Epithalon peptide induces telomerase activity and telomere elongation in human somatic cells. *Bulletin of Experimental Biology and Medicine*. 2003;135(6):590–592. doi:10.1023/a:1025493705728.
3. Effect of Peptide AEDG on Telomere Length and Mitotic Index of PHA-Stimulated Human Blood Lymphocytes. *Bulletin of Experimental Biology and Medicine*. 2019;168(1):141. doi:10.1007/s10517-019-04664-0.
4. Szeto HH. Serendipity and the discovery of novel compounds that restore mitochondrial plasticity. *Clinical Pharmacology & Therapeutics*. 2014;96(6):672–683. doi:10.1038/clpt.2014.155.
5. Pickart L, Margolina A. Regenerative and Protective Actions of the GHK-Cu Peptide in the Light of the New Gene Data. *International Journal of Molecular Sciences*. 2018;19(7):1987. doi:10.3390/ijms19071987.

---

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
