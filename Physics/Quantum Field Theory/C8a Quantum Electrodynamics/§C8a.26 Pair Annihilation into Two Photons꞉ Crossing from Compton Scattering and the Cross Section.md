---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.26
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude|§C8a.25]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.27★ Derivative Couplings and Scalar QED|§C8a.27★]] →

*Sources: PHY 513, Problem Set 13 ("More QED Processes", due 11 Dec 2026), Problem 3(c)–(d) (statement, Larsen; the user's solution, 2026-12-07) · Peskin & Schroeder, An Introduction to Quantum Field Theory, §5.5, eqs. (5.83)–(5.87), pp. 161–162, and "Pair Annihilation into Photons", eqs. (5.105)–(5.108), Fig. 5.7, pp. 168–169 (page images checked) · Yu Zhao-Huan, 量子场论讲义, §8.6.2, eqs. (8.350)–(8.383); §8.6.4, eqs. (8.461)–(8.468), Fig. 8.16–8.17 (page images of the current build checked) · the homes cited in each box.*

How can the square of the annihilation amplitude be found without evaluating a trace? The amplitude of $e^-e^+ \to \gamma\gamma$ ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-6|Theorem §C8a.25.6]]) has the same matrix structure as the Compton amplitude, whose spin- and polarization-averaged square Lecture 22 computed with four traces of eight $\gamma$ matrices ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-7|Theorem §C8a.16.7]]). The two processes are related by crossing ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^pr-c8a-14-1|Principle §C8a.14.1]]). This section follows PHY 513, Problem Set 13, Problem 3(c)–(d), as the user solved it: the Compton result quoted from class ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-1|Theorem §C8a.26.1]]), the two squares as traces ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-2|Theorem §C8a.26.2]]), the crossing substitution and its sign ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]]), the massless result $2e^4(u/t + t/u)$ ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-5|Theorem §C8a.26.5]]), the cross section ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-8|Theorem §C8a.26.8]], [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-9|Theorem §C8a.26.9]]) and the counting of the two identical photons ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-10|Theorem §C8a.26.10]]). Written here: the sign rule of the crossing as its own statement ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-4|Theorem §C8a.26.4]]), the Compton result in Mandelstam variables ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-6|Corollary §C8a.26.6]]) and the annihilation result with the electron mass kept (★ [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-7|Theorem §C8a.26.7]]).

**The mathematical picture.** The averaged square of the Compton amplitude is a function $F_{\rm C}$ of two invariants, the two that sit in the propagators ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-8|Theorem §C8a.16.8]]). Crossing evaluates the same function at other values of its arguments: momenta of crossed legs enter with the opposite sign, and each crossed fermion multiplies a spin-summed square by $-1$ ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-3|Theorem §C8a.14.3]]). In Mandelstam variables the substitution is a permutation, here $s \leftrightarrow t$ at fixed $u$. The result is symmetric under $t \leftrightarrow u$, the exchange of the two identical photons ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-7|Theorem §C8a.25.7]]); in the centre-of-mass frame this is the reflection $\theta \to \pi - \theta$.

**Setup.** [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]], QED with the electron field; order $e^2$ in the amplitude, the lowest order of both processes; unpolarized beams, spins and polarizations of the final state not observed ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^def-c8a-16-1|Def. §C8a.16.1]]). The trace forms and the crossing ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-2|Theorem §C8a.26.2]], [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]]) hold with the electron mass $m$ kept; the result and the cross section of the problem set are at $m = 0$; ★ [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-7|Theorem §C8a.26.7]] keeps the mass.

*Conventions* ([[Larsen PHY 513]]): pair annihilation as in [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude|§C8a.25]], $e^-(p)\,e^+(k) \to \gamma(p')\,\gamma(k')$ with $s = (p + k)^2$, $t = (p - p')^2$, $u = (p - k')^2$; Compton scattering in the solution's capitals, $e^-(P)\,\gamma(K) \to e^-(P')\,\gamma(K')$; $\frac14\sum_{\rm spins,\,pols}$ as in [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^def-c8a-16-1|Def. §C8a.16.1]]; $\theta$ the angle between $\vec p$ (the electron) and $\vec p\,'$ (one photon) in the centre-of-mass frame; $\alpha = e^2/4\pi$; in ★ [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-7|Theorem §C8a.26.7]], $\beta = \sqrt{1 - 4m^2/s}$ is the velocity of the electron in the centre-of-mass frame.

