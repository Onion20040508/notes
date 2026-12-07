---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.20
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
publish: false
---
← [[§C8a.19 Bhabha Scattering꞉ the Spin Average|§C8a.19]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.21 The Photon Green's Function꞉ the Field Equation, Gauge Invariance and the Null Vector|§C8a.21]] →

*Sources: PHY 513, Problem Set 12 ("QED Processes and Effective Field Theory", due 6 Dec 2026), Problem 2(c) (statement, and the user's solution, 2026-12-02) · Peskin & Schroeder, An Introduction to Quantum Field Theory, Problem 5.2, p. 170 (the statement of the problem), and §5.4, p. 157 (page images checked) · Yu Zhao-Huan, 量子场论讲义, §8.5, eqs. (8.313)–(8.318), and Exercise 8.3, eq. (8.471) (page images of the current build checked) · the homes cited in each box.*

What does the angular distribution of Bhabha scattering look like? The spin-averaged squared amplitude is known in Mandelstam variables ([[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]]). This section follows PHY 513, Problem Set 12, Problem 2(c), as the user solved it: the centre-of-mass cross section for four equal masses ([[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-1|Theorem §C8a.20.1]]), the result in Mandelstam variables ([[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-2|Theorem §C8a.20.2]]), and the result in the centre-of-mass energy and the scattering angle ([[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-3|Theorem §C8a.20.3]]). The massless limit, which is the form printed in PS Problem 5.2 ([[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-4|Corollary §C8a.20.4]]), the forward divergence and the crossed process $e^-e^- \to e^-e^-$ are added at the end and marked as not part of the solution.

**The mathematical picture.** The cross section is a function on the two-sphere of directions of the outgoing electron, and by the symmetry about the beam axis a function of $\cos\theta$ alone ([[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-5|Theorem §C6b.4.5]]). The invariants $s$, $t$, $u$ are coordinates adapted to it: $s$ is fixed by the energy, and $t$, $u$ are affine functions of $\cos\theta$ with $t + u$ fixed ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-7|Theorem §C8a.14.7]]). Kinematics contributes one overall factor, $\frac{1}{64\pi^2s}$; the angular dependence is that of $\frac14\sum|\mathcal M|^2$.

