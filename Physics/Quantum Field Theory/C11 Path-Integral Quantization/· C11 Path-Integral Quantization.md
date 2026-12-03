---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C11
tags: [chapter, quantum-field-theory]
---
# C11 Path-Integral Quantization
← [[· C9 Discrete Symmetries and Majorana Fields]] · ↑ [[Quantum Field Theory]] · [[· CA Mathematical Methods]] →

**Builds on:** [[· C1b Classical Field Theory|C1b Classical Field Theory]] (17), [[· C2a The Quantum Scalar Field|C2a The Quantum Scalar Field]] (6), [[· C2b Two-Point Functions, Causality and Propagators|C2b Two-Point Functions, Causality and Propagators]] (28), [[· C6a Interactions and Correlation Functions|C6a Interactions and Correlation Functions]] (43), [[· C6c Feynman Rules for Amplitudes|C6c Feynman Rules for Amplitudes]] (4), [[· CA Mathematical Methods|CA Mathematical Methods]] (74)
**Used by:** [[· C1b Classical Field Theory|C1b Classical Field Theory]] (1), [[· CA Mathematical Methods|CA Mathematical Methods]] (2)

C11 is **path-integral quantization**, Yu's chapter 11 (路径积分量子化), begun with Lecture 23 ("Path Integrals", 30 Nov 2026; PS §9.1 and §9.2 to p. 284; Yu §11.1 and §11.2.1–§11.2.2 up to the generating functional; user decision 2026-11-30: a chapter of its own after C9, in Yu's numbering, while C10, the LSZ formula, stays planned). The plan of the course for Lectures 23–26 is to derive quantum field theory a second time, with Feynman's path integral in place of canonical quantization. Nothing in C2–C6 is replaced: the same correlation functions are obtained by a second route, which starts from the action rather than from the Hamiltonian and the operators. Lecture 23 builds the path integral from the bottom: one particle in quantum mechanics, the motivation by the superposition principle and the classical limit, the amplitude $U(x_a, x_b; T)$ as a sum over paths with the phase $S/\hbar$, the time slicing, the matrix elements of the potential and of the kinetic energy between neighbouring slices, the phase-space path integral $\int\mathcal Dp\,\mathcal Dx\,e^{i\int dt\,(p\dot x - H)}$ with the precise meaning of its measure, and Weyl ordering as the condition under which a Hamiltonian enters as a function evaluated at the midpoints (§C11.1; the operator statement and its proof are [[§CA.10 Weyl Ordering and the Midpoint Rule|§CA.10]]); the Gaussian integral over the momenta, the normalization $C(\epsilon) = \sqrt{2\pi i\epsilon/m}$, the Lagrangian path integral $\int\mathcal Dx\,e^{i\int dt\,L}$ and why its normalization drops out of ratios, with the free particle composed slice by slice (§C11.2); many degrees of freedom, the field eigenstates $|\phi\rangle$, the field on a lattice, the path integral for a scalar field in its Hamiltonian and Lagrangian forms, the Lorentz invariance of the weight $e^{iS}$, and the classical field equation as the stationary-phase limit (§C11.3); and the two-point function: the integral with two field insertions splits at the two special times, the field values become Schrödinger-picture operators and then Heisenberg fields, the time ordering is automatic, the boundary configurations are projected onto the vacuum by $T \to \infty(1 - i\epsilon)$, and the correlation function is a ratio of two path integrals, compared with the master formula of [[§C6a.5 The Interacting Vacuum and the Two-Point Function|§C6a.5]], together with the lecture's analogy with statistical mechanics (§C11.4). Quantum Mechanics reaches the one-particle path integral by Sakurai's route, through the composition law of the propagator ([[§C4.2 The Feynman Path Integral|QM §C4.2]]); each agreement is stated in §C11.1–§C11.2.

