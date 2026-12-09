---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.24
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter|§C8a.23]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude|§C8a.25]] →

*Sources: PHY 513, Problem Set 13 ("More QED Processes", due 11 Dec 2026), Problem 2 (statement, Larsen; the user's solution, 2026-12-07) · Peskin & Schroeder, An Introduction to Quantum Field Theory, Problem 5.1, second part, pp. 169–170 (page images checked) · PHY 513 Lecture 21 (Larsen, 18 Nov 2026), slide 8 and recording, part A · Yu Zhao-Huan, 量子场论讲义, §8.4.1, eqs. (8.200)–(8.218); §8.4.2, eqs. (8.221)–(8.236); §8.5, eqs. (8.305)–(8.309) (page images of the current build checked) · the homes cited in each box.*

How does a particle that exchanges a photon with the electron turn into a fixed Coulomb field when it becomes heavy? Mott's formula was derived in [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field|§C8a.11]] for an electron in the classical field of a nucleus that does not recoil ([[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-3|Theorem §C8a.11.3]]). Lecture 21 treated a target that is itself a quantum particle, the muon of $e^-\mu^- \to e^-\mu^-$, with the electron mass set to zero ([[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-4|Theorem §C8a.12.4]]). Problem Set 13, Problem 2 (the second part of PS Problem 5.1) joins the two, and this section follows the user's solution: the amplitude and the spin average with both masses ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-1|Theorem §C8a.24.1]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]]), the limit of a heavy muon at fixed electron energy and scattering angle ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-4|Theorem §C8a.24.4]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-5|Theorem §C8a.24.5]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-6|Theorem §C8a.24.6]]), and the cross section, in which the powers of $m_\mu$ cancel and Mott's formula appears ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-7|Theorem §C8a.24.7]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-8|Theorem §C8a.24.8]]). Added from the lecture and from Yu: the same spin average by crossing ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-3|Theorem §C8a.24.3]]). Written here: why the limit is the external-field problem ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-9|Theorem §C8a.24.9]]), how fast it is approached, and the small-angle behaviour for general masses ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-10|Corollary §C8a.24.10]]).

