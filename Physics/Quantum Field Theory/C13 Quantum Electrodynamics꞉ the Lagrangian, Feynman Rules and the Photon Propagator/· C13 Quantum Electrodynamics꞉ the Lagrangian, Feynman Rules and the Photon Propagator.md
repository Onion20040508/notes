---
type: chapter
subject: "[[Quantum Field Theory]]"
level: C
chapter: C13
tags: [chapter, quantum-field-theory]
---
# C13 Quantum Electrodynamics: the Lagrangian, Feynman Rules and the Photon Propagator
← [[· C12 Feynman Rules for Fermions]] · ↑ [[Quantum Field Theory]] · [[· C14 QED Processes with Fermion Lines]] →

**Builds on:** [[· C1 Preliminaries|C1 Preliminaries]] (18), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (13), [[· C3 The Quantum Scalar Field|C3 The Quantum Scalar Field]] (3), [[· C4 Two-Point Functions, Causality and Propagators|C4 Two-Point Functions, Causality and Propagators]] (9), [[· C6 The Quantum Vector Field|C6 The Quantum Vector Field]] (82), [[· C7 Spinors and the Dirac Equation|C7 Spinors and the Dirac Equation]] (41), [[· C8 The Quantum Spinor Field|C8 The Quantum Spinor Field]] (4), [[· C9 Interactions and Correlation Functions|C9 Interactions and Correlation Functions]] (15), [[· C10 The S-Matrix and Observables|C10 The S-Matrix and Observables]] (6), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (11), [[· C12 Feynman Rules for Fermions|C12 Feynman Rules for Fermions]] (71), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (6), [[· C15 QED Processes with External Photons|C15 QED Processes with External Photons]] (4), [[· C17 Discrete Symmetries and Majorana Fields|C17 Discrete Symmetries and Majorana Fields]] (17), [[· C18 Path-Integral Quantization|C18 Path-Integral Quantization]] (21), [[· CA Mathematical Methods|CA Mathematical Methods]] (16)
**Used by:** [[· C1 Preliminaries|C1 Preliminaries]] (3), [[· C2 Classical Field Theory|C2 Classical Field Theory]] (3), [[· C6 The Quantum Vector Field|C6 The Quantum Vector Field]] (75), [[· C7 Spinors and the Dirac Equation|C7 Spinors and the Dirac Equation]] (3), [[· C11 Feynman Rules for Amplitudes|C11 Feynman Rules for Amplitudes]] (6), [[· C12 Feynman Rules for Fermions|C12 Feynman Rules for Fermions]] (14), [[· C14 QED Processes with Fermion Lines|C14 QED Processes with Fermion Lines]] (90), [[· C15 QED Processes with External Photons|C15 QED Processes with External Photons]] (111), [[· C16 Helicity Amplitudes and Polarized Scattering|C16 Helicity Amplitudes and Polarized Scattering]] (16), [[· C18 Path-Integral Quantization|C18 Path-Integral Quantization]] (20), [[· C19 Radiative Corrections, Renormalization and Effective Field Theory|C19 Radiative Corrections, Renormalization and Effective Field Theory]] (11)

