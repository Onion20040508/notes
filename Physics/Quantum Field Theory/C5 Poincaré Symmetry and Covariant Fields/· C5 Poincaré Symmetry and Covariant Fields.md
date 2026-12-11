---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C5
tags: [chapter, quantum-field-theory]
---
# C5 Poincaré Symmetry and Covariant Fields
← [[· C4 Two-Point Functions, Causality and Propagators]] · ↑ [[Quantum Field Theory]] · [[· C6 The Quantum Vector Field]] →

**Builds on:** [[· C1 Preliminaries|C1 Preliminaries]] (68), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (31), [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (42), [[· C4 Two-Point Functions, Causality and Propagators|C4 Two-Point Functions, Causality and Propagators]] (16), [[· C6 The Quantum Vector Field|C6 The Quantum Vector Field]] (10), [[· C7 Spinors and the Dirac Equation|C7 Spinors and the Dirac Equation]] (13), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (5), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (9), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (6), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (1), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (15), [[· CA Mathematical Methods|CA Mathematical Methods]] (27), [[· CB Lie Groups, Lie Algebras and Representations|CB Lie Groups, Lie Algebras and Representations]] (107)
**Used by:** [[· C1 Preliminaries|C1 Preliminaries]] (15), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (14), [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (19), [[· C6 The Quantum Vector Field|C6 The Quantum Vector Field]] (108), [[· C7 Spinors and the Dirac Equation|C7 Spinors and the Dirac Equation]] (74), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (38), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (1), [[· C10 The S-Matrix and Observables|C10 The S-Matrix and Observables]] (6), [[· C12 Feynman Rules for Fermions|C12 Feynman Rules for Fermions]] (2), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (4), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (8), [[· CB Lie Groups, Lie Algebras and Representations|CB Lie Groups, Lie Algebras and Representations]] (49)

C5 builds the Poincaré symmetry of fields and of states: index slots and spin (§C5.1), the Lorentz algebra and the representations $(j_+, j_-)$ of field indices (§C5.2), how fields transform (§C5.3), the unitary Poincaré operators on states (§C5.4), covariant quantum fields with the free scalar as the first example (§C5.5), and then the general theory of the two labels of spin, as representation theory before the vector and spinor fields: particle states and the little group, the spin of a massive particle and the Pauli–Lubanski vector ([[§C5.6 Particle States and the Little Group|§C5.6]]); massless particles, helicity and its frame dependence ([[§C5.7 Massless Particles and Helicity|§C5.7]]); the chirality of a field component, the rule that a massless field of type $(j_+, j_-)$ carries helicity $j_- - j_+$, and helicity and chirality side by side ([[§C5.8 Chirality of Fields|§C5.8]]). The parts specific to one field are [[§C6.12 Helicity and Chirality of the Vector Field|§C6.12]] and [[§C7.14 Helicity and Chirality of Dirac Spinors|§C7.14]]; the applications to amplitudes are [[· C16 Helicity Amplitudes and Polarized Scattering|C16]].

Restructured on 2026-12-10 (user's decision: "general theory to C5, and discuss respectively and specifically for vector field and spinor field"): §C5.6 and §C5.7 were the second and third sections of the helicity chapter C16 (then "Spin, Helicity and Chirality"), and §C5.8 is the general part of its chirality section. The same two sections on particle states closed this chapter once before, as the starred §C5.6★ and §C5.7★, until 2026-11-18, when they became the foundation of the helicity chapter; they stand without a star because the spin-resolved processes rest on them. Lectured: the definition of helicity and its dependence on the frame (Lecture 20, slides 9, 11, 24; in §C5.7); the comparison of helicity with chirality answers a question asked in Lecture 20 (§C5.8). Not lectured: the little-group construction of §C5.6 and the proofs of §C5.7, from Yu §3.3, the supplement of the user's PHY 513 notes (Ch. 7 §7.7) and the user's pre-course notes; the general layer of §C5.8, added on 2026-11-20 at the user's request, is starred box by box. The one fact about stabilizers of momenta that earlier chapters use is [[§C1.4 The Lorentz Group#^thm-c1-4-5|Theorem §C1.4.5]].

## How §C5.6–§C5.8 relate to Yu and PS
| Section | Lecture, slides | Yu § and eqs. | Yu's setting | PS |
|---|---|---|---|---|
| §C5.6 | — (not lectured) | §3.3, (3.87)–(3.109); §3.3.1, (3.110)–(3.177) | one-particle states as representations; standard momentum, little group; massive particles and spin; Pauli–Lubanski vector | — |
| §C5.7 | 20: slides 9, 11, 24 | §3.3.1, (3.175)–(3.177); §3.3.2, (3.178)–(3.218) | the massless little group $ISO(2)$, continuous spin; helicity of states; invariance and quantization for massless particles; Pauli–Lubanski vector; parity pairs | §5.2, p. 141 |
| §C5.8 | 20: slides 8, 9, 11, 24; 7–8 (the Weyl halves) | §5.1, (5.36); §8.3, (8.159)–(8.168), (8.174)–(8.189) | $\gamma^5$ a Lorentz scalar; chirality projectors and projected fields; helicity and chirality at high energy; (beyond Yu) chirality of any field, the rule helicity $= j_- - j_+$ for massless fields, the vector potential and $\mathbf E \pm i\mathbf B$, the Maxwell Lagrangian in these variables | §3.4, pp. 50–51, (3.68)–(3.72) |

## Sections
- [[§C5.1 Index Slots, Rotations and Spin in Field Theory]] — PS 3.1; Yu 3.2, 3.3.1; 513 notes Ch. 7
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields]] — PS 3.1; Yu 3.2, 4.1; 513 notes Ch. 1, 7
- [[§C5.3 How Fields Transform under the Lorentz Group]] — PS 3.1; Yu 4.1, 4.2; 513 notes Ch. 7
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra]] — PS 2.3, 3.1; Yu 3.1, 3.2; 513 notes Ch. 7
- [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation]] — PS 2.3, 3.1; Yu 3.1, 3.2; 513 notes Ch. 7
- [[§C5.6 Particle States and the Little Group]] — Yu §3.3, §3.3.1; 513 notes Ch. 7 (from C16, 2026-12-10)
- [[§C5.7 Massless Particles and Helicity]] — PHY 513 Lecture 20, slides 9, 11, 24; Yu §3.3.1–§3.3.2; 513 notes Ch. 7 §7.7 (from C16, 2026-12-10)
- [[§C5.8 Chirality of Fields]] — PHY 513 Lecture 20, slides 8, 9, 11, 24; Srednicki §34; 513 notes Ch. 7 §7.4 (general part of old §C16.4, 2026-12-10)

