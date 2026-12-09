---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.20
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign|§C8a.19]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.21 Bhabha Scattering꞉ the Cross Section|§C8a.21]] →

*Sources: PHY 513, Problem Set 12 ("QED Processes and Effective Field Theory", due 6 Dec 2026), Problem 2(b) (statement, and the user's solution, 2026-12-02) · Peskin & Schroeder, An Introduction to Quantum Field Theory, Problem 5.2, p. 170 (the statement of the problem; page image checked) · the homes cited in each box.*

How is an amplitude with two diagrams squared and averaged over spins? The square of $\mathcal M = \mathcal M_s + \mathcal M_t$ ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-5|Theorem §C8a.19.5]]) has three parts: the square of each diagram, and the interference term. The two squares are computed as in Lecture 19, each a product of two traces ([[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-3|Theorem §C8a.7.3]]). The interference term is new: the two diagrams join the four spinors into pairs in different ways, and their product, summed over spins, is one trace over a single chain of eight $\gamma$ matrices ([[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-5|Theorem §C8a.20.5]]). This section follows PHY 513, Problem Set 12, Problem 2(b), as the user solved it: the three spin sums in scalar products ([[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-2|Theorem §C8a.20.2]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-3|Theorem §C8a.20.3]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-5|Theorem §C8a.20.5]]), then in Mandelstam variables ([[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-6|Theorem §C8a.20.6]]), and the spin average ([[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-7|Theorem §C8a.20.7]]). The cross section, its massless limit and the forward direction are [[§C8a.21 Bhabha Scattering꞉ the Cross Section|§C8a.21]].

**The mathematical picture.** Each spinor of $\mathcal M$ meets its own conjugate in $\mathcal M^\ast$, and the spin sum turns each such pair into a matrix, $\slashed p + m$ or $\slashed p - m$ ([[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-8|Theorem §C5a.12.8]]). What remains is a product of matrices whose spinor indices are contracted in closed cycles, one trace for each cycle. In $|\mathcal M_s|^2$ and in $|\mathcal M_t|^2$ the four pairs close into two cycles of two; in $\mathcal M_s\mathcal M_t^\ast$ they close into one cycle of four. The Lorentz indices $\mu$, $\nu$ of the two photons are contracted between the two traces in the squares and inside the one trace in the interference term, where the contraction identities remove them ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-2|Theorem §C5a.13.2]]).

