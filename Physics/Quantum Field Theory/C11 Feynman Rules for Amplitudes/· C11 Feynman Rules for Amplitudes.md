---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C11
tags: [chapter, quantum-field-theory]
---
# C11 Feynman Rules for Amplitudes
← [[· C10 The S-Matrix and Observables]] · ↑ [[Quantum Field Theory]] · [[· C12 Feynman Rules for Fermions]] →

**Builds on:** [[· C1 Preliminaries|C1 Preliminaries]] (4), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (31), [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (51), [[· C4 Two-Point Functions, Causality and Propagators|C4 Two-Point Functions, Causality and Propagators]] (49), [[· C6 The Quantum Vector Field|C6 The Quantum Vector Field]] (2), [[· C7 Spinors and the Dirac Equation|C7 Spinors and the Dirac Equation]] (1), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (3), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (243), [[· C10 The S-Matrix and Observables|C10 The S-Matrix and Observables]] (76), [[· C12 Feynman Rules for Fermions|C12 Feynman Rules for Fermions]] (17), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (6), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (2), [[· C15 QED Processes with External Photons|C15 QED Processes with External Photons]] (2), [[· C18 Path-Integral Quantization|C18 Path-Integral Quantization]] (2), [[· C19 Radiative Corrections, Renormalization and Effective Field Theory|C19 Radiative Corrections, Renormalization and Effective Field Theory]] (5), [[· CA Mathematical Methods|CA Mathematical Methods]] (74), [[· CB Lie Groups, Lie Algebras and Representations|CB Lie Groups, Lie Algebras and Representations]] (5)
**Used by:** [[· C1 Preliminaries|C1 Preliminaries]] (2), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (4), [[· C5 Poincaré Symmetry and Covariant Fields|C5 Poincaré Symmetry and Covariant Fields]] (6), [[· C6 The Quantum Vector Field|C6 The Quantum Vector Field]] (1), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (17), [[· C10 The S-Matrix and Observables|C10 The S-Matrix and Observables]] (24), [[· C12 Feynman Rules for Fermions|C12 Feynman Rules for Fermions]] (82), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (11), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (9), [[· C15 QED Processes with External Photons|C15 QED Processes with External Photons]] (17), [[· C18 Path-Integral Quantization|C18 Path-Integral Quantization]] (8), [[· C19 Radiative Corrections, Renormalization and Effective Field Theory|C19 Radiative Corrections, Renormalization and Effective Field Theory]] (11), [[· CA Mathematical Methods|CA Mathematical Methods]] (1)

C11 computes **scattering amplitudes from the Dyson series between particle states**, rebuilt after Yu ch. 7 (user decision 2026-11-05) with $\phi^4$ as the running theory, as in Yu §7.3 (Lecture 16, Parts B–C, and Problem Sets 8, 10 and 12; the user's notes, Lecture 16 update; §C11.11 from Appendix B of the user's notes): amplitudes as amputated correlation functions, the course's first statement of the rule (§C11.1, end of Lecture 15), the contraction of fields with external particles and the $n!$ of identical particles (§C11.2), Wick's theorem between particle states and Yu's contraction rule, the $\delta$-line, one momentum delta per connected piece (§C11.3), first order: enumerate the matrix elements, then filter them kinematically, the $4!$ of the vertex, the symmetry factor as the leftover factor, what is not scattering (§C11.4), second order: every Wick term sorted, the $\frac{1}{n!}$ against the vertex relabellings, amputation, the one-loop $2 \to 2$ amplitude, symmetry factors with the particles held fixed and $S = 1$ for trees (§C11.5), the collected Feynman rules for $i\mathcal M$ with the $s$-, $t$-, $u$-channels (§C11.6), particle production by a classical source, the exact case (§C11.7), the linear sigma model of Problem Set 10, Problem 1 (PS Problem 4.3): $N$ fields with an internal index, the vertex with indices and the vertex as a derivative of the interaction potential, three cross sections from one vertex (§C11.8); $m^2 < 0$: the minima of the potential, the fields $\pi$ and $\sigma$, their masses and Feynman rules, $\pi\pi \to \pi\pi$ and its vanishing at threshold (§C11.9); the added term $a\Phi^N$: the pion mass and the threshold amplitude proportional to $a$ (§C11.10), the rules read off the Lagrangian (Appendix B of the user's notes, reference material, not from a lecture): the vertex as $i$ times the derivative of $\mathcal L_{\rm int}$ with respect to each field at the vertex, why the derivative counts the contractions, the same rule for complex fields, fermions and vector fields, the propagator as $i$ times the inverse of the kernel of the quadratic action, and what the rule does not give (§C11.11), the effective field theory of Problem Set 12, Problem 3 (the user's solution, 2026-12-02): two light scalars and a heavy one with the vertices $-2ig$, the SO(2) symmetry of the light pair and its Noether current, the four tree amplitudes and their limit $M^2 \gg s, t, u$, in which the exchange of the heavy particle becomes a contact interaction, the matching $\lambda_A = \lambda_B = g^2/2M^2$, $\lambda = g^2/M^2$, the mass dimensions, and the SO(2) symmetry of the effective interaction $\frac{g^2}{2M^2}(\phi_A^2 + \phi_B^2)^2$; added and marked so: the vocabulary, the same Lagrangian from the equation of motion of the heavy field (★), and the next, irrelevant term (★) (§C11.12), and worked translations of questions into formulas (§C11.13, [[§C11.13 From the Question to the Formula|From the Question to the Formula]]; procedures [[P5 Symmetry Factor of a Diagram|P5]]–[[P7 From ℳ to σ or Γ|P7]]). The $S$-matrix, cross sections and decay rates are in [[· C10 The S-Matrix and Observables]]; correlation functions and their rules in [[· C9 Interactions and Correlation Functions]]; the same route with fermions, section by section, in [[· C12 Feynman Rules for Fermions]].

## How C11 relates to Yu
C11 follows Yu's ch. 7 method: contractions with initial and final particles, then order by order (first, then second) the Wick terms, the processes they allow and the kinematic filter, with the Feynman rules read off where they first appear and collected last (§7.1–§7.3); every lesson Yu sets apart in a box (the contraction rule p. 268, the $\frac{1}{n!}$ rule p. 275, the $n!$ rule p. 281, the symmetry-factor rule p. 293) is a statement box here. Where Yu checks a rule case by case, the proof is a general theorem of C9 or §CA.8–§CA.9 (orbit–stabilizer). Course order is kept: §C11.1 is the end of Lecture 15, §C11.2–§C11.6 are Lecture 16, Parts B–C. Course conventions throughout (relativistic normalization, the bra order of the course); Yu's differing conventions appear only as cautions.

| Section | Yu § and eqs. | Yu's setting | PS |
|---|---|---|---|
| §C11.1 | §10.3, (10.107), (10.121); §10.5.2–§10.5.3, (10.224)–(10.235) | LSZ; amputated diagrams with $\sqrt Z$ | §4.5, (4.58); §4.6, p. 108 |
| §C11.2 | §7.1, (7.13)–(7.20); §7.1.2, (7.86)–(7.87), p. 281; §7.4, (7.133)–(7.138) | contractions of fields with initial and final particles; $n$ identical fields on $n$ identical particles | §4.6, (4.93)–(4.94), p. 110 |
| §C11.3 | §7.1, p. 268; §7.1.2, p. 283, Fig. 7.7 | the boxed contraction rule; disconnected terms do not contribute | §4.6, (4.91), (4.95)–(4.96), pp. 109–111 |
| §C11.4 | §7.1.1, (7.21)–(7.43), p. 272; §7.3, (7.112)–(7.125), pp. 291–294 | all first-order $T$-matrix elements, then the kinematic filter; the $4!$ of the vertex; the leftover factor is $\frac1S$ | §4.6, (4.92)–(4.98), pp. 109–112 |
| §C11.5 | §7.1.2, (7.60)–(7.73), p. 275; §7.3, (7.126)–(7.132), p. 294 | second-order terms process by process; the $\frac{1}{n!}$ rule; self-energies $S = 4, 6, 4$; trees $S = 1$ | §4.6, (4.101)–(4.102), pp. 112–114 |
| §C11.6 | §7.2, rules 1–12 (pp. 287–288); §7.3, p. 292, p. 296; §7.4, rules 1–5 (p. 300); §10.5.3 (amputation with $\sqrt Z$) | momentum-space rules; only the vertex depends on the interaction | §4.6, (4.103)–(4.104), pp. 114–115 |
| §C11.7 | — (Yu has no classical-source problem) | | Problem 4.1; §2.4, (2.61)–(2.66) |
| §C11.8 | — (Yu has no linear sigma model in ch. 7) | | Problem 4.3(a), pp. 127–128; §4.5, (4.84)–(4.85) |
| §C11.9 | — | | Problem 4.3(b)–(c), p. 128 |
| §C11.10 | — | | Problem 4.3(d) |
| §C11.11 | §7.2 (after rules 1–12); §7.3, (7.120) and the remark after it; §8.1 (after rule 9) | "strip the field operators from the interaction term and multiply by $i$", with the $4!$ permutations for $\phi^4$; stated case by case | §4.4, p. 93; §9.4, (9.51)–(9.58) (the photon kernel) |
| §C11.12 | — (not from Yu) | | — (PHY 513 Problem Set 12, Problem 3) |
| §C11.13 | — (worked translations; uses §6.5, (6.383), (6.385)) | | §4.5, (4.79), (4.84)–(4.86); Problems 4.1–4.2 |

## Processes in C11
The scalar processes are the worked examples of the rules; each instance stays with the tool it illustrates.

| Process | Diagrams and amplitude | Squared amplitude | Cross section and limits | Other versions |
|---|---|---|---|---|
| φφ → φφ in φ⁴ theory | [[§C11.1 Amplitudes from Correlation Functions#^ex-c11-1-1\|Example §C11.1.1]], [[§C11.4 First Order꞉ Enumerate, then Filter#^ex-c11-4-1\|Example §C11.4.1]]; order λ²: [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^ex-c11-5-1\|Example §C11.5.1]] | in [[§C11.1 Amplitudes from Correlation Functions#^ex-c11-1-2\|Example §C11.1.2]] | [[§C11.1 Amplitudes from Correlation Functions#^ex-c11-1-2\|Example §C11.1.2]] | question to formula: [[§C11.13 From the Question to the Formula#^ex-c11-13-3\|Example §C11.13.3]] |
| 2 → 2 with cubic and quartic vertices | [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-1\|Example §C11.6.1]] | — | — | which diagrams: [[§C11.13 From the Question to the Formula#^ex-c11-13-5\|Example §C11.13.5]] |
| 2 → 3 with cubic and quartic vertices | [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-2\|Example §C11.6.2]] | — | — | — |
| φ₁φ₁ → φ₂φ₂ (three scalars) | [[§C11.6 Feynman Rules for Amplitudes#^mod-c11-6-5\|Model §C11.6.5]]; [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-3\|Example §C11.6.3]] | in [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-3\|Example §C11.6.3]] | in [[§C11.6 Feynman Rules for Amplitudes#^ex-c11-6-3\|Example §C11.6.3]] | — |
| O(N) model: three processes | [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^mod-c11-8-1\|Model §C11.8.1]], [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-3\|Theorem §C11.8.3]]; [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^ex-c11-8-2\|Example §C11.8.2]] | in [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^ex-c11-8-2\|Example §C11.8.2]] | [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-5\|Theorem §C11.8.5]] | — |
| ππ → ππ, broken phase | [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-5\|Theorem §C11.9.5]], [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-6\|Theorem §C11.9.6]] | — | limits: [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-7\|Theorem §C11.9.7]], [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-8\|Theorem §C11.9.8]] | — |
| ππ → ππ, explicit breaking | [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-4\|Theorem §C11.10.4]] | — | limit: [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-5\|Theorem §C11.10.5]] | — |
| AA, BB, AB scattering through a heavy scalar | [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c11-12-1\|Model §C11.12.1]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-6\|Theorem §C11.12.6]], [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-7\|Theorem §C11.12.7]] | — | heavy limit [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-8\|Theorem §C11.12.8]], matching [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-11\|Theorem §C11.12.11]] | order by order: [[§C19.4 The Wilsonian View and Effective Field Theory#^ex-c19-4-1\|Example §C19.4.1]] |
| particle production by a classical source | [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^def-c11-7-1\|Def. §C11.7.1]], [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-4\|Theorem §C11.7.4]] | probabilities [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-5\|Theorem §C11.7.5]] | [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-6\|Theorem §C11.7.6]], [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-7\|Theorem §C11.7.7]] | operator route: [[§C4.10 Particle Production by a Classical Source\|§C4.10]]; [[§C11.13 From the Question to the Formula#^ex-c11-13-1\|Example §C11.13.1]] |

## Sections
- [[§C11.1 Amplitudes from Correlation Functions]] — 513 notes Ch. 15 §15.9–§15.10; PS §4.5, p. 99; §4.6, p. 108
- [[§C11.2 Contractions with External Particles]] — PS §4.6, pp. 109–111; Yu §7.1, p. 281, §7.4; PHY 513 Lecture 16, Part B; PHY 513 Problem Set 8, Problem 3
- [[§C11.3 Wick's Theorem between Particle States]] — PS §4.6, pp. 109–111; Yu §7.1, p. 268, §7.1.2; PHY 513 Lecture 16, Part B
- [[§C11.4 First Order꞉ Enumerate, then Filter]] — Yu §7.1.1, §7.3, pp. 291–294; PS §4.6, pp. 109–112; PHY 513 Lecture 16, Part B; PHY 513 Problem Set 8, Problem 4
- [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors]] — Yu §7.1.2, §7.3, pp. 294–296; PS §4.6, pp. 112–114; PHY 513 Lecture 16, Part C; PHY 513 Problem Set 8, Problem 2(c)
- [[§C11.6 Feynman Rules for Amplitudes]] — PS §4.6, pp. 112–115; Yu §7.2–§7.4; PHY 513 Lecture 16, Part C; PHY 513 Problem Set 8, Problem 2
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route]] — PHY 513 Problem Set 8, Problem 3; PS Problem 4.1
- [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index]] — PHY 513 Problem Set 10, Problem 1(a); PS Problem 4.3(a)
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase]] — PHY 513 Problem Set 10, Problem 1(b)–(c); PS Problem 4.3(b)–(c)
- [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking]] — PHY 513 Problem Set 10, Problem 1(d); PS Problem 4.3(d)
- [[§C11.11 Feynman Rules from the Lagrangian]] — 513 notes Appendix B (2026-11-14; reference material, not from a lecture); Yu §7.2, §7.3 (7.120), §8.1; PHY 513 Problem Set 10, Problem 1(a2) (the hint)
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction]] — PHY 513 Problem Set 12, Problem 3 (statement, Larsen, and the user's solution, 2026-12-02)
- [[§C11.13 From the Question to the Formula]] — PHY 513 Problem Set 8, Problems 2–4; PS §4.5, pp. 106–108

## Principles
- [[§C11.11 Feynman Rules from the Lagrangian#^pr-c11-11-4|§C11.11.4]] The Propagator from the Quadratic Part

## Theorems
- [[§C11.1 Amplitudes from Correlation Functions#^thm-c11-1-1|§C11.1.1]] Amplitudes Are Amputated Correlation Functions
- [[§C11.1 Amplitudes from Correlation Functions#^thm-c11-1-2|§C11.1.2]] The Disconnected Pieces of the Free Four-Point Function Do Not Scatter
- [[§C11.1 Amplitudes from Correlation Functions#^thm-c11-1-3|§C11.1.3]] Disconnected Pieces of a Correlation Function Do Not Contribute to the Amplitude
- [[§C11.2 Contractions with External Particles#^lem-c11-2-1|§C11.2.1]] Contraction of Fields with Outgoing Particles
- [[§C11.2 Contractions with External Particles#^lem-c11-2-2|§C11.2.2]] Contraction of Fields with Incoming Particles
- [[§C11.2 Contractions with External Particles#^lem-c11-2-3|§C11.2.3]] The Overlap of Two n-Particle States
- [[§C11.2 Contractions with External Particles#^thm-c11-2-4|§C11.2.4]] n Identical Fields on n Identical Particles Give the n! Contractions
- [[§C11.2 Contractions with External Particles#^thm-c11-2-5|§C11.2.5]] In and Out Are One Contraction Read Both Ways; a Vertex Collects the Momenta
- [[§C11.3 Wick's Theorem between Particle States#^thm-c11-3-1|§C11.3.1]] Wick's Theorem between Particle States
- [[§C11.3 Wick's Theorem between Particle States#^thm-c11-3-2|§C11.3.2]] The Contraction Rule for S-Matrix Elements
- [[§C11.3 Wick's Theorem between Particle States#^thm-c11-3-3|§C11.3.3]] Every Connected Piece Carries Its Own Momentum Delta
- [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-1|§C11.4.1]] The First-Order Matrix Elements of a Monomial
- [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-2|§C11.4.2]] The Kinematic Filter
- [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-3|§C11.4.3]] The Interaction Decides Which Processes Have a Matrix Element; Kinematics Decides Which Happen
- [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-4|§C11.4.4]] The φ⁴ Vertex Carries No Combinatorial Factor
- [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-5|§C11.4.5]] The Factor Left Over in a Matrix Element Is 1/S
- [[§C11.4 First Order꞉ Enumerate, then Filter#^thm-c11-4-6|§C11.4.6]] δ-Lines, Forward Pieces and Vacuum Bubbles Are Not Scattering
- [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-1|§C11.5.1]] The Second-Order Terms of φ⁴ Theory
- [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-2|§C11.5.2]] The 1/n! Cancels the Relabellings of the Vertices
- [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-3|§C11.5.3]] External-Leg Corrections Are Removed by Amputation; the Rest Is the T-Matrix Element
- [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-4|§C11.5.4]] With the Particles Held Fixed, S Comes Only from Self-Loops, Parallel Lines and Vertices without Particles
- [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-5|§C11.5.5]] Vertices Saturated by External Lines Give S = 1
- [[§C11.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^thm-c11-5-6|§C11.5.6]] Tree Diagrams of a Process Have S = 1
- [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-1|§C11.6.1]] The Line Factors Come from the Free Fields; the Interaction Fixes Only the Vertex
- [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-2|§C11.6.2]] Tree-Level Feynman Rules for iℳ
- [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-3|§C11.6.3]] Feynman Rules for iℳ, All Orders
- [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-4|§C11.6.4]] Tree Diagrams of a Process; the s-, t-, u-Channels
- [[§C11.6 Feynman Rules for Amplitudes#^thm-c11-6-6|§C11.6.6]] The Vertex Content Decides Which Channels Exist
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-1|§C11.7.1]] The Vacuum-Persistence Amplitude of a Source
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-2|§C11.7.2]] The No-Particle Probability to Order j²
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-3|§C11.7.3]] The Vacuum Series of a Source Exponentiates
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-4|§C11.7.4]] The One-Particle Amplitude
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-5|§C11.7.5]] The Measure on n-Particle States
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-6|§C11.7.6]] The Number of Particles Is Poisson Distributed
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-7|§C11.7.7]] Normalization, Mean and Variance
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-8|§C11.7.8]] The Diagrammatic Amplitudes Are the Components of the Coherent State
- [[§C11.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c11-7-9|§C11.7.9]] The Connected Diagrams of a Switched Source Are Two Trees
- [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-2|§C11.8.2]] The Propagator Is Diagonal in the Index
- [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-3|§C11.8.3]] The Four-Point Vertex with Indices
- [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-4|§C11.8.4]] The Vertex Factor Is −i Times the Derivative of the Interaction Potential
- [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c11-8-5|§C11.8.5]] One Vertex Function, Three Total Cross Sections
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-1|§C11.9.1]] The Minima of the Potential for m² < 0
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-2|§C11.9.2]] The Lagrangian in π and σ
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-3|§C11.9.3]] The Term Linear in σ Vanishes Exactly at a Stationary Point of the Potential
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-4|§C11.9.4]] The N − 1 Pion Fields Are Massless and σ Has Mass √2 μ
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-5|§C11.9.5]] Feynman Rules of the Broken Phase
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-6|§C11.9.6]] ππ → ππ at Order λ
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-7|§C11.9.7]] The ππ → ππ Amplitude Vanishes at Threshold
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-8|§C11.9.8]] For One Pion (N = 2) the Term of First Order in s, t, u Vanishes Too
- [[§C11.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c11-9-9|§C11.9.9]] At Low Momenta the Pions Interact Weakly
- [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-2|§C11.10.2]] The Minimum Lies on the N-th Axis, at v(λv² − μ²) = a
- [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-3|§C11.10.3]] With aΦᴺ the Pions Are No Longer Massless
- [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-4|§C11.10.4]] Feynman Rules and the ππ → ππ Amplitude with aΦᴺ
- [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^thm-c11-10-5|§C11.10.5]] The Threshold Amplitude Is Proportional to a
- [[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-1|§C11.11.1]] The Vertex Factor from the Interaction Lagrangian
- [[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-2|§C11.11.2]] The Vertex Is −i Times the Symmetrized Coefficient
- [[§C11.11 Feynman Rules from the Lagrangian#^thm-c11-11-3|§C11.11.3]] The Rule for Complex Fields, Fermions and Vector Fields
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-2|§C11.12.2]] The Equations of Motion
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-3|§C11.12.3]] The Lagrangian Is Invariant under the Infinitesimal Rotation
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-4|§C11.12.4]] The Finite SO(2) Transformation
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-5|§C11.12.5]] The Noether Current of the SO(2) Symmetry
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-6|§C11.12.6]] The Vertex Rules
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-7|§C11.12.7]] The Four Tree Amplitudes
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-8|§C11.12.8]] The Amplitudes for a Heavy C
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-10|§C11.12.10]] The Vertices of the Effective Theory
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-11|§C11.12.11]] Matching the Effective Couplings
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-12|§C11.12.12]] The Mass Dimensions of the Couplings
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-13|§C11.12.13]] The Effective Lagrangian Has the SO(2) Symmetry
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-14|§C11.12.14]] ★ The Effective Lagrangian from the Equation of Motion of the Heavy Field
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^thm-c11-12-15|§C11.12.15]] ★ The Next Term of the Heavy-Scalar Expansion

## Models
- [[§C11.6 Feynman Rules for Amplitudes#^mod-c11-6-5|§C11.6.5]] The Three-Scalar Theory
- [[§C11.8 The Linear Sigma Model꞉ Fields with an Internal Index#^mod-c11-8-1|§C11.8.1]] The O(N) Linear Sigma Model
- [[§C11.10 The Linear Sigma Model꞉ Explicit Symmetry Breaking#^mod-c11-10-1|§C11.10.1]] The Linear Sigma Model with the Term aΦᴺ
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c11-12-1|§C11.12.1]] Two Light Scalars and a Heavy One
- [[§C11.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction#^mod-c11-12-9|§C11.12.9]] The Effective Lagrangian of the Light Fields
