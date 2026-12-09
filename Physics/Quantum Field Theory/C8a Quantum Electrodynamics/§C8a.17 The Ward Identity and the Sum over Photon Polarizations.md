---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.17
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square|§C8a.16]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy|§C8a.18]] →

*Sources: PHY 513 Lecture 22 (Larsen, 23 Nov 2026, "Compton Scattering"), slides 3, 9, 12–18 (Part B), and transcript · the user's PHY 513 notes, Lecture 22 update, §22.2 "The Ward identity" (Derivation "Current conservation implies $k_\mu\mathcal M^\mu = 0$", Principle "The Ward identity and the polarization sum", paragraphs "Interpretation", "Gauge invariance", "The quantum fine print", "Compton scattering as an example", "Asked in the lecture: what about higher-order diagrams?"), Caution "Slips in the slides", PART 2 (d), (g), paragraph "Correspondence with Yu" · Peskin & Schroeder, An Introduction to Quantum Field Theory, §5.5, pp. 159–161, eqs. (5.75)–(5.80) (page images checked) · Yu Zhao-Huan, 量子场论讲义, §8.6.1, eqs. (8.325)–(8.337) (page images of the current build checked) · PHY 513, Problem Set 12, Problem 1 (statement, and the user's solution, 2026-12-02) · Yu §8.6.1, eqs. (8.338)–(8.347), and Exercise 8.4 (page images of the current build checked: PDF pp. 365–366, 381).*

Does one sum over two photon polarizations or over four? A photon in the initial or the final state has two physical polarizations ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c8a-3-2|Def. §C8a.3.2]]), and those are what an unpolarized cross section sums over. But the only Lorentz-invariant object that can replace a sum $\sum\epsilon^\ast_\mu\epsilon_\nu$ is the metric, which is what a complete set of four polarizations gives ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-4|Theorem §C8a.3.4]]). Lorentz invariance asks for all four, common sense for two. This section shows that both can be had: in any QED amplitude the contributions of the two unphysical polarizations cancel each other, because the photon couples to a conserved current. The statement behind the cancellation is the Ward identity ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]]); its consequence is the replacement $\sum\epsilon^\ast_\mu\epsilon_\nu \to -g_{\mu\nu}$ for external photons ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-3|Theorem §C8a.17.3]]), used in [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-6|Theorem §C8a.16.6]]. The identity is then verified on the Compton amplitude by explicit computation: for the incoming photon as in PHY 513, Problem Set 12, Problem 1 ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]]), for the outgoing photon by Yu's route ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]]), with what each diagram contributes alone ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-7|Theorem §C8a.17.7]]); and on an internal photon line ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-8|Theorem §C8a.17.8]]).

**The mathematical picture.** An amplitude with one external photon singled out is a linear functional of that photon's polarization vector, $\epsilon \mapsto \mathcal M^\mu\epsilon^\ast_\mu$: it is given by a four-component object $\mathcal M^\mu(k)$ ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^def-c8a-17-1|Def. §C8a.17.1]]). The Ward identity says that this functional vanishes on the momentum $k$ itself. It therefore depends only on the class of $\epsilon$ modulo multiples of $k$, which is exactly the freedom that a polarization vector of a massless particle has under Lorentz transformations ([[§C8b.3 Massless Particles and Helicity#^thm-c8b-3-8|Theorem §C8b.3.8]]) and under gauge transformations ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-3|Theorem §C8a.3.3]], 4).

**Setup.** [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]], in which the photon field enters the interaction only through $e\,j^\mu A_\mu$ with the conserved current $j^\mu = \bar\psi\gamma^\mu\psi$ ([[§C8a.1 The QED Lagrangian and the Covariant Derivative#^thm-c8a-1-3|Theorem §C8a.1.3]]). The statements are about any process with at least one external photon, of momentum $k$ with $k^2 = 0$, all other external particles on shell. The derivation of the Ward identity is the one given in the lecture; what it leaves open is collected in [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^rem-c8a-17-1|§C8a.17, Remark: The quantum fine print]].

*Conventions* ([[Larsen PHY 513]]): for a photon moving along $\hat{\mathbf z}$, $k^\mu = (\kappa, 0, 0, \kappa)$ with $\kappa > 0$ its energy, and $k_\mu = (\kappa, 0, 0, -\kappa)$; the slides write $k^\mu = (k, 0, 0, k)$, with the same letter for the four-vector and for the number. $\mathcal M^0, \dots, \mathcal M^3$ are the components of $\mathcal M^\mu$ with upper index. $j^\mu$ is the number current; the electric current is $J^\mu = e\,j^\mu$ ([[§C8a.1 The QED Lagrangian and the Covariant Derivative#^thm-c8a-1-3|Theorem §C8a.1.3]]).

## The amplitude with one polarization stripped off

> [!definition] Definition §C8a.17.1: The Amplitude with One Photon's Polarization Stripped Off
> Any amplitude with an outgoing photon of momentum $k$ and polarization $\epsilon$ has the form
>
> $$
> i\mathcal M(k) = i\mathcal M^\mu(k)\,\epsilon^\ast_\mu(k) .
> $$
>
> $\mathcal M^\mu(k)$ is **the amplitude with the polarization vector of that photon stripped off**: whatever the rest of the diagrams gives, with one loose Lorentz index. For an incoming photon the same is written with $\epsilon_\mu(k)$ in place of $\epsilon^\ast_\mu(k)$.
> 1. Only the momentum of the one photon is displayed. Everything else is suppressed: the momenta and spins of the other particles, and other external photons, with their polarization vectors or with their indices left open.
> 2. The form holds because the external photon enters a diagram only through its wave function at one vertex ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-1|Theorem §C8a.4.1]]), which contracts the index of that vertex ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-3|Theorem §C8a.4.3]], 2).
> 3. It is not special to one process. For Compton scattering, stripping both photons gives $\mathcal M = \epsilon^\ast_\mu(k')\,\epsilon_\nu(k)\,\mathcal M^{\mu\nu}$ with $\mathcal M^{\mu\nu} = -e^2\,\bar u(p')\Gamma^{\mu\nu}u(p)$ ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]]).
>
> *Equivalently,* this is the $\mathcal M^\mu(k)$ of [[§C4.11 Vector-Field Propagators#^thm-c4-11-10|Theorem §C4.11.10]], PS (5.76) and Yu (8.326) (who writes $M^\mu(p)$).
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* any process with an external photon, at any order; the sum of all diagrams of that order.
>
> *Source: PHY 513 Lecture 22, slide 13 ("Any amplitude including a final photon with momentum $k$: $i\mathcal M(k) = i\mathcal M^\mu(k)\epsilon^\ast_\mu(k)$. Only photon momentum $k$ highlighted (others suppressed). $\epsilon^\ast_\mu(k)$ = polarization of 'the' final photon. $i\mathcal M^\mu(k)$ = whatever rest of diagram gives"), and transcript · the user's PHY 513 notes, Lecture 22 update, §22.2; PART 2 (g) · PS §5.5, eq. (5.76) · Yu §8.6.1, eq. (8.326)*

^def-c8a-17-1

## Two polarizations or four

> [!theorem] Theorem §C8a.17.1: The Physical Sum and the Invariant Sum
> For a photon along $\hat{\mathbf z}$, $k^\mu = (\kappa, 0, 0, \kappa)$, with the physical polarization vectors $\epsilon_1^\mu = (0, 1, 0, 0)$ and $\epsilon_2^\mu = (0, 0, 1, 0)$, spatial and transverse to $\hat{\mathbf z}$ ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c8a-3-2|Def. §C8a.3.2]]):
> 1. the sum over the physical polarizations is
>
> $$
> \sum_{\rm phys}|\mathcal M|^2 = \sum_{r = 1, 2}\epsilon^{r\ast}_\mu\,\epsilon^r_\nu\,\mathcal M^\mu\mathcal M^{\nu\ast} = |\mathcal M^1|^2 + |\mathcal M^2|^2 ;
> $$
>
> 2. the Lorentz-invariant combination is
>
> $$
> -g_{\mu\nu}\,\mathcal M^\mu\mathcal M^{\nu\ast} = -|\mathcal M^0|^2 + |\mathcal M^1|^2 + |\mathcal M^2|^2 + |\mathcal M^3|^2 ;
> $$
>
> 3. the two agree if and only if $|\mathcal M^0| = |\mathcal M^3|$: the term of the polarization along the time direction and the term of the polarization along $\hat{\mathbf z}$ must cancel.
>
> The first is what is physically right; the second is what Lorentz invariance wants.
>
> *Model:* c-number algebra for one four-component $\mathcal M^\mu$; *applies:* any $\mathcal M^\mu(k)$ of [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^def-c8a-17-1|Def. §C8a.17.1]], $k$ along $\hat{\mathbf z}$; the physical sum is the same for the circular pair ([[§C8b.9 Photon Helicity#^thm-c8b-9-10|Theorem §C8b.9.10]], 4).
>
> *Source: PHY 513 Lecture 22, slide 14 ("For motion in the $\hat z$-direction: $k^\mu = (k, 0, 0, k)$. Physical polarizations are spatial and transverse to $\hat z$: $\epsilon_1^\mu = (0, 1, 0, 0)$, $\epsilon_2^\mu = (0, 0, 1, 0)$. Squaring amplitude (sum over physical polarizations only): $\sum_{\rm phys}|\mathcal M|^2 = \sum_{\rm phys}\epsilon^\ast_\mu\epsilon_\nu\mathcal M^\mu\mathcal M^{\nu\ast} = |\mathcal M^1|^2 + |\mathcal M^2|^2$"), and transcript · the user's PHY 513 notes, Lecture 22 update, §22.2 (the two displayed sums) · PS §5.5, eq. (5.77)*

^thm-c8a-17-1

> [!derivation]- Derivation
> **Step 1** (one polarization). $\epsilon_1$ has the lower components $\epsilon_{1\mu} = (0, -1, 0, 0)$ and is real, so $\mathcal M = \mathcal M^\mu\epsilon^\ast_{1\mu} = -\mathcal M^1$ and $|\mathcal M|^2 = |\mathcal M^1|^2$. In the same way $\epsilon_2$ gives $|\mathcal M^2|^2$. Item 1 is their sum.
>
> **Step 2** (the metric). $g_{\mu\nu} = \operatorname{diag}(1, -1, -1, -1)$, so $-g_{\mu\nu}\mathcal M^\mu\mathcal M^{\nu\ast} = -\mathcal M^0\mathcal M^{0\ast} + \sum_{i=1}^3\mathcal M^i\mathcal M^{i\ast}$: item 2.
>
> **Step 3** (compare). The difference of item 2 and item 1 is $|\mathcal M^3|^2 - |\mathcal M^0|^2$.
>
> **What the derivation shows.**
> - The polarizations along $\hat{\mathbf z}$ and along the time direction are not possible for a physical photon; the invariant sum nevertheless contains their terms, with opposite signs.
> - ⚑ By-product: the two sums agree exactly when the amplitudes for the two unphysical polarizations are equal in size → [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]], 2.

^der-c8a-17-1

*Uses:* [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^def-c8a-17-1|Def. §C8a.17.1]], [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c8a-3-2|Def. §C8a.3.2]]