**Setup.** [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]] at order $e^2$, the amplitude of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-5|Theorem §C8a.19.5]] with the labels $e^-(p)\,e^+(k) \to e^-(p')\,e^+(k')$ and the invariants $s$, $t$, $u$ of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-1|Theorem §C8a.19.1]]; unpolarized beams and undetected final spins ([[§C6b.3 The Cross Section#^def-c6b-3-5|Def. §C6b.3.5]]); the mass $m$ of the electron kept throughout (the massless limit: [[§C8a.21 Bhabha Scattering꞉ the Cross Section#^thm-c8a-21-4|Corollary §C8a.21.4]]); scattering angle $\theta \neq 0$.

*Conventions* ([[Larsen PHY 513]]): $\sum_{\rm spins}$ is the sum over the spins of all four particles, $\frac14\sum_{\rm spins}$ the spin average ([[§C8a.7 The Spin-Averaged Squared Amplitude#^def-c8a-7-1|Def. §C8a.7.1]]); $w$ stands for a spinor that is a $u$ or a $v$; $E_{\rm cm}$ is the total energy in the centre-of-mass frame. The labels differ from those of [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon|§C8a.6]]–[[§C8a.8 The Unpolarized Cross Section for Muon Pair Production|§C8a.8]]: [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^cau-c8a-19-1|§C8a.19, Caution: The labels of this section and those of §C8a.6–§C8a.8]].

## The amplitudes and their conjugates

> [!theorem] Theorem §C8a.20.1: The Two Amplitudes and Their Complex Conjugates
> 1. The denominators $s$ and $t$ of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-5|Theorem §C8a.19.5]] do not vanish for a scattering angle $\theta \neq 0$: $s = E_{\rm cm}^2 \ge 4m^2 > 0$, and $t < 0$ for $\theta \neq 0$. The limit $\varepsilon \to 0$ can therefore be taken, and with $\mathcal M = \mathcal M_s + \mathcal M_t$,
>
> $$
> \mathcal M_s = e^2\,\frac{\bigl[\bar u(p')\gamma^\mu v(k')\bigr]\bigl[\bar v(k)\gamma_\mu u(p)\bigr]}{s} , \qquad \mathcal M_t = -e^2\,\frac{\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\bigl[\bar v(k)\gamma_\mu v(k')\bigr]}{t} .
> $$
>
> 2. For any two spinors $w_1$, $w_2$ (each a $u$ or a $v$), $\bigl(\bar w_1\gamma^\mu w_2\bigr)^\ast = \bar w_2\gamma^\mu w_1$.
> 3. Since $e$, $s$ and $t$ are real, renaming the dummy index to $\nu$,
>
> $$
> \mathcal M_s^\ast = e^2\,\frac{\bigl[\bar v(k')\gamma^\nu u(p')\bigr]\bigl[\bar u(p)\gamma_\nu v(k)\bigr]}{s} , \qquad \mathcal M_t^\ast = -e^2\,\frac{\bigl[\bar u(p)\gamma^\nu u(p')\bigr]\bigl[\bar v(k')\gamma_\nu v(k)\bigr]}{t} .
> $$
>
> *Equivalently,* item 2 is [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-1|Theorem §C8a.7.1]] for any pair of spinors, and [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-7|Theorem §C8a.7.7]], part 1, with $\Gamma = \gamma^\mu$.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell momenta, $\theta \neq 0$; item 2 for c-number spinors, with no field equation used.
>
> *Source: PHY 513, Problem Set 12, Problem 2(b), opening and paragraph "Conjugates" (the user's solution)*

^thm-c8a-20-1

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(b))
> **Step 1** (the conjugate of a bilinear). Using $(\gamma^0)^\dagger = \gamma^0$ and $(\gamma^\mu)^\dagger\gamma^0 = \gamma^0\gamma^\mu$ ([[§C5a.6 The Dirac Conjugate and the Bilinears#^thm-c5a-6-4|Theorem §C5a.6.4]]),
>
> $$
> \bigl(\bar w_1\gamma^\mu w_2\bigr)^\ast = \bigl(w_1^\dagger\gamma^0\gamma^\mu w_2\bigr)^\dagger = w_2^\dagger(\gamma^\mu)^\dagger\gamma^0\,w_1 = w_2^\dagger\gamma^0\gamma^\mu\,w_1 = \bar w_2\gamma^\mu w_1 .
> $$
>
> The first step uses that the bilinear is a number, so its complex conjugate is its Hermitian conjugate.
>
> **Step 2** (apply to each bracket). In $\mathcal M_s$ the brackets $\bar u(p')\gamma^\mu v(k')$ and $\bar v(k)\gamma_\mu u(p)$ become $\bar v(k')\gamma^\mu u(p')$ and $\bar u(p)\gamma_\mu v(k)$; in $\mathcal M_t$ the brackets $\bar u(p')\gamma^\mu u(p)$ and $\bar v(k)\gamma_\mu v(k')$ become $\bar u(p)\gamma^\mu u(p')$ and $\bar v(k')\gamma_\mu v(k)$. The summed index is renamed $\nu$, so that it is not confused with the $\mu$ of $\mathcal M$ when the two are multiplied.
>
> **What the derivation shows.**
> - Conjugation reverses each bilinear and leaves the pairing of the spinors as it is: $\mathcal M_s^\ast$ still pairs $(k', p')$ and $(p, k)$, $\mathcal M_t^\ast$ still pairs $(p, p')$ and $(k', k)$.

^der-c8a-20-1

*Uses:* [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-5|Theorem §C8a.19.5]], [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-1|Theorem §C8a.19.1]], [[§C5a.6 The Dirac Conjugate and the Bilinears#^thm-c5a-6-4|Theorem §C5a.6.4]]

## The two squares

> [!theorem] Theorem §C8a.20.2: The s-Channel Diagram Squared
> Summed over the spins of all four particles,
>
> $$
> \sum_{\rm spins}|\mathcal M_s|^2 = \frac{e^4}{s^2}\,\operatorname{tr}\bigl[\gamma_\nu(\slashed k - m)\gamma_\mu(\slashed p + m)\bigr]\;\operatorname{tr}\bigl[\gamma^\mu(\slashed k' - m)\gamma^\nu(\slashed p' + m)\bigr] ,
> $$
>
> $$
> \sum_{\rm spins}|\mathcal M_s|^2 = \frac{32e^4}{s^2}\Bigl[(p\cdot p')(k\cdot k') + (p\cdot k')(k\cdot p') + m^2(p\cdot k) + m^2(p'\cdot k') + 2m^4\Bigr] .
> $$
>
> 1. The two traces are $4\bigl[k_\mu p_\nu + k_\nu p_\mu - g_{\mu\nu}(k\cdot p + m^2)\bigr]$ and $4\bigl[k'^\mu p'^\nu + k'^\nu p'^\mu - g^{\mu\nu}(k'\cdot p' + m^2)\bigr]$.
> 2. In the contraction the terms $(k\cdot p)(k'\cdot p')$ cancel, $-2 - 2 + 4 = 0$.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell momenta of mass $m$, any frame; the $s$-channel diagram alone.
>
> *Source: PHY 513, Problem Set 12, Problem 2(b), paragraph "The $s$-channel squared" (the user's solution) · numerical check against the explicit sum over the sixteen spin combinations: `qft-C/tools/hw12/verify.py`*

^thm-c8a-20-2

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(b))
> **Step 1** (reorder the bilinears). Each bilinear is a number, so the bilinears can be reordered freely. Summing over the spins of all four particles,
>
> $$
> \begin{aligned}
> \sum_{\rm spins}|\mathcal M_s|^2 &= \frac{e^4}{s^2}\sum_{\rm spins}\bigl[\bar u(p')\gamma^\mu v(k')\bigr]\bigl[\bar v(k)\gamma_\mu u(p)\bigr]\bigl[\bar v(k')\gamma^\nu u(p')\bigr]\bigl[\bar u(p)\gamma_\nu v(k)\bigr] \\
> &= \frac{e^4}{s^2}\sum_{\rm spins}\bigl[\bar u(p)\gamma_\nu\,v(k)\bigr]\bigl[\bar v(k)\,\gamma_\mu u(p)\bigr]\bigl[\bar u(p')\gamma^\mu\,v(k')\bigr]\bigl[\bar v(k')\,\gamma^\nu u(p')\bigr] .
> \end{aligned}
> $$
>
> **Step 2** (the spin sums of the positrons). The spinors $v(k)\bar v(k)$ and $v(k')\bar v(k')$ are now adjacent, and the completeness relations $\sum_sv^s(k)\bar v^s(k) = \slashed k - m$ and $\sum_sv^s(k')\bar v^s(k') = \slashed k' - m$ ([[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-8|Theorem §C5a.12.8]]) give
>
> $$
> \sum_{\rm spins}|\mathcal M_s|^2 = \frac{e^4}{s^2}\sum_{\text{spins of }p,\,p'}\bigl[\bar u(p)\,\gamma_\nu(\slashed k - m)\gamma_\mu\,u(p)\bigr]\bigl[\bar u(p')\,\gamma^\mu(\slashed k' - m)\gamma^\nu\,u(p')\bigr] .
> $$
>
> **Step 3** (the trace identity). For a $4\times4$ matrix $M$, with spinor indices $a, b$,
>
> $$
> \bar u(p)\,M\,u(p) = \sum_{a, b}\bar u_a(p)\,M_{ab}\,u_b(p) = \sum_{a, b}M_{ab}\,\bigl(u(p)\bar u(p)\bigr)_{ba} = \operatorname{tr}\bigl[M\,u(p)\bar u(p)\bigr] ,
> $$
>
> so with $\sum_su^s(p)\bar u^s(p) = \slashed p + m$ ([[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]]),
>
> $$
> \sum_s\bar u^s(p)\,M\,u^s(p) = \operatorname{tr}\bigl[M\,(\slashed p + m)\bigr] .
> $$
>
> **Step 4** (two traces). Applying this to both brackets gives the first display of the statement.
>
> **Step 5** (linearity). By linearity of the trace,
>
> $$
> \begin{aligned}
> \operatorname{tr}\bigl[\gamma_\nu(\slashed k - m)\gamma_\mu(\slashed p + m)\bigr] &= \operatorname{tr}\bigl[\gamma_\nu\slashed k\gamma_\mu\slashed p\bigr] + m\,\operatorname{tr}\bigl[\gamma_\nu\slashed k\gamma_\mu\bigr] - m\,\operatorname{tr}\bigl[\gamma_\nu\gamma_\mu\slashed p\bigr] - m^2\,\operatorname{tr}\bigl[\gamma_\nu\gamma_\mu\bigr] , \\
> \operatorname{tr}\bigl[\gamma^\mu(\slashed k' - m)\gamma^\nu(\slashed p' + m)\bigr] &= \operatorname{tr}\bigl[\gamma^\mu\slashed k'\gamma^\nu\slashed p'\bigr] + m\,\operatorname{tr}\bigl[\gamma^\mu\slashed k'\gamma^\nu\bigr] - m\,\operatorname{tr}\bigl[\gamma^\mu\gamma^\nu\slashed p'\bigr] - m^2\,\operatorname{tr}\bigl[\gamma^\mu\gamma^\nu\bigr] .
> \end{aligned}
> $$
>
> **Step 6** (the trace formulas). The trace of an odd number of $\gamma$ matrices vanishes, and
>
> $$
> \operatorname{tr}\bigl[\gamma^\alpha\gamma^\beta\bigr] = 4g^{\alpha\beta} , \qquad \operatorname{tr}\bigl[\gamma^\alpha\gamma^\beta\gamma^\gamma\gamma^\delta\bigr] = 4\bigl(g^{\alpha\beta}g^{\gamma\delta} - g^{\alpha\gamma}g^{\beta\delta} + g^{\alpha\delta}g^{\beta\gamma}\bigr)
> $$
>
> ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]]). The two terms with three $\gamma$ matrices therefore vanish.
>
> **Step 7** (the trace of four). Writing $\slashed k = \gamma^\rho k_\rho$ and $\slashed p = \gamma^\sigma p_\sigma$,
>
> $$
> \begin{aligned}
> \operatorname{tr}\bigl[\gamma_\nu\slashed k\gamma_\mu\slashed p\bigr] &= k_\rho\,p_\sigma\,\operatorname{tr}\bigl[\gamma_\nu\gamma^\rho\gamma_\mu\gamma^\sigma\bigr] = 4\,k_\rho\,p_\sigma\bigl(\delta_\nu^{\ \rho}\delta_\mu^{\ \sigma} - g_{\nu\mu}\,g^{\rho\sigma} + \delta_\nu^{\ \sigma}\delta_\mu^{\ \rho}\bigr) \\
> &= 4\bigl(k_\nu p_\mu - g_{\nu\mu}\,k\cdot p + p_\nu k_\mu\bigr) ,
> \end{aligned}
> $$
>
> and $\operatorname{tr}\bigl[\gamma_\nu\gamma_\mu\bigr] = 4g_{\nu\mu}$, so that
>
> $$
> \begin{aligned}
> \operatorname{tr}\bigl[\gamma_\nu(\slashed k - m)\gamma_\mu(\slashed p + m)\bigr] &= 4\bigl[k_\mu p_\nu + k_\nu p_\mu - g_{\mu\nu}\,(k\cdot p + m^2)\bigr] , \\
> \operatorname{tr}\bigl[\gamma^\mu(\slashed k' - m)\gamma^\nu(\slashed p' + m)\bigr] &= 4\bigl[k'^\mu p'^\nu + k'^\nu p'^\mu - g^{\mu\nu}\,(k'\cdot p' + m^2)\bigr] .
> \end{aligned}
> $$
>
> **Step 8** (contract). Contracting the two traces over $\mu$ and $\nu$, with $g_{\mu\nu}g^{\mu\nu} = 4$,
>
> $$
> \begin{aligned}
> \bigl(k_\mu p_\nu + k_\nu p_\mu\bigr)\bigl(k'^\mu p'^\nu + k'^\nu p'^\mu\bigr) &= 2\bigl[(k\cdot k')(p\cdot p') + (k\cdot p')(p\cdot k')\bigr] , \\
> -\bigl(k_\mu p_\nu + k_\nu p_\mu\bigr)\,g^{\mu\nu}\,(k'\cdot p' + m^2) &= -2\,(k\cdot p)(k'\cdot p' + m^2) , \\
> -g_{\mu\nu}\,(k\cdot p + m^2)\bigl(k'^\mu p'^\nu + k'^\nu p'^\mu\bigr) &= -2\,(k'\cdot p')(k\cdot p + m^2) , \\
> g_{\mu\nu}g^{\mu\nu}\,(k\cdot p + m^2)(k'\cdot p' + m^2) &= 4\,(k\cdot p + m^2)(k'\cdot p' + m^2) .
> \end{aligned}
> $$
>
> **Step 9** (add). In the sum the terms $(k\cdot p)(k'\cdot p')$ cancel, $-2 - 2 + 4 = 0$, and the $m^2$ terms combine to $2m^2(k\cdot p) + 2m^2(k'\cdot p')$; the term $4m^4$ remains. With the prefactor $4\cdot4$ of the two traces, $16\cdot2 = 32$: the second display of the statement.
>
> **What the derivation shows.**
> - The spinors of one vertex of the diagram, $(k, p)$ and $(k', p')$, close into one trace each: two cycles of two.
> - The mass enters each trace as $(-m)(+m) = -m^2$, from one antiparticle and one particle spin sum.
> - The same computation with a second species in the final state is [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]] ([[§C8a.20 Bhabha Scattering꞉ the Spin Average#^rem-c8a-20-1|Remark: The s-channel square is the annihilation result at equal masses]]).

^der-c8a-20-2

*Uses:* [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-1|Theorem §C8a.20.1]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-8|Theorem §C5a.12.8]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-3|P8, step 3]], [[P8 Unpolarized Cross Section from Diagrams#^p8-4|P8, step 4]]

> [!remark] Remark: The s-channel square is the annihilation result at equal masses
> (Written here; not part of the solution.) With the dictionary of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^cau-c8a-19-1|§C8a.19, Caution: The labels of this section and those of §C8a.6–§C8a.8]], $\frac14$ of [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-2|Theorem §C8a.20.2]] is [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]] with $m_\mu = m_e = m$: the terms $(p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k)$ there are $(p\cdot p')(k\cdot k') + (p\cdot k')(k\cdot p')$ here, the mass terms $m_e^2\,k\cdot k' + m_\mu^2\,p\cdot p'$ are $m^2(p'\cdot k') + m^2(p\cdot k)$, and $q^2 = s$. The annihilation diagram does not know whether the final pair is of the same species as the initial one. With $m = 0$ it is $\frac{2e^4}{s^2}(t^2 + u^2) = e^4(1 + \cos^2\theta)$, the angular dependence of [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-4|Theorem §C8a.8.4]] at high energy ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-4|Theorem §C8a.14.4]]).
>
> *Source: written here from [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]] and [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-4|Theorem §C8a.14.4]] (checked numerically: `qft-C/tools/hw12/verify.py`)*

