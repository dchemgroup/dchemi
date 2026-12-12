---
title: 'Handling and Storing Lyophilised Peptides in the Lab'
description: 'Cold-chain practice for lyophilised peptides: equilibration, desiccant, reconstitution, freeze-thaw losses.'
seoTitle: 'Handling and Storing Lyophilised Peptides — PepPedia'
seoDescription: 'Cold-chain practice for lyophilised peptides: equilibration, desiccant, reconstitution and freeze–thaw losses.'
category: handling
tags: ['storage', '-20C', 'reconstitution', 'freeze-thaw']
publishedAt: 2026-09-15
updatedAt: 2026-12-12
readingMinutes: 8
relatedPeptides: ['bpc-157', 'ipamorelin', 'ss-31-elamipretide']
faqs:
  - q: 'Should vials be at room temperature before opening?'
    a: 'Yes. Let the sealed vial equilibrate to room temperature for 15–30 minutes before opening. Opening a cold vial draws moist air in, and condensation on the powder is the fastest way to introduce water.'
  - q: 'Which solvent should be used to reconstitute a lyophilised peptide?'
    a: 'It depends on the peptide. Most dissolve in sterile water or dilute acetic acid; some require a small amount of DMSO or a buffer at a defined pH. Use the solvent stated on the certificate or datasheet, and add it down the vial wall rather than onto the cake.'
  - q: 'How many freeze–thaw cycles are acceptable?'
    a: 'There is no universal number, but repeated cycling is the most common cause of aggregation in stored solutions. Aliquot on first reconstitution and use each aliquot once.'
  - q: 'Is a vacuum-sealed vial under nitrogen better than air?'
    a: 'Nitrogen or argon headspace slows oxidation of methionine and cysteine residues, but the practical gain over a sealed vial with desiccant is modest for most research peptides. The larger variables are water content and freeze–thaw, not headspace gas.'
  - q: 'What should be logged when a kit is opened?'
    a: 'Lot number, date and time opened, solvent and volume added, final concentration, aliquot size and storage location. Without the log, a later anomaly cannot be separated into a bad lot and a bad aliquot.'
references:
  - text: "ICH Q1A(R2), Stability Testing of New Drug Substances and Products (2003)"
    url: "https://www.ich.org/page/quality-guidelines"
  - text: "WHO Technical Report Series 961, Annex 2: Guidelines on the international packaging and shipping of vaccines (2005)"
    url: "https://www.who.int/publications/i/item/WHO-TRS-961"
  - text: "USP General Chapter <921>, Water Determination"
    url: "https://www.usp.org/usp-nf"
---

Lyophilised peptides are shipped at ambient temperature and stored frozen. That gap — ambient during transit, −20 °C on arrival — is where most avoidable losses happen. This note covers the handling sequence that keeps the powder as close as possible to the state it left the freeze-dryer in.

## Arrival and equilibration

The vial is not the risk; the opening is. A sealed vial with desiccant tolerates a week of ambient transit far better than a cold vial opened in a humid room, because the second lets moist air condense directly onto the cake. Equilibrate sealed, open dry, and never open a vial straight out of the freezer.

1. Leave the kit sealed until it reaches room temperature.
2. Equilibrate for 15–30 minutes, still sealed.
3. Open only in a dry environment — a bench, not a cold room.

| Situation | What happens | Prevention |
| --- | --- | --- |
| Cold vial opened on a humid bench | Water condenses on the cake | Equilibrate sealed for 15–30 min |
| Vial opened in a cold room | High humidity at low temperature | Open at bench temperature |
| Kit stored in a fridge before opening | Repeats condensation every time | Store sealed at −20 °C, not 2–8 °C |

Condensation is the failure mode. A cold vial opened in humid air condenses water onto the cake, and that water is now inside a container you cannot re-lyophilise.

## Storage after receipt

Storage is two decisions, not one: the temperature of the powder and the number of times it leaves that temperature. A vial stored at −20 °C and opened once is in better condition than one stored at −80 °C and cycled weekly.

| Form | Temperature | Notes |
| --- | --- | --- |
| Lyophilised powder | −20 °C | Desiccated, protected from light; −80 °C for long-term archives |
| Reconstituted solution | 2–8 °C | Short-term only; follow the COA window |
| Sterile ancillary liquids | 2–8 °C | Do not freeze |

Two habits matter more than the exact set point: **keep the desiccant** (do not discard the sachet while the kit is in use) and **avoid repeated warming**. A vial that goes from freezer to bench and back ten times accumulates moisture every cycle.

## Weighing and aliquoting

Powder handling is where mass balance quietly drifts. A hygroscopic cake gains mass while it sits open, so a nominal 10 mg fill can weigh 10.3 mg on a humid day and 9.9 mg in a dry room — and the difference lands directly in your concentration calculation, not in the certificate.

