---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C6c
section: C6c.7
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C6c.6 Feynman Rules for Amplitudes]] · ↑ [[· C6c Feynman Rules for Amplitudes]] · [[§C6c.8 The Linear Sigma Model꞉ Fields with an Internal Index]] →

*Sources: PHY 513, Problem Set 8, Problem 3 (based on PS Problem 4.1; the user's solution, parts (a)–(f), submitted 2026-10-30) · Peskin & Schroeder, An Introduction to Quantum Field Theory, Problem 4.1; §2.4, pp. 32–33, eqs. (2.61)–(2.66) · the course's time-ordered exponential and Wick's theorem ([[§C6a.3 The Time-Evolution Operator and Time Ordering|§C6a.3]], [[§C6a.7 Wick's Theorem|§C6a.7]]).*

A classical source switched on for a finite time leaves the vacuum in a state with some particles. [[§C2b.9 Particle Production by a Classical Source|§C2b.9]] answered this with the retarded function: the late-time field has shifted annihilation operators and the final state is a coherent state, with Poisson-distributed particle number. This section reaches the same answer the way Problem Set 8 asks, through the interaction picture: the probabilities are squares of matrix elements of the time-ordered exponential ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^def-c6a-3-1|Def. §C6a.3.1]]), Wick's theorem turns them into diagrams with one-legged **source vertices**, and the vacuum diagrams exponentiate. Two general tools are used: the contraction of a field with an outgoing particle ([[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]], first written for this problem and since moved to [[§C6c.2 Contractions with External Particles|§C6c.2]], with Wick's theorem between particle states) and the measure on $n$-particle states ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-5|Theorem §C6c.7.5]]; the overlap of two $n$-particle states it rests on, also written for this problem, is now [[§C6c.2 Contractions with External Particles#^lem-c6c-2-3|Lemma §C6c.2.3]]). Everything below is the user's solution, tagged by part.

*Conventions* ([[Larsen PHY 513]]): the source model is [[§C2b.6 Green's Functions and Contours#^mod-c2b-6-1|Model §C2b.6.1]], $j$ real, smooth, nonzero only for a finite time, $\hat H_{\rm int}(t) = -\int d^3x\,j(t, \mathbf x)\,\hat\phi(\mathbf x)$; $\tilde j(k) = \int d^4x\,e^{ik\cdot x}j(x)$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]]) with $k^0 = E_{\mathbf k}$ where stated; **one-particle states $|\mathbf k\rangle = \hat a^\dagger_{\mathbf k}|0\rangle$, not relativistically normalized** ([[§C6c.2 Contractions with External Particles#^cau-c6c-2-1|Caution: Two normalizations of one-particle states]]); $\lambda$ is the mean number of particles produced (PS's letter; there is no $\phi^4$ coupling in this section); $\hat\phi^\pm$ the positive- and negative-frequency parts ([[§C2b.1 Heisenberg Fields#^thm-c2b-1-5|Theorem §C2b.1.5]]).

**Setup and scope: exact, no asymptotic subtleties.** The setup of every box below is [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]], the same system as [[§C2b.6 Green's Functions and Contours#^mod-c2b-6-1|Model §C2b.6.1]] written as a Hamiltonian. The source of Model §C2b.6.1 is nonzero only for a finite time: $j(t, \mathbf x) = 0$ for $t \notin [t_1, t_2]$. Hence the interaction has compact support in time,
$$
\hat H(t) = \hat H_0 + \hat H_{\rm int}(t) , \qquad \hat H_{\rm int}(t) = -\int d^3x\,j(t, \mathbf x)\,\hat\phi(\mathbf x) = 0 \quad\text{for } t < t_1 \text{ and } t > t_2 ,
$$
so $\hat H = \hat H_0$ at early and late times; the free Fock states $\hat a^\dagger\cdots|0\rangle$ are the exact in and out states and the in and out vacuum is exactly $|0\rangle$ (the interacting vacuum $|\Omega\rangle$ of [[§C6a.5 The Interacting Vacuum and the Two-Point Function|§C6a.5]] plays no role); and the interaction-picture evolution operator ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-7|Theorem §C6a.3.7]]) satisfies $U(t, t') = \mathbb 1$ for $t, t' < t_1$ or $t, t' > t_2$, so
$$
\hat S = U(+\infty, -\infty) = U(t_2, t_1) = T\Bigl\{\exp\Bigl[i\int d^4x\,j(x)\,\hat\phi_I(x)\Bigr]\Bigr\}
$$
holds exactly, not only at lowest order ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^thm-c6b-1-1|Theorem §C6b.1.1]] with $\hat H_{\rm int}(t) \to 0$; no $\sqrt Z$, unlike [[§C6c.1 Amplitudes from Correlation Functions#^cau-c6c-1-2|§C6c.1, Caution: The rule is stated at lowest order]]). The source is classical, so nothing is renormalized.

A vacuum sum over diagrams weighted by $1/S$ is the exponential of its connected part, $\sum_D\frac{w(D)}{S(D)} = \exp\bigl(\sum_C\frac{w(C)}{S(C)}\bigr)$ for weights multiplicative over connected components ([[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-3|Theorem §CA.9.3]], proved in CA and listed at the end; for the $\phi^4$ bubbles [[§C6a.13 Exponentiation of the Vacuum Bubbles and the Vacuum Energy Density#^thm-c6a-13-1|Theorem §C6a.13.1]]), and the counting of [[§CA.8 Pairings, Diagrams and Symmetry Factors|§CA.8]] holds for vertices with one leg, $|G_n| = n!$ ([[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-4|Theorem §CA.9.4]], 1 and 4).

## No particles

> [!theorem] Theorem §C6c.7.1: The Vacuum-Persistence Amplitude of a Source
> The probability that the source creates no particles is
>
> $$
> P(0) = |\mathcal A(0)|^2, \qquad \mathcal A(0) = \langle0|\,T\Bigl\{\exp\Bigl[i\int d^4x\,j(x)\,\hat\phi_I(x)\Bigr]\Bigr\}|0\rangle ,
> $$
>
> and the amplitude to end in a free state $|f\rangle$ is $\langle f|T\{\exp[i\int d^4x\,j\hat\phi_I]\}|0\rangle$.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]]; *applies:* as in the opening: exact, all orders in $j$.
>
> *Source: PHY 513, Problem Set 8, Problem 3(a) (the user's solution) · PS Problem 4.1(a)*

^thm-c6c-7-1

> [!derivation]- Derivation
> **Step 1** (interaction picture). $\hat H_0|0\rangle = 0$, and since $j = 0$ outside a finite time interval, before and after it the Hamiltonian is $\hat H_0$: the in and out states with no particles are $|0\rangle$. With the interaction-picture field $\hat\phi_I(t, \mathbf x) = e^{i\hat H_0t}\hat\phi(\mathbf x)e^{-i\hat H_0t}$ ([[§C6a.2 The Interaction Picture#^def-c6a-2-1|Def. §C6a.2.1]]),
>
> $$
> \hat H_I(t) = e^{i\hat H_0t}\hat H_{\rm int}(t)e^{-i\hat H_0t} = -\int d^3x\,j(t, \mathbf x)\,\hat\phi_I(t, \mathbf x) ,
> $$
>
> $j$ being a number. The evolution operator is the time-ordered exponential ([[§C6a.4 The Time-Evolution Operator Between Two Times#^thm-c6a-4-2|Theorem §C6a.4.2]]; its derivation uses only $i\partial_tU = \hat H_I(t)U$, so an explicitly time-dependent $\hat H_I(t)$ is allowed):
>
> $$
> \hat U(t, t') = T\Bigl\{\exp\Bigl[-i\int_{t'}^tdt''\,\hat H_I(t'')\Bigr]\Bigr\} .
> $$
>
> **Step 2** (the amplitude). ${}_{\rm out}\langle0|0\rangle_{\rm in} = \lim_{T\to\infty}\langle0|\hat U(T, -T)|0\rangle$, and the exponent is
>
> $$
> -i\int_{-T}^Tdt\Bigl(-\int d^3x\,j(t, \mathbf x)\,\hat\phi_I(t, \mathbf x)\Bigr) = i\int_{-T}^Tdt\int d^3x\,j(x)\,\hat\phi_I(x) \;\xrightarrow{T\to\infty}\; i\int d^4x\,j(x)\,\hat\phi_I(x) ,
> $$
>
> the limit trivial because $j$ has compact support in time. So $\mathcal A(0)$ is as stated, $P(0) = |\mathcal A(0)|^2$; for any free final state the same steps give $\langle f|\hat U(\infty, -\infty)|0\rangle$.
>
> **What the derivation shows.**
> - Unlike $\phi^4$ theory ([[§C6a.5 The Interacting Vacuum and the Two-Point Function|§C6a.5]]) no $T(1 - i\varepsilon)$ projection is needed: the interaction is switched off, and the free vacuum is the in- and out-vacuum (the setup of [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]], stated in the opening).

^der-c6c-7-1

*Uses:* [[§C6a.2 The Interaction Picture#^def-c6a-2-1|Def. §C6a.2.1]], [[§C6a.4 The Time-Evolution Operator Between Two Times#^thm-c6a-4-2|Theorem §C6a.4.2]], [[§C2b.6 Green's Functions and Contours#^mod-c2b-6-1|Model §C2b.6.1]]

> [!theorem] Theorem §C6c.7.2: The No-Particle Probability to Order j²
> $$
> P(0) = 1 - \lambda + O(j^4), \qquad \lambda = \int\frac{d^3k}{(2\pi)^3}\,\frac{1}{2E_{\mathbf k}}\,\bigl|\tilde j(k)\bigr|^2\Big|_{k^0 = E_{\mathbf k}} ,
> $$
>
> with $\mathcal A(0) = 1 + \mathcal A_2 + O(j^4)$, $\mathcal A_2 = -\frac{i}{2}\int\frac{d^4p}{(2\pi)^4}\frac{|\tilde j(p)|^2}{p^2 - m^2 + i\varepsilon}$ and $2\operatorname{Re}\mathcal A_2 = -\lambda$. $\lambda$ is the mean number $\bar N$ of [[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-4|Theorem §C2b.9.4]].
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]]; *applies:* as in the opening; the expansion to order $j^2$ (all orders: [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-3|Theorem §C6c.7.3]]).
>
> *Source: PHY 513, Problem Set 8, Problem 3(b) (the user's solution; the problem's comment: "Extracting that real part from the Feynman propagator is where the $i\epsilon$ prescription does its work") · PS Problem 4.1(b)*

^thm-c6c-7-2

> [!derivation]- Derivation
> **Step 1** (expand). $j$ is a number, so it and the integrals come out of the time ordering ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^def-c6a-3-1|Def. §C6a.3.1]]):
>
> $$
> T\exp\Bigl(i\int d^4x\,j\hat\phi_I\Bigr) = \sum_{n\ge0}\frac{i^n}{n!}\int d^4x_1\cdots d^4x_n\,j(x_1)\cdots j(x_n)\,T\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_n)\} ,
> $$
>
> the $n$-th term of order $j^n$. $P(0)$ to order $j^2$ with remainder $O(j^4)$ needs $\mathcal A(0) = 1 + \mathcal A_1 + \mathcal A_2 + \mathcal A_3 + O(j^4)$, $\mathcal A_n = \frac{i^n}{n!}\int\prod d^4x_i\,j(x_i)\,\langle0|T\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_n)\}|0\rangle$.
>
> **Step 2** (the probability). $\mathcal A_n^{\ast}$ is of order $j^n$ like $\mathcal A_n$, so
>
> $$
> P(0) = (1 + \mathcal A_1 + \mathcal A_2 + \mathcal A_3)(1 + \mathcal A_1^{\ast} + \mathcal A_2^{\ast} + \mathcal A_3^{\ast}) + O(j^4) = 1 + 2\operatorname{Re}\mathcal A_1 + \bigl(2\operatorname{Re}\mathcal A_2 + |\mathcal A_1|^2\bigr) + \bigl(2\operatorname{Re}\mathcal A_3 + 2\operatorname{Re}(\mathcal A_1\mathcal A_2^{\ast})\bigr) + O(j^4) .
> $$
>
> **Step 3** (odd orders). Every term of the mode expansion of $\hat\phi_I$ has one $\hat a$ or one $\hat a^\dagger$, so $\langle0|\hat\phi_I(x)|0\rangle = 0$ and $\mathcal A_1 = 0$. By Wick's theorem ([[§C6a.7 Wick's Theorem#^thm-c6a-7-2|Theorem §C6a.7.2]]), with $\hat\phi_i \equiv \hat\phi_I(x_i)$, $D_{ij} = D_F(x_i - x_j)$,
>
> $$
> T\{\hat\phi_1\hat\phi_2\hat\phi_3\} = \,:\!\hat\phi_1\hat\phi_2\hat\phi_3\!: + D_{12}\hat\phi_3 + D_{13}\hat\phi_2 + D_{23}\hat\phi_1 ;
> $$
>
> every term keeps an uncontracted field, and $\langle0|{:}\cdots{:}|0\rangle = 0$ ([[§C6a.6 Normal Ordering and Contractions#^thm-c6a-6-1|Theorem §C6a.6.1]], 2), $\langle0|\hat\phi_i|0\rangle = 0$: $\mathcal A_3 = 0$. So $P(0) = 1 + 2\operatorname{Re}\mathcal A_2 + O(j^4)$.
>
> **Step 4** ($\mathcal A_2$). $\langle0|T\{\hat\phi_1\hat\phi_2\}|0\rangle = \langle0|{:}\hat\phi_1\hat\phi_2{:}|0\rangle + D_{12} = D_F(x_1 - x_2) = \int\frac{d^4p}{(2\pi)^4}\frac{i\,e^{-ip\cdot(x_1 - x_2)}}{p^2 - m^2 + i\varepsilon}$ ([[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]]). With $e^{-ip\cdot(x_1 - x_2)} = e^{-ip\cdot x_1}e^{ip\cdot x_2}$ and the $p$-integral outside,
>
> $$
> \mathcal A_2 = -\frac12\int\frac{d^4p}{(2\pi)^4}\frac{i}{p^2 - m^2 + i\varepsilon}\underbrace{\int d^4x_1\,j(x_1)e^{-ip\cdot x_1}}_{\tilde j(-p)}\;\underbrace{\int d^4x_2\,j(x_2)e^{ip\cdot x_2}}_{\tilde j(p)} = -\frac i2\int\frac{d^4p}{(2\pi)^4}\frac{|\tilde j(p)|^2}{p^2 - m^2 + i\varepsilon} ,
> $$
>
> using $\tilde j(-p) = \tilde j(p)^{\ast}$ for real $j$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-4|Theorem §CA.4.4]], 4).
>
> **Step 5** (real part, the user's route). For real $A$, $B$, $C$: $\frac{A}{B + iC} = \frac{AB}{B^2 + C^2} - i\frac{AC}{B^2 + C^2}$. With $A = |\tilde j(p)|^2$, $B = p^2 - m^2$, $C = \varepsilon$, the first part times $-\frac i2$ is imaginary, so
>
> $$
> \operatorname{Re}\mathcal A_2 = -\frac12\int\frac{d^4p}{(2\pi)^4}\,|\tilde j(p)|^2\,\frac{\varepsilon}{(p^2 - m^2)^2 + \varepsilon^2} .
> $$
>
> $\frac{\varepsilon}{x^2 + \varepsilon^2}$ has area $\pi$ and tends to $\pi\delta(x)$ as $\varepsilon \to 0^+$ (after the integration); this is the $-i\pi\delta(p^2 - m^2)$ of [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-6|Theorem §CA.7.6]], 1, the home of the step. $p^2 - m^2 = (p^0)^2 - E_{\mathbf p}^2$ has simple zeros $p^0 = \pm E_{\mathbf p}$ with $|\partial_{p^0}(p^2 - m^2)| = 2E_{\mathbf p}$ ([[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], 2):
>
> $$
> \delta(p^2 - m^2) = \frac{\delta(p^0 - E_{\mathbf p})}{2E_{\mathbf p}} + \frac{\delta(p^0 + E_{\mathbf p})}{2E_{\mathbf p}}, \qquad \int dp^0\,\pi|\tilde j(p)|^2\delta(p^2 - m^2) = \frac{\pi}{2E_{\mathbf p}}\bigl(|\tilde j(E_{\mathbf p}, \mathbf p)|^2 + |\tilde j(-E_{\mathbf p}, \mathbf p)|^2\bigr) .
> $$
>
> **Step 6** (the two terms are equal). $\tilde j(-E_{\mathbf p}, \mathbf p) = \tilde j(E_{\mathbf p}, -\mathbf p)^{\ast}$ (reality), and $\mathbf p \to -\mathbf p$ in $\int d^3p$ (Jacobian 1, $E_{-\mathbf p} = E_{\mathbf p}$, [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]], 1) turns the second into the first. With $\frac{d^4p}{(2\pi)^4} = \frac{d^3p}{(2\pi)^3}\frac{dp^0}{2\pi}$:
>
> $$
> 2\operatorname{Re}\mathcal A_2 = -\int\frac{d^3p}{(2\pi)^3}\,\frac{1}{2\pi}\,\frac{\pi}{2E_{\mathbf p}}\,2\,|\tilde j(E_{\mathbf p}, \mathbf p)|^2 = -\int\frac{d^3p}{(2\pi)^3}\frac{|\tilde j(E_{\mathbf p}, \mathbf p)|^2}{2E_{\mathbf p}} = -\lambda .
> $$
>
> ⚑ By-product: only the on-shell values $\tilde j(E_{\mathbf p}, \mathbf p)$ enter: the $i\varepsilon$ selects the mass shell, and $\lambda = \bar N$ of [[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-4|Theorem §C2b.9.4]] (same integral): the source radiates only its on-shell components ([[§C2b.9 Particle Production by a Classical Source#^rem-c2b-9-1|§C2b.9, Remark: Only the on-shell part of the source radiates]]).
>
> **What the derivation shows.**
> - The imaginary part of $\mathcal A_2$ (a phase) does not enter $P(0)$; the real part is the $\delta$-function part of the Feynman propagator ($2\operatorname{Re}\mathcal A_2 = -\lambda$ in the statement; [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-2|Theorem §CA.7.2]]).

^der-c6c-7-2

*Uses:* [[§C6a.3 The Time-Evolution Operator and Time Ordering#^def-c6a-3-1|Def. §C6a.3.1]], [[§C6a.7 Wick's Theorem#^thm-c6a-7-2|Theorem §C6a.7.2]], [[§C6a.6 Normal Ordering and Contractions#^thm-c6a-6-1|Theorem §C6a.6.1]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-4|Theorem §CA.4.4]], [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-6|Theorem §CA.7.6]], [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]]

## Diagrams with source vertices

> [!definition] Definition §C6c.7.1: Source Vertex
> In the expansion of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-1|Theorem §C6c.7.1]], each factor $i\int d^4x\,j(x)\,\hat\phi_I(x)$ is a **source vertex**, drawn as a cross: one leg, weight $i\int d^4x\,j(x)$. Lines are contractions $D_F$; a line joining two source vertices is
>
> $$
> L = \int d^4x\,d^4y\,\bigl(ij(x)\bigr)\bigl(ij(y)\bigr)\,D_F(x - y) = 2\mathcal A_2 .
> $$
>
> The order-$j^n$ term has prefactor $\frac{1}{n!} = \frac{1}{|G_n|}$, $G_n = S_n$ the permutations of the one-legged vertices ([[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-4|Theorem §CA.9.4]], 1).
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]]; *applies:* as in the opening.
>
> *Source: PHY 513, Problem Set 8, Problem 3(c) (the user's "Feynman rules": "a source vertex, drawn as a cross, with a single leg and weight $i\int d^4x\,j(x)$")*

^def-c6c-7-1

> [!theorem] Theorem §C6c.7.3: The Vacuum Series of a Source Exponentiates
> The order-$j^{2m}$ term of $\mathcal A(0)$ is one diagram, $m$ disjoint lines, with symmetry factor $S_m = 2^m\,m!$; odd orders vanish; and, to all orders in $j$,
>
> $$
> \mathcal A(0) = \sum_{m\ge0}\frac{L^m}{2^m\,m!} = \sum_{m\ge0}\frac{(\mathcal A_2)^m}{m!} = e^{\mathcal A_2}, \qquad P(0) = e^{2\operatorname{Re}\mathcal A_2} = e^{-\lambda} .
> $$
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]]; *applies:* as in the opening: exact, all orders in $j$.
>
> *Source: PHY 513, Problem Set 8, Problem 3(c) (the user's solution) · PS Problem 4.1(c)*

^thm-c6c-7-3

> [!derivation]- Derivation
> **Step 1** (the term of (b) as a diagram). $\mathcal A_2 = \frac{1}{2!}\int d^4x_1\,d^4x_2\,(ij(x_1))(ij(x_2))\,D_F(x_1 - x_2) = \frac12L$: one line between two source vertices. $G_2 = \{e, (x_1\,x_2)\}$, $|G_2| = 2!\,(1!)^2 = 2$; the single pairing $\{x_1, x_2\}$ is mapped to itself by the exchange, so its orbit has one element and $S_1 = |G_2|/1 = 2$.
>
> **Step 2** (odd orders). $n$ one-legged vertices and no external points: for odd $n$ one leg is left over, every Wick term keeps a field and vanishes ([[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-5|Theorem §C6a.9.5]], Step 1, with source vertices).
>
> **Step 3** ($S_m$ by counting). At order $2m$, $|G| = (2m)!$. The complete pairings of $2m$ vertices: choose a first pair, a second from the rest, …,
>
> $$
> \binom{2m}{2}\binom{2m - 2}{2}\cdots\binom22 = \frac{(2m)!}{2!\,(2m - 2)!}\cdot\frac{(2m - 2)!}{2!\,(2m - 4)!}\cdots\frac{2!}{2!\,0!} = \frac{(2m)!}{2^m} ,
> $$
>
> ordered lists of $m$ pairs; each pairing (a set of pairs) is listed $m!$ times: $N = \frac{(2m)!}{2^m\,m!}$. All pairings have the same shape ($m$ disjoint lines), one orbit, so $S_m = \frac{(2m)!}{N} = 2^m\,m!$. As a stabilizer: flip each line ($2^m$) and permute the $m$ identical lines ($m!$) — part 2 of [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-3|Theorem §CA.9.3]] with $S(\text{line}) = 2$.
>
> **Step 4** (sum). $\mathcal A_{2m} = \frac{1}{(2m)!}\int\prod d^4x_i\,(ij(x_i))\,\langle0|T\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_{2m})\}|0\rangle$; by [[§C6a.7 Wick's Theorem#^thm-c6a-7-3|Theorem §C6a.7.3]] the vacuum value is the sum over the $N$ pairings of products of $m$ propagators, and after renaming the variables each gives $L^m$:
>
> $$
> \mathcal A_{2m} = \frac{N}{(2m)!}L^m = \frac{L^m}{2^m\,m!} = \frac{1}{S_m}L^m = \frac{(L/2)^m}{m!} = \frac{(\mathcal A_2)^m}{m!}, \qquad \mathcal A(0) = \sum_{m\ge0}\frac{(\mathcal A_2)^m}{m!} = e^{\mathcal A_2} .
> $$
>
> $\mathcal A_2$ is exact (the only diagram with two vertices), so this holds to all orders in $j$; it is [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-3|Theorem §CA.9.3]] (with [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-4|Theorem §CA.9.4]], 4, $r = 1$) for a theory whose only connected vacuum diagram is the line.
>
> **Step 5** (probability). $P(0) = |e^{\mathcal A_2}|^2 = e^{\mathcal A_2 + \mathcal A_2^{\ast}} = e^{2\operatorname{Re}\mathcal A_2} = e^{-\lambda}$ ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-2|Theorem §C6c.7.2]]); to order $j^2$, $1 - \lambda$.
>
> **What the derivation shows.** (Written here; the steps above are the submitted solution, unchanged.)
> - ⚑ $\mathcal A_2$ is exact: a source vertex has one leg, so the only connected vacuum diagram is the line between two source vertices, and no higher order can add to the exponent. This is why the statement holds to all orders in $j$ ([[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-3|Theorem §CA.9.3]]).
> - $S_m = 2^m\,m!$ is found twice, by counting the pairings and as the stabilizer (flip each line, permute the lines); the two counts agree by orbit–stabilizer, which holds for one-legged vertices as well ([[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-4|Theorem §CA.9.4]], 1 and 4).
> - Used next: the same vacuum series multiplies every amplitude with outgoing particles ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-4|Theorem §C6c.7.4]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-6|Theorem §C6c.7.6]]), where it contributes $|e^{\mathcal A_2}|^2 = e^{-\lambda}$ to each probability.

