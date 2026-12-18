---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C6
tags: [chapter, quantum-field-theory]
---
# C6 The Quantum Vector Field
← [[· C5 Poincaré Symmetry and Covariant Fields]] · ↑ [[Quantum Field Theory]] · [[· C7 Spinors and the Dirac Equation]] →

**Builds on:** [[· C1 Preliminaries|C1 Preliminaries]] (88), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (148), [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (105), [[· C4 Two-Point Functions, Causality and Propagators|C4 Two-Point Functions, Causality and Propagators]] (61), [[· C5 Poincaré Symmetry and Covariant Fields|C5 Poincaré Symmetry and Covariant Fields]] (108), [[· C7 Spinors and the Dirac Equation|C7 Spinors and the Dirac Equation]] (10), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (16), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (1), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (1), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (75), [[· C15 QED Processes with External Photons|C15 QED Processes with External Photons]] (7), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (3), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (2), [[· C18 Path-Integral Quantization|C18 Path-Integral Quantization]] (16), [[· CA Mathematical Methods|CA Mathematical Methods]] (161), [[· CB Lie Groups, Lie Algebras and Representations|CB Lie Groups, Lie Algebras and Representations]] (2)
**Used by:** [[· C1 Preliminaries|C1 Preliminaries]] (4), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (5), [[· C5 Poincaré Symmetry and Covariant Fields|C5 Poincaré Symmetry and Covariant Fields]] (10), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (5), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (2), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (82), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (1), [[· C15 QED Processes with External Photons|C15 QED Processes with External Photons]] (12), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (3), [[· C18 Path-Integral Quantization|C18 Path-Integral Quantization]] (18)

C6 is the canonical quantization of the vector field, in Yu's order (Yu ch. 4; the propagators Yu §6.4.3–§6.4.4): the vector representation and its spin content (§C6.1); the massive Proca field, an extension beyond the course written in Yu's notation (★ §C6.2–§C6.5, Yu §4.3); and the photon by the covariant (Gupta–Bleuler) route (§C6.6–§C6.11; Yu §4.4, PS §4.8 and §9.4): the Maxwell field, gauge symmetry and gauge fixing, the canonical structure of the Feynman-gauge field, the indefinite mode algebra, the indefinite Fock space, the Gupta–Bleuler condition and the physical photons, and the vector propagators. The path-integral route to the photon is C18 (Yu ch. 11, §11.4; Lecture 25, [[§C18.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing|§C18.9]]–[[§C18.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity|§C18.11]]): each chapter links the other, and neither absorbs the other (user decision of 2026-12-07); what the canonical route proves and what it only postulates for a general gauge parameter is [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^rem-c6-8-3|§C6.8, Remark: What the canonical route proves for a general gauge parameter, and what it postulates]]. The photon part was written ahead of the lectures from the user's pre-course notes, Yu and Peskin–Schroeder and completed on 2026-12-07; since then it is written in the course's notation of Lectures 18 and 25, $\epsilon^r_\mu(p)$, $\hat a^r_{\mathbf p}$, $r = 0, \dots, 3$, $[\hat a^r_{\mathbf p}, \hat a^{s\dagger}_{\mathbf q}] = -g^{rs}(2\pi)^3\delta^3(\mathbf p - \mathbf q)$, $D_{\mu\nu}(q)$, with Yu's names in one dictionary ([[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^cau-c6-6-1|§C6.6, Caution: Names of polarization vectors and mode operators across the sources]]). Lecture 18 used the mode expansion, the polarization basis, the wrong-sign component and the Feynman propagator (course forms in [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13]]); the rest of the photon part (gauge fixing in the canonical setting, the canonical structure, the indefinite Fock space, the Gupta–Bleuler condition, the massless propagator as a distribution) was not lectured in PHY 513 and stays unstarred as part of the course's topic, the quantization of the electromagnetic field.

