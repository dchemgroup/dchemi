---
title: "Mitochondria-Targeted Research Peptides: SS-31, MOTS-c, Humanin and FOXO4-DRI"
description: "How four mitochondria-directed peptides work — SS-31 cardiolipin binding, MOTS-c, humanin and FOXO4-DRI — plus the analytical methods each demands."
seoTitle: "Mitochondria-Targeted Peptides: SS-31, MOTS-c, Humanin"
seoDescription: "How four mitochondria-directed peptides work — SS-31 cardiolipin binding, MOTS-c, humanin and FOXO4-DRI — plus the analytical methods each demands."
category: chemistry
tags: ["mitochondria", "SS-31", "MOTS-c", "humanin", "FOXO4-DRI"]
publishedAt: 2026-12-08
readingMinutes: 16
featured: false
relatedPeptides: ["ss-31-elamipretide", "mots-c", "humanin", "foxo4-dri", "nad-plus"]
faqs:
  - q: "Is SS-31 the same as elamipretide?"
    a: "Yes. SS-31 is the research code and elamipretide is the international non-proprietary name for the same tetrapeptide, D-Arg-Dmt-Lys-Phe-NH2."
  - q: "Does MOTS-c enter the nucleus?"
    a: "The reported mechanism involves cytosolic signalling through the folate–methionine cycle and AMPK, not nuclear entry. Claims of direct transcriptional activity should be treated cautiously."
  - q: "Why is FOXO4-DRI sold as a separate product rather than a humanin variant?"
    a: "Because it is a designed peptide with a different target, a different size and a different mechanism. It is grouped by research area, not by structure."
  - q: "Can these peptides be used in isolated mitochondria?"
    a: "SS-31 is the most commonly used in isolated mitochondrial preparations because its target, cardiolipin, is accessible in that system. The others are generally used in intact cells."
  - q: "How do I know a D-amino acid peptide is fully D?"
    a: "Chiral amino acid analysis after acid hydrolysis, or a chiral HPLC method. A standard RP-HPLC purity figure will not tell you."
---

## Key takeaways

- SS-31 is a tetrapeptide (D-Arg-Dmt-Lys-Phe-NH2) that concentrates in the inner mitochondrial membrane by binding cardiolipin; its chemistry is dominated by a non-natural residue and a D-amino acid.
- MOTS-c is a 16-residue mitochondrial-derived peptide proposed to act through AMPK and the folate–methionine cycle; it is a conventional synthetic peptide analytically, but a hard one to purify.
- Humanin is a 24-residue cytoprotective peptide first identified as a rescue factor against Alzheimer's-related toxicity; its receptor and downstream pathway remain debated.
- FOXO4-DRI is an all-D peptide designed to displace p53 from FOXO4 in senescent cells, inducing apoptosis; it is large, highly charged and essentially a different analytical problem from the other three.
- Method choice follows chemistry: 214 nm HPLC with ion pairing for all four, chiral analysis or enzymatic stability testing for the D-amino-acid peptides, and intact-mass LC-MS with deconvolution for the 2–5 kDa members.

## Why the mitochondrion is a difficult target

Three physical properties shape everything about mitochondrial pharmacology.

**The membrane potential.** The inner mitochondrial membrane carries a potential of roughly 150–180 mV, negative inside. Any cation with sufficient lipophilicity accumulates according to the Nernst relationship, which is the basis of the classic triphenylphosphonium (TPP) targeting strategy. A peptide that carries positive charge and can cross or associate with the membrane will distribute in a potential-dependent way — which also means that any measured "uptake" depends on the metabolic state of the cells being studied.

**Cardiolipin.** This dimeric phospholipid is almost exclusive to the inner membrane and to the inner leaflet of the outer membrane in some contexts. It is required for the activity of several respiratory complexes and for the organisation of cristae. Molecules that bind cardiolipin can change membrane curvature, alter complex assembly, and interfere with the release of cytochrome c. It is a genuinely interesting target and an unusually specific one.

**The double membrane.** Getting a peptide into the matrix requires crossing both membranes. Most peptides do not. This is why the field distinguishes between compounds that act on the outer membrane, compounds that accumulate in the inner membrane, and compounds that actually reach the matrix — three very different claims that are often conflated in marketing copy.

## SS-31 (elamipretide): the cardiolipin-binding tetrapeptide