> [!caution] Caution: The photon indices of the solution's Compton amplitude and those of the class
> The solution writes the Compton amplitude as $\mathcal M_{\rm C} = -e^2\,\epsilon_\mu(K)\,\epsilon^\ast_\nu(K')\,\bar u(P')\,\Gamma_{\rm C}^{\nu\mu}\,u(P)$: the index $\mu$ belongs to the incoming photon and $\nu$ to the outgoing one. The class's notation (Lecture 22, [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]]) gives the incoming photon the index $\nu$ and the outgoing one $\mu$, and writes lower-case momenta:
>
> $$
> (\mu,\ \nu)_{\rm solution} = (\nu,\ \mu)_{\rm class} , \qquad (P,\ K,\ P',\ K')_{\rm solution} = (p,\ k,\ p',\ k')_{\rm class} .
> $$
>
> With this dictionary $\Gamma_{\rm C}^{\nu\mu}$ of the solution is $\Gamma^{\mu\nu}$ of [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]], the same matrix. The choice was made so that after crossing the indices are those of [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-6|Theorem §C8a.25.6]]: $\mu$ with $p'$, $\nu$ with $k'$. Nothing depends on the names once the indices are contracted. The boxes that come from the solution keep its notation; [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-6|Corollary §C8a.26.6]] uses the class's.
>
> *Source: PHY 513, Problem Set 13, Problem 3(c), paragraph "Compton squared" (the user's solution) against PHY 513 Lecture 22, slides 6 and 18 ([[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]]) · written here; recorded in `qft-C/ERRATA.md`*

^cau-c8a-26-1

## (c) The spin average by crossing

> [!theorem] Theorem §C8a.26.1: The Compton Result Quoted from Class
> For Compton scattering $e^-(P)\,\gamma(K) \to e^-(P')\,\gamma(K')$ the result from class (Lecture 22) is
>
> $$
> \frac14\sum_{\rm spins,\,pols}|\mathcal M_{\rm C}|^2 = 2e^4\biggl[\frac{P\cdot K'}{P\cdot K} + \frac{P\cdot K}{P\cdot K'} + 2m^2\Bigl(\frac{1}{P\cdot K} - \frac{1}{P\cdot K'}\Bigr) + m^4\Bigl(\frac{1}{P\cdot K} - \frac{1}{P\cdot K'}\Bigr)^2\biggr] ,
> $$
>
> which for $m = 0$ reduces to
>
> $$
> \frac14\sum_{\rm spins,\,pols}|\mathcal M_{\rm C}|^2 = 2e^4\biggl[\frac{P\cdot K'}{P\cdot K} + \frac{P\cdot K}{P\cdot K'}\biggr] .
> $$
>
> *Proof:* [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-7|Theorem §C8a.16.7]] (PS (5.87)) with $(P, K, P', K') = (p, k, p', k')$ of the class.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, unpolarized electrons and photons, on-shell momenta; the first form for $m > 0$, the second its value at $m = 0$.
>
> *Source: PHY 513, Problem Set 13, Problem 3(c) (statement: "this process is related by crossing to a process analyzed in class. You are free to use the result computed in that context"; the user's solution, paragraph "Compton result") · PHY 513 Lecture 22 · PS §5.5, eq. (5.87)*

^thm-c8a-26-1

> [!theorem] Theorem §C8a.26.2: The Squares of the Annihilation and the Compton Amplitude as Traces
> With $\epsilon \to 0$ in the propagators, the amplitude of [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-6|Theorem §C8a.25.6]] is
>
> $$
> \mathcal M = -e^2\,\epsilon^\ast_\mu(p')\,\epsilon^\ast_\nu(k')\;\bar v(k)\,\Gamma^{\nu\mu}\,u(p) , \qquad \Gamma^{\nu\mu} = \frac{\gamma^\nu(\slashed p - \slashed p' + m)\gamma^\mu}{t - m^2} + \frac{\gamma^\mu(\slashed p - \slashed k' + m)\gamma^\nu}{u - m^2} ,
> $$
>
> and the Compton amplitude has the same structure,
>
> $$
> \mathcal M_{\rm C} = -e^2\,\epsilon_\mu(K)\,\epsilon^\ast_\nu(K')\;\bar u(P')\,\Gamma_{\rm C}^{\nu\mu}\,u(P) , \qquad \Gamma_{\rm C}^{\nu\mu} = \frac{\gamma^\nu(\slashed P + \slashed K + m)\gamma^\mu}{(P + K)^2 - m^2} + \frac{\gamma^\mu(\slashed P - \slashed K' + m)\gamma^\nu}{(P - K')^2 - m^2} .
> $$
>
> Summed over all spins and polarizations,
>
> $$
> \sum_{\rm spins,\,pols}|\mathcal M|^2 = e^4\operatorname{tr}\Bigl[(\slashed k - m)\,\Gamma^{\nu\mu}\,(\slashed p + m)\,\bar\Gamma_{\mu\nu}\Bigr] , \qquad \sum_{\rm spins,\,pols}|\mathcal M_{\rm C}|^2 = e^4\operatorname{tr}\Bigl[(\slashed P' + m)\,\Gamma_{\rm C}^{\nu\mu}\,(\slashed P + m)\,\bar\Gamma_{{\rm C}\,\mu\nu}\Bigr] ,
> $$
>
> where $\bar\Gamma_{\mu\nu}$ is $\Gamma$ with the order of the $\gamma$'s reversed.
> 1. The photon polarizations are summed with $\sum\epsilon_\mu\epsilon^\ast_\rho \to -g_{\mu\rho}$, the same for $\epsilon$ and $\epsilon^\ast$, for each of the two photons; the two factors $-1$ multiply to $+1$.
> 2. The fermion spins are summed with $\sum u\bar u = \slashed p + m$ ([[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]]) and $\sum v\bar v = \slashed k - m$ ([[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-8|Theorem §C5a.12.8]]); for Compton scattering $\sum u(P')\bar u(P') = \slashed P' + m$.
> 3. The two traces differ in their first factor only, $\slashed k - m$ against $\slashed P' + m$, and in the arguments of $\Gamma$.
>
> *Equivalently,* the Compton trace is [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-6|Theorem §C8a.16.6]], item 2, in the notation of the solution ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^cau-c8a-26-1|Caution: The photon indices of the solution's Compton amplitude and those of the class]]); there $\bar\Gamma \equiv \gamma^0\Gamma^\dagger\gamma^0$, which reverses the order of the $\gamma$ matrices ([[§C8a.7 The Spin-Averaged Squared Amplitude#^thm-c8a-7-7|Theorem §C8a.7.7]], part 1). In the index convention of [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-6|Theorem §C8a.16.6]], where the bar keeps the index slots, the solution's $\bar\Gamma_{\mu\nu}$ is $\bar\Gamma_{\nu\mu}$: the solution names the reversed product by the order in which its indices appear. The two readings differ numerically; the solution's pairing is the right contraction (checked against the explicit sum, `qft-C/tools/hw13/verify.py`, "3(c) trace form").
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, on-shell momenta, the mass kept; the replacement of each polarization sum by $-g$ uses the Ward identity for that photon ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-3|Theorem §C8a.17.3]], item 2), which holds for both photons of the annihilation amplitude ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-8|Theorem §C8a.25.8]]) and of the Compton amplitude ([[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-5|Theorem §C8a.17.5]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-6|Theorem §C8a.17.6]]).
>
> *Source: PHY 513, Problem Set 13, Problem 3(c), paragraphs "Our process squared" and "Compton squared" (the user's solution) · the links for the polarization sums written here · the annihilation trace checked against the explicit sum over spins and transverse polarizations: `qft-C/tools/hw13/verify.py`*

^thm-c8a-26-2

> [!theorem] Theorem §C8a.26.3: Crossing Compton Scattering into Pair Annihilation
> Moving Compton's incoming photon to the final state and its outgoing electron to the initial state, each with its momentum reversed, is the substitution
>
> $$
> P = p , \qquad K = -p' , \qquad P' = -k , \qquad K' = k' .
> $$
>
> 1. It gives $\slashed P + \slashed K = \slashed p - \slashed p'$, $(P + K)^2 = t$, $\slashed P - \slashed K' = \slashed p - \slashed k'$, $(P - K')^2 = u$, so $\Gamma_{\rm C} \to \Gamma$ exactly: the Compton diagram in which the incoming photon is absorbed first becomes the $t$-channel diagram, the other the $u$-channel diagram.
> 2. The only change is in the first factor of the trace, $\slashed P' + m \to -\slashed k + m = -(\slashed k - m)$.
> 3. Hence
>
> $$
> \sum_{\rm spins,\,pols}|\mathcal M|^2 = -\sum_{\rm spins,\,pols}|\mathcal M_{\rm C}|^2\,\bigg|_{P = p,\;K = -p',\;P' = -k,\;K' = k'} .
> $$
>
> 4. Both processes average over $2\times2$ initial states, so the same relation holds for $\frac14\sum$.
>
> *Equivalently,* PS's replacements $p \to p_1$, $p' \to -p_2$, $k \to -k_1$, $k' \to k_2$ and Yu's (8.461), in their labels ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^cau-c8a-25-1|§C8a.25, Caution: The labels of this section and the names of its two diagrams]]).
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, the spin- and polarization-summed squares, the mass kept; an identity between functions of the four momenta: the arguments $K = -p'$ and $P' = -k$ have negative energy and are not momenta of a physical Compton event ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^pr-c8a-14-2|Principle §C8a.14.2]]).
>
> *Source: PHY 513, Problem Set 13, Problem 3(c), paragraph "Crossing" (the user's solution) · PS §5.5, p. 168 ("This process is related to Compton scattering by crossing symmetry; we can obtain the correct amplitude from the Compton amplitude by making the replacements") · Yu §8.6.4, eq. (8.461) · checked numerically, with the mass kept, on the trace forms and against the explicit sums: `qft-C/tools/hw13/verify.py`*

^thm-c8a-26-3

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 3(c))
> **Step 1** (our process squared). From part (b), $\mathcal M = -e^2\,\epsilon^\ast_\mu(p')\,\epsilon^\ast_\nu(k')\,\bar v(k)\,\Gamma^{\nu\mu}\,u(p)$ with $\Gamma^{\nu\mu}$ of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-2|Theorem §C8a.26.2]], where $\epsilon \to 0$ is taken since $t - m^2$ and $u - m^2$ do not vanish. Squaring, summing the photon polarizations with $\sum\epsilon_\mu\epsilon^\ast_\rho \to -g_{\mu\rho}$ (the same for $\epsilon$ and $\epsilon^\ast$), and the fermion spins with $\sum u\bar u = \slashed p + m$ and $\sum v\bar v = \slashed k - m$,
>
> $$
> \sum_{\rm spins,\,pols}|\mathcal M|^2 = e^4\operatorname{tr}\Bigl[(\slashed k - m)\,\Gamma^{\nu\mu}\,(\slashed p + m)\,\bar\Gamma_{\mu\nu}\Bigr] ,
> $$
>
> where $\bar\Gamma_{\mu\nu}$ is $\Gamma$ with the order of the $\gamma$'s reversed.
>
> **Step 2** (Compton squared). The Compton amplitude has the same structure, $\mathcal M_{\rm C} = -e^2\,\epsilon_\mu(K)\,\epsilon^\ast_\nu(K')\,\bar u(P')\,\Gamma_{\rm C}^{\nu\mu}\,u(P)$ with $\Gamma_{\rm C}^{\nu\mu}$ of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-2|Theorem §C8a.26.2]], and the same steps, with $\sum u(P')\bar u(P') = \slashed P' + m$, give
>
> $$
> \sum_{\rm spins,\,pols}|\mathcal M_{\rm C}|^2 = e^4\operatorname{tr}\Bigl[(\slashed P' + m)\,\Gamma_{\rm C}^{\nu\mu}\,(\slashed P + m)\,\bar\Gamma_{{\rm C}\,\mu\nu}\Bigr] .
> $$
>
> **Step 3** (the substitution). Moving Compton's incoming photon to the final state and its outgoing electron to the initial state, each with its momentum reversed, is the substitution $P = p$, $K = -p'$, $P' = -k$, $K' = k'$.
>
> **Step 4** ($\Gamma_{\rm C} \to \Gamma$). It gives $\slashed P + \slashed K = \slashed p - \slashed p'$, $(P + K)^2 = t$, $\slashed P - \slashed K' = \slashed p - \slashed k'$, $(P - K')^2 = u$, so $\Gamma_{\rm C} \to \Gamma$ exactly: the Compton diagram in which the incoming photon is absorbed first becomes the $t$-channel diagram, the other the $u$-channel diagram.
>
> **Step 5** (the sign). The only change is in the first factor of the trace,
>
> $$
> \slashed P' + m \;\to\; -\slashed k + m = -(\slashed k - m) ,
> $$
>
> so $\sum|\mathcal M|^2 = -\sum|\mathcal M_{\rm C}|^2$ at the substituted momenta.
>
> **Step 6** (the average). Both processes average over $2\times2$ initial states, so the same relation holds for $\frac14\sum$.
>
> **What the derivation shows.**
> - The crossing is carried out on the trace, before any trace is evaluated: no property of the Compton result is used except that it is the value of this trace.
> - ⚑ By-product: the minus sign is that of one crossed fermion; the crossed photon brings none → [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-4|Theorem §C8a.26.4]].
> - ⚑ By-product: momentum conservation is respected by the substitution: $P + K = P' + K'$ becomes $p - p' = -k + k'$, that is $p + k = p' + k'$.
> - Used next: the massless value → [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-5|Theorem §C8a.26.5]]; with the mass kept → ★ [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-7|Theorem §C8a.26.7]].

