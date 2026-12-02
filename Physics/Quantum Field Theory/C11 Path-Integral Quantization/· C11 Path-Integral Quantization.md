---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C11
tags: [chapter, quantum-field-theory]
---
# C11 Path-Integral Quantization
← [[· C9 Discrete Symmetries and Majorana Fields]] · ↑ [[Quantum Field Theory]] · [[· CA Mathematical Methods]] →

**Builds on:** [[· C1b Classical Field Theory|C1b Classical Field Theory]] (15), [[· C2a The Quantum Scalar Field|C2a The Quantum Scalar Field]] (6), [[· C2b Two-Point Functions, Causality and Propagators|C2b Two-Point Functions, Causality and Propagators]] (5), [[· C6a Interactions and Correlation Functions|C6a Interactions and Correlation Functions]] (14), [[· CA Mathematical Methods|CA Mathematical Methods]] (20)
**Used by:** [[· C1b Classical Field Theory|C1b Classical Field Theory]] (1), [[· CA Mathematical Methods|CA Mathematical Methods]] (2)

C11 is **path-integral quantization**, Yu's chapter 11 (路径积分量子化), begun with Lecture 23 ("Path Integrals", 30 Nov 2026; PS §9.1 and §9.2 to p. 284; Yu §11.1 and §11.2.1–§11.2.2 up to the generating functional; user decision 2026-11-30: a chapter of its own after C9, in Yu's numbering, while C10, the LSZ formula, stays planned). The plan of the course for Lectures 23–26 is to derive quantum field theory a second time, with Feynman's path integral in place of canonical quantization. Nothing in C2–C6 is replaced: the same correlation functions are obtained by a second route, which starts from the action rather than from the Hamiltonian and the operators. Lecture 23 builds the path integral from the bottom: one particle in quantum mechanics, the motivation by the superposition principle and the classical limit, the amplitude $U(x_a, x_b; T)$ as a sum over paths with the phase $S/\hbar$, the time slicing, the matrix elements of the potential and of the kinetic energy between neighbouring slices, the phase-space path integral $\int\mathcal Dp\,\mathcal Dx\,e^{i\int dt\,(p\dot x - H)}$ with the precise meaning of its measure, and Weyl ordering as the condition under which a Hamiltonian enters as a function evaluated at the midpoints (§C11.1; the operator statement and its proof are [[§CA.10 Weyl Ordering and the Midpoint Rule|§CA.10]]); the Gaussian integral over the momenta, the normalization $C(\epsilon) = \sqrt{2\pi i\epsilon/m}$, the Lagrangian path integral $\int\mathcal Dx\,e^{i\int dt\,L}$ and why its normalization drops out of ratios, with the free particle composed slice by slice (§C11.2); many degrees of freedom, the field eigenstates $|\phi\rangle$, the field on a lattice, the path integral for a scalar field in its Hamiltonian and Lagrangian forms, the Lorentz invariance of the weight $e^{iS}$, and the classical field equation as the stationary-phase limit (§C11.3); and the two-point function: the integral with two field insertions splits at the two special times, the field values become Schrödinger-picture operators and then Heisenberg fields, the time ordering is automatic, the boundary configurations are projected onto the vacuum by $T \to \infty(1 - i\epsilon)$, and the correlation function is a ratio of two path integrals, compared with the master formula of [[§C6a.5 The Interacting Vacuum and the Two-Point Function|§C6a.5]], together with the lecture's analogy with statistical mechanics (§C11.4). Quantum Mechanics reaches the one-particle path integral by Sakurai's route, through the composition law of the propagator ([[§C4.2 The Feynman Path Integral|QM §C4.2]]); each agreement is stated in §C11.1–§C11.2.

## How C11 relates to Yu and PS
PS §9.1 is the lecture's reading for the quantum mechanics, with the double slit, the definition of the measure by slicing and the determination of $C(\epsilon)$ from the Schrödinger equation; PS §9.2 to (9.18) for the field and the two-point function. Yu derives the same formulas with Heisenberg-picture position eigenstates ("Feynman kernel"), proves the midpoint rule for Weyl-ordered Hamiltonians by induction, discretizes the field in cells of volume $\Delta V$, and reaches the correlation functions through a rotation of the time contour, where the course uses the tilt $T \to \infty(1 - i\epsilon)$.

| Section | Lecture 23, slides | Yu § and eqs. | PS |
|---|---|---|---|
| §C11.1 | 2–3, 5–10 (Part A), 13–15 (Part B) | §11.1, (11.1)–(11.47) | §9.1, pp. 275–281, (9.1)–(9.3), (9.8)–(9.12) |
| §C11.2 | 16–17 | §11.1, (11.48)–(11.63) | §9.1, pp. 277–279, 282, (9.3)–(9.7), (9.13) |
| §C11.3 | 20–22 (Part C) | §11.2.1, (11.64)–(11.99) | §9.1, (9.12); §9.2, pp. 282–283, (9.14); (9.19) |
| §C11.4 | 2, 23–26 | §11.2.2, (11.100)–(11.114), (11.122)–(11.127) | §9.2, pp. 283–284, (9.15)–(9.18) |
| [[§CA.10 Weyl Ordering and the Midpoint Rule\|§CA.10]] | 15 | §11.1, (11.18)–(11.34) | §9.1, p. 281, (9.10) |