^der-c6c-7-3

*Uses:* [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^def-c6c-7-1|Def. §C6c.7.1]], [[§C6a.7 Wick's Theorem#^thm-c6a-7-3|Theorem §C6a.7.3]], [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-3|Theorem §CA.9.3]], [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-4|Theorem §CA.9.4]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-2|Theorem §C6c.7.2]]

## Outgoing particles

The contraction of fields with outgoing particles, in both normalizations, is [[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]], with [[§C6c.2 Contractions with External Particles#^cau-c6c-2-1|§C6c.2, Caution: Two normalizations of one-particle states]]; incoming particles, the overlap of two $n$-particle states ([[§C6c.2 Contractions with External Particles#^lem-c6c-2-3|Lemma §C6c.2.3]]) and Wick's theorem between particle states are in [[§C6c.2 Contractions with External Particles|§C6c.2]]–[[§C6c.3 Wick's Theorem between Particle States|§C6c.3]].

> [!theorem] Theorem §C6c.7.4: The One-Particle Amplitude
> For one particle of momentum $\mathbf k$, $k^0 = E_{\mathbf k}$,
>
> $$
> \mathcal A(\mathbf k) = \langle\mathbf k|\,T\Bigl\{\exp\Bigl[i\int d^4x\,j\hat\phi_I\Bigr]\Bigr\}|0\rangle = \frac{i\,\tilde j(k)}{\sqrt{2E_{\mathbf k}}}\,e^{\mathcal A_2}, \qquad dP(1) = \frac{d^3k}{(2\pi)^3}\,\frac{|\tilde j(k)|^2}{2E_{\mathbf k}}\,e^{-\lambda}, \qquad P(1) = \lambda\,e^{-\lambda} ;
> $$
>
> to leading order $\mathcal A(\mathbf k) = i\tilde j(k)/\sqrt{2E_{\mathbf k}} + O(j^3)$ and $|\mathcal A(\mathbf k)|^2 = |\tilde j(k)|^2/2E_{\mathbf k} + O(j^4)$.
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]]; *applies:* as in the opening: exact, all orders in $j$; states $\hat a^\dagger|0\rangle$.
>
> *Source: PHY 513, Problem Set 8, Problem 3(d) (the user's solution) · PS Problem 4.1(d)*

^thm-c6c-7-4

> [!derivation]- Derivation
> **Step 1** (only one uncontracted field). By [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-1|Theorem §C6c.7.1]] the amplitude is the stated matrix element; its order-$j^\ell$ term is $\frac{1}{\ell!}\int\prod d^4x_i\,(ij(x_i))\,\langle\mathbf k|T\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_\ell)\}|0\rangle$, and by [[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]] ($n = 1$) only the Wick terms with one uncontracted field survive, that field giving $e^{ik\cdot x_i}/\sqrt{2E_{\mathbf k}}$. Even $\ell$: no such term, $\mathcal A_{2m}(\mathbf k) = 0$ (in particular $\langle\mathbf k|0\rangle = 0$).
>
> **Step 2** (leading order). $\ell = 1$: $\mathcal A_1(\mathbf k) = i\int d^4x\,j(x)\frac{e^{ik\cdot x}}{\sqrt{2E_{\mathbf k}}} = \frac{i\tilde j(k)}{\sqrt{2E_{\mathbf k}}}$; the cross term with the $O(j^3)$ correction is $O(j^4)$, so $|\mathcal A(\mathbf k)|^2 = \frac{|\tilde j(k)|^2}{2E_{\mathbf k}} + O(j^4)$.
>
> **Step 3** (all orders, count). At $\ell = 2m + 1$ the uncontracted field is one of $2m + 1$, the rest are paired in $\frac{(2m)!}{2^m\,m!}$ ways ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^der-c6c-7-3|Derivation §C6c.7.3]], Step 3): $(2m + 1)\frac{(2m)!}{2^m\,m!} = \frac{(2m + 1)!}{2^m\,m!}$ terms; after renaming the variables each is the external line times $m$ vacuum lines, $\frac{i\tilde j(k)}{\sqrt{2E_{\mathbf k}}}\,L^m$ ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^def-c6c-7-1|Def. §C6c.7.1]]). So
>
> $$
> \mathcal A_{2m+1}(\mathbf k) = \frac{1}{(2m + 1)!}\cdot\frac{(2m + 1)!}{2^m\,m!}\cdot\frac{i\tilde j(k)}{\sqrt{2E_{\mathbf k}}}L^m = \frac{i\tilde j(k)}{\sqrt{2E_{\mathbf k}}}\,\frac{(\mathcal A_2)^m}{m!}, \qquad \mathcal A(\mathbf k) = \frac{i\tilde j(k)}{\sqrt{2E_{\mathbf k}}}\,e^{\mathcal A_2} :
> $$
>
> the external line times the vacuum series of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-3|Theorem §C6c.7.3]], with symmetry factor $2^m\,m!$ (the external line, its momentum labelled, can be neither flipped nor exchanged).
>
> **Step 4** (probability). $|e^{\mathcal A_2}|^2 = e^{-\lambda}$, and the one-particle measure is $\frac{d^3k}{(2\pi)^3}$ (applying $\int\mu\,d^3k\,|\mathbf k\rangle\langle\mathbf k|$ to $|\mathbf p\rangle$ gives $\mu(2\pi)^3|\mathbf p\rangle$, so $\mu = (2\pi)^{-3}$; [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-5|Theorem §C6c.7.5]], $n = 1$). Integrating, $P(1) = e^{-\lambda}\int\frac{d^3k}{(2\pi)^3}\frac{|\tilde j(k)|^2}{2E_{\mathbf k}} = \lambda e^{-\lambda}$.
>
> **What the derivation shows.** (Written here; the steps above are the submitted solution, unchanged.)
> - ⚑ The external line, its momentum labelled, can be neither flipped nor exchanged; the symmetry factor is that of the vacuum lines alone, $2^m\,m!$. Labelled external points are never relabelled ([[§C6c.6 Feynman Rules for Amplitudes#^def-c6c-6-1|Def. §C6c.6.1]], 1).
> - The amplitude factorizes into the external line and the vacuum series of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-3|Theorem §C6c.7.3]]; only odd orders contribute, one source vertex for the particle and pairs for the vacuum lines.
> - The measure $\frac{d^3k}{(2\pi)^3}$ belongs to the states $\hat a^\dagger|0\rangle$ used here. With relativistic states the amplitude loses its $\frac{1}{\sqrt{2E_{\mathbf k}}}$ and the measure gains $\frac{1}{2E_{\mathbf k}}$: the same $dP(1)$ ([[§C6c.2 Contractions with External Particles#^cau-c6c-2-1|§C6c.2, Caution: Two normalizations of one-particle states]]).

^der-c6c-7-4

*Uses:* [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-1|Theorem §C6c.7.1]], [[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-3|Theorem §C6c.7.3]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-5|Theorem §C6c.7.5]]

> [!caution] Caution: The official solution (SOL8) in other normalizations, and two of its signs
> The official solution of Problem 3 reaches the same $P(0)$, $P(1)$, $P(n)$ and moments. Read next to this section:
> 1. *Normalization.* It uses the relativistic states $|k\rangle = \sqrt{2E_{\mathbf k}}\,\hat a^\dagger_{\mathbf k}|0\rangle$, so its one-particle amplitude has no $\frac{1}{\sqrt{2E_{\mathbf k}}}$ and its measure is $d\Pi_1 = \frac{d^3k}{(2\pi)^3\,2E_{\mathbf k}}$; its "$P(1, \mathbf k) = |\tilde j(k)|^2e^{-\lambda}$" is the density with respect to $d\Pi_1$, and $dP(1)$ of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-4|Theorem §C6c.7.4]] is the same quantity times the measure ([[§C6c.2 Contractions with External Particles#^cau-c6c-2-1|§C6c.2, Caution: Two normalizations of one-particle states]]).
> 2. *The source vertex.* Its rule assigns $-ij(x)$ to a source cross, while its own sum over $m$ lines, and the expansion of $T\exp\bigl[+i\int d^4x\,j\hat\phi_I\bigr]$, carry $+ij(x)$, the weight of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^def-c6c-7-1|Def. §C6c.7.1]]. A vacuum diagram has an even number of crosses, so the sign does not enter $P(0)$; in an amplitude with $n$ produced particles it changes only the overall phase.
> 3. *The one-particle amplitude.* It writes the leading amplitude as $i\tilde j^{\ast}(k)$; with the transform $\tilde j(k) = \int d^4x\,e^{ik\cdot x}j(x)$ of the problem and $\langle k|\hat\phi_I(x)|0\rangle = e^{ik\cdot x}$, the first-order amplitude is $i\tilde j(k)$, as in Step 2 of the derivation above. Only $|\tilde j(k)|^2$ enters the probabilities.
>
> *Source: PHY 513, Solution to Problem Set 8, Problem 3(c)–(d) (official), pp. 4–6 · checked (`qft-C/tools/sol8-11/verify.py`: the amplitude for a complex $\tilde j$, the two densities) · recorded in `qft-C/ERRATA.md`*

^cau-c6c-7-1

> [!theorem] Theorem §C6c.7.5: The Measure on n-Particle States
> On the $n$-particle states $|\mathbf k_1\cdots\mathbf k_n\rangle = \hat a^\dagger_{\mathbf k_1}\cdots\hat a^\dagger_{\mathbf k_n}|0\rangle$, whose overlap is $\langle\mathbf k_1\cdots\mathbf k_n|\mathbf p_1\cdots\mathbf p_n\rangle = \sum_{\sigma\in S_n}\prod_{i=1}^n(2\pi)^3\delta^3(\mathbf k_i - \mathbf p_{\sigma(i)})$ ([[§C6c.2 Contractions with External Particles#^lem-c6c-2-3|Lemma §C6c.2.3]]), the identity is
>
> $$
> \mathbb 1_n = \frac{1}{n!}\int\prod_{i=1}^n\frac{d^3k_i}{(2\pi)^3}\,|\mathbf k_1\cdots\mathbf k_n\rangle\langle\mathbf k_1\cdots\mathbf k_n| :
> $$
>
> integrating each momentum independently counts each state $n!$ times. With relativistic normalization the same holds with $\frac{d^3k_i}{(2\pi)^32E_{\mathbf k_i}}$; this is the $\frac{1}{S_{\rm id}}$ of identical particles ([[§C6b.9 Evaluating the Cross Section#^thm-c6b-9-4|Theorem §C6b.9.4]], whose derivation, Step 2, is the same computation).
>
> *Model:* [[§C2a.1 Canonical Quantization of Fields#^mod-c2a-1-1|Model §C2a.1.1]]; *applies:* the free Fock space, any $n$-particle states, independent of the dynamics.
>
> *Source: PHY 513, Problem Set 8, Problem 3(e) (the user's solution, paragraph "Measure") and Problem 4 ("as for the $\frac{1}{n!}$ in Problem 3(e), the total rate carries a factor $\frac{1}{2!}$")*

^thm-c6c-7-5

> [!derivation]- Derivation
> **Step 1** (overlap). The $\hat a^\dagger$'s commute, so $|\mathbf k_1\cdots\mathbf k_n\rangle$ is symmetric. The overlap $\langle\mathbf k_1\cdots\mathbf k_n|\mathbf p_1\cdots\mathbf p_n\rangle$ is [[§C6c.2 Contractions with External Particles#^lem-c6c-2-3|Lemma §C6c.2.3]] (the computation of this step of the solution is Step 1 of its derivation): the stated sum.
>
> **Step 2** (resolution of the identity). Let $\mu_n\int\prod d^3k_i\,|\mathbf k_1\cdots\rangle\langle\mathbf k_1\cdots|$ act on $|\mathbf p_1\cdots\mathbf p_n\rangle$; each delta does one integral, and every permuted state equals $|\mathbf p_1\cdots\mathbf p_n\rangle$:
>
> $$
> \mu_n(2\pi)^{3n}\sum_{\sigma\in S_n}|\mathbf p_{\sigma(1)}\cdots\mathbf p_{\sigma(n)}\rangle = \mu_n(2\pi)^{3n}\,n!\,|\mathbf p_1\cdots\mathbf p_n\rangle ,
> $$
>
> the identity iff $\mu_n = \frac{1}{n!\,(2\pi)^{3n}}$. With relativistic normalization every delta carries $2E$, cancelled by $\frac{1}{2E}$ in the measure.
>
> **What the derivation shows.** (Written here; not part of the submitted solution.)
> - The $\frac{1}{n!}$ comes from the symmetry of $|\mathbf k_1\cdots\mathbf k_n\rangle$ alone: the $n!$ terms of the overlap ([[§C6c.2 Contractions with External Particles#^lem-c6c-2-3|Lemma §C6c.2.3]]) give the same state after the integration. It does not depend on the normalization of the one-particle states.
> - It is the identical-particle factor $\frac{1}{S_{\rm id}}$ of cross sections and decay rates ([[§C6b.9 Evaluating the Cross Section#^thm-c6b-9-4|Theorem §C6b.9.4]]). Used next: [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-6|Theorem §C6c.7.6]].

^der-c6c-7-5

*Uses:* [[§C6c.2 Contractions with External Particles#^lem-c6c-2-3|Lemma §C6c.2.3]], [[§C6b.9 Evaluating the Cross Section#^thm-c6b-9-4|Theorem §C6b.9.4]]

> [!theorem] Theorem §C6c.7.6: The Number of Particles Is Poisson Distributed
> $$
> \mathcal A(\mathbf k_1, \dots, \mathbf k_n) = \prod_{i=1}^n\frac{i\,\tilde j(k_i)}{\sqrt{2E_{\mathbf k_i}}}\;e^{\mathcal A_2}, \qquad P(n) = \frac{1}{n!}\int\prod_i\frac{d^3k_i}{(2\pi)^3}\,|\mathcal A(\mathbf k_1, \dots, \mathbf k_n)|^2 = \frac{\lambda^n}{n!}\,e^{-\lambda} .
> $$
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]]; *applies:* as in the opening: exact, all orders in $j$.
>
> *Source: PHY 513, Problem Set 8, Problem 3(e) (the user's solution) · PS Problem 4.1(e)*

^thm-c6c-7-6

> [!derivation]- Derivation
> **Step 1** (surviving terms). At order $\ell$, by [[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]] exactly $n$ fields are uncontracted, so $\ell = n + 2m$ (other orders vanish). Choose them ($\binom\ell n$), match them to the particles ($n!$, the sum over $\sigma$), pair the rest ($\frac{(2m)!}{2^m\,m!}$):
>
> $$
> \binom{\ell}{n}\,n!\,\frac{(2m)!}{2^m\,m!} = \frac{\ell!}{(2m)!}\cdot\frac{(2m)!}{2^m\,m!} = \frac{\ell!}{2^m\,m!}
> $$
>
> terms, each, after renaming, $\prod_i\frac{i\tilde j(k_i)}{\sqrt{2E_{\mathbf k_i}}}\cdot L^m$.
>
> **Step 2** (sum). With the $\frac{1}{\ell!}$ of the expansion, $\mathcal A_{n+2m} = \prod_i\frac{i\tilde j(k_i)}{\sqrt{2E_{\mathbf k_i}}}\frac{(\mathcal A_2)^m}{m!}$, and $\sum_m$ gives the amplitude; $n = 0, 1$ are Theorems §C6c.7.3 and §C6c.7.4. In diagrams: $n$ external lines and $m$ vacuum lines, $S = 2^m\,m!$ (labelled outgoing momenta are never relabelled).
>
> **Step 3** (probability). $|\mathcal A|^2 = \prod_i\frac{|\tilde j(k_i)|^2}{2E_{\mathbf k_i}}e^{-\lambda}$, and with the measure of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-5|Theorem §C6c.7.5]] each factor integrates to $\lambda$: $P(n) = \frac{e^{-\lambda}}{n!}\lambda^n$.
>
> **What the derivation shows.** (Written here; the steps above are the submitted solution, unchanged.)
> - The $n!$ ways of matching the uncontracted fields to the particles ([[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]]) are used up, with the choice of those fields and the pairings, in cancelling the $\frac{1}{\ell!}$ of the expansion. The $\frac{1}{n!}$ of $P(n)$ comes from the measure ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-5|Theorem §C6c.7.5]]), not from the amplitude.
> - The amplitude is a product of one-particle amplitudes ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-4|Theorem §C6c.7.4]]) times the vacuum series ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-3|Theorem §C6c.7.3]]): each particle is emitted independently of the others, and the distribution is Poisson ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^rem-c6c-7-1|Remark: Two routes, one answer]]).
> - Used next: [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-7|Theorem §C6c.7.7]].

^der-c6c-7-6

*Uses:* [[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-3|Theorem §C6c.7.3]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-4|Theorem §C6c.7.4]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-5|Theorem §C6c.7.5]]

