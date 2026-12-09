---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C4
tags: [chapter, quantum-field-theory]
---
# C4 The Quantum Vector Field
← [[· C3 Poincaré Symmetry and Covariant Fields]] · ↑ [[Quantum Field Theory]] · [[· C5a Spinors and the Dirac Equation]] →

**Builds on:** [[· C1a Preliminaries|C1a Preliminaries]] (46), [[· C1b Classical Field Theory|C1b Classical Field Theory]] (110), [[· C2a The Quantum Scalar Field|C2a The Quantum Scalar Field]] (92), [[· C2b Two-Point Functions, Causality and Propagators|C2b Two-Point Functions, Causality and Propagators]] (61), [[· C3 Poincaré Symmetry and Covariant Fields|C3 Poincaré Symmetry and Covariant Fields]] (17), [[· C5a Spinors and the Dirac Equation|C5a Spinors and the Dirac Equation]] (1), [[· C5b The Quantum Spinor Field|C5b The Quantum Spinor Field]] (9), [[· C6c Feynman Rules for Amplitudes|C6c Feynman Rules for Amplitudes]] (1), [[· C8a Quantum Electrodynamics|C8a Quantum Electrodynamics]] (62), [[· C8b Spin, Helicity and Chirality|C8b Spin, Helicity and Chirality]] (50), [[· C11 Path-Integral Quantization|C11 Path-Integral Quantization]] (12), [[· CA Mathematical Methods|CA Mathematical Methods]] (146)
**Used by:** [[· C1a Preliminaries|C1a Preliminaries]] (3), [[· C1b Classical Field Theory|C1b Classical Field Theory]] (4), [[· C3 Poincaré Symmetry and Covariant Fields|C3 Poincaré Symmetry and Covariant Fields]] (5), [[· C5b The Quantum Spinor Field|C5b The Quantum Spinor Field]] (2), [[· C6c Feynman Rules for Amplitudes|C6c Feynman Rules for Amplitudes]] (2), [[· C8a Quantum Electrodynamics|C8a Quantum Electrodynamics]] (84), [[· C8b Spin, Helicity and Chirality|C8b Spin, Helicity and Chirality]] (100), [[· C11 Path-Integral Quantization|C11 Path-Integral Quantization]] (16)

C4 is the canonical quantization of the vector field, in Yu's order (Yu ch. 4; the propagators Yu §6.4.3–§6.4.4): the vector representation and its spin content (§C4.1); the massive Proca field, an extension beyond the course written in Yu's notation (★ §C4.2–§C4.5, Yu §4.3); and the photon by the covariant (Gupta–Bleuler) route (§C4.6–§C4.11; Yu §4.4, PS §4.8 and §9.4): the Maxwell field, gauge symmetry and gauge fixing, the canonical structure of the Feynman-gauge field, the indefinite mode algebra, the indefinite Fock space, the Gupta–Bleuler condition and the physical photons, and the vector propagators. The path-integral route to the photon is C11 (Yu ch. 11, §11.4; Lecture 25, [[§C11.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing|§C11.9]]–[[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity|§C11.11]]): each chapter links the other, and neither absorbs the other (user decision of 2026-12-07); what the canonical route proves and what it only postulates for a general gauge parameter is [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^rem-c4-8-3|§C4.8, Remark: What the canonical route proves for a general gauge parameter, and what it postulates]]. The photon part was written ahead of the lectures from the user's pre-course notes, Yu and Peskin–Schroeder and completed on 2026-12-07; since then it is written in the course's notation of Lectures 18 and 25, $\epsilon^r_\mu(p)$, $\hat a^r_{\mathbf p}$, $r = 0, \dots, 3$, $[\hat a^r_{\mathbf p}, \hat a^{s\dagger}_{\mathbf q}] = -g^{rs}(2\pi)^3\delta^3(\mathbf p - \mathbf q)$, $D_{\mu\nu}(q)$, with Yu's names in one dictionary ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^cau-c4-6-1|§C4.6, Caution: Names of polarization vectors and mode operators across the sources]]). Lecture 18 used the mode expansion, the polarization basis, the wrong-sign component and the Feynman propagator (course forms in [[· C8a Quantum Electrodynamics|C8a]]); the rest of the photon part (gauge fixing in the canonical setting, the canonical structure, the indefinite Fock space, the Gupta–Bleuler condition, the massless propagator as a distribution) was not lectured in PHY 513 and stays unstarred as part of the course's topic, the quantization of the electromagnetic field.