^der-c8a-26-3

*Uses:* [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-2|Theorem §C8a.26.2]], [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-6|Theorem §C8a.25.6]], [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-7|Theorem §C5a.12.7]], [[§C5a.12 Normalization and Spin Sums#^thm-c5a-12-8|Theorem §C5a.12.8]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-3|Theorem §C8a.17.3]]

> [!theorem] Theorem §C8a.26.4: One Crossed Fermion Gives One Minus Sign, a Crossed Photon None
> (Written here from the homes linked; the rule behind Step 5 of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^der-c8a-26-3|Derivation §C8a.26.3]].) In a square summed over spins and polarizations:
> 1. crossing a fermion replaces $\sum u\bar u = \slashed P' + m$ by $-(\slashed k - m) = -\sum v\bar v$: one factor $-1$ for each crossed fermion, to be removed by hand ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-3|Theorem §C8a.14.3]]);
> 2. crossing a photon replaces an incoming photon by an outgoing one of the opposite momentum. Its polarization sum is replaced by $-g_{\mu\rho}$ before and after, and $-g_{\mu\rho}$ does not depend on the momentum: no sign;
> 3. from Compton scattering to pair annihilation one fermion and one photon are crossed: one minus sign. From $e^-e^+ \to \mu^-\mu^+$ to $e^-\mu^- \to e^-\mu^-$ two fermions are crossed: none ([[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-3|Theorem §C8a.12.3]], [[§C8a.24 Electron–Muon Scattering with Both Masses꞉ Mott's Formula as the Heavy-Muon Limit#^thm-c8a-24-3|Theorem §C8a.24.3]]).
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* spin- and polarization-summed squares of amplitudes at lowest order; the numbers of initial spin and polarization states must be compared separately when the average is taken (here $2\times2$ in both processes).
>
> *Source: [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-3|Theorem §C8a.14.3]] (Lecture 21) · PS §5.5, p. 168 ("The overall minus sign is the result of the crossing relation (5.68) and should be removed") · Yu §8.6.4, the sentence before eq. (8.462) (only one fermion is crossed, so an overall minus sign has to be removed) · item 2 written here*

^thm-c8a-26-4

> [!theorem] Theorem §C8a.26.5: The Spin- and Polarization-Averaged Squared Amplitude of Pair Annihilation at Zero Mass
> For $e^-(p)\,e^+(k) \to \gamma(p')\,\gamma(k')$ at order $e^2$, in the limit where the electron and positron mass vanish,
>
> $$
> \frac14\sum_{\rm spins,\,pols}|\mathcal M|^2 = 2e^4\biggl[\frac{p\cdot k'}{p\cdot p'} + \frac{p\cdot p'}{p\cdot k'}\biggr] = 2e^4\Bigl(\frac{u}{t} + \frac{t}{u}\Bigr) .
> $$
>
> 1. It is the massless Compton result of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-1|Theorem §C8a.26.1]] at $P\cdot K = -p\cdot p'$, $P\cdot K' = p\cdot k'$, with the overall sign of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]] reversed.
> 2. For $m = 0$, $t = -2\,p\cdot p'$ and $u = -2\,p\cdot k'$; both are negative, so the result is positive.
> 3. It is symmetric under $t \leftrightarrow u$, the exchange of the two photons ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-7|Theorem §C8a.25.7]]), and it grows without bound for $t \to 0$ or $u \to 0$.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, unpolarized, $m = 0$, on-shell momenta, any frame, $t \ne 0 \ne u$.
>
> *Source: PHY 513, Problem Set 13, Problem 3(c), paragraph "Result" and the boxed result (the user's solution) · PS §5.5, eq. (5.105) at $m = 0$ · items 2 (the sign) and 3 written here · checked against the explicit sum over spins and transverse polarizations: `qft-C/tools/hw13/verify.py`*

^thm-c8a-26-5

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 3(c))
> **Step 1** (substitute). With $P\cdot K = -p\cdot p'$ and $P\cdot K' = p\cdot k'$, the massless Compton result gives
>
> $$
> \frac14\sum_{\rm spins,\,pols}|\mathcal M|^2 = -2e^4\biggl[\frac{p\cdot k'}{-p\cdot p'} + \frac{-p\cdot p'}{p\cdot k'}\biggr] = 2e^4\biggl[\frac{p\cdot k'}{p\cdot p'} + \frac{p\cdot p'}{p\cdot k'}\biggr] .
> $$
>
> **Step 2** (Mandelstam variables). For $m = 0$, $t = (p - p')^2 = -2\,p\cdot p'$ and $u = (p - k')^2 = -2\,p\cdot k'$, so
>
> $$
> \frac14\sum_{\rm spins,\,pols}|\mathcal M|^2 = 2e^4\Bigl(\frac{u}{t} + \frac{t}{u}\Bigr) .
> $$
>
> **What the derivation shows.**
> - Both signs of Step 1 are needed: the overall minus of the crossed fermion, and the minus in $P\cdot K = -p\cdot p'$ from the reversed photon momentum. Together they make the result positive.
> - Used next: the cross section → [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-8|Theorem §C8a.26.8]].

^der-c8a-26-5

*Uses:* [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-1|Theorem §C8a.26.1]], [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]], [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-1|Theorem §C8a.25.1]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-3|P8, step 3]], [[P8 Unpolarized Cross Section from Diagrams#^p8-4|P8, step 4]]

> [!theorem] Corollary §C8a.26.6: Compton Scattering in Mandelstam Variables, and Crossing as the Exchange of s and t
> (Not part of the solution; written here in the class's notation.) For $\gamma(k) + e^-(p) \to \gamma(k') + e^-(p')$ let $s = (p + k)^2$, $t = (p - p')^2$, $u = (p - k')^2$, so that $s + t + u = 2m^2$ and
>
> $$
> p\cdot k = \tfrac12\bigl(s - m^2\bigr) , \qquad p\cdot k' = \tfrac12\bigl(m^2 - u\bigr) , \qquad k\cdot k' = -\tfrac12\,t .
> $$
>
> 1. The traces of [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-7|Theorem §C8a.16.7]] are
>
> $$
> \mathbf I = 16\bigl[2m^4 + m^2(s - m^2) - \tfrac12(s - m^2)(u - m^2)\bigr] , \quad \mathbf{IV} = 16\bigl[2m^4 + m^2(u - m^2) - \tfrac12(s - m^2)(u - m^2)\bigr] , \quad \mathbf{II} = \mathbf{III} = -8\bigl[4m^4 + m^2(s - m^2) + m^2(u - m^2)\bigr] :
> $$
>
> $\mathbf{IV}$ is $\mathbf I$ with $s \leftrightarrow u$, and the interference terms are symmetric in $s$ and $u$.
> 2. The result is
>
> $$
> \frac14\sum_{\rm spins,\,pols}|\mathcal M_{\rm C}|^2 = 2e^4\biggl[-\frac{u - m^2}{s - m^2} - \frac{s - m^2}{u - m^2} + 4m^2\Bigl(\frac{1}{s - m^2} + \frac{1}{u - m^2}\Bigr) + 4m^4\Bigl(\frac{1}{s - m^2} + \frac{1}{u - m^2}\Bigr)^2\biggr] ,
> $$
>
> which is $-2e^4\bigl(\frac us + \frac su\bigr)$ at $m = 0$, positive because $u < 0 < s$.
> 3. The substitution of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]] sends the Compton variables to those of pair annihilation by $s \to t$, $t \to s$, $u \to u$. So the annihilation result is minus the function of item 2 with $s$ replaced by $t$: at $m = 0$, $2e^4\bigl(\frac ut + \frac tu\bigr)$, which is [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-5|Theorem §C8a.26.5]].
>
> *Equivalently,* item 3 is for Compton scattering and pair annihilation what [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-6|Theorem §C8a.14.6]] is for $e^-e^+ \to \mu^-\mu^+$ and $e^-\mu^- \to e^-\mu^-$: one function, with $s$ and $t$ exchanged.
>
> *Proof:* the scalar products are [[§C8a.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c8a-15-1|Theorem §C8a.15.1]] with the masses $m, 0, m, 0$; inserted into [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-7|Theorem §C8a.16.7]] they give items 1 and 2. For item 3: $(P + K)^2 \to (p - p')^2 = t$, $(P - P')^2 = (K' - K)^2 \to (k' + p')^2 = s$, $(P - K')^2 \to (p - k')^2 = u$.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, unpolarized, on-shell momenta, $m > 0$ (item 2 at $m = 0$ away from $u = 0$).
>
> *Source: PS §5.5, eqs. (5.83)–(5.86), p. 162 (the Mandelstam variables of Compton scattering and the traces $\mathbf I$, $\mathbf{IV}$, $\mathbf{II} = \mathbf{III}$ in $s$ and $u$) · Yu §8.6.2, eqs. (8.365)–(8.368), (8.378)–(8.379) (his $A$, $D$, $B = C$, the same expressions; "$e^-\gamma \to e^-\gamma$ is a process of the $s$ and $u$ channels") · items 2 and 3 written here · checked numerically: `qft-C/tools/hw13/verify.py`*

^thm-c8a-26-6

> [!theorem]- ★ Theorem §C8a.26.7: Pair Annihilation into Two Photons with the Electron Mass Kept
> (Beyond the problem set; written here from PS and Yu.) The substitution of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]] in the full Compton result of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-1|Theorem §C8a.26.1]], with the overall sign reversed, gives
>
> $$
> \frac14\sum_{\rm spins,\,pols}|\mathcal M|^2 = 2e^4\biggl[\frac{p\cdot k'}{p\cdot p'} + \frac{p\cdot p'}{p\cdot k'} + 2m^2\Bigl(\frac{1}{p\cdot p'} + \frac{1}{p\cdot k'}\Bigr) - m^4\Bigl(\frac{1}{p\cdot p'} + \frac{1}{p\cdot k'}\Bigr)^2\biggr] .
> $$
>
> 1. *In Mandelstam variables* ($p\cdot p' = \frac12(m^2 - t)$, $p\cdot k' = \frac12(m^2 - u)$):
>
> $$
> \frac14\sum_{\rm spins,\,pols}|\mathcal M|^2 = 2e^4\biggl[\frac{u - m^2}{t - m^2} + \frac{t - m^2}{u - m^2} - 4m^2\Bigl(\frac{1}{t - m^2} + \frac{1}{u - m^2}\Bigr) - 4m^4\Bigl(\frac{1}{t - m^2} + \frac{1}{u - m^2}\Bigr)^2\biggr] .
> $$
>
> 2. *In the centre-of-mass frame,* with $E$ the energy of each particle, $s = 4E^2$, $\beta = |\vec p|/E = \sqrt{1 - 4m^2/s}$ and $\theta$ the angle between $\vec p$ and $\vec p\,'$: $p\cdot p' = \frac s4(1 - \beta\cos\theta)$, $p\cdot k' = \frac s4(1 + \beta\cos\theta)$, and
>
> $$
> \frac{d\sigma}{d\Omega} = \frac{1}{64\pi^2s\,\beta}\,\frac14\sum_{\rm spins,\,pols}|\mathcal M|^2 = \frac{\alpha^2}{s\,\beta}\biggl[\frac{1 + \beta^2\cos^2\theta}{1 - \beta^2\cos^2\theta} + \frac{8m^2}{s\,(1 - \beta^2\cos^2\theta)} - \frac{32m^4}{s^2(1 - \beta^2\cos^2\theta)^2}\biggr] .
> $$
>
> 3. For $m \to 0$ ($\beta \to 1$) it is [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-9|Theorem §C8a.26.9]]. The denominators $1 - \beta^2\cos^2\theta = (m^2 + |\vec p|^2\sin^2\theta)/E^2$ no longer vanish: at $\theta = 0$ and $\theta = \pi$ the cross section is finite, $\frac{d\sigma}{d\Omega} = \frac{\alpha^2(1 + \beta^2)}{4\beta m^2}$.
> 4. The flux factor now contains the relative velocity $2\beta$ of the massive initial particles, while the photons have $|\vec p\,'| = E$: hence the $\frac1\beta$, and the cross section grows as $\frac1\beta$ at threshold.
>
> *Equivalently,* PS (5.106), $\frac{d\sigma}{d\cos\theta} = \frac{2\pi\alpha^2}{s}\frac{E}{p}\Bigl[\frac{E^2 + p^2\cos^2\theta}{m^2 + p^2\sin^2\theta} + \frac{2m^2}{m^2 + p^2\sin^2\theta} - \frac{2m^4}{(m^2 + p^2\sin^2\theta)^2}\Bigr]$, with $p = |\vec p|$ and $d\Omega = 2\pi\,d\cos\theta$.
>
> *Proof:* in [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-1|Theorem §C8a.26.1]] put $P\cdot K = -p\cdot p'$ and $P\cdot K' = p\cdot k'$: the first two terms change sign, $\frac{1}{P\cdot K} - \frac{1}{P\cdot K'} = -\bigl(\frac{1}{p\cdot p'} + \frac{1}{p\cdot k'}\bigr)$, and the overall factor $-1$ of [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-3|Theorem §C8a.26.3]] gives the statement. Item 2: [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-4|Theorem §C6b.4.4]] with $E_A = E_B = E$, $|\mathbf v_A - \mathbf v_B| = 2\beta$, $|\mathbf p_1| = E$, $E_{\rm cm} = 2E$ gives the prefactor $\frac{1}{2E\cdot2E\cdot2\beta}\cdot\frac{E}{16\pi^2\cdot2E} = \frac{1}{64\pi^2s\beta}$.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$ in the amplitude, unpolarized, $m > 0$, any energy above threshold; the two photons are identical ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-10|Theorem §C8a.26.10]]).
>
> *Source: PS §5.5, eqs. (5.105)–(5.106), p. 168 · Yu §8.6.4, eqs. (8.462)–(8.468) · the forward value and item 4 written here · checked against the explicit sum over spins and transverse polarizations with $m \ne 0$: `qft-C/tools/hw13/verify.py`*

