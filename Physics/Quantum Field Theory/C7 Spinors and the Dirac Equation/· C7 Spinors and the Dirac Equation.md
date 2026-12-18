---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C7
tags: [chapter, quantum-field-theory]
---
# C7 Spinors and the Dirac Equation
← [[· C6 The Quantum Vector Field]] · ↑ [[Quantum Field Theory]] · [[· C8 The Quantum Spinor Field]] →

**Builds on:** [[· C1 Preliminaries|C1 Preliminaries]] (53), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (96), [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (6), [[· C5 Poincaré Symmetry and Covariant Fields|C5 Poincaré Symmetry and Covariant Fields]] (74), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (55), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (3), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (6), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (3), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (15), [[· C19 Radiative Corrections, Renormalization and Effective Field Theory|C19 Radiative Corrections, Renormalization and Effective Field Theory]] (2), [[· CA Mathematical Methods|CA Mathematical Methods]] (32), [[· CB Lie Groups, Lie Algebras and Representations|CB Lie Groups, Lie Algebras and Representations]] (81)
**Used by:** [[· C1 Preliminaries|C1 Preliminaries]] (8), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (7), [[· C5 Poincaré Symmetry and Covariant Fields|C5 Poincaré Symmetry and Covariant Fields]] (13), [[· C6 The Quantum Vector Field|C6 The Quantum Vector Field]] (10), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (247), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (1), [[· C12 Feynman Rules for Fermions|C12 Feynman Rules for Fermions]] (41), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (41), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (88), [[· C15 QED Processes with External Photons|C15 QED Processes with External Photons]] (51), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (141), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (167), [[· C19 Radiative Corrections, Renormalization and Effective Field Theory|C19 Radiative Corrections, Renormalization and Effective Field Theory]] (2), [[· CB Lie Groups, Lie Algebras and Representations|CB Lie Groups, Lie Algebras and Representations]] (55)

C7 builds the Dirac spinor and the classical Dirac field, with its c-number plane-wave spinors (§C7.0–§C7.13). The chapter closes with the spinor part of helicity and chirality ([[§C7.14 Helicity and Chirality of Dirac Spinors|§C7.14]]): chirality as the label of the two irreducible halves of a Dirac spinor, the same in every frame; the helicity two-spinors and the spinors $u_\pm$, $v$ in the helicity basis; the massless and high-energy limit, where helicity becomes chirality; and the helicity basis against the fixed-axis basis. Chirality itself, with $\gamma^5$, the projectors and the Weyl halves, is [[§C7.5 Chirality and Weyl Spinors|§C7.5]]; the general theory is [[§C5.6 Particle States and the Little Group|§C5.6]]–[[§C5.8 Chirality of Fields|§C5.8]]; the applications to amplitudes are [[· C16 Helicity Amplitudes and Polarized Scattering|C16]].

Restructured on 2026-12-10 (user's decision): §C7.14 is the section "Helicity Spinors and the Massless Limit" of the helicity chapter C16 (§C7.13 until 2026-11-16) together with the spinor part of its chirality section. Lectured: chirality (Lectures 7–8, Problem Set 5), the helicity spinors (Problem Set 5, Problem 6; Lecture 20, slides 24–25).

## How §C7.14 relates to Yu and PS
| Section | Lecture, slides | Yu § and eqs. | Yu's setting | PS |
|---|---|---|---|---|
| §C7.14 | 20: slides 24–25 | §5.4.2, (5.158)–(5.199); §8.2.4, (8.100)–(8.107); §8.3, (8.174)–(8.178) | helicity two-spinors and helicity spinors $u_\lambda$, $v_\lambda$; massless limit; comparison with the fixed-axis basis | §3.3, (3.52)–(3.54) |

## Sections
- [[§C7.0 Why Spinors꞉ the Square Root of the Klein–Gordon Equation]] — PS 3.2, 3.4; Yu 1.1, 5.2, 5.3; 513 notes Ch. 7, 8, 9, 10
- [[§C7.1 Spinor Space and the Clifford Action]] — PS 3.2, 3.4; Yu 5.1, 5.2; 513 notes Ch. 8
- [[§C7.2 The Dirac Form]] — PS 3.2; Yu 5.1, 5.2, 5.3; 513 notes Ch. 8
- [[§C7.3 The Lorentz Action on Spinor Space]] — PS 3.1, 3.2; Yu 5.1, 5.2; 513 notes Ch. 7, 8
- [[§C7.4 SL(2,C) and the Group Action on Spinor Space]] — PS 3.2, 3.5; Yu 5.1, 5.2; 513 notes Ch. 8, 9, 10
- [[§C7.5 Chirality and Weyl Spinors]] — PS 3.2, 3.4; Yu 5.1, 5.2; 513 notes Ch. 8, 9
- [[§C7.6 The Dirac Conjugate and the Bilinears]] — PS 3.2, 3.4; Yu 5.3; 513 notes Ch. 8
- [[§C7.7 The Dirac Equation and Its Lagrangian]] — PS 3.2, 3.5; Yu 5.2, 5.3; 513 notes Ch. 8, 10
- [[§C7.8 The Weyl Form and the Weyl Equations]] — PS 3.2, 3.3; Yu 5.3; 513 notes Ch. 8
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field]] — PS 3.4, 3.5; Yu 1.7.3, 5.3, 5.4.3; 513 notes Ch. 3, 8, 9
- [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost]] — PS 3.3; Yu 5.4.1, 5.4.2; 513 notes Ch. 9
- [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates]] — PS 3.3; Yu 5.4.2; 513 notes Ch. 9
- [[§C7.12 Normalization and Spin Sums]] — PS 3.3; Yu 5.4.2; 513 notes Ch. 9
- [[§C7.13 Gamma-Matrix Technology]] — PS 3.4; Yu 7.1, 8.2.2; 513 notes Ch. 9
- [[§C7.14 Helicity and Chirality of Dirac Spinors]] — PS §3.3; Yu §5.4.2, §8.2.4, §8.3; 513 notes Ch. 9; PS5 P6; Lecture 20 (old §C16.5 and the spinor part of old §C16.4, 2026-12-10)