## Sections
- [[§C4.1 The Vector Field and Its Lorentz Transformation]] — Yu 4.1–4.2, 4.3.1, 1.7.3; 513 notes Ch. 7
- [[§C4.2★ The Proca Field]] — Yu 4.3; 513 notes Ch. 3
- [[§C4.3★ Massive Polarization Vectors and Plane Waves]] — Yu 4.3.1
- [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra]] — Yu 4.3, 4.3.1, 4.3.2
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field]] — Yu 4.3, 4.3.3, 4.2.2, 1.7.3
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing]] — PS 9.4; Yu 4.4.1, 4.4.2
- [[§C4.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum]] — Yu 4.4.2, 4.4.4
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra]] — PS 4.8, 5.5, 9.4; Yu 4.4.1, 4.4.2, 4.4.3, 4.4.4
- [[§C4.9 Energy, Momentum and the Indefinite Fock Space]] — PS 4.8; Yu 4.4.4
- [[§C4.10 The Gupta–Bleuler Condition and Physical Photons]] — PS 9.4; Yu 4.4.4
- [[§C4.11 Vector-Field Propagators]] — PS 4.8, 5.5, 9.4; Yu 6.4.3, 6.4.4

## Principles
- [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^pr-c4-4-2|§C4.4.2]] Equal-Time Commutation Relations of the Proca Field
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^pr-c4-5-1|§C4.5.1]] The Proca Vacuum and Fock Space
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^pr-c4-8-5|§C4.8.5]] Covariant Equal-Time Commutation Relations
- [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^pr-c4-9-5|§C4.9.5]] The Vacuum and the Indefinite Fock Space
- [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^pr-c4-10-1|§C4.10.1]] The Gupta–Bleuler Condition; Physical States

## Laws
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^law-c4-6-4|§C4.6.4]] The Photon Is Massless

