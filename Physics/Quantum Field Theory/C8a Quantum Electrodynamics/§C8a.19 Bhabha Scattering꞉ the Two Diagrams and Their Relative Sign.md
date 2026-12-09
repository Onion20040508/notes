---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C8a
section: C8a.19
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C8a.18 Compton Scattering꞉ the Compton Formula, Klein–Nishina and High Energy|§C8a.18]] · ↑ [[· C8a Quantum Electrodynamics]] · [[§C8a.20 Bhabha Scattering꞉ the Spin Average|§C8a.20]] →

*Sources: PHY 513, Problem Set 12 ("QED Processes and Effective Field Theory", due 6 Dec 2026), Problem 2(a) (statement, and the user's solution, 2026-12-02) · Peskin & Schroeder, An Introduction to Quantum Field Theory, Problem 5.2, p. 170 (the statement of the problem), and §5.4, p. 157 (page images checked) · Yu Zhao-Huan, 量子场论讲义, §8.5, eq. (8.313), and Exercise 8.3 (page images of the current build checked) · the homes cited in each box.*

What changes when the final particles of $e^+e^-$ annihilation are again an electron and a positron? The process $e^-e^+ \to e^-e^+$ is **Bhabha scattering**. It has the annihilation diagram of [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]] and, in addition, a diagram in which the photon is exchanged between the electron line and the positron line ([[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^rem-c8a-6-1|§C8a.6, Remark: Why a different species in the final state]]). Both lead from the same initial state to the same final state, so their amplitudes are added before squaring, and the sign between them matters. This section follows PHY 513, Problem Set 12, Problem 2(a), as the user solved it: the kinematics ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-1|Theorem §C8a.19.1]]), the two diagrams as two ways of contracting the fields with the external particles ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-2|Theorem §C8a.19.2]]), the values of the contractions ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-3|Theorem §C8a.19.3]]), the relative sign from the order of the fermionic operators ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-4|Theorem §C8a.19.4]]), and the amplitude ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-5|Theorem §C8a.19.5]]). The square and the spin average are [[§C8a.20 Bhabha Scattering꞉ the Spin Average|§C8a.20]], the cross section [[§C8a.21 Bhabha Scattering꞉ the Cross Section|§C8a.21]].