**Setup.** [[§C6b.2 Transition Probabilities in a Box#^mod-c6b-2-1|Model §C6b.2.1]] with [[§C6b.3 The Cross Section#^mod-c6b-3-1|Model §C6b.3.1]] for the cross section and [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]] at order $e^2$ for $\mathcal M$; the centre-of-mass frame; unpolarized beams and undetected final spins ([[§C6b.3 The Cross Section#^def-c6b-3-5|Def. §C6b.3.5]]); labels $e^-(p)\,e^+(k) \to e^-(p')\,e^+(k')$ and invariants as in [[§C8a.18 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-18-1|Theorem §C8a.18.1]]; the mass $m$ kept until [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-4|Corollary §C8a.20.4]]; scattering angle $\theta \neq 0$.

*Conventions* ([[Larsen PHY 513]]): $E_{\rm cm}$ is the total energy in the centre-of-mass frame and $E = \frac12E_{\rm cm}$ the energy of each particle; $|\mathbf p|$ the magnitude of each three-momentum there; $\theta$ the angle between the incoming and the outgoing electron; $\alpha = e^2/4\pi$. The labels differ from those of [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon|§C8a.6]]–[[§C8a.8 The Unpolarized Cross Section for Muon Pair Production|§C8a.8]]: [[§C8a.18 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^cau-c8a-18-1|§C8a.18, Caution: The labels of this section and those of §C8a.6–§C8a.8]].

## The cross section

> [!theorem] Theorem §C8a.20.1: The Centre-of-Mass Cross Section for Four Equal Masses
> For $2 \to 2$ scattering in the centre-of-mass frame,
>
> $$
> \Bigl(\frac{d\sigma}{d\Omega}\Bigr)_{\rm cm} = \frac{1}{2E_p\,2E_k\,|v_p - v_k|}\,\frac{|\mathbf p'|}{(2\pi)^2\,4E_{\rm cm}}\,|\mathcal M|^2 ,
> $$
>
> where $E_p$, $E_k$ and $v_p$, $v_k$ are the energies and velocities of the incoming $e^-$ and $e^+$. With all four masses equal and unpolarized beams,
>
> $$
> \Bigl(\frac{d\sigma}{d\Omega}\Bigr)_{\rm cm} = \frac{1}{64\pi^2E_{\rm cm}^2}\,\frac14\sum_{\rm spins}|\mathcal M|^2 .
> $$
>
> *Equivalently,* the first formula is [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-4|Theorem §C6b.4.4]], 1, and the second [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-9|Theorem §C6b.4.9]] with the unpolarized $|\mathcal M|^2$ of [[§C6b.3 The Cross Section#^def-c6b-3-5|Def. §C6b.3.5]].
>
> *Model:* [[§C6b.2 Transition Probabilities in a Box#^mod-c6b-2-1|Model §C6b.2.1]] with [[§C6b.3 The Cross Section#^mod-c6b-3-1|Model §C6b.3.1]]; *applies:* centre-of-mass frame, collinear beams, all four masses equal, unpolarized.
>
> *Source: PHY 513, Problem Set 12, Problem 2(c), paragraph "Cross-section formula" (the user's solution)*

^thm-c8a-20-1

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(c))
> **Step 1** (kinematics). All four masses are equal, so every particle has energy $E = \frac12E_{\rm cm}$ and momentum of magnitude $|\mathbf p| = |\mathbf p'|$, with $|\mathbf p|^2 = E^2 - m^2$.
>
> **Step 2** (the flux factor). $2E_p\,2E_k\,|v_p - v_k| = 4E^2\cdot2|\mathbf p|/E = 4E_{\rm cm}|\mathbf p|$: the two velocities are $\pm|\mathbf p|/E$ along the beam ([[§C6b.3 The Cross Section#^thm-c6b-3-7|Corollary §C6b.3.7]]).
>
> **Step 3** (combine). $\frac{1}{4E_{\rm cm}|\mathbf p|}\cdot\frac{|\mathbf p'|}{16\pi^2E_{\rm cm}} = \frac{1}{64\pi^2E_{\rm cm}^2}$, and for unpolarized beams $|\mathcal M|^2$ is replaced by $\frac14\sum_{\rm spins}|\mathcal M|^2$.
>
> **What the derivation shows.**
> - The momentum of the phase space cancels the momentum of the flux factor; no square root of the kind in [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-4|Theorem §C8a.8.4]] remains.

^der-c8a-20-1

*Uses:* [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-4|Theorem §C6b.4.4]], [[§C6b.3 The Cross Section#^thm-c6b-3-7|Corollary §C6b.3.7]], [[§C6b.3 The Cross Section#^def-c6b-3-5|Def. §C6b.3.5]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-6|P8, step 6]]

> [!theorem] Theorem §C8a.20.2: The Bhabha Cross Section in Mandelstam Variables
> With $E_{\rm cm}^2 = s$,
>
> $$
> \Bigl(\frac{d\sigma}{d\Omega}\Bigr)_{\rm cm} = \frac{e^4}{32\pi^2s}\biggl[\frac{t^2 + u^2 + 8m^2s - 8m^4}{s^2} + \frac{s^2 + u^2 + 8m^2t - 8m^4}{t^2} + \frac{2\,(u^2 - 8m^2u + 12m^4)}{st}\biggr] .
> $$
>
> *Proof:* [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-1|Theorem §C8a.20.1]] with [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]]: $\frac{2e^4}{64\pi^2s} = \frac{e^4}{32\pi^2s}$.
>
> *Model:* as [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-1|Theorem §C8a.20.1]], with [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]] for $\mathcal M$; *applies:* order $e^2$ (that is $\alpha^2$), unpolarized, the mass kept, $\theta \neq 0$; $\Omega$ the direction of the outgoing electron.
>
> *Source: PHY 513, Problem Set 12, Problem 2(c), paragraph "Mandelstam variables" and its boxed result (the user's solution)*

^thm-c8a-20-2

> [!theorem] Theorem §C8a.20.3: The Bhabha Cross Section in the Centre-of-Mass Energy and the Scattering Angle
> Let $\theta$ be the angle between $\mathbf p$ (incoming $e^-$) and $\mathbf p'$ (outgoing $e^-$) in the centre-of-mass frame. Then
>
> $$
> s = E_{\rm cm}^2 , \qquad t = -2|\mathbf p|^2(1 - \cos\theta) , \qquad u = -2|\mathbf p|^2(1 + \cos\theta) , \qquad |\mathbf p|^2 = \tfrac14E_{\rm cm}^2 - m^2 ,
> $$
>
> and
>
> $$
> \begin{aligned}
> \Bigl(\frac{d\sigma}{d\Omega}\Bigr)_{\rm cm} = \frac{e^4}{32\pi^2E_{\rm cm}^2}\biggl[&\frac{|\mathbf p|^4(1 + \cos^2\theta) + 4m^2|\mathbf p|^2 + 3m^4}{2(|\mathbf p|^2 + m^2)^2} \\
> &+ \frac{|\mathbf p|^4(5 + 2\cos\theta + \cos^2\theta) + 4m^2|\mathbf p|^2(1 + \cos\theta) + 2m^4}{|\mathbf p|^4(1 - \cos\theta)^2} \\
> &- \frac{\bigl[|\mathbf p|^2(1 + \cos\theta) + m^2\bigr]\bigl[|\mathbf p|^2(1 + \cos\theta) + 3m^2\bigr]}{|\mathbf p|^2(|\mathbf p|^2 + m^2)(1 - \cos\theta)}\biggr] .
> \end{aligned}
> $$
>
> 1. The three lines are the $s$-channel square, the $t$-channel square and the interference term.
> 2. $s$, $t$, $u$ depend only on $E_{\rm cm}$ and $\theta$.
>
> *Equivalently,* the kinematic relations are [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-7|Theorem §C8a.14.7]] in the labels of this section, and Yu (8.315)–(8.318) with his $Q = |\mathbf p|$.
>
> *Model:* as [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-2|Theorem §C8a.20.2]]; *applies:* order $\alpha^2$, unpolarized, centre-of-mass frame, the mass kept, $0 < \theta \le \pi$, $E_{\rm cm} > 2m$.
>
> *Source: PHY 513, Problem Set 12, Problem 2(c), paragraphs "Kinematical variables" and "Substitution" and the boxed result (the user's solution) · Yu §8.5, eqs. (8.315)–(8.318) (page image checked) · numerical check against [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-2|Theorem §C8a.20.2]]: `qft-C/tools/hw12/verify.py`*

^thm-c8a-20-3

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(c))
> **Step 1** (the frame). In the centre-of-mass frame $\mathbf k = -\mathbf p$ and $\mathbf k' = -\mathbf p'$, and since the scattering is elastic with equal masses, $E' = E$ and $|\mathbf p'| = |\mathbf p|$. Hence
>
> $$
> s = (p + k)^2 = (2E)^2 = E_{\rm cm}^2 .
> $$
>
> **Step 2** ($t$). Expanding the square and using $p^2 = p'^2 = m^2$,
>
> $$
> t = (p - p')^2 = 2m^2 - 2\,p\cdot p' , \qquad p\cdot p' = EE' - \mathbf p\cdot\mathbf p' = E^2 - |\mathbf p|^2\cos\theta ,
> $$
>
> so with $E^2 - m^2 = |\mathbf p|^2$,
>
> $$
> t = 2m^2 - 2E^2 + 2|\mathbf p|^2\cos\theta = -2|\mathbf p|^2(1 - \cos\theta) .
> $$
>
> **Step 3** ($u$). The angle between $\mathbf p$ and $\mathbf k' = -\mathbf p'$ is $\pi - \theta$, so the same steps with $\cos\theta \to -\cos\theta$ give
>
> $$
> u = (p - k')^2 = -2|\mathbf p|^2(1 + \cos\theta) .
> $$
>
> **Step 4** (check). These satisfy $s + t + u = 4E^2 - 4|\mathbf p|^2 = 4m^2$, and $|\mathbf p|^2 = \frac14E_{\rm cm}^2 - m^2$, so $s$, $t$, $u$ depend only on $E_{\rm cm}$ and $\theta$.
>
> **Step 5** (the numerators). With $s = 4(|\mathbf p|^2 + m^2)$, $t = -2|\mathbf p|^2(1 - \cos\theta)$, $u = -2|\mathbf p|^2(1 + \cos\theta)$, the three numerators are
>
> $$
> \begin{aligned}
> t^2 + u^2 + 8m^2s - 8m^4 &= 8|\mathbf p|^4(1 + \cos^2\theta) + 32m^2|\mathbf p|^2 + 24m^4 , \\
> s^2 + u^2 + 8m^2t - 8m^4 &= 4|\mathbf p|^4(5 + 2\cos\theta + \cos^2\theta) + 16m^2|\mathbf p|^2(1 + \cos\theta) + 8m^4 , \\
> u^2 - 8m^2u + 12m^4 &= 4\bigl[|\mathbf p|^2(1 + \cos\theta) + m^2\bigr]\bigl[|\mathbf p|^2(1 + \cos\theta) + 3m^2\bigr] .
> \end{aligned}
> $$
>
> **Step 6** (the denominators).
>
> $$
> s^2 = 16(|\mathbf p|^2 + m^2)^2 , \qquad t^2 = 4|\mathbf p|^4(1 - \cos\theta)^2 , \qquad st = -8|\mathbf p|^2(|\mathbf p|^2 + m^2)(1 - \cos\theta) .
> $$
>
> **Step 7** (divide). $\frac{8}{16} = \frac12$, $\frac44 = 1$ and $\frac{2\cdot4}{-8} = -1$: the three lines of the statement, with $s = E_{\rm cm}^2$ in the prefactor of [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-2|Theorem §C8a.20.2]].
>
> **What the derivation shows.**
> - ⚑ By-product: $st < 0$ in the physical region, so the interference term, which enters [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]] with a plus sign over $st$, is negative: the two diagrams interfere destructively.
> - $t \to 0$ for $\theta \to 0$ and $u \to 0$ for $\theta \to \pi$; no denominator contains $u$, so only the forward direction is singular.

^der-c8a-20-3

*Uses:* [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-2|Theorem §C8a.20.2]], [[§C8a.18 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-18-1|Theorem §C8a.18.1]], [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-7|Theorem §C8a.14.7]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-5|P8, step 5]], [[P8 Unpolarized Cross Section from Diagrams#^p8-6|P8, step 6]]

## The massless limit and the forward direction

The boxes of this part are not part of the solution of Problem Set 12; they are written here from its results, and each formula is checked numerically in `qft-C/tools/hw12/verify.py`.

> [!theorem] Corollary §C8a.20.4: Bhabha Scattering with the Electron Mass Neglected
> (Not part of the solution; written here.) For $E_{\rm cm} \gg m$, setting $m = 0$ in [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]], with $s + t + u = 0$:
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 = 2e^4\biggl[u^2\Bigl(\frac1s + \frac1t\Bigr)^2 + \Bigl(\frac ts\Bigr)^2 + \Bigl(\frac st\Bigr)^2\biggr] , \qquad \frac{d\sigma}{d\cos\theta} = \frac{\pi\alpha^2}{s}\biggl[u^2\Bigl(\frac1s + \frac1t\Bigr)^2 + \Bigl(\frac ts\Bigr)^2 + \Bigl(\frac st\Bigr)^2\biggr] .
> $$
>
> 1. In the angle, with $t = -\frac s2(1 - \cos\theta)$ and $u = -\frac s2(1 + \cos\theta)$,
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 = e^4\Bigl(\frac{3 + \cos^2\theta}{1 - \cos\theta}\Bigr)^2 , \qquad \frac{d\sigma}{d\Omega} = \frac{\alpha^2}{4s}\Bigl(\frac{3 + \cos^2\theta}{1 - \cos\theta}\Bigr)^2 .
> $$
>
> 2. The three pieces are $e^4(1 + \cos^2\theta)$ from the $s$-channel square, $2e^4\,\frac{4 + (1 + \cos\theta)^2}{(1 - \cos\theta)^2}$ from the $t$-channel square, and $-2e^4\,\frac{(1 + \cos\theta)^2}{1 - \cos\theta}$ from the interference term.
> 3. At $m = 0$ the two squares are the functions of [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-4|Theorem §C8a.14.4]] and [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-5|Theorem §C8a.14.5]]: $F(s, t, u)$ and $F(t, s, u)$ in the notation of [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-6|Theorem §C8a.14.6]], one obtained from the other by exchanging $s$ and $t$. The interference term $\frac{4e^4u^2}{st}$ is symmetric under this exchange.
>
> The second form of the first display is the one printed in PS Problem 5.2, and the first, with $2e^4 = 32\pi^2\alpha^2$, is Yu's (8.471).
>
> *Model:* as [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-2|Theorem §C8a.20.2]]; *applies:* order $\alpha^2$, unpolarized, $m = 0$ (valid for $E_{\rm cm} \gg m$ away from $\theta = 0$), centre-of-mass frame for the forms in $\theta$.
>
> *Source: written here from [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]] and [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-1|Theorem §C8a.20.1]] · PS Problem 5.2, p. 170 ("You may work in the limit $E_{\rm cm} \gg m_e$ … You should be able to cast the differential cross section into the form $\frac{d\sigma}{d\cos\theta} = \frac{\pi\alpha^2}{s}\bigl[u^2\bigl(\frac1s + \frac1t\bigr)^2 + \bigl(\frac ts\bigr)^2 + \bigl(\frac st\bigr)^2\bigr]$. Rewrite this formula in terms of $\cos\theta$ and graph it") · Yu, Exercise 8.3(a), eq. (8.471) (page image checked) · numerical check: `qft-C/tools/hw12/verify.py`*