## Theorems
- [[§C4.1 The Vector Field and Its Lorentz Transformation#^thm-c4-1-1|§C4.1.1]] The Helicity Matrix of the Vector Representation
- [[§C4.1 The Vector Field and Its Lorentz Transformation#^thm-c4-1-2|§C4.1.2]] A Timelike Momentum Splits a Four-Vector into Spin 0 and Spin 1
- [[§C4.1 The Vector Field and Its Lorentz Transformation#^thm-c4-1-3|§C4.1.3]] The Transverse Space of a Lightlike Momentum Contains the Momentum
- [[§C4.1 The Vector Field and Its Lorentz Transformation#^thm-c4-1-4|§C4.1.4]] The Spin Current of a Vector Field
- [[§C4.1 The Vector Field and Its Lorentz Transformation#^thm-c4-1-5|§C4.1.5]] Spin Charges of the Proca and Maxwell Fields
- [[§C4.1 The Vector Field and Its Lorentz Transformation#^thm-c4-1-6|§C4.1.6]] Orbital Angular Momentum and the Total
- [[§C4.2★ The Proca Field#^thm-c4-2-2|§C4.2.2]] Derivatives of the Proca Lagrangian
- [[§C4.2★ The Proca Field#^thm-c4-2-3|§C4.2.3]] The Proca Equation
- [[§C4.2★ The Proca Field#^thm-c4-2-4|§C4.2.4]] The Lorenz Condition Is a Consequence of the Field Equation
- [[§C4.2★ The Proca Field#^thm-c4-2-5|§C4.2.5]] Proca Equals Klein–Gordon plus the Lorenz Condition
- [[§C4.2★ The Proca Field#^thm-c4-2-6|§C4.2.6]] The Canonical Momenta; π⁰ = 0
- [[§C4.2★ The Proca Field#^thm-c4-2-7|§C4.2.7]] The Spin Charge in Canonical Variables
- [[§C4.2★ The Proca Field#^thm-c4-2-8|§C4.2.8]] A⁰ Is Fixed by the Constraint
- [[§C4.2★ The Proca Field#^thm-c4-2-9|§C4.2.9]] The Proca Hamiltonian
- [[§C4.2★ The Proca Field#^thm-c4-2-10|§C4.2.10]] The Proca Energy Is Positive
- [[§C4.2★ The Proca Field#^thm-c4-2-11|§C4.2.11]] Hamilton's Equations Reproduce the Proca Equation
- [[§C4.2★ The Proca Field#^thm-c4-2-12|§C4.2.12]] The Proca Momentum
- [[§C4.2★ The Proca Field#^thm-c4-2-13|§C4.2.13]] The Proca Momentum Generates Spatial Translations
- [[§C4.2★ The Proca Field#^thm-c4-2-14|§C4.2.14]] Three Degrees of Freedom per Point
- [[§C4.3★ Massive Polarization Vectors and Plane Waves#^thm-c4-3-1|§C4.3.1]] Plane-Wave Solutions of the Proca Equation
- [[§C4.3★ Massive Polarization Vectors and Plane Waves#^thm-c4-3-2|§C4.3.2]] An Orthonormal Tetrad Is Complete
- [[§C4.3★ Massive Polarization Vectors and Plane Waves#^thm-c4-3-3|§C4.3.3]] The Boosted Polarization Vectors Explicitly
- [[§C4.3★ Massive Polarization Vectors and Plane Waves#^thm-c4-3-4|§C4.3.4]] Transversality and Orthonormality
- [[§C4.3★ Massive Polarization Vectors and Plane Waves#^thm-c4-3-5|§C4.3.5]] Polarization Vectors Transform by the Wigner Rotation
- [[§C4.3★ Massive Polarization Vectors and Plane Waves#^thm-c4-3-6|§C4.3.6]] The Helicity Vectors Are a Transverse Orthonormal Basis
- [[§C4.3★ Massive Polarization Vectors and Plane Waves#^thm-c4-3-7|§C4.3.7]] The Massive Polarization Sum
- [[§C4.3★ Massive Polarization Vectors and Plane Waves#^thm-c4-3-8|§C4.3.8]] The Polarization Sum Is Minus the Projector Transverse to p
- [[§C4.3★ Massive Polarization Vectors and Plane Waves#^thm-c4-3-9|§C4.3.9]] The Longitudinal Polarization Grows Like p/m
- [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-3|§C4.4.3]] A⁰ Does Not Commute with A^j at Equal Times
- [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-4|§C4.4.4]] The Heisenberg Equations Are the Proca Equation
- [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-5|§C4.4.5]] Mode Expansion of the Proca Field
- [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-6|§C4.4.6]] Mode Extraction
- [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-7|§C4.4.7]] The Mode Algebra of the Proca Field
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-2|§C4.5.2]] Hamiltonian in Mode Form
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-3|§C4.5.3]] The Zero-Point Energy of the Proca Field
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-4|§C4.5.4]] Momentum in Mode Form
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-5|§C4.5.5]] Ladder Relations
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-6|§C4.5.6]] One-Particle States Have Positive Norm
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-7|§C4.5.7]] Rotations Act on the Mode Operators through the Polarization Vectors
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-8|§C4.5.8]] Proca Quanta Have Spin One
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-9|§C4.5.9]] The Proca Spin in Mode Form
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-10|§C4.5.10]] The Proca Spin Alone Is Not Conserved
- [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-11|§C4.5.11]] Spin One from the Noether Spin
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-1|§C4.6.1]] What Survives the Massless Limit
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-3|§C4.6.3]] Gauge Invariance of F and of the Maxwell Lagrangian; the Mass Term Breaks It
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|§C4.6.5]] The Maxwell Kinetic Operator Is Singular
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-6|§C4.6.6]] No Canonical Momentum for A⁰
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-8|§C4.6.8]] Field Equation of the Gauge-Fixed Lagrangian
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-9|§C4.6.9]] Equivalence with Maxwell's Equations on the Lorenz Subspace
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-10|§C4.6.10]] The Feynman-Gauge Lagrangian up to a Total Derivative
- [[§C4.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c4-7-2|§C4.7.2]] Canonical Momenta of the Gauge-Fixed Field
- [[§C4.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c4-7-3|§C4.7.3]] Hamiltonian Density of the Feynman-Gauge Field
- [[§C4.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c4-7-4|§C4.7.4]] Momentum of the Feynman-Gauge Field
- [[§C4.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c4-7-5|§C4.7.5]] The Feynman-Gauge Momentum Generates Spatial Translations
- [[§C4.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c4-7-6|§C4.7.6]] Spin and Orbital Angular Momentum Are Not Separately Gauge Invariant
- [[§C4.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^thm-c4-7-7|§C4.7.7]] Spin Charges of the Gauge-Fixed Lagrangians
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-1|§C4.8.1]] Only Two Massless Polarizations Can Be Transverse
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-2|§C4.8.2]] Orthonormality and Completeness of the Massless Basis
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-3|§C4.8.3]] The Transverse Polarization Sum
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-6|§C4.8.6]] The Two Feynman-Gauge Lagrangians Give the Same Commutation Relations
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-7|§C4.8.7]] The Lorenz Condition Cannot Hold as an Operator Identity
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-8|§C4.8.8]] The Heisenberg Equations Are the d'Alembert Equation
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-9|§C4.8.9]] Mode Expansion of the Feynman-Gauge Field
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-10|§C4.8.10]] Mode Extraction
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-11|§C4.8.11]] The Indefinite Mode Algebra
- [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-1|§C4.9.1]] Hamiltonian in Mode Form
- [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-2|§C4.9.2]] Zero-Point Energy of the Four Polarizations
- [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-3|§C4.9.3]] Momentum in Mode Form
- [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-4|§C4.9.4]] Ladder Relations
- [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-6|§C4.9.6]] Timelike Photons Have Negative Norm
- [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-2|§C4.10.2]] Gupta–Bleuler Implies the Weak Lorenz Condition
- [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-3|§C4.10.3]] The Gupta–Bleuler Condition in Modes
- [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-4|§C4.10.4]] Physical and Unphysical One-Photon States
- [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-5|§C4.10.5]] Only Transverse Photons Carry Energy and Momentum
- [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-6|§C4.10.6]] Null States
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-1|§C4.11.1]] The Massive Vector Wightman Function
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-2|§C4.11.2]] Commutator and Microcausality of the Massive Vector Field
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-3|§C4.11.3]] The Massive Feynman Propagator and Its Contact Term
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-4|§C4.11.4]] The Covariant Part Is the Green's Function of the Proca Operator
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-5|§C4.11.5]] Wightman and Commutator Functions of the Feynman-Gauge Field
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-6|§C4.11.6]] The Photon Propagator in the Feynman Gauge
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-7|§C4.11.7]] The Massless Propagator as a Distribution
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-8|§C4.11.8]] The Photon Propagator in the ξ Gauges
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-9|§C4.11.9]] Between Conserved Currents Only −g Survives
- [[§C4.11 Vector-Field Propagators#^thm-c4-11-10|§C4.11.10]] The Polarization-Sum Replacement

## Models
- [[§C4.2★ The Proca Field#^mod-c4-2-1|§C4.2.1]] The Free Proca Field
- [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^mod-c4-4-1|§C4.4.1]] The Free Proca Quantum Field
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^mod-c4-6-2|§C4.6.2]] The Free Maxwell Field
- [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^mod-c4-6-7|§C4.6.7]] The Free Gauge-Fixed Vector Field
- [[§C4.7 The Feynman-Gauge Field꞉ Canonical Structure and Angular Momentum#^mod-c4-7-1|§C4.7.1]] The Feynman-Gauge Field as a Canonical System
- [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c4-8-4|§C4.8.4]] The Feynman-Gauge Quantum Field