**The mathematical picture.** The spin sum closes each of the two fermion lines into a trace, a symmetric tensor of rank two built from the two momenta of the line: $L^{\mu\nu} = p'^\mu p^\nu + p'^\nu p^\mu - g^{\mu\nu}(p\cdot p' - m_e^2)$ for the electron and the same expression in $k$, $k'$, $m_\mu$ for the muon ([[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-7|Theorem §C8a.7.7]]). The spin-averaged $|\mathcal M|^2$ is their full contraction divided by $q^4$, a Lorentz scalar. The heavy-muon limit is the leading term of an expansion in $1/m_\mu$ at fixed $E$ and $\theta$: the muon tensor becomes $2m_\mu^2\,\delta_{\mu0}\delta_{\nu0}$ in the muon rest frame, so only the component $L^{00}$ of the electron tensor survives, the one that an electrostatic potential probes.

**Setup.** [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]]: QED with two charged Dirac fields, the electron and the muon, in the interaction picture; free relativistic states over $|0\rangle$ in place of the in and out states ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-3|Principle §C6b.1.3]]); order $e^2$, the lowest order of the process ([[§C6c.1 Amplitudes from Correlation Functions#^cau-c6c-1-2|§C6c.1, Caution: The rule is stated at lowest order]]). Both masses are kept. From part (b) on: $m_\mu \gg E, |\vec p|, m_e$, with the electron energy $E$ and the scattering angle $\theta$ held fixed. The photon propagator is the Feynman-gauge one of [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]].

*Conventions* ([[Larsen PHY 513]]): $e^-(p)\,\mu^-(k) \to e^-(p')\,\mu^-(k')$; $q = p - p'$, $q^4 \equiv (q^2)^2$; $E = p^0$, $\beta \equiv |\vec p|/E$, $\theta$ the angle between $\vec p$ and $\vec p\,'$; $E_k$ the energy of the incoming muon, $E_{\rm cm} = E + E_k$ in the centre-of-mass frame; three-vectors with arrows, as in the solution; $\alpha = e^2/4\pi$; $m_e$, $m_\mu$ are masses, and the subscript $\mu$ of $m_\mu$ is not an index ([[§C8a.7 The Spin-Averaged Squared Amplitude#^cau-c8a-7-1|§C8a.7, Caution: The subscript of the muon mass is not an index]]); spin labels are suppressed; $\simeq$ means equal to leading order in $1/m_\mu$.

> [!caution] Caution: The labels of this section and those of §C8a.10–§C8a.13
> The labels are those of the user's solution.
> 1. **Lecture 21** ([[§C8a.12 Electron–Muon Scattering and the Crossing Substitution|§C8a.12]], [[§C8a.13 The Cross Section for Electron–Muon Scattering|§C8a.13]]) writes the same process with $p_1, p_2 \to p_1', p_2'$, the index 1 for the electron:
>
> $$
> (p,\ k,\ p',\ k')_{\rm here} \;=\; (p_1,\ p_2,\ p_1',\ p_2')_{\text{§C8a.12}} , \qquad q = p - p' = p_1 - p_1' .
> $$
>
> These are also the labels $p, k \to p', k'$ of [[§C8a.4 Feynman Rules for QED#^ex-c8a-4-1|Example §C8a.4.1]]. In [[§C8a.13 The Cross Section for Electron–Muon Scattering|§C8a.13]] the letters $E$ and $k$ are the energy of the muon and the common centre-of-mass momentum; here $E$ is the energy of the electron and $k$ a four-momentum.
> 2. **The external-field sections** ([[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula|§C8a.10]], [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field|§C8a.11]]) define $\mathbf q = \mathbf p' - \mathbf p$, the opposite sign of $\vec q = \vec p - \vec p\,'$ here ([[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^cau-c8a-10-2|§C8a.10, Caution: The sign of the momentum transfer]]). Only $|\vec q|^2 = 4|\vec p|^2\sin^2\frac\theta2$ enters the results.
> 3. **Yu** writes $e^-(k_1')\,\mu^-(k_2') \to e^-(p_1')\,\mu^-(p_2')$ in §8.4.1 and $e^-(k_1)\,p(k_2) \to e^-(p_1)\,p(p_2)$ in §8.4.2: his $(k_1, k_2, p_1, p_2)$ are $(p, k, p', k')$ here, and his $Q$ is $|\vec p|$, his $v$ is $\beta$.
>
> *Source: PHY 513, Problem Set 13, Problem 2 (the user's solution) against the homes linked · Yu §8.4.1, eq. (8.200); §8.4.2, eqs. (8.223), (8.226)–(8.227) · written here*

^cau-c8a-24-1

## (a) The amplitude and the spin average with both masses

> [!theorem] Theorem §C8a.24.1: The One Diagram of Electron–Muon Scattering and Its Amplitude
> ![[ph-qft-c8a-23-1.svg]]
> *The single diagram at order $e^2$, time running to the right, redrawn from the user's figure (Problem Set 13, Problem 2(a)). Line arrows are fermion flow ([[§C6d.1 Yukawa Theory#^def-c6d-1-1|Def. §C6d.1.1]]); orange arrows are momenta.*
>
> In [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]], for $e^-(p)\,\mu^-(k) \to e^-(p')\,\mu^-(k')$ at order $e^2$:
> 1. each QED vertex joins two fermion lines of the same flavor to a photon. So the electron line runs $p \to p'$ through one vertex and the muon line $k \to k'$ through the other, with one photon exchanged;
> 2. there is no $s$-channel diagram, since QED has no vertex joining an electron and a muon, and no $u$-channel diagram, since the outgoing electron must come from the electron line;
> 3. the two vertices come from the separate terms $-e\,\bar\psi_e\gamma^\mu\psi_eA_\mu$ and $-e\,\bar\psi_\mu\gamma^\mu\psi_\mu A_\mu$ of the interaction Lagrangian; since the charges are equal, both have the vertex factor $-ie\gamma^\mu$;
> 4. the amplitude is
>
> $$
> i\mathcal M = \frac{ie^2}{(p - p')^2 + i\varepsilon}\,\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\bigl[\bar u(k')\gamma_\mu u(k)\bigr] .
> $$
>
> *Equivalently,* [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-1|Theorem §C8a.12.1]] (Lecture 21) in the labels of this section ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^cau-c8a-24-1|Caution: The labels of this section and those of §C8a.10–§C8a.13]]), and $i\mathcal M_{\rm QED}$ of [[§C8a.4 Feynman Rules for QED#^ex-c8a-4-1|Example §C8a.4.1]].
>
> *Model:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]]; *applies:* order $e^2$ (the lowest), free states over $|0\rangle$, any spins, both masses kept, Feynman gauge; by [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-7|Corollary §C8a.23.7]] the result is the same for every $\xi$.
>
> *Source: PHY 513, Problem Set 13, Problem 2(a), paragraphs "Diagram" and "Amplitude" (the user's solution) · PS §5.4, p. 153 · Yu §8.4.1, eq. (8.200)*

^thm-c8a-24-1

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 2(a))
> **Step 1** (the Dyson series). The second-order term of the Dyson series is
>
> $$
> \frac{(-ie)^2}{2!}\int d^4z_1\,d^4z_2\;T\Bigl\{\bigl[\hat{\bar\psi}_e\gamma^\mu\hat\psi_e + \hat{\bar\psi}_\mu\gamma^\mu\hat\psi_\mu\bigr]\hat A_\mu(z_1)\,\bigl[\hat{\bar\psi}_e\gamma^\nu\hat\psi_e + \hat{\bar\psi}_\mu\gamma^\nu\hat\psi_\mu\bigr]\hat A_\nu(z_2)\Bigr\} .
> $$
>
> **Step 2** (the two cross terms). Scattering one electron and one muon requires one electron current and one muon current, so two cross terms contribute: the electron vertex at $z_1$ and the muon vertex at $z_2$, or the reverse. They are equal after relabeling the integration variables $z_1 \leftrightarrow z_2$, and together cancel the $\frac{1}{2!}$ ([[§C6d.5 Second Order#^thm-c6d-5-2|Theorem §C6d.5.2]]).
>
> **Step 3** (the symmetry factor). The diagram has no further symmetry, so its symmetry factor is $1$ ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]], 3).
>
> **Step 4** (the factors). With the vertex factor $-ie\gamma^\mu$ at each vertex, the spinors $u(p)$, $\bar u(p')$, $u(k)$, $\bar u(k')$ for the external fermions ([[§C6d.2 Contractions with External Fermions#^thm-c6d-2-1|Theorem §C6d.2.1]]), and the Feynman-gauge photon propagator of Problem 1 ([[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]]) with $q = p - p'$,
>
> $$
> i\mathcal M = (-ie)^2\,\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\,\frac{-ig_{\mu\nu}}{q^2 + i\varepsilon}\,\bigl[\bar u(k')\gamma^\nu u(k)\bigr] ,
> $$
>
> so $i\mathcal M = \dfrac{ie^2}{(p - p')^2 + i\varepsilon}\,\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\bigl[\bar u(k')\gamma_\mu u(k)\bigr]$.
>
> **What the derivation shows.**
> - The $\frac{1}{2!}$ is cancelled here by the two ways of assigning the two different currents to the two vertices; for one fermion species it is cancelled by the two labelings of the vertices ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^der-c8a-19-5|Derivation §C8a.19.5]], Step 1).
> - ⚑ By-product: the overall sign is $+$, as for any two particles exchanging a photon with the states ordered as in [[§C6d.2 Contractions with External Fermions#^def-c6d-2-2|Def. §C6d.2.2]] ([[§C8a.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c8a-5-5|Theorem §C8a.5.5]]); it drops out of $|\mathcal M|^2$.
> - Used next: the square → [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]].

^der-c8a-24-1

*Uses:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]], [[§C6d.5 Second Order#^thm-c6d-5-2|Theorem §C6d.5.2]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]], [[§C6d.2 Contractions with External Fermions#^thm-c6d-2-1|Theorem §C6d.2.1]], [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-1|P8, step 1]], [[P8 Unpolarized Cross Section from Diagrams#^p8-2|P8, step 2]]

> [!theorem] Theorem §C8a.24.2: The Spin-Averaged Squared Amplitude of Electron–Muon Scattering with Both Masses
> For $e^-(p)\,\mu^-(k) \to e^-(p')\,\mu^-(k')$ at order $e^2$, with $q = p - p'$, summed over all four spins and averaged over the $2\times2$ initial ones,
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 = \frac{8e^4}{q^4}\Bigl[(p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k) - m_\mu^2\,(p\cdot p') - m_e^2\,(k\cdot k') + 2m_e^2m_\mu^2\Bigr] .
> $$
>
> 1. The two traces are
>
> $$
> \begin{aligned}
> \operatorname{tr}\bigl[(\slashed p' + m_e)\gamma^\mu(\slashed p + m_e)\gamma^\nu\bigr] &= 4\bigl[p'^\mu p^\nu + p'^\nu p^\mu - g^{\mu\nu}(p\cdot p' - m_e^2)\bigr] , \\
> \operatorname{tr}\bigl[(\slashed k' + m_\mu)\gamma_\mu(\slashed k + m_\mu)\gamma_\nu\bigr] &= 4\bigl[k'_\mu k_\nu + k'_\nu k_\mu - g_{\mu\nu}(k\cdot k' - m_\mu^2)\bigr] .
> \end{aligned}
> $$
>
> 2. In their contraction the terms $(p\cdot p')(k\cdot k')$ cancel, $-2 - 2 + 4 = 0$.
> 3. At $m_e = 0$ it is [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-4|Theorem §C8a.12.4]] (PS (5.61)); at $m_e = m_\mu = m$ it is $\frac14$ of the $t$-channel square of Bhabha scattering ([[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-3|Theorem §C8a.20.3]]).
>
> *Equivalently,* the two traces of [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-2|Theorem §C8a.12.2]], which Lecture 21 leaves unevaluated, evaluated directly; the crossing route to the same result is [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-3|Theorem §C8a.24.3]].
>
> *Model:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]]; *applies:* order $e^2$, unpolarized, on-shell external momenta, both masses kept, any frame, $\theta \ne 0$ (so that $q^2 < 0$).
>
> *Source: PHY 513, Problem Set 13, Problem 2(a), paragraph "Spin average" and the boxed result (the user's solution) · Yu §8.4.1, eq. (8.205) · item 3 written here · numerical check against the explicit sum over the sixteen spin combinations: `qft-C/tools/hw13/verify.py`*

^thm-c8a-24-2

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 2(a))
> **Step 1** (the conjugate). The spin-averaged amplitude squared is $\frac14\sum_{\rm spins}|\mathcal M|^2$, summed over all four spins and averaged over the $2\times2$ initial ones ([[§C8a.7 The Spin-Averaged Squared Amplitude#^def-c8a-7-1|Def. §C8a.7.1]]). For a scattering angle $\theta \ne 0$, $q^2 = (p - p')^2 < 0$, so $\varepsilon \to 0$ can be taken. With $(\bar w_1\gamma^\mu w_2)^\ast = \bar w_2\gamma^\mu w_1$ ([[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-1|Theorem §C8a.7.1]]),
>
> $$
> \mathcal M = \frac{e^2}{q^2}\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\bigl[\bar u(k')\gamma_\mu u(k)\bigr] , \qquad \mathcal M^\ast = \frac{e^2}{q^2}\bigl[\bar u(p)\gamma^\nu u(p')\bigr]\bigl[\bar u(k)\gamma_\nu u(k')\bigr] .
> $$
>
> **Step 2** (the two traces). As for $|\mathcal M_t|^2$ in Problem Set 12, Problem 2(b) ([[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-3|Theorem §C8a.20.3]]), the spin sums with $\sum_su\bar u = \slashed p + m$ ([[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]]) turn each fermion line into a trace ([[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-7|Theorem §C8a.7.7]]); here both lines are particles, with masses $m_e$ and $m_\mu$:
>
> $$
> \sum_{\rm spins}|\mathcal M|^2 = \frac{e^4}{q^4}\,\operatorname{tr}\bigl[(\slashed p' + m_e)\gamma^\mu(\slashed p + m_e)\gamma^\nu\bigr]\;\operatorname{tr}\bigl[(\slashed k' + m_\mu)\gamma_\mu(\slashed k + m_\mu)\gamma_\nu\bigr] .
> $$
>
> **Step 3** (the trace formulas). Traces of an odd number of $\gamma$'s vanish, and the trace formulas for two and four $\gamma$'s ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]]) give
>
> $$
> \begin{aligned}
> \operatorname{tr}\bigl[(\slashed p' + m_e)\gamma^\mu(\slashed p + m_e)\gamma^\nu\bigr] &= 4\bigl[p'^\mu p^\nu + p'^\nu p^\mu - g^{\mu\nu}(p\cdot p' - m_e^2)\bigr] , \\
> \operatorname{tr}\bigl[(\slashed k' + m_\mu)\gamma_\mu(\slashed k + m_\mu)\gamma_\nu\bigr] &= 4\bigl[k'_\mu k_\nu + k'_\nu k_\mu - g_{\mu\nu}(k\cdot k' - m_\mu^2)\bigr] .
> \end{aligned}
> $$
>
> **Step 4** (the contraction). Contracting, with $g^{\mu\nu}g_{\mu\nu} = 4$,
>
> $$
> \begin{aligned}
> &\bigl[p'^\mu p^\nu + p'^\nu p^\mu - g^{\mu\nu}(p\cdot p' - m_e^2)\bigr]\bigl[k'_\mu k_\nu + k'_\nu k_\mu - g_{\mu\nu}(k\cdot k' - m_\mu^2)\bigr] \\
> &\quad= 2(p\cdot k)(p'\cdot k') + 2(p\cdot k')(p'\cdot k) - 2(p\cdot p')(k\cdot k' - m_\mu^2) \\
> &\qquad - 2(k\cdot k')(p\cdot p' - m_e^2) + 4(p\cdot p' - m_e^2)(k\cdot k' - m_\mu^2) \\
> &\quad= 2\bigl[(p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k) - m_\mu^2\,(p\cdot p') - m_e^2\,(k\cdot k') + 2m_e^2m_\mu^2\bigr] .
> \end{aligned}
> $$
>
> (The nine products, written out here: the four products of two momentum terms give $(p'\cdot k')(p\cdot k) + (p'\cdot k)(p\cdot k') + (p'\cdot k)(p\cdot k') + (p'\cdot k')(p\cdot k)$; each momentum term times a $g$ term gives $-(p\cdot p')(k\cdot k' - m_\mu^2)$ or $-(k\cdot k')(p\cdot p' - m_e^2)$, twice each; the two $g$ terms give $4(p\cdot p' - m_e^2)(k\cdot k' - m_\mu^2)$.)
>
> **Step 5** (the result). Therefore, with the factors $\frac14\cdot4\cdot4\cdot2 = 8$,
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 = \frac{8e^4}{q^4}\Bigl[(p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k) - m_\mu^2\,(p\cdot p') - m_e^2\,(k\cdot k') + 2m_e^2m_\mu^2\Bigr] , \qquad q = p - p' .
> $$
>
> **What the derivation shows.**
> - ⚑ By-product: in the last equality of Step 4 the terms $(p\cdot p')(k\cdot k')$ have the total coefficient $-2 - 2 + 4 = 0$, and the mass terms combine to $2m_\mu^2\,p\cdot p' + 2m_e^2\,k\cdot k' - 4m_\mu^2\,p\cdot p' - 4m_e^2\,k\cdot k' + 4m_e^2m_\mu^2 = -2m_\mu^2\,p\cdot p' - 2m_e^2\,k\cdot k' + 4m_e^2m_\mu^2$.
> - Compared with annihilation ([[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]]) the two mass terms $m_\mu^2\,p\cdot p'$ and $m_e^2\,k\cdot k'$ have the opposite sign: all four spin sums are $\slashed p + m$ here, two of them $\slashed p - m$ there ([[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-3|Theorem §C8a.12.3]]).
> - Used next: the heavy-muon limit → [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-6|Theorem §C8a.24.6]].

^der-c8a-24-2

*Uses:* [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-1|Theorem §C8a.24.1]], [[§C8a.7 The Spin-Averaged Squared Amplitude#^def-c8a-7-1|Def. §C8a.7.1]], [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-1|Theorem §C8a.7.1]], [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-7|Theorem §C8a.7.7]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-3|P8, step 3]], [[P8 Unpolarized Cross Section from Diagrams#^p8-4|P8, step 4]]

> [!theorem] Theorem §C8a.24.3: The Same Spin Average by Crossing the Annihilation Result with Both Masses
> (Second route; not part of the solution.) The substitution of [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-3|Theorem §C8a.12.3]] may be applied to the annihilation result with both masses kept ([[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]]). In the labels of this section it is
>
> $$
> (p,\ p',\ k,\ k')_{\text{§C8a.6}} \;\to\; (p,\ -p',\ k',\ -k)_{\rm here} ,
> $$
>
> and it turns $\frac{8e^4}{q^4}\bigl[(p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k) + m_e^2\,k\cdot k' + m_\mu^2\,p\cdot p' + 2m_e^2m_\mu^2\bigr]$ with $q = p + p'$ into the result of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]] with $q = p - p'$.
> 1. Each product of two scalar products picks up two minus signs, which cancel; each of the two terms with one mass squared picks up one; the term $2m_e^2m_\mu^2$ is unchanged.
> 2. So with the electron mass kept the scattering result has, besides the muon-mass term of [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-4|Theorem §C8a.12.4]], a similar term for the electron mass and a term with the electron mass squared times the muon mass squared.
> 3. *In Mandelstam variables* ($s = (p + k)^2$, $t = (p - p')^2$, $u = (p - k')^2$, $s + t + u = 2m_e^2 + 2m_\mu^2$) the result is
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 = \frac{2e^4}{t^2}\Bigl[s^2 + u^2 + 4t\,(m_e^2 + m_\mu^2) - 2\,(m_e^2 + m_\mu^2)^2\Bigr] ,
> $$
>
> the annihilation result $\frac{2e^4}{s^2}\bigl[t^2 + u^2 + 4s(m_e^2 + m_\mu^2) - 2(m_e^2 + m_\mu^2)^2\bigr]$ with $s \to t$, $t \to u$, $u \to s$. With both masses neglected it is $F(t, s, u)$ of [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-6|Theorem §C8a.14.6]].
>
> *Model:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]]; *applies:* order $e^2$, unpolarized, both masses kept; an identity between functions of the four momenta ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^pr-c8a-14-2|Principle §C8a.14.2]]). Two fermions are crossed, so no overall sign appears ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-3|Theorem §C8a.14.3]], 2).
>
> *Source: PHY 513 Lecture 21, slide 8 and recording, part A (the annihilation result is shown at $m_e = 0$ for simplicity; with the electron mass there are similar terms) · Yu §8.4.1, eqs. (8.204)–(8.205) (the substitution applied to his (8.80)); §8.5, eqs. (8.305)–(8.309) (the Mandelstam forms and the rule $s \to t$, $t \to u$, $u \to s$); Exercise 8.2 · PS §5.4, eq. (5.60) · checked numerically: `qft-C/tools/hw13/verify.py`*