Lecture 24 ("Feynman Rules from Path Integrals", 2 Dec 2026; PS §9.2 from p. 284 and §9.3; Yu §11.2.2–§11.2.4) evaluates these path integrals, for the real scalar field. The free action is diagonalized by Fourier modes in a spacetime box; each mode is a Gaussian integral with a purely imaginary coefficient, which converges only because the time contour is tilted, and the tilt is the Feynman $i\epsilon$, $m^2 \to m^2 - i\epsilon$, reached from convergence instead of from time ordering; the result is one over the square root of a functional determinant (§C11.5). A source $J$ coupled to the field turns the path integral into the generating functional $Z(J)$, whose derivatives with respect to the source are the correlation functions; for the free field, completing the square gives $Z(J) = Z(0)\,e^{-\frac12\int\!\!\int JD_FJ}$, with the Feynman propagator as the inverse of the kernel of the action (which is where the rule "propagator $= i \times$ inverse kernel" of [[§C6c.11 Feynman Rules from the Lagrangian|§C6c.11]] comes from), and two, four and $n$ derivatives give the propagator, the three pairings, and Wick's theorem for vacuum values as the differentiation of a Gaussian (§C11.6). An interaction acts on the free generating functional as the operator $\exp[-i\int d^4z\,V(-i\,\delta/\delta J(z))]$; the Feynman rules of $\phi^4$ theory are read off the resulting closed formula, with the two-point function to first order as the worked case, and a table sets the operator route of C6a and the path-integral route side by side, element by element (§C11.7). The Wick rotation $t \to -ix^0$ turns $e^{iS}$ into $e^{-S_E}$ and the generating functional into a partition function in four Euclidean dimensions; the $i\epsilon$ is the first step of that rotation, and the Euclidean correlation function $mK_1(mR)/4\pi^2R$ falls off with the correlation length $1/m$ (§C11.8). The mathematics, Gaussian integrals in many variables with real and complex symmetric kernels and with a linear term, their moments as sums over pairings, functional derivatives, and the inverse and the determinant of a kernel on a lattice, is [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives|§CA.11]]. The user's notes update for Lectures 23–24 (2026-12-02) is a source for all eight sections; what its Lecture 23 chapter adds to §C11.1–§C11.4 is tagged there.

## How C11 relates to Yu and PS
PS §9.1 is the lecture's reading for the quantum mechanics, with the double slit, the definition of the measure by slicing and the determination of $C(\epsilon)$ from the Schrödinger equation; PS §9.2 to (9.18) for the field and the two-point function. Yu derives the same formulas with Heisenberg-picture position eigenstates ("Feynman kernel"), proves the midpoint rule for Weyl-ordered Hamiltonians by induction, discretizes the field in cells of volume $\Delta V$, and reaches the correlation functions through a rotation of the time contour, where the course uses the tilt $T \to \infty(1 - i\epsilon)$. For Lecture 24, PS §9.2 evaluates the free path integral in the same box modes, computes the two- and four-point functions first mode by mode and then with the generating functional, and §9.3 gives the analogy with statistical mechanics. Yu goes in the opposite order: he Wick-rotates first, does the Gaussian integrals in Euclidean space, where they converge, and continues back to the Feynman propagator at the end; his generating functional is normalized to $Z[0] = 1$; his §11.2.4 expands $\phi^4$ theory to first order with diagrams and symmetry factors.

| Section | Lecture: slides | Yu § and eqs. | PS |
|---|---|---|---|
| §C11.1 | 23: 2–3, 5–10 (Part A), 13–15 (Part B) | §11.1, (11.1)–(11.47) | §9.1, pp. 275–281, (9.1)–(9.3), (9.8)–(9.12) |
| §C11.2 | 23: 16–17 | §11.1, (11.48)–(11.63) | §9.1, pp. 277–279, 282, (9.3)–(9.7), (9.13) |
| §C11.3 | 23: 20–22 (Part C) | §11.2.1, (11.64)–(11.99) | §9.1, (9.12); §9.2, pp. 282–283, (9.14); (9.19) |
| §C11.4 | 23: 2, 23–26 | §11.2.2, (11.100)–(11.114), (11.122)–(11.127) | §9.2, pp. 283–284, (9.15)–(9.18) |
| §C11.5 | 24: 2–9 (Part A) | §11.2.2, Fig. 11.2; §11.2.3, (11.175) | §9.2, pp. 284–287, (9.19)–(9.25) |
| §C11.6 | 24: 11–17 (Part B) | §11.2.2, (11.129)–(11.141); §11.2.3, (11.189)–(11.196) | §9.2, pp. 287–292, (9.26)–(9.41) |
| §C11.7 | 24: 19–23 (Part C) | §11.2.4, (11.197)–(11.218) | §9.2, pp. 289, 292, (9.30) |
| §C11.8 | 24: 24–26 | §11.2.2, Fig. 11.2; §11.2.3, (11.142)–(11.157), (11.174)–(11.188) | §9.3, pp. 292–294, (9.42)–(9.48) |
| [[§CA.10 Weyl Ordering and the Midpoint Rule\|§CA.10]] | 23: 15 | §11.1, (11.18)–(11.34) | §9.1, p. 281, (9.10) |
| [[§CA.11 Gaussian Integrals in Many Variables and Functional Derivatives\|§CA.11]] | 24: 9, 13, 14 | §11.2.2, (11.132)–(11.134); §11.2.3, (11.158)–(11.177) | §9.2, (9.24), (9.31)–(9.33) |