^rem-c8a-20-1

> [!theorem] Theorem §C8a.20.3: The t-Channel Diagram Squared
> Summed over the spins of all four particles,
>
> $$
> \sum_{\rm spins}|\mathcal M_t|^2 = \frac{e^4}{t^2}\,\operatorname{tr}\bigl[\gamma^\mu(\slashed p + m)\gamma^\nu(\slashed p' + m)\bigr]\;\operatorname{tr}\bigl[\gamma_\mu(\slashed k' - m)\gamma_\nu(\slashed k - m)\bigr] ,
> $$
>
> $$
> \sum_{\rm spins}|\mathcal M_t|^2 = \frac{32e^4}{t^2}\Bigl[(p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k) - m^2(p\cdot p') - m^2(k\cdot k') + 2m^4\Bigr] .
> $$
>
> 1. The two traces are $4\bigl[p^\mu p'^\nu + p^\nu p'^\mu - g^{\mu\nu}(p\cdot p' - m^2)\bigr]$ and $4\bigl[k'_\mu k_\nu + k'_\nu k_\mu - g_{\mu\nu}(k\cdot k' - m^2)\bigr]$.
> 2. In the contraction the terms $(p\cdot p')(k\cdot k')$ cancel, $-2 - 2 + 4 = 0$.
>
> *Equivalently,* $\frac14$ of this is the spin average of electron–muon scattering with both masses ([[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-2|Theorem §C8a.24.2]]; Problem Set 13, Problem 2(a)) at $m_e = m_\mu = m$.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell momenta of the one mass $m$, any frame, $t \neq 0$; the $t$-channel diagram alone.
>
> *Source: PHY 513, Problem Set 12, Problem 2(b), paragraph "The $t$-channel squared" (the user's solution) · numerical check against the explicit sum over the sixteen spin combinations: `qft-C/tools/hw12/verify.py`*

^thm-c8a-20-3

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(b))
> **Step 1** (reorder the bilinears). In the same way, reordering the bilinears,
>
> $$
> \sum_{\rm spins}|\mathcal M_t|^2 = \frac{e^4}{t^2}\sum_{\rm spins}\bigl[\bar u(p')\gamma^\mu\,u(p)\bigr]\bigl[\bar u(p)\,\gamma^\nu u(p')\bigr]\bigl[\bar v(k)\gamma_\mu\,v(k')\bigr]\bigl[\bar v(k')\,\gamma_\nu v(k)\bigr] .
> $$
>
> **Step 2** (spin sums). The completeness relations for $u(p)\bar u(p)$ and $v(k')\bar v(k')$, and then the trace identity (Step 3 of [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^der-c8a-20-2|Derivation §C8a.20.2]]) with $\sum_su^s(p')\bar u^s(p') = \slashed p' + m$ and $\sum_sv^s(k)\bar v^s(k) = \slashed k - m$, give the first display of the statement.
>
> **Step 3** (the traces). The terms with three $\gamma$ matrices vanish, and the $m^2$ terms come with $(+m)(+m) = (-m)(-m) = m^2$. With $\slashed p = \gamma^\rho p_\rho$, $\slashed p' = \gamma^\sigma p'_\sigma$, and likewise for $\slashed k'$, $\slashed k$,
>
> $$
> \begin{aligned}
> \operatorname{tr}\bigl[\gamma^\mu(\slashed p + m)\gamma^\nu(\slashed p' + m)\bigr] &= 4\bigl[p^\mu p'^\nu + p^\nu p'^\mu - g^{\mu\nu}(p\cdot p' - m^2)\bigr] , \\
> \operatorname{tr}\bigl[\gamma_\mu(\slashed k' - m)\gamma_\nu(\slashed k - m)\bigr] &= 4\bigl[k'_\mu k_\nu + k'_\nu k_\mu - g_{\mu\nu}(k\cdot k' - m^2)\bigr] .
> \end{aligned}
> $$
>
> **Step 4** (contract). Contracting over $\mu$ and $\nu$,
>
> $$
> \begin{aligned}
> \bigl(p^\mu p'^\nu + p^\nu p'^\mu\bigr)\bigl(k'_\mu k_\nu + k'_\nu k_\mu\bigr) &= 2\bigl[(p\cdot k')(p'\cdot k) + (p\cdot k)(p'\cdot k')\bigr] , \\
> -g^{\mu\nu}(p\cdot p' - m^2)\bigl(k'_\mu k_\nu + k'_\nu k_\mu\bigr) &= -2\,(k\cdot k')(p\cdot p' - m^2) , \\
> -\bigl(p^\mu p'^\nu + p^\nu p'^\mu\bigr)\,g_{\mu\nu}(k\cdot k' - m^2) &= -2\,(p\cdot p')(k\cdot k' - m^2) , \\
> g^{\mu\nu}g_{\mu\nu}\,(p\cdot p' - m^2)(k\cdot k' - m^2) &= 4\,(p\cdot p' - m^2)(k\cdot k' - m^2) .
> \end{aligned}
> $$
>
> **Step 5** (add). The terms $(p\cdot p')(k\cdot k')$ cancel, $-2 - 2 + 4 = 0$, and the $m^2$ terms combine to $-2m^2(p\cdot p') - 2m^2(k\cdot k')$; the term $4m^4$ remains. With the prefactor $16$: the second display of the statement.
>
> **What the derivation shows.**
> - Here each trace belongs to one fermion line of the diagram: the electron line $(p, p')$ and the positron line $(k, k')$.
> - The mass terms have the sign opposite to those of [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-2|Theorem §C8a.20.2]], because each trace now contains two spin sums of the same kind.

^der-c8a-20-3

*Uses:* [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-1|Theorem §C8a.20.1]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-2|Theorem §C8a.20.2]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-8|Theorem §C5a.12.8]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]]