^thm-c8a-24-3

> [!derivation]- Derivation
> **Step 1** (the substitution in these labels). [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-3|Theorem §C8a.12.3]] sends $p \to p_1$, $p' \to -p_1'$, $k \to p_2'$, $k' \to -p_2$, and $(p_1, p_2, p_1', p_2') = (p, k, p', k')$ here ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^cau-c8a-24-1|Caution: The labels of this section and those of §C8a.10–§C8a.13]]): the annihilation momenta $(p, p', k, k')$ become $(p, -p', k', -k)$.
>
> **Step 2** (term by term). $q = p + p' \to p - p'$. $(p\cdot k)(p'\cdot k') \to (p\cdot k')\bigl((-p')\cdot(-k)\bigr) = (p\cdot k')(p'\cdot k)$. $(p\cdot k')(p'\cdot k) \to \bigl(p\cdot(-k)\bigr)\bigl((-p')\cdot k'\bigr) = (p\cdot k)(p'\cdot k')$. $m_e^2\,k\cdot k' \to m_e^2\,k'\cdot(-k) = -m_e^2\,k\cdot k'$. $m_\mu^2\,p\cdot p' \to -m_\mu^2\,p\cdot p'$. The sum is the bracket of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]].
>
> **Step 3** (Mandelstam variables). With [[§C8a.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c8a-15-1|Theorem §C8a.15.1]] for the masses $m_e, m_\mu, m_e, m_\mu$: $p\cdot k = p'\cdot k' = \frac12(s - m_e^2 - m_\mu^2)$, $p\cdot k' = p'\cdot k = \frac12(m_e^2 + m_\mu^2 - u)$, $p\cdot p' = \frac12(2m_e^2 - t)$, $k\cdot k' = \frac12(2m_\mu^2 - t)$. With $\Sigma \equiv m_e^2 + m_\mu^2$ the two mass terms are $-m_\mu^2\,p\cdot p' - m_e^2\,k\cdot k' = -2m_e^2m_\mu^2 + \frac t2\Sigma$, so the bracket is $\frac14(s - \Sigma)^2 + \frac14(u - \Sigma)^2 + \frac t2\Sigma$; expanding the squares and using $s + u = 2\Sigma - t$ it equals $\frac14\bigl[s^2 + u^2 + 4t\Sigma - 2\Sigma^2\bigr]$ (Yu (8.309)).
>
> **What the derivation shows.**
> - Crossing spends the effort of the contraction once: the user's direct evaluation and the crossed annihilation result agree term by term.
> - The crossing rule in Mandelstam variables is a permutation of $s$, $t$, $u$, which leaves the sum rule unchanged ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-6|Theorem §C8a.14.6]], 2).

