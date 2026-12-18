---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C15
tags: [chapter, quantum-field-theory]
---
# C15 QED Processes with External Photons
← [[· C14 QED Processes with Fermion Lines]] · ↑ [[Quantum Field Theory]] · [[· C16 Helicity Amplitudes and Polarized Scattering]] →

**Builds on:** [[· C1 Preliminaries|C1 Preliminaries]] (4), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (22), [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (7), [[· C4 Two-Point Functions, Causality and Propagators|C4 Two-Point Functions, Causality and Propagators]] (12), [[· C6 The Quantum Vector Field|C6 The Quantum Vector Field]] (12), [[· C7 Spinors and the Dirac Equation|C7 Spinors and the Dirac Equation]] (51), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (6), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (11), [[· C10 The S-Matrix and Observables|C10 The S-Matrix and Observables]] (26), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (17), [[· C12 Feynman Rules for Fermions|C12 Feynman Rules for Fermions]] (29), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (111), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (30), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (4), [[· C18 Path-Integral Quantization|C18 Path-Integral Quantization]] (3), [[· CA Mathematical Methods|CA Mathematical Methods]] (6)
**Used by:** [[· C2 Classical Field Theory|C2 Classical Field Theory]] (1), [[· C6 The Quantum Vector Field|C6 The Quantum Vector Field]] (7), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (2), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (2), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (4), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (21), [[· C18 Path-Integral Quantization|C18 Path-Integral Quantization]] (3), [[· C19 Radiative Corrections, Renormalization and Effective Field Theory|C19 Radiative Corrections, Renormalization and Effective Field Theory]] (2)

C15 computes the **QED processes with external photons**, with the Feynman rules of [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13]]: the polarization vectors of the photons, the sum over their polarizations by the Ward identity, and a virtual electron between the two vertices. Lecture 22 ("Compton Scattering", 23 Nov 2026; PS §5.5; the user's notes, Lecture 22 update) is the first process with external photons and a virtual electron, $\gamma e^- \to \gamma e^-$: the two diagrams and their relative sign, the simplification $(\slashed p + m)\gamma^\nu u(p) = 2p^\nu u(p)$, and the square as one trace of eight $\gamma$'s for each of four terms, evaluated to $2e^4\bigl[\frac{p\cdot k'}{p\cdot k} + \frac{p\cdot k}{p\cdot k'} + 2m^2\bigl(\frac{1}{p\cdot k} - \frac{1}{p\cdot k'}\bigr) + m^4\bigl(\frac{1}{p\cdot k} - \frac{1}{p\cdot k'}\bigr)^2\bigr]$ (§C15.2–§C15.3); the Ward identity $k_\mu\mathcal M^\mu(k) = 0$ from current conservation and the replacement $\sum\epsilon^\ast_\mu\epsilon_\nu \to -g_{\mu\nu}$ for external photons (§C15.1); the Compton formula, the Klein–Nishina and Thomson cross sections, and at high energy the backward peak with $\sigma \simeq \frac{2\pi\alpha^2}{s}\log\frac{s}{m^2}$ (§C15.4). The helicity suppression of that peak and inverse Compton scattering are in [[· C16 Helicity Amplitudes and Polarized Scattering|C16]] (§C16.5). The Ward identity is verified on the Compton amplitude by explicit computation: for the incoming photon as in Problem Set 12, Problem 1 (the user's solution, 2026-12-02), for the outgoing one by Yu's route, with what each diagram leaves alone (a photon momentum next to an on-shell spinor is an inverse propagator, so each diagram gives the vertex without that photon, with opposite signs) in §C15.2, and the same identity on an internal photon line in §C15.1. Problem Set 13, Problem 3 (the user's solution, 2026-12-07), is pair annihilation into two photons, $e^-e^+ \to \gamma\gamma$: the $t$- and the $u$-channel diagram, their relative plus sign from the operator order, the amplitude, and, added, its symmetry under the exchange of the photons and the Ward identity for each photon (§C15.5); then the square by crossing from Compton scattering, with one minus sign for the one crossed fermion, $2e^4\bigl(\frac ut + \frac tu\bigr)$ at zero mass, the cross section $\frac{d\sigma}{d\Omega} = \frac{\alpha^2}{s}\frac{1 + \cos^2\theta}{\sin^2\theta}$, and the two identical photons counted once; added: the Compton result in Mandelstam variables and, beyond the problem set (★), the result with the electron mass kept (§C15.6). A starred section, from Appendix B of the user's notes (reference material, not from a lecture; the course has not treated scalar QED), continues [[§C11.11 Feynman Rules from the Lagrangian|§C11.11]] to interactions with derivatives: the momentum rule $\partial_\mu \to -ip_\mu$ for a momentum flowing into the vertex, scalar QED with its vertices $-ie(p + p')^\mu$ and $2ie^2g^{\mu\nu}$, the slow-particle limit, and the interaction Hamiltonian, which is not $-\mathcal L_{\rm int}$ there (★ §C15.7).

**Lectured and not lectured.** Lectured: §C15.1–§C15.4 (Lecture 22), with the explicit checks of the Ward identity in §C15.2 from Problem Set 12, Problem 1. From a problem set, not from a lecture: §C15.5–§C15.6 (Problem Set 13, Problem 3; ★ the result with the electron mass kept). ★ §C15.7 is reference material from Appendix B of the user's notes; the lectures have not treated scalar QED. From the optional Problem Set 15, Problem 4: §C15.8, scalar Compton scattering (the Noether current, the gauge transformation, the three diagrams, the amplitude and the Ward identity; ★ its polarization sum and cross section).

**History.** Split from the single QED chapter on 2026-12-10 (old §C13.16–§C13.18 → §C15.1–§C15.3, old §C13.25–§C13.27★ → §C15.4–§C15.6★; user decision). Restructured on 2026-12-10 to one structure for every process: the Ward identity first (old §C15.2 → §C15.1, its checks on the Compton amplitude moved to §C15.2), Compton scattering in three stages (old §C15.1, §C15.3 → §C15.2–§C15.4), old §C15.4–§C15.6★ → §C15.5–§C15.7★.

## How C15 relates to Yu and PS
For Lecture 22 the reading is PS §5.5, which the lecture follows, with Yu §8.6, who writes out the traces, the phase space and the helicity amplitudes in full; for Problem Set 13, Problem 3, the end of PS §5.5 with Yu §8.6.4 (pair annihilation into two photons by crossing, both with the mass kept); for ★ §C15.7, Yu §11.4.3 (scalar QED by the path integral) and PS Problem 9.1; for §C15.8, the first pages of Yu §11.4.3, (11.468)–(11.481), and his example $\phi\bar\phi \to \gamma\gamma$, (11.502)–(11.508).

| Section | Lecture, slides | Yu § and eqs. | Yu's setting | PS |
|---|---|---|---|---|
| §C15.1, §C15.2 (checks) | 22: slides 3, 9, 12–18; Problem Set 12, Problem 1 | §8.6.1, (8.325)–(8.347); Exercise 8.4 | the transverse polarization sum with the vector $n$; the current argument and the Ward identity, with its gap noted; the gauge-transformation view; the replacement by $-g_{\mu\nu}$; the check on the Compton amplitude for the outgoing photon (the incoming one left as an exercise); the identity on an internal photon line | §5.5, pp. 159–161, (5.75)–(5.80) |
| §C15.2–§C15.3 | 22: slides 2–10 | §8.6, (8.321)–(8.324); §8.6.2, (8.348)–(8.349), (8.380)–(8.383) | the two diagrams with the labels $k_1, k_2 \to p_1, p_2$; the simplification with the Dirac equation; the four traces and the unpolarized squared amplitude | §5.5, pp. 158–162, (5.74), (5.81)–(5.82), (5.87) |
| §C15.4 | 22: slides 20–27 | §8.6, (8.319)–(8.320); §8.6.2, (8.384)–(8.401), Figures 8.13–8.14; §8.6.3, (8.402)–(8.411) | Compton's formula, lab kinematics and phase space, Klein–Nishina with a plot for three energies, Thomson; centre-of-mass invariants, the backward divergence and its mass regulator | §5.5, pp. 162–164, (5.88)–(5.96) |
| §C15.5 | — (Problem Set 13, Problem 3(a)–(b)) | §8.6.4, Fig. 8.16; §7.1.2, (7.83)–(7.89) | the two diagrams; the relative plus sign for two identical bosons, in Yukawa theory | §5.5, p. 168 (the two diagrams) |
| §C15.6 | 22 (the Compton result); Problem Set 13, Problem 3(c)–(d) | §8.6.2, (8.350)–(8.383); §8.6.4, (8.461)–(8.468), Fig. 8.17 | the Compton traces through $s$ and $u$; the crossing substitution, the result and the centre-of-mass cross section with the mass kept, $\mathcal S = 2$, the JADE data | §5.5, (5.83)–(5.87), (5.105)–(5.108), Fig. 5.7 |
| §C15.7★ | — (the user's notes, Appendix B) | §11.4.3, (11.482), (11.487)–(11.495) and the closing remark | scalar QED by the path integral; the momentum rule for derivatives; vertices $-iQ_\phi e(p_\mu + q_\mu)$ and $2iQ_\phi^2e^2g_{\mu\nu}$; the non-covariant term of $\mathcal H_I$ | Problem 9.1 (named as reading by the appendix) |
| §C15.8 | — (Problem Set 15, Problem 4) | §11.4.3, (11.468)–(11.481), (11.502)–(11.508) | the electromagnetic current of scalar QED, which contains $A^\mu$; $\phi\bar\phi \to \gamma\gamma$ with three diagrams and its Ward identity, which fails without the four-point vertex | — |

## Processes in C15
Each process is set out in up to three stages, *diagrams and amplitude*, *the squared amplitude*, *cross section and limits*, with the same headings inside every process section (Setup · Diagrams · Amplitude · Checks on the amplitude · Squared amplitude · Kinematics · Cross section · Limits and checks · Related processes). "—": not worked out in the notes.

| Process | Diagrams and amplitude | Squared amplitude | Cross section and limits | Other versions |
|---|---|---|---|---|
| Compton scattering e⁻γ → e⁻γ | [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude\|§C15.2]]: [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-1\|Theorem §C15.2.1]], [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-5\|Theorem §C15.2.5]]; Ward checks [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-7\|Theorem §C15.2.7]], [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-8\|Theorem §C15.2.8]] | [[§C15.3 Compton Scattering꞉ the Squared Amplitude\|§C15.3]]: [[§C15.3 Compton Scattering꞉ the Squared Amplitude#^thm-c15-3-2\|Theorem §C15.3.2]]; in s, t, u [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-6\|Corollary §C15.6.6]] | [[§C15.4 Compton Scattering꞉ Cross Section and Limits\|§C15.4]]: [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-4\|Theorem §C15.4.4]], [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-5\|Theorem §C15.4.5]], [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-8\|Theorem §C15.4.8]] | helicity: [[§C16.5 Helicity Suppression in Backward Compton Scattering\|§C16.5]] |
| e⁺e⁻ → γγ | [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude\|§C15.5]]: [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude#^thm-c15-5-6\|Theorem §C15.5.6]] | [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section\|§C15.6]]: [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-5\|Theorem §C15.6.5]], [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-7\|★ Theorem §C15.6.7]] | [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section\|§C15.6]]: [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-9\|Theorem §C15.6.9]], [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-10\|Theorem §C15.6.10]] | — |
| scalar Compton scattering γφ → γφ | [[§C15.8 Scalar Compton Scattering\|§C15.8]]: [[§C15.8 Scalar Compton Scattering#^ex-c15-8-1\|Example §C15.8.1]], [[§C15.8 Scalar Compton Scattering#^thm-c15-8-6\|Theorem §C15.8.6]]; Ward checks [[§C15.8 Scalar Compton Scattering#^thm-c15-8-8\|Theorem §C15.8.8]], [[§C15.8 Scalar Compton Scattering#^thm-c15-8-9\|Theorem §C15.8.9]], [[§C15.8 Scalar Compton Scattering#^thm-c15-8-10\|Corollary §C15.8.10]] | [[§C15.8 Scalar Compton Scattering#^thm-c15-8-11\|★ Theorem §C15.8.11]] | [[§C15.8 Scalar Compton Scattering#^thm-c15-8-12\|★ Theorem §C15.8.12]] | crossed, φφ̄ → γγ: [[§C15.8 Scalar Compton Scattering#^thm-c15-8-13\|★ Corollary §C15.8.13]] |

General tool: the Ward identity and the polarization sum, [[§C15.1 The Ward Identity and the Sum over Photon Polarizations|§C15.1]].

## Sections
- [[§C15.1 The Ward Identity and the Sum over Photon Polarizations]] — PHY 513 Lecture 22 (23 Nov 2026), slides 3, 9, 12–18; 513 notes, Lecture 22 update, §22.2; PS §5.5, pp. 159–161, (5.75)–(5.80); Yu §8.6.1
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude]] — PHY 513 Lecture 22 (23 Nov 2026), slides 2–10; 513 notes, Lecture 22 update, §22.1; PS §5.5, pp. 158–162, (5.74), (5.81)–(5.82), (5.87); Yu §8.6, (8.321)–(8.324), §8.6.2
- [[§C15.3 Compton Scattering꞉ the Squared Amplitude]] — PHY 513 Lecture 22 (23 Nov 2026), slides 2–10; 513 notes, Lecture 22 update, §22.1; PS §5.5, pp. 158–162, (5.74), (5.81)–(5.82), (5.87); Yu §8.6, (8.321)–(8.324), §8.6.2
- [[§C15.4 Compton Scattering꞉ Cross Section and Limits]] — PHY 513 Lecture 22 (23 Nov 2026), slides 20–27; 513 notes, Lecture 22 update, §22.3–§22.4; PS §5.5, pp. 162–164, (5.88)–(5.96); Yu §8.6.2–§8.6.3
- [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude]] — PHY 513 Problem Set 13, Problem 3(a)–(b) (the user's solution, 2026-12-07); PS §5.5, p. 168; Yu §8.6.4, Fig. 8.16
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section]] — PHY 513 Problem Set 13, Problem 3(c)–(d) (the user's solution, 2026-12-07); PS §5.5, (5.83)–(5.87), (5.105)–(5.108); Yu §8.6.2, (8.350)–(8.383); §8.6.4, (8.461)–(8.468)
- [[§C15.7★ Derivative Couplings and Scalar QED]] — 513 notes Appendix B (2026-11-14), section "Derivative couplings"; Yu §11.4.3, (11.482), (11.487)–(11.495)
- [[§C15.8 Scalar Compton Scattering]] — PHY 513 Problem Set 15 (optional), Problem 4; Yu §11.4.3, (11.468)–(11.481), (11.502)–(11.508)

## Principles
- [[§C15.7★ Derivative Couplings and Scalar QED#^pr-c15-7-1|§C15.7.1]] Derivatives in the Vertex

## Theorems
- [[§C15.1 The Ward Identity and the Sum over Photon Polarizations#^thm-c15-1-1|§C15.1.1]] The Physical Sum and the Invariant Sum
- [[§C15.1 The Ward Identity and the Sum over Photon Polarizations#^thm-c15-1-2|§C15.1.2]] The Ward Identity
- [[§C15.1 The Ward Identity and the Sum over Photon Polarizations#^thm-c15-1-3|§C15.1.3]] The Polarization Sum for External Photons
- [[§C15.1 The Ward Identity and the Sum over Photon Polarizations#^thm-c15-1-4|§C15.1.4]] Amplitudes Are Unchanged by the Shift ε(k) → ε(k) + c k
- [[§C15.1 The Ward Identity and the Sum over Photon Polarizations#^thm-c15-1-5|§C15.1.5]] The Ward Identity on an Internal Photon Line
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-1|§C15.2.1]] The Amplitude for Compton Scattering
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-2|§C15.2.2]] The Two Compton Diagrams Have the Same Sign
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-3|§C15.2.3]] The Denominators of the Two Propagators
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^lem-c15-2-4|§C15.2.4]] The Dirac Equation Simplifies the Numerator
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-5|§C15.2.5]] The Simplified Compton Amplitude
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-6|§C15.2.6]] The Ward Identity for the Compton Amplitude
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-7|§C15.2.7]] The Ward Identity on the Compton Amplitude, Incoming Photon
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-8|§C15.2.8]] The Ward Identity on the Compton Amplitude, Outgoing Photon
- [[§C15.2 Compton Scattering꞉ Diagrams and Amplitude#^thm-c15-2-9|§C15.2.9]] What Each Compton Diagram Leaves Behind
- [[§C15.3 Compton Scattering꞉ the Squared Amplitude#^thm-c15-3-1|§C15.3.1]] The Square Is One Trace of Eight γ's for Each Term
- [[§C15.3 Compton Scattering꞉ the Squared Amplitude#^thm-c15-3-2|§C15.3.2]] The Spin- and Polarization-Averaged Squared Amplitude of Compton Scattering
- [[§C15.3 Compton Scattering꞉ the Squared Amplitude#^thm-c15-3-3|§C15.3.3]] The Result Depends on Two Invariants
- [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-1|§C15.4.1]] The Compton Formula
- [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-2|§C15.4.2]] Two-Body Phase Space in the Lab Frame
- [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-3|§C15.4.3]] The Squared Amplitude in the Lab Frame
- [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-4|§C15.4.4]] The Klein–Nishina Formula
- [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-5|§C15.4.5]] The Thomson Limit
- [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-6|§C15.4.6]] The Invariants in the Centre-of-Mass Frame
- [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-7|§C15.4.7]] At High Energy Compton Scattering Peaks in the Backward Direction
- [[§C15.4 Compton Scattering꞉ Cross Section and Limits#^thm-c15-4-8|§C15.4.8]] The Electron Mass Keeps the Total Cross Section Finite
- [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude#^thm-c15-5-1|§C15.5.1]] The Invariants of Pair Annihilation into Two Photons
- [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude#^thm-c15-5-2|§C15.5.2]] The Two Diagrams of Pair Annihilation into Two Photons
- [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude#^thm-c15-5-3|§C15.5.3]] Which Field Contracts with Which External Particle
- [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude#^thm-c15-5-4|§C15.5.4]] The Two Annihilation Diagrams Have the Same Sign
- [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude#^thm-c15-5-5|§C15.5.5]] The Contraction Values for Pair Annihilation into Two Photons
- [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude#^thm-c15-5-6|§C15.5.6]] The Amplitude for Pair Annihilation into Two Photons
- [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude#^thm-c15-5-7|§C15.5.7]] The Amplitude Is Symmetric under the Exchange of the Two Photons
- [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude#^thm-c15-5-8|§C15.5.8]] The Ward Identity Holds for Each Photon, and Only with the Relative Plus Sign
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-1|§C15.6.1]] The Compton Result Quoted from Class
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-2|§C15.6.2]] The Squares of the Annihilation and the Compton Amplitude as Traces
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-3|§C15.6.3]] Crossing Compton Scattering into Pair Annihilation
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-4|§C15.6.4]] One Crossed Fermion Gives One Minus Sign, a Crossed Photon None
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-5|§C15.6.5]] The Spin- and Polarization-Averaged Squared Amplitude of Pair Annihilation at Zero Mass
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-6|§C15.6.6]] Compton Scattering in Mandelstam Variables, and Crossing as the Exchange of s and t
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-7|§C15.6.7]] ★ Pair Annihilation into Two Photons with the Electron Mass Kept
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-8|§C15.6.8]] The Cross Section of Massless Pair Annihilation in Mandelstam Variables
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-9|§C15.6.9]] The Angular Distribution of Massless Pair Annihilation
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-10|§C15.6.10]] Two Identical Photons: θ and π − θ Are the Same Final State
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-11|§C15.6.11]] The Summed Square Is Symmetric under t ↔ u
- [[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section#^thm-c15-6-12|§C15.6.12]] ★ The Total Cross Section of Pair Annihilation into Two Photons
- [[§C15.7★ Derivative Couplings and Scalar QED#^thm-c15-7-3|§C15.7.3]] The Interaction Lagrangian of Scalar QED
- [[§C15.7★ Derivative Couplings and Scalar QED#^thm-c15-7-4|§C15.7.4]] The Three-Point Vertex of Scalar QED
- [[§C15.7★ Derivative Couplings and Scalar QED#^thm-c15-7-5|§C15.7.5]] The Four-Point (Seagull) Vertex of Scalar QED
- [[§C15.7★ Derivative Couplings and Scalar QED#^thm-c15-7-6|§C15.7.6]] For a Slow Particle the Scalar Vertex Is the Dirac Vertex
- [[§C15.7★ Derivative Couplings and Scalar QED#^thm-c15-7-7|§C15.7.7]] The Interaction Hamiltonian of Scalar QED Has a Non-Covariant Term
- [[§C15.7★ Derivative Couplings and Scalar QED#^lem-c15-7-8|§C15.7.8]] The Time-Ordered Product of Two Time Derivatives Has a Contact Term
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-2|§C15.8.2]] The Noether Current of Scalar QED
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-3|§C15.8.3]] The Current of Scalar QED Contains the Photon Field and Is the Source of Maxwell's Equations
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-4|§C15.8.4]] The Gauge Transformation of the Photon Field and of the Covariant Derivative
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-5|§C15.8.5]] The Current Is Gauge Invariant; Its Two Parts Are Not
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-6|§C15.8.6]] The Amplitude for Scalar Compton Scattering
- [[§C15.8 Scalar Compton Scattering#^lem-c15-8-7|§C15.8.7]] A Photon Momentum Contracted with the Scalar Vertex Is a Difference of Two Inverse Propagators
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-8|§C15.8.8]] The Ward Identity for Scalar Compton Scattering, Incoming Photon
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-9|§C15.8.9]] The Ward Identity for Scalar Compton Scattering, Outgoing Photon
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-10|§C15.8.10]] The Seagull Diagram Is Required by the Ward Identity
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-11|§C15.8.11]] ★ The Polarization-Averaged Squared Amplitude of Scalar Compton Scattering
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-12|§C15.8.12]] ★ The Cross Section of Scalar Compton Scattering
- [[§C15.8 Scalar Compton Scattering#^thm-c15-8-13|§C15.8.13]] ★ Pair Annihilation of Scalars into Two Photons, by Crossing

## Models
- [[§C15.7★ Derivative Couplings and Scalar QED#^mod-c15-7-2|§C15.7.2]] Scalar QED
- [[§C15.8 Scalar Compton Scattering#^mod-c15-8-1|§C15.8.1]] Scalar Compton Scattering at Order e²