> [!theorem] Theorem §C6c.7.7: Normalization, Mean and Variance
> $$
> \sum_{n\ge0}P(n) = 1, \qquad \bar N = \sum_nn\,P(n) = \lambda, \qquad \langle(N - \bar N)^2\rangle = \lambda .
> $$
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]]; *applies:* as in the opening: exact.
>
> *Source: PHY 513, Problem Set 8, Problem 3(f) (the user's solution) · PS Problem 4.1(f)*

^thm-c6c-7-7

> [!derivation]- Derivation
> **Step 1** (normalization). $\sum_nP(n) = e^{-\lambda}\sum_n\frac{\lambda^n}{n!} = e^{-\lambda}e^\lambda = 1$.
>
> **Step 2** (mean). The $n = 0$ term vanishes and $\frac{n}{n!} = \frac{1}{(n-1)!}$; shifting $n \to n + 1$: $\bar N = e^{-\lambda}\sum_{n\ge1}\frac{\lambda^n}{(n-1)!} = \lambda e^{-\lambda}\sum_{n\ge0}\frac{\lambda^n}{n!} = \lambda$.
>
> **Step 3** (second moment). With $n = (n - 1) + 1$ and shifts by 2 and 1 (the $n = 1$ term of the first sum vanishes):
>
> $$
> \sum_{n\ge0}\frac{n^2\lambda^n}{n!} = \sum_{n\ge1}\frac{(n - 1)\lambda^n}{(n - 1)!} + \sum_{n\ge1}\frac{\lambda^n}{(n - 1)!} = \sum_{n\ge0}\frac{\lambda^{n+2}}{n!} + \sum_{n\ge0}\frac{\lambda^{n+1}}{n!} = (\lambda^2 + \lambda)e^\lambda ,
> $$
>
> so $\langle N^2\rangle = \lambda^2 + \lambda$ and $\langle(N - \bar N)^2\rangle = \langle N^2\rangle - 2\bar N\langle N\rangle + \bar N^2 = \langle N^2\rangle - \bar N^2 = \lambda$.
>
> **What the derivation shows.** (Written here; the steps above are the submitted solution, unchanged.)
> - $\sum_nP(n) = 1$ checks the measure of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-5|Theorem §C6c.7.5]] with its $\frac{1}{n!}$: the probabilities of all final states add up to $1$, as the unitarity of the evolution operator requires ([[§C6a.4 The Time-Evolution Operator Between Two Times#^thm-c6a-4-1|Theorem §C6a.4.1]], 3).
> - $\bar N = \lambda$ identifies the $\lambda$ of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-2|Theorem §C6c.7.2]] with the mean number of particles, the $\bar N$ of [[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-4|Theorem §C2b.9.4]]; mean and variance are equal, as for every Poisson distribution.

^der-c6c-7-7

> [!derivation]- Derivation (second route: official solution SOL8)
> **Step 1** (moments as derivatives). On the series of $e^\lambda$, the operator $\lambda\frac{d}{d\lambda}$ multiplies the term $\frac{\lambda^n}{n!}$ by $n$: $\lambda\frac{d}{d\lambda}\frac{\lambda^n}{n!} = n\,\frac{\lambda^n}{n!}$. Applied $k$ times it gives $n^k\frac{\lambda^n}{n!}$, and the series of $e^\lambda$ converges with all its derivatives for every $\lambda$, so it may be differentiated term by term:
>
> $$
> \sum_{n\ge0}n^k\,\frac{\lambda^n}{n!} = \Bigl(\lambda\frac{d}{d\lambda}\Bigr)^ke^\lambda .
> $$
>
> **Step 2** ($k = 0, 1, 2$). $\sum_nP(n) = e^{-\lambda}e^\lambda = 1$; $\bar N = e^{-\lambda}\,\lambda\frac{d}{d\lambda}e^\lambda = \lambda$; $\langle N^2\rangle = e^{-\lambda}\,\lambda\frac{d}{d\lambda}\bigl(\lambda e^\lambda\bigr) = e^{-\lambda}\,\lambda(1 + \lambda)e^\lambda = \lambda(\lambda + 1)$, so $\langle(N - \bar N)^2\rangle = \lambda(\lambda + 1) - \lambda^2 = \lambda$.
>
> **What the derivation shows**
> - The index shifts of the first route are replaced by one rule for every moment: $\langle N^k\rangle = e^{-\lambda}\bigl(\lambda\frac{d}{d\lambda}\bigr)^ke^\lambda$.
>
> *Source: PHY 513, Solution to Problem Set 8, Problem 3(f) (official), p. 6 · checked (`qft-C/tools/sol8-11/verify.py`)*

^der-c6c-7-7b

*Uses:* [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-6|Theorem §C6c.7.6]]