![[ph-qft-c8a-16-1.svg]]
*ADDED figure (not in the sources): the four polarization directions for a photon along $\hat{\mathbf z}$. Blue: the two transverse, physical ones. Red, dashed: the longitudinal and the timelike one, drawn apart because it points along the time axis. Below: the invariant sum split into the physical sum and the two terms that cancel by the Ward identity ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]]).*

> [!caution] Caution: The sum over all polarizations on slide 14
> Slide 14 writes "$\sum_{\rm all}|\mathcal M|^2 = \sum_{\rm all}\epsilon^\ast_\mu\epsilon_\nu\mathcal M^\mu\mathcal M^{\nu\ast} \to -|\mathcal M^0|^2 + |\mathcal M^1|^2 + |\mathcal M^2|^2 + |\mathcal M^3|^2$". A plain sum over the four basis vectors would give $+|\mathcal M^0|^2$. The minus sign belongs to the weight $-g^{rr}$ of the temporal mode in the completeness relation ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-4|Theorem §C8a.3.4]]); with it the sum is $-g_{\mu\nu}\mathcal M^\mu\mathcal M^{\nu\ast}$. The arrow on the slide stands for this weighted sum ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^cau-c8a-3-2|§C8a.3, Caution: The slide's polarization sum is not literally a completeness sum]]).
>
> *Source: PHY 513 Lecture 22, slide 14 · the user's PHY 513 notes, Lecture 22 update, Caution "Slips in the slides", third item (checked numerically)*

^cau-c8a-17-1

## The Ward identity

> [!theorem] Theorem §C8a.17.2: The Ward Identity
> In [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]], for any amplitude with an external photon of momentum $k$, with $\mathcal M^\mu(k)$ of [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^def-c8a-17-1|Def. §C8a.17.1]],
>
> $$
> k_\mu\,\mathcal M^\mu(k) = 0 .
> $$
>
> 1. **In words.** The amplitude vanishes when the polarization vector of one external photon is replaced by the momentum of that photon: $\epsilon^\ast_\mu(k) \to k_\mu$ for an outgoing photon, $\epsilon_\mu(k) \to k_\mu$ for an incoming one.
> 2. **Along $\hat{\mathbf z}$.** For $k^\mu = (\kappa, 0, 0, \kappa)$ it reads $\kappa\,(\mathcal M^0 - \mathcal M^3) = 0$: $\mathcal M^0 = \mathcal M^3$.
> 3. **Reason.** The photon is created or absorbed by the interaction $\int dt\,\hat H_I = \int d^4x\;e\,\hat j^\mu\hat A_\mu$ ([[§C8a.1 The QED Lagrangian and the Covariant Derivative#^thm-c8a-1-2|Theorem §C8a.1.2]]), so $\mathcal M^\mu(k) \propto \int d^4x\,e^{ik\cdot x}\,\langle f|\hat j^\mu(x)|i\rangle$, and the current is conserved, $\partial_\mu j^\mu = 0$ ([[§C5a.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c5a-9-3|Theorem §C5a.9.3]]).
> 4. **Scope.** It is exact, for any process and at any order of perturbation theory; it holds for the sum of the diagrams of a given order, not for single diagrams ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^rem-c8a-17-4|§C8a.17, Remark: Order by order, not diagram by diagram]]). The same name is used in Lecture 25 for the $\xi$-independence of the photon propagator: [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^rem-c11-11-4|§C11.11, Remark: Three statements called the Ward identity]].
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* $k^2 = 0$, all other external particles on shell; the derivation below treats $\partial_\mu j^\mu = 0$ inside the matrix element as for a classical field ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^rem-c8a-17-1|§C8a.17, Remark: The quantum fine print]]).
>
> *Source: PHY 513 Lecture 22, slide 3 ("Photon wavefunction has 4 polarizations but only 2 are physical due to current conservation"), slide 15 ("Photons are created by the interaction $\int dt\,H_I = \int d^4x\,e\,j^\mu A_\mu$ with current $j^\mu = \bar\psi\gamma^\mu\psi$. … Generally, the matrix element is complicated: $|i\rangle$, $\langle f|$: all initial/final particles other than 'the' photon. Expansion of $Te^{-ie\bar\psi\gamma^\mu\psi A_\mu}$ gives more interactions"), slide 16 ("Integration by parts, then current conservation … With $k^\mu = (k, 0, 0, k)$: $0 = k_\mu\mathcal M^\mu(k) = k(\mathcal M^0 - \mathcal M^3)$ ⇒ $\mathcal M^0 = \mathcal M^3$"), and transcript · the user's PHY 513 notes, Lecture 22 update, §22.2, Derivation "Current conservation implies $k_\mu\mathcal M^\mu = 0$" · PS §5.5, eqs. (5.78)–(5.80) ("This famous relation is known as the Ward identity. It is essentially a statement of current conservation, which is a consequence of the gauge symmetry (4.6) of QED") · Yu §8.6.1, eqs. (8.328)–(8.331) and the boxed statement after (8.331)*

^thm-c8a-17-2