## The interference term

> [!theorem] Lemma §C8a.20.4: The Eight Index Traces of the Interference Term
> With the indices $\mu$ and $\nu$ each summed, and $\alpha$, $\beta$, $\rho$, $\sigma$ free:
> 1. $\operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\rho\gamma^\nu\gamma^\sigma\bigr] = -32\,g^{\alpha\rho}g^{\beta\sigma}$;
> 2. $\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma_\mu\gamma^\rho\gamma^\nu\gamma^\sigma\bigr] = 16\,g^{\rho\sigma}$;
> 3. $\operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\nu\bigr] = 16\,g^{\alpha\beta}$;
> 4. $\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\nu\gamma^\sigma\bigr] = 16\,g^{\beta\sigma}$;
> 5. $\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\rho\gamma^\nu\bigr] = 16\,g^{\rho\beta}$;
> 6. $\operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma_\mu\gamma^\nu\gamma^\sigma\bigr] = 16\,g^{\alpha\sigma}$;
> 7. $\operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma_\mu\gamma^\rho\gamma^\nu\bigr] = 16\,g^{\rho\alpha}$;
> 8. $\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma_\mu\gamma^\nu\bigr] = -32$.
>
> **Technique.** The repeated indices are removed with the contraction identities of Problem Set 5, Problem 2 ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-2|Theorem §C5a.13.2]]),
>
> $$
> \gamma^\mu\gamma_\mu = 4 , \qquad \gamma^\mu\gamma^a\gamma_\mu = -2\gamma^a , \qquad \gamma^\mu\gamma^a\gamma^b\gamma_\mu = 4g^{ab} , \qquad \gamma^\mu\gamma^a\gamma^b\gamma^c\gamma_\mu = -2\gamma^c\gamma^b\gamma^a ,
> $$
>
> applied first to the $\mu$ pair and then to the $\nu$ pair, followed by $\operatorname{tr}[\gamma^a\gamma^b] = 4g^{ab}$ and $\operatorname{tr}\mathbb 1 = 4$ ([[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]]). No trace of more than two $\gamma$ matrices has to be expanded.
>
> *Model:* the Clifford algebra of the $4\times4$ Dirac matrices; *applies:* four spacetime dimensions.
>
> *Source: PHY 513, Problem Set 12, Problem 2(b), paragraph "The interference term" (the list "Term by term"; the user's solution) · PHY 513, Problem Set 12, statement ("When evaluating the traces you will need the results of HW5 prob 2") · the eight values checked by brute-force summation over $\mu$, $\nu$: `qft-C/tools/hw12/verify.py`*

^lem-c8a-20-4

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(b))
> Term by term, the $\mu$ pair first:
>
> $$
> \begin{aligned}
> \operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\rho\gamma^\nu\gamma^\sigma\bigr] &= -2\,\operatorname{tr}\bigl[\gamma^\beta\gamma_\nu\gamma^\alpha\gamma^\rho\gamma^\nu\gamma^\sigma\bigr] = -8\,g^{\alpha\rho}\,\operatorname{tr}\bigl[\gamma^\beta\gamma^\sigma\bigr] = -32\,g^{\alpha\rho}g^{\beta\sigma} , \\
> \operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma_\mu\gamma^\rho\gamma^\nu\gamma^\sigma\bigr] &= -2\,\operatorname{tr}\bigl[\gamma_\nu\gamma^\rho\gamma^\nu\gamma^\sigma\bigr] = 4\,\operatorname{tr}\bigl[\gamma^\rho\gamma^\sigma\bigr] = 16\,g^{\rho\sigma} , \\
> \operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\nu\bigr] &= -2\,\operatorname{tr}\bigl[\gamma^\beta\gamma_\nu\gamma^\alpha\gamma^\nu\bigr] = 4\,\operatorname{tr}\bigl[\gamma^\beta\gamma^\alpha\bigr] = 16\,g^{\alpha\beta} , \\
> \operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\nu\gamma^\sigma\bigr] &= 4\,g_\nu^{\ \beta}\,\operatorname{tr}\bigl[\gamma^\nu\gamma^\sigma\bigr] = 16\,g^{\beta\sigma} , \\
> \operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\rho\gamma^\nu\bigr] &= 4\,g_\nu^{\ \beta}\,\operatorname{tr}\bigl[\gamma^\rho\gamma^\nu\bigr] = 16\,g^{\rho\beta} , \\
> \operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma_\mu\gamma^\nu\gamma^\sigma\bigr] &= 4\,g^\alpha_{\ \nu}\,\operatorname{tr}\bigl[\gamma^\nu\gamma^\sigma\bigr] = 16\,g^{\alpha\sigma} , \\
> \operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma_\mu\gamma^\rho\gamma^\nu\bigr] &= 4\,g^\alpha_{\ \nu}\,\operatorname{tr}\bigl[\gamma^\rho\gamma^\nu\bigr] = 16\,g^{\rho\alpha} , \\
> \operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma_\mu\gamma^\nu\bigr] &= -2\,\operatorname{tr}\bigl[\gamma_\nu\gamma^\nu\bigr] = -32 .
> \end{aligned}
> $$
>
> **What the derivation shows.**
> - Which identity applies is decided by how many $\gamma$ matrices stand between the two members of a pair: three in line 1 (the order is reversed, factor $-2$), one in lines 2, 3 and 8 (factor $-2$), two in lines 4–7 (factor $4$ and a metric).
> - In lines 1–3 the $\nu$ pair is then separated by two or by one matrix: $\gamma_\nu\gamma^\alpha\gamma^\rho\gamma^\nu = 4g^{\alpha\rho}$, $\gamma_\nu\gamma^\rho\gamma^\nu = -2\gamma^\rho$, $\gamma_\nu\gamma^\alpha\gamma^\nu = -2\gamma^\alpha$.