> [!remark] Remark: Two routes, one answer
> The coherent-state route of [[§C2b.9 Particle Production by a Classical Source|§C2b.9]] (Heisenberg picture, retarded function) gives the final state $\prod_{\mathbf p}$-coherent with $\eta_{\mathbf p} = i\tilde j(E_{\mathbf p}, \mathbf p)$ ([[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-3|Theorem §C2b.9.3]]) and Poisson statistics with mean $\bar N$ ([[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-4|Theorem §C2b.9.4]], [[§C2a.6 Coherent States and the Classical Field#^thm-c2a-6-6|Theorem §C2a.6.6]]); the diagrammatic route here gives $\mathcal A(\mathbf k_1, \dots) = \prod_i\frac{i\tilde j(k_i)}{\sqrt{2E_{\mathbf k_i}}}e^{\mathcal A_2}$, which is the expansion of that coherent state in $\hat a^\dagger|0\rangle$ states up to the phase $e^{i\operatorname{Im}\mathcal A_2}$, with $\lambda = \bar N$. The diagrammatic route is the one that generalizes to interactions that are not linear in the field.
>
> *Source: PS §2.4 and Problem 4.1 · [[§C6a.2 The Interaction Picture|§C6a.2]], Connections*

^rem-c6c-7-1

## The two connected diagrams and the generating series

Two results that [[§C6a.0 Setups and Observables|§C6a.0]] uses to sort setups and the meanings of a blob, and recalls there in one line each; they are proved here because their derivations use the source vertex ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^def-c6c-7-1|Def. §C6c.7.1]]), the contractions with outgoing particles ([[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]]) and the theorems above.