^der-c8a-24-3

*Uses:* [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]], [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-3|Theorem §C8a.12.3]], [[§C8a.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c8a-15-1|Theorem §C8a.15.1]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]]

## (b) The heavy-muon limit

> [!theorem] Theorem §C8a.24.4: The Kinematics of the Heavy-Muon Limit
> The limit is $m_\mu \gg E, |\vec p|, m_e$, with the electron energy $E = p^0 = \sqrt{|\vec p|^2 + m_e^2}$ and the scattering angle $\theta$ between $\vec p$ and $\vec p\,'$ held fixed. In the frame in which the muon is initially at rest:
> 1. $k = (m_\mu, \vec 0)$;
> 2. with $\vec q = \vec p - \vec p\,'$, momentum conservation gives $\vec k' = \vec q$, which stays fixed as $m_\mu \to \infty$, so
>
> $$
> k'^0 = \sqrt{m_\mu^2 + |\vec q|^2} = m_\mu + O\bigl(|\vec q|^2/m_\mu\bigr) \simeq m_\mu , \qquad k' \simeq (m_\mu, \vec q) ;
> $$
>
> 3. the muon recoil energy vanishes, so energy conservation gives $E' = E$, and hence $|\vec p\,'| = |\vec p|$.
>
> *What is dropped* (written here): the recoil energy $k'^0 - m_\mu = O(|\vec q|^2/m_\mu)$, which is of relative order $E/m_\mu$ compared with $E$; the muon takes the momentum $\vec q$, of magnitude up to $2|\vec p|$, and no energy.
>
> *Model:* kinematics; *applies:* elastic scattering off a target of mass $m_\mu \to \infty$ at fixed $E$, $\theta$; leading order in $1/m_\mu$.
>
> *Source: PHY 513, Problem Set 13, Problem 2(b) (statement with its hints: "in this limit the muon is essentially at rest. It has negligible momentum and its energy $E_2 \simeq m_\mu$"; the user's solution, paragraph "Kinematics") · PS Problem 5.1, p. 170 ("in the muon rest frame, retaining the electron mass but sending $m_\mu \to \infty$")*

^thm-c8a-24-4

> [!theorem] Theorem §C8a.24.5: The Scalar Products to Leading Order in the Muon Mass
> With the kinematics of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-4|Theorem §C8a.24.4]], to leading order in $m_\mu$:
> 1. $p\cdot k = Em_\mu$;
> 2. $p'\cdot k = Em_\mu$;
> 3. $p\cdot k' = Em_\mu - \vec p\cdot\vec q \simeq Em_\mu$;
> 4. $p'\cdot k' = Em_\mu - \vec p\,'\cdot\vec q \simeq Em_\mu$;
> 5. $p\cdot p' = EE' - \vec p\cdot\vec p\,' = E^2 - |\vec p|^2\cos\theta$;
> 6. $k\cdot k' = m_\mu^2 - \frac12q^2 \simeq m_\mu^2$, from $q^2 = (k' - k)^2 = 2m_\mu^2 - 2\,k\cdot k'$.
>
> The four products of an electron momentum with a muon momentum are equal at leading order; the dropped terms $\vec p\cdot\vec q$, $\vec p\,'\cdot\vec q$ and $\frac12q^2$ are of relative order $1/m_\mu$ and $1/m_\mu^2$.
>
> *Model:* kinematics; *applies:* as [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-4|Theorem §C8a.24.4]].
>
> *Source: PHY 513, Problem Set 13, Problem 2(b), paragraph "Inner products" (the user's solution) · Yu §8.4.2, eqs. (8.229)–(8.230) · the last sentence written here*

^thm-c8a-24-5

> [!theorem] Theorem §C8a.24.6: The Spin Average in the Heavy-Muon Limit
> For $m_\mu \gg E, |\vec p|, m_e$ at fixed $E$ and $\theta$,
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 \simeq m_\mu^2\;\frac{e^4E^2\bigl(1 - \beta^2\sin^2\frac\theta2\bigr)}{|\vec p|^4\sin^4\frac\theta2} , \qquad \beta \equiv \frac{|\vec p|}{E} .
> $$
>
> 1. It is a power of $m_\mu$, namely $m_\mu^2$, multiplied by a function that does not depend on $m_\mu$.
> 2. The bracket of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]] becomes $m_\mu^2\bigl(E^2 + m_e^2 + |\vec p|^2\cos\theta\bigr) = 2m_\mu^2E^2\bigl(1 - \beta^2\sin^2\frac\theta2\bigr)$.
> 3. The denominator is $q^2 = -4|\vec p|^2\sin^2\frac\theta2$, $q^4 = 16|\vec p|^4\sin^4\frac\theta2$.
>
> *Model:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]]; *applies:* order $e^2$, unpolarized, leading order in $1/m_\mu$ at fixed $E$, $\theta \ne 0$; the corrections are of relative order $E/m_\mu$.
>
> *Source: PHY 513, Problem Set 13, Problem 2(b), paragraphs "Bracket", "Denominator", "Result" (the user's solution) · Yu §8.4.2, eqs. (8.231)–(8.232) · the size of the corrections checked numerically: `qft-C/tools/hw13/verify.py`*

^thm-c8a-24-6

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 2(b))
> **Step 1** (the bracket). With the scalar products of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-5|Theorem §C8a.24.5]] the bracket of part (a) becomes
>
> $$
> \begin{aligned}
> &(p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k) - m_\mu^2\,(p\cdot p') - m_e^2\,(k\cdot k') + 2m_e^2m_\mu^2 \\
> &\qquad\simeq 2E^2m_\mu^2 - m_\mu^2\bigl(E^2 - |\vec p|^2\cos\theta\bigr) - m_e^2m_\mu^2 + 2m_e^2m_\mu^2 = m_\mu^2\bigl(E^2 + m_e^2 + |\vec p|^2\cos\theta\bigr) .
> \end{aligned}
> $$
>
> **Step 2** (the angular factor). With $m_e^2 = E^2 - |\vec p|^2$, $1 - \cos\theta = 2\sin^2\frac\theta2$ and $\beta \equiv |\vec p|/E$,
>
> $$
> m_\mu^2\bigl(2E^2 - |\vec p|^2(1 - \cos\theta)\bigr) = 2m_\mu^2E^2\Bigl(1 - \beta^2\sin^2\frac\theta2\Bigr) .
> $$
>
> **Step 3** (the denominator). With $E' = E$ and $|\vec p\,'| = |\vec p|$,
>
> $$
> q^2 = (p - p')^2 = 2m_e^2 - 2\,p\cdot p' = -2|\vec p|^2(1 - \cos\theta) = -4|\vec p|^2\sin^2\frac\theta2 , \qquad q^4 = 16|\vec p|^4\sin^4\frac\theta2 .
> $$
>
> **Step 4** (the result).
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 \simeq \frac{8e^4}{16|\vec p|^4\sin^4\frac\theta2}\cdot2m_\mu^2E^2\Bigl(1 - \beta^2\sin^2\frac\theta2\Bigr) = m_\mu^2\;\frac{e^4E^2\bigl(1 - \beta^2\sin^2\frac\theta2\bigr)}{|\vec p|^4\sin^4\frac\theta2} .
> $$
>
> **What the derivation shows.**
> - ⚑ By-product: every term of the bracket is of order $m_\mu^2$: two from the products $(Em_\mu)^2$, one each from the mass terms. No term cancels at this order.
> - ⚑ By-product: the angular factor $1 - \beta^2\sin^2\frac\theta2$ is that of the spin sum of [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-2|Theorem §C8a.11.2]], and $q^2 = -|\vec q|^2$ is [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c8a-10-7|Theorem §C8a.10.7]]: the limit has produced the two ingredients of the external-field computation → [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-9|Theorem §C8a.24.9]].
> - Used next: the cross section → [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-8|Theorem §C8a.24.8]].