^thm-c8a-20-4

> [!derivation]- Derivation
> **Step 1** ($m = 0$). [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]] becomes $2e^4\bigl[\frac{t^2 + u^2}{s^2} + \frac{s^2 + u^2}{t^2} + \frac{2u^2}{st}\bigr]$.
>
> **Step 2** (collect $u^2$). $\frac{u^2}{s^2} + \frac{u^2}{t^2} + \frac{2u^2}{st} = u^2\bigl(\frac1s + \frac1t\bigr)^2$; the remaining terms are $\frac{t^2}{s^2} + \frac{s^2}{t^2}$.
>
> **Step 3** (the cross section). By [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-1|Theorem §C8a.20.1]], $\frac{d\sigma}{d\Omega} = \frac{1}{64\pi^2s}\cdot2e^4[\cdots] = \frac{e^4}{32\pi^2s}[\cdots]$. The amplitude does not depend on the azimuth, so $\frac{d\sigma}{d\cos\theta} = 2\pi\frac{d\sigma}{d\Omega} = \frac{e^4}{16\pi s}[\cdots]$, and $e^4 = 16\pi^2\alpha^2$ gives $\frac{\pi\alpha^2}{s}[\cdots]$.
>
> **Step 4** (the angle). With $c \equiv \cos\theta$: $\frac ts = -\frac{1 - c}{2}$, $\frac us = -\frac{1 + c}{2}$. The three pieces are $2e^4\frac{t^2 + u^2}{s^2} = e^4(1 + c^2)$, $2e^4\frac{s^2 + u^2}{t^2} = 2e^4\frac{4 + (1 + c)^2}{(1 - c)^2}$ and $\frac{4e^4u^2}{st} = -2e^4\frac{(1 + c)^2}{1 - c}$. Over the common denominator $(1 - c)^2$ the numerator is $(1 + c^2)(1 - c)^2 + 8 + 2(1 + c)^2 - 2(1 + c)^2(1 - c) = c^4 + 6c^2 + 9 = (3 + c^2)^2$.
>
> **What the derivation shows.**
> - At $m = 0$ the whole spin average is a perfect square in the angle.
> - The massless form fails near $\theta = 0$ only through $t \to 0$, which is also where the first-order formula with the mass diverges (next remark).