^der-c8a-20-4

*Uses:* [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-2|Theorem §C5a.13.2]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]]

> [!theorem] Theorem §C8a.20.5: The Interference Term Is One Trace of Eight γ's
> With $|\mathcal M|^2 = |\mathcal M_s|^2 + |\mathcal M_t|^2 + 2\,\operatorname{Re}\bigl(\mathcal M_s\mathcal M_t^\ast\bigr)$, summed over the spins of all four particles,
>
> $$
> \sum_{\rm spins}\mathcal M_s\mathcal M_t^\ast = -\frac{e^4}{st}\,\operatorname{tr}\bigl[\gamma^\mu(\slashed k' - m)\gamma_\nu(\slashed k - m)\gamma_\mu(\slashed p + m)\gamma^\nu(\slashed p' + m)\bigr] ,
> $$
>
> $$
> \sum_{\rm spins}\mathcal M_s\mathcal M_t^\ast = \frac{e^4}{st}\Bigl\{32\,(p\cdot k')(k\cdot p') - 16m^2\bigl[p\cdot p' + k\cdot k' - p\cdot k - p'\cdot k' - p\cdot k' - p'\cdot k\bigr] + 32m^4\Bigr\} .
> $$
>
> 1. **Technique.** The interference of two diagrams that join the spinors differently is *one* trace over a single chain: reordered so that each spinor stands next to its conjugate at the same momentum, the four bilinears form one chain from $\bar u(p')$ to $u(p')$, here with eight $\gamma$ matrices.
> 2. The trace is evaluated by removing the $\mu$ pair and then the $\nu$ pair with the contraction identities ([[§C8a.20 Bhabha Scattering꞉ the Spin Average#^lem-c8a-20-4|Lemma §C8a.20.4]]).
> 3. The result is real.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell momenta of mass $m$, any frame, $t \neq 0$.
>
> *Source: PHY 513, Problem Set 12, Problem 2(b), paragraph "The interference term" (the user's solution) · PHY 513, Problem Set 12, statement ("Then compute the interference terms from the two diagrams. This is a genuinely new computation") · numerical check against the explicit sum over the sixteen spin combinations: `qft-C/tools/hw12/verify.py`*

^thm-c8a-20-5

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(b))
> **Step 1** (the product). With [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-1|Theorem §C8a.20.1]],
>
> $$
> \mathcal M_s\mathcal M_t^\ast = -\frac{e^4}{st}\,\bigl[\bar u(p')\gamma^\mu v(k')\bigr]\bigl[\bar v(k)\gamma_\mu u(p)\bigr]\bigl[\bar u(p)\gamma^\nu u(p')\bigr]\bigl[\bar v(k')\gamma_\nu v(k)\bigr] .
> $$
>
> **Step 2** (one chain). Reordering the bilinears so that each spinor stands next to its conjugate at the same momentum,
>
> $$
> \mathcal M_s\mathcal M_t^\ast = -\frac{e^4}{st}\,\bigl[\bar u(p')\gamma^\mu\,v(k')\bigr]\bigl[\bar v(k')\,\gamma_\nu\,v(k)\bigr]\bigl[\bar v(k)\,\gamma_\mu\,u(p)\bigr]\bigl[\bar u(p)\,\gamma^\nu u(p')\bigr] ,
> $$
>
> which is a single chain from $\bar u(p')$ to $u(p')$.
>
> **Step 3** (spin sums). Summing over the spins with the completeness relations and the trace identity (Steps 2–3 of [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^der-c8a-20-2|Derivation §C8a.20.2]]) gives the first display of the statement.
>
> **Step 4** (linearity). Expanding by linearity, the trace contains four $\gamma$ matrices besides the slashed momenta, so only the terms with an even number of slashed momenta survive. The mass factors are $-m$, $-m$, $+m$, $+m$, so
>
> $$
> \begin{aligned}
> &\operatorname{tr}\bigl[\gamma^\mu(\slashed k' - m)\gamma_\nu(\slashed k - m)\gamma_\mu(\slashed p + m)\gamma^\nu(\slashed p' + m)\bigr] = \operatorname{tr}\bigl[\gamma^\mu\slashed k'\gamma_\nu\slashed k\gamma_\mu\slashed p\gamma^\nu\slashed p'\bigr] \\
> &\qquad + m^2\,\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma_\mu\slashed p\gamma^\nu\slashed p'\bigr] + m^2\,\operatorname{tr}\bigl[\gamma^\mu\slashed k'\gamma_\nu\slashed k\gamma_\mu\gamma^\nu\bigr] \\
> &\qquad - m^2\,\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\slashed k\gamma_\mu\gamma^\nu\slashed p'\bigr] - m^2\,\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\slashed k\gamma_\mu\slashed p\gamma^\nu\bigr] \\
> &\qquad - m^2\,\operatorname{tr}\bigl[\gamma^\mu\slashed k'\gamma_\nu\gamma_\mu\gamma^\nu\slashed p'\bigr] - m^2\,\operatorname{tr}\bigl[\gamma^\mu\slashed k'\gamma_\nu\gamma_\mu\slashed p\gamma^\nu\bigr] \\
> &\qquad + m^4\,\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma_\mu\gamma^\nu\bigr] .
> \end{aligned}
> $$
>
> **Step 5** (the momenta come out). With $\slashed k' = k'_\alpha\gamma^\alpha$, $\slashed k = k_\beta\gamma^\beta$, $\slashed p = p_\rho\gamma^\rho$, $\slashed p' = p'_\sigma\gamma^\sigma$, the momentum components come out of the traces:
>
> $$
> \begin{aligned}
> &\operatorname{tr}\bigl[\gamma^\mu(\slashed k' - m)\gamma_\nu(\slashed k - m)\gamma_\mu(\slashed p + m)\gamma^\nu(\slashed p' + m)\bigr] = k'_\alpha k_\beta p_\rho p'_\sigma\,\operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\rho\gamma^\nu\gamma^\sigma\bigr] \\
> &\qquad + m^2\,p_\rho p'_\sigma\,\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma_\mu\gamma^\rho\gamma^\nu\gamma^\sigma\bigr] + m^2\,k'_\alpha k_\beta\,\operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\nu\bigr] \\
> &\qquad - m^2\,k_\beta p'_\sigma\,\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\nu\gamma^\sigma\bigr] - m^2\,k_\beta p_\rho\,\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma^\beta\gamma_\mu\gamma^\rho\gamma^\nu\bigr] \\
> &\qquad - m^2\,k'_\alpha p'_\sigma\,\operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma_\mu\gamma^\nu\gamma^\sigma\bigr] - m^2\,k'_\alpha p_\rho\,\operatorname{tr}\bigl[\gamma^\mu\gamma^\alpha\gamma_\nu\gamma_\mu\gamma^\rho\gamma^\nu\bigr] \\
> &\qquad + m^4\,\operatorname{tr}\bigl[\gamma^\mu\gamma_\nu\gamma_\mu\gamma^\nu\bigr] .
> \end{aligned}
> $$
>
> **Step 6** (the eight traces). The repeated indices are removed with the contraction identities of Problem Set 5, Problem 2, applied first to the $\mu$ pair and then to the $\nu$ pair: the eight values of [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^lem-c8a-20-4|Lemma §C8a.20.4]], in the order of the eight terms.
>
> **Step 7** (contract with the momenta).
>
> $$
> \operatorname{tr}\bigl[\gamma^\mu(\slashed k' - m)\gamma_\nu(\slashed k - m)\gamma_\mu(\slashed p + m)\gamma^\nu(\slashed p' + m)\bigr] = -32\,(k'\cdot p)(k\cdot p') + 16m^2\bigl[p\cdot p' + k\cdot k' - k\cdot p' - k\cdot p - k'\cdot p' - k'\cdot p\bigr] - 32m^4 ,
> $$
>
> and therefore, with the factor $-\frac{e^4}{st}$, the second display of the statement.
>
> **What the derivation shows.**
> - ⚑ By-product: the pattern of cycles decides the number of traces. The product $\mathcal M_s\mathcal M_t^\ast$ visits the momenta in the order $p' \to k' \to k \to p \to p'$, one cycle through all four, so there is one trace and Casimir's trick in its two-trace form does not apply (the scope sentence of [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-7|Theorem §C8a.7.7]]).
> - Since the result is real, $\sum\mathcal M_t\mathcal M_s^\ast$ is the same number, and the interference term of the square is twice it.
> - Every term carries the factor $\frac{1}{st}$: one propagator from each diagram.