> [!derivation]- Derivation (as in the lecture)
> **Step 1** (the package). The photon field enters the interaction only in the combination $e\,j^\mu A_\mu$ with $j^\mu = \bar\psi\gamma^\mu\psi$ ([[§C8a.1 The QED Lagrangian and the Covariant Derivative#^thm-c8a-1-2|Theorem §C8a.1.2]], [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^thm-c8a-1-3|Theorem §C8a.1.3]]). In the free theory $j^0$ is the number density of electrons minus that of positrons ([[§C5b.5 The U(1) Charge, Particles and Antiparticles#^thm-c5b-5-3|Theorem §C5b.5.3]]); here the current is not expanded in oscillators, and only the fact that a photon, real or virtual, is always created or absorbed together with this package is used.
>
> **Step 2** (single out the photon). In the Dyson series $T\exp\bigl(-ie\int d^4x\,\hat{\bar\psi}\gamma^\mu\hat\psi\hat A_\mu\bigr)$ ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-3|Theorem §C8a.4.3]]) the outgoing photon is created by the $\hat A_\mu(x)$ of one vertex. The contraction with the photon of the final state leaves the wave function $\epsilon^\ast_\mu(k)\,e^{ik\cdot x}$ ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-1|Theorem §C8a.4.1]]). What remains at that vertex is $-ie\,\hat j^\mu(x)$, and everything else is collected in a matrix element:
>
> $$
> i\mathcal M^\mu(k)\,\epsilon^\ast_\mu \;\propto\; -ie\int d^4x\;e^{ik\cdot x}\,\langle f|\,\hat j^\mu(x)\,|i\rangle\;\epsilon^\ast_\mu .
> $$
>
> Here $|i\rangle$ and $\langle f|$ contain all initial and final particles other than "the" photon. The matrix element is in general complicated: it contains the rest of the diagrams, with all the other interactions from the expansion of the exponential, so that $\hat j^\mu(x)$ stands for the full interacting current. The sign $\propto$ hides the overall factors that are common to all components (the momentum-conservation delta function of the other particles).
>
> **Step 3** (replace the polarization by the momentum). Put $k_\mu$ in place of $\epsilon^\ast_\mu$ and use $k_\mu\,e^{ik\cdot x} = -i\,\partial_\mu e^{ik\cdot x}$:
>
> $$
> k_\mu\mathcal M^\mu(k) \;\propto\; -e\int d^4x\;\bigl(-i\,\partial_\mu e^{ik\cdot x}\bigr)\,\langle f|\,\hat j^\mu(x)\,|i\rangle .
> $$
>
> **Step 4** (integrate by parts). The integral runs over all of spacetime and the integrand is the plane wave times the matrix element. Moving the derivative costs a sign, $-i \to +i$, and a surface term $\int d^4x\,\partial_\mu\bigl(e^{ik\cdot x}\langle f|\hat j^\mu(x)|i\rangle\bigr)$, which is dropped: the plane-wave states stand for wave packets ([[§C6b.8 Wave Packets and the Cross Section#^mod-c6b-8-1|Model §C6b.8.1]]), for which the matrix element of the current falls off at large distances and times.
>
> $$
> k_\mu\mathcal M^\mu(k) \;\propto\; -ie\int d^4x\;e^{ik\cdot x}\,\langle f|\,\partial_\mu\hat j^\mu(x)\,|i\rangle .
> $$
>
> **Step 5** (current conservation). $\partial_\mu j^\mu = 0$: the right side vanishes. The current is the Noether current of the global phase symmetry ([[§C5a.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c5a-9-3|Theorem §C5a.9.3]]), and the interaction does not break that symmetry: the QED Lagrangian is invariant under a constant phase, a special gauge transformation ([[§C8a.2 Gauge Invariance#^thm-c8a-2-3|Theorem §C8a.2.3]]). Maxwell's equation with this source requires the same, $0 = \partial_\nu\partial_\mu F^{\mu\nu} = e\,\partial_\nu j^\nu$ ([[§C8a.1 The QED Lagrangian and the Covariant Derivative#^thm-c8a-1-3|Theorem §C8a.1.3]], 2).
>
> **Step 6** (an incoming photon). Its wave function is $\epsilon_\mu(k)\,e^{-ik\cdot x}$, and $k_\mu e^{-ik\cdot x} = +i\,\partial_\mu e^{-ik\cdot x}$: the same steps with the opposite sign of $i$.
>
> **Step 7** (along $\hat{\mathbf z}$). $k_\mu = (\kappa, 0, 0, -\kappa)$ gives $k_\mu\mathcal M^\mu = \kappa\mathcal M^0 - \kappa\mathcal M^3$ (PS (5.80)).
>
> **What the derivation shows.**
> - Nothing about the process was used: only that the one photon couples to a conserved current. Whatever the matrix element is, it is the diagrammatic expansion of something conserved.
> - ⚑ By-product: $\mathcal M^0 = \mathcal M^3$ is the equality that [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-1|Theorem §C8a.17.1]], 3, needs → [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-3|Theorem §C8a.17.3]].
> - ⚑ Assumptions: the surface term of Step 4, and the use of $\partial_\mu j^\mu = 0$ inside the matrix element → [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^rem-c8a-17-1|§C8a.17, Remark: The quantum fine print]].
> - Had the vector particle been coupled to a current that is not conserved, Step 5 would fail and the unphysical polarizations would not drop out.

^der-c8a-17-2

*Uses:* [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^def-c8a-17-1|Def. §C8a.17.1]], [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^thm-c8a-1-2|Theorem §C8a.1.2]], [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^thm-c8a-1-3|Theorem §C8a.1.3]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-1|Theorem §C8a.4.1]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-3|Theorem §C8a.4.3]], [[§C5a.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c5a-9-3|Theorem §C5a.9.3]], [[§C8a.2 Gauge Invariance#^thm-c8a-2-3|Theorem §C8a.2.3]]

> [!remark] Remark: The quantum fine print
> The derivation uses $\partial_\mu j^\mu = 0$ as if $j^\mu$ were a classical field. For the operator, what is needed is $\langle f|\partial_\mu\hat j^\mu(x)|i\rangle = 0$ for all $\langle f|$ and $|i\rangle$, and there is a subtlety when the derivative acts inside the perturbation series: the current stands inside a time-ordered product, and a time derivative does not commute with the time ordering. It produces additional terms with equal-time commutators (the mechanism of [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-6|Theorem §C5b.8.6]] for one derivative of a time-ordered product). Filled in by the user's notes: these extra terms drop out when all the other external particles are on shell. The precise statement, which keeps track of them, is the Ward–Takahashi identity (PS §7.4), a topic of the second semester; the extra terms do not change anything stated in this section. PS announces the formal proof for its Section 7.4, and Yu remarks that the argument has a gap, closed in his Chapter 11.
>
> *Source: PHY 513 Lecture 22, slide 16 ("Warning: here we used $\partial_\mu j^\mu(x) = 0$ classically. For a quantum operator: $\langle f|\partial_\mu j^\mu(x)|i\rangle = 0$, $\forall\langle f|, |i\rangle$. A more precise Ward identity: 2nd term"), and transcript · the user's PHY 513 notes, Lecture 22 update, §22.2, paragraph "The quantum fine print" (the sentence on equal-time commutators filled in by the user's notes; PS §7.4 was not read for this section) · PS §5.5, p. 160 ("Provided that this property still holds in the quantum theory … We will give a formal proof of the Ward identity in Section 7.4") · Yu §8.6.1, the sentence after the boxed statement following eq. (8.331)*

^rem-c8a-17-1

## The polarization sum

> [!theorem] Theorem §C8a.17.3: The Polarization Sum for External Photons
> For any amplitude with an external photon of momentum $k$, by the Ward identity ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]]),
>
> $$
> \sum_{\rm phys}\epsilon^\ast_\mu(k)\,\epsilon_\nu(k)\,\mathcal M^\mu\mathcal M^{\nu\ast} = |\mathcal M^1|^2 + |\mathcal M^2|^2 = |\mathcal M^1|^2 + |\mathcal M^2|^2 + |\mathcal M^3|^2 - |\mathcal M^0|^2 = -g_{\mu\nu}\,\mathcal M^\mu\mathcal M^{\nu\ast}
> $$
>
> (components for $k$ along $\hat{\mathbf z}$). Hence, in a sum over the physical polarizations of an external photon,
>
> $$
> \sum_{\rm pol}\epsilon^\ast_\mu(k)\,\epsilon_\nu(k) \;\to\; -g_{\mu\nu} .
> $$
>
> 1. The arrow is not an equality of tensors. The two sides give the same number after contraction with $\mathcal M^\mu\mathcal M^{\nu\ast}$; the true transverse sum differs from $-g_{\mu\nu}$ by terms proportional to $k_\mu$ or $k_\nu$ ([[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-3|Theorem §C4.8.3]]).
> 2. The replacement is made for one photon at a time. The Ward identity for one photon does not involve the polarization vectors of the other photons, which are among the suppressed labels of [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^def-c8a-17-1|Def. §C8a.17.1]], 1; it holds with their indices left open. So each polarization sum of a process with several external photons may be replaced in turn.
> 3. The right side is Lorentz invariant, although the physical polarization vectors were chosen in one frame.
>
> *Equivalently,* this is [[§C4.11 Vector-Field Propagators#^thm-c4-11-10|Theorem §C4.11.10]], which derives the replacement for a general direction of $k$, with the frame vector $n$, assuming the Ward identity. The assumption is now [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]].
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* sums over the two physical polarizations of external photons in any process, at any order; not needed for the photon propagator, where the four polarizations enter with their weights ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]]).
>
> *Source: PHY 513 Lecture 22, slide 9, slide 17 ("Sum over physical $\epsilon$'s only, then use Ward identity: $\sum_{\rm phys.}\epsilon^\ast_\mu(k)\epsilon_\nu(k)\mathcal M^\mu(k)\mathcal M^{\nu\ast}(k) = |\mathcal M_1(k)|^2 + |\mathcal M_2(k)|^2 \to |\mathcal M_1|^2 + |\mathcal M_2|^2 + |\mathcal M_3|^2 - |\mathcal M_0|^2 = -g_{\mu\nu}\mathcal M^\mu\mathcal M^{\nu\ast}$"), and transcript · the user's PHY 513 notes, Lecture 22 update, §22.2, Principle "The Ward identity and the polarization sum" ("one photon at a time") · PS §5.5, eq. (5.75) and the display after eq. (5.80) · Yu §8.6.1, eqs. (8.325), (8.327), (8.336)–(8.337) · item 2 written out here; PS (5.81) uses it for both photons of Compton scattering*