^der-c8a-24-6

*Uses:* [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-4|Theorem §C8a.24.4]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-5|Theorem §C8a.24.5]]

## (c) The cross section

> [!theorem] Theorem §C8a.24.7: The Centre-of-Mass Cross Section for Elastic Scattering of Two Different Masses
> In the centre-of-mass frame,
>
> $$
> \Bigl(\frac{d\sigma}{d\Omega}\Bigr)_{\rm cm} = \frac{1}{2E\,2E_k\,|v_e - v_\mu|}\,\frac{|\vec p\,'|}{(2\pi)^2\,4E_{\rm cm}}\,|\mathcal M|^2 ,
> $$
>
> where $E$ and $E_k$ are the centre-of-mass energies of the incoming electron and muon, $v_e$ and $v_\mu$ their velocities along the beam axis, and $E_{\rm cm} = E + E_k$.
> 1. Since $\vec k = -\vec p$ in this frame, $|v_e - v_\mu| = \frac{|\vec p|}{E} + \frac{|\vec p|}{E_k} = \frac{|\vec p|\,E_{\rm cm}}{E\,E_k}$, so the flux factor is $2E\,2E_k\,|v_e - v_\mu| = 4|\vec p|\,E_{\rm cm}$.
> 2. The scattering is elastic, so $|\vec p\,'| = |\vec p|$ in the centre-of-mass frame, and for unpolarized beams
>
> $$
> \Bigl(\frac{d\sigma}{d\Omega}\Bigr)_{\rm cm} = \frac{1}{64\pi^2E_{\rm cm}^2}\,\frac14\sum_{\rm spins}|\mathcal M|^2 .
> $$
>
> *Equivalently,* [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-4|Theorem §C6b.4.4]], item 1 ($(2\pi)^2\cdot4 = 16\pi^2$), and items 1–3 of [[§C8a.13 The Cross Section for Electron–Muon Scattering#^thm-c8a-13-4|Theorem §C8a.13.4]], which hold for any masses; the flux factor is [[§C6b.3 The Cross Section#^thm-c6b-3-7|Corollary §C6b.3.7]] in this frame.
>
> *Model:* [[§C6b.2 Transition Probabilities in a Box#^mod-c6b-2-1|Model §C6b.2.1]] with [[§C6b.3 The Cross Section#^mod-c6b-3-1|Model §C6b.3.1]]; *applies:* $2 \to 2$ with the same two masses before and after, centre-of-mass frame, unpolarized ([[§C6b.3 The Cross Section#^def-c6b-3-5|Def. §C6b.3.5]]).
>
> *Source: PHY 513, Problem Set 13, Problem 2(c), paragraph "Cross-section formula" (the user's solution) · Yu §8.4.1, eqs. (8.216)–(8.217)*

^thm-c8a-24-7

> [!theorem] Theorem §C8a.24.8: Mott's Formula as the Heavy-Muon Limit of Electron–Muon Scattering
> For $m_\mu \to \infty$ at fixed electron energy $E$ and scattering angle $\theta$, the cross section of $e^-\mu^- \to e^-\mu^-$ at order $e^4$ is
>
> $$
> \frac{d\sigma}{d\Omega} = \frac{e^4E^2}{64\pi^2|\vec p|^4\sin^4\frac\theta2}\Bigl(1 - \beta^2\sin^2\frac\theta2\Bigr) ,
> $$
>
> which is the Mott formula.
> 1. $E_{\rm cm} = E + E_k \simeq m_\mu$, and the centre-of-mass frame moves with velocity $|\vec p|/E_{\rm cm} \to 0$ relative to the muon rest frame: the two frames coincide, and $E$, $\theta$ are those of part (b).
> 2. The kinematic factor $\frac{1}{64\pi^2E_{\rm cm}^2} \simeq \frac{1}{64\pi^2m_\mu^2}$ carries the power $m_\mu^{-2}$, which cancels the $m_\mu^2$ of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-6|Theorem §C8a.24.6]].
>
> *Equivalently,* [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-3|Theorem §C8a.11.3]] with $Z = 1$: $\frac{e^4}{64\pi^2} = \frac{\alpha^2}{4}$ and $\frac{E^2}{|\vec p|^4} = \frac{1}{|\vec p|^2\beta^2}$ give $\frac{\alpha^2}{4|\vec p|^2\beta^2\sin^4(\theta/2)}\bigl(1 - \beta^2\sin^2\frac\theta2\bigr)$, the form of PS Problem 5.1. There the target is a classical Coulomb field from the start; here it is a Dirac particle whose mass is sent to infinity.
>
> *Model:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]]; *applies:* order $e^4$ in the cross section, unpolarized, $\theta \ne 0$, the limit $m_\mu \to \infty$ at fixed $E$; for finite $m_\mu$ the corrections are of relative order $E/m_\mu$ (figure below).
>
> *Source: PHY 513, Problem Set 13, Problem 2(c) (statement: "The power of $m_\mu$ from the kinematical factors should cancel the one from the amplitude and the final result should be the Mott-formula"; the user's solution, paragraph "Large $m_\mu$") · PS Problem 5.1, pp. 169–170 · Yu §8.4.2, eq. (8.236) · the equality with Theorem §C8a.11.3 checked numerically: `qft-C/tools/hw13/verify.py`*

^thm-c8a-24-8

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 2(c))
> **Step 1** (large $m_\mu$: the frame). Here $E_{\rm cm} = E + E_k \simeq m_\mu$, and the centre-of-mass frame moves with velocity $|\vec p|/E_{\rm cm} \to 0$ relative to the muon rest frame, so the two frames coincide and $E$, $\theta$ are those of part (b).
>
> **Step 2** (insert). With the result of part (b) ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-6|Theorem §C8a.24.6]]) in the formula of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-7|Theorem §C8a.24.7]],
>
> $$
> \frac{d\sigma}{d\Omega} \simeq \frac{1}{64\pi^2m_\mu^2}\cdot m_\mu^2\,\frac{e^4E^2\bigl(1 - \beta^2\sin^2\frac\theta2\bigr)}{|\vec p|^4\sin^4\frac\theta2} .
> $$
>
> **Step 3** (the powers of $m_\mu$ cancel).
>
> $$
> \frac{d\sigma}{d\Omega} = \frac{e^4E^2}{64\pi^2|\vec p|^4\sin^4\frac\theta2}\Bigl(1 - \beta^2\sin^2\frac\theta2\Bigr) ,
> $$
>
> which is the Mott formula.
>
> **What the derivation shows.**
> - The result does not depend on $m_\mu$, so the limit exists; a target of infinite mass is a meaningful idealization.
> - ⚑ By-product: where the two powers come from → [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-9|Theorem §C8a.24.9]].
> - In the nonrelativistic limit of the electron it is the Rutherford formula ([[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-3|Theorem §C8a.11.3]], 2; [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c8a-10-8|Theorem §C8a.10.8]]).