^der-c8a-20-5

*Uses:* [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-1|Theorem §C8a.20.1]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^lem-c8a-20-4|Lemma §C8a.20.4]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-2|Theorem §C8a.20.2]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-8|Theorem §C5a.12.8]], [[§C6d.5 Second Order#^thm-c6d-5-5|Theorem §C6d.5.5]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-3|P8, step 3]], [[P8 Unpolarized Cross Section from Diagrams#^p8-4|P8, step 4]]

## The result in Mandelstam variables

> [!theorem] Theorem §C8a.20.6: The Three Spin Sums in Mandelstam Variables
> With the scalar products of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-1|Theorem §C8a.19.1]]:
>
> $$
> \sum_{\rm spins}|\mathcal M_s|^2 = \frac{8e^4}{s^2}\Bigl[(t - 2m^2)^2 + (u - 2m^2)^2 + 4m^2s\Bigr] ,
> $$
>
> $$
> \sum_{\rm spins}|\mathcal M_t|^2 = \frac{8e^4}{t^2}\Bigl[(s - 2m^2)^2 + (u - 2m^2)^2 + 4m^2t\Bigr] ,
> $$
>
> $$
> \sum_{\rm spins}\mathcal M_s\mathcal M_t^\ast = \frac{8e^4}{st}\,(u - 2m^2)(u - 6m^2) .
> $$
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell momenta of the one mass $m$, $s + t + u = 4m^2$, $t \neq 0$.
>
> *Source: PHY 513, Problem Set 12, Problem 2(b), paragraph "Mandelstam variables" (the user's solution) · numerical check: `qft-C/tools/hw12/verify.py`*

^thm-c8a-20-6

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(b))
> **Step 1** (the $s$-channel). With the dot products in terms of $s$, $t$, $u$,
>
> $$
> (p\cdot p')(k\cdot k') + (p\cdot k')(k\cdot p') + m^2(p\cdot k) + m^2(p'\cdot k') + 2m^4 = \tfrac14\bigl[(t - 2m^2)^2 + (u - 2m^2)^2\bigr] + m^2(s - 2m^2) + 2m^4 ,
> $$
>
> and $m^2(s - 2m^2) + 2m^4 = m^2s$; times $\frac{32e^4}{s^2}$ this is the first line.
>
> **Step 2** (the $t$-channel).
>
> $$
> (p\cdot k)(p'\cdot k') + (p\cdot k')(p'\cdot k) - m^2(p\cdot p') - m^2(k\cdot k') + 2m^4 = \tfrac14\bigl[(s - 2m^2)^2 + (u - 2m^2)^2\bigr] - m^2(2m^2 - t) + 2m^4 ,
> $$
>
> and $-m^2(2m^2 - t) + 2m^4 = m^2t$; times $\frac{32e^4}{t^2}$ this is the second line.
>
> **Step 3** (the interference term). $32\,(p\cdot k')(k\cdot p') = 8(u - 2m^2)^2$, and with $s + t = 4m^2 - u$,
>
> $$
> p\cdot p' + k\cdot k' - p\cdot k - p'\cdot k' - p\cdot k' - p'\cdot k = (2m^2 - t) - (s - 2m^2) - (2m^2 - u) = 2(u - m^2) ,
> $$
>
> so the bracket is $8(u - 2m^2)^2 - 32m^2(u - m^2) + 32m^4 = 8(u - 2m^2)(u - 6m^2)$: the third line.
>
> **What the derivation shows.**
> - The interference term depends on $u$ only, apart from the factor $\frac{1}{st}$.