C13 is **quantum electrodynamics: the Lagrangian, the Feynman rules and the photon propagator**, started with Lecture 18 ("Quantum Electrodynamics", 9 Nov 2026; PS §4.7 from p. 121 and §4.8; the user's notes, Lecture 18 update; user decision 2026-11-09: a chapter of its own, Yu's chapter 8, while C12 stays Yukawa only). It puts together the ingredients of the earlier chapters, the Dirac field (C7, C8), the photon field (C6) and the Feynman rules with fermions (C12): the Lagrangian with its three terms, the interaction Hamiltonian, the coupling as $e$ times the conserved current, the gauge covariant derivative $D_\mu = \partial_\mu + ieA_\mu$ and its agreement with minimal coupling in nonrelativistic quantum mechanics (§C13.1); the local gauge symmetry, proved through $D_\mu$ and term by term, and what it is for (§C13.2); the photon lines in the course's notation $\hat A_\mu$, $\epsilon^r_\mu(p)$, $\hat a^r_{\mathbf p}$: the field, the four polarizations of which two are physical, the weighted completeness relation, the propagator $-ig_{\mu\nu}/(q^2 + i\varepsilon)$ and its wrong-sign component, each proved in C6 (§C13.3); the Feynman rules: external photons $\epsilon_\mu$, $\epsilon^\ast_\mu$, the vertex $-ie\gamma^\mu$, the rules for $i\mathcal M$ as the Yukawa rules with a new vertex and boson line, and one-photon exchange next to scalar exchange (§C13.4); and the nonrelativistic limit: the Coulomb potential $e^2/4\pi r$ from the $g_{00}$ component, the signs for antiparticles from the spinor products and the contractions, why the sign of $\mathcal M$ relative to the unscattered term is physical, and the table of attraction and repulsion (§C13.5). The Yukawa half of the lecture's Part C, with the Born comparison $i\mathcal M_{\rm NR} = -i\tilde V(\mathbf q)$, is [[§C12.9 The Yukawa Potential|§C12.9]]. The processes computed with these rules follow in two chapters: those whose external particles are all fermions in [[· C14 QED Processes with Fermion Lines|C14]] (Lectures 19 and 21, Problem Sets 10–13), those with external photons in [[· C15 QED Processes with External Photons|C15]] (Lecture 22, Problem Set 13). Problem Set 13 ("More QED Processes"; the user's solution, 2026-12-07), Problem 1, derives the photon propagator as a Green's function, in the course's conventions and part by part: the field equation with a conserved external source and the operator $(\partial^2)_{\mu\nu} = -g_{\mu\nu}\partial^2 + \partial_\mu\partial_\nu$, the gauge invariance of the action, the inverse Green's function $i(k^2g_{\mu\nu} - k_\mu k_\nu)$ and its null vector $k^\nu$, the pure-gauge direction, so that no Green's function exists (§C13.6); then the gauge-fixing term $-\frac{1}{2\xi}(\partial_\mu A^\mu)^2$, the operator and the inverse Green's function with the gauge parameter, and the propagator $\frac{-i}{k^2 + i\varepsilon}\bigl[g^{\nu\lambda} - (1 - \xi)\frac{k^\nu k^\lambda}{k^2 + i\varepsilon}\bigr]$ by an ansatz in $g$ and $kk$, with the Feynman gauge $\xi = 1$ of the course's rules; added and marked so: the inversion formula in general, the two projectors along and orthogonal to $k$, and the corollary that $\xi$ drops out between conserved currents (§C13.7; the same results in Yu's and PS's form are at home in [[· C6 The Quantum Vector Field|C6]]). Problem Set 13 adds five sections in all: these two, [[§C14.12 Electron–Muon Scattering꞉ the Heavy-Muon Limit and Mott's Formula|§C14.12]] and [[§C15.5 Pair Annihilation into Two Photons꞉ Diagrams and Amplitude|§C15.5]]–[[§C15.6 Pair Annihilation into Two Photons꞉ Squared Amplitude and Cross Section|§C15.6]]. The careful quantization of the electromagnetic field (Lecture 25) is written with the path integral in C18, [[§C18.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing|§C18.9]]–[[§C18.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity|§C18.11]].

**Lectured and not lectured.** Lectured: §C13.1–§C13.5 (Lecture 18). From a problem set, not from a lecture: §C13.6–§C13.7 (Problem Set 13, Problem 1), with the additions marked as such in §C13.7.