^thm-c8a-17-3

> [!derivation]- Derivation
> **Step 1** (the physical sum). [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-1|Theorem §C8a.17.1]], 1: $|\mathcal M^1|^2 + |\mathcal M^2|^2$.
>
> **Step 2** (add zero). By [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]], 2, $\mathcal M^0 = \mathcal M^3$, so $|\mathcal M^3|^2 - |\mathcal M^0|^2 = 0$ may be added.
>
> **Step 3** (recognize the metric). The four terms are $-g_{\mu\nu}\mathcal M^\mu\mathcal M^{\nu\ast}$ ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-1|Theorem §C8a.17.1]], 2).
>
> **Step 4** (a general direction). For $k$ not along $\hat{\mathbf z}$, rotate the axes; or use the transverse sum for any $k$, $\sum_{\rm pol}\epsilon^\ast_\mu\epsilon_\nu = -g_{\mu\nu} - \frac{k_\mu k_\nu}{(k\cdot n)^2} + \frac{k_\mu n_\nu + k_\nu n_\mu}{k\cdot n}$ ([[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-3|Theorem §C4.8.3]]), in which every term beyond $-g_{\mu\nu}$ contains $k_\mu$ or $k_\nu$ and vanishes on $\mathcal M^\mu\mathcal M^{\nu\ast}$ by the Ward identity ([[§C4.11 Vector-Field Propagators#^der-c4-11-10|Derivation §C4.11.10]], Step 2; Yu (8.327), (8.336)).
>
> **Step 5** (several photons). For two external photons write $\mathcal M = \epsilon^\ast_\mu(k')\epsilon_\nu(k)\mathcal M^{\mu\nu}$. The derivation of the Ward identity for one photon makes no use of the wave functions of the other particles, so it holds whatever vector stands on the index of the other photon. For each fixed $\nu$, $\mathcal M^{\mu\nu}$ is an $\mathcal M^\mu(k')$ in the sense of [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^def-c8a-17-1|Def. §C8a.17.1]], so $k'_\mu\mathcal M^{\mu\nu} = 0$ and the sum over the polarizations of the photon $k'$ becomes $-g_{\mu\rho}\mathcal M^{\mu\nu}\mathcal M^{\rho\sigma\ast}$. This is again of the form $\mathcal M^\nu\mathcal M^{\sigma\ast}$ in the indices of the photon $k$, summed over $\mu$, with $k_\nu\mathcal M^{\mu\nu} = 0$ for each $\mu$: the second replacement follows.
>
> **What the derivation shows.**
> - ⚑ By-product: the sum over two physical polarizations and the invariant sum over four are the same number. Either may be used: the invariant one for unpolarized cross sections, a projection onto definite polarizations when the polarization is of interest ([[§C8b.10 Helicity Suppression in Backward Compton Scattering|§C8b.10]]).
> - The frame vector $n$ and the choice of the transverse pair are invisible in the result: [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^rem-c4-8-1|§C4.8, Remark: The frame vector n is a choice that physics does not see]].

^der-c8a-17-3

*Uses:* [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-1|Theorem §C8a.17.1]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]], [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-3|Theorem §C4.8.3]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-10|Theorem §C4.11.10]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-3|P8, step 3]]

> [!remark] Remark: The timelike polarization cancels the longitudinal one
> In $-g_{\mu\nu}\mathcal M^\mu\mathcal M^{\nu\ast}$ the term of the polarization along the time direction enters with a minus sign and cancels the term of the longitudinal polarization, along $\mathbf k$. This is sometimes phrased as "the longitudinal photon is cancelled by a negative-norm photon", the one along the time direction ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-6|Theorem §C8a.3.6]], [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-6|Theorem §C4.9.6]]). Both are needed for Lorentz invariance, and neither is physical. What does the work is current conservation: the vector particle couples to a conserved current. Lorentz invariance and the restriction to physical polarizations are in tension, and current conservation resolves the tension. A vector particle coupled to a current that is not conserved would not have this property. The statement for the free field, without amplitudes, is that the temporal and longitudinal modes together form null states ([[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-6|Theorem §C4.10.6]]).
>
> *Source: PHY 513 Lecture 22, slide 17 ("Interpretation: 'longitudinal' photon (polarization along $\vec k$) cancels 'negative norm' photon (polarization along $k^0$). Both needed for Lorentz invariance but neither is physical"), and transcript · the user's PHY 513 notes, Lecture 22 update, §22.2, paragraph "Interpretation" · PS §5.5, p. 161 ("the unphysical timelike and longitudinal photons can be consistently omitted from QED calculations … The negative norm of the timelike photon state … plays an essential role in this cancellation")*

^rem-c8a-17-2

> [!remark] Remark: The Ward identity is gauge invariance seen in amplitudes
> A polarization vector proportional to the momentum, $\epsilon_\mu \propto k_\mu$, is pure gauge: $A_\mu \propto k_\mu e^{-ik\cdot x}$ is the derivative $\partial_\mu$ of a function ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-3|Theorem §C8a.3.3]], 4). It looks like a field configuration of the photon, but it has no field strength: there is an $A_\mu$ and no electromagnetic field underneath ([[§C8b.4 Chirality#^thm-c8b-4-4|★ Theorem §C8b.4.4]], last point of its derivation). By the Ward identity such a configuration does not couple to the electron current. Consequently a shift
>
> $$
> \epsilon_\mu(k) \to \epsilon_\mu(k) + c\,k_\mu
> $$
>
> does not change any amplitude. This is the shift that a gauge transformation makes in the wave function of an external photon (Yu (8.332)–(8.335)) and that a Lorentz transformation makes in the polarization vector of a massless particle ([[§C8b.3 Massless Particles and Helicity#^thm-c8b-3-8|Theorem §C8b.3.8]]; [[§C8b.4 Chirality#^rem-c8b-4-4|§C8b.4, ★ Remark: Why photons of helicity ±1 do not contradict the rule]]; [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^rem-c4-6-3|§C4.6, Remark: Why a massless vector field must be a gauge field]]). What makes a photon genuine is two things: it has a transverse polarization, and it couples to electrons.
>
> *Source: PHY 513 Lecture 22, slide 17 ("What makes this work: gauge invariance"), and transcript · the user's PHY 513 notes, Lecture 22 update, §22.2, paragraph "Gauge invariance" · Yu §8.6.1, eqs. (8.332)–(8.335) and the paragraph before eq. (8.336)*

^rem-c8a-17-3

> [!remark] Remark: Order by order, not diagram by diagram
> The Ward identity holds for the sum of all diagrams of a given order in $e$, and in general not for a single diagram. The diagrams of order $e^2$ cancel among themselves when a polarization vector is replaced by the momentum, those of order $e^4$ among themselves, and so on; a diagram of higher order cannot repair a diagram that was forgotten at a lower one. If one diagram of a given order is left out, the identity fails. Yu states the same for the example and in general: Compton scattering has two diagrams at leading order, and if the contribution of one of them is missing the Ward identity does not hold; at a fixed order of QED the identity holds only after the contributions of all topologically inequivalent diagrams have been included. For the Compton amplitude the single diagrams give $\pm(-e^2)\,\epsilon^\ast_\mu(k')\,\bar u(p')\gamma^\mu u(p)$, which is not zero ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-7|Theorem §C8a.17.7]]).
>
> *Source: PHY 513 Lecture 22, transcript (the answer to the question about higher-order diagrams) · the user's PHY 513 notes, Lecture 22 update, §22.2, paragraph "Asked in the lecture: what about higher-order diagrams?" · Yu §8.6.1, the two sentences after eq. (8.344) ("注意，Compton 散射过程在 QED 领头阶具有两个 Feynman 图，若缺少其中之一的贡献，则 Ward 恒等式不能成立。一般来说，在 QED 的一个固定阶上，只有全部拓扑不等价的 Feynman 图对振幅的贡献都包括进来之后，Ward 恒等式才能成立"; page images checked)*

^rem-c8a-17-4

## The example of Compton scattering

> [!theorem] Theorem §C8a.17.4: The Ward Identity for the Compton Amplitude
> For the amplitude of [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-5|Theorem §C8a.16.5]], the Ward identity ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]]) says:
> 1. $\mathcal M = 0$ if $\epsilon^\ast_\mu(k')$ is replaced by $k'_\mu$;
> 2. $\mathcal M = 0$ if $\epsilon_\nu(k)$ is replaced by $k_\nu$;
> 3. this holds for the sum of the two diagrams and not for each diagram separately: the two diagrams cancel against each other;
> 4. it is therefore a check on the algebra that led to the amplitude: with a wrong sign, index or momentum somewhere, the two terms would not cancel.
>
> 5. the explicit verification needs the Dirac equation for both $\bar u(p')$ and $u(p)$.
>
> Verification by explicit computation: item 2 (the incoming photon) is [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]], PHY 513, Problem Set 12, Problem 1; item 1 (the outgoing photon) is [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]]; item 3 with the value that each diagram gives alone is [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-7|Theorem §C8a.17.7]]. The user's PHY 513 notes record that the identity was also checked numerically, to machine precision, for both photons.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell external momenta.
>
> *Source: PHY 513 Lecture 22, slide 18 ("Ward identity: $\mathcal M = 0$ for $\epsilon^\ast_\mu = k'_\mu$ or $\epsilon_\nu = k_\nu$. HW exercise: verify Ward Identity by explicit computation. … Invalid diagram by diagram, a cancellation of two diagrams"; the line between them: "You need the Dirac equation for $\bar u(p')$ and $u(p)$"), and transcript · the user's PHY 513 notes, Lecture 22 update, §22.2, paragraph "Compton scattering as an example" ("Verifying this by explicit computation, using the Dirac equation for both $\bar u(p')$ and $u(p)$, is a homework exercise"; "It holds: checked numerically, to machine precision, for both photons") · PS §5.5, p. 160 ("the terms from the two diagrams cancel each other to give zero"; the whole paragraph is quoted at [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]])*