**The mathematical picture.** Each diagram contributes a product of two vector bilinears $[\bar w_1\gamma^\mu w_2][\bar w_3\gamma_\mu w_4]$, a Lorentz scalar with no free spinor index ([[§C6d.2 Contractions with External Fermions#^thm-c6d-2-4|Theorem §C6d.2.4]]). The two diagrams use the same four spinors $u(p)$, $\bar v(k)$, $\bar u(p')$, $v(k')$ and join them into pairs in the two possible ways: $(\bar v(k), u(p))$ with $(\bar u(p'), v(k'))$ in the annihilation diagram, $(\bar u(p'), u(p))$ with $(\bar v(k), v(k'))$ in the scattering diagram. The sign of each term is the sign of the permutation that brings the eight fermionic operators of the matrix element into contracted pairs ([[§C6d.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c6d-3-4|Theorem §C6d.3.4]]); the two pairings differ by one transposition, hence the relative minus sign ([[§C6d.5 Second Order#^thm-c6d-5-4|Theorem §C6d.5.4]]).

**Setup.** [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]], QED with the electron field, in the interaction picture; free relativistic states over $|0\rangle$ in place of the in and out states ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^pr-c6b-1-3|Principle §C6b.1.3]]); order $e^2$, the lowest order of the process ([[§C6c.1 Amplitudes from Correlation Functions#^cau-c6c-1-2|§C6c.1, Caution: The rule is stated at lowest order]]). The states are those of the solution, with the normalization factors suppressed:

$$
|pk\rangle = \hat a^\dagger_p\,\hat b^\dagger_k|0\rangle , \qquad \langle p'k'| = \langle0|\,\hat b_{k'}\,\hat a_{p'} .
$$

The bra is the Hermitian conjugate of the ket with the primed labels, the convention of [[§C6d.2 Contractions with External Fermions#^def-c6d-2-2|Def. §C6d.2.2]]. All four particles have the mass $m$, which is kept. Spin labels are suppressed.

*Conventions* ([[Larsen PHY 513]]): $e^-(p)\,e^+(k) \to e^-(p')\,e^+(k')$; $\hat a$, $\hat b$ the annihilation operators of the electron and the positron ([[§C5b.2 Mode Expansion and the Anticommutator Algebra#^thm-c5b-2-1|Theorem §C5b.2.1]]); $z_1$, $z_2$ the two vertices; $e$ as in [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^cau-c8a-1-1|§C8a.1, Caution: What e means]]. Contracted pairs are written as adjacent operators in parentheses, $\bigl(\hat a_{p'}\hat{\bar\psi}(z)\bigr)$; the arcs are drawn in the figure of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-4|Theorem §C8a.19.4]].

> [!caution] Caution: The labels of this section and those of §C8a.6–§C8a.8
> The process has no notation from the lectures; the labels are those of the user's solution, the same as for $e^-e^- \to e^-e^-$ in [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-1|Theorem §C8b.12.1]]: the incoming momenta are $p$ ($e^-$) and $k$ ($e^+$), the outgoing ones $p'$ ($e^-$) and $k'$ ($e^+$). The sections on $e^+e^- \to \mu^+\mu^-$ ([[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon|§C8a.6]]–[[§C8a.8 The Unpolarized Cross Section for Muon Pair Production|§C8a.8]]) and the course form of the Mandelstam variables ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^def-c8a-14-1|Def. §C8a.14.1]]) write the incoming momenta as $p$, $p'$ and the outgoing ones as $k$, $k'$. The dictionary is
>
> $$
> (p,\ p',\ k,\ k')_{\text{§C8a.6}} \;=\; (p,\ k,\ p',\ k')_{\text{here}} ,
> $$
>
> so that $s = (p + k)^2$, $t = (p - p')^2$, $u = (p - k')^2$ here are $(p + p')^2$, $(k - p)^2$, $(k' - p)^2$ there: the same three variables.
>
> *Source: PHY 513, Problem Set 12, Problem 2(a) (the user's solution) against [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]] and [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^def-c8a-14-1|Def. §C8a.14.1]] · written here*

^cau-c8a-19-1

## Kinematics

> [!definition] Definition §C8a.19.1: Bhabha Scattering
> **Bhabha scattering** is the elastic scattering of an electron and a positron, $e^-e^+ \to e^-e^+$. In QED at order $e^2$ it has two diagrams, one in the $s$-channel and one in the $t$-channel ([[§C8a.14 Crossing Symmetry and Mandelstam Variables#^def-c8a-14-2|Def. §C8a.14.2]]).
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* a name for the process, at any order.
>
> *Source: PS Problem 5.2, p. 170 ("Bhabha scattering, $e^+e^- \to e^+e^-$"); §5.4, p. 157 ("the amplitude for Bhabha scattering, $e^+e^- \to e^+e^-$, is the sum of $s$- and $t$-channel diagrams") · Yu §8.5, the sentence before eq. (8.313) · PHY 513, Problem Set 12, Problem 2 (title)*

^def-c8a-19-1

> [!theorem] Theorem §C8a.19.1: The Invariants of Bhabha Scattering
> For $e^-(p)\,e^+(k) \to e^-(p')\,e^+(k')$, with all four particles of mass $m$, define the Mandelstam variables
>
> $$
> s \equiv (p + k)^2 , \qquad t \equiv (p - p')^2 , \qquad u \equiv (p - k')^2 .
> $$
>
> Then
>
> $$
> p\cdot k = p'\cdot k' = \tfrac12\bigl(s - 2m^2\bigr) , \qquad p\cdot p' = k\cdot k' = \tfrac12\bigl(2m^2 - t\bigr) , \qquad p\cdot k' = p'\cdot k = \tfrac12\bigl(2m^2 - u\bigr) ,
> $$
>
> and $s + t + u = 4m^2$.
>
> *Proof:* this is the process of [[§C8a.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c8a-15-1|Theorem §C8a.15.1]] (Problem Set 11, Problem 3) with $p_1 = p$, $p_2 = k$, $p_3 = p'$, $p_4 = k'$ and all masses equal to $m$; the sum rule is [[§C1a.5 Vectors, Tensors and Index Notation#^thm-c1a-5-1|Theorem §C1a.5.1]], 1.
>
> *Model:* kinematics; *applies:* on-shell momenta of one mass $m$ with $p + k = p' + k'$, any frame.
>
> *Source: PHY 513, Problem Set 12, Problem 2(a), paragraph "Kinematics" (the user's solution)*

^thm-c8a-19-1

## The two diagrams

> [!theorem] Theorem §C8a.19.2: The Two Diagrams of Bhabha Scattering
> ![[ph-qft-c8a-18-1.svg]]
> *The two diagrams at order $e^2$, time running to the right, redrawn from the user's figure (Problem Set 12, Problem 2(a)). Line arrows are fermion flow ([[§C6d.1 Yukawa Theory#^def-c6d-1-1|Def. §C6d.1.1]]): on the positron lines they point against the momentum. Orange arrows are momenta.*
>
> The second-order term of $T\exp\bigl(-ie\int d^4z\,\hat{\bar\psi}\gamma^\mu\hat\psi\hat A_\mu\bigr)$ between the states $|pk\rangle$ and $\langle p'k'|$ contains the operators
>
> $$
> \hat b_{k'}\;\hat a_{p'}\;\hat{\bar\psi}(z_1)\;\hat\psi(z_1)\;\hat{\bar\psi}(z_2)\;\hat\psi(z_2)\;\hat a^\dagger_p\;\hat b^\dagger_k ,
> $$
>
> together with $\hat A(z_1)$ and $\hat A(z_2)$, which commute with all of them.
> 1. $\hat\psi$ contains $\hat a$ and $\hat b^\dagger$, and $\hat{\bar\psi}$ contains $\hat a^\dagger$ and $\hat b$. So $\hat\psi$ contracts with an incoming electron or an outgoing positron, and $\hat{\bar\psi}$ with an outgoing electron or an incoming positron ([[§C6d.2 Contractions with External Fermions#^thm-c6d-2-1|Theorem §C6d.2.1]]).
> 2. Call $z_1$ the vertex where $\hat\psi$ absorbs the incoming electron. Then $\hat\psi(z_2)$ creates the outgoing positron, the two photon fields contract with each other ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-2|Theorem §C8a.4.2]], 1), and two full contractions remain:
>    - **$t$-channel (scattering):** $\hat{\bar\psi}(z_1)$ creates the outgoing electron and $\hat{\bar\psi}(z_2)$ absorbs the incoming positron;
>    - **$s$-channel (annihilation):** $\hat{\bar\psi}(z_1)$ absorbs the incoming positron and $\hat{\bar\psi}(z_2)$ creates the outgoing electron.
> 3. The two diagrams differ only in the partners of the two $\hat{\bar\psi}$'s.
>
> *Equivalently,* these are rows A and D of [[§C6d.5 Second Order#^ex-c6d-5-1|Example §C6d.5.1]] (Yukawa theory, the same operator string); that example compares A with C, which is D with its two vertices renamed, so that there the two $\hat\psi$'s exchange partners.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, free states over $|0\rangle$ as in the Setup; connected terms only.
>
> *Source: PHY 513, Problem Set 12, Problem 2(a), figure and paragraph "Contractions" (the user's solution) · PS Problem 5.2, p. 170 ("There are two Feynman diagrams; these must be added in the invariant matrix element before squaring") · the comparison with Example §C6d.5.1 written here*

^thm-c8a-19-2

> [!theorem] Theorem §C8a.19.3: The Four Contraction Values
> With $|e^\pm(p)\rangle = \sqrt{2E_p}\,(\cdots)^\dagger|0\rangle$, the factors $\sqrt{2E_p}$ cancel those of the mode expansions, and each contracted pair of adjacent operators gives a spinor and a plane wave:
>
> $$
> \begin{aligned}
> \bigl(\hat a_{p'}\hat{\bar\psi}(z)\bigr) &\to \bar u(p')\,e^{ip'\cdot z} , &\qquad \bigl(\hat\psi(z)\hat a^\dagger_p\bigr) &\to u(p)\,e^{-ip\cdot z} , \\
> \bigl(\hat b_{k'}\hat\psi(z)\bigr) &\to v(k')\,e^{ik'\cdot z} , &\qquad \bigl(\hat{\bar\psi}(z)\hat b^\dagger_k\bigr) &\to \bar v(k)\,e^{-ik\cdot z} .
> \end{aligned}
> $$
>
> The spinor indices are those of the vertices, $\hat{\bar\psi}_a\gamma^\mu_{ab}\hat\psi_b$ at $z_1$ and $\hat{\bar\psi}_c\gamma^\nu_{cd}\hat\psi_d$ at $z_2$.
>
> *Proof:* the four lines of [[§C6d.2 Contractions with External Fermions#^thm-c6d-2-1|Theorem §C6d.2.1]] (outgoing particle, incoming particle, outgoing antiparticle, incoming antiparticle), which hold in QED unchanged ([[§C8a.4 Feynman Rules for QED#^rem-c8a-4-2|§C8a.4, Remark: The external fermions are those of Yukawa theory]]).
>
> *Model:* [[§C5b.1 Canonical Quantization of the Dirac Field#^mod-c5b-1-2|Model §C5b.1.2]]; *applies:* free fields and free one-particle states; in the amplitude, the external factors at lowest order.
>
> *Source: PHY 513, Problem Set 12, Problem 2(a), paragraph "Contraction values" (the user's solution)*

^thm-c8a-19-3

## The relative sign

> [!theorem] Theorem §C8a.19.4: The Two Bhabha Diagrams Have a Relative Minus Sign
> ![[ph-qft-c8a-18-2.svg]]
> *The two full contractions, redrawn from the user's contraction pictures (Problem Set 12, Problem 2(a)). Blue: fermion contractions, drawn above and below the row as in the solution; red, dashed: the photon contraction.*
>
> Each contraction is evaluated once its two operators are adjacent, and every exchange of two adjacent fermionic operators gives a factor $-1$. With the operator string of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-2|Theorem §C8a.19.2]]:
> 1. **$t$-channel:** the pairs are $(\hat b_{k'}\hat\psi(z_2))$, $(\hat a_{p'}\hat{\bar\psi}(z_1))$, $(\hat\psi(z_1)\hat a^\dagger_p)$, $(\hat{\bar\psi}(z_2)\hat b^\dagger_k)$; making them adjacent takes $5$ exchanges, so the sign is $-1$, and the contractions give
>
> $$
> -\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\bigl[\bar v(k)\gamma^\nu v(k')\bigr]\;e^{i(p' - p)\cdot z_1}\,e^{i(k' - k)\cdot z_2} ;
> $$
>
> 2. **$s$-channel:** the pairs are $(\hat b_{k'}\hat\psi(z_2))$, $(\hat a_{p'}\hat{\bar\psi}(z_2))$, $(\hat{\bar\psi}(z_1)\hat b^\dagger_k)$, $(\hat\psi(z_1)\hat a^\dagger_p)$; this takes $8$ exchanges, so the sign is $+1$, and the contractions give
>
> $$
> +\bigl[\bar v(k)\gamma^\mu u(p)\bigr]\bigl[\bar u(p')\gamma^\nu v(k')\bigr]\;e^{-i(p + k)\cdot z_1}\,e^{i(p' + k')\cdot z_2} ;
> $$
>
> 3. the two diagrams therefore enter with a **relative minus sign**.
>
> *Equivalently,* in the crossing count of [[§C6d.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c6d-3-4|Theorem §C6d.3.4]] the two patterns have $3$ and $4$ crossings, with the same parities as $5$ and $8$: both counts are the sign of the permutation that makes the pairs adjacent. Item 3 is [[§C6d.5 Second Order#^thm-c6d-5-4|Theorem §C6d.5.4]], 2, here for the two $\hat{\bar\psi}$'s.
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$, the states and the operator order of the Setup; the photon fields and the matrices $\gamma^\mu$ do not affect the order of the fermionic operators ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-2|Theorem §C8a.4.2]]).
>
> *Source: PHY 513, Problem Set 12, Problem 2(a), paragraph "Relative sign" and the two contraction pictures (the user's solution) · PS Problem 5.2, p. 170 ("Be sure that you have the correct relative sign between these diagrams") · the crossing counts written here (checked: `qft-C/tools/hw12/verify.py`)*

^thm-c8a-19-4

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(a))
> **Step 1** ($t$-channel: the first move). The pairs are $(\hat b_{k'}\hat\psi(z_2))$, $(\hat a_{p'}\hat{\bar\psi}(z_1))$, $(\hat\psi(z_1)\hat a^\dagger_p)$, $(\hat{\bar\psi}(z_2)\hat b^\dagger_k)$. Moving $\hat\psi(z_2)$ to the left past $\hat{\bar\psi}(z_2)$, $\hat\psi(z_1)$, $\hat{\bar\psi}(z_1)$, $\hat a_{p'}$ (4 exchanges),
>
> $$
> \hat b_{k'}\;\hat\psi(z_2)\;\hat a_{p'}\;\hat{\bar\psi}(z_1)\;\hat\psi(z_1)\;\hat{\bar\psi}(z_2)\;\hat a^\dagger_p\;\hat b^\dagger_k .
> $$
>
> **Step 2** ($t$-channel: the second move). Then $\hat a^\dagger_p$ to the left past $\hat{\bar\psi}(z_2)$ (1 exchange),
>
> $$
> \bigl(\hat b_{k'}\hat\psi(z_2)\bigr)\bigl(\hat a_{p'}\hat{\bar\psi}(z_1)\bigr)\bigl(\hat\psi(z_1)\hat a^\dagger_p\bigr)\bigl(\hat{\bar\psi}(z_2)\hat b^\dagger_k\bigr) .
> $$
>
> This is $5$ exchanges, so the sign is $-1$.
>
> **Step 3** ($t$-channel: the values). With [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-3|Theorem §C8a.19.3]] the contractions give
>
> $$
> -\,v_d(k')\,e^{ik'\cdot z_2}\;\bar u_a(p')\,e^{ip'\cdot z_1}\;u_b(p)\,e^{-ip\cdot z_1}\;\bar v_c(k)\,e^{-ik\cdot z_2} .
> $$
>
> With $\gamma^\mu_{ab}$ and $\gamma^\nu_{cd}$ this is
>
> $$
> -\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\bigl[\bar v(k)\gamma^\nu v(k')\bigr]\;e^{i(p' - p)\cdot z_1}\,e^{i(k' - k)\cdot z_2} .
> $$
>
> **Step 4** ($s$-channel: the first moves). The pairs are $(\hat b_{k'}\hat\psi(z_2))$, $(\hat a_{p'}\hat{\bar\psi}(z_2))$, $(\hat{\bar\psi}(z_1)\hat b^\dagger_k)$, $(\hat\psi(z_1)\hat a^\dagger_p)$. Moving $\hat\psi(z_2)$ to the left as before (4 exchanges), then $\hat{\bar\psi}(z_2)$ to the left past $\hat\psi(z_1)$, $\hat{\bar\psi}(z_1)$ (2 exchanges),
>
> $$
> \hat b_{k'}\;\hat\psi(z_2)\;\hat a_{p'}\;\hat{\bar\psi}(z_2)\;\hat{\bar\psi}(z_1)\;\hat\psi(z_1)\;\hat a^\dagger_p\;\hat b^\dagger_k .
> $$
>
> **Step 5** ($s$-channel: the last move). Then $\hat b^\dagger_k$ to the left past $\hat a^\dagger_p$, $\hat\psi(z_1)$ (2 exchanges),
>
> $$
> \bigl(\hat b_{k'}\hat\psi(z_2)\bigr)\bigl(\hat a_{p'}\hat{\bar\psi}(z_2)\bigr)\bigl(\hat{\bar\psi}(z_1)\hat b^\dagger_k\bigr)\bigl(\hat\psi(z_1)\hat a^\dagger_p\bigr) .
> $$
>
> This is $8$ exchanges, so the sign is $+1$.
>
> **Step 6** ($s$-channel: the values). The contractions give
>
> $$
> +\,v_d(k')\,e^{ik'\cdot z_2}\;\bar u_c(p')\,e^{ip'\cdot z_2}\;\bar v_a(k)\,e^{-ik\cdot z_1}\;u_b(p)\,e^{-ip\cdot z_1} .
> $$
>
> With $\gamma^\mu_{ab}$ and $\gamma^\nu_{cd}$ this is
>
> $$
> +\bigl[\bar v(k)\gamma^\mu u(p)\bigr]\bigl[\bar u(p')\gamma^\nu v(k')\bigr]\;e^{-i(p + k)\cdot z_1}\,e^{i(p' + k')\cdot z_2} .
> $$
>
> **Step 7** (compare). The two diagrams therefore enter with a relative minus sign.
>
> **What the derivation shows.**
> - The spinors are numbers once the contractions are evaluated; the index letters $a, b$ (vertex $z_1$) and $c, d$ (vertex $z_2$) say which spinors a $\gamma$ matrix joins. In the $t$-channel each vertex joins the two ends of one particle's line; in the $s$-channel the vertex $z_1$ joins the two incoming particles and $z_2$ the two outgoing ones.
> - ⚑ By-product: the plane waves show the momentum that each vertex takes from the photon: $p - p'$ at $z_1$ in the $t$-channel, $p + k$ in the $s$-channel → [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-5|Theorem §C8a.19.5]].
> - ⚑ By-product: the relative sign is that of one transposition of fermionic operators; it does not depend on how the moves are chosen → [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^rem-c8a-19-1|Remark: The overall sign and the relative sign]].

^der-c8a-19-4

*Uses:* [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-2|Theorem §C8a.19.2]], [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-3|Theorem §C8a.19.3]], [[§C6d.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c6d-3-4|Theorem §C6d.3.4]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-2|Theorem §C8a.4.2]]

## The amplitude

> [!theorem] Theorem §C8a.19.5: The Amplitude for Bhabha Scattering
> In [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]], for $e^-(p)\,e^+(k) \to e^-(p')\,e^+(k')$ at order $e^2$, with $\langle p'k'|\,i\hat T\,|pk\rangle = i\mathcal M\,(2\pi)^4\delta^{(4)}(p + k - p' - k')$,
>
> $$
> i\mathcal M = ie^2\biggl[\frac{\bar u(p')\gamma^\mu v(k')\;\bar v(k)\gamma_\mu u(p)}{s + i\varepsilon} - \frac{\bar u(p')\gamma^\mu u(p)\;\bar v(k)\gamma_\mu v(k')}{t + i\varepsilon}\biggr] .
> $$
>
> 1. The first term is the $s$-channel diagram, $i\mathcal M_s$, with photon momentum $q = p + k$ and $q^2 = s$; the second is the $t$-channel diagram, $i\mathcal M_t$, with $q = p - p'$ and $q^2 = t$.
> 2. Each diagram has symmetry factor $1$ and carries the vertex factors $(-ie)^2$ and the photon propagator $\frac{-ig_{\mu\nu}}{q^2 + i\varepsilon}$; $(-ie)^2(-i) = ie^2$.
> 3. The signs $+$ and $-$ are those of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-4|Theorem §C8a.19.4]].
>
> *Equivalently,* the first term is the amplitude of [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]] with the muon replaced by the electron, in the labels of this section ([[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^cau-c8a-19-1|Caution: The labels of this section and those of §C8a.6–§C8a.8]]).
>
> *Model:* [[§C8a.1 The QED Lagrangian and the Covariant Derivative#^mod-c8a-1-1|Model §C8a.1.1]]; *applies:* order $e^2$ (the lowest), free states over $|0\rangle$ as in the Setup, any spins, the mass $m$ kept, Feynman gauge.
>
> *Source: PHY 513, Problem Set 12, Problem 2(a), paragraph "Amplitudes" and the boxed result (the user's solution) · PS §5.4, p. 157 (Bhabha scattering as the sum of an $s$- and a $t$-channel diagram) · Yu §8.5, eq. (8.313) (the two diagrams drawn with a minus sign between them) · numerical check of everything that follows from this amplitude: `qft-C/tools/hw12/verify.py`*

^thm-c8a-19-5

> [!derivation]- Derivation (as the user wrote it for Problem Set 12, Problem 2(a))
> **Step 1** (the $\frac{1}{2!}$). The second-order term of the Dyson series carries a factor $\frac{1}{2!}$. Above, $z_1$ was chosen as the vertex where $\hat\psi$ absorbs the incoming electron; the contractions with the roles of $z_1$ and $z_2$ exchanged give the same integral after relabeling $z_1 \leftrightarrow z_2$, so the two labelings together cancel the $\frac{1}{2!}$ ([[§C6d.5 Second Order#^thm-c6d-5-2|Theorem §C6d.5.2]]).
>
> **Step 2** (symmetry factor and vertices). Neither diagram has a further symmetry that leaves its external lines fixed, so each has symmetry factor $1$ ([[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]], 3) and carries the vertex factors $(-ie)^2$.
>
> **Step 3** (the photon). The photon contraction gives the propagator $\frac{-ig_{\mu\nu}}{q^2 + i\varepsilon}$ ([[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]]), with $q$ fixed by momentum conservation at the vertices: $q = p - p'$, so $q^2 = t$, in the $t$-channel and $q = p + k$, so $q^2 = s$, in the $s$-channel. The vertex integrals over the plane waves of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-4|Theorem §C8a.19.4]] are Step 5 of [[§C8a.4 Feynman Rules for QED#^der-c8a-4-4|Derivation §C8a.4.4]].
>
> **Step 4** (the two amplitudes). With the signs above and $(-ie)^2(-i) = ie^2$,
>
> $$
> \begin{aligned}
> i\mathcal M_t &= (-1)(-ie)^2\,\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\,\frac{-ig_{\mu\nu}}{t + i\varepsilon}\,\bigl[\bar v(k)\gamma^\nu v(k')\bigr] \\
> &= -ie^2\,\frac{\bigl[\bar u(p')\gamma^\mu u(p)\bigr]\bigl[\bar v(k)\gamma_\mu v(k')\bigr]}{t + i\varepsilon} , \\
> i\mathcal M_s &= (+1)(-ie)^2\,\bigl[\bar u(p')\gamma^\nu v(k')\bigr]\,\frac{-ig_{\mu\nu}}{s + i\varepsilon}\,\bigl[\bar v(k)\gamma^\mu u(p)\bigr] \\
> &= ie^2\,\frac{\bigl[\bar u(p')\gamma^\mu v(k')\bigr]\bigl[\bar v(k)\gamma_\mu u(p)\bigr]}{s + i\varepsilon} .
> \end{aligned}
> $$
>
> **Step 5** (the sum). Hence, with $\langle p'k'|\,i\hat T\,|pk\rangle = i\mathcal M\,(2\pi)^4\delta^{(4)}(p + k - p' - k')$ ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-3|Def. §C6b.1.3]]), $i\mathcal M = i\mathcal M_s + i\mathcal M_t$: the statement.
>
> **What the derivation shows.**
> - The two terms differ in three things at once: which spinors each $\gamma^\mu$ joins, the invariant in the denominator, and the sign.
> - ⚑ By-product: the denominators are $s \ge 4m^2$ and $t \le 0$; only the second can become small, in the forward direction → [[§C8a.21 Bhabha Scattering꞉ the Cross Section#^rem-c8a-21-1|§C8a.21, Remark: Why the cross section diverges in the forward direction]].
> - Used next: the square of the sum, with its interference term → [[§C8a.20 Bhabha Scattering꞉ the Spin Average|§C8a.20]]; the cross section → [[§C8a.21 Bhabha Scattering꞉ the Cross Section|§C8a.21]].

^der-c8a-19-5

*Uses:* [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-2|Theorem §C8a.19.2]], [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-3|Theorem §C8a.19.3]], [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-4|Theorem §C8a.19.4]], [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|Theorem §C8a.4.4]], [[§C8a.3 Photon Lines꞉ the Quantized Photon Field, Polarizations and the Propagator#^thm-c8a-3-5|Theorem §C8a.3.5]], [[§C6d.5 Second Order#^thm-c6d-5-2|Theorem §C6d.5.2]], [[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-3|Def. §C6b.1.3]]

*Procedure:* [[P8 Unpolarized Cross Section from Diagrams#^p8-1|P8, step 1]], [[P8 Unpolarized Cross Section from Diagrams#^p8-2|P8, step 2]]

> [!remark] Remark: The overall sign and the relative sign
> (Written here; not part of the solution.) The signs $-1$ and $+1$ of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-4|Theorem §C8a.19.4]] belong to the order in which the operators of the states are written. With the bra in the other order, $\langle0|\,\hat a_{p'}\,\hat b_{k'}$, both terms change sign. So the overall sign of $\mathcal M$ follows the ordering chosen in the states, and $|\mathcal M|^2$ does not depend on it. The relative sign is the same for every ordering and it is observable: it is the sign of the interference term of the square ([[§C6d.5 Second Order#^thm-c6d-5-5|Theorem §C6d.5.5]]), evaluated in [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-5|Theorem §C8a.20.5]].
>
> Here the bra is the Hermitian conjugate of the ket, the convention of [[§C6d.2 Contractions with External Fermions#^def-c6d-2-2|Def. §C6d.2.2]], in which the sign of $\mathcal M$ relative to the unscattered term has a meaning ([[§C8a.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c8a-5-6|Theorem §C8a.5.6]], [[§C6d.5 Second Order#^rem-c6d-5-1|§C6d.5, Remark: The overall sign]]). The $t$-channel term is then the second row of [[§C8a.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c8a-5-5|Theorem §C8a.5.5]]: the same operator string, three crossings, the minus sign of a particle exchanging a photon with an antiparticle. (Problem Set 11 wrote its bra in the order of the labels: [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^cau-c8b-12-1|§C8b.12, Caution: The overall sign of the electron–electron amplitude]].)
>
> *Source: written here from [[§C6d.5 Second Order#^rem-c6d-5-1|§C6d.5, Remark: The overall sign]], [[§C8a.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c8a-5-5|Theorem §C8a.5.5]] and [[§C8a.5 The Coulomb Potential, and Why Like Charges Repel#^thm-c8a-5-6|Theorem §C8a.5.6]] · the sign change under the reordering of the bra checked by the permutation count in `qft-C/tools/hw12/verify.py`*

^rem-c8a-19-1

> [!remark] Remark: The same two diagrams in the sources
> (Written here; not part of the solution.)
> 1. **Yukawa theory.** [[§C6d.5 Second Order#^ex-c6d-5-1|Example §C6d.5.1]] is $f\bar f \to f\bar f$ with the same operator string and the same states. Replacing its vertex $-ig$ by $-ie\gamma^\mu$ and its scalar propagator by $\frac{-ig_{\mu\nu}}{q^2 + i\varepsilon}$ turns its bracket into that of [[§C8a.19 Bhabha Scattering꞉ the Two Diagrams and Their Relative Sign#^thm-c8a-19-5|Theorem §C8a.19.5]], term by term: the $s$-channel term with $+$, the $t$-channel term with $-$ (Yu: $i\mathcal M = i\mathcal M_1 - i\mathcal M_2$).
> 2. **Two electrons.** [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-1|Theorem §C8b.12.1]] (Problem Set 11, Problem 2) has a $t$- and a $u$-channel diagram with a relative minus sign. There the two diagrams differ by the exchange of two identical outgoing electrons; here by the exchange of an incoming positron with an outgoing electron as partners of the two $\hat{\bar\psi}$'s. These are items 1 and 2 of [[§C6d.5 Second Order#^thm-c6d-5-4|Theorem §C6d.5.4]].
> 3. **PS.** p. 157: a single process may receive contributions from more than one channel, which must be added coherently; the amplitude for Bhabha scattering is the sum of an $s$- and a $t$-channel diagram, and Møller scattering, $e^-e^- \to e^-e^-$, involves a $t$- and a $u$-channel diagram. Problem 5.2 asks for the correct relative sign.
> 4. **Yu.** Eq. (8.313) draws Bhabha scattering as the $s$-channel diagram minus the $t$-channel diagram, and eq. (8.314) Møller scattering as the $t$-channel diagram minus the $u$-channel diagram.
> 5. **The lectures.** Lecture 19 chose muons in the final state so that only the annihilation diagram remains ([[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^rem-c8a-6-1|§C8a.6, Remark: Why a different species in the final state]]).
>
> *Source: Yu §7.1.2, eqs. (7.74)–(7.77) (as cited in Example §C6d.5.1) · PHY 513, Problem Set 11, Problem 2(a) (the user's solution) · PS §5.4, p. 157; Problem 5.2, p. 170 · Yu §8.5, eqs. (8.313)–(8.314) (page image checked) · the user's PHY 513 notes, Lecture 19 update, §19.1*

^rem-c8a-19-2

> [!remark]- Connections
> - The square of this amplitude, its interference term as a single trace of eight $\gamma$ matrices, the spin average and the cross section (Problem Set 12, Problem 2(b)–(c)) — [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-2|Theorem §C8a.20.2]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-5|Theorem §C8a.20.5]], [[§C8a.20 Bhabha Scattering꞉ the Spin Average#^thm-c8a-20-7|Theorem §C8a.20.7]], [[§C8a.21 Bhabha Scattering꞉ the Cross Section#^thm-c8a-21-3|Theorem §C8a.21.3]].
> - The annihilation diagram alone, with muons in the final state — [[§C8a.6 Electron–Positron Annihilation꞉ the Amplitude and the Virtual Photon#^thm-c8a-6-2|Theorem §C8a.6.2]].
> - The rule that decides which external factor a field gives, and the sign rule for full contractions — [[§C6d.2 Contractions with External Fermions#^thm-c6d-2-1|Theorem §C6d.2.1]], [[§C6d.3 Wick's Theorem with Fermions and the Contraction Rule#^thm-c6d-3-4|Theorem §C6d.3.4]]; relative signs in general — [[§C6d.5 Second Order#^thm-c6d-5-4|Theorem §C6d.5.4]], [[§C6d.6 Momentum-Space Feynman Rules#^cau-c6d-6-1|§C6d.6, Caution: Relative signs still need the contractions]], [[§C8a.4 Feynman Rules for QED#^cau-c8a-4-1|§C8a.4, Caution: The signs of QED diagrams still need the contractions]].
> - The same process in Yukawa theory, by contractions — [[§C6d.5 Second Order#^ex-c6d-5-1|Example §C6d.5.1]]; two electrons in QED, in the helicity basis — [[§C8b.12 Helicity Amplitudes for Electron–Electron Scattering#^thm-c8b-12-1|Theorem §C8b.12.1]].
> - The channels and their propagators, $1/s$ and $1/t$ — [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^def-c8a-14-2|Def. §C8a.14.2]], [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-4|Theorem §C8a.14.4]], [[§C8a.14 Crossing Symmetry and Mandelstam Variables#^thm-c8a-14-5|Theorem §C8a.14.5]].
> - The scalar products in terms of $s$, $t$, $u$ (Problem Set 11, Problem 3) — [[§C8a.15 Mandelstam Invariants꞉ Scalar Products and More than Four Particles#^thm-c8a-15-1|Theorem §C8a.15.1]].
> - The procedure — [[P8 Unpolarized Cross Section from Diagrams|P8]].