**History.** Split from the single QED chapter on 2026-12-10 (old §C13.1–§C13.5 → §C13.1–§C13.5, old §C13.22–§C13.23 → §C13.6–§C13.7; the processes, old §C13.6–§C13.21 and §C13.24–§C13.27★, are now [[· C14 QED Processes with Fermion Lines|C14]] and [[· C15 QED Processes with External Photons|C15]]; user decision). That chapter was named C8 until 2026-11-18, C8a until 2026-12-09 and C13 until the split; on 2026-11-18 its helicity sections, §C8.12–§C8.17★ since 2026-11-16, moved to the chapter that is now [[· C16 Helicity Amplitudes and Polarized Scattering|C16]], together with the little-group sections of C5 (user decision).

## How C13 relates to Yu and PS
C13 follows the lecture and the user's notes (Parts A, B, C). Yu builds QED the same way in §8.1 and treats the potentials in §8.4.3, with his charge convention $Q_fe$, $e > 0$ ([[§C13.1 The QED Lagrangian and the Covariant Derivative#^cau-c13-1-1|§C13.1, Caution: What e means]]); his photon quantization (§4.4) and propagator (§6.4.4) are the sources of C6, in his notation $e^\mu(p, \sigma)$, $b_{\mathbf p,\sigma}$. PS §4.8 is the lecture's reading. For Problem Set 13, Problem 1, the sources are PS §9.4 with Yu §4.4.2 and §6.4.4 (the photon Green's function).

| Section | Lecture, slides | Yu § and eqs. | Yu's setting | PS |
|---|---|---|---|---|
| §C13.1 | 18: slides 5–6 | §8.1, (8.1)–(8.17), (8.35) | free Dirac Lagrangian, covariant derivative $D_\mu = \partial_\mu + iQ_feA_\mu$, $\mathcal L_{\rm QED}$, $J^\mu_{\rm EM}$; Schrödinger–Pauli limit | §4.1, (4.3)–(4.8); §4.8, (4.129) |
| §C13.2 | 18: slide 7 | §8.1, (8.2)–(8.9) | global and local U(1), $A_\mu \to A_\mu - \frac1e\partial_\mu\theta$, covariance of $D_\mu\psi$ | §4.1, (4.6) |
| §C13.3 | 18: slides 8–9, 12–13 | §4.4, (4.184)–(4.193), (4.228)–(4.232), (4.246)–(4.248); §6.4.4, (6.248)–(6.253) | massless polarization basis and weighted completeness; Feynman-gauge expansion; $[b, b^\dagger] \propto -g$; negative-norm temporal state; photon Feynman propagator | §4.8, (4.130)–(4.132), p. 124 |
| §C13.4 | 18: slides 14–15, 19 | §8.1, rules 1–9; §8.4.3, (8.244) | QED Feynman rules, vertex $-iQ_fe\gamma^\mu$ | §4.8, p. 123, (4.133) |
| §C13.5 | 18: slides 24–29 | §8.4.3, (8.238)–(8.278), (8.286)–(8.287) | Coulomb potential (as the Yukawa result at $m_\phi = 0$); Yu's own Fourier transform from $1/\lvert\mathbf q\rvert^2$ to the Coulomb potential, (8.259)–(8.263), by a residue (the direct transform with a cutoff: §C14.6); the absolute sign from contractions; particle–antiparticle | §4.8, pp. 125–126, (4.133)–(4.136) |
| §C13.6 | — (Problem Set 13, Problem 1(a)–(d)) | §4.4.2, (4.199)–(4.202), (4.214) | the Maxwell Lagrangian, gauge transformations; the kinetic operator from the expanded $F^2$ (in C6) | §9.4, (9.51)–(9.52), p. 295 (the singular matrix) |
| §C13.7 | — (Problem Set 13, Problem 1(e)–(g)) | §4.4.2, (4.211)–(4.223); §6.4.4 | the gauge-fixing term read as a Lagrange multiplier; the field equation with $\xi$; the Feynman-gauge propagator from the quantized field (in C6) | §9.4, (9.56)–(9.58), p. 297 |

## Processes in C13
One process is begun here; its relativistic stages are electron–muon scattering in C14.

| Process | Diagrams and amplitude | Squared amplitude | Cross section and limits | Other versions |
|---|---|---|---|---|
| one-photon exchange between distinguishable fermions | [[§C13.4 Feynman Rules for QED#^ex-c13-4-1\|Example §C13.4.1]] | electron–muon scattering: [[§C14.10 Electron–Muon Scattering꞉ the Squared Amplitude\|§C14.10]] | [[§C14.11 Electron–Muon Scattering꞉ Cross Section and Limits\|§C14.11]]; nonrelativistic limit [[§C13.5 The Coulomb Potential, and Why Like Charges Repel\|§C13.5]]: [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-3\|Theorem §C13.5.3]], [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-7\|Theorem §C13.5.7]] | scalar exchange: [[§C12.9 The Yukawa Potential\|§C12.9]] |

The gauge parameter drops out of every amplitude with one photon between conserved currents: [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-7-7|Corollary §C13.7.7]].

## Sections
- [[§C13.1 The QED Lagrangian and the Covariant Derivative]] — 513 notes Lecture 18 update §18.1–§18.2; PHY 513 Lecture 18, slides 5–6; PS §4.1, §4.8; Yu §8.1
- [[§C13.2 Gauge Invariance]] — 513 notes Lecture 18 update §18.3; PHY 513 Lecture 18, slide 7; Yu §8.1, (8.2)–(8.9)
- [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator]] — 513 notes Lecture 18 update §18.4–§18.5; PHY 513 Lecture 18, slides 8–9, 12–13; PS §4.8, pp. 123–124; Yu §4.4, §6.4.4
- [[§C13.4 Feynman Rules for QED]] — 513 notes Lecture 18 update §18.6; PHY 513 Lecture 18, slides 14–15, 19; PS §4.8, pp. 123–125; Yu §8.1
- [[§C13.5 The Coulomb Potential, and Why Like Charges Repel]] — 513 notes Lecture 18 update §18.7–§18.8; PHY 513 Lecture 18, slides 24–29; PS §4.8, pp. 125–126; Yu §8.4.3
- [[§C13.6 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector]] — PHY 513 Problem Set 13, Problem 1(a)–(d) (statement, Larsen, and the user's solution, 2026-12-07); PS §9.4, (9.51)–(9.52)
- [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter]] — PHY 513 Problem Set 13, Problem 1(e)–(g) (the user's solution, 2026-12-07); PS §9.4, (9.58), p. 297

## Principles
- [[§C13.2 Gauge Invariance#^pr-c13-2-1|§C13.2.1]] Gauge Symmetry of QED
- [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^pr-c13-5-8|§C13.5.8]] Attraction and Repulsion by the Spin of the Exchanged Particle

## Theorems
- [[§C13.1 The QED Lagrangian and the Covariant Derivative#^thm-c13-1-2|§C13.1.2]] The Interaction Hamiltonian of QED
- [[§C13.1 The QED Lagrangian and the Covariant Derivative#^thm-c13-1-3|§C13.1.3]] The QED Coupling Is e Times the Conserved Current
- [[§C13.1 The QED Lagrangian and the Covariant Derivative#^thm-c13-1-4|§C13.1.4]] The Axial Coupling Is Lorentz Invariant but Violates Parity
- [[§C13.1 The QED Lagrangian and the Covariant Derivative#^thm-c13-1-5|§C13.1.5]] The Condensed Form of the QED Lagrangian
- [[§C13.1 The QED Lagrangian and the Covariant Derivative#^thm-c13-1-6|§C13.1.6]] The Covariant Derivative Is Minimal Coupling
- [[§C13.2 Gauge Invariance#^thm-c13-2-2|§C13.2.2]] The Covariant Derivative Transforms Covariantly
- [[§C13.2 Gauge Invariance#^thm-c13-2-3|§C13.2.3]] The QED Lagrangian Is Gauge Invariant
- [[§C13.2 Gauge Invariance#^thm-c13-2-4|§C13.2.4]] A Local Phase Needs the Compensating Shift of the Potential
- [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-1|§C13.3.1]] The Quantized Photon Field in the Course's Form
- [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-2|§C13.3.2]] The Photon Field Is Real: the Photon Is Neutral
- [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-3|§C13.3.3]] Why Only Transverse Polarizations Are Physical
- [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-4|§C13.3.4]] The Weighted Completeness Relation
- [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-5|§C13.3.5]] The Photon Propagator
- [[§C13.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c13-3-6|§C13.3.6]] Lorentz Invariance versus Positivity: the Wrong-Sign Component
- [[§C13.4 Feynman Rules for QED#^thm-c13-4-1|§C13.4.1]] The External Photon Wave Functions
- [[§C13.4 Feynman Rules for QED#^thm-c13-4-2|§C13.4.2]] Photon Fields Contract in Pairs or with External Photons, without Signs
- [[§C13.4 Feynman Rules for QED#^thm-c13-4-3|§C13.4.3]] The QED Vertex
- [[§C13.4 Feynman Rules for QED#^thm-c13-4-4|§C13.4.4]] Feynman Rules for iℳ in QED
- [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-1|§C13.5.1]] The Vector Spinor Products in the Nonrelativistic Limit
- [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-2|§C13.5.2]] The Nonrelativistic QED Amplitude for Distinguishable Fermions
- [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-3|§C13.5.3]] The Coulomb Potential
- [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-4|§C13.5.4]] The Antiparticle Spinor Products in the Nonrelativistic Limit
- [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-5|§C13.5.5]] The Sign from the Contractions: Plus for Two Particles, Minus for Particle and Antiparticle
- [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-6|§C13.5.6]] The Sign of ℳ Relative to the Unscattered Term Is Physical
- [[§C13.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c13-5-7|§C13.5.7]] In QED Like Charges Repel and Opposite Charges Attract
- [[§C13.6 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-6-1|§C13.6.1]] The Scalar Template: One Green's Function Solves Every Source
- [[§C13.6 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-6-3|§C13.6.3]] The Derivative of the Maxwell Lagrangian with Respect to the Field Gradient
- [[§C13.6 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-6-4|§C13.6.4]] The Field Equation with a Source and the Operator $(\partial^2)_{\mu\nu}$
- [[§C13.6 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-6-5|§C13.6.5]] With a Conserved Source the Action Is Gauge Invariant
- [[§C13.6 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-6-6|§C13.6.6]] The Inverse Green's Function of the Maxwell Operator
- [[§C13.6 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c13-6-7|§C13.6.7]] The Null Vector: Without Gauge Fixing There Is No Photon Green's Function
- [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-7-2|§C13.7.2]] The Field Equation and the Operator of the Gauge-Fixed Theory
- [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-7-3|§C13.7.3]] The Inverse Green's Function with the Gauge Parameter
- [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-7-4|§C13.7.4]] The Photon Green's Function for Any Gauge Parameter
- [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-7-5|§C13.7.5]] Inverting a Tensor Built from the Metric and One Vector
- [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-7-6|§C13.7.6]] The Two Projectors behind the Ansatz
- [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c13-7-7|§C13.7.7]] Between Conserved Currents the Gauge Parameter Drops Out

## Models
- [[§C13.1 The QED Lagrangian and the Covariant Derivative#^mod-c13-1-1|§C13.1.1]] Quantum Electrodynamics
- [[§C13.6 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^mod-c13-6-2|§C13.6.2]] The Maxwell Field with an External Source, as in Problem Set 13
- [[§C13.7 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^mod-c13-7-1|§C13.7.1]] The Gauge-Fixed Maxwell Field with a Source