SS-31 is D-Arg-Dmt-Lys-Phe-NH2, where Dmt is 2′,6′-dimethyltyrosine. Four residues, amidated C-terminus, one D-amino acid, one non-natural aromatic residue. The molecular formula is C32H49N9O5 and the molecular weight is approximately 640 Da.

The design logic is aromatic-cationic: alternating positive charges and aromatic rings produce a molecule that partitions into membranes and associates with cardiolipin at the inner leaflet. Szeto's review of the discovery programme describes the series as cell-permeable peptides that selectively target cardiolipin and improve electron transport efficiency ([Szeto, *Clinical Pharmacology & Therapeutics*, 2014](https://doi.org/10.1038/clpt.2014.155)).

Three consequences follow for anyone working with it.

**It is not a matrix peptide.** SS-31 accumulates in the inner membrane; it is not designed to reach the matrix. Experiments that assume matrix localisation — for example, assays that measure matrix enzyme activity after peptide treatment — need a control that distinguishes membrane effects from matrix effects.

**Dmt matters analytically.** The dimethyltyrosine residue gives a strong UV chromophore, so SS-31 can be followed at 280 nm as well as 214 nm. It also means the intact mass is diagnostic: the Dmt residue adds 28 Da over tyrosine, and a synthesis that incorporated Tyr instead of Dmt produces a species that is easy to separate and easy to identify by mass.

**D-Arg confers stability.** The D-configuration at the N-terminus resists aminopeptidase cleavage, which is why the peptide survives long enough in plasma to be studied. That stability is a design feature, not a purity issue, but it does mean that chiral purity should be part of the specification. A synthesis that racemised the D-Arg produces a diastereomer with the same mass and a different retention time on a chiral method — and a different biological half-life.

## MOTS-c: a mitochondrial-derived peptide with a systemic role