**Lectured and not lectured.** Written as lectured: Parts A–C of Lecture 23 (slides 2–26); the slide slips are recorded as cautions where a reader comparing with the slides would be misled (slide 23, the last evolution factor; slide 25, the overall factor; slide 20, the argument order) and in the ERRATA list. Added from the textbooks, not lectured: the double slit with the phase $S/\hbar$ (PS p. 277), the second way of fixing $C(\epsilon)$ (PS (9.4)–(9.7)), Yu's proof of the midpoint rule and his cells of volume $\Delta V$; worked out here: the ordering correction of $\hat x^2\hat p^2$ beyond the slide's identity, the free particle slice by slice, the classical field equation as the limit of the field path integral, and the comparison table with the master formula. Not used at the time of Lecture 23, and taken up with Lecture 24: Yu's rotated time contour (11.115)–(11.121), and everything in PS §9.2 from the functional derivative and the generating functional on. For Lecture 24, written as lectured: Parts A–C (slides 2–26), for the real scalar field; the slide slips are recorded as cautions (slide 5, the operator formula written without $\langle0|\cdots|0\rangle$; slide 9, the kernel called Hermitian; slide 17, the fourth line of the four-point function; slide 26, a factor $i$ in the Euclidean measure) and in the ERRATA list. Added from the textbooks and the user's notes, not lectured: PS's mode-by-mode evaluation of the free two-point function as a second route, Yu's first-order expansion of the generating functional of $\phi^4$ theory with its three diagrams, the closed form of the Euclidean correlation function; worked out here: the tilt applied to the whole action (the damping term is $\epsilon$ times the Euclidean action), the weight on a time contour rotated by any angle, the normal form of a complex symmetric kernel and the recursion for Gaussian moments (§CA.11), and the element-by-element comparison of the two routes. Not written: Yu §11.2.5 (connected correlation functions), which is not part of the lecture. **Planned remainder** (Lectures 25–26, see the Course Log): the quantization of the electromagnetic field (Lecture 25, PS §9.4), and fermions, with Grassmann variables (Lecture 26, PS §9.5; the algebra is [[§CB.23 Grassmann Algebras|§CB.23]]).