^der-c8a-24-8

*Uses:* [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-6|Theorem §C8a.24.6]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-7|Theorem §C8a.24.7]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-5|P8, step 5]], [[P8 Unpolarized Cross Section from Diagrams#^p8-6|P8, step 6]]

> [!theorem] Theorem §C8a.24.9: The Heavy Muon Line Is a Static Coulomb Source
> (Not part of the solution; written here.) In the muon rest frame, with $k = (m_\mu, \vec 0)$ and $k' = \bigl(\sqrt{m_\mu^2 + |\vec q|^2}, \vec q\,\bigr)$, for $m_\mu \to \infty$ at fixed $\vec q$:
> 1. the muon line becomes
>
> $$
> \bar u^{r'}(k')\,\gamma^\mu\,u^r(k) \simeq 2m_\mu\,\delta^{\mu0}\,\delta^{rr'} ,
> $$
>
> with corrections of relative order $|\vec q|/m_\mu$: the muon keeps its spin and couples only through the charge density;
> 2. the amplitude of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-1|Theorem §C8a.24.1]] becomes
>
> $$
> \mathcal M \simeq 2m_\mu\,\delta^{rr'}\,\mathcal M_{\rm ext} , \qquad \mathcal M_{\rm ext} = -e\,\bar u(p')\gamma^0u(p)\,\frac{e}{|\vec q|^2} ,
> $$
>
> where $\mathcal M_{\rm ext}$ is the amplitude of [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-1|Theorem §C8a.11.1]] for an electron in the Coulomb field $A_0 = \frac{e}{4\pi r}$ of a fixed point charge $e$ (the case $Z = 1$ there): the photon line and the muon line together have become the external-field vertex of [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c8a-10-5|Theorem §C8a.10.5]];
> 3. hence $\frac14\sum_{\rm spins}|\mathcal M|^2 \simeq (2m_\mu)^2\cdot\frac12\sum_{s, s'}|\mathcal M_{\rm ext}|^2$: the power $m_\mu^2$ of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-6|Theorem §C8a.24.6]] is the square of the factor $2m_\mu$ that the relativistic normalization gives a particle at rest ($\bar uu = 2m$, [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-2|Theorem §C5a.12.2]]);
> 4. and the kinematic factor of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-7|Theorem §C8a.24.7]] is $\frac{1}{64\pi^2E_{\rm cm}^2} \simeq \frac{1}{(2m_\mu)^2}\cdot\frac{1}{16\pi^2}$, so that
>
> $$
> \frac{d\sigma}{d\Omega} \simeq \frac{1}{16\pi^2}\cdot\frac12\sum_{s, s'}|\mathcal M_{\rm ext}|^2 ,
> $$
>
> the cross-section formula for a fixed target ([[§C6b.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c6b-10-6|Theorem §C6b.10.6]]). The two factors $2m_\mu$ of the muon's states cancel against the $\frac{1}{2m_\mu}$ of its incoming state in the flux and the $\frac{1}{2m_\mu}$ of its outgoing state in the phase space.
>
> *Model:* [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^mod-c8a-6-1|Model §C8a.6.1]] for $\mathcal M$, [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^mod-c8a-10-1|Model §C8a.10.1]] for $\mathcal M_{\rm ext}$; *applies:* order $e^2$, leading order in $1/m_\mu$ at fixed $E$, $\theta \ne 0$; spinors of [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]] with a fixed spin basis for the muon. The sign of the charge of the target does not enter the cross section ([[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^cau-c8a-10-1|§C8a.10, Caution: The letter e in the potential of the nucleus]]).
>
> *Source: written here from the homes linked · checked numerically with explicit spinors (the muon line, the amplitude, and the two cross-section formulas): `qft-C/tools/hw13/verify.py`*

