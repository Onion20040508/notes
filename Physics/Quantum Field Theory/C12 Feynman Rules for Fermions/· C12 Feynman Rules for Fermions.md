---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C12
tags: [chapter, quantum-field-theory]
---
# C12 Feynman Rules for Fermions
← [[· C11 Feynman Rules for Amplitudes]] · ↑ [[Quantum Field Theory]] · [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator]] →

**Builds on:** [[· C1 Preliminaries|C1 Preliminaries]] (2), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (3), [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (9), [[· C4 Two-Point Functions, Causality and Propagators|C4 Two-Point Functions, Causality and Propagators]] (9), [[· C5 Poincaré Symmetry and Covariant Fields|C5 Poincaré Symmetry and Covariant Fields]] (2), [[· C7 Spinors and the Dirac Equation|C7 Spinors and the Dirac Equation]] (41), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (63), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (45), [[· C10 The S-Matrix and Observables|C10 The S-Matrix and Observables]] (34), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (85), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (14), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (16), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (8), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (2), [[· CA Mathematical Methods|CA Mathematical Methods]] (31)
**Used by:** [[· C1 Preliminaries|C1 Preliminaries]] (1), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (1), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (4), [[· C10 The S-Matrix and Observables|C10 The S-Matrix and Observables]] (1), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (17), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (71), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (57), [[· C15 QED Processes with External Photons|C15 QED Processes with External Photons]] (29), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (25), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (2), [[· C19 Radiative Corrections, Renormalization and Effective Field Theory|C19 Radiative Corrections, Renormalization and Effective Field Theory]] (4)

C12 states the **Feynman rules for theories with fermions** (Lecture 17, "Yukawa Theory", PS §4.1 and §4.7; the user's notes, Lecture 17 update), rebuilt on 2026-11-05 after Yu §7.1–§7.2 so that §C12.2–§C12.5 and §C12.8 mirror C11 §C11.2–§C11.6 box by box (the second order of §C11.5 is spread over §C12.5–§C12.7), each fermion box naming its scalar twin: Yukawa theory, the vertex $-ig$ read off $\mathcal L_{\rm int}$, fermion-number arrows and renormalizability (§C12.1); the four external fermion wave functions $u$, $\bar u$, $\bar v$, $v$, several fields on one state contracted from the inside out, the $n!$ contractions of identical fermions with the signs of the permutations, and fermion lines as spinor chains (§C12.2); Wick's theorem with fermion signs, the sign of a term as a count of crossing contractions, and Yu's contraction rule (§C12.3); first order: the Wick split, ★ the eight three-leg matrix elements, the rules read off them, no $\frac{1}{3!}$ at the vertex, the kinematic filter (two of ten processes), the decay $\phi \to f\bar f$ and ★ its width, internal lines, real and virtual particles, loops, the $-1$ and trace of a closed fermion loop with ★ the tadpoles, and no symmetry factors (§C12.4); second order: the fourteen Wick terms, the $\frac{1}{2!}$, and ★ disconnected terms, self-energies, closed loops and bubbles (§C12.5); fermion–fermion scattering, $ff \to ff$, with its two diagrams and their relative minus sign from Fermi statistics (§C12.6, a process section; its squared amplitude by traces and its cross section, Problem Set 15 (optional), Problem 3, are in §C12.10, appended on 2026-12-18); ★ $f\bar f \to f\bar f$, ★ $f\bar f \to \phi\phi$, the relative-sign rule and the interference term (§C12.7); the momentum-space rules for $i\mathcal M$, with only the vertex theory-specific and relative signs still taken from the contractions (§C12.8); and the nonrelativistic limit: the nonrelativistic amplitude, the Born comparison $i\mathcal M_{\rm NR} = -i\tilde V(\mathbf q)$ and the attractive Yukawa potential (§C12.9, PS pp. 121–123, written ahead of the lecture and taught in Lecture 18, Part C). The QED rules of Lecture 18 are in [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator]] (user decision 2026-11-09: C12 stays Yukawa only). The logic of the rules is that of [[· C11 Feynman Rules for Amplitudes]] and §C10.1; the Dirac propagator $S_F$ is [[§C8.8 Green's Functions and the Dirac Feynman Propagator#^thm-c8-8-3|Theorem §C8.8.3]] (derived there from the mode expansion and from $D_F$). Restructured on 2026-12-10 to one structure for every process (old §C12.5 → §C12.5 Wick terms, loops and bubbles, §C12.6 fermion–fermion scattering, §C12.7 relative signs; old §C12.6–§C12.7 → §C12.8–§C12.9).

## How C12 relates to Yu and PS
C12 follows Yu §7.1–§7.2 in its structure (user decision 2026-11-05, as C11 follows Yu ch. 7 for scalars) and the lecture and the user's notes in its taught content; Yu-only material is starred. Yu develops Yukawa theory from first-order $T$-matrix elements, with his bras written in the order of the labels ((7.12), an overall sign different from PS (4.118) and the vault), and lists the momentum-space rules in §7.2; fermionic Wick contractions are in his §6.3, the Dirac propagator in §6.4.5. PS §4.7 is the lecture's reading.

| Section | Mirrors | Yu § and eqs. | Yu's setting | PS |
|---|---|---|---|---|
| §C12.1 | — | §6.1, (6.6)–(6.12); §7.1, (7.1)–(7.5), (7.28), pp. 265–267; §7.2, p. 288 | $\mathcal L_Y = -\kappa\phi\bar\psi\psi$; vertex $-i\kappa\int d^4x$, $i\mathcal L_Y$ with the fields stripped; fermion-number flow | §4.1, (4.9), p. 80; §4.7, (4.112), pp. 115, 120 |
| §C12.2 | §C11.2 | §6.3, (6.138)–(6.139); §6.4.5, (6.254)–(6.256); §7.1, (7.8)–(7.20), (7.25)–(7.33); §7.1.2, (7.79)–(7.80) | contractions with initial and final particles, inside out; $n!$ contractions with signs; lines against the arrow | §4.7, (4.114), p. 118 (rule 3), (4.117) |
| §C12.3 | §C11.3 | §6.3, (6.140)–(6.144), §6.3.2; §6.4.5, (6.257)–(6.258); §7.1, p. 268, (7.30) | Wick with signs $\epsilon_{ab}$; boxed contraction rule | §4.7, (4.105)–(4.111), (4.118) |
| §C12.4 | §C11.4 | §7.1.1, (7.6)–(7.7), (7.21)–(7.58), Fig. 7.1–7.2, pp. 264–273; p. 285 | the ten first-order elements; position-space rules; filter p. 272; width of $\phi \to \psi\bar\psi$; internal lines, real and virtual, loops; tadpoles, closed loop $-1$ | §4.7, p. 118, pp. 119–120, (4.120) |
| §C12.5 | §C11.5 | §7.1.2, (7.59)–(7.103), Fig. 7.3–7.11, pp. 273–287 | the 14 second-order terms; $1/n!$ box p. 275; self-energies, loops $n = 2, 3$, bubbles | §4.7, (4.113)–(4.119) |
| §C12.6 | §C11.5 | §7.1.2, (7.78)–(7.82), Fig. 7.4–7.5 | $\psi\psi \to \psi\psi$ | §4.7, (4.113)–(4.119) |
| §C12.7 | §C11.5 | §7.1.2, (7.74)–(7.77), (7.83)–(7.89); §7.2, (7.105)–(7.107) | $\psi\bar\psi \to \psi\bar\psi$, $\psi\bar\psi \to \phi\phi$; relative signs | §4.7, p. 120 |
| §C12.8 | §C11.6 | §7.2, rules 1–12 (pp. 287–288), (7.104)–(7.107) | momentum-space rules; only rule 9 theory-specific; relative signs from the contractions | §4.7, p. 118 (rules 1–6), pp. 118–120 |
| §C12.9 | — | §8.4.3, (8.251)–(8.257), (8.279)–(8.287) | Yukawa potential after the Coulomb one; $\mathcal M_{\rm NR}$; Born comparison | §4.7, (4.121)–(4.128) |
| §C12.10 | — | — | not in Yu; the official solution of Problem Set 9, Problem 4(b)–(d): the spin average of $ff \to ff$ by traces, $3g^4$, $\sigma = 3g^4/(32\pi s)$ | §4.5, p. 108 (identical final particles) |

## Processes in C12
Each process is set out in up to three stages, *diagrams and amplitude*, *the squared amplitude*, *cross section and limits*, with the same headings inside every process section (Setup · Diagrams · Amplitude · Checks on the amplitude · Squared amplitude · Kinematics · Cross section · Limits and checks · Related processes). "—": not worked out in the notes.

| Process | Diagrams and amplitude | Squared amplitude | Cross section and limits | Other versions |
|---|---|---|---|---|
| φ → f f̄ (decay) | [[§C12.4 First Order#^ex-c12-4-1\|Example §C12.4.1]] | [[§C12.4 First Order#^ex-c12-4-2\|★ Example §C12.4.2]] | [[§C12.4 First Order#^ex-c12-4-2\|★ Example §C12.4.2]] (width) | — |
| ff → ff | [[§C12.6 Fermion–Fermion Scattering in Yukawa Theory꞉ Diagrams and Amplitude\|§C12.6]]: [[§C12.6 Fermion–Fermion Scattering in Yukawa Theory꞉ Diagrams and Amplitude#^ex-c12-6-1\|Example §C12.6.1]], [[§C12.6 Fermion–Fermion Scattering in Yukawa Theory꞉ Diagrams and Amplitude#^thm-c12-6-1\|Theorem §C12.6.1]] | [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section\|§C12.10]]: [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-1\|Theorem §C12.10.1]], [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-3\|Theorem §C12.10.3]], [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-4\|Corollary §C12.10.4]]; massive [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-6\|★ Theorem §C12.10.6]] | [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section\|§C12.10]]: [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-7\|Theorem §C12.10.7]], [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-8\|★ Corollary §C12.10.8]] | nonrelativistic, distinguishable fermions: [[§C12.9 The Yukawa Potential\|§C12.9]]; helicity amplitudes: [[§C16.6 Helicity Amplitudes in Yukawa Theory\|§C16.6]] |
| ★ f f̄ → f f̄ | [[§C12.7 Relative Signs꞉ Fermion–Antifermion Scattering and Annihilation into Two Scalars#^ex-c12-7-1\|★ Example §C12.7.1]] | — | — | in QED, Bhabha scattering: [[§C14.15 Bhabha Scattering꞉ Diagrams and Amplitude\|§C14.15]]–[[§C14.17 Bhabha Scattering꞉ Cross Section and Limits\|§C14.17]] |
| ★ f f̄ → φφ | [[§C12.7 Relative Signs꞉ Fermion–Antifermion Scattering and Annihilation into Two Scalars#^ex-c12-7-2\|★ Example §C12.7.2]] | — | — | in QED, e⁺e⁻ → γγ: [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude\|§C15.5]]–[[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section\|§C15.6]] |
| fχ → fχ, nonrelativistic (Yukawa potential) | [[§C12.9 The Yukawa Potential#^thm-c12-9-2\|Theorem §C12.9.2]] | — | [[§C12.9 The Yukawa Potential\|§C12.9]]: [[§C12.9 The Yukawa Potential#^thm-c12-9-3\|Theorem §C12.9.3]], [[§C12.9 The Yukawa Potential#^thm-c12-9-5\|Theorem §C12.9.5]] | photon exchange: [[§C13.5 The Coulomb Potential, and Why Like Charges Repel\|§C13.5]] |

The relative signs of all three second-order processes: [[§C12.7 Relative Signs꞉ Fermion–Antifermion Scattering and Annihilation into Two Scalars|§C12.7]].

## Sections
- [[§C12.1 Yukawa Theory]] — 513 notes Lecture 17 update §17.1–§17.2; PHY 513 Lecture 17, slides 5–8, 26–28; PS §4.1, §4.7
- [[§C12.2 Contractions with External Fermions]] — 513 notes Lecture 17 update §17.3; PHY 513 Lecture 17, slides 9–12; PS §4.7, pp. 117–119; Yu §7.1, (7.13)–(7.20)
- [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule]] — 513 notes Lecture 17 update §17.4; PHY 513 Lecture 17, slides 15–17, 21–23; PS §4.7, pp. 115–120; Yu §7.1, p. 268
- [[§C12.4 First Order]] — Yu §7.1.1, pp. 264–273; PHY 513 Lecture 17, slides 8, 10–12, 16–18; 513 notes Lecture 17 update §17.2, §17.5; PS §4.7, pp. 118–120
- [[§C12.5 Second Order꞉ the Fourteen Wick Terms, Loops and Bubbles]] — 513 notes Lecture 17 update §17.6; PHY 513 Lecture 17, slides 19–20, 23; PS §4.7, pp. 116–120; Yu §7.1.2
- [[§C12.6 Fermion–Fermion Scattering in Yukawa Theory꞉ Diagrams and Amplitude]] — 513 notes Lecture 17 update §17.6; PHY 513 Lecture 17, slides 19–20, 23; PS §4.7, pp. 116–120; Yu §7.1.2
- [[§C12.7 Relative Signs꞉ Fermion–Antifermion Scattering and Annihilation into Two Scalars]] — 513 notes Lecture 17 update §17.6; PHY 513 Lecture 17, slides 19–20, 23; PS §4.7, pp. 116–120; Yu §7.1.2
- [[§C12.8 Momentum-Space Feynman Rules]] — 513 notes Lecture 17 update §17.5, §17.7; PHY 513 Lecture 17, slides 16–18; PS §4.7, p. 118; Yu §7.2
- [[§C12.9 The Yukawa Potential]] — 513 notes Lecture 18 update §18.7; PHY 513 Lecture 18, slides 18–23; PS §4.7, pp. 121–123; Yu §8.4.3
- [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section]] — PHY 513 Problem Set 15 (optional), Problem 3(b)–(d) (= Problem Set 9, Problem 4(b)–(d)); SOL9, Problem 4(b)–(d); PS §4.5, p. 108

## Theorems
- [[§C12.1 Yukawa Theory#^thm-c12-1-2|§C12.1.2]] Fermions Enter in Pairs: No New Signs in the Interaction Picture
- [[§C12.1 Yukawa Theory#^thm-c12-1-3|§C12.1.3]] The Yukawa Vertex
- [[§C12.1 Yukawa Theory#^thm-c12-1-4|§C12.1.4]] The Vertex Factor Is iℒ_int with the Fields Stripped
- [[§C12.1 Yukawa Theory#^thm-c12-1-5|§C12.1.5]] Fermion Number Is Conserved at Every Vertex
- [[§C12.1 Yukawa Theory#^thm-c12-1-6|§C12.1.6]] The Renormalizable Interactions of a Scalar and a Dirac Fermion
- [[§C12.2 Contractions with External Fermions#^thm-c12-2-1|§C12.2.1]] The Four External Fermion Wave Functions
- [[§C12.2 Contractions with External Fermions#^thm-c12-2-2|§C12.2.2]] Several Fields on One State Contract from the Inside Out
- [[§C12.2 Contractions with External Fermions#^thm-c12-2-3|§C12.2.3]] n Identical Fermion Fields on n Identical Fermions Give the n! Contractions with the Signs of the Permutations
- [[§C12.2 Contractions with External Fermions#^thm-c12-2-4|§C12.2.4]] A Fermion Line Is a Spinor Chain
- [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-1|§C12.3.1]] Wick's Theorem for Two Fermion Fields; the Fermion Contractions
- [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-2|§C12.3.2]] Wick's Theorem with Fermions
- [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^lem-c12-3-3|§C12.3.3]] Vacuum Values of Fermion Operator Strings; Crossing Signs
- [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-4|§C12.3.4]] The Sign of a Fully Contracted Term between Particle States
- [[§C12.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c12-3-5|§C12.3.5]] The Contraction Rule for T-Matrix Elements with Fermions
- [[§C12.4 First Order#^thm-c12-4-1|§C12.4.1]] The Wick Split of the First-Order Term
- [[§C12.4 First Order#^thm-c12-4-2|§C12.4.2]] ★ The Eight Three-Leg First-Order Matrix Elements
- [[§C12.4 First Order#^thm-c12-4-3|§C12.4.3]] The External-Line and Vertex Rules Read Off at First Order
- [[§C12.4 First Order#^thm-c12-4-4|§C12.4.4]] The Yukawa Vertex Carries No Combinatorial Factor
- [[§C12.4 First Order#^thm-c12-4-5|§C12.4.5]] The Kinematic Filter in Yukawa Theory: Two of Ten
- [[§C12.4 First Order#^thm-c12-4-6|§C12.4.6]] A Closed Fermion Loop Gives −1 and a Trace
- [[§C12.4 First Order#^thm-c12-4-7|§C12.4.7]] Yukawa Diagrams Have No Symmetry Factors
- [[§C12.5 Second Order꞉ the Fourteen Wick Terms, Loops and Bubbles#^thm-c12-5-1|§C12.5.1]] The Fourteen Second-Order Wick Terms of Yukawa Theory
- [[§C12.5 Second Order꞉ the Fourteen Wick Terms, Loops and Bubbles#^thm-c12-5-2|§C12.5.2]] The 1/2! Cancels the Exchange x ↔ y; Vertices Move as Even Packages
- [[§C12.6 Fermion–Fermion Scattering in Yukawa Theory꞉ Diagrams and Amplitude#^thm-c12-6-1|§C12.6.1]] The Relative Sign from Fermi Statistics
- [[§C12.7 Relative Signs꞉ Fermion–Antifermion Scattering and Annihilation into Two Scalars#^thm-c12-7-1|§C12.7.1]] The Relative Sign: Minus for Exchanged Fermions, Plus for Exchanged Bosons
- [[§C12.7 Relative Signs꞉ Fermion–Antifermion Scattering and Annihilation into Two Scalars#^thm-c12-7-2|§C12.7.2]] The Relative Sign Fixes the Sign of the Interference Term
- [[§C12.8 Momentum-Space Feynman Rules#^thm-c12-8-1|§C12.8.1]] The Fermion Line Factors Come from the Free Dirac Field; Only the Vertex Is Theory-Specific
- [[§C12.8 Momentum-Space Feynman Rules#^thm-c12-8-2|§C12.8.2]] Feynman Rules for iℳ in Yukawa Theory
- [[§C12.9 The Yukawa Potential#^thm-c12-9-1|§C12.9.1]] Spinor Products in the Nonrelativistic Limit
- [[§C12.9 The Yukawa Potential#^thm-c12-9-2|§C12.9.2]] The Nonrelativistic Amplitude for Distinguishable Fermions
- [[§C12.9 The Yukawa Potential#^thm-c12-9-3|§C12.9.3]] The Yukawa Potential
- [[§C12.9 The Yukawa Potential#^thm-c12-9-4|§C12.9.4]] Scalar Exchange Is Universally Attractive
- [[§C12.9 The Yukawa Potential#^thm-c12-9-5|§C12.9.5]] The Born Comparison: the Nonrelativistic Amplitude Is Minus the Fourier Transform of the Potential
- [[§C12.9 The Yukawa Potential#^thm-c12-9-6|§C12.9.6]] ★ The Yukawa Potential Is the Interaction Energy of Two Static Point Sources
- [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-1|§C12.10.1]] The Three Spin Sums of ff → ff: Two Products of Traces and One Single Trace
- [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-2|§C12.10.2]] The Three Traces for Massless Fermions, in s, t, u
- [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-3|§C12.10.3]] The Spin-Averaged Squared Amplitude of ff → ff with Massless Fermions
- [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-4|§C12.10.4]] A Massless Scalar: the Spin Average Is 3g⁴
- [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-5|§C12.10.5]] The Spin-Summed Yukawa Vertex Cancels the Pole of the Scalar Propagator
- [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-6|§C12.10.6]] ★ The Spin-Averaged Squared Amplitude with Massive Fermions
- [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-7|§C12.10.7]] The Cross Section of ff → ff for Massless Fermions and a Massless Scalar
- [[§C12.10 Fermion–Fermion Scattering in Yukawa Theory꞉ Squared Amplitude and Cross Section#^thm-c12-10-8|§C12.10.8]] ★ The Cross Section with the Scalar Mass Kept

## Models
- [[§C12.1 Yukawa Theory#^mod-c12-1-1|§C12.1.1]] Yukawa Theory
