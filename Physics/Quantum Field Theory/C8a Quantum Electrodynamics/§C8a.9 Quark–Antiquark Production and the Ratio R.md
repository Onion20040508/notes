---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.9
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula]] →

*Sources: PHY 513 Lecture 19 (Larsen, 11 Nov 2026), slides 23–26 (Part C, application; general strategy), and transcript · the user's PHY 513 notes, Lecture 19 update, §19.4, subsection "Application: quark–antiquark production" (Definition "The ratio $R$", Figure "Rratio", paragraphs "Experiment", "Asked in the lecture: how much of the probability is $\mu^+\mu^-$?"), §19.5 "The general strategy" (Principle "Computing an unpolarized cross section", Caution "Slips in the slides and the handwritten notes"), §19.6 "Summary" (Principle "$e^+e^- \to \mu^+\mu^-$") · Peskin & Schroeder, An Introduction to Quantum Field Theory, §5.1, pp. 138–141, eqs. (5.15)–(5.16), Figure 5.3 · Yu Zhao-Huan, 量子场论讲义, §8.1, eq. (8.10) (the quark species and their colour index; Yu does not discuss $R$).*

The muon of [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon|§C8a.6]] stood for any charged spin-$\frac12$ particle. Replace it by a quark and the same computation gives the production of quark–antiquark pairs, with two changes that are easy to make: the charge and the number of colours ([[§C8a.9 Quark–Antiquark Production and the Ratio R#^thm-c8a-9-1|Theorem §C8a.9.1]]). Divided by the muon cross section, the total rate for producing hadrons becomes a pure number, the ratio $R$ ([[§C8a.9 Quark–Antiquark Production and the Ratio R#^def-c8a-9-1|Def. §C8a.9.1]]), which counts the quarks that can be produced, weighted by their charges squared ([[§C8a.9 Quark–Antiquark Production and the Ratio R#^thm-c8a-9-2|Theorem §C8a.9.2]], [[§C8a.9 Quark–Antiquark Production and the Ratio R#^ex-c8a-9-1|Example §C8a.9.1]]). Its measured plateaus confirm that quarks come in three colours and carry the charges $\frac23$ and $-\frac13$. The section closes Lecture 19 with the list of slips in the lecture materials and the lecture at a glance; the six steps of the computation are [[P8 Unpolarized Cross Section from Diagrams]].

**Setup.** [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]] with the final species a quark $q$: a Dirac field of mass $m_q$ and charge $Q_q|e|$ that exists in three copies, the colours. Lowest order of QED, unpolarized, $E_{\rm cm} \gg m_q$. Quarks also have strong interactions, which are not part of the model: they turn the produced pair into hadrons, and at high energy they change the total rate by a small, computable amount. What is compared with experiment is therefore the total cross section for $e^+e^- \to$ hadrons, not a cross section with free quarks in the final state.

*Conventions* ([[Larsen PHY 513]]): $Q$ is the quark charge in units of the proton charge $|e|$: $Q = +\frac23$ for $u$, $c$, $t$ and $Q = -\frac13$ for $d$, $s$, $b$ (PS: $Q|e|$). In the convention of [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]], where $e < 0$ is the electron's charge, $Q_f = -Q$; only $Q^2$ enters. $R$ is the ratio of [[§C8a.9 Quark–Antiquark Production and the Ratio R#^def-c8a-9-1|Def. §C8a.9.1]]; PS also use "R" for a unit of cross section ([[§C8a.9 Quark–Antiquark Production and the Ratio R#^rem-c8a-9-4|★ Remark: What PS add]]).

## Quark pairs

> [!theorem] Theorem §C8a.9.1: The Cross Section for Quark–Antiquark Production
> For a quark of charge $Q|e|$, at lowest order in QED and for $E_{\rm cm} \gg m_q$,
>
> $$
> \sigma_{\rm tot}(e^+e^- \to q\bar q) = \frac{4\pi\alpha^2}{3E_{\rm cm}^2}\cdot3Q^2 .
> $$
>
> 1. *The charge.* Of the $e^4$ in the muon cross section, one $e^2$ came from the electron vertex and one from the muon vertex; for a quark the second becomes $Q^2e^2$.
> 2. *The colours.* A quark exists in three colours. The colour is not observed, so the three final states are summed: a factor $3$.
> 3. *The strong interactions* give small, computable corrections at high energy ([[§C8a.9 Quark–Antiquark Production and the Ratio R#^rem-c8a-9-1|★ Remark: The strong corrections]]).
>
> *Model:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]] with a quark species; *applies:* order $\alpha^2$, no strong interactions, unpolarized, $E_{\rm cm} \gg m_q$ (with the mass kept the factor $\beta\,(1 + 2m_q^2/E_{\rm cm}^2)$ of [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-6|Theorem §C8a.8.6]] multiplies it); for each kinematically allowed quark.
>
> *Source: PHY 513 Lecture 19, slide 23 ("Simple differences between $\mu^+\mu^-$ and quark-antiquark: A quark has electric charge $Qe$ where $Q = \frac13$ or $Q = \frac23$. Quarks exist in 3 colors. Cross-section for quark/anti-quark production: $\sigma_{\rm tot} = \frac{4\pi\alpha^2}{3E_{\rm cm}^2}\cdot3Q^2$. Quarks also interact via strong interactions. At high energy, they give small (computable) corrections to the QED result"; the signs of the charges: [[§C8a.9 Quark–Antiquark Production and the Ratio R#^cau-c8a-9-1|Caution: Slips in the slides and the handwritten notes of Lecture 19]]), and transcript · the user's PHY 513 notes, Lecture 19 update, §19.4, subsection "Application: quark–antiquark production" · PS §5.1, p. 139 (the three modifications)*

^thm-c8a-9-1

> [!derivation]- Derivation
> **Step 1** (the vertex). The quark vertex is $-iQ_fe\gamma^\mu$ in place of $-ie\gamma^\mu$ ([[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]], 2). In [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]] only the right vertex changes: $\mathcal M \to Q_f\,\mathcal M$ with $m_\mu \to m_q$ in the spinors.
>
> **Step 2** (the square). $|\mathcal M|^2 \to Q_f^2|\mathcal M|^2 = Q^2|\mathcal M|^2$; the spin sums, the traces and the kinematics of [[§C8a.7 The Spin-Averaged Squared Amplitude|§C8a.7]] and [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production|§C8a.8]] are unchanged, so $\sigma_{\rm tot} \to Q^2\,\frac{4\pi\alpha^2}{3E_{\rm cm}^2}$ for one colour ([[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-5|Theorem §C8a.8.5]]).
>
> **Step 3** (the colours). The photon couples equally to each of the three colours, and the three final states are distinct and are not distinguished by the detector. Cross sections for distinct final states add: $3\times Q^2\,\frac{4\pi\alpha^2}{3E_{\rm cm}^2}$.
>
> **What the derivation shows.**
> - The factor $3$ is a sum over final states, like the sum over final spins: it multiplies the rate, not the amplitude.
> - ⚑ By-product: divided by the muon cross section, the kinematic factor cancels → [[§C8a.9 Quark–Antiquark Production and the Ratio R#^thm-c8a-9-2|Theorem §C8a.9.2]].

^der-c8a-9-1

*Uses:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]], [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]], [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-5|Theorem §C8a.8.5]]