## Sections
- [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form]] — PHY 513 Lecture 23, slides 2–15; PS 9.1, pp. 275–281; Yu 11.1, (11.1)–(11.47)
- [[§C11.2 The Lagrangian Path Integral and Its Measure]] — PHY 513 Lecture 23, slides 16–17; PS 9.1, pp. 277–279, 282; Yu 11.1, (11.48)–(11.63)
- [[§C11.3 The Path Integral for a Scalar Field]] — PHY 513 Lecture 23, slides 20–22; PS 9.1–9.2, pp. 281–283; Yu 11.2.1, (11.64)–(11.99)
- [[§C11.4 Correlation Functions from the Path Integral]] — PHY 513 Lecture 23, slides 23–26; PS 9.2, pp. 283–284, (9.15)–(9.18); Yu 11.2.2, (11.100)–(11.127)
- [[§C11.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants]] — PHY 513 Lecture 24, slides 2–9; the user's PHY 513 notes, Lectures 23–24 update; PS 9.2, pp. 284–287, (9.19)–(9.25); Yu 11.2.2, Fig. 11.2; 11.2.3, (11.175)
- [[§C11.6 The Generating Functional and Wick's Theorem]] — PHY 513 Lecture 24, slides 11–17; the user's PHY 513 notes, Lectures 23–24 update; PS 9.2, pp. 287–292, (9.26)–(9.41); Yu 11.2.2, (11.129)–(11.141); 11.2.3, (11.189)–(11.196)
- [[§C11.7 Feynman Rules from the Path Integral]] — PHY 513 Lecture 24, slides 19–23; the user's PHY 513 notes, Lectures 23–24 update; PS 9.2, pp. 289, 292, (9.30); Yu 11.2.4, (11.197)–(11.218)
- [[§C11.8 The Path Integral and Statistical Mechanics꞉ the Wick Rotation]] — PHY 513 Lecture 24, slides 24–26; the user's PHY 513 notes, Lectures 23–24 update; PS 9.3, pp. 292–294, (9.42)–(9.48); Yu 11.2.3, (11.142)–(11.157), (11.174)–(11.188)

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
- [[§C11.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c11-5-1|§C11.5.1]] Orthogonality of the Box Modes and the Reality Condition
- [[§C11.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c11-5-2|§C11.5.2]] The Free Action in Fourier Modes
- [[§C11.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c11-5-3|§C11.5.3]] A Complete Set of Independent Real Modes
- [[§C11.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c11-5-4|§C11.5.4]] The Tilted Time Contour Damps Every Mode
- [[§C11.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c11-5-5|§C11.5.5]] The Free Path Integral, Mode by Mode
- [[§C11.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c11-5-6|§C11.5.6]] The Free Path Integral Is a Functional Determinant
- [[§C11.6 The Generating Functional and Wick's Theorem#^thm-c11-6-1|§C11.6.1]] A Derivative with Respect to the Source Brings Down a Field
- [[§C11.6 The Generating Functional and Wick's Theorem#^thm-c11-6-2|§C11.6.2]] Correlation Functions Are Derivatives of the Generating Functional
- [[§C11.6 The Generating Functional and Wick's Theorem#^thm-c11-6-3|§C11.6.3]] Completing the Square in the Free Action with a Source
- [[§C11.6 The Generating Functional and Wick's Theorem#^thm-c11-6-4|§C11.6.4]] The Inverse of the Kernel Is the Feynman Propagator
- [[§C11.6 The Generating Functional and Wick's Theorem#^thm-c11-6-5|§C11.6.5]] The Free Generating Functional
- [[§C11.6 The Generating Functional and Wick's Theorem#^thm-c11-6-6|§C11.6.6]] The Free Two-Point Function from the Generating Functional
- [[§C11.6 The Generating Functional and Wick's Theorem#^thm-c11-6-7|§C11.6.7]] The Free Four-Point Function from the Generating Functional
- [[§C11.6 The Generating Functional and Wick's Theorem#^thm-c11-6-8|§C11.6.8]] Wick's Theorem from the Generating Functional
- [[§C11.7 Feynman Rules from the Path Integral#^thm-c11-7-1|§C11.7.1]] Interactions Are Derivatives with Respect to the Source
- [[§C11.7 Feynman Rules from the Path Integral#^thm-c11-7-2|§C11.7.2]] The Interacting Generating Functional Is Built from Free Propagators
- [[§C11.7 Feynman Rules from the Path Integral#^thm-c11-7-3|§C11.7.3]] Generating Functional and Correlation Functions of φ⁴ Theory
- [[§C11.7 Feynman Rules from the Path Integral#^thm-c11-7-4|§C11.7.4]] Feynman Rules of φ⁴ Theory Read Off the Generating Functional
- [[§C11.7 Feynman Rules from the Path Integral#^thm-c11-7-5|§C11.7.5]] The Operator Route and the Path-Integral Route, Element by Element
- [[§C11.8 The Path Integral and Statistical Mechanics꞉ the Wick Rotation#^thm-c11-8-1|§C11.8.1]] The Action under the Wick Rotation
- [[§C11.8 The Path Integral and Statistical Mechanics꞉ the Wick Rotation#^thm-c11-8-2|§C11.8.2]] The Wick-Rotated Generating Functional Is a Partition Function
- [[§C11.8 The Path Integral and Statistical Mechanics꞉ the Wick Rotation#^thm-c11-8-3|§C11.8.3]] The iε Is the First Step of the Wick Rotation
- [[§C11.8 The Path Integral and Statistical Mechanics꞉ the Wick Rotation#^thm-c11-8-4|§C11.8.4]] The Euclidean Correlation Function and the Correlation Length

## Models
- [[§C11.3 The Path Integral for a Scalar Field#^mod-c11-3-2|§C11.3.2]] A Real Scalar Field with a Potential