^thm-c8a-26-7

## (d) The cross section

> [!theorem] Theorem §C8a.26.8: The Cross Section of Massless Pair Annihilation in Mandelstam Variables
> In the centre-of-mass frame,
>
> $$
> \Bigl(\frac{d\sigma}{d\Omega}\Bigr)_{\rm cm} = \frac{1}{2E_p\,2E_k\,|v_p - v_k|}\,\frac{|\vec p\,'|}{(2\pi)^2\,4E_{\rm cm}}\,|\mathcal M|^2 .
> $$
>
> 1. All four particles are massless, so $E_p = E_k = |\vec p| = |\vec p\,'| = \frac12E_{\rm cm}$ and $|v_p - v_k| = 2$. Hence, for unpolarized beams and with $s = E_{\rm cm}^2$,
>
> $$
> \Bigl(\frac{d\sigma}{d\Omega}\Bigr)_{\rm cm} = \frac{1}{64\pi^2s}\,\frac14\sum_{\rm spins,\,pols}|\mathcal M|^2 .
> $$
>
> 2. With [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-5|Theorem §C8a.26.5]],
>
> $$
> \frac{d\sigma}{d\Omega} = \frac{2e^4}{64\pi^2s}\Bigl(\frac{u}{t} + \frac{t}{u}\Bigr) = \frac{e^4}{32\pi^2s}\Bigl(\frac{u}{t} + \frac{t}{u}\Bigr) .
> $$
>
> *Equivalently,* item 1 is [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-4|Theorem §C6b.4.4]], item 1, for four massless particles; the prefactor $\frac{1}{64\pi^2s}$ is the one for four equal masses ([[§C8a.21 Bhabha Scattering꞉ the Cross Section#^thm-c8a-21-1|Theorem §C8a.21.1]]), here with all four masses zero.
>
> *Model:* [[§C6b.2 Transition Probabilities in a Box#^mod-c6b-2-1|Model §C6b.2.1]] with [[§C6b.3 The Cross Section#^mod-c6b-3-1|Model §C6b.3.1]] for the cross section, [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]] for $\mathcal M$; *applies:* order $\alpha^2$, unpolarized, $m = 0$, centre-of-mass frame; $d\Omega$ is the solid angle of the direction of one photon.
>
> *Source: PHY 513, Problem Set 13, Problem 3(d), paragraphs "Cross-section formula" and "Mandelstam variables" (the user's solution)*

^thm-c8a-26-8

> [!theorem] Theorem §C8a.26.9: The Angular Distribution of Massless Pair Annihilation
> ![[ph-qft-c8a-25-1.svg]]
> *ADDED figure (not part of the solution): $s\,\frac{d\sigma}{d\Omega}/\alpha^2$ against $\cos\theta$ on a logarithmic scale. Black: the massless result of this theorem. Blue and red: the result with the electron mass kept (★ [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-7|Theorem §C8a.26.7]]) for $\beta = 0.99$ and $\beta = 0.9$, which stays finite at $\cos\theta = \pm1$. The curves are symmetric about $\cos\theta = 0$: the directions $\theta$ and $\pi - \theta$ are the same photon pair.*
>
> For the production of a photon pair in the collision of massless electrons and positrons, with $\theta$ the angle between $\vec p$ (the electron) and $\vec p\,'$ (one photon) in the centre-of-mass frame,
>
> $$
> \frac{d\sigma}{d\Omega} = \frac{e^4}{16\pi^2s}\,\frac{1 + \cos^2\theta}{\sin^2\theta} = \frac{\alpha^2}{s}\,\frac{1 + \cos^2\theta}{\sin^2\theta} .
> $$
>
> 1. $t = -\frac s2(1 - \cos\theta)$ and $u = -\frac s2(1 + \cos\theta)$.
> 2. $\dfrac ut + \dfrac tu = \dfrac{2(1 + \cos^2\theta)}{\sin^2\theta}$.
>
> *Equivalently,* PS (5.107), $\frac{d\sigma}{d\cos\theta} \to \frac{2\pi\alpha^2}{s}\frac{1 + \cos^2\theta}{\sin^2\theta}$ for $E \gg m$, with $d\Omega = 2\pi\,d\cos\theta$.
>
> *Model:* as [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-8|Theorem §C8a.26.8]]; *applies:* order $\alpha^2$, unpolarized, $m = 0$, $0 < \theta < \pi$; with the mass kept it holds except where $\sin\theta$ is of order $m/|\vec p|$ or smaller (PS p. 169).
>
> *Source: PHY 513, Problem Set 13, Problem 3(d), paragraph "Scattering angle" and the boxed result (the user's solution) · PS §5.5, eq. (5.107) and p. 169 · the form in $\alpha$ written here*

^thm-c8a-26-9

> [!derivation]- Derivation (as the user wrote it for Problem Set 13, Problem 3(d))
> **Step 1** (the kinematics). Let $\theta$ be the angle between $\vec p$ (the electron) and $\vec p\,'$ (one photon). With $E = \frac12E_{\rm cm}$ for every particle and $\vec k' = -\vec p\,'$,
>
> $$
> t = (p - p')^2 = -2\,p\cdot p' = -2E^2(1 - \cos\theta) = -\frac s2(1 - \cos\theta) ,
> $$
>
> $$
> u = (p - k')^2 = -2\,p\cdot k' = -2E^2(1 + \cos\theta) = -\frac s2(1 + \cos\theta) .
> $$
>
> **Step 2** (the ratio). Then
>
> $$
> \frac ut + \frac tu = \frac{1 + \cos\theta}{1 - \cos\theta} + \frac{1 - \cos\theta}{1 + \cos\theta} = \frac{(1 + \cos\theta)^2 + (1 - \cos\theta)^2}{1 - \cos^2\theta} = \frac{2(1 + \cos^2\theta)}{\sin^2\theta} .
> $$
>
> **Step 3** (the cross section). With [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-8|Theorem §C8a.26.8]], item 2, $\frac{d\sigma}{d\Omega} = \frac{e^4}{32\pi^2s}\cdot\frac{2(1 + \cos^2\theta)}{\sin^2\theta} = \frac{e^4}{16\pi^2s}\,\frac{1 + \cos^2\theta}{\sin^2\theta}$.
>
> **What the derivation shows.**
> - The numerator $1 + \cos^2\theta$ is the same as for $e^-e^+ \to \mu^-\mu^+$ at high energy ([[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-4|Theorem §C8a.8.4]]); the denominator $\sin^2\theta = (1 - \cos\theta)(1 + \cos\theta)$ is the product of the two electron propagators, $t\,u = \frac{s^2}{4}\sin^2\theta$, one for each diagram.
> - ⚑ By-product: the result is unchanged under $\theta \to \pi - \theta$ → [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-10|Theorem §C8a.26.10]].

^der-c8a-26-9

*Uses:* [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-5|Theorem §C8a.26.5]], [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-8|Theorem §C8a.26.8]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-5|P8, step 5]], [[P8 Unpolarized Cross Section from Diagrams#^p8-6|P8, step 6]]

> [!theorem] Theorem §C8a.26.10: Two Identical Photons: θ and π − θ Are the Same Final State
> The two photons are identical, so the direction $\vec p\,'$ of one photon fixes the whole final state, and the configurations at $\theta$ and $\pi - \theta$ (with the photons interchanged) are the same photon pair. A total cross section is therefore obtained by integrating over half of the solid angle, or equivalently over the full solid angle with a factor $\frac12$.
>
> *Equivalently,* [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-6|Theorem §C6b.4.6]] with the factor $1/S_{\rm id} = \frac12$ of two identical final particles ([[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-5|Theorem §C6b.4.5]], 1); PS: "since the two photons are identical, we count all possible final states by integrating only over $0 \le \theta \le \pi/2$", $\sigma_{\rm total} = \int_0^1d(\cos\theta)\,\frac{d\sigma}{d\cos\theta}$ (PS (5.108)); Yu: the final-state symmetry factor is $\mathcal S = 2$. The differential cross section takes the same value at $\theta$ and at $\pi - \theta$ because the amplitude is symmetric under the exchange of the photons ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-7|Theorem §C8a.25.7]]).
>
> *Model:* as [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-8|Theorem §C8a.26.8]]; *applies:* two identical particles in the final state, centre-of-mass frame; with $m = 0$ the integral itself diverges at $\theta \to 0$ (Remark below).
>
> *Source: PHY 513, Problem Set 13, Problem 3(d), last paragraph (the user's solution; the statement asks for "the production of a single photon pair") · PS §5.5, p. 169, eq. (5.108) · Yu §8.6.4, the sentence after eq. (8.468)*

^thm-c8a-26-10

> [!remark] Remark: Where the massless cross section diverges, and what the electron mass does
> (Written here.) The massless distribution grows as $1/\theta^2$ for $\theta \to 0$ and as $1/(\pi - \theta)^2$ for $\theta \to \pi$, and its integral over the angle diverges logarithmically. At $\theta \to 0$ the photon $p'$ is emitted along the electron, $t \to 0$, and the internal electron of the $t$-channel diagram, which carries $p - p'$, approaches its mass shell; at $\theta \to \pi$ the same happens in the $u$-channel diagram. It is the situation of the backward peak of Compton scattering at high energy ([[§C8a.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c8a-18-7|Theorem §C8a.18.7]]), where the $u$-channel electron is nearly on shell.
>
> With the mass kept, $t - m^2 = -2\,p\cdot p'$ and $u - m^2 = -2\,p\cdot k'$ never vanish ([[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-1|Theorem §C8a.25.1]], 3), the forward value is $\frac{\alpha^2(1 + \beta^2)}{4\beta m^2}$ (★ [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-7|Theorem §C8a.26.7]], 3), and the total cross section is finite; integrating ★ [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-7|Theorem §C8a.26.7]] over half the sphere at $s \gg m^2$ gives
>
> $$
> \sigma \simeq \frac{2\pi\alpha^2}{s}\Bigl(\ln\frac{s}{m^2} - 1\Bigr) .
> $$
>
> The mass enters only through the logarithm: it cuts the angular integral off at $\theta \sim m/|\vec p|$, the region that PS excludes from (5.107). The same role of the electron mass in Compton scattering is [[§C8a.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c8a-18-8|Theorem §C8a.18.8]].
>
> *Source: written here from ★ [[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-7|Theorem §C8a.26.7]] · PS §5.5, p. 169 ("except when $\sin\theta$ is of order $m/p$ or smaller") · the forward value and the high-energy form of $\sigma$ checked numerically (the latter by numerical integration of PS (5.106)): `qft-C/tools/hw13/verify.py`*