> [!remark]- ★ Remark: The strong corrections
> Beyond the lecture, which states only that the corrections are small and computable at high energy.
> 1. The leading correction multiplies the cross section by $1 + \frac{\alpha_s}{\pi}$, with $\alpha_s$ the strong coupling (filled in by the user's notes; PS §17.2).
> 2. The reason the corrections are small at high energy is asymptotic freedom: in the high-energy limit the only effect of the strong interaction is to dress the final quarks into bunches of hadrons (PS pp. 139–140).
> 3. When $E_{\rm cm}/2$ is near a quark mass the strong interactions cause large deviations, above all bound states just below $E_{\rm cm} = 2m_q$, seen as very sharp spikes in the cross section (PS p. 140).
> 4. At high energy the hadrons appear in jets, in most events two, back to back, with the angular dependence $1 + \cos^2\theta$ of [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-5|Theorem §C8a.8.5]] (PS p. 140).
>
> *Source: the user's PHY 513 notes, Lecture 19 update, §19.4 ("Filled in: the leading one multiplies the cross section by $1 + \alpha_s/\pi$") · PS §5.1, pp. 139–140*

^rem-c8a-9-1

## The ratio R

> [!definition] Definition §C8a.9.1: The Ratio R
> $$
> R \equiv \frac{\sigma(e^+e^- \to \text{hadrons})}{\sigma(e^+e^- \to \mu^+\mu^-)} ,
> $$
>
> the total cross section for producing any strongly interacting particles, relative to muon production, at the same $E_{\rm cm}$.
>
> *Model:* none (an observable); *applies:* any $E_{\rm cm}$; the denominator is taken at high energy, $\frac{4\pi\alpha^2}{3E_{\rm cm}^2}$.
>
> *Source: PHY 513 Lecture 19, slide 24 ("Quark-antiquark production, relative to muon production") · the user's PHY 513 notes, Lecture 19 update, §19.4, Definition "The ratio $R$" · PS §5.1, Figure 5.3 (axis "$R = \sigma(\text{hadrons})/\sigma(\mu^+\mu^-)$")*

