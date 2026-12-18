---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C10
tags: [chapter, quantum-field-theory]
---
# C10 The S-Matrix and Observables
← [[· C9 Interactions and Correlation Functions]] · ↑ [[Quantum Field Theory]] · [[· C11 Feynman Rules for Amplitudes]] →

**Builds on:** [[· C1 Preliminaries|C1 Preliminaries]] (23), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (3), [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (56), [[· C4 Two-Point Functions, Causality and Propagators|C4 Two-Point Functions, Causality and Propagators]] (4), [[· C5 Poincaré Symmetry and Covariant Fields|C5 Poincaré Symmetry and Covariant Fields]] (6), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (46), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (24), [[· C12 Feynman Rules for Fermions|C12 Feynman Rules for Fermions]] (1), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (5), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (2), [[· CA Mathematical Methods|CA Mathematical Methods]] (67)
**Used by:** [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (1), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (7), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (76), [[· C12 Feynman Rules for Fermions|C12 Feynman Rules for Fermions]] (34), [[· C13 Quantum Electrodynamics꞉ the Lagrangian, Feynman Rules and the Photon Propagator|C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator]] (6), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (104), [[· C15 QED Processes with External Photons|C15 QED Processes with External Photons]] (26), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (8), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (30), [[· C19 Radiative Corrections, Renormalization and Effective Field Theory|C19 Radiative Corrections, Renormalization and Effective Field Theory]] (4)

C10 computes **the $S$-matrix and the observables made from it** (Lecture 15; the user's notes, Ch. 15; §C10.10 from Problem Set 10), in the order of Yu §6.5 (user decision 2026-11-05): the $S$-matrix, the interacting in and out states and the invariant amplitude $\mathcal M$ (§C10.1); transition probabilities in a box (§C10.2) and the cross section (§C10.3), with the flux factor in invariant form, the phase space, the centre-of-mass frame and the threshold of a process; two-body scattering kinematics with the Källén function, opened by $d\sigma$ written once with every factor labelled by its origin (§C10.4); decay widths (§C10.5) and decay kinematics, two-body and ★ three-body with the Dalitz region (§C10.6); the width in the propagator and the Breit–Wigner shape (§C10.7); and the course's careful version of the cross section, with wave packets, ending with the transformation of $\sigma$ as an area (§C10.8–§C10.9); and the same wave-packet derivation for one particle on a fixed classical target, a time-independent external potential: the amplitude defined with $2\pi\delta(E_f - E_i)$, $d\sigma = \frac{1}{v_i}\frac{1}{2E_i}\frac{d^3p_f}{(2\pi)^32E_f}|\mathcal M|^2\,2\pi\delta(E_f - E_i)$ and $d\sigma/d\Omega = |\mathcal M|^2/16\pi^2$ (§C10.10; Problem Set 10, Problem 2(b), PS Problem 4.4(b)). The amplitudes themselves — contractions with external particles, Wick's theorem between particle states, first and second order, the Feynman rules for $i\mathcal M$, amplitudes as amputated correlation functions, the classical source and the worked translations — are in [[· C11 Feynman Rules for Amplitudes]]. The correlation functions, Wick's theorem and the Feynman rules it starts from are in [[· C9 Interactions and Correlation Functions]]. In Yu's book the material of C10 is in §6.2, §6.5 and §10.6.

## How C10 relates to Yu
C10 follows Yu §6.5 subsection by subsection (§C10.2–§C10.6; the width in the propagator, §C10.7, is Yu §10.6), and the course's wave-packet route, Lecture 15 Part B, follows as the careful version (§C10.8–§C10.9), after the decays (user decisions of 2026-10-31: Yu's box route is the main line, "from what setup we arrived at the cross section, step by step"; 2026-11-05: Yu's order, wave packets after the decays). Yu uses box normalization and squares the delta function, $(2\pi)^4\delta^4(0) = \tilde V\tilde T$, where the course uses wave packets; Yu makes $\sigma$ invariant with the Møller velocity, the course shows that the flux factor transforms like an area (§C10.9). Every section opens with a Model box or a setup paragraph saying which Hamiltonian, which states and which vacuum it assumes. Yu derives the width in the propagator from the self-energy (§10.6) (the amputation rule from LSZ, §10.3, §10.5.3: [[· C11 Feynman Rules for Amplitudes|C11]]). Each section states its Yu correspondence in its opening and, where the route differs, in a "Remark: Yu's route".

| Section | Yu § and eqs. | Yu's setting | PS |
|---|---|---|---|
| §C10.1 | §6.2, (6.122)–(6.127); §6.5, (6.272)–(6.275) | $S = U(+\infty, -\infty)$ between asymptotic states; $S = \mathbb I + iT$ | §4.5, (4.70)–(4.73) |
| §C10.2 | §6.5.1, (6.276)–(6.306); Ex. 6.6 | box normalization, $(2\pi)^4\delta^4(0) = \tilde V\tilde T$; transition probability, rate, counting of final states | §4.4, p. 96 |
| §C10.3 | §6.5.2, (6.307)–(6.335) | beam on a fixed target, flux, $\sigma$, Møller velocity, $d\Pi_n$, $d\sigma$; centre-of-mass frame, threshold | §4.5, (4.59)–(4.61), (4.79)–(4.80) |
| §C10.4 | §6.5.3, (6.336)–(6.366); Ex. 6.7 | two-body phase space, Källén function, azimuthal symmetry, equal masses | §4.5, (4.81)–(4.85) |
| §C10.5 | §6.5.4, (6.367)–(6.378) | exponential law, lifetime, branching ratios; box route to $\Gamma_f$; decay threshold | §4.5, (4.62), (4.86) |
| §C10.6 | §6.5.5, (6.379)–(6.411) | two-body decays; ★ three-body phase space, invariant masses, Dalitz region | §4.5, (4.81)–(4.82) |
| §C10.7 | §10.6, (10.259)–(10.275) | width from $\operatorname{Im}\Pi$; Breit–Wigner | §4.5, (4.63)–(4.64) |
| §C10.8 | §6.5.1, (6.276); §6.5.2, (6.308), (6.313), (6.321) | (careful version) cross section as an event rate per flux; no wave packets in Yu | §4.5, (4.59)–(4.61), (4.65)–(4.75) |
| §C10.9 | §6.5.1–§6.5.2, (6.276)–(6.331) | (careful version) box route instead of the packet integrals; Møller velocity instead of the area law | §4.5, (4.76)–(4.80) |
| §C10.10 | — (Yu has no fixed external potential in §6.5; his Coulomb scattering is between two particles) | one packet on a fixed centre; one energy delta function, one velocity | Problem 4.4(b), pp. 129–130; §4.5, (4.65)–(4.79) |

## Processes in C10
The processes of this chapter are worked examples of the tools; the table says where each stage stands.

| Process | Diagrams and amplitude | Squared amplitude | Cross section and limits | Other versions |
|---|---|---|---|---|
| Φ → φφ (decay, Φφ² theory) | [[§C11.4 First Order꞉ Enumerate, then Filter#^ex-c11-4-4\|Example §C11.4.4]] (first order); [[§C10.6 Decay Kinematics#^ex-c10-6-1\|Example §C10.6.1]], step 1 | [[§C10.6 Decay Kinematics#^ex-c10-6-1\|Example §C10.6.1]] | [[§C10.6 Decay Kinematics#^ex-c10-6-1\|Example §C10.6.1]] (width, lifetime, threshold) | question to formula: [[§C11.13 From the Question to the Formula#^ex-c11-13-2\|Example §C11.13.2]] |

The fixed-target formula of [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential|§C10.10]] is used by the electron in a Coulomb field, [[§C14.6 Scattering off a Coulomb Field꞉ Diagrams and Amplitude|§C14.6]]–[[§C14.8 Scattering off a Coulomb Field꞉ Cross Section and Limits|§C14.8]].

## Sections
- [[§C10.1 The S-Matrix and the Invariant Amplitude]] — 513 notes Ch. 15 §15.1; PS §4.5, pp. 102–104
- [[§C10.2 Transition Probabilities in a Box]] — Yu §6.5.1, (6.276)–(6.306); 513 notes Ch. 15 §15.10
- [[§C10.3 The Cross Section]] — Yu §6.5.2, (6.307)–(6.335); 513 notes Ch. 15 §15.2, §15.5–§15.7; PS §4.5, pp. 99–101, 106
- [[§C10.4 Two-Body Scattering Kinematics]] — Yu §6.5.3, (6.336)–(6.366); 513 notes Ch. 15 §15.7; PS §4.5, pp. 106–107
- [[§C10.5 Decay Widths]] — Yu §6.5.4, (6.367)–(6.378); 513 notes Ch. 15 §15.8; PS §4.5, pp. 101, 107–108
- [[§C10.6 Decay Kinematics]] — Yu §6.5.5, (6.379)–(6.411); 513 notes Ch. 15 §15.8; Problem Set 8, Problem 4
- [[§C10.7 The Width in the Propagator]] — Yu §10.6, (10.259)–(10.275); 513 notes Ch. 15 §15.8; PS §4.5, p. 101
- [[§C10.8 Wave Packets and the Cross Section]] — 513 notes Ch. 15 §15.2–§15.3; PS §4.5, pp. 99–105
- [[§C10.9 Evaluating the Cross Section]] — 513 notes Ch. 15 §15.4–§15.6; PS §4.5, pp. 104–106, 108
- [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential]] — PHY 513 Problem Set 10, Problem 2(b); PS Problem 4.4(b), pp. 129–130; §4.5

## Principles
- [[§C10.1 The S-Matrix and the Invariant Amplitude#^pr-c10-1-2|§C10.1.2]] Cluster Decomposition
- [[§C10.1 The S-Matrix and the Invariant Amplitude#^pr-c10-1-3|§C10.1.3]] Interacting In and Out States

## Laws
- [[§C10.5 Decay Widths#^law-c10-5-2|§C10.5.2]] The Exponential Decay Law

## Theorems
- [[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-1|§C10.1.1]] S-Matrix Elements and the Interaction-Picture Evolution Operator
- [[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-4|§C10.1.4]] The S-Matrix Conserves Four-Momentum
- [[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-5|§C10.1.5]] The Mass Dimension of the Amplitude
- [[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-6|§C10.1.6]] The Amplitude of Spinless Particles Is Lorentz Invariant
- [[§C10.1 The S-Matrix and the Invariant Amplitude#^thm-c10-1-7|§C10.1.7]] Spinless 2 → 2 Kinematics in Terms of s and t
- [[§C10.2 Transition Probabilities in a Box#^thm-c10-2-2|§C10.2.2]] Unitary Evolution Preserves the Norm of the Initial State
- [[§C10.2 Transition Probabilities in a Box#^thm-c10-2-3|§C10.2.3]] The Box Dictionary
- [[§C10.2 Transition Probabilities in a Box#^thm-c10-2-4|§C10.2.4]] The Squared Amplitude in a Box
- [[§C10.2 Transition Probabilities in a Box#^thm-c10-2-5|§C10.2.5]] Norms of the Box States
- [[§C10.2 Transition Probabilities in a Box#^thm-c10-2-6|§C10.2.6]] The Transition Probability Grows Linearly in Time; the Rate
- [[§C10.2 Transition Probabilities in a Box#^thm-c10-2-7|§C10.2.7]] Final States in a Periodic Box
- [[§C10.2 Transition Probabilities in a Box#^thm-c10-2-8|§C10.2.8]] The Rate into a Range of Final Momenta
- [[§C10.2 Transition Probabilities in a Box#^thm-c10-2-9|§C10.2.9]] Identical Final Particles: Counting Ordered Tuples in the Box
- [[§C10.3 The Cross Section#^thm-c10-3-2|§C10.3.2]] Events per Unit Volume and Time
- [[§C10.3 The Cross Section#^thm-c10-3-3|§C10.3.3]] One Particle of Each Kind in the Box
- [[§C10.3 The Cross Section#^thm-c10-3-4|§C10.3.4]] The Cross Section in the Rest Frame of A
- [[§C10.3 The Cross Section#^thm-c10-3-5|§C10.3.5]] The Lorentz-Invariant Cross Section
- [[§C10.3 The Cross Section#^thm-c10-3-6|§C10.3.6]] The Møller Velocity and the Velocity Difference
- [[§C10.3 The Cross Section#^thm-c10-3-7|§C10.3.7]] The Flux Factor in Invariant Form (Collinear Beams)
- [[§C10.3 The Cross Section#^thm-c10-3-8|§C10.3.8]] The Phase Space Is Lorentz Invariant
- [[§C10.3 The Cross Section#^thm-c10-3-9|§C10.3.9]] The Differential Cross Section
- [[§C10.3 The Cross Section#^thm-c10-3-10|§C10.3.10]] Spin Sums Are Traces: Independent of the Spin Basis
- [[§C10.3 The Cross Section#^thm-c10-3-11|§C10.3.11]] The Cross Section Is an Area for Every n
- [[§C10.3 The Cross Section#^thm-c10-3-12|§C10.3.12]] The Threshold of a 2 → n Process
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-1|§C10.4.1]] Two-Body Phase Space in the Centre-of-Mass Frame
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-2|§C10.4.2]] The Centre-of-Mass Momentum
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-3|§C10.4.3]] ★ The Centre-of-Mass Flux Factor via λ
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-4|§C10.4.4]] The 2 → 2 Differential Cross Section in the Centre-of-Mass Frame
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-5|§C10.4.5]] The Total 2 → 2 Cross Section; Azimuthal Symmetry
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-6|§C10.4.6]] Two Identical Final Particles: Half the Sphere
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-7|§C10.4.7]] Equal Masses in Pairs
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-8|§C10.4.8]] Momentum Transfers Are Spacelike for Masses Equal in Pairs
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-9|§C10.4.9]] All Masses Equal
- [[§C10.4 Two-Body Scattering Kinematics#^thm-c10-4-10|§C10.4.10]] Energy Scaling of the Equal-Mass 2 → 2 Cross Section
- [[§C10.5 Decay Widths#^thm-c10-5-3|§C10.5.3]] The Lifetime Is the Mean Decay Time
- [[§C10.5 Decay Widths#^thm-c10-5-4|§C10.5.4]] The Transition Probability of One Particle in a Box
- [[§C10.5 Decay Widths#^thm-c10-5-5|§C10.5.5]] The Decay Rate into Fixed Final Momenta
- [[§C10.5 Decay Widths#^thm-c10-5-6|§C10.5.6]] The Decay Rate Formula
- [[§C10.5 Decay Widths#^thm-c10-5-7|§C10.5.7]] The Width Is an Energy for Every n
- [[§C10.5 Decay Widths#^thm-c10-5-8|§C10.5.8]] The Decay Threshold
- [[§C10.5 Decay Widths#^thm-c10-5-9|§C10.5.9]] The Width Is Frame-Independent; a Moving Particle Decays at Γ/γ
- [[§C10.5 Decay Widths#^thm-c10-5-10|§C10.5.10]] Isotropic Decays
- [[§C10.5 Decay Widths#^thm-c10-5-11|§C10.5.11]] ★ Partial Widths Add
- [[§C10.6 Decay Kinematics#^thm-c10-6-1|§C10.6.1]] Two-Body Phase Space at Rest
- [[§C10.6 Decay Kinematics#^thm-c10-6-2|§C10.6.2]] The Two-Body Width
- [[§C10.6 Decay Kinematics#^thm-c10-6-3|§C10.6.3]] Two-Body Decay into Equal Masses
- [[§C10.6 Decay Kinematics#^thm-c10-6-5|§C10.6.5]] ★ Three-Body Phase Space at Rest
- [[§C10.6 Decay Kinematics#^thm-c10-6-6|§C10.6.6]] ★ The Three-Body Width in the Energies
- [[§C10.6 Decay Kinematics#^thm-c10-6-7|§C10.6.7]] ★ The Three-Body Width in the Invariant Masses
- [[§C10.6 Decay Kinematics#^thm-c10-6-8|§C10.6.8]] ★ The Dalitz Region
- [[§C10.7 The Width in the Propagator#^thm-c10-7-2|§C10.7.2]] The Propagator Near Its Pole
- [[§C10.7 The Width in the Propagator#^thm-c10-7-3|§C10.7.3]] The Width Is Invariant; the Decay Rate Is Time-Dilated
- [[§C10.7 The Width in the Propagator#^thm-c10-7-4|§C10.7.4]] The Breit–Wigner Shape and Its Width
- [[§C10.7 The Width in the Propagator#^thm-c10-7-5|§C10.7.5]] ★ The Width from the Self-Energy
- [[§C10.8 Wave Packets and the Cross Section#^thm-c10-8-2|§C10.8.2]] The Normalization Condition Is the Unit Norm
- [[§C10.8 Wave Packets and the Cross Section#^thm-c10-8-3|§C10.8.3]] The Phase Displaces the Packet by b
- [[§C10.8 Wave Packets and the Cross Section#^thm-c10-8-4|§C10.8.4]] The Quantum Cross Section Is the Event Rate per Unit Flux
- [[§C10.8 Wave Packets and the Cross Section#^lem-c10-8-5|§C10.8.5]] Away from the Forward Direction Only iT̂ Contributes
- [[§C10.9 Evaluating the Cross Section#^thm-c10-9-1|§C10.9.1]] The Longitudinal Integrals Give the Velocity Difference
- [[§C10.9 Evaluating the Cross Section#^lem-c10-9-2|§C10.9.2]] The Reflected Root Does Not Contribute
- [[§C10.9 Evaluating the Cross Section#^thm-c10-9-3|§C10.9.3]] The Cross Section for 2 → n Scattering
- [[§C10.9 Evaluating the Cross Section#^thm-c10-9-4|§C10.9.4]] Identical Final Particles: The Resolution of the Identity
- [[§C10.9 Evaluating the Cross Section#^thm-c10-9-5|§C10.9.5]] The Scattering Probabilities Add Up to One
- [[§C10.9 Evaluating the Cross Section#^thm-c10-9-6|§C10.9.6]] The Flux Factor Is a Component of an Antisymmetric Tensor
- [[§C10.9 Evaluating the Cross Section#^thm-c10-9-7|§C10.9.7]] The Cross Section Transforms Like an Area
- [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-2|§C10.10.2]] The Two Energy Delta Functions and Their Two Roots
- [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^lem-c10-10-3|§C10.10.3]] The Reflected Packet Does Not Contribute
- [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-4|§C10.10.4]] The Cross Section off a Fixed Target
- [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-5|§C10.10.5]] The Flux Factor of a Fixed Target Is One over a Single Velocity
- [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c10-10-6|§C10.10.6]] The Differential Cross Section off a Fixed Target

## Models
- [[§C10.2 Transition Probabilities in a Box#^mod-c10-2-1|§C10.2.1]] Two Particles in a Box
- [[§C10.3 The Cross Section#^mod-c10-3-1|§C10.3.1]] Beam on a Fixed Target
- [[§C10.5 Decay Widths#^mod-c10-5-1|§C10.5.1]] A Decaying Particle at Rest
- [[§C10.6 Decay Kinematics#^mod-c10-6-4|§C10.6.4]] Two Scalar Fields with a Φφ² Coupling
- [[§C10.7 The Width in the Propagator#^mod-c10-7-1|§C10.7.1]] The Propagator of an Unstable Particle
- [[§C10.8 Wave Packets and the Cross Section#^mod-c10-8-1|§C10.8.1]] Colliding Wave Packets
- [[§C10.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^mod-c10-10-1|§C10.10.1]] One Particle in a Time-Independent External Potential
