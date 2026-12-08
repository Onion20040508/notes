---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.3
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.2 Gauge Invariance]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.4 Feynman Rules for QED]] →

*Sources: PHY 513 Lecture 18 (Larsen, 9 Nov 2026), slides 8–9 (Part A), 12–13 (Part B), and transcript · the user's PHY 513 notes, Lecture 18 update, §18.4 "The quantized photon field" (Definitions "The quantized vector field", "Polarization vectors", paragraphs "Why only transverse polarizations are physical", "Four or two?", Caution "The slide's polarization vectors are not normalized"), §18.5 "The photon propagator" (Principle "The photon propagator", paragraph "Where it comes from", Caution on the polarization sum, paragraphs "The photon is massless", "Lorentz invariance versus positivity"), Caution "Slips in the slides and the handwritten notes", paragraph "Correspondence with Yu" · Peskin & Schroeder, An Introduction to Quantum Field Theory, §4.8, pp. 123–124, eqs. (4.130)–(4.132) · Yu Zhao-Huan, 量子场论讲义, §4.4, eqs. (4.184)–(4.193), (4.228)–(4.232), (4.246)–(4.248); §6.4.4, eqs. (6.248)–(6.253) (page images checked).*

With more than one vertex, the photon fields of different vertices are contracted with each other, and without external photons they must be; so a photon propagator is needed, and for that the quantized field $\hat A_\mu$. The vault derives all of this in [[· C4 The Quantum Vector Field|C4]], the canonical route (Yu §4.4), written ahead of the course from Yu and completed on 2026-12-07: the mode expansion and its indefinite algebra ([[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra|§C4.8]]), the negative-norm states and the physical subspace ([[§C4.9 Energy, Momentum and the Indefinite Fock Space|§C4.9]], [[§C4.10 The Gupta–Bleuler Condition and Physical Photons|§C4.10]]), the propagators ([[§C4.11 Vector-Field Propagators|§C4.11]]). Lecture 18 introduces only what the Feynman rules need and defers the justification to Lecture 25 ([[§C11.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing|§C11.9]]–[[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity|§C11.11]]). This section states the lecture's forms, in the lecture's notation, each with its proof linked to the C4 home and with the differences of convention named: the four polarization vectors ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c8a-3-1|Def. §C8a.3.1]]), the field built on them ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-1|Theorem §C8a.3.1]]), the neutral photon ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-2|Theorem §C8a.3.2]]), the two physical polarizations ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c8a-3-2|Def. §C8a.3.2]], [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-3|Theorem §C8a.3.3]]), the weighted completeness relation ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-4|Theorem §C8a.3.4]]), the propagator ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]]) and its wrong-sign component ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-6|Theorem §C8a.3.6]]), which [[§C8a.5 The Coulomb Potential, and Why Like Charges Repel|§C8a.5]] shows to be the Coulomb force.