**Lectured and not lectured.** Written as lectured: Parts A–C of Lecture 23 (slides 2–26); the slide slips are recorded as cautions where a reader comparing with the slides would be misled (slide 23, the last evolution factor; slide 25, the overall factor; slide 20, the argument order) and in the ERRATA list. Added from the textbooks, not lectured: the double slit with the phase $S/\hbar$ (PS p. 277), the second way of fixing $C(\epsilon)$ (PS (9.4)–(9.7)), Yu's proof of the midpoint rule and his cells of volume $\Delta V$; worked out here: the ordering correction of $\hat x^2\hat p^2$ beyond the slide's identity, the free particle slice by slice, the classical field equation as the limit of the field path integral, and the comparison table with the master formula. Not used: Yu's rotated time contour (11.115)–(11.121), and everything in PS §9.2 from the functional derivative and the generating functional on. **Planned remainder** (Lectures 24–26, see the Course Log): the generating functional and the Feynman rules from the path integral (Lecture 24, PS §9.2–§9.3), the quantization of the electromagnetic field (Lecture 25, PS §9.4), and fermions, with Grassmann variables (Lecture 26, PS §9.5; the algebra is [[§CB.23 Grassmann Algebras|§CB.23]]).

## Sections
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form]] — PHY 513 Lecture 23, slides 2–15; PS 9.1, pp. 275–281; Yu 11.1, (11.1)–(11.47)
- [[§C11.2 The Lagrangian Path Integral and Its Measure]] — PHY 513 Lecture 23, slides 16–17; PS 9.1, pp. 277–279, 282; Yu 11.1, (11.48)–(11.63)
- [[§C11.3 The Path Integral for a Scalar Field]] — PHY 513 Lecture 23, slides 20–22; PS 9.1–9.2, pp. 281–283; Yu 11.2.1, (11.64)–(11.99)
- [[§C11.4 Correlation Functions from the Path Integral]] — PHY 513 Lecture 23, slides 23–26; PS 9.2, pp. 283–284, (9.15)–(9.18); Yu 11.2.2, (11.100)–(11.127)

## Principles
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^pr-c11-1-1|§C11.1.1]] The Superposition Principle
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^pr-c11-1-2|§C11.1.2]] The Path Integral

## Theorems
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-3|§C11.1.3]] Classical and Quantum Regimes
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-4|§C11.1.4]] Time Slicing
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-5|§C11.1.5]] The Potential between Neighbouring Slices
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-6|§C11.1.6]] The Kinetic Energy between Neighbouring Slices
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-7|§C11.1.7]] One Time Step
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-8|§C11.1.8]] The Phase-Space (Hamiltonian) Path Integral
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-9|§C11.1.9]] The Midpoint Rule for Weyl-Ordered Hamiltonians
- [[§C11.2 The Lagrangian Path Integral and Its Measure#^thm-c11-2-1|§C11.2.1]] The Momentum Integral of One Step
- [[§C11.2 The Lagrangian Path Integral and Its Measure#^thm-c11-2-2|§C11.2.2]] The Lagrangian Path Integral
- [[§C11.3 The Path Integral for a Scalar Field#^thm-c11-3-1|§C11.3.1]] The Path Integral for Many Degrees of Freedom
- [[§C11.3 The Path Integral for a Scalar Field#^thm-c11-3-3|§C11.3.3]] Completeness of the Field Eigenstates
- [[§C11.3 The Path Integral for a Scalar Field#^thm-c11-3-4|§C11.3.4]] The Path Integral for the Scalar Field, Hamiltonian Form
- [[§C11.3 The Path Integral for a Scalar Field#^thm-c11-3-5|§C11.3.5]] The Momentum Integral at Each Point
- [[§C11.3 The Path Integral for a Scalar Field#^thm-c11-3-6|§C11.3.6]] The Path Integral for the Scalar Field, Lagrangian Form
- [[§C11.3 The Path Integral for a Scalar Field#^thm-c11-3-7|§C11.3.7]] The Weight of a History Is Lorentz Invariant
- [[§C11.3 The Path Integral for a Scalar Field#^thm-c11-3-8|§C11.3.8]] The Classical Field from the Path Integral
- [[§C11.4 Correlation Functions from the Path Integral#^thm-c11-4-1|§C11.4.1]] The Integral Splits at the Two Special Times
- [[§C11.4 Correlation Functions from the Path Integral#^thm-c11-4-2|§C11.4.2]] Field Values Become Schrödinger-Picture Operators
- [[§C11.4 Correlation Functions from the Path Integral#^thm-c11-4-3|§C11.4.3]] The Heisenberg Fields Appear
- [[§C11.4 Correlation Functions from the Path Integral#^thm-c11-4-4|§C11.4.4]] Time Ordering Is Automatic
- [[§C11.4 Correlation Functions from the Path Integral#^thm-c11-4-5|§C11.4.5]] The Boundary Configurations Are Projected onto the Vacuum
- [[§C11.4 Correlation Functions from the Path Integral#^thm-c11-4-6|§C11.4.6]] The Path Integral without Insertions
- [[§C11.4 Correlation Functions from the Path Integral#^thm-c11-4-7|§C11.4.7]] Correlation Functions as Ratios of Path Integrals
- [[§C11.4 Correlation Functions from the Path Integral#^thm-c11-4-8|§C11.4.8]] Two Formulas for One Correlation Function

## Models
- [[§C11.3 The Path Integral for a Scalar Field#^mod-c11-3-2|§C11.3.2]] A Real Scalar Field with a Potential