The chapter closes with the vector-field part of helicity and chirality ([[§C6.12 Helicity and Chirality of the Vector Field|§C6.12]]): the helicities $+1, 0, -1$ of the massive quanta (★) and $\pm1$ of photons, from the covariance law and from the Noether spin (★), the linear and the helicity polarization bases, the vector potential without chirality, the field strength $\mathbf E \pm i\mathbf B$ as a mirror pair and the Maxwell Lagrangian in the two members (★, beyond the course), and the spinor and the vector field side by side. It rests on the general theory of [[§C5.6 Particle States and the Little Group|§C5.6]]–[[§C5.8 Chirality of Fields|§C5.8]] and links the pieces already in this chapter (the helicity matrix of §C6.1, the helicity polarization vectors of ★ §C6.3★). Restructured on 2026-12-10 (user's decision): §C6.12 is the photon-helicity section of the helicity chapter C16, moved there from §C6.3★, §C6.5★ and §C6.10 on 2026-11-16, together with the vector part of its chirality section. Photon helicity was touched in Lectures 18, 20 and 22, not in Lecture 25; the helicity mode operators and the photon's Noether spin were not lectured in PHY 513.

Problem Set 15 (optional; no solution by the user, written from the sources on 2026-12-18) adds two sections on electrodynamics in three spacetime dimensions, where the Chern–Simons term $\frac12mF^\mu A_\mu$ gives the photon a mass without breaking the gauge invariance of the action: the dual field strength $F_\lambda = \frac12\epsilon_{\lambda\mu\nu}F^{\mu\nu}$, the gauge variation of the Lagrangian (a total divergence), the field equation $\epsilon^{\mu\alpha\beta}\partial_\alpha F_\beta = mF^\mu$, the Klein–Gordon equation for $F_\nu$ and the single polarization, against two for the Proca field and one for the massless photon in three dimensions ([[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass|§C6.13]]); the canonical energy–momentum tensor, its Belinfante improvement, which is the Maxwell tensor without the mass, its conservation, and, beyond the problem, parity, the null vector of the kernel and (★) the propagator ([[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator|§C6.14]]). These two sections use $g = \operatorname{diag}(+,-,-)$ and $\epsilon^{012} = +1$.

## How §C6.12 relates to Yu and PS
| Section | Lecture, slides | Yu § and eqs. | Yu's setting | PS |
|---|---|---|---|---|
| §C6.12 | 18: slides 9, 13; 20: slide 28 | §4.3.1, (4.103)–(4.121); §4.4.4, (4.267)–(4.280) | helicity vectors and states of the Proca field; photon helicity modes, helicity ±1, Noether spin; linear against helicity polarization vectors; spinor and vector side by side | §9.4, p. 298 |

## Sections
- [[§C6.1 The Vector Field and Its Lorentz Transformation]] — Yu 4.1–4.2, 4.3.1, 1.7.3; 513 notes Ch. 7
- [[§C6.2★ The Proca Field]] — Yu 4.3; 513 notes Ch. 3
- [[§C6.3★ Massive Polarization Vectors and Plane Waves]] — Yu 4.3.1
- [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra]] — Yu 4.3, 4.3.1, 4.3.2
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field]] — Yu 4.3, 4.3.3, 4.2.2, 1.7.3
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing]] — PS 9.4; Yu 4.4.1, 4.4.2
- [[§C6.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum]] — Yu 4.4.2, 4.4.4
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra]] — PS 4.8, 5.5, 9.4; Yu 4.4.1, 4.4.2, 4.4.3, 4.4.4
- [[§C6.9 Energy, Momentum and the Indefinite Fock Space]] — PS 4.8; Yu 4.4.4
- [[§C6.10 The Gupta–Bleuler Condition and Physical Photons]] — PS 9.4; Yu 4.4.4
- [[§C6.11 Vector-Field Propagators]] — PS 4.8, 5.5, 9.4; Yu 6.4.3, 6.4.4
- [[§C6.12 Helicity and Chirality of the Vector Field]] — Yu §4.3.1, §4.4.4; PS §9.4; Lecture 18; Srednicki §34 (old §C16.9 and the vector part of old §C16.4, 2026-12-10)
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass]] — PHY 513 Problem Set 15 (optional), Problem 2(a)–(d)
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator]] — PHY 513 Problem Set 15 (optional), Problem 2(e)–(g); Problem Set 2, Problem 4 (= PS Problem 2.1)

