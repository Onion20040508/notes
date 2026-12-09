---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C12
tags: [chapter, quantum-field-theory]
---
# C12 Radiative Corrections, Renormalization and Effective Field Theory
← [[· C11 Path-Integral Quantization]] · ↑ [[Quantum Field Theory]] · [[· CA Mathematical Methods]] →

**Builds on:** [[· C1a Preliminaries|C1a Preliminaries]] (2), [[· C1b Classical Field Theory|C1b Classical Field Theory]] (11), [[· C2b Two-Point Functions, Causality and Propagators|C2b Two-Point Functions, Causality and Propagators]] (8), [[· C5a Spinors and the Dirac Equation|C5a Spinors and the Dirac Equation]] (2), [[· C6a Interactions and Correlation Functions|C6a Interactions and Correlation Functions]] (28), [[· C6b The S-Matrix and Observables|C6b The S-Matrix and Observables]] (2), [[· C6c Feynman Rules for Amplitudes|C6c Feynman Rules for Amplitudes]] (11), [[· C6d Feynman Rules for Fermions|C6d Feynman Rules for Fermions]] (4), [[· C8a Quantum Electrodynamics|C8a Quantum Electrodynamics]] (10), [[· C11 Path-Integral Quantization|C11 Path-Integral Quantization]] (5), [[· CA Mathematical Methods|CA Mathematical Methods]] (7)
**Used by:** —

C12 is **radiative corrections, renormalization and effective field theory**, Yu's chapter 12 (辐射修正与重整化), begun with Lecture 26 ("Effective Quantum Field Theory", 9 Dec 2026, the last lecture of the term; user decision 2026-12-09: a chapter of its own after C11, in Yu's numbering, while C10, the LSZ formula, stays planned). The syllabus had announced "Path integrals and fermions" (PS §9.5) for Lecture 26; the lecture was on effective field theory instead, a preview of the second semester (slide 2: "the details of this lecture is the main topic of 2nd term"), and the fermionic path integral was not lectured. The chapter is written from the slides; the transcript and the user's notes update will be merged when they arrive.