**Setup.** The free photon field in the Feynman gauge, [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c4-8-4|Model §C4.8.4]]: $m = 0$, all four components quantized, the Lorenz condition not imposed on the operator; the free vacuum $|0\rangle$ and the full Fock space with its indefinite inner product ([[§C4.9 Energy, Momentum and the Indefinite Fock Space#^pr-c4-9-5|Principle §C4.9.5]]). In QED this is the interaction-picture field of [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]. Statements about the polarization vectors are c-number kinematics of a null momentum.

*Conventions* ([[Larsen PHY 513]]): the course's notation (slides 8–15, PS (4.131)): lower index $\hat A_\mu$, polarization vectors $\epsilon^r_\mu(p)$ and mode operators $\hat a^r_{\mathbf p}$, $r = 0, 1, 2, 3$; $E_{\mathbf p} = |\mathbf p| = p^0$ (the slides write $\omega_{\mathbf p}$; [[§C2a.1 Canonical Quantization of Fields#^cau-c2a-1-1|§C2a.1, Caution: Eₚ, not ωₚ; π, not Π]]). C4 writes the same objects in the same symbols since 2026-12-07; until then it followed Yu, who writes them $e_\mu(p, \sigma)$ and $b_{\mathbf p,\sigma}$ (C4: $\hat b_{\mathbf p,\sigma}$):

$$
\epsilon^r_\mu(p) \equiv e_\mu(p, r) , \qquad \hat a^r_{\mathbf p} \equiv \hat b_{\mathbf p,r} \qquad (r = \sigma = 0, 1, 2, 3)
$$

(the full dictionary, with the states, the frequency parts, the propagator and the massive field: [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^cau-c4-6-1|§C4.6, Caution: Names of polarization vectors and mode operators across the sources]]; the course-versus-PS rows: [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^cau-c4-8-2|§C4.8, Caution: Names for the photon's polarization vectors and mode operators]]; the massive field: [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^cau-c4-6-1|§C4.6, Caution: Names of polarization vectors and mode operators across the sources]]). The polarization vector $\epsilon^r_\mu(p)$ always carries its indices; it is neither the Levi-Civita symbol $\varepsilon^{\mu\nu\rho\sigma}$ nor the infinitesimal of $i\varepsilon$. In this chapter $\hat a^r_{\mathbf p}$ with $r = 0, \dots, 3$ is a photon operator and $\hat a^s_{\mathbf p}$, $\hat b^s_{\mathbf p}$ with $s = 1, 2$ are the Dirac operators; the photon and Dirac operators commute.

## The polarization basis and the field

The mode expansion carries one four-vector for each of the four modes of a given momentum. These vectors are defined first; the lecture shows the field on slide 8 and the vectors on slide 9.

> [!definition] Definition §C8a.3.1: Polarization Basis
> For a photon momentum $p^\mu = (|\mathbf p|, \mathbf p)$ a **polarization basis** is a set of four vectors $\epsilon^r_\mu(p)$, $r = 0, 1, 2, 3$, orthonormal in the Minkowski sense,
>
> $$
> \epsilon^r(p)\cdot\epsilon^{s\ast}(p) = g^{rs} .
> $$
>
> The course's basis, for $\mathbf p \parallel \hat{\mathbf z}$ (upper components):
> 1. *temporal* (timelike), $r = 0$: $\epsilon^{0\,\mu} = (1, \mathbf 0)$;
> 2. *transverse*, $r = 1, 2$: $\epsilon^{r\,\mu} = (0, \vec\epsilon^{\,r})$ with $\mathbf p\cdot\vec\epsilon^{\,r} = 0$, e.g. $\vec\epsilon^{\,1} = (1, 0, 0)$, $\vec\epsilon^{\,2} = (0, 1, 0)$;
> 3. *longitudinal*, $r = 3$: $\epsilon^{3\,\mu} = (0, \hat{\mathbf p}) = (0, 0, 0, 1)$.
>
> The circular vectors $\vec\epsilon^{\,\pm} = \frac{1}{\sqrt2}(1, \pm i, 0)$ are an equally good transverse pair. *Equivalently,* this is the massless basis $\epsilon^{r\mu}(p)$ of [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^def-c4-8-1|Def. §C4.8.1]] with $n = (1, 0, 0, 0)$, and $\epsilon^\mu(p, \pm)$ there.
>
> *Model:* c-number kinematics of a null momentum; *applies:* any frame, the temporal and longitudinal vectors depending on the frame ([[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^rem-c4-8-1|§C4.8, Remark: The frame vector n is a choice that physics does not see]]).
>
> *Source: PHY 513 Lecture 18, slide 9 ("Complete basis of polarization vectors $\epsilon^r_\mu(p)$: $r = 0, 1, 2, 3$. Physical (or transverse): $\epsilon^r_\mu(p) = (0, \vec\epsilon^{\,r})$ with $\vec p\cdot\vec\epsilon = 0$ … Longitudinal: $\epsilon_\mu \sim (0, \vec p)$. Temporal: $\epsilon^0_\mu = (1, \vec 0)$") · the user's PHY 513 notes, Lecture 18 update, §18.4, Definition "Polarization vectors" · PS §4.8, p. 124 · Yu §4.4, eqs. (4.184)–(4.191)*

^def-c8a-3-1

![[ph-qft-c8-3-1.svg]]
*ADDED figure (not from the lecture): the four polarization vectors of a photon moving along $z$. (a) The spatial parts: the two transverse vectors (blue) and the longitudinal one (red); the temporal vector points along the time axis. (b) The components, the Minkowski squares and the sign of the commutator of each mode; the sum of the temporal and longitudinal vectors is the momentum direction, a pure gauge.*

> [!theorem] Theorem §C8a.3.1: The Quantized Photon Field in the Course's Form
> The free photon field of [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c4-8-4|Model §C4.8.4]] is
>
> $$
> \hat A_\mu(x) = \int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2E_{\mathbf p}}}\sum_{r=0}^{3}\Bigl(\hat a^r_{\mathbf p}\,\epsilon^r_\mu(p)\,e^{-ip\cdot x} + \hat a^{r\dagger}_{\mathbf p}\,\epsilon^{r\ast}_\mu(p)\,e^{+ip\cdot x}\Bigr) , \qquad E_{\mathbf p} = |\mathbf p| = p^0 ,
> $$
>
> with the four polarization vectors $\epsilon^r_\mu(p)$, $r = 0, \dots, 3$, of a polarization basis ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c8a-3-1|Def. §C8a.3.1]]), and
> 1. the mode algebra $\bigl[\hat a^r_{\mathbf p}, \hat a^{s\dagger}_{\mathbf q}\bigr] = -g^{rs}\,(2\pi)^3\delta^3(\mathbf p - \mathbf q)$, all other commutators zero: the usual commutator for $r = s = 1, 2, 3$, the opposite sign for the temporal mode $r = s = 0$;
> 2. the vacuum $\hat a^r_{\mathbf p}|0\rangle = 0$ for all four $r$;
> 3. each term $\epsilon^r_\mu(p)e^{-ip\cdot x}$, $p^2 = 0$, solves the Feynman-gauge field equation $\partial^2A_\mu = 0$ (PS (4.130)); it solves the source-free Maxwell equations $\partial^\mu F_{\mu\nu} = 0$ iff $p\cdot\epsilon = 0$: true for the transverse vectors and for the combination $\epsilon \propto p$, false for the temporal and longitudinal vectors separately.
>
> It is the scalar expansion with a four-vector in front of each mode: "four scalar fields with polarization vectors"; like the $u$, $v$ of the Dirac field, $\epsilon_\mu$ carries the spin.
>
> *Proof:* the expansion is [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-9|Theorem §C4.8.9]] with the index lowered, in the same symbols (until 2026-12-07 C4 wrote Yu's $e_\mu(p, r)$ and $\hat b_{\mathbf p,r}$; C4's basis is real, $\epsilon^{r\ast} = \epsilon^r$; for a complex transverse pair the two terms carry $\epsilon$ and $\epsilon^\ast$, [[§C8b.9 Photon Helicity#^thm-c8b-9-4|Theorem §C8b.9.4]]); item 1 is [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-11|Theorem §C4.8.11]]; item 2 is [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^pr-c4-9-5|Principle §C4.9.5]]; item 3: $\partial^2e^{-ip\cdot x} = -p^2e^{-ip\cdot x} = 0$, and $\partial^\mu F_{\mu\nu} = \partial^2A_\nu - \partial_\nu(\partial\cdot A) = \bigl[-p^2\epsilon_\nu + p_\nu(p\cdot\epsilon)\bigr]e^{-ip\cdot x}$, which at $p^2 = 0$ vanishes iff $p\cdot\epsilon = 0$ ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-9|Theorem §C4.6.9]]); for $\epsilon \propto p$, $p\cdot\epsilon \propto p^2 = 0$, while $p\cdot\epsilon^0 = |\mathbf p|$ and $p\cdot\epsilon^3 = -|\mathbf p|$ ([[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-1|Theorem §C4.8.1]], 4).
>
> *Model:* [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c4-8-4|Model §C4.8.4]]; *applies:* free (interaction-picture) field, Feynman gauge, exact; operator statements on the full indefinite-metric space.
>
> *Source: PHY 513 Lecture 18, slide 8 ("Canonical quantization of Maxwell theory: $\hat A_\mu(x) = \int\frac{d^3p}{(2\pi)^3}\frac{1}{\sqrt{2\omega_{\vec p}}}\sum_{r=0}^3\bigl(\hat a^r_{\vec p}\epsilon^r_\mu(p)e^{-ipx} + \hat a^{r\dagger}_{\vec p}\epsilon^{r\ast}_\mu(p)e^{ipx}\bigr)$ … $\epsilon^r_\mu(p)e^{-ipx}$ are plane wave solutions to Maxwell equations. The free theory: with no source") · the user's PHY 513 notes, Lecture 18 update, §18.4, Definition "The quantized vector field"; §18.5, Caution on the polarization sum ("$[\hat a^r_{\mathbf p}, \hat a^{s\dagger}_{\mathbf q}] = -g^{rs}(2\pi)^3\delta^3(\mathbf p - \mathbf q)$ (Yu (4.232))") · PS §4.8, eqs. (4.130)–(4.131) · Yu §4.4, eqs. (4.228), (4.232) · item 3 written here*

^thm-c8a-3-1

> [!theorem] Theorem §C8a.3.2: The Photon Field Is Real: the Photon Is Neutral
> $\hat A_\mu^\dagger(x) = \hat A_\mu(x)$. Hence the coefficient of $e^{+ip\cdot x}$ is the Hermitian conjugate of the coefficient of $e^{-ip\cdot x}$: one family of operators $\hat a^r_{\mathbf p}$, $\hat a^{r\dagger}_{\mathbf p}$, with $\epsilon^r_\mu$ in the first term and $\epsilon^{r\ast}_\mu$ in the second, and no independent second family. The photon is its own antiparticle and carries no charge.
>
> *Proof:* taking the dagger of the expansion of [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-1|Theorem §C8a.3.1]] exchanges its two terms, $(\hat a^r\epsilon^r_\mu e^{-ip\cdot x})^\dagger = \hat a^{r\dagger}\epsilon^{r\ast}_\mu e^{+ip\cdot x}$. A complex field has independent operators in its two terms, $\hat a_{\mathbf p}$ and $\hat b^\dagger_{\mathbf p}$, particles and antiparticles of opposite U(1) charge ([[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-2|Theorem §C2a.5.2]], [[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-7|Theorem §C2a.5.7]]); a real field is the case $\hat b = \hat a$, as for the real scalar ([[§C2a.5 The Complex Scalar Field and Its Charge#^rem-c2a-5-1|§C2a.5, Remark: The real field is a constrained complex field, with one trap]]). The gauge transformation acts on $A_\mu$ by a shift, not a phase ([[§C8a.2 Gauge Invariance#^def-c8a-2-1|Def. §C8a.2.1]]): $A_\mu$ has charge zero, $D_\mu A_\nu = \partial_\mu A_\nu$.
>
> *Model:* [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c4-8-4|Model §C4.8.4]]; *applies:* free field, exact.
>
> *Source: PHY 513 Lecture 18, slide 8 ("$A^\dagger_\mu = A_\mu$ ⇒ $A_\mu$ is a real field. The photon is electrically neutral"), and transcript · the user's PHY 513 notes, Lecture 18 update, §18.4 (Definition "The quantized vector field" and the paragraph after it) · Yu §4.4, eq. (4.229)*

^thm-c8a-3-2

## Physical polarizations

> [!definition] Definition §C8a.3.2: Physical Polarizations
> The **physical polarizations** of a photon of momentum $p$ are the transverse ones, $r = 1, 2$ of [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c8a-3-1|Def. §C8a.3.1]] and their complex combinations: $\epsilon^\mu = (0, \vec\epsilon)$ with $\mathbf p\cdot\vec\epsilon = 0$, $\vec\epsilon^{\,\ast}\cdot\vec\epsilon = 1$. An initial- or final-state photon has a physical polarization, written $\epsilon_\mu(p)$ without the label $r$. The temporal and longitudinal polarizations are **unphysical**: they appear only inside the propagator.
>
> *Model:* [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c4-8-4|Model §C4.8.4]]; *applies:* one-photon states over $|0\rangle$; these are the states $|\mathbf p, 1\rangle$, $|\mathbf p, 2\rangle$ that satisfy the Gupta–Bleuler condition ([[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-4|Theorem §C4.10.4]]) and the helicity states $\pm1$ ([[§C8b.9 Photon Helicity#^thm-c8b-9-5|Theorem §C8b.9.5]]).
>
> *Source: PHY 513 Lecture 18, slide 9 ("There are only two physical polarizations") · the user's PHY 513 notes, Lecture 18 update, §18.4, Definition "Polarization vectors"; §18.6, Principle "External photons" · PS §4.8, p. 124 ("we must restrict initial- and final-state photons to be transversely polarized: Their polarization vectors are always of the form $\epsilon^\mu = (0, \boldsymbol\epsilon)$, where $\mathbf p\cdot\boldsymbol\epsilon = 0$. For $\mathbf p$ along the $z$-axis, the right- and left-handed polarization vectors are $\epsilon^\mu = (0, 1, \pm i, 0)/\sqrt2$")*

^def-c8a-3-2

> [!caution] Caution: The slide's transverse vectors are not normalized
> Slide 9 writes $\vec\epsilon^{\,1} = \frac{1}{\sqrt2}(1, 0, 0)$ and $\vec\epsilon^{\,2} = \frac{1}{\sqrt2}(0, 1, 0)$. With the $\frac{1}{\sqrt2}$, $\epsilon\cdot\epsilon^\ast = -\frac12$ instead of $-1$, and the polarization sum of [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-4|Theorem §C8a.3.4]] would come out wrong by a factor of two. The linear polarizations are the unit vectors; the $\frac{1}{\sqrt2}$ belongs to the circular ones, $\frac{1}{\sqrt2}(1, \pm i, 0)$.
>
> *Source: the user's PHY 513 notes, Lecture 18 update, §18.4, Caution "The slide's polarization vectors are not normalized" · PHY 513 Lecture 18, slide 9 · recorded in `qft-C/ERRATA.md`*

^cau-c8a-3-1

> [!theorem] Theorem §C8a.3.3: Why Only Transverse Polarizations Are Physical
> For a plane wave $A_\mu(x) = \epsilon_\mu e^{-ip\cdot x}$ with $p^\mu = (|\mathbf p|, \mathbf p)$:
> 1. $F_{\mu\nu} = -i\,(p_\mu\epsilon_\nu - p_\nu\epsilon_\mu)\,e^{-ip\cdot x}$;
> 2. a transverse polarization gives $\mathbf E = i|\mathbf p|\,\vec\epsilon\,e^{-ip\cdot x}$ with $\nabla\cdot\mathbf E = 0$: Gauss's law without charges holds; these are the polarizations of classical light;
> 3. the longitudinal polarization gives $\mathbf E = i|\mathbf p|\,\hat{\mathbf p}\,e^{-ip\cdot x}$ with $\nabla\cdot\mathbf E = -|\mathbf p|^2e^{-ip\cdot x} \ne 0$: Gauss's law fails;
> 4. the polarization $\epsilon_\mu \propto p_\mu$ gives $F_{\mu\nu} = 0$: it is a pure gauge, $p_\mu e^{-ip\cdot x} = i\partial_\mu e^{-ip\cdot x}$; and $p^\mu = |\mathbf p|\,(\epsilon^{0\,\mu} + \epsilon^{3\,\mu})$, so the temporal and longitudinal modes together describe nothing physical.
>
> *Model:* the classical free Maxwell field ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^mod-c4-6-2|Model §C4.6.2]]); *applies:* plane waves with null momentum; the quantum statement, that the physical states are the transverse ones up to null states, is [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-4|Theorem §C4.10.4]] and [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-6|Theorem §C4.10.6]].
>
> *Source: the user's PHY 513 notes, Lecture 18 update, §18.4, paragraph "Why only transverse polarizations are physical" (Gauss's law; "Filled in: for a null momentum, $p^\mu = |\mathbf p|(\epsilon^{0\,\mu} + \epsilon^{3\,\mu})$, and a plane wave with polarization $\propto p_\mu$ is pure gauge") · PHY 513 Lecture 18, transcript · Yu §4.4, eq. (4.193) · the field components written here*