^def-c8a-9-1

> [!theorem] Theorem §C8a.9.2: R Counts the Quarks, Weighted by Charge Squared
> At lowest order in QED, away from thresholds and resonances,
>
> $$
> R = \sum_q3Q_q^2 ,
> $$
>
> the sum over all quarks that are **kinematically allowed**, $E_{\rm cm} > 2m_q$. Dividing by the muon cross section cancels $\frac{4\pi\alpha^2}{3E_{\rm cm}^2}$, so $R$ measures $\sum3Q^2$ directly: it is constant between thresholds and steps up when a new quark pair can be made.
>
> *Proof:* each allowed quark contributes [[§C8a.9 Quark–Antiquark Production and the Ratio R#^thm-c8a-9-1|Theorem §C8a.9.1]], and cross sections of distinct final states add; divide by [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-5|Theorem §C8a.8.5]].
>
> *Model:* as [[§C8a.9 Quark–Antiquark Production and the Ratio R#^thm-c8a-9-1|Theorem §C8a.9.1]]; *applies:* as there; every produced quark pair becomes hadrons.
>
> *Source: PHY 513 Lecture 19, slide 24 ("$R = \sum3Q^2$. The sum is over all quarks that are kinematically allowed") · the user's PHY 513 notes, Lecture 19 update, §19.4, Definition "The ratio $R$" · PS §5.1, eq. (5.16) ("where the sum runs over all quarks whose masses are smaller than $E_{\rm cm}/2$")*

^thm-c8a-9-2

> [!example] Example §C8a.9.1: The Values of R
> ![[ph-qft-c8-9-1.svg]]
> *The ratio $R$ against $E_{\rm cm}$, schematic: no data, energy axis not to scale (the user's notes, Lecture 19 update, Figure "Rratio", redrawn). Between thresholds $R$ is flat at $\sum3Q^2$; it steps up when a new quark pair can be made, with narrow resonances just below the open thresholds, the $J/\psi$ for charm and the $\Upsilon$ for bottom. The small upward strong correction is not drawn.*
>
> With $Q_u = Q_c = Q_t = +\frac23$ and $Q_d = Q_s = Q_b = -\frac13$, so that $3Q^2 = \frac43$ or $\frac13$ ([[§C8a.9 Quark–Antiquark Production and the Ratio R#^thm-c8a-9-2|Theorem §C8a.9.2]]):
>
> | energy | quarks produced | $R = \sum3Q^2$ |
> |---|---|---|
> | low | $u$, $d$, $s$ | $3\bigl(\frac49 + \frac19 + \frac19\bigr) = 2$ |
> | above the charm threshold | $u$, $d$, $s$, $c$ | $2 + \frac43 = \frac{10}{3}$ |
> | above the bottom threshold | $u$, $d$, $s$, $c$, $b$ | $\frac{10}{3} + \frac13 = \frac{11}{3}$ |
> | above the top threshold, $E_{\rm cm} \gtrsim 2m_t \approx 346$ GeV | all six | $\frac{11}{3} + \frac43 = 5$ |
>
> The last row is filled in by the user's notes and is the same counting carried one quark further. "Highest energy" on the slide means above the $b\bar b$ threshold and below the $t\bar t$ threshold.
>
> *Model:* as [[§C8a.9 Quark–Antiquark Production and the Ratio R#^thm-c8a-9-2|Theorem §C8a.9.2]]; *applies:* between thresholds, away from resonances.
>
> *Source: PHY 513 Lecture 19, slide 24 ("Low energy: … ⇒ $R = \sum3Q^2 = 2$. High energy: also $c$-quark … $R = \frac{10}{3}$. Highest energy: also $b$-quark … $R = \frac{11}{3}$") · the user's PHY 513 notes, Lecture 19 update, §19.4, Definition "The ratio $R$" (with "Filled in: the top quark, $Q_t = +\frac23$, would add $\frac43$, giving $R = 5$, above roughly $2m_t \approx 346$ GeV") and Figure "Rratio" · PS §5.1, p. 140*

^ex-c8a-9-1

> [!remark] Remark: What the measurement shows
> Slide 25 shows the measured $R$ as a function of $E_{\rm cm}$ up to about 5 GeV, from the review of the Particle Data Group (not reproduced here). At low energy the curve is dominated by resonances, other processes than the production of free quark pairs. Once the three light quarks can be produced and charm cannot, between about 2 and 3.7 GeV, $R$ is flat at about $2$. Then come large and very narrow resonances, the $J/\psi$ family: bound states of $c\bar c$, discovered in 1974. Above them $R$ is flat again at about $\frac{10}{3}$, and higher up, after the $b\bar b$ resonances, at about $\frac{11}{3}$. The measured plateaus lie slightly above these values, by the strong correction of [[§C8a.9 Quark–Antiquark Production and the Ratio R#^rem-c8a-9-1|★ Remark: The strong corrections]].
>
> The plateaus are a fairly direct measurement of how strongly the quarks couple to the photon. They confirm the assignment of electric charges, and they confirm that there are three colours: without the factor $3$ the first two plateaus would be at $\frac23$ and $\frac{10}{9}$.
>
> *Source: PHY 513 Lecture 19, slide 25 ("Plot: the $R$-factor as function of $E_{\rm cm}$. Experiment confirms # colors = 3 and the electric charge assignments of quarks"; the plot is a figure of the Particle Data Group review), and transcript · the user's PHY 513 notes, Lecture 19 update, §19.4, paragraph "Experiment" (the year 1974 is filled in there) · PS §5.1, p. 140 ("experimental verification of the factor of 3 in (5.16) is one piece of evidence for the existence of color") · the values without the factor 3 computed here*

^rem-c8a-9-2

> [!remark] Remark: Each final state has its own cross section
> Muon pairs are only one outcome of an $e^+e^-$ collision. Each final state, $\mu^+\mu^-$, each $q\bar q$, and so on, has its own cross section, and the total is their sum; $R$ is that sum for the quarks, in units of the muon cross section. At higher orders in $\alpha$ each final state receives more diagrams, loops and the emission of additional photons, which correct these results by relative amounts of order $\alpha \approx 1/137$.
>
> *Source: the user's PHY 513 notes, Lecture 19 update, §19.4, paragraph "Asked in the lecture: how much of the probability is $\mu^+\mu^-$?" (the statement on higher orders is filled in there) · PHY 513 Lecture 19, transcript*

^rem-c8a-9-3

> [!remark]- ★ Remark: What PS add
> Beyond the lecture; PS §5.1, pp. 139–141.
> 1. *"R" as a unit.* PS define "1 unit of R" as the cross section $\frac{4\pi\alpha^2}{3E_{\rm cm}^2} = 86.8\ \mathrm{nb}/(E_{\rm cm}\text{ in GeV})^2$ (eq. (5.15); [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^ex-c8a-8-1|Example §C8a.8.1]]) and write $\sigma(e^+e^- \to \text{hadrons}) \to 3\bigl(\sum_iQ_i^2\bigr)\,\mathrm R$ (eq. (5.16)). A cross section in units of R is the ratio of [[§C8a.9 Quark–Antiquark Production and the Ratio R#^def-c8a-9-1|Def. §C8a.9.1]].
> 2. *Data.* PS Figure 5.3 shows measurements between 2.5 and 40 GeV with the three regions of [[§C8a.9 Quark–Antiquark Production and the Ratio R#^ex-c8a-9-1|Example §C8a.9.1]], the prediction $\sum3Q^2$ as solid lines and a prediction with higher-order strong corrections as dotted curves.
> 3. *Quarks and hadrons.* After they are created, the quarks interact through the strong force, producing more quark pairs, and combine into mesons and baryons; the hadrons detected are colourless.
>
> *Source: PS §5.1, pp. 139–141, eqs. (5.15)–(5.16), Figure 5.3*

^rem-c8a-9-4

## Closing Lecture 19

> [!caution] Caution: Slips in the slides and the handwritten notes of Lecture 19
> The user's update lists these (the handwritten pages themselves are not a source here); the slide readings were checked on the slides.
> 1. *Slide 1, title:* cites PS 5.2. The content is PS §5.1 ($e^+e^- \to \mu^+\mu^-$: introduction, including $e^+e^- \to$ hadrons); §5.2, the helicity structure, is Lecture 20.
> 2. *Slide 20 ("Make coordinate system explicit"):* the terms $m_e^2\,k\cdot k'$ and $2m_e^2m_\mu^2$ of [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]] are dropped and $p\cdot p' = 2E^2$ is used without saying so on that slide; both rely on $m_e = 0$, stated on slide 18 ([[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^rem-c8a-8-1|§C8a.8, Remark: Setting the electron mass to zero is a choice]]).
> 3. *Slides 23–24, quark charges:* "$Q = \frac13$ or $Q = \frac23$", "$Q_d = Q_s = \frac13$", "$Q_b = \frac13$". The charges are $-\frac13$ for $d$, $s$, $b$ and $+\frac23$ for $u$, $c$, as said in the lecture; only $Q^2$ enters $R$ ([[§C8a.9 Quark–Antiquark Production and the Ratio R#^ex-c8a-9-1|Example §C8a.9.1]]).
> 4. *Labels:* the update records the subscript as $E_{\rm cms}$ on one slide and $E_{\rm cm}$ elsewhere. On the slides "cms" is the boxed label of the frame on slides 18–19, and the energy is $E_{\rm cm}$ throughout. On slide 22 the "cm" has slipped off the $E^2$ under the square root, which reads $\sqrt{1 - 4m_\mu^2/E^2}$ for $\sqrt{1 - 4m_\mu^2/E_{\rm cm}^2}$ ([[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-4|Theorem §C8a.8.4]]).
> 5. *Slides 12 and 15, the muon trace:* the order of the factors differs from the one the brackets give; the value is the same ([[§C8a.7 The Spin-Averaged Squared Amplitude#^cau-c8a-7-2|§C8a.7, Caution: The order inside the muon trace on the slide]]).
> 6. *Notes:* the first line of $\frac14\sum|\mathcal M|^2 = \frac{8e^4}{q^2}(\cdots)$ should have $q^4$, as in the line after it ([[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]]).
> 7. *Notes:* $|\mathbf k|/E$ is written $\sqrt{1 - m^2/4E_{\rm cm}}$. It is $\sqrt{1 - m_\mu^2/E^2} = \sqrt{1 - 4m_\mu^2/E_{\rm cm}^2}$ ([[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-1|Theorem §C8a.8.1]]).
> 8. *Notes:* $\frac12\operatorname{tr}\{\gamma^\mu, \gamma^\mu\}$ should be $\frac12\operatorname{tr}\{\gamma^\mu, \gamma^\nu\}$ ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]]); and $Q_d = Q_s = \frac13$, $Q_b = \frac13$ as on the slides (the notes' "$Q = \pm\frac13, \pm\frac23$" covers quarks and antiquarks).
>
> *Source: the user's PHY 513 notes, Lecture 19 update, §19.5, Caution "Slips in the slides and the handwritten notes"; §19.2, Caution "The order inside the muon trace on the slide" · PHY 513 Lecture 19, slides 1, 12, 15, 18, 20, 22–24 · recorded in `qft-C/ERRATA.md`*

^cau-c8a-9-1

> [!remark] Remark: Lecture 19 at a glance
> The summary of the user's notes (Principle "$e^+e^- \to \mu^+\mu^-$"), each line with its home; the six steps of the computation are [[P8 Unpolarized Cross Section from Diagrams]].
>
> | statement | formula | home |
> |---|---|---|
> | one diagram, through an off-shell photon with $q^2 = E_{\rm cm}^2$ | $i\mathcal M = \frac{ie^2}{q^2}\bigl[\bar v(p')\gamma^\mu u(p)\bigr]\bigl[\bar u(k)\gamma_\mu v(k')\bigr]$ | [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2\|Theorem §C8a.6.2]], [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-3\|Theorem §C8a.6.3]], [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^def-c8a-6-2\|Def. §C8a.6.2]] |
> | conjugation reverses a bilinear | $(\bar v\gamma^\mu u)^\ast = \bar u\gamma^\mu v$ | [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-1\|Theorem §C8a.7.1]] |
> | spin averaging turns each fermion line into a trace | $\frac14\sum\lvert\mathcal M\rvert^2 = \frac{e^4}{4q^4}\operatorname{tr}[(\slashed p' - m_e)\gamma^\mu(\slashed p + m_e)\gamma^\nu]\operatorname{tr}[(\slashed k + m_\mu)\gamma_\mu(\slashed k' - m_\mu)\gamma_\nu]$ | [[§C8a.7 The Spin-Averaged Squared Amplitude#^def-c8a-7-1\|Def. §C8a.7.1]], [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-3\|Theorem §C8a.7.3]], [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-4\|Theorem §C8a.7.4]] |
> | trace theorems | $\operatorname{tr}\gamma^\mu\gamma^\nu = 4g^{\mu\nu}$; odd traces vanish; $\operatorname{tr}\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma = 4(g^{\mu\nu}g^{\rho\sigma} - g^{\mu\rho}g^{\nu\sigma} + g^{\mu\sigma}g^{\nu\rho})$ | [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3\|Theorem §C5a.13.3]] |
> | the invariant form | $\frac14\sum\lvert\mathcal M\rvert^2 = \frac{8e^4}{q^4}\bigl[(p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k) + m_e^2\,k\cdot k' + m_\mu^2\,p\cdot p' + 2m_e^2m_\mu^2\bigr]$ | [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6\|Theorem §C8a.7.6]] |
> | with $m_e = 0$, in the centre-of-mass frame | $\frac{d\sigma}{d\Omega} = \frac{\alpha^2}{4E_{\rm cm}^2}\,\beta\,\bigl[(1 + \frac{4m_\mu^2}{E_{\rm cm}^2}) + (1 - \frac{4m_\mu^2}{E_{\rm cm}^2})\cos^2\theta\bigr]$ | [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-3\|Theorem §C8a.8.3]], [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-4\|Theorem §C8a.8.4]] |
> | total cross section at high energy | $\sigma_{\rm tot} \to \frac{4\pi\alpha^2}{3E_{\rm cm}^2}$ | [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-5\|Theorem §C8a.8.5]], [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-6\|Theorem §C8a.8.6]] |
> | quarks: $\times3Q^2$; three colours and the quark charges confirmed | $R = \sum3Q^2 = 2,\ \frac{10}{3},\ \frac{11}{3}$ | [[§C8a.9 Quark–Antiquark Production and the Ratio R#^thm-c8a-9-1\|Theorem §C8a.9.1]], [[§C8a.9 Quark–Antiquark Production and the Ratio R#^thm-c8a-9-2\|Theorem §C8a.9.2]], [[§C8a.9 Quark–Antiquark Production and the Ratio R#^ex-c8a-9-1\|Example §C8a.9.1]] |
>
> *Source: the user's PHY 513 notes, Lecture 19 update, §19.6, Principle "$e^+e^- \to \mu^+\mu^-$"*

^rem-c8a-9-5

> [!remark]- Connections
> - The quark cross section is the muon one with a charge and a multiplicity: the whole computation of [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon|§C8a.6]]–[[§C8a.8 The Unpolarized Cross Section for Muon Pair Production|§C8a.8]] is reused — [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-5|Theorem §C8a.8.5]], [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]].
> - Summing over colours is a sum over unobserved final states, like the sum over final spins — [[§C8a.7 The Spin-Averaged Squared Amplitude#^def-c8a-7-1|Def. §C8a.7.1]], [[§C6b.3 The Cross Section#^def-c6b-3-5|Def. §C6b.3.5]].
> - The narrow resonances below each threshold are unstable particles in the annihilation channel; the shape of such a peak is the Breit–Wigner form — [[§C6b.7 The Width in the Propagator#^thm-c6b-7-4|Theorem §C6b.7.4]], [[§C6b.7 The Width in the Propagator#^mod-c6b-7-1|Model §C6b.7.1]].
> - Thresholds: a pair can be produced only for $E_{\rm cm} \ge 2m_q$ — [[§C6b.3 The Cross Section#^thm-c6b-3-12|Theorem §C6b.3.12]].
> - The procedure of the lecture, from diagrams to the cross section — [[P8 Unpolarized Cross Section from Diagrams]], built on [[P6 Tree Amplitude from a Lagrangian]] and [[P7 From ℳ to σ or Γ]].
> - Forward: the helicity structure of $e^+e^- \to \mu^+\mu^-$ (Lecture 20, PS §5.2) — [[§C8b.6 Helicity Conservation at the QED Vertex|§C8b.6]]–[[§C8b.7 Polarized Cross Sections for Muon Pair Production|§C8b.7]]; crossing symmetry and electron–muon scattering (Lecture 21, PS §5.4) — [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution|§C8a.12]]–[[§C8a.14 Crossing Symmetry and Mandelstam Variables|§C8a.14]]; Compton scattering (Lecture 22, PS §5.5) — [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square|§C8a.16]]–[[§C8a.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy|§C8a.18]].