^der-c8a-20-4

*Uses:* [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]], [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-1|Theorem §C8a.20.1]], [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-7|Theorem §C8a.14.7]]

![[ph-qft-c8a-20-1.svg]]
*ADDED figure (not in the sources): the spin-averaged squared amplitude of massless Bhabha scattering in units of $e^4$ against $\cos\theta$ (black), and its three pieces ([[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-4|Corollary §C8a.20.4]], 2): the $t$-channel square (red), which carries the forward peak; the $s$-channel square (blue), $1 + \cos^2\theta$, which is all there is for $e^+e^- \to \mu^+\mu^-$; and the interference term (green, dashed), which is negative. The curves are cut off at $\cos\theta = 0.55$; all but the blue one grow without bound as $\cos\theta \to 1$.*

> [!remark] Remark: Why the cross section diverges in the forward direction
> (Not part of the solution; written here.) PS Problem 5.2 ends with the question which feature of the diagrams makes the cross section diverge as $\theta \to 0$. The $t$-channel diagram has the photon propagator $\frac1t$ with $t = -2|\mathbf p|^2(1 - \cos\theta) \to 0$ ([[§C8a.18 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-18-5|Theorem §C8a.18.5]]): as $\theta \to 0$ the exchanged photon comes close to its mass shell. Its square gives the term $\propto\frac{1}{t^2}$ of [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]] and the interference with the $s$-channel diagram the term $\propto\frac{1}{st}$; the $s$-channel square, with $s = E_{\rm cm}^2$ fixed, stays finite. So $\frac{d\sigma}{d\Omega} \propto \frac{1}{\theta^4}$ at small angles, with or without the mass; for $m = 0$ the coefficient is $\frac{16\alpha^2}{s\,\theta^4}$, from the $t$-channel square alone. This is the behaviour found in Lecture 21 for a photon exchanged in the $t$-channel ([[§C8a.13 The Cross Section for Electron–Muon Scattering#^thm-c8a-13-6|Theorem §C8a.13.6]], 1–2; [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-5|Theorem §C8a.14.5]], 3), with the same reading: a nearly real photon, a nearly classical process, and a large probability for a small deflection ([[§C8a.13 The Cross Section for Electron–Muon Scattering#^rem-c8a-13-2|§C8a.13, Remark: Barely hitting]]). In the backward direction nothing diverges: no diagram of Bhabha scattering has a propagator $\frac1u$.
>
> *Source: PS Problem 5.2, p. 170 ("What feature of the diagrams causes the differential cross section to diverge as $\theta \to 0$?"); §5.4, p. 157 ("The denominator … of the second involves $t$, which depends on angles and goes to zero as $\theta \to 0$") · PHY 513 Lecture 21, slides 14, 22, and recording, as cited in [[§C8a.13 The Cross Section for Electron–Muon Scattering#^thm-c8a-13-6|Theorem §C8a.13.6]] · the answer written here from [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]] (the small-angle coefficient checked numerically: `qft-C/tools/hw12/verify.py`)*

^rem-c8a-20-1

> [!theorem]- ★ Corollary §C8a.20.5: Electron–Electron Scattering by Crossing, with the Mass Neglected
> (Beyond the problem set; not part of the solution; written here.) For Møller scattering $e^-e^- \to e^-e^-$ at order $e^2$ with $m = 0$, with $s$, $t$, $u$ the Mandelstam variables of that process ([[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-1|Theorem §C8b.12.1]]: $t = (p - p')^2$, $u = (p - k')^2$),
>
> $$
> \frac14\sum_{\rm spins}|\mathcal M|^2 = 2e^4\biggl[s^2\Bigl(\frac1t + \frac1u\Bigr)^2 + \Bigl(\frac tu\Bigr)^2 + \Bigl(\frac ut\Bigr)^2\biggr] :
> $$
>
> the massless Bhabha result of [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-4|Corollary §C8a.20.4]] with $s$ and $u$ exchanged.
> 1. The crossing moves the incoming positron to the final state as an electron and the outgoing positron to the initial state as an electron ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^pr-c8a-14-1|Principle §C8a.14.1]]); the $s$-channel diagram of Bhabha scattering becomes the $u$-channel diagram of Møller scattering, and the $t$-channel diagram stays a $t$-channel diagram.
> 2. Two fermions are crossed, so the sign factors of [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-3|Theorem §C8a.14.3]] multiply to $+1$.
> 3. The result is symmetric under $t \leftrightarrow u$, as it must be for two identical particles in the final state, and it diverges both forward ($t \to 0$) and backward ($u \to 0$).
>
> It equals the sum of the squares of the sixteen helicity amplitudes of [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-1|Theorem §C8b.12.1]] at $m = 0$, divided by $4$ (checked numerically).
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, unpolarized, $m = 0$ only, $t \neq 0$, $u \neq 0$.
>
> *Source: Yu, Exercise 8.3(b) ("利用交叉对称性，由上式求出 Møller 散射的非极化振幅模方"; the exercise states no result) · PS §5.4, p. 157 (Møller scattering involves $t$- and $u$-channel diagrams) · the formula written here by the substitution and checked numerically against the helicity amplitudes of `qft-C/tools/hw11/verify.py` and against an explicit spin sum: `qft-C/tools/hw12/verify.py`*