^thm-c8a-24-9

> [!derivation]- Derivation
> **Step 1** (the muon line at rest). At equal momenta $\bar u^{r'}(k)\gamma^\mu u^r(k) = 2k^\mu\delta^{rr'}$ ([[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-2|Theorem §C8b.12.2]], the Gordon identity at zero momentum transfer), and for $k = (m_\mu, \vec 0)$ this is $2m_\mu\delta^{\mu0}\delta^{rr'}$.
>
> **Step 2** (the recoil). $k'$ differs from $k$ by $\vec q$ in its spatial part and by $O(|\vec q|^2/m_\mu)$ in its energy ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-4|Theorem §C8a.24.4]]). The spinor $u(k')$ is a smooth function of $\vec k'/m_\mu$ times $\sqrt{m_\mu}$ ([[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]]), so $\bar u^{r'}(k')\gamma^\mu u^r(k) = 2m_\mu\bigl[\delta^{\mu0}\delta^{rr'} + O(|\vec q|/m_\mu)\bigr]$: item 1.
>
> **Step 3** (the amplitude). In $\mathcal M = \frac{e^2}{q^2}\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\bigl[\bar u(k')\gamma_\mu u(k)\bigr]$ only $\mu = 0$ survives, with $g_{00} = 1$, and $q^0 = E - E' \to 0$ gives $q^2 = -|\vec q|^2$:
>
> $$
> \mathcal M \simeq \frac{e^2}{-|\vec q|^2}\,\bar u(p')\gamma^0u(p)\cdot2m_\mu\,\delta^{rr'} = 2m_\mu\,\delta^{rr'}\Bigl[-e\,\bar u(p')\gamma^0u(p)\,\frac{e}{|\vec q|^2}\Bigr] .
> $$
>
> The bracket is $\mathcal M$ of [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-1|Theorem §C8a.11.1]] with $\tilde A_0 = \frac{Ze}{|\mathbf q|^2}$ at $Z = 1$.
>
> **Step 4** (the square). $\frac14\sum_{s, s', r, r'}|\mathcal M|^2 \simeq \frac14(2m_\mu)^2\sum_{r, r'}\delta^{rr'}\sum_{s, s'}|\mathcal M_{\rm ext}|^2 = (2m_\mu)^2\cdot\frac12\sum_{s, s'}|\mathcal M_{\rm ext}|^2$, since $\sum_{r, r'}\delta^{rr'} = 2$. With $\frac12\sum_{s, s'}|\bar u(p')\gamma^0u(p)|^2 = 4E^2\bigl(1 - \beta^2\sin^2\frac\theta2\bigr)$ ([[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-2|Theorem §C8a.11.2]]) and $|\vec q|^4 = 16|\vec p|^4\sin^4\frac\theta2$ this is the result of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-6|Theorem §C8a.24.6]].
>
> **Step 5** (the kinematic factor). $E_{\rm cm} \simeq m_\mu$ gives $\frac{1}{64\pi^2E_{\rm cm}^2} \simeq \frac{1}{4m_\mu^2}\cdot\frac{1}{16\pi^2}$. In [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-7|Theorem §C8a.24.7]] the flux factor is $4|\vec p|E_{\rm cm} \simeq 2m_\mu\cdot2|\vec p|$ and the phase-space factor $\frac{|\vec p\,'|}{16\pi^2E_{\rm cm}} \simeq \frac{1}{2m_\mu}\cdot\frac{|\vec p|}{8\pi^2}$: one factor $\frac{1}{2m_\mu}$ from each.
>
> **What the derivation shows.**
> - The heavy particle acts as a classical Coulomb field: it absorbs any momentum and no energy, keeps its spin, and enters only through its charge. This is the assumption of [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^mod-c8a-10-1|Model §C8a.10.1]] ("the nucleus does not recoil"), now derived for a Dirac particle.
> - ⚑ By-product: the factor $2m_\mu$ has no physical meaning by itself: it is the normalization $\langle\vec k|\vec k\rangle \propto 2E_{\vec k}$ of the relativistic states ([[§C2a.4 Particles and Relativistic Normalization#^def-c2a-4-1|Def. §C2a.4.1]]), and the cross-section formula divides it out.
> - In the nonrelativistic limit of both particles the same reduction gives the Coulomb potential ([[§C8a.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c8a-5-3|Theorem §C8a.5.3]]).

^der-c8a-24-9

*Uses:* [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-1|Theorem §C8a.24.1]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-4|Theorem §C8a.24.4]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-7|Theorem §C8a.24.7]], [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-2|Theorem §C8b.12.2]], [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^thm-c5a-11-1|Theorem §C5a.11.1]], [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-1|Theorem §C8a.11.1]], [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-2|Theorem §C8a.11.2]], [[§C6b.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c6b-10-6|Theorem §C6b.10.6]]

> [!remark] Remark: How the limit is approached
> ![[ph-qft-c8a-23-2.svg]]
> *ADDED figure (not part of the solution): the cross section of $e^-\mu^- \to e^-\mu^-$ at order $e^4$ in the rest frame of the incoming muon, computed without approximation from [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]], divided by Mott's formula at the same electron energy $E$ and scattering angle, for $\beta = 0.9$ and four values of $m_\mu/E$.*
>
> (Written here.) For a finite muon mass the muon recoils: the outgoing electron has less energy than the incoming one, and the cross section in the muon rest frame is [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]] with the exact two-body kinematics. The figure shows its ratio to Mott's formula. The ratio tends to $1$ at every angle as $m_\mu/E$ grows, and its distance from $1$ falls in proportion to $E/m_\mu$: at $m_\mu/E = 100$ it is below one percent at all angles. Towards the forward direction the ratio tends to $1$ for every mass, because a small momentum transfer gives a small recoil.
>
> *Source: computed here with the functions of `qft-C/tools/hw13/verify.py` (block W2: the exact cross section in the target rest frame, checked against the invariant form $d\sigma/dt$; the $1/m_\mu$ fall-off checked)*