^rem-c8a-26-1

> [!remark] Remark: The sources and the data
> (Written here.) PS treat the process at the end of §5.5 as one more result obtained from the Compton amplitude: the two diagrams, the replacements, (5.105) with its overall minus sign to be removed, the centre-of-mass kinematics, (5.106) with the mass and its high-energy limit (5.107), and the half-range integral (5.108). Their Fig. 5.7 compares (5.107) with the angular distribution measured by the HRS collaboration at $E_{\rm cm} = 29$ GeV. Yu §8.6.4 follows the same route, (8.461)–(8.468), keeps the mass throughout, and compares (8.468) with the data of the JADE detector at PETRA at $\sqrt s = 14$, $22$ and $34.6$ GeV (his Fig. 8.17). Both evaluate the Compton traces through $s$ and $u$ before crossing ([[§C8a.26 Pair Annihilation into Two Photons꞉ Crossing from Compton Scattering and the Cross Section#^thm-c8a-26-6|Corollary §C8a.26.6]]); the user's solution crosses the trace itself and quotes the result of Lecture 22 in $P\cdot K$ and $P\cdot K'$.
>
> *Source: PS §5.5, pp. 168–169, Fig. 5.7 · Yu §8.6.4, Fig. 8.16–8.17*

^rem-c8a-26-2

> [!remark]- Connections
> - The amplitude that is squared here, its relative sign and its Ward identity (Problem Set 13, Problem 3(a)–(b)) — [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-6|Theorem §C8a.25.6]], [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-4|Theorem §C8a.25.4]], [[§C8a.25 Pair Annihilation into Two Photons꞉ the Amplitude#^thm-c8a-25-8|Theorem §C8a.25.8]].
> - The Compton computation that crossing reuses: the amplitude, the square as one trace of eight $\gamma$'s for each term, the four traces and the result — [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-1|Theorem §C8a.16.1]], [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-6|Theorem §C8a.16.6]], [[§C8a.16 Compton Scattering꞉ the Amplitude and Its Square#^thm-c8a-16-7|Theorem §C8a.16.7]].
> - Crossing symmetry in general, its sign for fermions, and its first use, on two fermions — [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^pr-c8a-14-1|Principle §C8a.14.1]], [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-3|Theorem §C8a.14.3]], [[§C8a.12 Electron–Muon Scattering and the Crossing Substitution#^thm-c8a-12-3|Theorem §C8a.12.3]]; crossing as a permutation of $s$, $t$, $u$ — [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-6|Theorem §C8a.14.6]].
> - The polarization sum for external photons and the Ward identity behind it — [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-3|Theorem §C8a.17.3]], [[§C8a.17 The Ward Identity and the Sum over Photon Polarizations#^thm-c8a-17-2|Theorem §C8a.17.2]].
> - The other annihilation cross section of the chapter, with the same numerator $1 + \cos^2\theta$ and no forward peak — [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-4|Theorem §C8a.8.4]]; Bhabha scattering, whose forward peak comes from a photon near its mass shell — [[§C8a.21 Bhabha Scattering꞉ the Cross Section#^rem-c8a-21-1|§C8a.21, Remark: Why the cross section diverges in the forward direction]].
> - An internal electron near its mass shell in Compton scattering, and the mass as the regulator of the total cross section — [[§C8a.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c8a-18-7|Theorem §C8a.18.7]], [[§C8a.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy#^thm-c8a-18-8|Theorem §C8a.18.8]].
> - Identical particles in the final state — [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-6|Theorem §C6b.4.6]].
> - The procedure, with crossing as a shortcut for the traces — [[P8 Unpolarized Cross Section from Diagrams|P8]].