^thm-c8a-17-4

> [!theorem] Theorem §C8a.17.5: The Ward Identity on the Compton Amplitude, Incoming Photon
> For Compton scattering $e^-(p)\,\gamma(k) \to e^-(p')\,\gamma(k')$, with incoming photon polarization $\epsilon_\nu(k)$ and outgoing photon polarization $\epsilon^\ast_\mu(k')$, the amplitude of [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]] is linear in $\epsilon_\nu(k)$; stripping it off defines $\mathcal M^\nu$ through $\mathcal M = \epsilon_\nu(k)\,\mathcal M^\nu$ ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^def-c8a-17-1|Def. §C8a.17.1]], for the incoming photon):
>
> $$
> i\mathcal M^\nu = -ie^2\,\epsilon^\ast_\mu(k')\;\bar u(p')\biggl[\frac{\gamma^\mu(\slashed p + \slashed k + m)\gamma^\nu}{(p + k)^2 - m^2} + \frac{\gamma^\nu(\slashed p - \slashed k' + m)\gamma^\mu}{(p - k')^2 - m^2}\biggr]u(p) .
> $$
>
> With $p^2 = p'^2 = m^2$, $k^2 = k'^2 = 0$ and $p + k = p' + k'$:
> 1. $(\slashed p + \slashed k + m)\,\slashed k\,u(p) = 2\,p\cdot k\;u(p)$;
> 2. $\bar u(p')\,\slashed k\,(\slashed p' - \slashed k + m) = 2\,k\cdot p'\;\bar u(p')$, where $p - k' = p' - k$ by momentum conservation;
> 3. the denominators are $(p + k)^2 - m^2 = 2\,p\cdot k$ and $(p - k')^2 - m^2 = -2\,p'\cdot k$. After $\epsilon_\nu(k) \to k_\nu$ the first diagram therefore gives $+\bar u(p')\gamma^\mu u(p)$ and the second $-\bar u(p')\gamma^\mu u(p)$, each times $-e^2\,\epsilon^\ast_\mu(k')$;
> 4. the sum vanishes:
>
> $$
> ik_\nu\mathcal M^\nu = -ie^2\,\epsilon^\ast_\mu(k')\Bigl[\bar u(p')\gamma^\mu u(p) - \bar u(p')\gamma^\mu u(p)\Bigr] = 0 .
> $$
>
> **What is used.** The Dirac equation for both external spinors, $\slashed p\,u(p) = m\,u(p)$ ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]]) and $\bar u(p')\,\slashed p' = m\,\bar u(p')$ ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-2|Theorem §C5a.11.2]]); the Clifford algebra in the forms $\slashed a\,\slashed b = 2\,a\cdot b - \slashed b\,\slashed a$ and $\slashed k\,\slashed k = k^2 = 0$ ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]]); the mass-shell conditions; and momentum conservation. Nothing is assumed about $\epsilon^\ast_\mu(k')$: the statement holds with the index $\mu$ left open, as [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-3|Theorem §C8a.17.3]], 2, requires.
>
> **Relation to the lecture's lemma.** Contracted with $k_\nu$, item 1 of [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^lem-c8a-16-4|Lemma §C8a.16.4]] reads $(\slashed p + m)\,\slashed k\,u(p) = 2\,p\cdot k\,u(p)$; adding $\slashed k\,\slashed k\,u(p) = 0$ gives item 1 here. The lemma is the step by which the lecture simplifies the amplitude; here the same identity is derived directly, as the solution does. Both are kept.
>
> **The form of the amplitude.** The solution starts from the amplitude with the full propagators, the form of [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]], and calls it PS (5.74). PS (5.74) is the simplified form ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-5|Theorem §C8a.16.5]]); the two are equal between $\bar u(p')$ and $u(p)$ ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-5|Theorem §C8a.16.5]], 1), so the statement is the same for both.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell external momenta with $p\cdot k \neq 0$ and $p'\cdot k \neq 0$ (true for $m > 0$, [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-3|Theorem §C8a.16.3]]), any spin states, any $\epsilon^\ast_\mu(k')$.
>
> *Source: PHY 513, Problem Set 12, Problem 1 (the user's solution) · PHY 513 Lecture 22, slide 18 ("HW exercise: verify Ward Identity by explicit computation. You need the Dirac equation for $\bar u(p')$ and $u(p)$") · the user's PHY 513 notes, Lecture 22 update, §22.2, paragraph "Compton scattering as an example" ("using the Dirac equation for both $\bar u(p')$ and $u(p)$"; "It holds: checked numerically, to machine precision, for both photons") · PS §5.5, p. 160 ("It is useful to check explicitly that the Compton amplitude given in (5.74) obeys the Ward identity. To do this, replace $\epsilon_\nu(k)$ by $k_\nu$ or $\epsilon^\ast_\mu(k')$ by $k'_\mu$, and manipulate the Dirac matrix products. In either case (after a bit of algebra) the terms from the two diagrams cancel each other to give zero") · Yu §8.6.1, the sentence after eq. (8.344) and Exercise 8.4 (the same check for the incoming photon, left to the reader) · the paragraphs "Relation to the lecture's lemma" and "The form of the amplitude" written here · numerical check: `qft-C/tools/hw12/verify.py`*

^thm-c8a-17-5

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 1)
> **Step 1** (the amplitude). For $e^-(p)\,\gamma(k) \to e^-(p')\,\gamma(k')$ the amplitude is
>
> $$
> i\mathcal M = -ie^2\,\epsilon^\ast_\mu(k')\,\epsilon_\nu(k)\;\bar u(p')\biggl[\frac{\gamma^\mu(\slashed p + \slashed k + m)\gamma^\nu}{(p + k)^2 - m^2} + \frac{\gamma^\nu(\slashed p - \slashed k' + m)\gamma^\mu}{(p - k')^2 - m^2}\biggr]u(p) ,
> $$
>
> where $p^2 = p'^2 = m^2$, $k^2 = k'^2 = 0$, and $p + k = p' + k'$. The amplitude is linear in $\epsilon_\nu(k)$, so stripping it off defines $\mathcal M^\nu$ through $\mathcal M = \epsilon_\nu(k)\,\mathcal M^\nu$: the display of the statement.
>
> **Step 2** (replace the polarization by the momentum). Replacing $\epsilon_\nu(k)$ by $k_\nu$ turns each $\gamma^\nu$ into $\slashed k$:
>
> $$
> ik_\nu\mathcal M^\nu = -ie^2\,\epsilon^\ast_\mu(k')\;\bar u(p')\biggl[\frac{\gamma^\mu(\slashed p + \slashed k + m)\,\slashed k}{(p + k)^2 - m^2} + \frac{\slashed k\,(\slashed p - \slashed k' + m)\gamma^\mu}{(p - k')^2 - m^2}\biggr]u(p) .
> $$
>
> **Step 3** (the tools). The external spinors satisfy the Dirac equation, $\slashed p\,u(p) = m\,u(p)$ and $\bar u(p')\,\slashed p' = m\,\bar u(p')$, and the Clifford algebra $\{\gamma^\mu, \gamma^\nu\} = 2g^{\mu\nu}$ gives $\slashed a\,\slashed b = 2\,a\cdot b - \slashed b\,\slashed a$ and $\slashed k\,\slashed k = k^2 = 0$.
>
> **Step 4** (first term: the numerator). With $\slashed p\,\slashed k = 2\,p\cdot k - \slashed k\,\slashed p$ and then $\slashed p\,u(p) = m\,u(p)$,
>
> $$
> (\slashed p + \slashed k + m)\,\slashed k\,u(p) = \bigl(2\,p\cdot k - \slashed k\,\slashed p + m\,\slashed k\bigr)u(p) = \bigl(2\,p\cdot k - m\,\slashed k + m\,\slashed k\bigr)u(p) = 2\,p\cdot k\;u(p) .
> $$
>
> The term $\slashed k\,\slashed k = k^2 = 0$ has dropped out in the first step.
>
> **Step 5** (first term: the denominator). With $p^2 = m^2$ and $k^2 = 0$,
>
> $$
> (p + k)^2 - m^2 = p^2 + 2\,p\cdot k + k^2 - m^2 = 2\,p\cdot k ,
> $$
>
> so the first term is
>
> $$
> \bar u(p')\,\gamma^\mu\,\frac{2\,p\cdot k}{2\,p\cdot k}\,u(p) = \bar u(p')\gamma^\mu u(p) .
> $$
>
> **Step 6** (second term: the numerator). By momentum conservation $p - k' = p' - k$. With $\slashed k\,\slashed p' = 2\,k\cdot p' - \slashed p'\,\slashed k$ and then $\bar u(p')\,\slashed p' = m\,\bar u(p')$,
>
> $$
> \bar u(p')\,\slashed k\,(\slashed p' - \slashed k + m) = \bar u(p')\bigl(2\,k\cdot p' - \slashed p'\,\slashed k - k^2 + m\,\slashed k\bigr) = \bar u(p')\bigl(2\,k\cdot p' - m\,\slashed k + m\,\slashed k\bigr) = 2\,k\cdot p'\;\bar u(p') .
> $$
>
> **Step 7** (second term: the denominator). With $p'^2 = m^2$ and $k^2 = 0$,
>
> $$
> (p - k')^2 - m^2 = (p' - k)^2 - m^2 = p'^2 - 2\,p'\cdot k + k^2 - m^2 = -2\,p'\cdot k ,
> $$
>
> so the second term is
>
> $$
> \bar u(p')\,\frac{2\,k\cdot p'}{-2\,p'\cdot k}\,\gamma^\mu u(p) = -\bar u(p')\gamma^\mu u(p) .
> $$
>
> **Step 8** (the sum). Hence
>
> $$
> ik_\nu\mathcal M^\nu = -ie^2\,\epsilon^\ast_\mu(k')\Bigl[\bar u(p')\gamma^\mu u(p) - \bar u(p')\gamma^\mu u(p)\Bigr] = 0 .
> $$
>
> **What the derivation shows.**
> - In the first diagram $\slashed k$ stands next to $u(p)$ and the Dirac equation of $u(p)$ is used; in the second it stands next to $\bar u(p')$, after $p - k'$ has been rewritten as $p' - k$, and the Dirac equation of $\bar u(p')$ is used. This is why both are needed (slide 18).
> - ⚑ By-product: each numerator becomes its own denominator up to a sign, so each diagram alone leaves a nonzero term, $\pm\bar u(p')\gamma^\mu u(p)$ → [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-7|Theorem §C8a.17.7]]; the identity holds for the sum only ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^rem-c8a-17-4|§C8a.17, Remark: Order by order, not diagram by diagram]]).
> - ⚑ By-product: the opposite signs come from the denominators, $+2\,p\cdot k$ against $-2\,p'\cdot k$, that is from the internal electron being above its mass shell in one diagram and below it in the other ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-3|Theorem §C8a.16.3]], 3).
> - The polarization vector $\epsilon^\ast_\mu(k')$ of the other photon is a spectator.

^der-c8a-17-5

*Uses:* [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^def-c8a-17-1|Def. §C8a.17.1]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-2|Theorem §C5a.11.2]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]], [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-3|Theorem §C8a.16.3]]

> [!theorem] Theorem §C8a.17.6: The Ward Identity on the Compton Amplitude, Outgoing Photon
> For the same amplitude with both polarization vectors stripped off, $\mathcal M = \epsilon^\ast_\mu(k')\,\epsilon_\nu(k)\,\mathcal M^{\mu\nu}$ with $\mathcal M^{\mu\nu} = -e^2\,\bar u(p')\,\Gamma^{\mu\nu}\,u(p)$ ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]]), and with $p^2 = p'^2 = m^2$, $p + k = p' + k'$:
> 1. $\bar u(p')\,\slashed k' = \bar u(p')\,(\slashed p + \slashed k - m)$;
> 2. $\slashed k'\,u(p) = -(\slashed p - \slashed k' - m)\,u(p)$;
> 3. for every four-vector $q$, $(\slashed q - m)(\slashed q + m) = (\slashed q + m)(\slashed q - m) = q^2 - m^2$, so with $q = p + k$ and with $q = p - k'$ each numerator becomes its own denominator;
> 4. the first diagram gives $+\bar u(p')\gamma^\nu u(p)$ and the second $-\bar u(p')\gamma^\nu u(p)$, each times $-e^2$:
>
> $$
> k'_\mu\mathcal M^{\mu\nu} = -e^2\,\bar u(p')\biggl[\frac{(\slashed p + \slashed k)^2 - m^2}{(p + k)^2 - m^2}\,\gamma^\nu - \gamma^\nu\,\frac{(\slashed p - \slashed k')^2 - m^2}{(p - k')^2 - m^2}\biggr]u(p) = -e^2\Bigl[\bar u(p')\gamma^\nu u(p) - \bar u(p')\gamma^\nu u(p)\Bigr] = 0 .
> $$
>
> **Two routes.** [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]] anticommutes $\slashed k$ through $\slashed p$ or $\slashed p'$ until the Dirac equation applies; here the photon momentum is first rewritten with the Dirac equation and momentum conservation, so that the numerator factorizes. Either route works for either photon. Yu carries out the outgoing photon and leaves the incoming one as his Exercise 8.4, which is [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]].
>
> **Names.** Yu's momenta $k_1$, $k_2$, $p_1$, $p_2$ are the course's $p$, $k$, $p'$, $k'$ (incoming electron, incoming photon, outgoing electron, outgoing photon), and his $m_e$ is $m$; the indices are assigned as in the course, $\mu$ to the outgoing and $\nu$ to the incoming photon. The formulas above are his, written in the course's notation here.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell external electrons, $(p + k)^2 \neq m^2$ and $(p - k')^2 \neq m^2$ (true for $m > 0$, [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-3|Theorem §C8a.16.3]]), any spin states, the index $\nu$ open. The steps do not use $k^2 = 0$ or $k'^2 = 0$.
>
> *Source: Yu §8.6.1, eqs. (8.338)–(8.344) and the sentence after (8.344) ("同理可以验证 $k_{2\nu}M^{\mu\nu} = 0$"); Exercise 8.4 (page images checked) · PS §5.5, p. 160 (the paragraph "It is useful to check explicitly …") · the course's notation and the paragraph "Two routes" written here · numerical check: `qft-C/tools/hw12/verify.py`*