## Principles
- [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^pr-c6-4-2|§C6.4.2]] Equal-Time Commutation Relations of the Proca Field
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^pr-c6-5-1|§C6.5.1]] The Proca Vacuum and Fock Space
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^pr-c6-8-6|§C6.8.6]] Covariant Equal-Time Commutation Relations
- [[§C6.9 Energy, Momentum and the Indefinite Fock Space#^pr-c6-9-5|§C6.9.5]] The Vacuum and the Indefinite Fock Space
- [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^pr-c6-10-1|§C6.10.1]] The Gupta–Bleuler Condition; Physical States

## Laws
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^law-c6-6-5|§C6.6.5]] The Photon Is Massless

## Theorems
- [[§C6.1 The Vector Field and Its Lorentz Transformation#^thm-c6-1-1|§C6.1.1]] The Covariance Law of the Quantum Vector Field
- [[§C6.1 The Vector Field and Its Lorentz Transformation#^thm-c6-1-2|§C6.1.2]] The Helicity Matrix of the Vector Representation
- [[§C6.1 The Vector Field and Its Lorentz Transformation#^thm-c6-1-3|§C6.1.3]] A Timelike Momentum Splits a Four-Vector into Spin 0 and Spin 1
- [[§C6.1 The Vector Field and Its Lorentz Transformation#^thm-c6-1-4|§C6.1.4]] The Transverse Space of a Lightlike Momentum Contains the Momentum
- [[§C6.1 The Vector Field and Its Lorentz Transformation#^thm-c6-1-5|§C6.1.5]] The Spin Current of a Vector Field
- [[§C6.1 The Vector Field and Its Lorentz Transformation#^thm-c6-1-6|§C6.1.6]] Spin Charges of the Proca and Maxwell Fields
- [[§C6.1 The Vector Field and Its Lorentz Transformation#^thm-c6-1-7|§C6.1.7]] Orbital Angular Momentum and the Total
- [[§C6.1 The Vector Field and Its Lorentz Transformation#^thm-c6-1-8|§C6.1.8]] The Total Angular Momentum of the Free Maxwell Field in Terms of the Poynting Vector
- [[§C6.1 The Vector Field and Its Lorentz Transformation#^thm-c6-1-9|§C6.1.9]] ★ The Quadratic Vector Lagrangian Without a Dynamical Spin-0 Component
- [[§C6.2★ The Proca Field#^thm-c6-2-2|§C6.2.2]] Derivatives of the Proca Lagrangian
- [[§C6.2★ The Proca Field#^thm-c6-2-3|§C6.2.3]] The Proca Equation
- [[§C6.2★ The Proca Field#^thm-c6-2-4|§C6.2.4]] The Proca Equation Is Maxwell's Equation with the Current −m²A
- [[§C6.2★ The Proca Field#^thm-c6-2-5|§C6.2.5]] The Lorenz Condition Is a Consequence of the Field Equation
- [[§C6.2★ The Proca Field#^thm-c6-2-6|§C6.2.6]] Proca Equals Klein–Gordon plus the Lorenz Condition
- [[§C6.2★ The Proca Field#^thm-c6-2-7|§C6.2.7]] The Canonical Momenta; π⁰ = 0
- [[§C6.2★ The Proca Field#^thm-c6-2-8|§C6.2.8]] The Spin Charge in Canonical Variables
- [[§C6.2★ The Proca Field#^thm-c6-2-9|§C6.2.9]] A⁰ Is Fixed by the Constraint
- [[§C6.2★ The Proca Field#^thm-c6-2-10|§C6.2.10]] The Proca Hamiltonian
- [[§C6.2★ The Proca Field#^thm-c6-2-11|§C6.2.11]] The Proca Energy Is Positive
- [[§C6.2★ The Proca Field#^thm-c6-2-12|§C6.2.12]] Hamilton's Equations Reproduce the Proca Equation
- [[§C6.2★ The Proca Field#^thm-c6-2-13|§C6.2.13]] The Proca Momentum
- [[§C6.2★ The Proca Field#^thm-c6-2-14|§C6.2.14]] The Proca Momentum Generates Spatial Translations
- [[§C6.2★ The Proca Field#^thm-c6-2-15|§C6.2.15]] The Canonical Proca Momentum versus the Poynting Momentum
- [[§C6.2★ The Proca Field#^thm-c6-2-16|§C6.2.16]] Three Degrees of Freedom per Point
- [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-1|§C6.3.1]] Plane-Wave Solutions of the Proca Equation
- [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-2|§C6.3.2]] An Orthonormal Tetrad Is Complete
- [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-3|§C6.3.3]] The Boosted Polarization Vectors Explicitly
- [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-4|§C6.3.4]] Transversality and Orthonormality
- [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-5|§C6.3.5]] Polarization Vectors Transform by the Wigner Rotation
- [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-6|§C6.3.6]] The Helicity Vectors Are a Transverse Orthonormal Basis
- [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-7|§C6.3.7]] The Massive Polarization Sum
- [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-8|§C6.3.8]] The Polarization Sum Is Minus the Projector Transverse to p
- [[§C6.3★ Massive Polarization Vectors and Plane Waves#^thm-c6-3-9|§C6.3.9]] The Longitudinal Polarization Grows Like p/m
- [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c6-4-3|§C6.4.3]] A⁰ Does Not Commute with A^j at Equal Times
- [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c6-4-4|§C6.4.4]] The Heisenberg Equations Are the Proca Equation
- [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c6-4-5|§C6.4.5]] Mode Expansion of the Proca Field
- [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c6-4-6|§C6.4.6]] The Proca Field as an Operator-Valued Distribution
- [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c6-4-7|§C6.4.7]] Mode Extraction
- [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c6-4-8|§C6.4.8]] The Mode Algebra of the Proca Field
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-2|§C6.5.2]] Hamiltonian in Mode Form
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-3|§C6.5.3]] The Zero-Point Energy of the Proca Field
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-4|§C6.5.4]] Momentum in Mode Form
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-5|§C6.5.5]] Ladder Relations
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-6|§C6.5.6]] One-Particle States Have Positive Norm
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-7|§C6.5.7]] Rotations Act on the Mode Operators through the Polarization Vectors
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-8|§C6.5.8]] Proca Quanta Have Spin One
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-9|§C6.5.9]] The Proca Spin in Mode Form
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-10|§C6.5.10]] The Proca Spin Alone Is Not Conserved
- [[§C6.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c6-5-11|§C6.5.11]] Spin One from the Noether Spin
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-1|§C6.6.1]] What Survives the Massless Limit
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^lem-c6-6-2|§C6.6.2]] The Longitudinal Polarization Decouples from a Conserved Current as m/E
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-4|§C6.6.4]] Gauge Invariance of F and of the Maxwell Lagrangian; the Mass Term Breaks It
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-6|§C6.6.6]] The Maxwell Kinetic Operator Is Singular
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-7|§C6.6.7]] No Canonical Momentum for A⁰
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-8|§C6.6.8]] ★ The Proca Constraints Are Second Class, Maxwell's First Class
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-9|§C6.6.9]] A Lorentz Transformation Changes a Massless Helicity ±1 Wave by a Gauge Transformation
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-11|§C6.6.11]] Field Equation of the Gauge-Fixed Lagrangian
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-12|§C6.6.12]] Equivalence with Maxwell's Equations on the Lorenz Subspace
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c6-6-13|§C6.6.13]] The Feynman-Gauge Lagrangian up to a Total Derivative
- [[§C6.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c6-7-2|§C6.7.2]] Canonical Momenta of the Gauge-Fixed Field
- [[§C6.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c6-7-3|§C6.7.3]] Hamiltonian Density of the Feynman-Gauge Field
- [[§C6.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c6-7-4|§C6.7.4]] Momentum of the Feynman-Gauge Field
- [[§C6.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c6-7-5|§C6.7.5]] The Feynman-Gauge Momentum Generates Spatial Translations
- [[§C6.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c6-7-6|§C6.7.6]] Spin and Orbital Angular Momentum Are Not Separately Gauge Invariant
- [[§C6.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c6-7-7|§C6.7.7]] Spin Charges of the Gauge-Fixed Lagrangians
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-1|§C6.8.1]] Only Two Massless Polarizations Can Be Transverse
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-2|§C6.8.2]] Orthonormality and Completeness of the Massless Basis
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-3|§C6.8.3]] The Transverse Polarization Sum
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-4|§C6.8.4]] The Frame Vector n Enters Only through Pure-Gauge Terms
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-7|§C6.8.7]] Component Form of the Covariant Relations: the Timelike Component Has the Reversed Sign
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-8|§C6.8.8]] The Two Feynman-Gauge Lagrangians Give the Same Commutation Relations
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-9|§C6.8.9]] The Lorenz Condition Cannot Hold as an Operator Identity
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-10|§C6.8.10]] The Heisenberg Equations Are the d'Alembert Equation
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-11|§C6.8.11]] Mode Expansion of the Feynman-Gauge Field
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-12|§C6.8.12]] Mode Extraction
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c6-8-13|§C6.8.13]] The Indefinite Mode Algebra
- [[§C6.9 Energy, Momentum and the Indefinite Fock Space#^thm-c6-9-1|§C6.9.1]] Hamiltonian in Mode Form
- [[§C6.9 Energy, Momentum and the Indefinite Fock Space#^thm-c6-9-2|§C6.9.2]] Zero-Point Energy of the Four Polarizations
- [[§C6.9 Energy, Momentum and the Indefinite Fock Space#^thm-c6-9-3|§C6.9.3]] Momentum in Mode Form
- [[§C6.9 Energy, Momentum and the Indefinite Fock Space#^thm-c6-9-4|§C6.9.4]] Ladder Relations
- [[§C6.9 Energy, Momentum and the Indefinite Fock Space#^thm-c6-9-6|§C6.9.6]] Timelike Photons Have Negative Norm
- [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-2|§C6.10.2]] Gupta–Bleuler Implies the Weak Lorenz Condition
- [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-3|§C6.10.3]] The Gupta–Bleuler Condition in Modes
- [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-4|§C6.10.4]] Physical and Unphysical One-Photon States
- [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-5|§C6.10.5]] Only Transverse Photons Carry Energy and Momentum
- [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-6|§C6.10.6]] Null States
- [[§C6.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c6-10-7|§C6.10.7]] Positivity on the Physical Subspace
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-1|§C6.11.1]] The Massive Vector Wightman Function
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-2|§C6.11.2]] Commutator and Microcausality of the Massive Vector Field
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-3|§C6.11.3]] The Massive Feynman Propagator and Its Contact Term
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-4|§C6.11.4]] The Covariant Part Is the Green's Function of the Proca Operator
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-5|§C6.11.5]] The Covariant Replacement Rule for the Massive Vector Propagator
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-6|§C6.11.6]] Wightman and Commutator Functions of the Feynman-Gauge Field
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-7|§C6.11.7]] The Photon Propagator in the Feynman Gauge
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-8|§C6.11.8]] The Massless Propagator as a Distribution
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-9|§C6.11.9]] The Photon Propagator in the ξ Gauges
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-10|§C6.11.10]] Between Conserved Currents Only −g Survives
- [[§C6.11 Vector-Field Propagators#^thm-c6-11-11|§C6.11.11]] The Polarization-Sum Replacement
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-1|§C6.12.1]] ★ The Helicity Vectors Are Helicity Eigenvectors
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-2|§C6.12.2]] ★ The One-Particle States Are Helicity Eigenstates
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-3|§C6.12.3]] ★ Helicity and Transverse Spin from the Noether Spin
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-4|§C6.12.4]] Helicity Mode Algebra and Expansion
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-5|§C6.12.5]] Photons Have Helicity ±1
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-6|§C6.12.6]] Energy and Momentum of Physical States in Helicity Form
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-7|§C6.12.7]] ★ The Spin of Transverse Photons
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-8|§C6.12.8]] ★ Photon Helicity from the Noether Spin
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-9|§C6.12.9]] ★ Null States Change the Transverse Spin, Not the Helicity
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-10|§C6.12.10]] The Helicity Vectors Are the Linear Vectors in Circular Combination
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-11|§C6.12.11]] ★ The Vector Potential Has No Chirality; the Field Strength Is a Mirror Pair
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-12|§C6.12.12]] ★ The Maxwell Lagrangian and Field Equations in E ± iB
- [[§C6.12 Helicity and Chirality of the Vector Field#^thm-c6-12-13|§C6.12.13]] ★ The Duality Rotation: a Symmetry of the Free Equations and of the Energy, Not of the Lagrangian
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^lem-c6-13-1|§C6.13.1]] Contractions of the Levi-Civita Symbol in Three Spacetime Dimensions
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-2|§C6.13.2]] The Dual Field Strength in Terms of the Potential, and Back
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-3|§C6.13.3]] The Square of the Dual Field Strength Is the Maxwell Invariant
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-4|§C6.13.4]] The Bianchi Identity Is $\partial_\mu F^\mu = 0$
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-6|§C6.13.6]] Under a Gauge Transformation the Lagrangian Changes by a Total Divergence
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^lem-c6-13-7|§C6.13.7]] The Variation of the Chern–Simons Action: the Factor $\frac12$ Doubles
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-8|§C6.13.8]] The Derivatives of the Lagrangian
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-9|§C6.13.9]] The Field Equation of the Topologically Massive Photon
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-10|§C6.13.10]] The Field Equation Is Gauge Invariant and Imposes No Condition on $\partial_\mu A^\mu$
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^lem-c6-13-11|§C6.13.11]] The Curl of the Curl in Three Spacetime Dimensions
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-12|§C6.13.12]] Each Component of the Dual Field Strength Obeys the Klein–Gordon Equation
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-13|§C6.13.13]] The Field Equation Is a First-Order Factor of the Klein–Gordon Operator
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-14|§C6.13.14]] Plane Waves of the Topologically Massive Photon
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-15|§C6.13.15]] The Massive Photon in Three Spacetime Dimensions Has One Physical Polarization
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^thm-c6-13-16|§C6.13.16]] The Field Vector Rotates in the Sense Fixed by the Sign of $m$
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-1|§C6.14.1]] The Canonical Energy–Momentum Tensor of the Topologically Massive Photon
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-2|§C6.14.2]] The Improvement Term and the Symmetric Tensor
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-3|§C6.14.3]] The Improvement Term Is Belinfante's
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-4|§C6.14.4]] The Chern–Simons Term Does Not Appear in the Symmetric Tensor
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-5|§C6.14.5]] The Improved Tensor Is Conserved by the Field Equation
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-6|§C6.14.6]] The Chern–Simons Term Is Odd under Parity
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-7|§C6.14.7]] The Topological Mass Term Does Not Remove the Null Vector of the Kernel
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^lem-c6-14-8|§C6.14.8]] Three Matrices That Close under Multiplication
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-9|§C6.14.9]] ★ The Propagator of the Topologically Massive Photon
- [[§C6.14 Electrodynamics in Three Spacetime Dimensions꞉ the Energy–Momentum Tensor, Parity and the Propagator#^thm-c6-14-10|§C6.14.10]] ★ The Pole at $k^2 = m^2$ Carries One Polarization

## Models
- [[§C6.2★ The Proca Field#^mod-c6-2-1|§C6.2.1]] The Free Proca Field
- [[§C6.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^mod-c6-4-1|§C6.4.1]] The Free Proca Quantum Field
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^mod-c6-6-3|§C6.6.3]] The Free Maxwell Field
- [[§C6.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^mod-c6-6-10|§C6.6.10]] The Free Gauge-Fixed Vector Field
- [[§C6.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^mod-c6-7-1|§C6.7.1]] The Feynman-Gauge Field as a Canonical System
- [[§C6.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c6-8-5|§C6.8.5]] The Feynman-Gauge Quantum Field
- [[§C6.13 Electrodynamics in Three Spacetime Dimensions꞉ the Topological Photon Mass#^mod-c6-13-5|§C6.13.5]] The Topologically Massive Photon