- Equilibrate the vial, then weigh quickly; hygroscopic powders gain mass while sitting open.
- Work in a low-humidity environment and cap the vial between transfers.
- Record the actual mass taken, because it will not match the nominal fill after moisture uptake.

For solution work, aliquot immediately after reconstitution. Single-use aliquots remove the freeze–thaw variable from your experiment entirely, and they cost nothing but a box of tubes.

## Reconstitution technique

Reconstitution is mechanical, and most failures are mechanical too: solvent jetted onto the cake, vortexed into foam, or added before the vial has warmed. Add the solvent down the wall, swirl rather than vortex, and give the peptide time to dissolve before adding anything else.

1. Add solvent **down the inner wall** of the vial — never jet it directly onto the cake.
2. Swirl gently; do not vortex. Vortexing shears aggregates into solution and creates foam that is hard to recover.
3. If the peptide is slow to dissolve, check the recommended solvent before adding more of anything. Some sequences need a minimum amount of organic co-solvent or a specific pH.
4. Let it stand until clear; do not heat unless the datasheet says so.

Concentration matters too: very dilute solutions lose peptide to the walls of plastic tubes through **adsorption**. If you plan a low-concentration working stock, add a carrier protein or use low-binding tubes.

| Peptide | MW (Da) | 1 mg in 1 mL gives | Note |
| --- | ---: | ---: | --- |
| [BPC-157](/peptides/bpc-157) | 1419.5 | 0.70 mM | Soluble in water; acetate salt typical |
| [Ipamorelin](/peptides/ipamorelin) | 711.9 | 1.40 mM | Small, freely water-soluble |
| [SS-31 (Elamipretide)](/peptides/ss-31-elamipretide) | 639.8 | 1.56 mM | Aromatic residues; protect from light |

## Solution stability factors

Once dissolved, a peptide is exposed to hydrolysis, oxidation and aggregation at rates set by pH, temperature, light and trace metals. The practical consequence is that a working solution has a shelf life measured in days, while the powder it came from has one measured in months.

- **pH** — many peptides are most stable near mildly acidic pH; strongly basic conditions accelerate deamidation of Asn/Gln residues.
- **Temperature** — every 10 °C roughly doubles hydrolysis rates; this is why solutions are stored at 2–8 °C.
- **Light** — aromatic residues (Trp, Tyr, Phe) are photo-reactive; amber vials or foil wrapping are cheap insurance.
- **Metal ions** — trace copper and iron catalyse oxidation. Chelators can help, unless the peptide is itself a metal complex.
- **Repeated freeze–thaw** — the single biggest cause of aggregation in stored stocks.

| Factor | Effect | Practical control |
| --- | --- | --- |
| pH drift | Hydrolysis, deamidation | Buffer at the validated pH; check before use |
| Warm storage | Faster hydrolysis | 2–8 °C, short window |
| Light | Oxidation of Trp/Tyr | Amber vials, foil, dark fridge |
| Trace metals | Catalytic oxidation | Chelator, or metal-free tubes |
| Freeze–thaw | Aggregation | Single-use aliquots |

## The freeze–thaw budget

Every freeze–thaw cycle concentrates the peptide at the ice interface, and that is where aggregation starts. The change is not always visible — a slightly cloudy solution is the late stage, not the first one — so the useful control is a budget rather than an inspection.

| Cycles | Typical state | Action |
| --- | --- | --- |
| 0 | Freshly reconstituted | Aliquot now |
| 1 | Acceptable for most assays | Use and discard |
| 3 | Aggregation detectable by SEC or DLS | Re-assay before use |
| 5+ | Visible haze likely | Discard |

For a study that spans weeks, the cheaper route is to reconstitute once, aliquot into single-use volumes, and freeze the aliquots rather than the stock. The number of freeze–thaw events per aliquot then stays at one, regardless of how long the study runs.

## When a batch looks wrong

Most "bad batch" reports turn out to be handling incidents, and the two are separable if the observations are recorded. A cake that has shrunk away from the wall, a powder that is glassy rather than fluffy, or a solution that will not clear are all descriptive facts that point at the cause.

| Observation | Likely cause | Next step |
| --- | --- | --- |
| Cake shrunk or collapsed | Moisture uptake during storage | Request a replacement; do not use for quantitative work |
| Powder sticks to the wall | Static or condensation | Equilibrate longer, handle in low humidity |
| Solution slightly hazy | Aggregation after freeze–thaw | Filter and re-assay, or discard |
| Colour change | Oxidation or metal contamination | Discard; check tube and buffer source |

## Documentation

Log what you actually did: lot number, date opened, solvent, final concentration, storage location. When a result looks odd three weeks later, the handling log is the only way to separate a bad lot from a bad aliquot.

A log entry takes twenty seconds and answers the question that otherwise costs a batch: was this vial opened once, or five times? That single field resolves most disputes with a supplier, because a batch that was cycled is not evidence of a manufacturing fault.

> Handling guidance is provided for laboratory practice only, in a research context. Products are not for human or veterinary use.