^thm-c8a-17-6

> [!derivation]- Derivation (Yu's route, in the course's notation)
> **Step 1** (the Dirac equation). $\slashed p\,u(p) = m\,u(p)$ (Yu (8.340)). Taking the Hermitian conjugate and multiplying by $\gamma^0$ from the right gives $\bar u(p)\,\slashed p = \bar u(p)\,m$ (Yu (8.341)); in the same way $\bar u(p')\,\slashed p' = \bar u(p')\,m$ ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-2|Theorem §C5a.11.2]]).
>
> **Step 2** (item 2, Yu (8.342)). Add and subtract $\slashed p$, then use Step 1 on the last $\slashed p$:
>
> $$
> \slashed k'\,u(p) = -(\slashed p - \slashed k' - \slashed p)\,u(p) = -(\slashed p - \slashed k' - m)\,u(p) .
> $$
>
> **Step 3** (item 1, Yu (8.343)). By momentum conservation $k' = p + k - p'$, and then Step 1 for $\bar u(p')$:
>
> $$
> \bar u(p')\,\slashed k' = \bar u(p')\,(\slashed p + \slashed k - \slashed p') = \bar u(p')\,(\slashed p + \slashed k - m) .
> $$
>
> **Step 4** (replace the polarization by the momentum). $\epsilon^\ast_\mu(k') \to k'_\mu$ turns each $\gamma^\mu$ into $\slashed k'$:
>
> $$
> k'_\mu\mathcal M^{\mu\nu} = -e^2\,\bar u(p')\biggl[\frac{\slashed k'\,(\slashed p + \slashed k + m)\gamma^\nu}{(p + k)^2 - m^2} + \frac{\gamma^\nu(\slashed p - \slashed k' + m)\,\slashed k'}{(p - k')^2 - m^2}\biggr]u(p) .
> $$
>
> In the first term $\slashed k'$ stands next to $\bar u(p')$, in the second next to $u(p)$.
>
> **Step 5** (insert Steps 3 and 2).
>
> $$
> k'_\mu\mathcal M^{\mu\nu} = -e^2\,\bar u(p')\biggl[\frac{(\slashed p + \slashed k - m)(\slashed p + \slashed k + m)\gamma^\nu}{(p + k)^2 - m^2} - \frac{\gamma^\nu(\slashed p - \slashed k' + m)(\slashed p - \slashed k' - m)}{(p - k')^2 - m^2}\biggr]u(p) .
> $$
>
> The minus sign of the second term is the one of Step 2.
>
> **Step 6** (item 3). $\slashed q\,\slashed q = q^2$ ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]]; Yu (8.70)), and $m$ commutes with $\slashed q$, so $(\slashed q - m)(\slashed q + m) = \slashed q\,\slashed q - m^2 = q^2 - m^2$ and the same in the other order. With $q = p + k$ and $q = p - k'$ (Yu (8.344)):
>
> $$
> k'_\mu\mathcal M^{\mu\nu} = -e^2\,\bar u(p')\biggl[\frac{(\slashed p + \slashed k)^2 - m^2}{(p + k)^2 - m^2}\,\gamma^\nu - \gamma^\nu\,\frac{(\slashed p - \slashed k')^2 - m^2}{(p - k')^2 - m^2}\biggr]u(p) .
> $$
>
> **Step 7** (cancel). Both fractions equal $1$, a multiple of the unit matrix: the bracket is $\gamma^\nu - \gamma^\nu = 0$.
>
> **What the derivation shows.**
> - The roles are exchanged relative to [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]]: for the outgoing photon $\slashed k'$ stands next to $\bar u(p')$ in the first diagram and next to $u(p)$ in the second.
> - ⚑ By-product: next to an on-shell spinor, the photon momentum equals an inverse propagator, $\slashed q - m$, of the neighbouring internal line; it cancels that propagator and leaves the vertex without the photon → [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-7|Theorem §C8a.17.7]].
> - No property of the photons was used beyond momentum conservation; the gauge symmetry enters through the vertex $\gamma^\mu$ being the same on the whole electron line.

