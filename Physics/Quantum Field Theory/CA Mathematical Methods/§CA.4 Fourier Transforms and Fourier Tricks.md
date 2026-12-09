---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: CA
section: CA.4
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§CA.3 Products of Distributions and Operator-Valued Distributions]] · ↑ [[· CA Mathematical Methods]] · [[§CA.5 Contour Integration]] →

*Sources: the user's PHY 513 notes, App. A §§A.2–A.3, Ch. 4 §4.3 (the six rules; rule 5, integration by parts, is in §CA.2), Ch. 6 §6.3 (the four-dimensional transform) · standard results stated here, where marked: Stein & Shakarchi, Fourier Analysis (Princeton Lectures I), Ch. 5–6; Hörmander I, Ch. 7; Reed & Simon I, Ch. IX; DLMF §§10.9, 10.22.*

Every mode computation of [[· C2a The Quantum Scalar Field|C2a]] is a short sequence of Fourier moves: write a plane wave, exchange the $\mathbf x$- and $\mathbf p$-integrals, collect a $(2\pi)^3\delta^3$, relabel $\mathbf p \to -\mathbf p$, let a damping factor go to zero. This section states each move as a rule and says in what sense it holds: as an absolutely convergent integral for wave packets, as an identity in $\mathcal S'$ ([[§CA.2 Generalized Functions|§CA.2]]), or as a limit $\varepsilon \to 0^+$. One tool is used in advance: the Gaussian integral of [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-2|Theorem §CA.6.2]], 1, whose derivation does not use this section, enters the proofs of inversion (Theorem §CA.4.1) and of the plane-wave delta function (Theorem §CA.4.3). The section starts from the transform and the delta function of [[§B4.4 Fourier Transforms and the Delta Function#^def-b4-4-1|WO Def. §B4.4.1]] and [[§B4.4 Fourier Transforms and the Delta Function#^thm-b4-4-3|WO Theorem §B4.4.3]], in that subject's convention, and from Fubini's theorem ([[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]]). New here, beyond the user's six rules: inversion and Plancherel on $\mathcal S$, the transform of distributions, the plane-wave delta function with the reason it is not a convergent integral, the exchange of integrals as Fubini for wave packets, changes of variable, and transforms of Lorentz-invariant functions. Integration by parts with a delta function is a rule of generalized functions ([[§CA.2 Generalized Functions|§CA.2]]); damping factors and the $i\varepsilon$ limits of the propagator denominators, which also need contour integration, are [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions|§CA.7]].

## Conventions

> [!definition] Definition §CA.4.1: Fourier Transform in Space and Spacetime
> In space and in spacetime, with $p\cdot x = p^0t - \mathbf p\cdot\mathbf x$,
>
> $$
> f(\mathbf x) = \int\frac{d^3k}{(2\pi)^3}\,\tilde f(\mathbf k)\,e^{i\mathbf k\cdot\mathbf x}, \quad \tilde f(\mathbf k) = \int d^3x\,f(\mathbf x)\,e^{-i\mathbf k\cdot\mathbf x}; \qquad f(x) = \int\frac{d^4p}{(2\pi)^4}\,\tilde f(p)\,e^{-ip\cdot x}, \quad \tilde f(p) = \int d^4x\,f(x)\,e^{ip\cdot x} .
> $$
>
> All factors of $2\pi$ sit with the momentum integral. The phase $e^{-ip\cdot x} = e^{-ip^0t}\,e^{+i\mathbf p\cdot\mathbf x}$ has opposite signs on time and space.
>
> *Source: the user's PHY 513 notes, Ch. 6 §6.3 (Definition "Conventions") · PS §2.4, eq. (2.57) · Yu, same convention*

^def-ca-4-1