^thm-c8a-20-5

> [!remark]- Connections
> - The spin average that enters, and its three parts — [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-7|Theorem §C8a.19.7]], [[§C8a.19 Bhabha Scattering꞉ the Spin Average#^thm-c8a-19-6|Theorem §C8a.19.6]].
> - The centre-of-mass cross section in general and for equal masses — [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-4|Theorem §C6b.4.4]], [[§C6b.4 Two-Body Scattering Kinematics#^thm-c6b-4-9|Theorem §C6b.4.9]]; the equal-mass kinematics — [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-7|Theorem §C8a.14.7]].
> - The annihilation diagram alone and its cross section, $1 + \cos^2\theta$ at high energy — [[§C8a.8 The Unpolarized Cross Section for Muon Pair Production#^thm-c8a-8-4|Theorem §C8a.8.4]], [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-4|Theorem §C8a.14.4]].
> - The massless channel forms $F(s, t, u)$, $F(t, s, u)$ and the exchange of $s$ and $t$ — [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-6|Theorem §C8a.14.6]].
> - The forward peak of a $t$-channel photon and its reading — [[§C8a.13 The Cross Section for Electron–Muon Scattering#^thm-c8a-13-6|Theorem §C8a.13.6]], [[§C8a.13 The Cross Section for Electron–Muon Scattering#^rem-c8a-13-2|§C8a.13, Remark: Barely hitting]].
> - Two electrons: the helicity amplitudes whose squares add up to [[§C8a.20 Bhabha Scattering꞉ the Cross Section#^thm-c8a-20-5|★ Corollary §C8a.20.5]] at $m = 0$ — [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-1|Theorem §C8b.12.1]], [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-3|Theorem §C8b.12.3]], [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-4|Theorem §C8b.12.4]].
> - The procedure — [[P8 Unpolarized Cross Section from Diagrams#^p8-5|P8, step 5]], [[P8 Unpolarized Cross Section from Diagrams#^p8-6|P8, step 6]].