^der-c8a-17-6

*Uses:* [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-2|Theorem §C5a.11.2]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]]

> [!theorem] Theorem §C8a.17.7: What Each Compton Diagram Leaves Behind
> (A by-product of the two derivations above; not part of the solution of Problem Set 12, written here.) For any four-vectors $q$, $k$ and any $m$, as an identity of $4\times4$ matrices,
>
> $$
> \slashed k = (\slashed q + \slashed k - m) - (\slashed q - m) :
> $$
>
> the photon momentum is the difference of two inverse propagators, in the sense that $(\slashed q + m)(\slashed q - m) = q^2 - m^2$ ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]], 3). With on-shell spinors $u(p)$ and $\bar u(p')$ it gives:
> 1. where the photon $k$ is attached next to the incoming electron,
>
> $$
> \frac{\slashed p + \slashed k + m}{(p + k)^2 - m^2}\;\slashed k\,u(p) = u(p) :
> $$
>
> with $q = p$, the first inverse propagator cancels the propagator and the second annihilates $u(p)$ by the Dirac equation;
> 2. where it is attached next to the outgoing electron,
>
> $$
> \bar u(p')\,\slashed k\;\frac{\slashed p' - \slashed k + m}{(p' - k)^2 - m^2} = -\bar u(p') :
> $$
>
> with $q = p' - k$, $\slashed k = (\slashed p' - m) - (\slashed p' - \slashed k - m)$; the first term is removed by $\bar u(p')(\slashed p' - m) = 0$ and the second cancels the propagator, with a minus sign;
> 3. therefore each Compton diagram alone, with $\epsilon_\nu(k) \to k_\nu$, equals $\pm(-e^2)\,\epsilon^\ast_\mu(k')\,\bar u(p')\gamma^\mu u(p)$: the single vertex $\bar u(p')\gamma^\mu u(p)$ that remains when the photon $k$ and the internal line are removed, with $+$ for the diagram in which $k$ is attached on the incoming side and $-$ for the one in which it is attached on the outgoing side. Neither vanishes by itself; their sum does ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]]);
> 4. the same holds for the photon $k'$ with $k \to -k'$: $+\bar u(p')\gamma^\nu u(p)$ from the first diagram and $-\bar u(p')\gamma^\nu u(p)$ from the second ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]]).
>
> Items 1 and 2 are items 1–3 of [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]] divided by the denominators, and the identity is the common content of the two routes: anticommuting $\slashed k$ through and factorizing the numerator both evaluate it.
>
> *Model:* the Clifford algebra and the free Dirac spinors; *applies:* on-shell $p$, $p'$, nonvanishing denominators; items 1 and 2 hold for any $k$, lightlike or not; item 3 for the Compton amplitude at order $e^2$.
>
> *Source: written here from Derivation §C8a.17.5 (Steps 4–7) and Derivation §C8a.17.6 (Steps 5–7); Yu §8.6.1, eq. (8.344), shows the same cancellation for the outgoing photon · checked numerically, also for $k^2 \neq 0$: `qft-C/tools/hw12/verify.py`*

^thm-c8a-17-7

> [!derivation]- Derivation
> **Step 1** (the identity). $(\slashed q + \slashed k - m) - (\slashed q - m) = \slashed k$: the terms $\slashed q$ and $m$ cancel.
>
> **Step 2** (item 1). Put $q = p$: $\slashed k\,u(p) = (\slashed p + \slashed k - m)\,u(p) - (\slashed p - m)\,u(p)$, and the last term vanishes by the Dirac equation ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]]). Multiply by $\slashed p + \slashed k + m$ from the left: $(\slashed p + \slashed k + m)(\slashed p + \slashed k - m)\,u(p) = \bigl[(p + k)^2 - m^2\bigr]u(p)$. Divide by the denominator. For $k^2 = 0$ the bracket is $2\,p\cdot k$, which is Step 4 of [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^der-c8a-17-5|Derivation §C8a.17.5]].
>
> **Step 3** (item 2). Put $q = p' - k$ in Step 1: $\slashed k = (\slashed p' - m) - (\slashed p' - \slashed k - m)$. Then $\bar u(p')\,\slashed k = -\bar u(p')(\slashed p' - \slashed k - m)$, since $\bar u(p')(\slashed p' - m) = 0$ ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-2|Theorem §C5a.11.2]]). Multiply by $\slashed p' - \slashed k + m$ from the right: $-\bar u(p')\bigl[(p' - k)^2 - m^2\bigr]$. Divide by the denominator. For $k^2 = 0$ the bracket is $-2\,p'\cdot k$, so that $\bar u(p')\,\slashed k\,(\slashed p' - \slashed k + m) = 2\,k\cdot p'\,\bar u(p')$: Step 6 of [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^der-c8a-17-5|Derivation §C8a.17.5]].
>
> **Step 4** (item 3). In the first diagram the string is $\bar u(p')\gamma^\mu\,\frac{\slashed p + \slashed k + m}{(p + k)^2 - m^2}\,\slashed k\,u(p) = \bar u(p')\gamma^\mu u(p)$ by item 1. In the second, with $p - k' = p' - k$, it is $\bar u(p')\,\slashed k\,\frac{\slashed p' - \slashed k + m}{(p' - k)^2 - m^2}\,\gamma^\mu u(p) = -\bar u(p')\gamma^\mu u(p)$ by item 2.
>
> **Step 5** (item 4). The outgoing photon carries the momentum $-k'$ into its vertex. Items 1 and 2 with $k \to -k'$, on the second and on the first diagram respectively, give $\frac{\slashed p - \slashed k' + m}{(p - k')^2 - m^2}(-\slashed k')u(p) = u(p)$ and $\bar u(p')(-\slashed k')\frac{\slashed p' + \slashed k' + m}{(p' + k')^2 - m^2} = -\bar u(p')$, with $p' + k' = p + k$; multiplied by $-1$ these are the two terms of [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]], 4.
>
> **What the derivation shows.**
> - The cancellation between the diagrams is between two copies of the same lower-order vertex: a photon momentum inserted on an electron line removes the propagator next to it and leaves the line without that photon, with opposite signs for the two sides of the insertion.
> - Each single diagram fails the identity by a definite amount; this is the content of "the identity holds for the sum" ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^rem-c8a-17-4|§C8a.17, Remark: Order by order, not diagram by diagram]]).

^der-c8a-17-7

*Uses:* [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-2|Theorem §C5a.11.2]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-1|Theorem §C5a.13.1]]

> [!remark] Remark: What the explicit check tests
> The polarization vector proportional to the momentum is the one polarization of no physical interest: it is pure gauge ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^rem-c8a-17-3|§C8a.17, Remark: The Ward identity is gauge invariance seen in amplitudes]]). Putting it into the amplitude is nevertheless a useful test. The test is made on the amplitude as it stands, with no other simplification: one polarization vector is replaced by the momentum of its photon and the result must be zero. It is a concrete test of $\mathcal M^0 = \mathcal M^3$ ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]], 2), and so of the right to add the two unphysical terms in the polarization sum ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-3|Theorem §C8a.17.3]]). That the amplitude looks complicated is here an advantage: the cancellation tests every sign, index and prime in it, and an error anywhere would leave a remainder ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-4|Theorem §C8a.17.4]], 4).
>
> *Source: PHY 513 Lecture 22, transcript (the description of the exercise, before the question about higher-order diagrams) · slide 18*