> [!theorem] Theorem §C6c.7.8: The Connected Diagrams of a Switched Source Are Two Trees
> In [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]], with the source vertex of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^def-c6c-7-1|Def. §C6c.7.1]] and outgoing particles $\langle\mathbf k_1\cdots\mathbf k_n|$ (in state $|0\rangle$), the connected diagrams are exactly
>
> $$
> \times\!\!-\!\!\times\ : \ L = \int d^4x\,d^4y\,\bigl(ij(x)\bigr)\bigl(ij(y)\bigr)D_F(x - y) , \qquad \times\!\!-\!\!\mathbf k\ : \ \frac{i\tilde j(k)}{\sqrt{2E_{\mathbf k}}}\Big|_{k^0 = E_{\mathbf k}} ,
> $$
>
> neither has a closed loop, and the exact amplitudes are $\mathcal A(\mathbf k_1, \dots, \mathbf k_n) = \prod_i\frac{i\tilde j(k_i)}{\sqrt{2E_{\mathbf k_i}}}\,e^{L/2}$ ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-6|Theorem §C6c.7.6]]).
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]], states $\hat a^\dagger\cdots|0\rangle$ (not relativistically normalized); *applies:* exactly, all orders in $j$.
>
> *Source: Coleman p. 89 ("Model 1 Solved": the two connected diagrams $D_1$, $D_2$, $S(D_2) = 2$) · PHY 513, Problem Set 8, Problem 3(c)–(e) (the user's solution)*

^thm-c6c-7-8

> [!derivation]- Derivation
> **Step 1** (what can end a line). A line is a contraction ([[§C6a.6 Normal Ordering and Contractions#^def-c6a-6-1|Def. §C6a.6.1]]) of two fields, each at a source vertex, or of a field with an outgoing particle ([[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]]). Two outgoing particles are never joined: with in state $|0\rangle$ there is no incoming particle to pair with, and $\langle\mathbf k|$ contracts only with a field.
>
> **Step 2** (counting ends). In a connected diagram let $V$ be the number of source vertices, $n_{\rm ext}$ the number of outgoing particles, $I$ the number of lines. Every source vertex has one leg and every outgoing particle one line, and every line has two ends:
>
> $$
> 2I = V + n_{\rm ext} .
> $$
>
> **Step 3** (connectedness). A connected graph on $N = V + n_{\rm ext}$ nodes has at least $N - 1$ edges:
>
> $$
> \frac{V + n_{\rm ext}}{2} = I \ge V + n_{\rm ext} - 1 \quad\Longrightarrow\quad V + n_{\rm ext} \le 2 .
> $$
>
> With at least one line, $V + n_{\rm ext} = 2$: $(V, n_{\rm ext}) = (2, 0)$, the line $L$ between two sources, or $(1, 1)$, a source joined to $\langle\mathbf k|$, whose factor $\int d^4x\,ij(x)\,e^{ik\cdot x}/\sqrt{2E_{\mathbf k}} = i\tilde j(k)/\sqrt{2E_{\mathbf k}}$ is Lemma §C6c.2.1 with [[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]]; $(0, 2)$ is excluded by Step 1.
>
> **Step 4** (no loops). The number of independent closed loops of a connected graph is $I - N + 1 = 1 - 2 + 1 = 0$ for both.
>
> **Step 5** (the amplitudes). Every diagram is a product of connected ones; the vacuum part exponentiates, $\sum_m\frac{L^m}{2^mm!} = e^{L/2}$ ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-3|Theorem §C6c.7.3]], by [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-3|Theorem §CA.9.3]]), and each outgoing particle carries one source line, which is [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-6|Theorem §C6c.7.6]].
>
> **What the derivation shows.** A source with one leg cannot build a loop, nor scatter a particle ("Mesons don't scatter off nailed down nucleons", Coleman p. 93): Model 1 is classical field theory plus the Poisson counting of its coherent state ([[§C2b.9 Particle Production by a Classical Source#^thm-c2b-9-3|Theorem §C2b.9.3]]).

^der-c6c-7-8

*Uses:* [[§C6a.6 Normal Ordering and Contractions#^def-c6a-6-1|Def. §C6a.6.1]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^def-c6c-7-1|Def. §C6c.7.1]], [[§C6c.2 Contractions with External Particles#^lem-c6c-2-1|Lemma §C6c.2.1]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-3|Theorem §C6c.7.3]], [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-6|Theorem §C6c.7.6]], [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-3|Theorem §CA.9.3]], [[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]]

> [!example] Example §C6c.7.1: Meanings 2 and 3 for a Switched Source
> ![[ph-qft-c6a-0-2.svg]]
>
> In [[§C6a.0 Setups and Observables#^mod-c6a-0-1|Model §C6a.0.1]] the correlators of meaning 3 are free, and meaning 2 reproduces the vacuum-persistence amplitude of [[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-3|Theorem §C6c.7.3]]:
>
> $$
> Z[j] = \sum_{n\ge0}\frac{i^n}{n!}\int\prod_{l=1}^nd^4x_l\,j(x_l)\;\langle0|T\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_n)\}|0\rangle = \exp\Bigl[-\frac12\int d^4x\,d^4y\,j(x)\,D_F(x - y)\,j(y)\Bigr] = e^{\mathcal A_2} .
> $$
>
> **Step 1** (meaning 2 = meaning 3 here). With no other interaction, $\hat\phi_H = \hat\phi_I$ and $|\Omega\rangle = |0\rangle$; the series is the Taylor series of $\langle0|T\{\exp[i\int j\hat\phi_I]\}|0\rangle = \mathcal A(0)$ ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^thm-c6c-7-1|Theorem §C6c.7.1]]) term by term ([[§C6a.3 The Time-Evolution Operator and Time Ordering#^def-c6a-3-1|Def. §C6a.3.1]]).
>
> **Step 2** (the free correlators). By [[§C6a.7 Wick's Theorem#^thm-c6a-7-3|Theorem §C6a.7.3]], $G^{(n)} = 0$ for $n$ odd and, for $n = 2m$, $G^{(2m)} = \sum_P\prod_{\{a,b\}\in P}D_F(x_a - x_b)$, a sum over the $\frac{(2m)!}{2^mm!}$ pairings ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-1|Theorem §CA.8.1]]). For $m = 1, 2$:
>
> $$
> G^{(2)} = D_F(x_1 - x_2) , \qquad G^{(4)} = D_F(x_1 - x_2)D_F(x_3 - x_4) + D_F(x_1 - x_3)D_F(x_2 - x_4) + D_F(x_1 - x_4)D_F(x_2 - x_3) .
> $$
>
> **Step 3** (each pairing gives the same integral). The $j$'s are integrated symmetrically, so renaming the variables turns every pairing into the first one:
>
> $$
> \int\prod_{l=1}^{2m}d^4x_l\,j(x_l)\prod_{\{a,b\}\in P}D_F(x_a - x_b) = \Bigl(\int d^4x\,d^4y\,j(x)D_F(x - y)j(y)\Bigr)^m \equiv J^m .
> $$
>
> **Step 4** (the sum). With $i^{2m} = (-1)^m$:
>
> $$
> Z[j] = \sum_{m\ge0}\frac{(-1)^m}{(2m)!}\cdot\frac{(2m)!}{2^mm!}\,J^m = \sum_{m\ge0}\frac1{m!}\Bigl(-\frac J2\Bigr)^m = e^{-J/2} ,
> $$
>
> and $\mathcal A_2 = \frac{1}{2!}\int d^4x\,d^4y\,(ij(x))(ij(y))D_F(x - y) = -\frac J2 = \frac L2$ ([[§C6c.7 Particle Production by a Classical Source꞉ the Diagrammatic Route#^def-c6c-7-1|Def. §C6c.7.1]]).
>
> *Source: Coleman pp. 151–154 · PHY 513, Problem Set 8, Problem 3(c)*

^ex-c6c-7-1

> [!abstract]- Mathematical background
> Proved in CA; each line says what the physics above relies on.
>
> - [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-3|Theorem §CA.9.3]] — a vacuum sum over diagrams weighted by $1/S$ is the exponential of its connected part; $e^{L/2}$ in Theorem §C6c.7.8.
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-1|Theorem §CA.8.1]] — a set of $2m$ points has $\frac{(2m)!}{2^mm!}$ pairings, the count that turns the series of Example §C6c.7.1 into $e^{-J/2}$.
> - [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-4|Theorem §CA.9.4]] — the counting of [[§CA.8 Pairings, Diagrams and Symmetry Factors|§CA.8]] holds for vertices with one leg, $|G_n| = n!$ (parts 1 and 4).
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]] — the Fourier convention of $\tilde j(k)$, also in the source line $i\tilde j(k)/\sqrt{2E_{\mathbf k}}$ of Theorem §C6c.7.8.
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-4|Theorem §CA.4.4]] — $\tilde j(-p) = \tilde j(p)^{\ast}$ for a real source.
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]] — the relabelling $\mathbf p \to -\mathbf p$ under $\int d^3p$.
> - [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-6|Theorem §CA.7.6]], [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-2|Theorem §CA.7.2]] — the $i\varepsilon$ limit of the propagator denominator has the part $-i\pi\delta(p^2 - m^2)$ (Sokhotski–Plemelj), the real part of $\mathcal A_2$.
> - [[§CA.2 Generalized Functions#^thm-ca-2-6|Theorem §CA.2.6]] — $\delta(p^2 - m^2)$ is two deltas in $p^0$ with weight $\frac{1}{2E_{\mathbf p}}$.

> [!remark]- Connections
> - The vacuum series exponentiates by the same exponential formula as the vacuum bubbles of $\phi^4$ theory; here the only connected vacuum diagram is the line, so the whole series is $e^{L/2}$ — [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-3|Theorem §CA.9.3]], [[§C6a.13 Exponentiation of the Vacuum Bubbles and the Vacuum Energy Density#^thm-c6a-13-1|Theorem §C6a.13.1]].
> - $P(0) = e^{-\lambda}$ is the vacuum-persistence probability; at order $j^2$, $1 - P(0) = \lambda = P(1)$: the probability lost from the vacuum is the probability of emitting one particle, carried by the $\delta(p^2 - m^2)$ part of $D_F$ — [[§CA.7 Boundary Values, iε Limits and Fundamental Solutions#^thm-ca-7-6|Theorem §CA.7.6]] (the $\delta(p^2 - m^2)$ part of $D_F$).
> - The contraction of a field with an outgoing particle is the external-line rule of amplitudes: in relativistic normalization each external scalar line gives $e^{ip\cdot x}$, i.e. factor 1 after the vertex integral, as in the decay $\Phi \to \phi\phi$ — [[§C6b.6 Decay Kinematics#^ex-c6b-6-1|Example §C6b.6.1]], [[§C6c.1 Amplitudes from Correlation Functions#^thm-c6c-1-1|Theorem §C6c.1.1]].
> - The $n!$ of the $n$-particle measure and the identical-particle factor $S_{\rm id}$ are one fact, the symmetry of bosonic states — [[§C6b.9 Evaluating the Cross Section#^thm-c6b-9-4|Theorem §C6b.9.4]], [[§C2a.4 Particles and Relativistic Normalization#^thm-c2a-4-2|Theorem §C2a.4.2]].
> - The same computation with $j$ a classical current and $\hat\phi$ the photon field gives the Poisson distribution of soft photons emitted by a classical charge (PS Problem 4.1's remark; soft bremsstrahlung, PS §6.1, beyond the course; not in [[· C8a Quantum Electrodynamics|C8a]]) — [[§C2b.9 Particle Production by a Classical Source|§C2b.9]], Connections.