MOTS-c is a 16-residue peptide encoded within the 12S rRNA region of mitochondrial DNA, reported by Lee and colleagues in *Cell Metabolism* in 2015 as a metabolic regulator that acts partly through AMPK activation ([Lee et al., 2015](https://doi.org/10.1016/j.cmet.2015.02.009)). The formula is C101H152N28O22S2 and the molecular weight approximately 2,175 Da, which places it firmly in "conventional synthetic peptide" territory: it is made by SPPS, purified by reverse phase, and characterised by the usual combination of HPLC and mass spectrometry.

What makes MOTS-c interesting as a research material is that it is a retrograde signalling molecule — a peptide encoded by mitochondrial DNA that appears to influence nuclear gene expression. The proposed mechanism involves inhibition of the folate–methionine cycle and accumulation of AICAR, which activates AMPK. That is a specific, testable model, and it has generated a substantial follow-on literature.

Analytically, MOTS-c has two features worth knowing. First, it contains two methionine residues, both of which oxidise. A stored sample will accumulate the +16 and +32 Da species, and a certificate that reports a single peak at 98% may simply have been run on fresh material. Second, at 2.2 kDa with a net positive charge, it ionises well in positive-mode ESI but tends to form multiple charge states, so deconvolution is required to confirm the intact mass rather than reading the m/z of the most abundant peak.

## Humanin: the cytoprotective 24-mer

Humanin was identified in 2001 as a factor that rescued cells from death induced by familial Alzheimer's disease genes and by amyloid-β, published in *PNAS* by Hashimoto and colleagues ([Hashimoto et al., 2001](https://doi.org/10.1073/pnas.101133498)). It is a 24-residue peptide, formula C119H204N34O32S2, molecular weight approximately 2,687 Da.

The biology is genuinely broad — protection has been reported in neuronal, vascular and metabolic models — and that breadth is also the problem. A 24-residue peptide with reported activity across many cell types invites the question of receptor specificity. Several binding partners have been proposed, including formyl peptide receptors and insulin-like growth factor binding protein 3, but no single receptor explains all the reported effects. The honest position is that humanin is a well-validated cytoprotective phenotype with an incompletely resolved mechanism.

For laboratory work, this has a practical consequence: humanin experiments need a specificity control. A scrambled sequence of the same composition and a vehicle control are both necessary, because a 24-mer at micromolar concentrations can have non-specific effects on cell viability that mimic protection.

## FOXO4-DRI: a designed peptide, not a natural one

FOXO4-DRI is the outlier. It is an all-D retro-inverso peptide of roughly 5.4 kDa (formula C228H388N86O64, molecular weight approximately 5,358 Da), designed by Baar and colleagues to disrupt the interaction between FOXO4 and p53 in senescent cells, causing p53 to move to the nucleus and trigger apoptosis ([Baar et al., *Cell*, 2017](https://doi.org/10.1016/j.cell.2017.02.031)).

Three things distinguish it from the rest of this category.

**It is fully D-amino acid.** The retro-inverso design means the sequence is reversed and every residue is the D-enantiomer, producing a molecule that is resistant to proteases and topologically similar to the parent but not identical. Chiral analysis is therefore not optional; it defines the product.

**It is large by peptide standards.** At 5.4 kDa, purification is harder, the impurity profile is dominated by deletion sequences, and intact-mass confirmation requires a mass range and resolution that a small-molecule method will not provide.

**Its target is nuclear.** The mechanism is a protein-protein interaction inside the nucleus of a senescent cell, which means the readout is a cell-fate assay, not a mitochondrial assay. Grouping it with SS-31 and MOTS-c because both touch "aging" is a category error that shows up in poorly designed experiments.

## Analytical approaches: matching the method to the molecule

The four molecules illustrate why method selection has to follow chemistry.

| Molecule | Mass | Key analytical challenge | Practical method |
|---|---|---|---|
| SS-31 | ~640 Da | D-Arg racemisation, Dmt incorporation | RP-HPLC 214/280 nm, ESI-MS, chiral HPLC |
| MOTS-c | ~2,175 Da | Met oxidation, multiple charge states | RP-HPLC 214 nm, LC-MS with deconvolution |
| Humanin | ~2,687 Da | Hydrophobicity, aggregation at high concentration | RP-HPLC, LC-MS, SEC for aggregates |
| FOXO4-DRI | ~5,358 Da | All-D sequence, deletion profile | RP-HPLC, LC-MS deconvolution, chiral amino acid analysis |

**Reverse-phase HPLC.** All four are analysed at 214 nm with a TFA ion-pairing gradient. For SS-31, 280 nm is also useful because of the Dmt chromophore. For the larger peptides, shallow gradients over a wide organic range give better resolution of deletion sequences.

**Mass spectrometry.** For SS-31, a simple ESI spectrum is enough. For MOTS-c and humanin, deconvolution of multiple charge states is required. For FOXO4-DRI, the intact mass is the primary identity check, and the observed mass should be within a few hundred ppm of the calculated value.

**Chirality.** For SS-31 and FOXO4-DRI, the D-content is part of the specification. Chiral amino acid analysis after hydrolysis, or a chiral HPLC method on the intact peptide, will detect racemisation. This is the analytical step most often skipped, and the one most likely to explain a batch that "doesn't work".

**Aggregation.** Humanin and the larger peptides can aggregate at high concentration. Size-exclusion chromatography or dynamic light scattering on the reconstituted solution is a cheap check before a cell experiment, particularly if the peptide is being used at micromolar concentrations.

## What the published evidence supports — and what it does not

**SS-31.** The preclinical literature is extensive and includes ischaemia-reperfusion, heart failure and skeletal muscle models. Clinical development has been slower and mixed; the compound has been studied in primary mitochondrial myopathy and Barth syndrome, with endpoints that have not consistently met statistical significance. The correct summary is that SS-31 has a well-characterised molecular interaction with cardiolipin and a large preclinical literature, and an inconclusive clinical record.

**MOTS-c.** The 2015 paper established the peptide's existence, its mitochondrial origin and a metabolic phenotype in mice. Subsequent work has extended the observations to exercise physiology and insulin sensitivity. Independent replication exists but is uneven, and the mechanistic details of AMPK activation via folate-cycle inhibition remain an active area rather than settled fact.

**Humanin.** The founding paper is strong on phenotype and weak on mechanism, a pattern that has persisted. Many downstream studies report protection in different models; the receptor question remains open. Regard humanin as a robust cytoprotective tool with an unresolved target.

**FOXO4-DRI.** The 2017 paper is a clear, well-controlled study in mouse models with a defined molecular mechanism. Replication in independent laboratories has been limited, and the translation from senescent-cell clearance to organismal ageing is a large inferential step. It is a good example of a peptide whose mechanism is better established than its therapeutic relevance.

## The mitochondrial readout problem: what the assays actually measure

Most failed experiments in this category fail at the readout, not at the peptide. Four assays account for the majority of published "mitochondrial function" claims, and each measures something narrower than its label suggests.

**Extracellular flux analysis.** Seahorse-style measurements of oxygen consumption rate and extracellular acidification rate report bioenergetic flux in a population of cells. They are sensitive to cell number, confluency, medium composition and the timing of the measurement relative to treatment. A peptide that changes the oxygen consumption rate has changed flux; it has not necessarily changed mitochondrial number, membrane potential or ATP delivery to the cytosol. Reporting basal, maximal and non-mitochondrial respiration separately — with the inhibitors used to define each — is the minimum standard.

**Membrane potential dyes.** TMRM and JC-1 report potential-dependent accumulation, which is exactly what a cationic peptide also does. A peptide that partitions into the inner membrane can change the dye's distribution without changing the actual potential, producing a false signal. Controls that quench the dye after accumulation, or that normalise to a potential-independent marker, are essential.

**ATP measurements.** Total cellular ATP is buffered by glycolysis in most cultured cells. A peptide that inhibits oxidative phosphorylation may produce no change in total ATP until glycolysis is blocked or the cells are glucose-restricted. Assays run in standard high-glucose medium are therefore biased towards "no effect".

**Reactive oxygen species.** DCFH-DA and similar probes report oxidant production in a way that is notoriously sensitive to light, probe loading and the presence of transition metals. A decrease in DCF fluorescence after treatment may mean less superoxide, or it may mean the peptide interfered with the probe.

The general point is that mitochondrial claims require orthogonal readouts. A peptide that increases oxygen consumption, preserves membrane potential and improves a functional endpoint in the same model has a defensible claim; a peptide that changes one dye signal does not.

## Specification and sourcing for this class

The specification should follow the analytical discussion above rather than a generic template.

| Item | SS-31 | MOTS-c | Humanin | FOXO4-DRI |
|---|---|---|---|---|
| Identity | ESI-MS ± 100 ppm | Deconvoluted mass | Deconvoluted mass | Deconvoluted mass |
| Chiral purity | Required (D-Arg) | Not applicable | Not applicable | Required (all-D) |
| Oxidation | Monitor Dmt | Met +16/+32 Da | Met +16 Da | Not primary |
| Purity | ≥95% by 214 nm HPLC | ≥95% | ≥95% | ≥90% (size-constrained) |
| Content assay | Recommended | Recommended | Recommended | Recommended |
| Endotoxin | LAL if cell use | LAL if cell use | LAL if cell use | LAL if cell use |

Two sourcing signals are worth watching. First, a supplier who reports a single "purity" figure for a 5.4 kDa peptide without an intact mass is not providing identity evidence. Second, a supplier who cannot state the counter-ion for a highly charged peptide is likely relying on a certificate template rather than a batch-specific analysis. Both are cheap questions to ask before an order and expensive to discover afterwards.

## Handling, storage and the practical details

**Solubility.** SS-31 is freely soluble in water. MOTS-c and humanin dissolve in water or buffered saline at milligram-per-millilitre concentrations but may need brief sonication; avoid prolonged sonication, which heats the sample. FOXO4-DRI is the most difficult and often needs a small amount of DMSO or a dilute acetic acid pre-wet before dilution into buffer.

**Storage.** Lyophilised powder at −20 °C, desiccated. Solutions should be aliquoted and frozen at −80 °C if they will not be used the same day. Repeated freeze-thaw of a 2 mg/mL peptide solution is a reliable way to generate aggregates and oxidation products.

**Weighing.** All four are hygroscopic to different degrees. Equilibrate the vial to room temperature before opening, weigh quickly, and record the actual mass. For a 640 Da peptide, a 1 mg weighing error is a 1.5 µmol error in the amount of substance, which is enough to shift a concentration-response curve.

## Which molecule fits which project

A practical note for groups starting in this area, since the four are often listed together without guidance.

If the question is about membrane lipid interactions or cristae organisation, SS-31 is the appropriate tool and the literature is deep enough to support mechanistic experiments. If the question is about retrograde mitochondrial signalling or metabolic regulation in cells or animals, MOTS-c is the more relevant molecule and the AMPK readout gives a clear endpoint. If the question is cytoprotection against a defined stressor, humanin has the longest record in neuronal models. If the question is senescent-cell biology, FOXO4-DRI addresses a nuclear interaction and needs senescence markers, not mitochondrial assays, as its primary readout.

Choosing on the basis of "anti-ageing" is the common mistake. The four peptides sit in different pathways, and the experiment that distinguishes a real effect from an artefact is different in each case.

## Designing a stability study for a 2–5 kDa peptide

The molecules in this category are expensive enough that a formal stability study is often skipped, and that is usually a mistake: a peptide that has oxidised or aggregated will produce a "no effect" result that is indistinguishable from a true negative.

**Time points.** Day 0, 3, 7, 14 and 28 at the storage temperature, plus a forced-degradation arm at 40 °C for 7 days. That is enough to see the main degradation routes without consuming the entire batch.

**Conditions.** Aqueous solution at the working concentration, buffered to the pH of the assay, in the same container the assay will use. Peptides adsorb to surfaces, and a stability study run in glass may not predict behaviour in a polypropylene tube.

**Methods at each point.** RP-HPLC for purity and impurity profile, LC-MS for identity and oxidation, and — for the larger members — SEC or dynamic light scattering for aggregation. A single HPLC trace will show the main peak disappearing but will not tell you whether it became an oxidised species, a fragment or an aggregate.

**Acceptance criteria.** Set them before the study: for example, no more than 5% loss of main peak, no single impurity above 2%, and no detectable aggregate. Criteria written after the data arrive are not criteria.

**Interpretation.** If the peptide is stable for 28 days at 4 °C in buffer but not at room temperature, the practical instruction is to keep it cold and use it within the study window. That sounds trivial, but it is the difference between an experiment that replicates and one that does not.

## Conclusion

The mitochondria-targeted peptide category is best understood as four different research tools that happen to share an organelle. SS-31 is a membrane-binding tetrapeptide with a well-defined lipid target. MOTS-c is a mitochondrial-encoded signalling peptide with a metabolic phenotype. Humanin is a cytoprotective 24-mer with an unresolved receptor. FOXO4-DRI is a designed nuclear disruptor of a protein-protein interaction.

Treating them as one class leads to one-size-fits-all specifications, which is exactly the wrong approach: the analytical question for a 640 Da D-amino acid peptide is chiral purity, and the analytical question for a 5.4 kDa all-D peptide is intact mass and deletion profile. Getting that right is most of the work.

## Product internal links

| Anchor Text | Target Product | Product URL | Context |
|---|---|---|---|
| SS-31 (Elamipretide) | SS-31, elamipretide | /peptides/ss-31-elamipretide | Cardiolipin-binding section |
| MOTS-c | MOTS-c | /peptides/mots-c | Mitochondrial-derived peptide section |
| Humanin | Humanin | /peptides/humanin | Cytoprotective 24-mer section |
| FOXO4-DRI | FOXO4-DRI | /peptides/foxo4-dri | Senolytic peptide section |
| NAD+ | NAD+ | /peptides/nad-plus | Cofactor context for mitochondrial assays |

## References

1. Szeto HH. Serendipity and the discovery of novel compounds that restore mitochondrial plasticity. *Clinical Pharmacology & Therapeutics*. 2014;96(6):672–683. doi:10.1038/clpt.2014.155.
2. Lee C, Zeng J, Drew BG, et al. The mitochondrial-derived peptide MOTS-c promotes metabolic homeostasis and reduces obesity and insulin resistance. *Cell Metabolism*. 2015;21(3):443–454. doi:10.1016/j.cmet.2015.02.009. PMID: 25738459.
3. Hashimoto Y, Niikura T, Tajima H, et al. A rescue factor abolishing neuronal cell death by a wide spectrum of familial Alzheimer's disease genes and Aβ. *Proceedings of the National Academy of Sciences*. 2001;98(11):6336–6341. doi:10.1073/pnas.101133498.
4. Baar MP, Brandt RMC, Putavet DA, et al. Targeted apoptosis of senescent cells restores tissue homeostasis in response to chemotoxicity and aging. *Cell*. 2017;169(1):132–147.e16. doi:10.1016/j.cell.2017.02.031. PMID: 28340339.
5. Szeto HH. Stealth peptides target cellular powerhouses to fight rare and common age-related diseases. *Protein and Peptide Letters*. 2018;25(12). doi:10.2174/0929866525666181101105209. PMID: 30381054.

---

*For Research, Laboratory, and Analytical Use Only. Not for Human or Veterinary Use.*