^rem-c8a-17-5

## The identity on an internal photon line

> [!theorem] Theorem §C8a.17.8: The Ward Identity on an Internal Photon Line
> The Ward identity holds for internal photon lines as well as for external ones: if a photon propagator carries the momentum $q$, the amplitude $\mathcal M^\mu(q)$ of the part of the diagram that $q$ flows into or out of satisfies $q_\mu\mathcal M^\mu(q) = 0$.
>
> Example: $e^-(p) + e^+(p') \to \mu^-(k) + \mu^+(k')$ in the labels of [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]], with $q = p + p' = k + k'$. The electron line contributes $\mathcal M^\mu(q) \propto \bar v(p')\gamma^\mu u(p)$, and
>
> $$
> q_\mu\,\bar v(p')\gamma^\mu u(p) = \bar v(p')\,(\slashed p + \slashed p')\,u(p) = \bar v(p')\,(m_e - m_e)\,u(p) = 0 .
> $$
>
> 1. The two terms come from $\slashed p\,u(p) = m_e\,u(p)$ ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]]) and $\bar v(p')\,\slashed p' = -m_e\,\bar v(p')$ ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-4|Theorem §C5a.11.4]]).
> 2. The muon line satisfies the identity in the same way: $q_\mu\,\bar u(k)\gamma^\mu v(k') = \bar u(k)\,(\slashed k + \slashed k')\,v(k') = (m_\mu - m_\mu)\,\bar u(k)v(k') = 0$.
> 3. Here one diagram is enough, because each fermion line has a single photon vertex. The cancellation is between the two ends of the line, and it needs both spinors of a line to have the same mass, which holds because a vertex joins two lines of the same species ([[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]], item 3).
>
> *Consequence (Problem Set 13, Problem 1):* a term proportional to $q_\mu q_\nu$ in the photon propagator, such as the $\xi$-dependent term of a general gauge, drops out between two such lines: [[§C4.11 Vector-Field Propagators#^thm-c4-11-9|Theorem §C4.11.9]], [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-7|Corollary §C8a.23.7]]; the lectured form, physical amplitudes independent of $\xi$: [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^pr-c11-11-8|Principle §C11.11.8]].
>
> *Model:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]]; *applies:* order $e^2$, on-shell external fermions; the general sentence is Yu's statement, shown here on this example only.
>
> *Source: Yu §8.6.1, the paragraph after eq. (8.344) ("其实，Ward 恒等式不仅对光子外线成立，对光子内线也成立") and eqs. (8.345)–(8.347), with the closing sentence on the muon line (page image checked; Yu writes $M^\mu(q) = e\,\bar v(k_2)\gamma^\mu u(k_1)$ with his momenta $k_1$, $k_2$ for the incoming electron and positron) · the user's PHY 513 notes, Lecture 22 update, paragraph "Correspondence with Yu" ("The identity for an internal photon line is (8.345)–(8.347)") · written in the labels of §C8a.6 here; item 3 written here · numerical check: `qft-C/tools/hw12/verify.py` · PHY 513 Lecture 25, slides 24–25 (the same cancellation, $\bar v(p')\slashed qu(p) = 0$ with $\slashed q = (\slashed p - m) + (\slashed p' + m)$, as the reason why the amplitude does not depend on the gauge parameter: [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^ex-c11-11-1|Example §C11.11.1]])*

^thm-c8a-17-8

> [!derivation]- Derivation
> **Step 1** (the Dirac equation of $v$). $\slashed p'\,v(p') = -m_e\,v(p')$ (Yu (8.345); [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-3|Theorem §C5a.11.3]]). Taking the Hermitian conjugate and multiplying by $\gamma^0$ from the right, $\bar v(p')\,\slashed p' = -\bar v(p')\,m_e$ (Yu (8.346)).
>
> **Step 2** (contract). $q_\mu\gamma^\mu = \slashed q = \slashed p + \slashed p'$, so $q_\mu\,\bar v(p')\gamma^\mu u(p) = \bar v(p')\,\slashed p\,u(p) + \bar v(p')\,\slashed p'\,u(p)$.
>
> **Step 3** (use both equations). In the first term $\slashed p$ acts on $u(p)$ to the right, giving $m_e$; in the second $\slashed p'$ acts on $\bar v(p')$ to the left, giving $-m_e$ (Yu (8.347)). The sum is $(m_e - m_e)\,\bar v(p')u(p) = 0$.
>
> **Step 4** (the muon line). $\bar u(k)\,\slashed k = m_\mu\,\bar u(k)$ and $\slashed k'\,v(k') = -m_\mu\,v(k')$ give $\bar u(k)(\slashed k + \slashed k')v(k') = (m_\mu - m_\mu)\,\bar u(k)v(k')$.
>
> **What the derivation shows.**
> - This is the momentum-space form of $\partial_\mu j^\mu = 0$ for the current $\bar\psi\gamma^\mu\psi$ between one-particle states ([[§C8a.1 The QED Lagrangian and the Covariant Derivative#^thm-c8a-1-3|Theorem §C8a.1.3]]): the same mechanism as in [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-7|Theorem §C8a.17.7]], with the Dirac equation applied at both ends of the line and no propagator in between.
> - ⚑ Assumption: equal masses at the two ends of the line. With two different masses the result would be the difference of the masses times $\bar v u$.

^der-c8a-17-8

*Uses:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-3|Theorem §C5a.11.3]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-4|Theorem §C5a.11.4]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]]

> [!remark]- Connections
> - The identity verified on the Compton amplitude, for the incoming photon (PHY 513, Problem Set 12, Problem 1) and the outgoing one (Yu), and the mechanism: a photon momentum next to an on-shell spinor is an inverse propagator — [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-7|Theorem §C8a.17.7]]; the lecture's lemma that does the same step for $\gamma^\nu$ in place of $\slashed k$ — [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^lem-c8a-16-4|Lemma §C8a.16.4]].
> - The same identity on the internal photon of $e^+e^- \to \mu^+\mu^-$: each fermion line is a conserved current by itself — [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-8|Theorem §C8a.17.8]], [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]].
> - The replacement $\sum\epsilon^\ast_\mu\epsilon_\nu \to -g_{\mu\nu}$ is what turns the square of the Compton amplitude into a trace with contracted indices — [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-6|Theorem §C8a.16.6]], [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-7|Theorem §C8a.16.7]].
> - The same statement in Yu's notation, with the transverse sum for a general momentum and the frame vector $n$ — [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-3|Theorem §C4.8.3]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-10|Theorem §C4.11.10]].
> - The four-polarization sum inside the photon propagator is a different statement and needs no Ward identity — [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-4|Theorem §C8a.3.4]], [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^cau-c8a-3-2|§C8a.3, Caution: The slide's polarization sum is not literally a completeness sum]].
> - Gauge symmetry of the Lagrangian, of which the Ward identity is the form in amplitudes; the conserved current as the Noether current of its global part — [[§C8a.2 Gauge Invariance#^pr-c8a-2-1|Principle §C8a.2.1]], [[§C8a.2 Gauge Invariance#^rem-c8a-2-2|§C8a.2, Remark: What the gauge symmetry is for]], [[§C5a.9 Canonical Structure and Noether Currents of the Dirac Field#^thm-c5a-9-3|Theorem §C5a.9.3]].
> - Free-field version of the cancellation: physical states are the transverse ones up to null states — [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-4|Theorem §C4.10.4]], [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-6|Theorem §C4.10.6]]; the count "three minus one" of [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-6|Theorem §C8a.3.6]].
> - Polarization vectors of a massless particle are defined up to multiples of the momentum; the amplitude is blind to them — [[§C8b.3 Massless Particles and Helicity#^thm-c8b-3-8|Theorem §C8b.3.8]], [[§C8b.3 Massless Particles and Helicity#^rem-c8b-3-4|§C8b.3, Remark: Two polarizations, and why a massless vector field needs gauge invariance]].
> - When the polarization is not summed but selected, the helicity vectors are used instead of the replacement — [[§C8b.9 Photon Helicity#^thm-c8b-9-10|Theorem §C8b.9.10]], [[§C8b.10 Helicity Suppression in Backward Compton Scattering#^thm-c8b-10-3|Theorem §C8b.10.3]].
> - A second amplitude with two external photons, $e^-e^+ \to \gamma\gamma$: the identity for each photon, and the relative sign it fixes (Problem Set 13, Problem 3) — [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-8|Theorem §C8a.25.8]]; the $\xi$-dependent part of the photon propagator between conserved currents (Problem Set 13, Problem 1) — [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-7|Corollary §C8a.23.7]].