^rem-c8a-24-1

> [!theorem] Corollary §C8a.24.10: At Small Angles the Cross Section Is That of Coulomb Scattering for Any Masses
> (Not part of the solution; written here.) In the centre-of-mass frame, with $Q$ the common magnitude of the four three-momenta and $p\cdot k = \frac12(s - m_e^2 - m_\mu^2)$, for $\theta \to 0$
>
> $$
> \Bigl(\frac{d\sigma}{d\Omega}\Bigr)_{\rm cm} \simeq \frac{4\alpha^2\,(p\cdot k)^2}{E_{\rm cm}^2\,Q^4\,\theta^4} .
> $$
>
> 1. *Both masses neglected:* $p\cdot k = 2Q^2$, $E_{\rm cm} = 2Q$, and the coefficient is $\frac{16\alpha^2}{E_{\rm cm}^2\theta^4}$ of [[§C8a.13 The Cross Section for Electron–Muon Scattering#^thm-c8a-13-6|Theorem §C8a.13.6]].
> 2. *Heavy muon:* $p\cdot k \simeq Em_\mu$, $E_{\rm cm} \simeq m_\mu$, $Q \simeq |\vec p|$, and the coefficient is $\frac{4\alpha^2E^2}{|\vec p|^4\theta^4}$, the small-angle form of Mott's formula ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-8|Theorem §C8a.24.8]]) and, for a slow electron, of the Rutherford formula ([[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c8a-10-8|Theorem §C8a.10.8]]).
> 3. The $1/\theta^4$ is the squared photon propagator, $q^2 = -2Q^2(1 - \cos\theta) \simeq -Q^2\theta^2$, for every value of the masses: the photon is nearly on shell ([[§C8a.13 The Cross Section for Electron–Muon Scattering#^rem-c8a-13-2|§C8a.13, Remark: Barely hitting]]).
>
> *Proof:* at $\theta = 0$, $p' = p$ and $k' = k$, so the bracket of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]] is $2(p\cdot k)^2 - 2m_e^2m_\mu^2 + 2m_e^2m_\mu^2 = 2(p\cdot k)^2$; with $q^4 \simeq Q^4\theta^4$, $\frac14\sum|\mathcal M|^2 \simeq \frac{16e^4(p\cdot k)^2}{Q^4\theta^4}$, and [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-7|Theorem §C8a.24.7]] with $e^4 = 16\pi^2\alpha^2$ gives the statement.
>
> *Model:* as [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-7|Theorem §C8a.24.7]]; *applies:* order $\alpha^2$, unpolarized, leading term for $\theta \to 0$, any $m_e$, $m_\mu$.
>
> *Source: written here · Yu §8.4.1, eqs. (8.214), (8.217)–(8.218) ($d\sigma/d\Omega \propto 1/\theta^4$ for $\theta \to 0$ with both masses, "a general feature of Coulomb scattering") · the coefficient and its two limits checked numerically: `qft-C/tools/hw13/verify.py`*

^thm-c8a-24-10

> [!remark] Remark: The same limit in Peskin–Schroeder and in Yu
> (Written here.)
> 1. **PS.** Problem 5.1 asks for Mott's formula twice: first with the external Coulomb field (Problem Set 10, Problem 3: [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-3|Theorem §C8a.11.3]]), then "in a second way, by working out the cross section for electron-muon scattering, in the muon rest frame, retaining the electron mass but sending $m_\mu \to \infty$". Problem Set 13 takes the route through the centre-of-mass formula, which becomes the muon rest frame in the limit.
> 2. **Yu.** §8.4.2 treats $e^-p \to e^-p$ with the proton as a point Dirac particle of charge $Q_p = +1$. His amplitude (8.223) has the opposite overall sign of (8.200), because the charges are opposite; with a single diagram this does not affect $|\mathcal M|^2$, which is (8.224), the form of [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]]. He works in the proton rest frame from the start: the proton at rest before and after (8.225), the scalar products (8.229)–(8.231), the spin average (8.232) ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-6|Theorem §C8a.24.6]] with $e^4 = 16\pi^2\alpha^2$), then the two-body phase space and the flux factor in that frame, (8.233)–(8.235), and $\frac{d\sigma}{d\Omega} = \frac{\overline{|\mathcal M|^2}}{64\pi^2m_p^2}$, (8.236). The user's solution reaches the same factor $\frac{1}{64\pi^2m_\mu^2}$ from the centre-of-mass formula.
> 3. Yu's reading of the result: Mott's formula, like the Rutherford formula (8.222), does not depend on the mass of the target, so the limit exists; for $\beta \ll 1$ it is the Rutherford formula; the term $-\beta^2\sin^2\frac\theta2$ can be understood classically as the interaction of the magnetic moment of the electron's spin with the magnetic field that the moving charge produces in the rest frame of the electron (compare ★ [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-6|Theorem §C8a.11.6]]).
>
> *Source: PS Problem 5.1, pp. 169–170 · Yu §8.4.2, eqs. (8.221)–(8.236) and the paragraph after (8.236), Fig. 8.7–8.8*

^rem-c8a-24-2

> [!remark]- Connections
> - Mott's formula from the external-field side (Problem Set 10, Problem 3), and the Rutherford formula as its nonrelativistic limit — [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field#^thm-c8a-11-3|Theorem §C8a.11.3]], [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c8a-10-8|Theorem §C8a.10.8]]; the rule for a vertex with an external field, which the heavy-muon limit reproduces — [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c8a-10-5|Theorem §C8a.10.5]].
> - The same process at $m_e = 0$ in Lecture 21: the amplitude, the traces left unevaluated, the crossing substitution, the cross section and its small-angle behaviour — [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-1|Theorem §C8a.12.1]], [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-2|Theorem §C8a.12.2]], [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-3|Theorem §C8a.12.3]], [[§C8a.13 The Cross Section for Electron–Muon Scattering#^thm-c8a-13-4|Theorem §C8a.13.4]], [[§C8a.13 The Cross Section for Electron–Muon Scattering#^thm-c8a-13-6|Theorem §C8a.13.6]].
> - The annihilation result with both masses, from which the result follows by crossing — [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]]; the general trace rule for a fermion line — [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-7|Theorem §C8a.7.7]].
> - The same bracket at equal masses is the $t$-channel square of Bhabha scattering (Problem Set 12, Problem 2) — [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-3|Theorem §C8a.20.3]].
> - The photon propagator used here, derived in Problem 1 of the same problem set — [[§C8a.23 The Photon Green's Function꞉ Gauge Fixing and the Gauge Parameter#^thm-c8a-23-4|Theorem §C8a.23.4]].
> - The nonrelativistic limit of the same diagram for both particles: the Coulomb potential — [[§C8a.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c8a-5-3|Theorem §C8a.5.3]].
> - The cross-section formulas: two particles in the centre-of-mass frame, and a fixed target — [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-4|Theorem §C6b.4.4]], [[§C6b.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c6b-10-6|Theorem §C6b.10.6]].
> - The procedure — [[P8 Unpolarized Cross Section from Diagrams|P8]].