^der-c8a-20-6

*Uses:* [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-2|Theorem §C8a.20.2]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-3|Theorem §C8a.20.3]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-5|Theorem §C8a.20.5]], [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-1|Theorem §C8a.19.1]]

> [!theorem] Theorem §C8a.20.7: The Spin-Averaged Squared Amplitude of Bhabha Scattering
> For $e^-(p)\,e^+(k) \to e^-(p')\,e^+(k')$ at order $e^2$, averaged over the four initial spin states and summed over the final ones,
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 = 2e^4\biggl[\frac{t^2 + u^2 + 8m^2s - 8m^4}{s^2} + \frac{s^2 + u^2 + 8m^2t - 8m^4}{t^2} + \frac{2\,(u^2 - 8m^2u + 12m^4)}{st}\biggr] .
> $$
>
> 1. The first term is the $s$-channel diagram squared, the second the $t$-channel diagram squared, the third the interference term.
> 2. The interference term is real, so $\frac14\sum|\mathcal M|^2 = \frac14\bigl[\sum|\mathcal M_s|^2 + \sum|\mathcal M_t|^2 + 2\sum\mathcal M_s\mathcal M_t^\ast\bigr]$.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, unpolarized, on-shell momenta of the one mass $m$, any frame, $t \neq 0$.
>
> *Source: PHY 513, Problem Set 12, Problem 2(b), paragraph "Assembly" and the boxed result (the user's solution) · numerical check against the explicit sum over the sixteen spin combinations of $|\mathcal M_s + \mathcal M_t|^2$, for several masses, energies and angles: `qft-C/tools/hw12/verify.py`*

^thm-c8a-20-7

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(b))
> **Step 1** (expand the numerators). Expanding with $t + u = 4m^2 - s$ and $s + u = 4m^2 - t$,
>
> $$
> \begin{aligned}
> (t - 2m^2)^2 + (u - 2m^2)^2 + 4m^2s &= t^2 + u^2 - 4m^2(t + u) + 8m^4 + 4m^2s = t^2 + u^2 + 8m^2s - 8m^4 , \\
> (s - 2m^2)^2 + (u - 2m^2)^2 + 4m^2t &= s^2 + u^2 - 4m^2(s + u) + 8m^4 + 4m^2t = s^2 + u^2 + 8m^2t - 8m^4 , \\
> (u - 2m^2)(u - 6m^2) &= u^2 - 8m^2u + 12m^4 .
> \end{aligned}
> $$
>
> **Step 2** (assemble). The interference term is real, so averaging over the four initial spin states and summing over the final ones,
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 = \frac14\Bigl[\sum_{\rm spins}|\mathcal M_s|^2 + \sum_{\rm spins}|\mathcal M_t|^2 + 2\sum_{\rm spins}\mathcal M_s\mathcal M_t^\ast\Bigr] ,
> $$
>
> and $\frac14\cdot8 = 2$ with [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-6|Theorem §C8a.20.6]]: the statement.
>
> **What the derivation shows.**
> - ⚑ By-product: the sign of the third term is the relative sign of the two diagrams ([[§C6d.5 Second Order#^thm-c6d-5-5|Theorem §C6d.5.5]]): with a relative plus sign it would be $-\frac{2(u^2 - 8m^2u + 12m^4)}{st}$.
> - The three terms have the denominators $s^2$, $t^2$ and $st$: only the second and the third can become large, as $t \to 0$ ([[§C8a.21 Bhabha Scattering꞉ the Cross Section#^rem-c8a-21-1|§C8a.21, Remark: Why the cross section diverges in the forward direction]]).

^der-c8a-20-7

*Uses:* [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-6|Theorem §C8a.20.6]], [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-1|Theorem §C8a.19.1]], [[§C8a.7 The Spin-Averaged Squared Amplitude#^def-c8a-7-1|Def. §C8a.7.1]]

> [!remark]- Connections
> - The amplitude that is squared here, and the origin of its relative sign — [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-5|Theorem §C8a.19.5]], [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-4|Theorem §C8a.19.4]]; the sign of the interference term follows from it — [[§C6d.5 Second Order#^thm-c6d-5-5|Theorem §C6d.5.5]].
> - The spin sum of one diagram as a product of traces, one for each fermion line; the interference of diagrams that join the spinors differently is outside that rule and is one trace — [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-3|Theorem §C8a.7.3]], [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-7|Theorem §C8a.7.7]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-5|Theorem §C8a.20.5]].
> - The annihilation diagram alone: the same square with two masses — [[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-6|Theorem §C8a.7.6]].
> - Another amplitude with two diagrams and interference traces of eight $\gamma$'s, there with a fermion propagator — [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-6|Theorem §C8a.16.6]], [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-7|Theorem §C8a.16.7]].
> - The trace and contraction identities (Problem Set 5, Problem 2) — [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-2|Theorem §C5a.13.2]], [[§C5a.13 Gamma-Matrix Technology#^thm-c5a-13-3|Theorem §C5a.13.3]].
> - The scalar products in $s$, $t$, $u$ (Problem Set 11, Problem 3) — [[§C8a.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c8a-15-1|Theorem §C8a.15.1]], [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-1|Theorem §C8a.19.1]].
> - Forward: the cross section, the massless limit with its three pieces, and the forward divergence — [[§C8a.21 Bhabha Scattering꞉ the Cross Section#^thm-c8a-21-3|Theorem §C8a.21.3]], [[§C8a.21 Bhabha Scattering꞉ the Cross Section#^thm-c8a-21-4|Corollary §C8a.21.4]], [[§C8a.21 Bhabha Scattering꞉ the Cross Section#^rem-c8a-21-1|§C8a.21, Remark: Why the cross section diverges in the forward direction]].
> - The procedure, with the step for several diagrams — [[P8 Unpolarized Cross Section from Diagrams|P8]].