> [!caution] Caution: Two conventions in the vault
> Oscillations and waves ([[§B4.4 Fourier Transforms and the Delta Function#^def-b4-4-1|WO Def. §B4.4.1]]) puts $1/2\pi$ in the forward transform and synthesizes from $e^{+i\omega t}$, the engineering time dependence of that subject. Here the time factor is the positive-frequency $e^{-iEt}$ of quantum mechanics and the space factor is the $e^{+i\mathbf p\cdot\mathbf x}$ of the mode expansions; the opposite signs are the Minkowski metric, not an inconsistency. PS, Yu and the user's notes use the convention of Def. §CA.4.1; some books put $e^{+ip\cdot x}$ in the synthesis, which flips every sign below. Convert before combining formulas.

^cau-ca-4-1

## The transform on 𝒮 and on 𝒮′

> [!theorem] Theorem §CA.4.1: Fourier Inversion and Plancherel on 𝒮
> In the spatial convention of [[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]] (the spacetime case is the same with four variables):
> 1. $f \mapsto \tilde f$ maps $\mathcal S(\mathbb R^3)$ onto $\mathcal S(\mathbb R^3)$, continuously, and $f(\mathbf x) = \int\frac{d^3k}{(2\pi)^3}\tilde f(\mathbf k)e^{i\mathbf k\cdot\mathbf x}$, both integrals absolutely convergent.
> 2. *(Multiplication formula)* $\int d^3k\,\tilde f(\mathbf k)\,g(\mathbf k) = \int d^3x\,f(\mathbf x)\,\tilde g(\mathbf x)$ for $f, g \in \mathcal S$.
> 3. *(Parseval–Plancherel)* $\int d^3x\,\overline{f}g = \int\frac{d^3k}{(2\pi)^3}\overline{\tilde f}\,\tilde g$; the transform extends to $L^2$, with $\int d^3x\,|f|^2 = \int\frac{d^3k}{(2\pi)^3}|\tilde f|^2$.
>
> *Source: standard; stated here in the field-theory convention (Stein & Shakarchi, Fourier Analysis, Ch. 5–6) · the same theorems in the WO convention: [[§B4.4 Fourier Transforms and the Delta Function#^thm-b4-4-1|WO Theorem §B4.4.1]], [[§B4.4 Fourier Transforms and the Delta Function#^thm-b4-4-4|WO Theorem §B4.4.4]]*

^thm-ca-4-1

> [!derivation]- Derivation
> **Step 1** ($\mathcal S \to \mathcal S$). Integration by parts (no boundary terms for $f \in \mathcal S$) gives $\int d^3x\,(\partial_jf)e^{-i\mathbf k\cdot\mathbf x} = ik_j\tilde f$, and differentiation under the integral ([[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], 2) gives $\partial_{k_j}\tilde f = \int d^3x\,(-ix_j)f\,e^{-i\mathbf k\cdot\mathbf x}$. So $k^\alpha\partial_k^\beta\tilde f$ is the transform of a finite combination of $x^\gamma\partial^\delta f$, each in $\mathcal S \subset L^1$, hence bounded: $\|\tilde f\|_{\alpha,\beta} \le C\sum\|f\|_{\gamma,\delta}$ with $|\gamma| \le |\beta| + 4$ (four extra powers of $|\mathbf x|$ make $\int d^3x$ converge). So $\tilde f \in \mathcal S$, continuously.
>
> **Step 2** (regulate the synthesis). For $f \in \mathcal S$ and $\varepsilon > 0$ put $I_\varepsilon(\mathbf x) = \int\frac{d^3k}{(2\pi)^3}\tilde f(\mathbf k)e^{i\mathbf k\cdot\mathbf x}e^{-\varepsilon\mathbf k^2}$. Insert $\tilde f(\mathbf k) = \int d^3y\,f(\mathbf y)e^{-i\mathbf k\cdot\mathbf y}$; the double integral of $|f(\mathbf y)|e^{-\varepsilon\mathbf k^2}$ is finite, so Fubini ([[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]]) allows the exchange:
>
> $$
> I_\varepsilon(\mathbf x) = \int d^3y\,f(\mathbf y)\int\frac{d^3k}{(2\pi)^3}e^{-\varepsilon\mathbf k^2 + i\mathbf k\cdot(\mathbf x - \mathbf y)} = \int d^3y\,f(\mathbf y)\,\frac{e^{-(\mathbf x - \mathbf y)^2/4\varepsilon}}{(4\pi\varepsilon)^{3/2}} ,
> $$
>
> by the Gaussian integral [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-2|Theorem §CA.6.2]], 1 ($n = 3$, $s = \varepsilon$).
>
> **Step 3** (two limits of one quantity). The heat kernel $h_\varepsilon(\mathbf u) = (4\pi\varepsilon)^{-3/2}e^{-\mathbf u^2/4\varepsilon}$ is a nascent delta function ([[§CA.2 Generalized Functions#^thm-ca-2-5|Theorem §CA.2.5]], 3, with $\rho(\mathbf u) = (4\pi)^{-3/2}e^{-\mathbf u^2/4}$ and scale $\sqrt\varepsilon$), so with $\mathbf y = \mathbf x - \mathbf u$, $I_\varepsilon(\mathbf x) = \int d^3u\,h_\varepsilon(\mathbf u)f(\mathbf x - \mathbf u) \to f(\mathbf x)$. On the other hand $\tilde f \in L^1$ (Step 1) and $e^{-\varepsilon\mathbf k^2} \to 1$ under the bound $|\tilde f|$, so by dominated convergence $I_\varepsilon(\mathbf x) \to \int\frac{d^3k}{(2\pi)^3}\tilde f e^{i\mathbf k\cdot\mathbf x}$. The two limits are equal: inversion. Onto: every $g \in \mathcal S$ is the transform of $\check g(\mathbf x) = \int\frac{d^3k}{(2\pi)^3}g(\mathbf k)e^{i\mathbf k\cdot\mathbf x}$, which is in $\mathcal S$ by Step 1.
>
> **Step 4** (part 2). $\int d^3k\,g(\mathbf k)\int d^3x\,f(\mathbf x)e^{-i\mathbf k\cdot\mathbf x} = \int d^3x\,f(\mathbf x)\int d^3k\,g(\mathbf k)e^{-i\mathbf k\cdot\mathbf x}$, by Fubini ($\int\!\!\int|f||g| < \infty$).
>
> **Step 5** (part 3). Write $g$ by inversion and exchange (Fubini): $\int d^3x\,\overline{f(\mathbf x)}\int\frac{d^3k}{(2\pi)^3}\tilde g(\mathbf k)e^{i\mathbf k\cdot\mathbf x} = \int\frac{d^3k}{(2\pi)^3}\tilde g(\mathbf k)\,\overline{\int d^3x\,f(\mathbf x)e^{-i\mathbf k\cdot\mathbf x}} = \int\frac{d^3k}{(2\pi)^3}\tilde g\,\overline{\tilde f}$. The extension to $L^2$ uses density of $\mathcal S$ in $L^2$ and is quoted (Stein & Shakarchi, Real Analysis, Ch. 5).
>
> ⚑ By-product: no delta function appears; inversion is proved with a nascent one, the heat kernel. "$\int d^3x\,e^{i\mathbf k\cdot\mathbf x} = (2\pi)^3\delta^3(\mathbf k)$" is the shorthand for this proof → [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]].
>
> **What the derivation shows.**
> - All factors of $2\pi$ sit in the $\mathbf k$ measure, so Plancherel carries $(2\pi)^{-3}$ on the momentum side; this is the normalization of every $\int d^3p/(2\pi)^3$ in C2.
> - Assumption used: $f \in \mathcal S$ (or $L^1$ with $\tilde f \in L^1$); plane waves are not covered and need [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]].

^der-ca-4-1

*Uses:* [[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]], [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-2|Theorem §CA.6.2]], [[§CA.2 Generalized Functions#^thm-ca-2-5|Theorem §CA.2.5]], [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]]

> [!theorem] Theorem §CA.4.2: The Fourier Transform of Tempered Distributions
> For $T \in \mathcal S'$ the transform is $\tilde T[\varphi] \equiv T[\tilde\varphi]$ ([[§CA.2 Generalized Functions#^def-ca-2-10|Def. §CA.2.10]]). Then:
> 1. $\tilde T \in \mathcal S'$, and for $T = T_\psi$ with $\psi \in L^1$ it is the function transform: $\widetilde{T_\psi} = T_{\tilde\psi}$.
> 2. $T \mapsto \tilde T$ is a bijection of $\mathcal S'$, and $T_\varepsilon \to T$ implies $\tilde T_\varepsilon \to \tilde T$: a limit may be taken before or after transforming.
> 3. $\tilde\delta = 1$, and the transform of $1$ is $(2\pi)^n\delta^n$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]).
>
> *Source: the user's PHY 513 notes, App. A §A.4 (tempered distributions, $\tilde T[\varphi] = T[\tilde\varphi]$) · standard (Hörmander I, §7.1; Reed & Simon I, Ch. IX)*

^thm-ca-4-2

> [!derivation]- Derivation
> **Step 1** (part 1: tempered). Write $\mathcal F\varphi = \tilde\varphi$ and $\mathcal F^{-1}\varphi = \check\varphi$ for the transform and its inverse. $\varphi \mapsto \tilde\varphi$ is linear and continuous on $\mathcal S$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-1|Theorem §CA.4.1]], 1), so $\tilde T = T\circ\mathcal F$ is a continuous linear map on $\mathcal S$.
>
> **Step 2** (part 1: consistent). For $\psi \in L^1$ and $\varphi \in \mathcal S$, Fubini gives the multiplication formula of Theorem §CA.4.1, 2: $T_{\tilde\psi}[\varphi] = \int\tilde\psi\,\varphi = \int\psi\,\tilde\varphi = T_\psi[\tilde\varphi] = \widetilde{T_\psi}[\varphi]$. The definition is the only one consistent with functions.
>
> **Step 3** (part 2: inverse). With $\check\varphi$ the inverse transform, Theorem §CA.4.1 gives $\mathcal F\check\varphi = \varphi = \mathcal F^{-1}\tilde\varphi$. Define $\check T[\varphi] = T[\check\varphi]$. Then $\mathcal F^{-1}\tilde T[\varphi] = \tilde T[\check\varphi] = T[\mathcal F\check\varphi] = T[\varphi]$, and likewise in the other order.
>
> **Step 4** (part 2: limits). $\tilde T_\varepsilon[\varphi] = T_\varepsilon[\tilde\varphi] \to T[\tilde\varphi] = \tilde T[\varphi]$, because $\tilde\varphi$ is one fixed test function.
>
> **Step 5** (part 3). $\tilde\delta[\varphi] = \delta[\tilde\varphi] = \tilde\varphi(0) = \int d^nx\,\varphi(x)e^{-i0\cdot x} = T_1[\varphi]$.
>
> **What the derivation shows.**
> - The transform of a distribution is defined, like every operation, by moving it onto the test function; continuity in $\varepsilon$ costs nothing (Step 4). This is why an $i\varepsilon$ expression may be transformed first and $\varepsilon \to 0$ taken afterwards ([[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-5|Theorem §CA.7.5]], [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-6|Theorem §CA.7.6]]).

^der-ca-4-2

*Uses:* [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-1|Theorem §CA.4.1]], [[§CA.2 Generalized Functions#^def-ca-2-10|Def. §CA.2.10]], [[§CA.2 Generalized Functions#^def-ca-2-3|Def. §CA.2.3]], [[§CA.2 Generalized Functions#^def-ca-2-4|Def. §CA.2.4]]

> [!theorem] Theorem §CA.4.3: Plane Waves Integrate to a Delta Function
> As tempered distributions in $\mathbf k$ (respectively $p$),
>
> $$
> \int d^nx\,e^{i\mathbf k\cdot\mathbf x} = (2\pi)^n\delta^n(\mathbf k), \qquad \int d^4x\,e^{ip\cdot x} = (2\pi)^4\delta^4(p) .
> $$
>
> Meaning: for every $\varphi \in \mathcal S$, $\int d^nx\bigl[\int d^nk\,\varphi(\mathbf k)e^{i\mathbf k\cdot\mathbf x}\bigr] = (2\pi)^n\varphi(\mathbf 0)$, with the $\mathbf k$-integral done first. The $\mathbf x$-integral by itself converges for no $\mathbf k$; the identity is the limit of the box integrals $\int_{[-L, L]^n}$ as $L \to \infty$, and of $\int d^nx\,e^{i\mathbf k\cdot\mathbf x - \varepsilon\mathbf x^2}$ as $\varepsilon \to 0^+$.
>
> *Source: the user's PHY 513 notes, App. A §A.2 (Rule 1), §A.4 (Derivation "Three examples, in order of generality"), Ch. 4 §4.3 (rule 1) · standard*

^thm-ca-4-3

> [!derivation]- Derivation
> **Step 1** (not a convergent integral). $|e^{i\mathbf k\cdot\mathbf x}| = 1$ is not integrable over $\mathbb R^n$. In one dimension the box integral is $\int_{-L}^{L}e^{ikx}dx = 2\sin(kL)/k$ for $k \ne 0$, which oscillates between $\pm2/|k|$ without a limit as $L \to \infty$, and $2L \to \infty$ for $k = 0$. So the left side is not a function of $\mathbf k$.
>
> **Step 2** (the meaning). For a Schwartz function $\varphi(\mathbf k)$, the pairing is $\int d^nk\,\varphi(\mathbf k)\int d^nx\,e^{i\mathbf k\cdot\mathbf x} \equiv (2\pi)^n\int d^nx\,\check\varphi(\mathbf x)$ with $(2\pi)^n\check\varphi(\mathbf x) = \int d^nk\,\varphi(\mathbf k)e^{i\mathbf k\cdot\mathbf x}$ (the inverse transform), the order that converges. By Fourier inversion ([[§B4.4 Fourier Transforms and the Delta Function#^thm-b4-4-1|WO Theorem §B4.4.1]], rewritten in the convention of [[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]]; or [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-1|Theorem §CA.4.1]]: $\int d^nx\,\check\varphi(\mathbf x) = \tilde{\check\varphi}(\mathbf 0) = \varphi(\mathbf 0)$), $(2\pi)^n\int d^nx\,\check\varphi(\mathbf x) = (2\pi)^n\varphi(\mathbf 0)$, which is $(2\pi)^n\delta^n[\varphi]$. A Gaussian convergence factor makes the same statement concrete ([[§B4.4 Fourier Transforms and the Delta Function#^thm-b4-4-3|WO Theorem §B4.4.3]], 4).
>
> **Step 3** (the Gaussian regulator). $\int d^nx\,e^{-\varepsilon\mathbf x^2 + i\mathbf k\cdot\mathbf x} = (\pi/\varepsilon)^{n/2}e^{-\mathbf k^2/4\varepsilon} = (2\pi)^nh_\varepsilon(\mathbf k)$, with $h_\varepsilon$ the heat kernel of Theorem §CA.4.1, Step 3 ([[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-2|Theorem §CA.6.2]], 1, multiplied by $(2\pi)^n$, with $\mathbf x$ and $\mathbf k$ exchanged). $h_\varepsilon \to \delta^n$ ([[§CA.2 Generalized Functions#^thm-ca-2-5|Theorem §CA.2.5]], 3); and $e^{-\varepsilon\mathbf x^2} \to 1$ in $\mathcal S'$ by dominated convergence, so by [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]], 2 the regulated transforms converge to the transform of $1$. Both limits are $(2\pi)^n\delta^n$.
>
> **Step 4** (four dimensions). $e^{ip\cdot x} = e^{ip^0t}e^{-i\mathbf p\cdot\mathbf x}$ factorizes into four one-dimensional exponentials; the minus sign on the spatial part is the change of variables $\mathbf p \to -\mathbf p$, under which $\delta^3$ is even ([[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], 1, $|\det| = 1$). So $\int d^4x\,e^{ip\cdot x} = (2\pi)^4\delta(p^0)\delta^3(\mathbf p)$.
>
> **What the derivation shows.**
> - The plane-wave delta function is Fourier inversion, and "do the $\mathbf x$-integral first" is shorthand for "pair with a test function in $\mathbf k$ and integrate $\mathbf x$ last".
> - Different regulators (Gaussian, box) give the same distribution; they differ only in what they assign to the meaningless $\delta^n(\mathbf 0)$: the box gives the volume ([[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-3|Theorem §CA.3.3]]).

^der-ca-4-3

*Uses:* [[§B4.4 Fourier Transforms and the Delta Function#^thm-b4-4-1|WO Theorem §B4.4.1]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-1|Theorem §CA.4.1]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]], [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-2|Theorem §CA.6.2]], [[§CA.2 Generalized Functions#^thm-ca-2-5|Theorem §CA.2.5]], [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]]

> [!derivation]- Derivation (second route: the box)
> **Step 1** (split off a Gaussian). In one dimension, for $\varphi \in \mathcal S$ write $\varphi(k) = \varphi(0)e^{-k^2} + k\,\psi(k)$; $\psi(k) = [\varphi(k) - \varphi(0)e^{-k^2}]/k$ is smooth (the bracket vanishes at $k = 0$) and decays with its derivative.
>
> **Step 2** (the remainder vanishes: Riemann–Lebesgue). $\int dk\,k\psi(k)\frac{2\sin kL}{k} = 2\int dk\,\psi(k)\sin kL = \Bigl[-\frac{2\psi\cos kL}{L}\Bigr]_{-\infty}^{\infty} + \frac2L\int dk\,\psi'(k)\cos kL$, bounded by $\frac2L\int|\psi'| \to 0$.
>
> **Step 3** (the Gaussian term). $J(L) = \int dk\,e^{-k^2}\frac{2\sin kL}{k}$ has $J(0) = 0$ and, differentiating under the integral (bound $2e^{-k^2}$; [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], 2), $J'(L) = \int dk\,e^{-k^2}2\cos kL = 2\sqrt\pi\,e^{-L^2/4}$ (the Gaussian integral [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-2|Theorem §CA.6.2]], 1 with $n = 1$, $s = 1$, $x = L$, multiplied by $2\pi$ and by $2$ for $2\cos kL = e^{ikL} + e^{-ikL}$). So $J(L) = 2\sqrt\pi\int_0^Le^{-s^2/4}ds \to 2\sqrt\pi\cdot\sqrt\pi = 2\pi$.
>
> **Step 4** (assemble). $\int dk\,\varphi(k)\int_{-L}^{L}dx\,e^{ikx} \to 2\pi\varphi(0)$. In $n$ dimensions the box is a product of one-dimensional boxes; for a product $\varphi = \varphi_1(k_1)\cdots\varphi_n(k_n)$ the pairing factorizes into $n$ one-dimensional pairings, each tending to $2\pi\varphi_i(0)$ by Steps 1–3, so the limit is $(2\pi)^n\varphi(\mathbf 0)$. For a general $\varphi \in \mathcal S(\mathbb R^n)$ the box is bounded, $|\varphi|$ is integrable and $|e^{i\mathbf k\cdot\mathbf x}| = 1$, so Fubini ([[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]]) gives, with $(2\pi)^n\check\varphi(\mathbf x) = \int d^nk\,\varphi(\mathbf k)e^{i\mathbf k\cdot\mathbf x}$ as in Step 2 of the first derivation,
>
> $$
> \int d^nk\,\varphi(\mathbf k)\int_{[-L, L]^n}d^nx\,e^{i\mathbf k\cdot\mathbf x} = (2\pi)^n\int_{[-L, L]^n}d^nx\,\check\varphi(\mathbf x) \longrightarrow (2\pi)^n\int d^nx\,\check\varphi(\mathbf x) = (2\pi)^n\varphi(\mathbf 0) ,
> $$
>
> the limit by dominated convergence ($\check\varphi \in \mathcal S \subset L^1$, [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-1|Theorem §CA.4.1]], 1; [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]]) and the last equality by inversion. So the box limit holds for every test function in every dimension; the route that does not use Fourier inversion (Steps 1–3) covers $n = 1$ and products of one-dimensional test functions.
> <!-- S6 (2026-11-12): the former sketch ("finite sums of products approximate every Schwartz function") needs the density of such sums in 𝒮(ℝⁿ) together with a bound on the box pairings that is uniform in L; neither is in the Math vault (searched Functional Analysis 556, Measure Theory 551, Multivariable Analysis 452 for "dense", "tensor", "Schwartz", "Stone–Weierstrass"). Replaced by the Fubini argument above, which is complete. -->
>
> **What the derivation shows.**
> - The box regulator converges to the same distribution; at $\mathbf k = \mathbf 0$ it equals $(2L)^n$, the volume of the box, which is the $\delta^n(\mathbf 0) \to V$ of [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-3|Theorem §CA.3.3]].
> - Step 2 is the Riemann–Lebesgue lemma: rapidly oscillating phases integrate to zero against smooth functions.
>
> *Source: standard; stated here*

^der-ca-4-3b

*Uses:* [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-2|Theorem §CA.6.2]], [[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-1|Theorem §CA.4.1]]

> [!theorem] Theorem §CA.4.4: Rules of the Fourier Transform
> 1. *Plane-wave delta functions:* $\int d^3x\,e^{i\mathbf k\cdot\mathbf x} = (2\pi)^3\delta^3(\mathbf k)$ and $\int d^4x\,e^{ip\cdot x} = (2\pi)^4\delta^4(p)$; the pairs of Def. §CA.4.1 are inverse to each other.
> 2. *Derivatives:* $\partial_\mu \leftrightarrow -ip_\mu$, so $\partial^2 \leftrightarrow -p^2$ and $\partial^2 + m^2 \leftrightarrow m^2 - p^2$.
> 3. *Convolution:* if $h(x) = \int d^4y\,D(x - y)\,j(y)$, then $\tilde h(p) = \tilde D(p)\,\tilde j(p)$.
> 4. *Reality and invariance:* $f$ real $\Rightarrow$ $\tilde f(-p) = \overline{\tilde f(p)}$; $f$ a Lorentz scalar $\Rightarrow$ $\tilde f$ a Lorentz scalar.
>
> All hold in the sense of generalized functions ([[§CA.2 Generalized Functions#^def-ca-2-2|Def. §CA.2.2]]); the precise conditions are Theorem §CA.4.5.
>
> *Source: the user's PHY 513 notes, Ch. 6 §6.3 (Derivation "The rules"), Ch. 4 §4.3 (rules 1 and 4), App. A §A.2*

^thm-ca-4-4

> [!derivation]- Derivation
> **Step 1** (rule 1). In one dimension $\int ds\,e^{iks} = 2\pi\delta(k)$ ([[§B4.4 Fourier Transforms and the Delta Function#^thm-b4-4-3|WO Theorem §B4.4.3]], 4, with $\omega \to k$, $t \to s$; the sign in the exponent is irrelevant since $\delta$ is even). The integral over $d^3x$ or $d^4x$ factorizes into three or four such integrals: $\int d^4x\,e^{ip\cdot x} = \int dt\,e^{ip^0t}\prod_{i=1}^3\int dx^i\,e^{-ip^ix^i} = (2\pi)^4\delta(p^0)\delta^3(\mathbf p)$. As a statement against test functions this is [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]].
>
> **Step 2** (inversion). Insert the synthesis into the analysis formula: $\int d^4x\,e^{ip\cdot x}\int\frac{d^4q}{(2\pi)^4}\tilde f(q)e^{-iq\cdot x} = \int\frac{d^4q}{(2\pi)^4}\tilde f(q)\,(2\pi)^4\delta^4(p - q) = \tilde f(p)$, the $x$ integral done first by Step 1.
>
> **Step 3** (rule 2). $\partial_0e^{-ip\cdot x} = -ip^0e^{-ip\cdot x} = -ip_0e^{-ip\cdot x}$; $\partial_ie^{+i\mathbf p\cdot\mathbf x} = +ip^ie^{i\mathbf p\cdot\mathbf x} = -ip_ie^{i\mathbf p\cdot\mathbf x}$ (lowering a spatial index changes its sign). So $\partial_\mu \to -ip_\mu$ for all four components, and $\partial^2 = \partial_\mu\partial^\mu \to (-ip_\mu)(-ip^\mu) = -p^2$.
>
> ⚑ By-product: the opposite signs in the phase are what let one formula cover all four components; with $\partial^2 + m^2 \to m^2 - p^2$, the Klein–Gordon operator is multiplication by a function that vanishes exactly on the mass shell → [[§CA.4 Fourier Transforms and Fourier Tricks#^rem-ca-4-1|Remark: A linear equation becomes algebra]].
>
> **Step 4** (rule 3). $\tilde h(p) = \int d^4x\,e^{ip\cdot x}\int d^4y\,D(x - y)j(y)$. Substitute $x = u + y$ at fixed $y$ (Jacobian 1), so $e^{ip\cdot x} = e^{ip\cdot u}e^{ip\cdot y}$: $\tilde h(p) = \int d^4y\,e^{ip\cdot y}j(y)\int d^4u\,e^{ip\cdot u}D(u) = \tilde j(p)\tilde D(p)$.
>
> **Step 5** (reality). Conjugate $\tilde f(p) = \int d^4x\,f(x)e^{ip\cdot x}$ with $f$ real: $\overline{\tilde f(p)} = \int d^4x\,f(x)e^{-ip\cdot x} = \tilde f(-p)$.
>
> **Step 6** (invariance). A scalar satisfies $f(\Lambda^{-1}x) = f(x)$. In $\tilde f(\Lambda p) = \int d^4x\,f(x)e^{i(\Lambda p)\cdot x}$ substitute $x = \Lambda y$: $|\det\Lambda| = 1$, $(\Lambda p)\cdot(\Lambda y) = p\cdot y$ ([[§B1.2 Lorentz Transformations and the Lorentz Group#^thm-b1-2-2|REL Theorem §B1.2.2]]), $f(\Lambda y) = f(y)$; so $\tilde f(\Lambda p) = \tilde f(p)$.
>
> **What the derivation shows.**
> - Every rule is a substitution or a factorization; the only analysis is in rule 1, which is a statement about generalized functions.
> - Used in: the Green's function as division by $m^2 - p^2$ ([[§C2b.1 Heisenberg Fields#^thm-c2b-1-3|Theorem §C2b.1.3]]), the canonical relations recovered from mode integrals ([[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-11|Theorem §C2b.5.11]]), the source transform $\tilde j$ ([[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-2|Theorem §C2b.9.2]]).

^der-ca-4-4

*Uses:* [[§B4.4 Fourier Transforms and the Delta Function#^thm-b4-4-3|WO Theorem §B4.4.3]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]], [[§B1.2 Lorentz Transformations and the Lorentz Group#^thm-b1-2-2|REL Theorem §B1.2.2]]

> [!remark] Remark: A linear equation becomes algebra
> By rule 2 a linear differential equation with constant coefficients becomes multiplication: the Klein–Gordon operator is multiplication by $m^2 - p^2$, which vanishes exactly on the mass shell. By rule 3 the Green's-function solution of a sourced equation is division by that factor. Both facts, and the trouble that the factor has zeros, are the subject of [[§C2b.6 Green's Functions and Contours|§C2b.6]]; a free field is a transform supported on the shell ([[§C2b.1 Heisenberg Fields#^thm-c2b-1-3|Theorem §C2b.1.3]]).
>
> *Source: the user's PHY 513 notes, Ch. 6 §6.3*

^rem-ca-4-1

> [!theorem] Theorem §CA.4.5: Translation, Phase, and the Rules in 𝒮′
> In the spacetime convention of [[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]]:
> 1. *(Translation ↔ phase)* $f(x - a)$ has the transform $e^{ip\cdot a}\tilde f(p)$.
> 2. *(Phase ↔ translation)* $e^{-iq\cdot x}f(x)$ has the transform $\tilde f(p - q)$.
> 3. *(The rules in $\mathcal S'$)* The derivative rule $\widetilde{\partial_\mu T} = -ip_\mu\tilde T$ holds for every $T \in \mathcal S'$; the convolution rule $\widetilde{D \ast  j} = \tilde D\,\tilde j$ holds for $D \in \mathcal S'$ and $j \in \mathcal S$, where $\tilde D\,\tilde j$ is the product of a distribution with a Schwartz function. Parts 1–2 hold for $T \in \mathcal S'$ with $T(x - a)$ as in [[§CA.2 Generalized Functions#^def-ca-2-11|Def. §CA.2.11]].
>
> *Source: the user's PHY 513 notes, Ch. 6 §6.3 (Derivation "The rules", 2 and 4) · standard (Hörmander I, §7.1)*

^thm-ca-4-5

> [!derivation]- Derivation
> **Step 1** (part 1). $\int d^4x\,f(x - a)e^{ip\cdot x}$; substitute $x = u + a$ (Jacobian $1$, domain $\mathbb R^4$ unchanged), so $e^{ip\cdot x} = e^{ip\cdot u}e^{ip\cdot a}$: the integral is $e^{ip\cdot a}\int d^4u\,f(u)e^{ip\cdot u} = e^{ip\cdot a}\tilde f(p)$.
>
> **Step 2** (part 2). $\int d^4x\,e^{-iq\cdot x}f(x)e^{ip\cdot x} = \int d^4x\,f(x)e^{i(p - q)\cdot x} = \tilde f(p - q)$.
>
> **Step 3** (derivative rule in $\mathcal S'$). Here the transform of a test function $\varphi(p)$ is $\tilde\varphi(x) = \int d^4p\,\varphi(p)e^{ip\cdot x}$, so $\partial_\mu\tilde\varphi(x) = \int d^4p\,\varphi(p)\,ip_\mu e^{ip\cdot x} = \mathcal F(ip_\mu\varphi)(x)$. Then, by the definition of the transform ([[§CA.2 Generalized Functions#^def-ca-2-10|Def. §CA.2.10]]; first and fourth equalities), of the derivative ([[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]]; second) and of the product with a smooth function ([[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]]; fifth),
>
> $$
> \widetilde{\partial_\mu T}[\varphi] = (\partial_\mu T)[\tilde\varphi] = -T[\partial_\mu\tilde\varphi] = -T\bigl[\mathcal F(ip_\mu\varphi)\,\bigr] = -\tilde T[ip_\mu\varphi] = (-ip_\mu\tilde T)[\varphi] .
> $$
>
> **Step 4** (convolution rule in $\mathcal S'$). With $(D \ast  j)(x) = D[j(x - \cdot)]$, a continuous polynomially bounded function (sub-step (a) below),
>
> $$
> \widetilde{D * j}[\varphi] = \int d^4x\,D\bigl[j(x - \cdot)\bigr]\tilde\varphi(x) = D\Bigl[\int d^4x\,j(x - \cdot)\,\tilde\varphi(x)\Bigr] ,
> $$
>
> the exchange of $D$ with the $x$-integral holding because the Riemann sums of the $x$-integral converge in $\mathcal S$ (sub-steps (b), (c) below). The function in brackets is, at the point $y$, $\int d^4x\,j(x - y)\int d^4p\,\varphi(p)e^{ip\cdot x} = \int d^4p\,\varphi(p)e^{ip\cdot y}\int d^4u\,j(u)e^{ip\cdot u} = \mathcal F(\tilde j\varphi)(y)$, with $x = u + y$ and Fubini. So $\widetilde{D * j}[\varphi] = D[\mathcal F(\tilde j\varphi)\,] = \tilde D[\tilde j\varphi] = (\tilde j\tilde D)[\varphi]$.
>
> *(a) $D \ast j$ is continuous and polynomially bounded.* By [[§CA.2 Generalized Functions#^lem-ca-2-1|Lemma §CA.2.1]], 1 there are $M$, $C$ with $|D[\varphi]| \le C\sum_{|\alpha|, |\beta| \le M}\|\varphi\|_{\alpha,\beta}$. For $\varphi_x(y) = j(x - y)$, $y^\alpha\partial_y^\beta\varphi_x(y) = (-1)^{|\beta|}y^\alpha(\partial^\beta j)(x - y)$, and $|y^\alpha| \le |y|^{|\alpha|} \le (|x| + |x - y|)^{|\alpha|} \le (1 + |x|)^{|\alpha|}(1 + |x - y|)^{|\alpha|}$, so
>
> $$
> \|\varphi_x\|_{\alpha,\beta} \le (1 + |x|)^{|\alpha|}\sup_z(1 + |z|)^{|\alpha|}|\partial^\beta j(z)| , \qquad |(D \ast j)(x)| \le C'(1 + |x|)^M .
> $$
>
> For continuity, $j(x' - y) - j(x - y) = \int_0^1ds\,(x' - x)\cdot\nabla j(x + s(x' - x) - y)$, so the same estimate applied to $\partial_ij$ gives $\|\varphi_{x'} - \varphi_x\|_{\alpha,\beta} \le |x' - x|\,C''(1 + |x| + |x' - x|)^{|\alpha|} \to 0$ as $x' \to x$, and $(D \ast j)(x') \to (D \ast j)(x)$ by the bound on $D$.
>
> *(b) Riemann sums converge in $\mathcal S$.* Write $g = \tilde\varphi \in \mathcal S$. For $0 < h \le 1$ and $n \in \mathbb Z^4$ let $Q_n$ be the cube of side $h$ with corner $hn$, and put $S_h(y) = \sum_nh^4\,j(hn - y)\,g(hn)$, $I(y) = \int d^4x\,j(x - y)\,g(x)$. Fix $\alpha$, $\beta$ and let $F(x, y) = y^\alpha\partial_y^\beta\bigl[j(x - y)\bigr]g(x)$. By the inequality of (a) and the decay of $g$ and $\nabla g$, $|F(x, y)| + |\nabla_xF(x, y)| \le A(1 + |x|)^{-5}$ for all $x$, $y$; with this majorant the derivatives $\partial_y^\beta$ pass under the sum and the integral ([[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], 2), and
>
> $$
> y^\alpha\partial_y^\beta\bigl[S_h - I\bigr](y) = \sum_n\int_{Q_n}d^4x\,\bigl[F(hn, y) - F(x, y)\bigr] .
> $$
>
> For $x \in Q_n$, $|x - hn| \le 2h$ (the diagonal of the cube), so $|F(hn, y) - F(x, y)| \le 2h\sup_{Q_n}|\nabla_xF(\cdot, y)| \le 2hA\sup_{x'' \in Q_n}(1 + |x''|)^{-5} \le 2hA\,3^5(1 + |x|)^{-5}$; the last step uses $1 + |x''| \ge (1 + |x|)/3$ for two points at distance at most $2$ (if $|x| \le 2$ the right side is at most $1$; if $|x| > 2$, $1 + |x''| \ge |x| - 1 \ge (1 + |x|)/3$). Hence
>
> $$
> \|S_h - I\|_{\alpha,\beta} \le 2h\,3^5A\int\frac{d^4x}{(1 + |x|)^5} \longrightarrow 0 \qquad (h \to 0) ,
> $$
>
> the integral being finite ($2\pi^2\int_0^\infty r^3dr/(1 + r)^5$). The same majorant shows that the partial sums of $S_h$ converge to $S_h$ in $\mathcal S$ (the tail is at most $3^5A\int_{|x| \ge \rho}d^4x\,(1 + |x|)^{-5}$), so by linearity and continuity of $D$, $D[S_h] = \sum_nh^4\,g(hn)\,(D \ast j)(hn)$.
>
> *(c) The limit.* By (b), $D[S_h] \to D[I]$. On the other side, $G = g\cdot(D \ast j)$ is continuous with $|G(x)| \le A'(1 + |x|)^{-5}$ by (a), and $\sum_nh^4G(hn) = \int d^4x\,G_h(x)$ with the step function $G_h = G(hn)$ on $Q_n$; $G_h(x) \to G(x)$ for every $x$ by continuity, and $|G_h(x)| \le 3^5A'(1 + |x|)^{-5}$, so by dominated convergence ([[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]]) $\sum_nh^4G(hn) \to \int d^4x\,G(x)$. Therefore $\int d^4x\,D[j(x - \cdot)]\,\tilde\varphi(x) = D\bigl[\int d^4x\,j(x - \cdot)\,\tilde\varphi(x)\bigr]$.
>
> **What the derivation shows.**
> - These are the precise conditions behind the rules of [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-4|Theorem §CA.4.4]]: the derivative rule always holds, the convolution rule whenever one factor is a test function, as every physical source is.
> - Translation invariance of a two-point function, $D(x - y)$, is part 1 in the form "a function of $x - y$ has a transform carrying $e^{ip\cdot(x - y)}$".

^der-ca-4-5

*Uses:* [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]], [[§CA.2 Generalized Functions#^def-ca-2-7|Def. §CA.2.7]], [[§CA.2 Generalized Functions#^def-ca-2-8|Def. §CA.2.8]], [[§CA.2 Generalized Functions#^def-ca-2-10|Def. §CA.2.10]], [[§CA.2 Generalized Functions#^def-ca-2-11|Def. §CA.2.11]], [[§CA.2 Generalized Functions#^lem-ca-2-1|Lemma §CA.2.1]], [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], [[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]]

## Tricks in mode computations

> [!theorem] Theorem §CA.4.6: Changes of Integration Variable: Relabelling, Shifting, Rescaling, Rotating
> For an integral over all of $\mathbb R^n$ that converges absolutely, or for the pairing of a tempered distribution with a test function ([[§CA.2 Generalized Functions#^def-ca-2-11|Def. §CA.2.11]]):
> 1. *(Relabel)* $\int d^np\,F(\mathbf p) = \int d^np\,F(-\mathbf p)$;
> 2. *(Shift)* $\int d^np\,F(\mathbf p) = \int d^np\,F(\mathbf p + \mathbf a)$;
> 3. *(Rescale)* $\int d^np\,F(\mathbf p) = |\lambda|^n\int d^np\,F(\lambda\mathbf p)$ for $\lambda \ne 0$;
> 4. *(Rotate, boost)* $\int d^3p\,F(\mathbf p) = \int d^3p\,F(R\mathbf p)$ for a rotation $R$, and $\int d^4p\,F(p) = \int d^4p\,F(\Lambda p)$ for a Lorentz transformation $\Lambda$.
>
> The domain is unchanged; what changes is the integrand's argument: phases $\mathbf p\cdot\mathbf x \to -\mathbf p\cdot\mathbf x$, operator labels $\mathbf p \to -\mathbf p$, while $E_{-\mathbf p} = E_{R\mathbf p} = E_{\mathbf p}$.
>
> *Source: the user's PHY 513 notes, Ch. 4 §4.3 (rule 3: relabelling), App. A §A.3 ("Why the axis may be chosen") · [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]]*

^thm-ca-4-6

> [!derivation]- Derivation
> **Step 1** (the formula). For an invertible affine map $\mathbf p = L\mathbf q + \mathbf a$, the change of variables theorem ([[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]], on balls of growing radius, then dominated convergence) gives $\int d^np\,F(\mathbf p) = |\det L|\int d^nq\,F(L\mathbf q + \mathbf a)$, and $L\mathbb R^n + \mathbf a = \mathbb R^n$: the domain is unchanged.
>
> **Step 2** (the Jacobians). $L = -\mathbb 1$: $|\det L| = |(-1)^n| = 1$. Shift: $L = \mathbb 1$. Rescale: $L = \lambda\mathbb 1$, $|\det L| = |\lambda|^n$. Rotation: $\det R = 1$. Lorentz: $\Lambda^{\mathsf T}g\Lambda = g$ gives $(\det\Lambda)^2 = 1$.
>
> **Step 3** (orientation, in one dimension). Substituting $p = -q$ turns $\int_{-\infty}^{\infty}dp$ into $\int_{\infty}^{-\infty}(-dq)$, and the sign of $dp = -dq$ and the reversed limits cancel: $\int_{-\infty}^{\infty}dq$. This cancellation is the absolute value in $|\det L|$.
>
> **Step 4** (what changes). $E_{\mathbf p} = \sqrt{\mathbf p^2 + m^2}$ depends on $|\mathbf p|$, and $|-\mathbf p| = |R\mathbf p| = |\mathbf p|$. Everything else that depends on $\mathbf p$, an exponent or an operator label, is evaluated at the new argument, and must be carried along.
>
> **Step 5** (distributions). For a pairing $T[\varphi]$, the same substitution is [[§CA.2 Generalized Functions#^def-ca-2-11|Def. §CA.2.11]] with $A = L$.
>
> **What the derivation shows.**
> - Any measure- and domain-preserving map of a dummy variable is allowed; "choose the polar axis along $\mathbf r$" ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-8|Theorem §CA.4.8]]) and "choose the frame" ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-9|Theorem §CA.4.9]]) are instances.
> - The one thing to track is the label: a dropped sign turns $[\hat a_{\mathbf p}, \hat a^\dagger_{-\mathbf p}]$ into $[\hat a_{\mathbf p}, \hat a^\dagger_{\mathbf p}]$ and creates a spurious $\delta^3(\mathbf 0)$ ([[§C2a.2 Mode Expansion and the Mode Algebra#^lem-c2a-2-1|Lemma §C2a.2.1]]).
> - A box of side $L$ is not shift invariant unless the functions are periodic, which is why [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-3|Theorem §CA.3.3]] uses periodic boundary conditions.

^der-ca-4-6

*Uses:* [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]], [[§CA.2 Generalized Functions#^def-ca-2-11|Def. §CA.2.11]]

> [!theorem] Theorem §CA.4.7: Exchanging the Space and Momentum Integrals
> Let $A, B \in \mathcal S(\mathbb R^3)$ (wave packets), $a(\mathbf x) = \int\frac{d^3p}{(2\pi)^3}A(\mathbf p)e^{i\mathbf p\cdot\mathbf x}$ and $b(\mathbf x) = \int\frac{d^3q}{(2\pi)^3}B(\mathbf q)e^{i\mathbf q\cdot\mathbf x}$. Then, every integral converging absolutely,
>
> $$
> \int d^3x\,a(\mathbf x)\,b(\mathbf x) = \int\frac{d^3p}{(2\pi)^3}\,A(\mathbf p)\,B(-\mathbf p) .
> $$
>
> The physicists' route (exchange the order, do $\int d^3x$ first to get $(2\pi)^3\delta^3(\mathbf p + \mathbf q)$, then set $\mathbf q = -\mathbf p$) computes the same number. Phases $e^{\mp iE_{\mathbf p}t}$ ride along inside $A$, $B$ (the split-exponential rule). For coefficients that are not wave packets, such as $\hat a_{\mathbf p}$, the identity holds after smearing them with test functions.
>
> *Source: the user's PHY 513 notes, Ch. 4 §4.3 (rules 1–3 of "The six rules"; Caution "Where the errors live") · justified here (standard: Fubini)*

^thm-ca-4-7

> [!derivation]- Derivation
> **Step 1** (wave packets in space). $a$ and $b$ are inverse transforms of Schwartz functions, hence Schwartz ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-1|Theorem §CA.4.1]], 1); $ab \in \mathcal S \subset L^1$, so the left side converges absolutely.
>
> **Step 2** (insert $b$, exchange). $\int d^3x\,a(\mathbf x)\,b(\mathbf x) = \int d^3x\,a(\mathbf x)\int\frac{d^3q}{(2\pi)^3}B(\mathbf q)e^{i\mathbf q\cdot\mathbf x}$. Since $\int\!\!\int d^3x\,d^3q\,|a(\mathbf x)||B(\mathbf q)| = \|a\|_{L^1}\|B\|_{L^1} < \infty$, Fubini ([[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]]) gives
>
> $$
> = \int\frac{d^3q}{(2\pi)^3}B(\mathbf q)\int d^3x\,a(\mathbf x)\,e^{i\mathbf q\cdot\mathbf x} .
> $$
>
> **Step 3** (the $\mathbf x$-integral is a transform). $\int d^3x\,a(\mathbf x)e^{i\mathbf q\cdot\mathbf x} = \int d^3x\,a(\mathbf x)e^{-i(-\mathbf q)\cdot\mathbf x} = \tilde a(-\mathbf q) = A(-\mathbf q)$, by inversion ($a = \check A$, so $\tilde a = A$).
>
> **Step 4** (relabel). $\int\frac{d^3q}{(2\pi)^3}B(\mathbf q)A(-\mathbf q)$; substitute $\mathbf q = -\mathbf p$ (Jacobian $|\det(-\mathbb 1)| = 1$, $\mathbb R^3 \to \mathbb R^3$; [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]], on balls of growing radius; the relabelling rule, [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]], 1): $\int\frac{d^3p}{(2\pi)^3}A(\mathbf p)B(-\mathbf p)$.
>
> **Step 5** (the physicists' route). Formally $\int d^3x\int\frac{d^3p}{(2\pi)^3}\frac{d^3q}{(2\pi)^3}A(\mathbf p)B(\mathbf q)e^{i(\mathbf p + \mathbf q)\cdot\mathbf x}$; the $\mathbf x$-integral is $(2\pi)^3\delta^3(\mathbf p + \mathbf q)$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]], a distribution in $\mathbf p + \mathbf q$ paired with the test function $A(\mathbf p)B(\mathbf q)$ at fixed $\mathbf p$), and the $\mathbf q$-integral sets $\mathbf q = -\mathbf p$: $\int\frac{d^3p}{(2\pi)^3}A(\mathbf p)B(-\mathbf p)$, the same result. Steps 2–4 are the proof that this bookkeeping is right.
>
> **Step 6** (with time; the split-exponential rule). At fixed $t$, put $A(\mathbf p) = \alpha(\mathbf p)e^{\mp iE_{\mathbf p}t}$ and $B(\mathbf q) = \beta(\mathbf q)e^{\mp iE_{\mathbf q}t}$; these are still Schwartz in $\mathbf p$ (for $m > 0$, $E_{\mathbf p}$ is smooth and its derivatives grow at most polynomially). After Step 4, $B(-\mathbf p)$ carries $E_{-\mathbf p} = E_{\mathbf p}$, since $E$ depends on $|\mathbf p|$ only, so the phases combine to $e^{\mp2iE_{\mathbf p}t}$, or to $1$ when one phase is conjugated: "the delta equates the frequencies".
>
> ⚑ By-product: when $A$ or $B$ is an unsmeared operator coefficient such as $\hat a_{\mathbf p}$, the identity holds as an identity of operator-valued distributions ([[§CA.3 Products of Distributions and Operator-Valued Distributions#^def-ca-3-1|Def. §CA.3.1]]); a product of two such coefficients at the same momentum, left unsmeared, is where a $\delta^3(\mathbf 0)$ appears → [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-2|Theorem §CA.3.2]], 3.
>
> **What the derivation shows.**
> - The exchange of integrals is Fubini for wave packets; the delta function is bookkeeping for one Fourier inversion.
> - Time phases ride along, and $E_{-\mathbf p} = E_{\mathbf p}$ is what makes the surviving phase $e^{\mp2iE_{\mathbf p}t}$ or $1$.
> - Assumption used: absolute integrability, i.e. wave packets; for plane-wave coefficients the identity is read after smearing.

^der-ca-4-7

*Uses:* [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-1|Theorem §CA.4.1]], [[§25 Invariance Properties and Fubini's Theorem#^thm-25-6|551 Thm. §25.6]], [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]

> [!theorem] Theorem §CA.4.8: Angular Integrals
> 1. For a radial $f$ and $r = |\mathbf r|$: $\displaystyle\int d^3p\,f(|\mathbf p|)\,e^{i\mathbf p\cdot\mathbf r} = \frac{4\pi}{r}\int_0^\infty dp\,p\,f(p)\sin(pr)$.
> 2. Without an exponential: $\int d^3p\,p^if(|\mathbf p|) = 0$ and $\int d^3p\,p^ip^jf(|\mathbf p|) = \tfrac13\delta^{ij}\int d^3p\,\mathbf p^2f(|\mathbf p|)$.
> 3. A component under the exponential is a derivative: $p^ie^{i\mathbf p\cdot\mathbf r} = -i\partial_{r^i}e^{i\mathbf p\cdot\mathbf r}$.
>
> *Source: the user's PHY 513 notes, App. A §A.3 (rule 6, Derivation "Angular integrals, from the ground up")*

^thm-ca-4-8

> [!derivation]- Derivation
> **Step 1** (rotate the integration variable). Let $R$ be a rotation with $R\hat z = \hat r$ and substitute $\mathbf p = R\mathbf q$: $|\det R| = 1$, the domain $\mathbb R^3$ is unchanged, $|\mathbf p| = |\mathbf q|$, and $\mathbf p\cdot\mathbf r = \mathbf q\cdot R^{\mathsf T}\mathbf r = rq_z$. The dummy variable is rotated; nothing is done to $\mathbf r$. This is "choose the polar axis along $\mathbf r$".
>
> **Step 2** (spherical coordinates). $\mathbf q = q(\sin\theta\cos\varphi, \sin\theta\sin\varphi, \cos\theta)$ has Jacobian $q^2\sin\theta$, so $d^3q = q^2\sin\theta\,dq\,d\theta\,d\varphi$ ([[§25 Change of Variables on General Domains#^ex-25-3|452 Example §25.3]]), and $q_z = q\cos\theta$. The integrand does not depend on $\varphi$: that integral gives $2\pi$.
>
> **Step 3** (the polar angle). Substitute $u = \cos\theta$, $du = -\sin\theta\,d\theta$, which absorbs the $\sin\theta$ of the Jacobian; $\theta: 0 \to \pi$ becomes $u: 1 \to -1$, and the minus sign flips the limits back:
>
> $$
> \int_0^\pi\sin\theta\,e^{iqr\cos\theta}d\theta = \int_{-1}^1e^{iqru}du = \frac{e^{iqr} - e^{-iqr}}{iqr} = \frac{2\sin qr}{qr} .
> $$
>
> **Step 4** (assemble). $\int d^3p\,f\,e^{i\mathbf p\cdot\mathbf r} = 2\pi\int_0^\infty q^2f(q)\frac{2\sin qr}{qr}dq = \frac{4\pi}{r}\int_0^\infty q\,f(q)\sin qr\,dq$. Checks: as $r \to 0$, $\sin(qr)/r \to q$ and the result is $4\pi\int q^2f\,dq$, the full solid angle; with $f \equiv 1$ it must be $(2\pi)^3\delta^3(\mathbf r)$, and $\frac{4\pi}{r}\int_0^\infty q\sin qr\,dq$ indeed vanishes for $r \ne 0$ as a generalized function.
>
> **Step 5** (part 2). $\mathbf p \to -\mathbf p$ (Jacobian 1) maps $\int p^if$ to its negative, so it is $0$. $T^{ij} = \int p^ip^jf$ is symmetric and invariant under every rotation (substitute $\mathbf p = R\mathbf q$: $T = RTR^{\mathsf T}$), hence $T^{ij} = c\,\delta^{ij}$; the trace gives $3c = \int\mathbf p^2f$.
>
> **Step 6** (part 3). $\partial_{r^i}e^{i\mathbf p\cdot\mathbf r} = ip^ie^{i\mathbf p\cdot\mathbf r}$; multiply by $-i$. Under the integral the derivative is moved outside by [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]], 2 (regulated) or by definition (generalized functions).
>
> **What the derivation shows.**
> - A three-dimensional transform of a radial function is a one-dimensional sine transform; the result depends on $\mathbf r$ only through $r$, as rotation invariance requires.
> - The four-dimensional version of the idea is a choice of frame: $\mathbf x = \mathbf y$ for timelike separation, $x^0 = y^0$ for spacelike ([[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]], second route; [[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-4|Theorem §C2b.3.4]], Step 5).

^der-ca-4-8

*Uses:* [[§25 Change of Variables on General Domains#^ex-25-3|452 Example §25.3]], [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]]

## Fourier transforms of Lorentz-invariant functions

> [!theorem] Theorem §CA.4.9: Fourier Transforms of Lorentz-Invariant Functions
> 1. If $\tilde f \in \mathcal S'(\mathbb R^4)$ is Lorentz invariant, so is $f$. A continuous invariant function on the open set $x^2 \ne 0$ depends only on $x^2$ and, inside the cone, on $\operatorname{sgn}x^0$.
> 2. *(Euclidean radial transform)* If $\int_0^\infty p^3|F(p)|\,dp < \infty$, then with $R = |x_E|$,
>
> $$
> \int d^4p_E\,F(|p_E|)\,e^{ip_E\cdot x_E} = \frac{4\pi^2}{R}\int_0^\infty dp\,p^2F(p)\,J_1(pR) .
> $$
>
> 3. *(Minkowski: choose the frame)* At spacelike $x$ the transform may be computed at $x = (0, \mathbf x)$, at timelike $x$ at $x = (x^0, \mathbf 0)$; the $d^3p$ integral then reduces to one dimension, by [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-8|Theorem §CA.4.8]] in the first case and by $d^3p = 4\pi p^2dp$ in the second.
>
> *Source: the user's PHY 513 notes, App. A §A.3 ("The four-dimensional version"), Ch. 6 §6.3 (rule 3) · standard (Stein & Weiss's radial formula in four dimensions; Poisson's integral, DLMF §10.9)*

^thm-ca-4-9

> [!derivation]- Derivation
> **Step 1** (part 1: invariance passes to the transform). With $\check\varphi(p) = \int\frac{d^4x}{(2\pi)^4}\varphi(x)e^{-ip\cdot x}$, the test function whose transform $\int d^4p\,\check\varphi(p)e^{ip\cdot x}$ (the transform on test functions of [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-5|Theorem §CA.4.5]], Step 3) is $\varphi$, so that $f[\varphi] = \tilde f[\check\varphi]$, the substitution $x = \Lambda y$ ($|\det\Lambda| = 1$, $p\cdot\Lambda y = \Lambda^{-1}p\cdot y$) gives $\mathcal F^{-1}(\varphi\circ\Lambda^{-1}) = \check\varphi\circ\Lambda^{-1}$. Then $f[\varphi\circ\Lambda^{-1}] = \tilde f[\check\varphi\circ\Lambda^{-1}] = \tilde f[\check\varphi] = f[\varphi]$ (Theorem §CA.4.2 and [[§CA.2 Generalized Functions#^def-ca-2-11|Def. §CA.2.11]]). This is rule 4 of [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-4|Theorem §CA.4.4]] for distributions.
>
> **Step 2** (part 1: the orbits). Rotate $\mathbf x$ onto the $x^1$-axis: $x = (t, r, 0, 0)$. If $t^2 - r^2 = c > 0$ and $t > 0$, boost along $x^1$ with $v = r/t$: $\gamma = t/\sqrt c$, $t' = \gamma(t - vr) = \frac{t}{\sqrt c}\cdot\frac{c}{t} = \sqrt c$, $x'^1 = \gamma(r - vt) = 0$. If $c < 0$, boost with $v = t/r$: $t' = 0$, $x'^1 = \frac{r}{\sqrt{-c}}\cdot\frac{r^2 - t^2}{r} = \sqrt{-c}$. So every point with $x^2 = c$ is carried to $(\pm\sqrt c, \mathbf 0)$ ($c > 0$, sign of $x^0$ kept) or $(0, \sqrt{-c}, 0, 0)$ ($c < 0$), and an invariant function is constant on each such set.
>
> **Step 3** (part 2: hyperspherical coordinates). $p_E = p(\cos\chi, \sin\chi\cos\theta, \sin\chi\sin\theta\cos\varphi, \sin\chi\sin\theta\sin\varphi)$ with $\chi, \theta \in [0, \pi]$, $\varphi \in [0, 2\pi)$ has $d^4p_E = p^3\sin^2\chi\sin\theta\,dp\,d\chi\,d\theta\,d\varphi$ (check: $\int\sin^2\chi\,d\chi\int\sin\theta\,d\theta\int d\varphi = \frac\pi2\cdot2\cdot2\pi = 2\pi^2$, the area of the unit 3-sphere). Rotate the dummy variable so that $x_E$ lies along $\chi = 0$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]], 4): $p_E\cdot x_E = pR\cos\chi$. The $\theta$ and $\varphi$ integrals give $4\pi$.
>
> **Step 4** (part 2: the $\chi$ integral). Poisson's integral, $J_\nu(z) = \frac{(z/2)^\nu}{\Gamma(\nu + \frac12)\Gamma(\frac12)}\int_0^\pi\cos(z\cos\chi)\sin^{2\nu}\chi\,d\chi$ ($\Gamma$: [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^def-ca-6-1|Def. §CA.6.1]]) (DLMF §10.9; the $\sin(z\cos\chi)$ part of $e^{iz\cos\chi}$ integrates to zero, being odd under $\chi \to \pi - \chi$), with $\nu = 1$ and $\Gamma(\frac32)\Gamma(\frac12) = \frac\pi2$, gives $\int_0^\pi\sin^2\chi\,e^{ipR\cos\chi}d\chi = \pi\frac{J_1(pR)}{pR}$.
>
> **Step 5** (part 2: assemble). $\int_0^\infty p^3dp\,F(p)\cdot4\pi\cdot\pi\frac{J_1(pR)}{pR} = \frac{4\pi^2}{R}\int_0^\infty p^2F(p)J_1(pR)\,dp$. Absolute convergence: $|J_1(z)/z| \le \frac12$, so the integrand is bounded by $\frac12p^3|F|$.
>
> **Step 6** (check: the Euclidean propagator). $F = 1/(p^2 + m^2)$ violates the hypothesis ($\int p\,dp$ diverges): the formula then holds with a conditionally convergent radial integral, and the table integral $\int_0^\infty\frac{p^2J_1(pR)}{p^2 + m^2}dp = mK_1(mR)$ (DLMF §10.22; quoted) gives $\int\frac{d^4p_E}{(2\pi)^4}\frac{e^{ip_E\cdot x_E}}{p_E^2 + m^2} = \frac{1}{(2\pi)^4}\cdot\frac{4\pi^2}{R}mK_1(mR) = \frac{mK_1(mR)}{4\pi^2R}$, the Euclidean propagator found by Schwinger's route ([[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-1|Theorem §C2b.3.1]]).
>
> **Step 7** (part 3). By part 1 the transform at $x$ equals its value at the representative of Step 2. At $x = (0, \mathbf x)$ the phase $e^{-ip\cdot x}$ is $e^{i\mathbf p\cdot\mathbf x}$, and the angular integral applies; at $x = (t, \mathbf 0)$ it is $e^{-ip^0t}$, independent of the direction of $\mathbf p$, and $d^3p = 4\pi p^2dp$.
>
> **What the derivation shows.**
> - Lorentz invariance reduces a four-dimensional transform to a one-dimensional integral: $J_1$ (and then $K_1$) in Euclidean signature, a sine transform or a radial integral in Minkowski signature after a choice of frame.
> - Used in: the frame choices of [[§C2b.3 Explicit Forms of the Wightman Function|§C2b.3]].
> - The same statements are at work, without a citation of this theorem, in the Lorentz invariance of $D_W$ as a distribution ([[§C2b.2 The Wightman Function#^thm-c2b-2-3|Theorem §C2b.2.3]]) and in $D_E$ in position space ([[§C2b.8 Wick Rotation and the Two-Point Family|§C2b.8]], the check of Step 6).

^der-ca-4-9

*Uses:* [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-8|Theorem §CA.4.8]], [[§CA.2 Generalized Functions#^def-ca-2-11|Def. §CA.2.11]], [[§CA.6 Gaussian Integrals, Stationary Phase and Bessel Functions#^thm-ca-6-4|Theorem §CA.6.4]]

## The periodic box in space and time

The box of [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-3|Theorem §CA.3.3]] postulates the lattice of allowed momenta and works in space only. Cross sections and decay rates (Yu's route) also need the lattice derived from the boundary condition, the count of lattice points in a cell, and the same box in time.

> [!theorem] Theorem §CA.4.10: The Periodic Box in Space and Time
> Let $L > 0$, $\tilde V = L^3$, and let $\tilde T > 0$ be the length of a time window.
> 1. (lattice) $e^{ipx}$ on $[-L/2, L/2]$ satisfies $\psi(-L/2) = \psi(L/2)$ if and only if $p \in \frac{2\pi}{L}\mathbb Z$; in three dimensions, $e^{i\mathbf p\cdot\mathbf x}$ is periodic on the cube if and only if $\mathbf p \in \frac{2\pi}{L}\mathbb Z^3$.
> 2. (counting) For $F$ continuous and rapidly decreasing, as $L \to \infty$,
>
> $$
> \sum_{k\in\mathbb Z}F\Bigl(\frac{2\pi k}{L}\Bigr) \simeq \frac{L}{2\pi}\int dp\,F(p) , \qquad \sum_{\mathbf k\in\mathbb Z^3}F\Bigl(\frac{2\pi\mathbf k}{L}\Bigr) \simeq \frac{L^3}{(2\pi)^3}\int d^3p\,F(\mathbf p) = \tilde V\int\frac{d^3p}{(2\pi)^3}\,F(\mathbf p) :
> $$
>
> a cell $d^3p$ contains $\tilde V\,d^3p/(2\pi)^3$ lattice points.
> 3. (time) With frequencies $\omega \in \frac{2\pi}{\tilde T}\mathbb Z$ (time treated as a periodic window of length $\tilde T$),
>
> $$
> \int_{-\tilde T/2}^{\tilde T/2}dt\,e^{i(\omega - \omega')t} = \tilde T\,\delta_{\omega\omega'} , \qquad 2\pi\,\delta(\omega - \omega') \leftrightarrow \tilde T\,\delta_{\omega\omega'} , \qquad 2\pi\,\delta(0) \leftrightarrow \tilde T .
> $$
>
> 4. (spacetime) With $p\cdot x = p^0t - \mathbf p\cdot\mathbf x$ and $p$, $p'$ on the product lattice,
>
> $$
> (2\pi)^4\delta^4(p - p') \leftrightarrow \tilde V\tilde T\,\delta_{pp'} , \qquad (2\pi)^4\delta^4(0) \leftrightarrow \int_{\tilde V\times\tilde T}d^4x = \tilde V\tilde T , \qquad \bigl[(2\pi)^4\delta^4(p - p')\bigr]^2 \leftrightarrow \tilde V\tilde T\cdot(2\pi)^4\delta^4(p - p') .
> $$
>
> On all of $\mathbb R$ or $\mathbb R^4$ the left sides of parts 3–4 at coincident arguments have no value ([[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-2|Theorem §CA.3.2]], 2–3); parts 3–4 are identities of the box, to be used only in expressions in which $\tilde V$ and $\tilde T$ cancel before the box is removed. Parts 1–2 in three dimensions are the lattice and Step 3 of [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-3|Theorem §CA.3.3]], with the lattice derived here.
>
> *Source: Yu Zhao-Huan, 量子场论讲义, §6.5.1, pp. 239–241, eqs. (6.278)–(6.282) (the four-dimensional delta function and $(2\pi)^4\delta^{(4)}(0) = \int d^4x = \tilde V\tilde T$), eqs. (6.295)–(6.302) (periodic boundary conditions and the count; Yu cites Zeng Jinyan, Quantum Mechanics I, §4.4.3) (page images checked) · standard*

^thm-ca-4-10

> [!derivation]- Derivation
> **Step 1** (part 1). With $\psi(x) = e^{ipx}$ (Yu (6.295)–(6.297)),
>
> $$
> \psi\Bigl(-\frac L2\Bigr) = \psi\Bigl(\frac L2\Bigr) \iff e^{-ipL/2} = e^{ipL/2} \iff e^{ipL} = 1 \iff pL = 2\pi k ,\ k \in \mathbb Z \iff p = p_k \equiv \frac{2\pi k}{L} .
> $$
>
> In three dimensions $e^{i\mathbf p\cdot\mathbf x} = e^{ip_1x_1}e^{ip_2x_2}e^{ip_3x_3}$, and periodicity in each coordinate separately gives $\mathbf p = \frac{2\pi}{L}(k_1, k_2, k_3)$ (Yu (6.301)).
>
> **Step 2** (part 2, one dimension). The spacing is $\Delta p = p_{k+1} - p_k = \frac{2\pi}{L}$ (Yu (6.298)). Multiply and divide by it:
>
> $$
> \sum_kF(p_k) = \frac{1}{\Delta p}\sum_kF(p_k)\,\Delta p = \frac{L}{2\pi}\sum_kF(p_k)\,\Delta p \simeq \frac{L}{2\pi}\int dp\,F(p) ,
> $$
>
> since $\sum_kF(p_k)\Delta p$ is a Riemann sum of $\int F$ with mesh $\Delta p \to 0$ as $L \to \infty$ (Yu (6.299)–(6.300)).
>
> **Step 3** (part 2, three dimensions). The lattice cells are cubes of volume $(\Delta p)^3 = \frac{(2\pi)^3}{L^3} = \frac{(2\pi)^3}{\tilde V}$:
>
> $$
> \sum_{\mathbf k}F(\mathbf p_{\mathbf k}) = \frac{\tilde V}{(2\pi)^3}\sum_{\mathbf k}F(\mathbf p_{\mathbf k})\,(\Delta p)^3 \simeq \frac{\tilde V}{(2\pi)^3}\int d^3p\,F(\mathbf p)
> $$
>
> (Yu (6.302)). With $F$ the indicator of a small cell $d^3p$, the left side counts the lattice points in it: $\tilde V\,d^3p/(2\pi)^3$.
>
> **Step 4** (part 3). For $\omega = 2\pi n/\tilde T$, $\omega' = 2\pi n'/\tilde T$: if $n = n'$ the integrand is $1$ and the integral is $\tilde T$; if $n \ne n'$,
>
> $$
> \int_{-\tilde T/2}^{\tilde T/2}dt\,e^{i(\omega - \omega')t} = \frac{e^{i(\omega - \omega')\tilde T/2} - e^{-i(\omega - \omega')\tilde T/2}}{i(\omega - \omega')} = \frac{2\sin\bigl(\pi(n - n')\bigr)}{\omega - \omega'} = 0 .
> $$
>
> Step 2 with $L \to \tilde T$ gives $\sum_\omega \simeq \tilde T\int\frac{d\omega}{2\pi}$, and $\sum_{\omega'}\delta_{\omega\omega'}G(\omega') = G(\omega)$ becomes $\tilde T\int\frac{d\omega'}{2\pi}\,\delta_{\omega\omega'}G(\omega') = G(\omega)$ for every $G$, so $\tilde T\delta_{\omega\omega'}$ stands for $2\pi\delta(\omega - \omega')$ (the argument of [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-3|Theorem §CA.3.3]], Step 4). At $\omega = \omega'$: $2\pi\delta(0) \leftrightarrow \tilde T\delta_{\omega\omega} = \tilde T = \int_{-\tilde T/2}^{\tilde T/2}dt\,e^{i0t}$.
>
> **Step 5** (part 4). The exponential factorizes, $e^{i(p - p')\cdot x} = e^{i(p^0 - p'^0)t}\,e^{-i(\mathbf p - \mathbf p')\cdot\mathbf x}$, so by Step 4 and [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-3|Theorem §CA.3.3]] (with $\mathbf p - \mathbf p' \to -(\mathbf p - \mathbf p')$, which does not change a Kronecker delta)
>
> $$
> \int_{-\tilde T/2}^{\tilde T/2}dt\int_{\tilde V}d^3x\;e^{i(p - p')\cdot x} = \tilde T\,\delta_{p^0p'^0}\cdot\tilde V\,\delta_{\mathbf p\mathbf p'} = \tilde V\tilde T\,\delta_{pp'} ,
> $$
>
> the box form of $\int d^4x\,e^{i(p - p')\cdot x} = (2\pi)^4\delta^4(p - p')$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]; Yu (6.278)–(6.279)). At $p = p'$ it is $\int d^4x = \tilde V\tilde T$ (Yu (6.282)). For the square, $\delta_{pp'} \in \{0, 1\}$, so $\delta_{pp'}^2 = \delta_{pp'}$ and
>
> $$
> \bigl(\tilde V\tilde T\,\delta_{pp'}\bigr)^2 = (\tilde V\tilde T)^2\,\delta_{pp'} = \tilde V\tilde T\cdot\bigl(\tilde V\tilde T\,\delta_{pp'}\bigr) \leftrightarrow \tilde V\tilde T\cdot(2\pi)^4\delta^4(p - p') .
> $$
>
> **What the derivation shows.**
> - In the box one factor of a squared delta function is evaluated at the zero that the other enforces, and becomes the spacetime volume $\tilde V\tilde T$; the other stays a delta function.
> - The count $\tilde V\,d^3p/(2\pi)^3$ and the norm $(2\pi)^3\delta^3(\mathbf 0) = \tilde V$ carry the same $\tilde V$; this is why they cancel in rates.

^der-ca-4-10

*Uses:* [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-2|Theorem §CA.3.2]], [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-3|Theorem §CA.3.3]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]

## A transform that needs a cutoff

> [!theorem] Theorem §CA.4.11: The Fourier Transform of 1/r on ℝ³
> For $\varepsilon > 0$ let $f_\varepsilon(\mathbf x) = e^{-\varepsilon r}/r$, $r = |\mathbf x|$, on $\mathbb R^3$, and write $q = |\mathbf q|$.
> 1. $f_\varepsilon$ is integrable, and its transform ([[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]]) is
>
> $$
> \tilde f_\varepsilon(\mathbf q) = \int d^3x\;e^{-i\mathbf q\cdot\mathbf x}\,\frac{e^{-\varepsilon r}}{r} = \frac{4\pi}{q^2 + \varepsilon^2} .
> $$
>
> 2. $f_\varepsilon \to 1/r$ in $\mathcal S'(\mathbb R^3)$ as $\varepsilon \to 0^+$.
> 3. The Fourier transform of the tempered distribution $1/r$ is the regular distribution $4\pi/q^2$:
>
> $$
> \widetilde{\Bigl(\frac1r\Bigr)}(\mathbf q) = \lim_{\varepsilon\to0^+}\frac{4\pi}{q^2 + \varepsilon^2} = \frac{4\pi}{q^2} \quad\text{in } \mathcal S'(\mathbb R^3) ,
> $$
>
> and for $\mathbf q \ne 0$ the limit also holds pointwise.
>
> The integral $\int d^3x\,e^{-i\mathbf q\cdot\mathbf x}/r$ itself does not converge absolutely ($\int^\infty r^2\,dr/r$ diverges); the transform exists as a distribution, and any regularization that converges to $1/r$ in $\mathcal S'$ gives the same result.
>
> *Source: standard; stated here (Gel'fand & Shilov 1, Ch. II; the damping factor as in [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-5|Theorem §CA.7.5]]) · the computation with the cutoff: PHY 513, Problem Set 10, Problem 2(c)*

^thm-ca-4-11

> [!derivation]- Derivation
> **Step 1** (part 1: integrable). $\int d^3x\,|f_\varepsilon| = 4\pi\int_0^\infty dr\,r^2\,\frac{e^{-\varepsilon r}}{r} = 4\pi\int_0^\infty dr\,r\,e^{-\varepsilon r} = \frac{4\pi}{\varepsilon^2} < \infty$.
>
> **Step 2** (part 1: the transform). $f_\varepsilon$ is radial, so by [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-8|Theorem §CA.4.8]], 1 (the radial formula is even in $\mathbf q$, so it holds for $e^{-i\mathbf q\cdot\mathbf x}$ as for $e^{+i\mathbf q\cdot\mathbf x}$)
>
> $$
> \tilde f_\varepsilon(\mathbf q) = \frac{4\pi}{q}\int_0^\infty dr\;r\,\frac{e^{-\varepsilon r}}{r}\,\sin(qr) = \frac{4\pi}{q}\int_0^\infty dr\;e^{-\varepsilon r}\sin(qr) = \frac{4\pi}{q}\operatorname{Im}\int_0^\infty dr\;e^{-(\varepsilon - iq)r} = \frac{4\pi}{q}\operatorname{Im}\frac{1}{\varepsilon - iq} = \frac{4\pi}{q}\cdot\frac{q}{\varepsilon^2 + q^2} .
> $$
>
> **Step 3** (part 2). $1/r$ is locally integrable on $\mathbb R^3$ and bounded at infinity, a regular tempered distribution ([[§CA.2 Generalized Functions#^thm-ca-2-1|Theorem §CA.2.1]], 2). For $\varphi \in \mathcal S(\mathbb R^3)$,
>
> $$
> \Bigl|\int d^3x\,\Bigl(\frac{e^{-\varepsilon r}}{r} - \frac1r\Bigr)\varphi(\mathbf x)\Bigr| \le \int d^3x\,\frac{1 - e^{-\varepsilon r}}{r}\,|\varphi(\mathbf x)| \longrightarrow 0 ,
> $$
>
> by dominated convergence ([[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]]): the integrand tends to $0$ pointwise and is bounded by the integrable function $|\varphi|/r$.
>
> **Step 4** (part 3). The transform of the distribution $f_\varepsilon \in L^1$ is the function $\tilde f_\varepsilon$, and $f_\varepsilon \to 1/r$ in $\mathcal S'$ implies $\tilde f_\varepsilon \to \widetilde{(1/r)}$ in $\mathcal S'$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]], 1 and 2). On the other hand $0 \le \frac{4\pi}{q^2 + \varepsilon^2} \le \frac{4\pi}{q^2}$, which is locally integrable on $\mathbb R^3$ ($\int_0d^3q/q^2 = 4\pi\int_0dq$) and bounded at infinity; by dominated convergence again $\int d^3q\,\frac{4\pi}{q^2 + \varepsilon^2}\varphi \to \int d^3q\,\frac{4\pi}{q^2}\varphi$ for every $\varphi \in \mathcal S$. Limits in $\mathcal S'$ are unique, so $\widetilde{(1/r)} = 4\pi/q^2$. For $q \ne 0$ the pointwise limit is immediate.
>
> **What the derivation shows.**
> - The cutoff $e^{-\varepsilon r}$ is one admissible regularization; the result does not depend on it, because the transform is continuous on $\mathcal S'$.
> - $4\pi/(q^2 + \varepsilon^2)$ is the transform of the screened function $e^{-\varepsilon r}/r$ for every $\varepsilon > 0$, not only in the limit.

^der-ca-4-11

*Uses:* [[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-8|Theorem §CA.4.8]], [[§CA.2 Generalized Functions#^thm-ca-2-1|Theorem §CA.2.1]], [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-1|Theorem §CA.1.1]]

> [!remark]- Connections
> - The angular integral is the first step of every position-space propagator: the Wightman function ([[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]]), the scattering Green's function $-e^{ik\rho}/4\pi\rho$ ([[§C10.1 The Lippmann–Schwinger Equation and the Born Approximation#^thm-c10-1-4|QM Theorem §C10.1.4]]) and the Yukawa potential ([[§B4.1 The Klein–Gordon Equation#^rem-b4-1-4|REL Remark: Static solutions and the Yukawa potential]]).
> - Plancherel with $(2\pi)^{-3}$ on the momentum side is why the norm of a one-particle wave packet is $\int\frac{d^3p}{(2\pi)^32E_{\mathbf p}}|g|^2$, and why the number of particles radiated by a source is finite when $\tilde j$ is a Schwartz function ([[§C2b.9 Particle Production by a Classical Source|§C2b.9]]).
> - Inversion for functions that are only piecewise smooth and integrable, with the midpoint value at jumps, is the Fourier integral theorem of [[§18 Fourier Integral#^thm-18-1|341 Thm. §18.1]]; Theorem §CA.4.1 trades that generality for Schwartz functions, the class on which the transform extends to distributions.
> - The Euclidean radial formula with $J_1$ is the four-dimensional analogue of the sine transform of Theorem §CA.4.8: in $n$ dimensions the kernel is $J_{n/2 - 1}(pR)/(pR)^{n/2 - 1}$, which for $n = 3$ is proportional to $\sin(pR)/pR$.
> - Theorem §CA.4.1 on a periodic lattice block (inversion and Parseval) is the step that turns a lattice energy into a sum over wavevectors and bounds it by the lowest eigenvalue of the transformed interaction, the Luttinger–Tisza method ([[§M3.3 The Luttinger–Tisza Method#^thm-m3-3-3|Thesis Thm. §M3.3.3]], [[§M3.3 The Luttinger–Tisza Method#^thm-m3-3-5|Thesis Thm. §M3.3.5]]).
> - **Used in** (C2a–C2b items): Def. §CA.4.1 (conventions): the transform $\tilde f$ of a smearing function — [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-7|Theorem §C2a.2.7]], [[§C2b.1 Heisenberg Fields#^thm-c2b-1-6|Theorem §C2b.1.6]], [[§C2b.6 Green's Functions and Contours|§C2b.6]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription|§C2b.7]], [[§C2b.8 Wick Rotation and the Two-Point Family|§C2b.8]], [[§C2b.9 Particle Production by a Classical Source|§C2b.9]]; Theorem §CA.4.1 (inversion, Plancherel): mode extraction and wave-packet norms — [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-4|Theorem §C2a.2.4]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-6|Theorem §C2a.2.6]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-7|Theorem §C2a.2.7]], [[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-7|Theorem §C2a.4.7]], [[§C2b.1 Heisenberg Fields#^thm-c2b-1-6|Theorem §C2b.1.6]], [[§C2b.2 The Wightman Function#^thm-c2b-2-2|Theorem §C2b.2.2]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-7|Theorem §C2b.7.7]], [[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-1|Theorem §C2b.9.1]], [[§C2a.6 Coherent States and the Classical Field|§C2a.6]] (Mathematical background); Theorem §CA.4.2 (transform in $\mathcal S'$): transforms of two-point functions and of $i\varepsilon$ expressions — [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-1|Theorem §C2a.2.1]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-2|Theorem §C2a.2.2]], [[§C2a.6 Coherent States and the Classical Field#^thm-c2a-6-4|Theorem §C2a.6.4]], [[§C2b.2 The Wightman Function#^thm-c2b-2-2|Theorem §C2b.2.2]], [[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-1|Theorem §C2b.3.1]], [[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-4|Theorem §C2b.3.4]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-12|Theorem §C2b.5.12]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-4|Theorem §C2b.6.4]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-9|Theorem §C2b.7.9]], [[§C2b.8 Wick Rotation and the Two-Point Family#^thm-c2b-8-4|Theorem §C2b.8.4]], [[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-1|Theorem §C2b.9.1]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-2|Theorem §C2b.6.2]], [[§C2a.1 Canonical Quantization of Fields|§C2a.1]] (Mathematical background); Theorem §CA.4.3 (plane-wave delta): orthonormality of modes, $(f_{\mathbf p}, f_{\mathbf q}) = (2\pi)^3\delta^3$ — [[§C2a.1 Canonical Quantization of Fields|§C2a.1]] (conventions), [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-1|Theorem §C2a.2.1]], [[§C2a.2 Mode Expansion and the Mode Algebra#^lem-c2a-2-1|Lemma §C2a.2.1]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-3|Theorem §C2a.2.3]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-5|Theorem §C2a.2.5]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-6|Theorem §C2a.2.6]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-1|Theorem §C2a.3.1]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-4|Theorem §C2a.3.4]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-5|Theorem §C2a.3.5]], [[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-4|Theorem §C2a.5.4]], [[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-5|Theorem §C2a.5.5]], [[P1 Canonical Quantization#^p1-7|P1, step 7]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-11|Theorem §C2b.5.11]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-12|Theorem §C2b.5.12]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-3|Theorem §C2b.6.3]], [[P2 Green's Functions by Contour Integration#^p2-1|P2, step 1]], [[§C2a.2 Mode Expansion and the Mode Algebra|§C2a.2]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^ex-c2a-3-1|Example §C2a.3.1]]; Theorem §CA.4.4 (rules): plane-wave deltas in mode computations, reality $\tilde f(-\mathbf p) = \overline{\tilde f(\mathbf p)}$ — [[§C2a.1 Canonical Quantization of Fields|§C2a.1]] (conventions), [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-1|Theorem §C2a.2.1]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-3|Theorem §C2a.2.3]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-6|Theorem §C2a.2.6]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-7|Theorem §C2a.2.7]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-1|Theorem §C2a.3.1]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-4|Theorem §C2a.3.4]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-5|Theorem §C2a.3.5]], [[§C2b.1 Heisenberg Fields#^thm-c2b-1-6|Theorem §C2b.1.6]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-11|Theorem §C2b.5.11]], [[§C2b.1 Heisenberg Fields#^thm-c2b-1-3|Theorem §C2b.1.3]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-3|Theorem §C2b.6.3]], [[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-2|Theorem §C2b.9.2]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-2|Theorem §C2b.6.2]], [[§C2b.6 Green's Functions and Contours|§C2b.6]]; Theorem §CA.4.5 (translation, phase; rules in $\mathcal S'$): Green's function as division, $\tilde j$ — [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-1|Theorem §C2a.2.1]], [[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-7|Theorem §C2a.4.7]], [[§C2b.1 Heisenberg Fields#^thm-c2b-1-6|Theorem §C2b.1.6]], [[§C2b.2 The Wightman Function#^thm-c2b-2-2|Theorem §C2b.2.2]], [[§C2b.2 The Wightman Function#^thm-c2b-2-4|Theorem §C2b.2.4]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-4|Theorem §C2b.5.4]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-12|Theorem §C2b.5.12]], [[§C2b.1 Heisenberg Fields#^thm-c2b-1-3|Theorem §C2b.1.3]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-4|Theorem §C2b.6.4]], [[P2 Green's Functions by Contour Integration#^p2-1|P2, step 1]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-2|Theorem §C2b.6.2]]; Theorem §CA.4.7 (exchanging integrals; split exponentials): every mode computation — [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-1|Theorem §C2a.2.1]], [[§C2a.2 Mode Expansion and the Mode Algebra#^lem-c2a-2-1|Lemma §C2a.2.1]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-3|Theorem §C2a.2.3]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-4|Theorem §C2a.2.4]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-5|Theorem §C2a.2.5]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-6|Theorem §C2a.2.6]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-7|Theorem §C2a.2.7]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-1|Theorem §C2a.3.1]], [[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-4|Theorem §C2a.5.4]], [[P1 Canonical Quantization#^p1-7|P1, step 7]], [[§C2b.1 Heisenberg Fields#^thm-c2b-1-6|Theorem §C2b.1.6]], [[§C2b.2 The Wightman Function#^thm-c2b-2-2|Theorem §C2b.2.2]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-4|Theorem §C2b.6.4]], [[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-2|Theorem §C2b.9.2]], [[§C2a.1 Canonical Quantization of Fields|§C2a.1]] (Mathematical background); Theorem §CA.4.6 (changes of variable): relabelling in mode sums, frames — [[§C2a.2 Mode Expansion and the Mode Algebra#^lem-c2a-2-1|Lemma §C2a.2.1]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-2|Theorem §C2a.2.2]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-4|Theorem §C2a.2.4]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-5|Theorem §C2a.2.5]], [[§C2a.2 Mode Expansion and the Mode Algebra#^thm-c2a-2-7|Theorem §C2a.2.7]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-1|Theorem §C2a.3.1]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-5|Theorem §C2a.3.5]], [[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-7|Theorem §C2a.4.7]], [[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-2|Theorem §C2a.5.2]], [[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-4|Theorem §C2a.5.4]], [[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-5|Theorem §C2a.5.5]], [[§C2b.1 Heisenberg Fields#^thm-c2b-1-4|Theorem §C2b.1.4]], [[§C2b.2 The Wightman Function#^thm-c2b-2-3|Theorem §C2b.2.3]], [[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-4|Theorem §C2b.5.4]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-11|Theorem §C2b.5.11]], [[§C2b.5 Microcausality and the Commutator Function#^thm-c2b-5-12|Theorem §C2b.5.12]], [[§C2b.1 Heisenberg Fields#^thm-c2b-1-3|Theorem §C2b.1.3]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-5|Theorem §C2b.6.5]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-2|Theorem §C2b.7.2]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-4|Theorem §C2b.7.4]], [[§C2b.8 Wick Rotation and the Two-Point Family#^thm-c2b-8-2|Theorem §C2b.8.2]], [[§C2b.6 Green's Functions and Contours#^thm-c2b-6-7|Theorem §C2b.6.7]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-3|Theorem §C2b.7.3]], [[P2 Green's Functions by Contour Integration#^p2-6|P2, step 6]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^ex-c2a-3-1|Example §C2a.3.1]]; Theorem §CA.4.8 (angular integrals): the zero-point energy density, the radial form of $D_W$ — [[§C2a.3 Energy, Momentum and the Zero-Point Energy#^thm-c2a-3-4|Theorem §C2a.3.4]], [[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]], [[§C2a.2 Mode Expansion and the Mode Algebra|§C2a.2]]; Theorem §CA.4.9 (invariant transforms) — [[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-3|Theorem §C2b.3.3]].
> - **Used in** (C1a–C1b items): Def. §CA.4.1 (conventions) — [[§C1a.3 Causal Structure and the Causality of a Single Particle#^thm-c1a-3-3|Theorem §C1a.3.3]], [[§C1a.6 Calculus with Indices#^thm-c1a-6-1|Theorem §C1a.6.1]]; Theorems §CA.4.1–§CA.4.3 (inversion, transform in $\mathcal S'$, plane-wave delta): the single-particle amplitude as a Fourier transform — [[§C1a.3 Causal Structure and the Causality of a Single Particle#^thm-c1a-3-3|Theorem §C1a.3.3]]; Theorem §CA.4.4 (rules): derivatives of plane waves — [[§C1a.6 Calculus with Indices#^thm-c1a-6-1|Theorem §C1a.6.1]], [[§C1a.6 Calculus with Indices#^thm-c1a-6-4|Theorem §C1a.6.4]]; Theorem §CA.4.5 (translation, phase; rules in $\mathcal S'$) — [[§C1a.3 Causal Structure and the Causality of a Single Particle#^thm-c1a-3-3|Theorem §C1a.3.3]], [[§C1a.6 Calculus with Indices#^thm-c1a-6-1|Theorem §C1a.6.1]]; Theorem §CA.4.6 (changes of variable) — [[§C1a.3 Causal Structure and the Causality of a Single Particle#^thm-c1a-3-6|Theorem §C1a.3.6]], [[§C2b.4 The Single-Particle Amplitude in Closed Form#^thm-c2b-4-5|Theorem §C2b.4.5]]; Theorem §CA.4.8 (angular integrals): the radial integral of the single-particle amplitude — [[§C1a.3 Causal Structure and the Causality of a Single Particle#^thm-c1a-3-6|Theorem §C1a.3.6]].
> - **Used in** (C5a–C5b items): Def. §CA.4.1 (conventions) — [[§C5b.1 Canonical Quantization of the Dirac Field|§C5b.1]], [[§C5b.7 Wightman Functions, the Anticommutator Function and Microcausality|§C5b.7]] (conventions); Theorem §CA.4.1 (inversion, Plancherel): the classical Dirac charge is positive — [[§C5b.5 The U(1) Charge, Particles and Antiparticles#^thm-c5b-5-2|★ Theorem §C5b.5.2]]; Theorem §CA.4.2 (transform in $\mathcal S'$): solutions as transforms, the mode expansion, the propagator limit — [[§C5a.11 The Spinors u(p), v(p) and Their Dirac Conjugates#^rem-c5a-11-2|§C5a.11, Remark: In what sense a general solution is a superposition of these plane waves]], [[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-1|Theorem §C5b.2.1]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-4|Theorem §C5b.8.4]]; Theorem §CA.4.3 (plane-wave delta): mode extraction, $\hat H$ and $\hat Q$ in modes, the mode algebra, spin at rest — [[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-3|Theorem §C5b.2.3]], [[§C5b.3 Energy, Momentum and the Zero-Point Energy#^thm-c5b-3-2|Theorem §C5b.3.2]], [[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-5|Theorem §C5b.2.5]], [[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-4|Theorem §C5b.2.4]], [[§C5b.4 Fermions, Fock Space and the Pauli Principle#^thm-c5b-4-3|Theorem §C5b.4.3]], [[§C5b.1 Canonical Quantization of the Dirac Field|§C5b.1]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-1|Theorem §C5b.8.1]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-7|Theorem §C5b.8.7]]; Theorem §CA.4.4 (rules): derivatives of plane waves in the mode expansion — [[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-1|Theorem §C5b.2.1]], [[§C5b.3 Energy, Momentum and the Zero-Point Energy#^thm-c5b-3-1|Theorem §C5b.3.1]]; Theorem §CA.4.5 (translation, phase; rules in $\mathcal S'$): Dirac two-point functions as $i\slashed{\partial} + m$ applied to scalar ones — [[§C5b.7 Wightman Functions, the Anticommutator Function and Microcausality#^thm-c5b-7-1|Theorem §C5b.7.1]], [[§C5b.7 Wightman Functions, the Anticommutator Function and Microcausality#^thm-c5b-7-2|Theorem §C5b.7.2]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-3|Theorem §C5b.8.3]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-4|Theorem §C5b.8.4]]; Theorem §CA.4.7 (exchanging integrals; split exponentials) — [[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-3|Theorem §C5b.2.3]], [[§C5b.3 Energy, Momentum and the Zero-Point Energy#^thm-c5b-3-2|Theorem §C5b.3.2]], [[§C5b.1 Canonical Quantization of the Dirac Field|§C5b.1]] (Mathematical background), [[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-4|Theorem §C5b.2.4]], [[§C5b.6 The Heisenberg Dirac Field#^thm-c5b-6-1|Theorem §C5b.6.1]]; Theorem §CA.4.6 (changes of variable): relabelling $\mathbf p \to -\mathbf p$ — [[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-1|Theorem §C5b.2.1]], [[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-4|Theorem §C5b.2.4]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-3|Theorem §C5b.8.3]], [[§C5b.1 Canonical Quantization of the Dirac Field|§C5b.1]] (Mathematical background), [[§C5b.3 Energy, Momentum and the Zero-Point Energy#^thm-c5b-3-2|Theorem §C5b.3.2]], [[§C5b.8 Green's Functions and the Dirac Feynman Propagator#^thm-c5b-8-7|Theorem §C5b.8.7]]; Remark: A linear equation becomes algebra: the Dirac equation for plane waves — [[§C5a.10 Plane-Wave Solutions꞉ the Eigenvalue Problem, the Rest Frame and the Boost#^thm-c5a-10-1|Theorem §C5a.10.1]].
> - **Used in** (C9 items): Theorem §CA.4.6 (changes of variable): relabelling $\mathbf p \to -\mathbf p$ under parity — [[§C9.1 Discrete Lorentz Transformations#^thm-c9-1-1|Theorem §C9.1.1]], [[§C9.3 Parity on States, Spinors and the Dirac Field#^thm-c9-3-5|Theorem §C9.3.5]], [[§C9.3 Parity on States, Spinors and the Dirac Field#^thm-c9-3-8|Theorem §C9.3.8]], [[§C9.2 Parity of the Scalar Field#^thm-c9-2-2|Theorem §C9.2.2]], [[§C9.5 Intrinsic Parity, Pseudoscalars and the Parity Phase#^thm-c9-5-2|Theorem §C9.5.2]], [[§C9.5 Intrinsic Parity, Pseudoscalars and the Parity Phase#^thm-c9-5-6|Theorem §C9.5.6]], [[§C9.9 Time Reversal on States, Spinors and the Dirac Field#^thm-c9-9-7|Theorem §C9.9.7]], [[§C9.13 Time Reversal of the S-Matrix and Detailed Balance#^thm-c9-13-4|Theorem §C9.13.4]]; Theorem §CA.4.3 (Plane Waves Integrate to a Delta Function) — [[§C9.8 Physical Spin versus Wave-Function Spin#^thm-c9-8-1|Theorem §C9.8.1]].
> - **Used in** (C4 and C8b items): Def. §CA.4.1 (Fourier Transform in Space and Spacetime) — [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing|§C4.6]], [[§C4.11 Vector-Field Propagators|§C4.11]]; Theorem §CA.4.2 (The Fourier Transform of Tempered Distributions) — [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-5|Theorem §C4.4.5]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-7|Theorem §C4.5.7]], [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra|§C4.4★]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field|§C4.5★]], [[§C4.10 The Gupta–Bleuler Condition and Physical Photons#^thm-c4-10-3|Theorem §C4.10.3]], [[§C8b.9 Photon Helicity#^thm-c8b-9-5|Theorem §C8b.9.5]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-7|Theorem §C4.11.7]]; Theorem §CA.4.3 (Plane Waves Integrate to a Delta Function) — [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-6|Theorem §C4.4.6]], [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-7|Theorem §C4.4.7]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-2|Theorem §C4.5.2]], [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra|§C4.4★]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field|§C4.5★]], [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]], [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-10|Theorem §C4.8.10]], [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-11|Theorem §C4.8.11]], [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-1|Theorem §C4.9.1]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-9|Theorem §C4.5.9]], [[§C8b.9 Photon Helicity#^thm-c8b-9-7|★ Theorem §C8b.9.7]], [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra|§C4.8]]; Theorem §CA.4.4 (Rules of the Fourier Transform) — [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^rem-c4-4-1|§C4.4★, Remark: In what sense the Proca field is a distribution]], [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-7|Theorem §C4.4.7]], [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^rem-c4-6-1|§C4.6, Remark: The longitudinal mode decouples from conserved currents]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-9|Theorem §C4.11.9]]; Theorem §CA.4.5 (Translation, Phase, and the Rules in 𝒮′) — [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-1|Theorem §C4.11.1]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-3|Theorem §C4.11.3]], [[§C4.11 Vector-Field Propagators#^thm-c4-11-4|Theorem §C4.11.4]], [[§C4.11 Vector-Field Propagators|§C4.11]]; Theorem §CA.4.7 (Exchanging the Space and Momentum Integrals) — [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^rem-c4-4-1|§C4.4★, Remark: In what sense the Proca field is a distribution]], [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-6|Theorem §C4.4.6]], [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-7|Theorem §C4.4.7]], [[§C4.6 The Maxwell Field, Gauge Symmetry and Gauge Fixing#^thm-c4-6-5|Theorem §C4.6.5]], [[§C4.8 Covariant Quantization꞉ Modes and the Indefinite Mode Algebra#^thm-c4-8-10|Theorem §C4.8.10]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-2|Theorem §C4.5.2]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-9|Theorem §C4.5.9]]; Theorem §CA.4.6 (Changes of Integration Variable: Relabelling, Shifting, Rescaling, Rotating) — [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-5|Theorem §C4.4.5]], [[§C4.4★ Quantizing the Proca Field꞉ Modes and the Mode Algebra#^thm-c4-4-7|Theorem §C4.4.7]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-4|Theorem §C4.5.4]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-7|Theorem §C4.5.7]], [[§C4.9 Energy, Momentum and the Indefinite Fock Space#^thm-c4-9-3|Theorem §C4.9.3]], [[§C4.5★ Energy, Momentum and the Spin-One Quanta of the Proca Field#^thm-c4-5-10|Theorem §C4.5.10]], [[§C8b.9 Photon Helicity#^thm-c8b-9-7|★ Theorem §C8b.9.7]].
> - **Used in** (Electromagnetism C items): Def. §CA.4.1 (conventions): plane-wave solutions, the free field in Fourier space — [[§C1.1 Building the Maxwell Action#^ex-c1-1-1|EM Example §C1.1.1]], [[§C1.4 Gauge Fixing and the Two Polarizations#^thm-c1-4-4|EM Theorem §C1.4.4]]; Theorem §CA.4.1 (inversion, Plancherel): Klein–Gordon solutions as superpositions of plane waves — [[§C1.1 Building the Maxwell Action#^ex-c1-1-1|EM Example §C1.1.1]]; Theorem §CA.4.3 (plane-wave delta): the cylindrical form of the free Green function — [[§C7.4 Constructing Green Functions#^thm-c7-4-2|EM Theorem §C7.4.2]]; Theorem §CA.4.4 (rules): derivatives of plane waves, the transverse current, two degrees of freedom per point — [[§C1.1 Building the Maxwell Action#^ex-c1-1-1|EM Example §C1.1.1]], [[§C1.4 Gauge Fixing and the Two Polarizations#^thm-c1-4-2|EM Theorem §C1.4.2]], [[§C1.4 Gauge Fixing and the Two Polarizations#^thm-c1-4-4|EM Theorem §C1.4.4]]; Theorem §CA.4.5 (translation, phase; rules in $\mathcal S'$): conservation of the point-charge current in Fourier space — [[§C1.3 Gauge Symmetry and Charge Conservation#^ex-c1-3-1|EM Example §C1.3.1]].
> - **Used in** (C6a places, Lecture 14): Theorem §CA.4.3 — momentum conservation at a vertex, the momentum-space rules and the tilted vertex integral ([[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-1|Theorem §C6a.11.1]], [[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-2|Theorem §C6a.11.2]], [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-1|Theorem §C6a.12.1]]), [[§C6a.0 Setups and Observables#^thm-c6a-0-4|Theorem §C6a.0.4]], [[§C6a.11 Feynman Rules in Momentum Space#^rem-c6a-11-2|§C6a.11, Remark: In what sense the momentum-space rules hold]], [[§C6a.11 Feynman Rules in Momentum Space|§C6a.11]], [[§C6a.14 Feynman Rules for Polynomial Interactions#^thm-c6a-14-5|Theorem §C6a.14.5]], [[§C6a.14 Feynman Rules for Polynomial Interactions|§C6a.14]]; Theorem §CA.4.7 — vertex integrals done before momentum integrals ([[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-1|Theorem §C6a.11.1]]), [[§C6a.1 From Free to Interacting Fields|§C6a.1]], [[§C6a.2 The Interaction Picture#^ex-c6a-2-1|Example §C6a.2.1]], [[§C6a.11 Feynman Rules in Momentum Space|§C6a.11]]; Theorem §CA.4.6 — relabelling vertices and momenta ([[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-1|Theorem §C6a.9.1]], [[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-2|Theorem §C6a.11.2]], [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-3|Theorem §C6a.12.3]], [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-4|Theorem §C6a.12.4]]), [[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-2|Theorem §C6a.8.2]], [[§C6a.11 Feynman Rules in Momentum Space|§C6a.11]], [[§C6a.14 Feynman Rules for Polynomial Interactions#^thm-c6a-14-4|Theorem §C6a.14.4]], [[§C6a.14 Feynman Rules for Polynomial Interactions#^thm-c6a-14-5|Theorem §C6a.14.5]]; Def. §CA.4.1 — [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-8|Theorem §C6c.7.8]], [[§C6a.0 Setups and Observables|§C6a.0]], [[§C6a.1 From Free to Interacting Fields|§C6a.1]], [[§C6a.11 Feynman Rules in Momentum Space#^def-c6a-11-1|Def. §C6a.11.1]]; Theorem §CA.4.2 — [[§C6a.11 Feynman Rules in Momentum Space#^def-c6a-11-1|Def. §C6a.11.1]]; Theorem §CA.4.4 — [[§C6a.1 From Free to Interacting Fields#^thm-c6a-1-7|Theorem §C6a.1.7]], [[§C6a.1 From Free to Interacting Fields|§C6a.1]], [[§C6a.2 The Interaction Picture#^ex-c6a-2-1|Example §C6a.2.1]]; Theorem §CA.4.5 — [[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-2|Theorem §C6a.8.2]].
> - **Used in** (C6b places, Lecture 15): Theorem §CA.4.3 — the impact-parameter integral $\int d^2b\,e^{-i\mathbf b\cdot\mathbf k} = (2\pi)^2\delta^2$ ([[§C6b.9 Evaluating the Cross Section#^thm-c6b-9-3|Theorem §C6b.9.3]]), [[§C6b.1 The S-Matrix and the Invariant Amplitude|§C6b.1]], [[§C6b.2 Transition Probabilities in a Box#^thm-c6b-2-3|Theorem §C6b.2.3]], [[§C6b.6 Decay Kinematics#^ex-c6b-6-1|Example §C6b.6.1]], [[§C6b.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c6b-10-4|Theorem §C6b.10.4]]; Theorem §CA.4.7 — the integrals of the squared wave-packet amplitude exchanged freely (same place), [[§C6b.9 Evaluating the Cross Section#^thm-c6b-9-3|Theorem §C6b.9.3]], [[§C6b.10 Scattering off a Fixed Target꞉ the Cross Section in an External Potential#^thm-c6b-10-4|Theorem §C6b.10.4]].
> - **Used in** (C6b places, Lecture 15; Yu §6.5): Theorem §CA.4.10 — $(2\pi)^4\delta^4(0) = \tilde V\tilde T$ and the count of box states ([[§C6b.2 Transition Probabilities in a Box#^thm-c6b-2-3|Theorem §C6b.2.3]], [[§C6b.2 Transition Probabilities in a Box#^thm-c6b-2-6|Theorem §C6b.2.6]]), [[§C6b.1 The S-Matrix and the Invariant Amplitude|§C6b.1]], [[§C6b.2 Transition Probabilities in a Box#^thm-c6b-2-2|Theorem §C6b.2.2]], [[§C6b.5 Decay Widths#^thm-c6b-5-6|Theorem §C6b.5.6]], [[§C6b.9 Evaluating the Cross Section#^rem-c6b-9-3|§C6b.9, Remark: Yu's route]], [[§C6b.9 Evaluating the Cross Section|§C6b.9]].
> - **Used in** (C6d items, Lecture 17): Theorem §CA.4.3 — the vertex deltas of the Yukawa rules and the direction of momentum on fermion lines ([[§C6d.1 Yukawa Theory#^thm-c6d-1-3|Theorem §C6d.1.3]], [[§C6d.2 Contractions with External Fermions#^thm-c6d-2-1|Theorem §C6d.2.1]], [[§C6d.6 Momentum-Space Feynman Rules#^thm-c6d-6-2|Theorem §C6d.6.2]], [[§C6d.4 First Order#^thm-c6d-4-4|Theorem §C6d.4.4]], [[§C6d.5 Second Order#^ex-c6d-5-2|Example §C6d.5.2]]), [[§C6d.4 First Order#^ex-c6d-4-1|Example §C6d.4.1]], [[§C6d.4 First Order#^ex-c6d-4-3|★ Example §C6d.4.3]], [[§C6d.4 First Order#^thm-c6d-4-2|★ Theorem §C6d.4.2]], [[§C6d.5 Second Order#^ex-c6d-5-1|★ Example §C6d.5.1]], [[§C6d.5 Second Order#^ex-c6d-5-3|★ Example §C6d.5.3]], [[§C6d.5 Second Order#^ex-c6d-5-4|★ Example §C6d.5.4]], [[§C6d.5 Second Order#^ex-c6d-5-5|★ Example §C6d.5.5]], [[§C6d.5 Second Order#^ex-c6d-5-6|★ Example §C6d.5.6]], [[§C6d.7 The Yukawa Potential#^thm-c6d-7-3|Theorem §C6d.7.3]].
> - **Used in** (C8a and §C6d.7 items, Lecture 18): Theorem §CA.4.3 — the vertex deltas of the QED rules and the plane wave of an external photon ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-1|Theorem §C8a.4.1]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-3|Theorem §C8a.4.3]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]]); the energy delta of the Born amplitude ([[§C6d.7 The Yukawa Potential#^thm-c6d-7-5|Theorem §C6d.7.5]]), [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c8a-10-4|Theorem §C8a.10.4]], [[§C8a.27★ Derivative Couplings and Scalar QED#^pr-c8a-27-1|Principle §C8a.27.1]]; Def. §CA.4.1 — the Fourier convention of the photon propagator, [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator|§C8a.3]] (Mathematical background), [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula|§C8a.10]], [[§C8a.27★ Derivative Couplings and Scalar QED|§C8a.27★]] (Mathematical background); Theorem §CA.4.11 — [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula#^thm-c8a-10-6|Theorem §C8a.10.6]], [[§C8a.10 Scattering off an External Potential꞉ the Rutherford Formula|§C8a.10]], [[§C8a.11 Mott's Formula꞉ the Relativistic Electron in a Coulomb Field|§C8a.11]] (Mathematical background); Theorem §CA.4.4 — [[§C8a.27★ Derivative Couplings and Scalar QED|§C8a.27★]] (Mathematical background).
> - **Used in** (C6c places): Def. §CA.4.1 — [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route|§C6c.7]], [[§C6c.11 Feynman Rules from the Lagrangian#^pr-c6c-11-4|Principle §C6c.11.4]], [[§C6c.11 Feynman Rules from the Lagrangian|§C6c.11]]; Theorem §CA.4.3 — [[§C6c.1 Amplitudes from Correlation Functions#^thm-c6c-1-2|Theorem §C6c.1.2]], [[§C6c.2 Contractions with External Particles#^thm-c6c-2-5|Theorem §C6c.2.5]], [[§C6c.2 Contractions with External Particles|§C6c.2]], [[§C6c.3 Wick's Theorem between Particle States|§C6c.3]] (Mathematical background), [[§C6c.4 First Order꞉ Enumerate, then Filter#^ex-c6c-4-1|Example §C6c.4.1]], [[§C6c.4 First Order꞉ Enumerate, then Filter#^ex-c6c-4-2|Example §C6c.4.2]], [[§C6c.4 First Order꞉ Enumerate, then Filter#^thm-c6c-4-1|Theorem §C6c.4.1]], [[§C6c.5 Second Order꞉ Loops, Amputation and Symmetry Factors#^ex-c6c-5-2|★ Example §C6c.5.2]], [[§C6c.6 Feynman Rules for Amplitudes#^ex-c6c-6-3|Example §C6c.6.3]], [[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-1|Theorem §C6c.6.1]], [[§C6c.6 Feynman Rules for Amplitudes#^thm-c6c-6-3|Theorem §C6c.6.3]], [[§C6c.8 The Linear Sigma Model꞉ Fields with an Internal Index#^thm-c6c-8-3|Theorem §C6c.8.3]], [[§C6c.9 The Linear Sigma Model꞉ the Broken Phase#^thm-c6c-9-6|Theorem §C6c.9.6]], [[§C6c.11 Feynman Rules from the Lagrangian#^ex-c6c-11-4|Example §C6c.11.4]], [[§C6c.11 Feynman Rules from the Lagrangian#^thm-c6c-11-2|Theorem §C6c.11.2]]; Theorem §CA.4.4 — [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-2|Theorem §C6c.7.2]], [[§C6c.11 Feynman Rules from the Lagrangian#^pr-c6c-11-4|Principle §C6c.11.4]]; Theorem §CA.4.6 — [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-2|Theorem §C6c.7.2]]; Theorem §CA.4.10 — [[§C6c.13 From the Question to the Formula#^ex-c6c-13-3|Example §C6c.13.3]].
> - **Used in** (Procedures): Theorem §CA.4.4 — [[P2 Green's Functions by Contour Integration#^p2-1|P2, step 1]]; Theorem §CA.4.10 — [[P7 From ℳ to σ or Γ#^p7-3|P7, step 3]].
> - **Used in** (C11 places, Lecture 23): Theorem §CA.4.3 — $\delta(x_{i+1} - x_i) = \int\frac{dp_i}{2\pi}e^{ip_i(x_{i+1} - x_i)}$ in the time-sliced path integral ([[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-5|Theorem §C11.1.5]], [[§C11.1 The Path Integral in Quantum Mechanics꞉ Sum over Paths and the Phase-Space Form#^thm-c11-1-7|Theorem §C11.1.7]]) and the identity kernel of the midpoint rule ([[§CA.10 Weyl Ordering and the Midpoint Rule#^thm-ca-10-2|Theorem §CA.10.2]]); Theorem §CA.4.6 — the shifts that complete the square in the momentum integrals ([[§C11.2 The Lagrangian Path Integral and Its Measure#^thm-c11-2-1|Theorem §C11.2.1]], [[§C11.2 The Lagrangian Path Integral and Its Measure#^ex-c11-2-1|Example §C11.2.1]], [[§C11.3 The Path Integral for a Scalar Field#^thm-c11-3-5|Theorem §C11.3.5]]).
> - **Used in** (Lecture 24 places): Theorem §CA.4.10 — the periodic box in space and in time: the four-dimensional modes $k_n^\mu = 2\pi n^\mu/L$ ([[§C11.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^def-c11-5-2|Def. §C11.5.2]], [[§C11.5 The Free Path Integral꞉ Fourier Modes, the iε and Functional Determinants#^thm-c11-5-1|Theorem §C11.5.1]]); Theorems §CA.4.3–§CA.4.4 — the inverse of the kernel verified in momentum space ([[§C11.6 The Generating Functional and Wick's Theorem#^thm-c11-6-4|Theorem §C11.6.4]], [[§C11.8 The Path Integral and Statistical Mechanics꞉ the Wick Rotation#^thm-c11-8-4|Theorem §C11.8.4]]).