## Principles
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^pr-c5-4-1|§C5.4.1]] Poincaré Invariance on the Hilbert Space
- [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation#^pr-c5-5-1|§C5.5.1]] Covariance of Quantum Fields
- [[§C5.6 Particle States and the Little Group#^pr-c5-6-1|§C5.6.1]] Particles Are Irreducible Unitary Representations

## Laws
- [[§C5.6 Particle States and the Little Group#^law-c5-6-2|§C5.6.2]] Physical Particles Have p² ≥ 0 and p⁰ > 0
- [[§C5.7 Massless Particles and Helicity#^law-c5-7-4|§C5.7.4]] Massless Particles Have No Continuous Spin

## Theorems
- [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^lem-c5-1-1|§C5.1.1]] In Three Dimensions an Antisymmetric Pair Is One Index
- [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^thm-c5-1-2|§C5.1.2]] Spin j: the Multiplets of the Rotation Algebra and the Casimir Test
- [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^thm-c5-1-3|§C5.1.3]] Integer and Half-Integer Spin: SO(3) or Only SU(2)
- [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^thm-c5-1-4|§C5.1.4]] States Allow a Sign: Projective Rotations Are Representations of SU(2)
- [[§C5.1 Index Slots, Rotations and Spin in Field Theory#^lem-c5-1-5|§C5.1.5]] ★ Rotation Weights of a Two-Index Tensor in Three Dimensions
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-1|§C5.2.1]] The Lorentz Algebra on the Index of Every Field
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-2|§C5.2.2]] Boosts Do Not Close: Two Boosts Make a Rotation
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-3|§C5.2.3]] The Generators Split into Two Commuting Angular Momenta
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-4|§C5.2.4]] A Lorentz Transformation Is Two Rotations through Complex-Conjugate Angles
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-5|§C5.2.5]] Every Field Index Is a Sum of (j₊, j₋), Read Off by the Casimirs
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-6|§C5.2.6]] Rotation Content, the 2π Rotation, Tensors and Spinors
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-7|§C5.2.7]] Parity and Complex Conjugation Exchange j₊ and j₋
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-8|§C5.2.8]] Field Indices Carry Non-Unitary Representations
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-9|§C5.2.9]] The Representations (½, 0) and (0, ½)
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-10|§C5.2.10]] The Vector Representation Is (½, ½)
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-11|§C5.2.11]] Parity on Four-Vectors; Parity-Invariant Fields Contain Both Copies
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-12|§C5.2.12]] Rotation and Boost Weights of a Component
- [[§C5.2 The Lorentz Algebra and the Representations (j₊, j₋) of Fields#^thm-c5-2-13|§C5.2.13]] The Four-Vector Is Not (1, 0) ⊕ (0, 0): Boosts Decide What Rotations Cannot
- [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-1|§C5.3.1]] The Orbital Generators Move the Argument
- [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-2|§C5.3.2]] The Orbital Generators Obey the Lorentz Algebra
- [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-3|§C5.3.3]] Orbital Plus Spin
- [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-4|§C5.3.4]] A One-Component Field Carries the Trivial Representation
- [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-5|§C5.3.5]] Vector Fields, Upper and Lower Index
- [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-6|§C5.3.6]] Products of Fields Add Each Copy Separately
- [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-7|§C5.3.7]] Two-Index Tensor Fields
- [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-8|§C5.3.8]] The Field Strength Is (1, 0) ⊕ (0, 1)
- [[§C5.3 How Fields Transform under the Lorentz Group#^thm-c5-3-9|§C5.3.9]] Invariant Lagrangians Are (0, 0) Pieces, One Term for Each (0, 0)
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-2|§C5.4.2]] Symmetries Act by Unitary or Antiunitary Operators (Wigner)
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-3|§C5.4.3]] Projective Representations Lift to the Covering Group
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-5|§C5.4.5]] The Generators Are Hermitian
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-6|§C5.4.6]] Finite Transformations as Exponentials
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-7|§C5.4.7]] How the Generators Transform
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-8|§C5.4.8]] The Generators about a Shifted Origin
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-9|§C5.4.9]] The Poincaré Algebra
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-10|§C5.4.10]] The Boost Generators Are Conserved but Label No Stationary States
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-11|§C5.4.11]] P² Is a Casimir Operator
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^thm-c5-4-12|§C5.4.12]] An Invariant Vacuum Has Zero Four-Momentum
- [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation#^lem-c5-5-2|§C5.5.2]] The Transformation Laws on Distributions
- [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation#^thm-c5-5-3|§C5.5.3]] Translations of a Field; the Heisenberg Equation
- [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation#^thm-c5-5-4|§C5.5.4]] Lorentz Transformations of a Field: Orbital plus Spin
- [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation#^thm-c5-5-5|§C5.5.5]] The Free Scalar Field Carries a Unitary Representation
- [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation#^thm-c5-5-6|§C5.5.6]] The Free Scalar Field Transforms as a Scalar
- [[§C5.5 Covariant Quantum Fields and the Free Scalar's Representation#^thm-c5-5-7|§C5.5.7]] The Noether Charges Are the Generators
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-3|§C5.6.3]] One Particle, One Orbit
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-4|§C5.6.4]] The Wigner Element Lies in the Little Group
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-5|§C5.6.5]] The Induced Representation
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-6|§C5.6.6]] The Induced States Are Relativistically Normalized
- [[§C5.6 Particle States and the Little Group#^lem-c5-6-7|§C5.6.7]] The Choices of the Standard Momentum and the Standard Transformation Are Immaterial
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-8|§C5.6.8]] The Little Groups of the Physical Orbits
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-9|§C5.6.9]] The Massive Little Group Is SO(3)
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-10|§C5.6.10]] Massive Particles Carry Spin
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-11|§C5.6.11]] Rotations Act by the Rotation Itself
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-12|§C5.6.12]] The Pauli–Lubanski Vector and the Second Casimir
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-13|§C5.6.13]] The Casimirs of a Massive Particle
- [[§C5.6 Particle States and the Little Group#^thm-c5-6-14|§C5.6.14]] A Field That Creates a Particle of Spin s Contains Spin s
- [[§C5.7 Massless Particles and Helicity#^thm-c5-7-1|§C5.7.1]] The Massless Little Group Is ISO(2)
- [[§C5.7 Massless Particles and Helicity#^thm-c5-7-2|§C5.7.2]] Generators of the Massless Little Group
- [[§C5.7 Massless Particles and Helicity#^thm-c5-7-3|§C5.7.3]] Nonzero Translation Eigenvalues Come in Circles
- [[§C5.7 Massless Particles and Helicity#^thm-c5-7-5|§C5.7.5]] Helicity Is Lorentz Invariant
- [[§C5.7 Massless Particles and Helicity#^lem-c5-7-6|§C5.7.6]] The Helicity Spectrum of a Massive Particle
- [[§C5.7 Massless Particles and Helicity#^thm-c5-7-7|§C5.7.7]] The Helicity of a Massive Particle Flips for an Observer Who Overtakes It
- [[§C5.7 Massless Particles and Helicity#^thm-c5-7-8|§C5.7.8]] Helicity Is Quantized
- [[§C5.7 Massless Particles and Helicity#^thm-c5-7-9|§C5.7.9]] The Pauli–Lubanski Vector of a Massless Particle
- [[§C5.7 Massless Particles and Helicity#^thm-c5-7-10|§C5.7.10]] Parity Pairs Helicity λ with −λ
- [[§C5.7 Massless Particles and Helicity#^thm-c5-7-11|§C5.7.11]] Little-Group Translations Shift a Polarization Vector by the Momentum
- [[§C5.8 Chirality of Fields#^thm-c5-8-1|§C5.8.1]] ★ A Massless Field of Type (j₊, j₋) Carries Helicity j₋ − j₊

## Models
- [[§C5.4 Quantum Poincaré Transformations and the Poincaré Algebra#^mod-c5-4-4|§C5.4.4]] A Relativistic Quantum Theory