## Laws
- [[§C7.7 The Dirac Equation and Its Lagrangian#^law-c7-7-10|§C7.7.10]] The Positron: the Electron Has an Antiparticle

## Theorems
- [[§C7.0 Why Spinors꞉ the Square Root of the Klein–Gordon Equation#^thm-c7-0-1|§C7.0.1]] Squaring a First-Order Equation
- [[§C7.0 Why Spinors꞉ the Square Root of the Klein–Gordon Equation#^thm-c7-0-2|§C7.0.2]] The Coefficients Cannot Commute
- [[§C7.0 Why Spinors꞉ the Square Root of the Klein–Gordon Equation#^thm-c7-0-3|§C7.0.3]] The Smallest Coefficients Are 4×4 Matrices
- [[§C7.0 Why Spinors꞉ the Square Root of the Klein–Gordon Equation#^thm-c7-0-4|§C7.0.4]] Two Components Suffice Only without Mass
- [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-1|§C7.1.1]] Computing with the Dirac Matrices
- [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-2|§C7.1.2]] How Spinors and Spinor Matrices Change with the Basis
- [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-3|§C7.1.3]] Any Two Sets of Dirac Matrices Are Related by a Change of Basis (Pauli)
- [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-4|§C7.1.4]] The Sixteen Products of γ Matrices
- [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-5|§C7.1.5]] The Eigenvalues of γ⁰ and γⁱ
- [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-6|§C7.1.6]] Identities of σ^μ and σ̄^μ
- [[§C7.1 Spinor Space and the Clifford Action#^thm-c7-1-7|§C7.1.7]] The Chiral Matrices Satisfy the Clifford Algebra
- [[§C7.2 The Dirac Form#^thm-c7-2-1|§C7.2.1]] Hermiticity of the Dirac Matrices
- [[§C7.2 The Dirac Form#^thm-c7-2-2|§C7.2.2]] The Dirac Form Is Fixed by the γ's up to a Real Factor and Has Signature (2, 2)
- [[§C7.2 The Dirac Form#^thm-c7-2-3|§C7.2.3]] Which Changes of Basis Preserve ψ̄
- [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-1|§C7.3.1]] The Spinor Generators Obey the Lorentz Algebra, and the γ's Transform as a Vector
- [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-2|§C7.3.2]] The Generators in the Chiral Basis
- [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-3|§C7.3.3]] The Dirac Representation Is (½, 0) ⊕ (0, ½)
- [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-4|§C7.3.4]] The Spinor Generators Have Half the Eigenvalues of the Vector Generators: Half Angles and the 2π Sign
- [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-5|§C7.3.5]] Λ½ Is Pseudo-Unitary, γ⁰Λ½†γ⁰ = Λ½⁻¹
- [[§C7.3 The Lorentz Action on Spinor Space#^thm-c7-3-6|§C7.3.6]] ψ†ψ Is Invariant under Rotations and Not under Boosts
- [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-1|§C7.4.1]] The Weyl Matrices Lie in SL(2, C)
- [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-2|§C7.4.2]] The Weyl Matrices Cover the Vector Representation
- [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-3|§C7.4.3]] The Spinor Lorentz Matrices Are Pairs of Weyl Matrices
- [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-4|§C7.4.4]] The Rotation Matrices in the Dirac Representation, Entry by Entry
- [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-5|§C7.4.5]] The Boost Matrices in the Dirac Representation, Entry by Entry
- [[§C7.4 SL(2,C) and the Group Action on Spinor Space#^thm-c7-4-6|§C7.4.6]] A Boost Leaves No Spinor Component Invariant
- [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-1|§C7.5.1]] The γ⁵ Algebra
- [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-2|§C7.5.2]] γ⁵ Is Lorentz Invariant and Separates the Weyl Halves
- [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-3|§C7.5.3]] Properties of the Chirality Projectors
- [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-4|§C7.5.4]] ε Is the Invariant Form of a Weyl Slot
- [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-5|§C7.5.5]] Dotted Indices, Conjugation and the Invariant Pairings
- [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-6|§C7.5.6]] A Four-Vector Is a Bispinor
- [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-7|§C7.5.7]] ★ A Future Null Vector Is the Square of a Spinor, and the Lorentz Group Acts on Null Directions by Möbius Maps
- [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-8|§C7.5.8]] The Dirac Matrices in Weyl Indices
- [[§C7.5 Chirality and Weyl Spinors#^thm-c7-5-9|§C7.5.9]] ★ In the Majorana Basis the Dirac Operator Is Real
- [[§C7.6 The Dirac Conjugate and the Bilinears#^thm-c7-6-1|§C7.6.1]] The Dirac Conjugate Transforms with the Inverse
- [[§C7.6 The Dirac Conjugate and the Bilinears#^thm-c7-6-2|§C7.6.2]] Scalar, Vector and Tensor Bilinears
- [[§C7.6 The Dirac Conjugate and the Bilinears#^thm-c7-6-3|§C7.6.3]] Pseudoscalar and Axial Vector under Proper Lorentz Transformations
- [[§C7.6 The Dirac Conjugate and the Bilinears#^thm-c7-6-4|§C7.6.4]] The Bilinears Are Real
- [[§C7.6 The Dirac Conjugate and the Bilinears#^thm-c7-6-5|§C7.6.5]] The Sixteen Bilinears by Lorentz Labels
- [[§C7.6 The Dirac Conjugate and the Bilinears#^thm-c7-6-6|§C7.6.6]] The Tensor Bilinear Contracted with a Field Strength Is a Lorentz Scalar
- [[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-1|§C7.7.1]] The Dirac Equation Is Covariant
- [[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-2|§C7.7.2]] The Dirac Equation Keeps Its Form When ψ and γ Change Together
- [[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-4|§C7.7.4]] The Dirac Lagrangian Is a Lorentz Scalar
- [[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-5|§C7.7.5]] The Dirac Lagrangian under a Change of Basis
- [[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-6|§C7.7.6]] The Field Equations of the Dirac Lagrangian
- [[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-7|§C7.7.7]] The Dirac Lagrangian Is Real up to a Divergence
- [[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-8|§C7.7.8]] Without the i the Two Field Equations Force mψ = 0
- [[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-9|§C7.7.9]] Every Dirac Solution Solves the Klein–Gordon Equation
- [[§C7.7 The Dirac Equation and Its Lagrangian#^thm-c7-7-11|§C7.7.11]] In What Sense the Dirac Equation Holds: Pointwise, as Tempered Distributions, and Smeared
- [[§C7.8 The Weyl Form and the Weyl Equations#^thm-c7-8-1|§C7.8.1]] Bilinears in Weyl Components
- [[§C7.8 The Weyl Form and the Weyl Equations#^thm-c7-8-2|§C7.8.2]] The Dirac Equation in Two-Component Form
- [[§C7.8 The Weyl Form and the Weyl Equations#^thm-c7-8-4|§C7.8.4]] Weyl Plane Waves Have Fixed Helicity
- [[§C7.8 The Weyl Form and the Weyl Equations#^thm-c7-8-5|§C7.8.5]] ★ One Left-Handed Field Has an Invariant Mass Term, Nonzero Only for Anticommuting Components
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-1|§C7.9.1]] Canonical Momenta of the Dirac Field
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-2|§C7.9.2]] The Hamiltonian Density of the Dirac Field
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-3|§C7.9.3]] The Vector Current
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-4|§C7.9.4]] The Axial Current
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-5|§C7.9.5]] The Canonical Energy–Momentum Tensor of the Dirac Field
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-6|§C7.9.6]] Energy and Momentum of the Dirac Field
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-7|§C7.9.7]] The Dirac Momentum Generates Spatial Translations
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-8|§C7.9.8]] The Spin Current and the Angular Momentum of the Dirac Field
- [[§C7.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c7-9-9|§C7.9.9]] The Symmetric Energy–Momentum Tensor of the Dirac Field
- [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-1|§C7.10.1]] Plane Waves Turn the Dirac Equation into Algebra
- [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-2|§C7.10.2]] The Eigenvalues of p̸
- [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-3|§C7.10.3]] Rest-Frame Solutions
- [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-4|§C7.10.4]] In the Rest Frame the Two-Spinor Carries the Spin
- [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-5|§C7.10.5]] The Spinor Boost along z
- [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-6|§C7.10.6]] Explicit Square Roots
- [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-7|§C7.10.7]] The Square-Root Identities
- [[§C7.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c7-10-8|§C7.10.8]] The Spinor Boost from Rest to Momentum p
- [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-1|§C7.11.1]] The Positive-Frequency Spinors u(p)
- [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-2|§C7.11.2]] The Dirac Conjugate of u(p)
- [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-3|§C7.11.3]] The Negative-Frequency Spinors v(p)
- [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-4|§C7.11.4]] The Dirac Conjugate of v(p)
- [[§C7.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c7-11-5|§C7.11.5]] In What Sense a Solution Is a Superposition of Plane Waves
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-1|§C7.12.1]] u†u = 2E
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-2|§C7.12.2]] ūu = 2m
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-3|§C7.12.3]] v†v = 2E
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-4|§C7.12.4]] v̄v = −2m
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-5|§C7.12.5]] u and v Are Orthogonal under the Dirac Conjugate
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-6|§C7.12.6]] u and v Are Orthogonal at Opposite Three-Momenta
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-7|§C7.12.7]] The Spin Sum over u
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-8|§C7.12.8]] The Spin Sum over v
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-9|§C7.12.9]] The Spin Sums Are Covariant
- [[§C7.12 Normalization and Spin Sums#^thm-c7-12-10|§C7.12.10]] Completeness and the Energy Projectors
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-1|§C7.13.1]] Slash Algebra
- [[§C7.13 Gamma-Matrix Technology#^lem-c7-13-2|§C7.13.2]] When Two Slashed Vectors Commute or Anticommute
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-3|§C7.13.3]] Contraction Identities
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-4|§C7.13.4]] Traces of γ Matrices
- [[§C7.13 Gamma-Matrix Technology#^lem-c7-13-5|§C7.13.5]] ★ Reversing the Order inside a γ Trace
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-6|§C7.13.6]] Traces with γ⁵
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-7|§C7.13.7]] γ⁵ as a Totally Antisymmetric Product
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-8|§C7.13.8]] The Antisymmetric Product of Three γ's
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-9|§C7.13.9]] γ⁵ Dualizes σ^μν
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-10|§C7.13.10]] Every Product of γ's Reduces to the Standard Basis
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-11|§C7.13.11]] The Gordon Identity
- [[§C7.13 Gamma-Matrix Technology#^lem-c7-13-12|§C7.13.12]] ★ The 2×2 Fierz Identity
- [[§C7.13 Gamma-Matrix Technology#^thm-c7-13-13|§C7.13.13]] ★ Fierz Rearrangement of Two Chiral Currents
- [[§C7.14 Helicity and Chirality of Dirac Spinors#^thm-c7-14-1|§C7.14.1]] Chirality Labels the Two Irreducible Halves of a Dirac Spinor
- [[§C7.14 Helicity and Chirality of Dirac Spinors#^thm-c7-14-2|§C7.14.2]] Chirality Is Lorentz Invariant
- [[§C7.14 Helicity and Chirality of Dirac Spinors#^thm-c7-14-3|§C7.14.3]] The Helicity Two-Spinors
- [[§C7.14 Helicity and Chirality of Dirac Spinors#^thm-c7-14-4|§C7.14.4]] Helicity Spinors u±
- [[§C7.14 Helicity and Chirality of Dirac Spinors#^thm-c7-14-5|§C7.14.5]] The v Spinors in the Helicity Basis
- [[§C7.14 Helicity and Chirality of Dirac Spinors#^thm-c7-14-6|§C7.14.6]] A Boost That Overtakes a Massive Particle Flips the Helicity of Its Spinor
- [[§C7.14 Helicity and Chirality of Dirac Spinors#^thm-c7-14-7|§C7.14.7]] The Massless and High-Energy Limit: Helicity Becomes Chirality
- [[§C7.14 Helicity and Chirality of Dirac Spinors#^thm-c7-14-8|§C7.14.8]] The Helicity Basis Is the Fixed-Axis Basis Rotated onto the Momentum
- [[§C7.14 Helicity and Chirality of Dirac Spinors#^thm-c7-14-9|§C7.14.9]] The Weyl Halves of a Fixed-Axis Spinor

## Models
- [[§C7.7 The Dirac Equation and Its Lagrangian#^mod-c7-7-3|§C7.7.3]] The Free Dirac Field
- [[§C7.8 The Weyl Form and the Weyl Equations#^mod-c7-8-3|§C7.8.3]] The Weyl Fields