Part A of the lecture ([[§C12.1 Mass Dimensions and Renormalizable Interactions|§C12.1]]) reads the higher orders of perturbation theory in a second way: they contain more propagators, and a particle far off its mass shell is a series of contact terms suppressed by its mass, so particles too heavy to be produced act only through the couplings of an effective Lagrangian of the light ones, organized by dimensional analysis. The mass dimensions of fields and couplings (Lecture 2, [[§C1b.3 Mass Dimension, Locality and Power Counting|§C1b.3]]) and the name renormalizable for couplings of dimension zero or more (Lecture 17, [[§C6d.1 Yukawa Theory#^def-c6d-1-2|Def. §C6d.1.2]]) are recalled; a coupling of dimension $-k$ is suppressed at momenta $p \ll M$ by $(p/M)^k$, a coupling of positive dimension acts as a mass, heavy fields are integrated out (with the path-integral form for a scalar that enters quadratically, and the heavy scalar of Problem Set 12 ([[§C6c.12 Effective Field Theory꞉ a Heavy Scalar as a Contact Interaction|§C6c.12]]) as the worked case), and for given fields and symmetries the low-energy interactions are nearly unique, unlike the potential of quantum mechanics. Part B ([[§C12.2 Loop Diagrams and Divergences|§C12.2]]) shows that the higher orders, the loop diagrams, diverge: the self-energy of $\phi^3$ theory at one loop, its symmetry factor $2$, and the logarithm $2\pi^2\ln(\Lambda/m)$ from the large Euclidean momenta; renormalization and renormalizability as the slides define them; the electron self-energy and the vertex correction of QED, with the anomalous magnetic moment $a_e = \alpha/2\pi$ as a cited result (PS §6.3, Schwinger 1948) and the Pauli term as the effective interaction that it measures. Part C ([[§C12.3 Power Counting꞉ the Superficial Degree of Divergence|§C12.3]], [[§C12.4 The Wilsonian View and Effective Field Theory|§C12.4]]) counts divergences: the superficial degree of divergence $D = 4L - 2P = 4 - (4 - n)V - E$ of $\lambda\phi^n$ diagrams, independent of the loop order and governed by the mass dimension of the coupling (more vertices reduce, keep or worsen $D$ as the coupling is relevant, marginal or irrelevant); marginal couplings give logarithms and the running coupling; and the Wilsonian view: quantum field theory as a coarse-grained description, irrelevant terms expected and suppressed by $(p/\Lambda)^r$, finitely many couplings at each order.

Correspondence with the textbooks: Yu §12.1.1 (the self-energy of $\phi^4$ theory with a cutoff and power counting, (12.23)–(12.27)) covers the ground of §C12.2–§C12.3; PS §6.2–§6.3 (form factors, $g - 2$) is cited in §C12.2, PS §10.1 (counting of ultraviolet divergences) in §C12.3, in four dimensions; PS ch. 12 (Wilson's approach, the running coupling) is reading for the second semester. Yu §12.1.2–§12.2 (dimensional regularization, renormalization of $\phi^4$ theory and of QED, vacuum polarization) and PS chs. 7, 10–12 beyond the counting are not part of the lecture.

**Lectured and not lectured.** Written as lectured: slides 2, 4–8, 11–16 and 19–25 (all slides with content). The slide slips are recorded as cautions (slide 11: the angular factor $2\pi^2$ left out of the estimate; slide 15: the sign of the Pauli term, which is that of the opposite charge convention, and the title "EDM" for a magnetic moment, with slide 14's "anomalous dipole moment"; slide 20: "$V$ lines" for $n$ lines; slide 21: $n = 4$ left out of "$n < 4$ renormalizable"; slide 23: "bf predictive") and in the ERRATA list. Added here and marked as such: the propagator expansion as a theorem, the dimensional derivation of the suppression, integrating out by the path integral (★), the finiteness of the renormalizable terms, the number of loops in terms of $V$ and $E$, the self-energy at zero momentum with a cutoff, the Pauli term in the course's sign with its derivation from the Gordon identity, the table of degrees of divergence, and the Problem Set 12 examples. Not written: the evaluation of $F_2$ (cited from PS), the equation for the running coupling, dimensional regularization and the renormalization of specific theories. Everything is in four spacetime dimensions.

## Sections
- [[§C12.1 Mass Dimensions and Renormalizable Interactions]] — PHY 513 Lecture 26, slides 2, 4–8; Lecture 17, slides 26–28
- [[§C12.2 Loop Diagrams and Divergences]] — PHY 513 Lecture 26, slides 4, 11–16; PS §6.2–§6.3, (6.33), (6.37), (6.58)–(6.59); Yu §12.1.1
- [[§C12.3 Power Counting꞉ the Superficial Degree of Divergence]] — PHY 513 Lecture 26, slides 19–22; PS §10.1, (10.1)–(10.4)
- [[§C12.4 The Wilsonian View and Effective Field Theory]] — PHY 513 Lecture 26, slides 23–25

## Principles
- [[§C12.4 The Wilsonian View and Effective Field Theory#^pr-c12-4-1|§C12.4.1]] Quantum Field Theory Is a Coarse-Grained Description

## Theorems
- [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-1|§C12.1.1]] A Line Far off Its Mass Shell Is a Series of Contact Terms
- [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-2|§C12.1.2]] The Kinetic Terms Fix the Fields, and the Course's Interactions Are Dimensionless
- [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-3|§C12.1.3]] The Two Nonrenormalizable Examples Have Dimension −2
- [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-4|§C12.1.4]] Low-Energy Suppression of a Coupling of Negative Dimension
- [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-5|§C12.1.5]] Renormalizable Couplings Dominate at Low Energy
- [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-6|§C12.1.6]] ★ Integrating Out a Heavy Scalar that Enters Quadratically
- [[§C12.1 Mass Dimensions and Renormalizable Interactions#^thm-c12-1-7|§C12.1.7]] For Given Fields and Symmetries the Low-Energy Interactions Are Nearly Unique
- [[§C12.2 Loop Diagrams and Divergences#^thm-c12-2-1|§C12.2.1]] With One Type of Vertex, the Order Fixes the Number of Loops
- [[§C12.2 Loop Diagrams and Divergences#^thm-c12-2-2|§C12.2.2]] The One-Loop Self-Energy of φ³ Theory
- [[§C12.2 Loop Diagrams and Divergences#^thm-c12-2-3|§C12.2.3]] The Large-Momentum Region Diverges Logarithmically
- [[§C12.2 Loop Diagrams and Divergences#^thm-c12-2-4|§C12.2.4]] The Self-Energy at Zero External Momentum with a Cutoff
- [[§C12.2 Loop Diagrams and Divergences#^thm-c12-2-5|§C12.2.5]] The Anomalous Magnetic Moment of the Electron at One Loop
- [[§C12.2 Loop Diagrams and Divergences#^thm-c12-2-6|§C12.2.6]] The Pauli Term Is the Effective Interaction of the Anomalous Moment
- [[§C12.2 Loop Diagrams and Divergences#^thm-c12-2-7|§C12.2.7]] The Magnetic-Moment Coupling Is an Irrelevant Term Whose Coefficient Is a Sum
- [[§C12.3 Power Counting꞉ the Superficial Degree of Divergence#^thm-c12-3-1|§C12.3.1]] For a Scalar Diagram D = 4L − 2P
- [[§C12.3 Power Counting꞉ the Superficial Degree of Divergence#^thm-c12-3-2|§C12.3.2]] The Two Counting Relations of a Diagram
- [[§C12.3 Power Counting꞉ the Superficial Degree of Divergence#^thm-c12-3-3|§C12.3.3]] D Depends Only on the Vertices and the External Lines
- [[§C12.3 Power Counting꞉ the Superficial Degree of Divergence#^thm-c12-3-4|§C12.3.4]] The Coupling of λφⁿ Has Dimension 4 − n
- [[§C12.3 Power Counting꞉ the Superficial Degree of Divergence#^thm-c12-3-5|§C12.3.5]] The Mass Dimension of the Coupling Decides How D Grows with the Order
- [[§C12.3 Power Counting꞉ the Superficial Degree of Divergence#^thm-c12-3-6|§C12.3.6]] A Marginal Coupling Gives the Same Logarithmic Divergences at Every Order
- [[§C12.4 The Wilsonian View and Effective Field Theory#^thm-c12-4-2|§C12.4.2]] Irrelevant Terms Are Suppressed, and at Fixed Order Only Finitely Many Couplings Enter