^thm-c8a-3-3

> [!derivation]- Derivation
> **Step 1** (item 1). $\partial_\mu e^{-ip\cdot x} = -ip_\mu e^{-ip\cdot x}$, so $F_{\mu\nu} = \partial_\mu A_\nu - \partial_\nu A_\mu = -i(p_\mu\epsilon_\nu - p_\nu\epsilon_\mu)e^{-ip\cdot x}$.
>
> **Step 2** (the electric field). $E^i = F^{i0} = -F^{0i}$ ([[§C1a.8 Relativistic Electrodynamics in Index Form#^def-c1a-8-2|Def. §C1a.8.2]]), i.e. $\mathbf E = -\nabla A^0 - \partial_t\mathbf A$. For $\epsilon^\mu = (\epsilon^0, \vec\epsilon)$: $-\nabla A^0 = -i\mathbf p\,\epsilon^0e^{-ip\cdot x}$ (since $\nabla e^{-ip\cdot x} = +i\mathbf p\,e^{-ip\cdot x}$) and $-\partial_t\mathbf A = +i|\mathbf p|\,\vec\epsilon\,e^{-ip\cdot x}$:
>
> $$
> \mathbf E = i\bigl(|\mathbf p|\,\vec\epsilon - \mathbf p\,\epsilon^0\bigr)e^{-ip\cdot x} , \qquad \nabla\cdot\mathbf E = i\mathbf p\cdot\mathbf E = -\bigl(|\mathbf p|\,\mathbf p\cdot\vec\epsilon - |\mathbf p|^2\epsilon^0\bigr)e^{-ip\cdot x} .
> $$
>
> **Step 3** (the cases). Transverse, $\epsilon^0 = 0$, $\mathbf p\cdot\vec\epsilon = 0$: $\nabla\cdot\mathbf E = 0$ (item 2). Longitudinal, $\epsilon^0 = 0$, $\vec\epsilon = \hat{\mathbf p}$: $\nabla\cdot\mathbf E = -|\mathbf p|^2e^{-ip\cdot x}$ (item 3). Temporal, $\epsilon^0 = 1$, $\vec\epsilon = 0$: $\nabla\cdot\mathbf E = +|\mathbf p|^2e^{-ip\cdot x}$. Their sum, $\epsilon^\mu = (1, \hat{\mathbf p}) = p^\mu/|\mathbf p|$: $\mathbf E = i(|\mathbf p|\hat{\mathbf p} - \mathbf p)e^{-ip\cdot x} = 0$, and by Step 1 all of $F_{\mu\nu} \propto p_\mu p_\nu - p_\nu p_\mu = 0$ (item 4).
>
> **What the derivation shows.**
> - The temporal and longitudinal waves violate Gauss's law with opposite signs; only their sum is a solution, and it is a gauge transformation of $A_\mu = 0$ with $\chi \propto e^{-ip\cdot x}$ ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^def-c4-6-1|Def. §C4.6.1]], [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-1|Theorem §C4.8.1]], 4).
> - Guided by the classical theory alone one would never meet the temporal polarization; it enters through the requirement of a complete, Lorentz-covariant basis → [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-4|Theorem §C8a.3.4]].

^der-c8a-3-3

*Uses:* [[§C1a.8 Relativistic Electrodynamics in Index Form#^def-c1a-8-2|Def. §C1a.8.2]], [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c8a-3-1|Def. §C8a.3.1]]

> [!remark] Remark: Four or two
> All four polarization vectors are needed: a complete basis of four-vectors takes four vectors, as a complete basis of four-component columns took the four spinors $u^{1,2}$, $v^{1,2}$ ([[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-10|Theorem §C5a.12.10]]), and completeness is what makes the propagator Lorentz covariant ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]]). Yet only two are physical. The two demands are reconciled by the gauge symmetry: the four do not count equally, and the count is closer to "three minus one" than to "three plus one" ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-6|Theorem §C8a.3.6]]; [[§C8a.2 Gauge Invariance#^rem-c8a-2-2|§C8a.2, Remark: What the gauge symmetry is for]]).
>
> *Source: PHY 513 Lecture 18, slide 9 ("All four polarizations are needed for Lorentz invariance. There are only two physical polarizations. Consistency of both demands is due to gauge symmetry"), and transcript · the user's PHY 513 notes, Lecture 18 update, §18.4, paragraph "Four or two?"*

^rem-c8a-3-1

> [!theorem] Theorem §C8a.3.4: The Weighted Completeness Relation
> For a polarization basis ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^def-c8a-3-1|Def. §C8a.3.1]]),
>
> $$
> \sum_{r=0}^{3}(-g^{rr})\,\epsilon^r_\mu(p)\,\epsilon^{r\ast}_\nu(p) = -g_{\mu\nu} , \qquad\text{i.e.}\qquad -\epsilon^0_\mu\epsilon^{0\ast}_\nu + \sum_{r=1}^{3}\epsilon^r_\mu\epsilon^{r\ast}_\nu = -g_{\mu\nu} ,
> $$
>
> whereas the unweighted sum over the real basis is $\sum_{r=0}^3\epsilon^r_\mu\epsilon^r_\nu = \operatorname{diag}(1, 1, 1, 1)$, not a tensor. The weight $-g^{rr}$ is the sign of the commutator of the mode $r$ ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-1|Theorem §C8a.3.1]], 1).
>
> *Proof:* [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-2|Theorem §C4.8.2]] ($\sum_r g^{rr}\epsilon^r_\mu(p)\epsilon^r_\nu(p) = g_{\mu\nu}$) times $-1$; replacing the real transverse pair by the circular one does not change $\sum_{r=1,2}\epsilon^r_\mu\epsilon^{r\ast}_\nu$ ([[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-3|Theorem §C4.8.3]]). Check for $\mathbf p \parallel \hat{\mathbf z}$ with lower components $\epsilon^0_\mu = (1, 0, 0, 0)$, $\epsilon^1_\mu = (0, -1, 0, 0)$, $\epsilon^2_\mu = (0, 0, -1, 0)$, $\epsilon^3_\mu = (0, 0, 0, -1)$: $-\operatorname{diag}(1, 0, 0, 0) + \operatorname{diag}(0, 1, 1, 1) = \operatorname{diag}(-1, 1, 1, 1) = -g_{\mu\nu}$.
>
> *Model:* c-number kinematics; *applies:* any Minkowski-orthonormal basis, any $p$.
>
> *Source: the user's PHY 513 notes, Lecture 18 update, §18.5, Caution on the polarization sum ("$\sum_{r=0}^3(-g^{rr})\epsilon^r_\mu\epsilon^{r\ast}_\nu = -g_{\mu\nu}$") · Yu §4.4, eqs. (4.190)–(4.192)*

^thm-c8a-3-4

> [!caution] Caution: The slide's polarization sum is not literally a completeness sum
> Slide 12 writes the key ingredient of the propagator as "completeness $\sum_{r=0}^3\epsilon^r_\mu\epsilon^{r\ast}_\nu \to -g_{\mu\nu}$". Taken literally the left side is $\operatorname{diag}(1, 1, 1, 1)$ for the real basis. The arrow stands for the step in which each pair $\hat a^r\hat a^{s\dagger}$ is replaced by its commutator, which carries $-g^{rs}$: that sign, negative only for the temporal mode, turns the plain sum into the weighted one of [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-4|Theorem §C8a.3.4]] (Yu (6.249); Step 2–3 of [[§C4.11 Vector-Field Propagators#^der-c4-11-5|Derivation §C4.11.5]]). It is a different statement from the replacement $\sum_{\rm phys}\epsilon^\ast_\mu\epsilon_\nu \to -g_{\mu\nu}$ for the two physical polarizations of external photons, which needs the Ward identity ([[§C4.11 Vector-Field Propagators#^thm-c4-11-10|Theorem §C4.11.10]]). Why the two unphysical polarizations may be included even for external photons is the Ward identity ([[§C8a.16 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-16-2|Theorem §C8a.16.2]], [[§C8a.16 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-16-3|Theorem §C8a.16.3]]).
>
> *Source: the user's PHY 513 notes, Lecture 18 update, §18.5, Caution "$\sum_r\epsilon^r_\mu\epsilon^{r\ast}_\nu \to -g_{\mu\nu}$ is not literally a completeness sum" · PHY 513 Lecture 18, slide 12 · Yu §4.4, eq. (4.232); §6.4.4, eq. (6.249) · the sentence on external photons added here; its last sentence: the user's PHY 513 notes, Lecture 22 update, PART 2 (d)*

^cau-c8a-3-2

## The propagator

> [!theorem] Theorem §C8a.3.5: The Photon Propagator
> For the field of [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-1|Theorem §C8a.3.1]], the contraction of $\hat A_\mu(x)$ with $\hat A_\nu(y)$ is
>
> $$
> \langle0|T\{\hat A_\mu(x)\hat A_\nu(y)\}|0\rangle = \int\frac{d^4q}{(2\pi)^4}\,\frac{-ig_{\mu\nu}}{q^2 + i\varepsilon}\,e^{-iq\cdot(x - y)} , \qquad D_{\mu\nu}(q) \equiv \frac{-ig_{\mu\nu}}{q^2 + i\varepsilon} .
> $$
>
> 1. The numerator is the weighted polarization sum of [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-4|Theorem §C8a.3.4]]: all four polarizations are summed, and only then is the result Lorentz covariant.
> 2. The denominator is the scalar $q^2 - m^2 + i\varepsilon$ with $m = 0$: the photon is massless ([[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^law-c4-6-4|Law §C4.6.4]]).
> 3. As a function of $q$ it is the limit $\varepsilon \to 0^+$ in $\mathcal S'$ ([[§C4.11 Vector-Field Propagators#^thm-c4-11-7|Theorem §C4.11.7]]); it is even in $q$, so the direction of $q$ on a photon line does not matter.
>
> $D_{\mu\nu}(q)$ is the course's name (slides 12–14); it is not one of the scalar functions $D$, $D_F$, $D_W$. C4 writes the same tensor $D^{\mu\nu}(k)$ with upper indices (until 2026-12-07 PS's $\tilde D_F^{\mu\nu}$), Yu $\Delta_F^{\mu\nu}$ ([[§C4.11 Vector-Field Propagators#^cau-c4-11-1|§C4.11, Caution: Names and signs of the vector propagator]]). It is drawn as a wavy line with an index at each end.
>
> *Proof:* [[§C4.11 Vector-Field Propagators#^thm-c4-11-6|Theorem §C4.11.6]] with both indices lowered, $g_{\mu\rho}g_{\nu\sigma}(-g^{\rho\sigma}) = -g_{\mu\nu}$; the equality of the contraction with the vacuum value of the time-ordered product is Wick's theorem for two fields ([[§C6a.6 Normal Ordering and Contractions#^def-c6a-6-1|Def. §C6a.6.1]]), each component of $\hat A_\mu$ being a free bosonic field.
>
> *Problem-set form (Problem Set 13):* the same tensor as a Green's function, the inverse of the gauge-fixed field operator at $\xi = 1$: [[§C8a.22 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-22-4|Theorem §C8a.22.4]]; why no inverse exists without gauge fixing: [[§C8a.21 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-21-7|Theorem §C8a.21.7]].
>
> *Course form (Lecture 25):* derived from the path integral as the Feynman-gauge member ($\xi = 1$) of the family of covariant-gauge propagators [[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^thm-c11-11-6|Theorem §C11.11.6]] ([[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity#^thm-c11-11-7|Theorem §C11.11.7]], 1).
>
> *Model:* [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c4-8-4|Model §C4.8.4]]; *applies:* free field, free vacuum $|0\rangle$, Feynman gauge (other gauges: [[§C4.11 Vector-Field Propagators#^thm-c4-11-8|Theorem §C4.11.8]]); a vacuum value in the full indefinite-metric space; in QED the internal photon line at every order ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]]).
>
> *Source: PHY 513 Lecture 18, slide 12 ("Oscillator expansion of $\hat A_\mu(x)$ gives: $\langle0|T\hat A_\mu(x)\hat A_\nu(y)|0\rangle = \int\frac{d^4q}{(2\pi)^4}\frac{-ig_{\mu\nu}}{q^2 + i\epsilon}e^{-ip(x-y)}$ … The photon propagator $= D_{\mu\nu}(q) = \frac{-ig_{\mu\nu}}{q^2 + i\epsilon}$. Denominator $q^2 - m^2$ with $m^2 = 0$ ⇒ massless photon"; the exponent is $q$: [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^cau-c8a-3-3|Caution: Slips on the propagator slide]]), slide 14 · the user's PHY 513 notes, Lecture 18 update, §18.5, Principle "The photon propagator" (a principle there: the lecture deferred the justification; a theorem here because C4 proves it), paragraph "The photon is massless" · PS §4.8, p. 123 and eq. (4.132) · Yu §6.4.4, eqs. (6.248)–(6.253)*

^thm-c8a-3-5

> [!remark] Remark: Why the propagator must be proportional to the metric
> The lecture does not carry out the computation: the commutators of $\hat a$ and $\hat a^\dagger$ produce $\delta$-functions as for the scalar, each $\hat a^r$ comes with $\epsilon^r_\mu$ and each $\hat a^{r\dagger}$ with $\epsilon^{r\ast}_\nu$, and the polarizations are summed. Its conclusion is fixed without the computation: the result has two indices $\mu$, $\nu$ and must be Lorentz covariant, and with no other tensor available it must be proportional to $g_{\mu\nu}$ times the scalar propagator at $m = 0$. PS give the same plausibility argument (p. 124) and fix the sign by the norm of $\hat A_\mu(x)|0\rangle$ ([[§C4.11 Vector-Field Propagators#^rem-c4-11-2|§C4.11, Remark: The sign of the photon propagator and negative norm]]). The computation is [[§C4.11 Vector-Field Propagators#^der-c4-11-5|Derivation §C4.11.5]] and [[§C4.11 Vector-Field Propagators#^der-c4-11-6|Derivation §C4.11.6]] (Yu (6.249)–(6.253)).
>
> *Source: the user's PHY 513 notes, Lecture 18 update, §18.5, paragraph "Where it comes from" · PHY 513 Lecture 18, transcript · PS §4.8, p. 124 ("Lorentz invariance dictates that the photon propagator be an isotropic second-rank tensor … The simplest candidate is $g^{\mu\nu}$")*

^rem-c8a-3-2

> [!theorem] Theorem §C8a.3.6: Lorentz Invariance versus Positivity: the Wrong-Sign Component
> Compared with the scalar propagator $\frac{i}{q^2 - m^2 + i\varepsilon}$ at $m = 0$ ([[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]]), $\frac{i}{q^2 + i\varepsilon}$, the photon propagator $D_{\mu\nu}(q) = \frac{-ig_{\mu\nu}}{q^2 + i\varepsilon}$ ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]]) is that of four bosons:
> 1. $D_{ij} = \dfrac{-ig_{ij}}{q^2 + i\varepsilon} = \dfrac{+i\,\delta_{ij}}{q^2 + i\varepsilon}$: three bosons with the standard propagator ($g_{ij} = -\delta_{ij}$);
> 2. $D_{00} = \dfrac{-ig_{00}}{q^2 + i\varepsilon} = \dfrac{-i}{q^2 + i\varepsilon}$: one boson with the "wrong" sign ($g_{00} = +1$), as if its whole kinetic term had the opposite sign;
> 3. $D_{0i} = 0$.
>
> The form $\propto g_{\mu\nu}$ is forced by Lorentz invariance; the sign of item 2 conflicts with positivity, a propagator being related to a norm, and the temporal one-photon state indeed has negative norm ([[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-6|Theorem §C4.9.6]]). The time polarization is special: the count of polarizations is $3 - 1 = 2$, and the mechanism is gauge symmetry, equivalently current conservation (Lecture 22: [[§C8a.16 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-16-2|Theorem §C8a.16.2]], [[§C8a.16 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-16-3|Theorem §C8a.16.3]]; the free-field statement is [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-6|Theorem §C4.10.6]]). The wrong-sign component is not a defect to be discarded: it carries the Coulomb interaction and makes like charges repel ([[§C8a.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c8a-5-3|Theorem §C8a.5.3]]).
>
> *Proof:* items 1–3 are the components of $g_{\mu\nu} = \operatorname{diag}(1, -1, -1, -1)$. The sign of item 2 is the sign of the temporal commutator, $[\hat a^0_{\mathbf p}, \hat a^{0\dagger}_{\mathbf q}] = -(2\pi)^3\delta^3(\mathbf p - \mathbf q)$ ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-1|Theorem §C8a.3.1]], 1), which is also the sign of the norm $\langle\mathbf p, 0|\mathbf p, 0\rangle < 0$ ([[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-6|Theorem §C4.9.6]], 1; Yu (4.246)–(4.248)).
>
> *Model:* [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^mod-c4-8-4|Model §C4.8.4]]; *applies:* free field, Feynman gauge; a statement about the function $D_{\mu\nu}$ and the frame in which the components are taken.
>
> *Source: PHY 513 Lecture 18, slide 13 ("Sum over four polarizations ⇒ propagator $\propto g_{\mu\nu}$. This form ensures Lorentz invariance. Propagator corresponds to four bosons with a strange feature: $g_{ij} = -\delta_{ij}$ ⇒ 3 bosons with standard propagator. $g_{00} = +1$ ⇒ 1 boson with 'wrong' sign propagator. We will later see that physical # of polarizations $3 - 1 = 2$. Mechanism: gauge symmetry ⇔ current conservation"), and transcript · the user's PHY 513 notes, Lecture 18 update, §18.5, paragraph "Lorentz invariance versus positivity" · PS §4.8, p. 124 ("the states created by $A_0$ inevitably have negative norm") · Yu §4.4, eqs. (4.246)–(4.248)*

^thm-c8a-3-6

> [!caution] Caution: Slips on the propagator slide
> Slide 12 writes $\int d^4q\,\cdots\,e^{-ip(x - y)}$; the exponent is $e^{-iq\cdot(x - y)}$, with the integration variable. The user's update records in addition that the handwritten notes write $\langle0|\hat A_\mu(x)\hat A_\nu(y)|0\rangle$ without the $T$; the propagator is the time-ordered product ([[§C4.11 Vector-Field Propagators#^def-c4-11-2|Def. §C4.11.2]]; without $T$ it is the Wightman function, [[§C4.11 Vector-Field Propagators#^def-c4-11-1|Def. §C4.11.1]]).
>
> *Source: the user's PHY 513 notes, Lecture 18 update, Caution "Slips in the slides and the handwritten notes" (first item) · PHY 513 Lecture 18, slide 12 · recorded in `qft-C/ERRATA.md`*

^cau-c8a-3-3

> [!abstract]- Mathematical background
> Proved in C4 with the tools of CA; each line says what the physics above relies on.
>
> - [[§C4.11 Vector-Field Propagators#^thm-c4-11-7|Theorem §C4.11.7]] (built on [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-6|Theorem §CA.7.6]]) — $1/(q^2 + i\varepsilon)$ is a tempered distribution, the limit $\varepsilon \to 0^+$ in $\mathcal S'$; this is the sense of $D_{\mu\nu}(q)$.
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]] — the Fourier convention $f(x) = \int\frac{d^4q}{(2\pi)^4}\tilde f(q)e^{-iq\cdot x}$ in which $D_{\mu\nu}(q)$ is the transform of the propagator.

> [!remark]- Connections
> - Every statement here has its derivation in C4, in the same notation since 2026-12-07 (before, Yu's $e^\mu(p, \sigma)$, $\hat b_{\mathbf p,\sigma}$): the expansion, the algebra and their derivation from the covariant commutators — [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-9|Theorem §C4.8.9]], [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-11|Theorem §C4.8.11]], [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^pr-c4-8-5|Principle §C4.8.5]].
> - The numerator of each propagator is the polarization or spin sum continued off shell: $1$, $\slashed q + m$, and here the weighted sum $-g_{\mu\nu}$ — [[§C4.11 Vector-Field Propagators#^rem-c4-11-4|§C4.11, Remark: The vector two-point functions at a glance]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-3|Theorem §C5b.8.3]].
> - Between conserved currents only the $-g_{\mu\nu}$ term of any covariant-gauge propagator survives, which is why the Feynman gauge loses nothing — [[§C4.11 Vector-Field Propagators#^thm-c4-11-9|Theorem §C4.11.9]].
> - The helicity of the two physical polarizations is $\pm1$, the massless representation of the Poincaré group — [[§C8b.9 Photon Helicity#^thm-c8b-9-5|Theorem §C8b.9.5]], [[§C8b.3 Massless Particles and Helicity#^thm-c8b-3-6|Theorem §C8b.3.6]].
> - The classical count of two polarizations from gauge fixing — [[§C1.4 Gauge Fixing and the Two Polarizations#^thm-c1-4-3|EM Theorem §C1.4.3]].
> - Forward: the photon lines of the Feynman rules — [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-2|Theorem §C8a.4.2]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]]; the wrong-sign component as the Coulomb force — [[§C8a.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c8a-5-3|Theorem §C8a.5.3]]; the quantization of the electromagnetic field in the course — Lecture 25 (PS §9.4): [[§C11.9 The Maxwell Path Integral꞉ the Kernel, the Zero Mode and Gauge Fixing|§C11.9]]–[[§C11.11 Covariant Gauges꞉ the Photon Propagator and the Ward Identity|§C11.11]].
> - The propagator as the inverse of the gauge-fixed field operator, and why the Maxwell operator has no inverse (Problem Set 13, Problem 1) — [[§C8a.21 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector#^thm-c8a-21-7|Theorem §C8a.21.7]], [[§C8a.22 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-22-4|Theorem §C8a.22.4]].
