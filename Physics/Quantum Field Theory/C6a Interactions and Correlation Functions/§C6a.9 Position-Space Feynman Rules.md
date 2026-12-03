---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C6a
section: C6a.9
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C6a.8 Feynman Diagrams for Correlation Functions]] · ↑ [[· C6a Interactions and Correlation Functions]] · [[§C6a.10 Symmetry Factors in Practice]] →

*Sources: the user's PHY 513 notes, Ch. 14 §14.4 (Principle "Feynman rules for correlation functions, position space", paragraphs "Reading the first-order tadpole as a process", "Higher orders"), §14.5 (paragraph "Where the 4! goes", Principle "The symmetry factor") · PHY 513 Lecture 14 (Larsen, 26 Oct 2026), Part B, slides 16–17, and transcript · Peskin & Schroeder, An Introduction to Quantum Field Theory, §4.4, pp. 92–94, eq. (4.45); p. 99 · Yu Zhao-Huan, 量子场论讲义, §7.3, eqs. (7.112)–(7.120) (the $S$-matrix setting) · the user's note "Symmetry Factors and the Orbit–Stabilizer Theorem" (Oct 2026), §1 (Definitions "Slots, legs and the point map", "Pairing"), §3 (Lemma "Invariance of the integral"), §5 (Theorem "Symmetry factor: counting pairings = counting symmetries").*

At first order the 15 contractions collapsed into two diagrams with coefficients $\frac18$ and $\frac12$ ([[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-1|Theorem §C6a.8.1]]). This section shows why that happens at every order. Relabelling the vertices and the four legs of each vertex is a group action on the contractions; contractions in one orbit give the same integral; the orbit has $n!\,(4!)^n/S$ elements by orbit–stabilizer, with $S$ the order of the diagram's symmetry group ([[§CA.8 Pairings, Diagrams and Symmetry Factors|§CA.8]]); and the prefactor $\frac{1}{n!}\bigl(\frac{1}{4!}\bigr)^n$ of perturbation theory cancels everything but $1/S$. The combinatorics (half-edges, the relabelling group, orbits and stabilizers, the orbit count) is proved in CA, linked in the derivation and listed at the end; what the physics uses is stated in Def. §C6a.9.1 and Theorem §C6a.9.1: a diagram $D$ with $n$ vertices is produced by $n!\,(4!)^n/S(D)$ of the complete contractions, and two contractions give the same diagram exactly when their drawings (multigraphs with the external points labelled) agree ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-8|Theorem §CA.8.8]]). The result is a dictionary from diagrams to formulas, the Feynman rules in position space. Yu states the $\phi^4$ vertex rule in §7.3, eq. (7.120), for matrix elements $\langle f|iT|i\rangle$ of the $S$-operator rather than for correlation functions; the line rules there are those of §7.1. **Setup** ([[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]], an instance of [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]): as in [[§C6a.8 Feynman Diagrams for Correlation Functions|§C6a.8]], the expansion in $\lambda$ of the numerator of the master formula ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-6|Theorem §C6a.5.6]]), free-vacuum values $\langle0|T\{\cdots\}|0\rangle$; the correlator in $|\Omega\rangle$ is numerator over denominator ([[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-5|Theorem §C6a.12.5]]); identities hold order by order, as formal power series.

*Conventions* ([[Larsen PHY 513]]): the numerator of the master formula for external points $E = \{x_1, \dots, x_{n_{\rm ext}}\}$ ($E$ is the set, $n_{\rm ext}$ their number, [[§C6a.8 Feynman Diagrams for Correlation Functions#^def-c6a-8-2|Def. §C6a.8.2]]) is $\mathcal N_E \equiv \langle0|T\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_{n_{\rm ext}})\,e^{-i\int_{-T}^Tdt\,\hat H_I(t)}\}|0\rangle$ ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-7|Theorem §C6a.5.7]]); identities between such series are identities of formal power series in $\lambda$, each coefficient a (formal) integral; $S$ is the symmetry factor, not the $S$-matrix ([[§C6a.9 Position-Space Feynman Rules#^cau-c6a-9-1|Caution: Three S's]]).

## Symmetry factor and the coefficient of a diagram

> [!definition] Definition §C6a.9.1: Symmetry Factor of a φ⁴ Diagram
> The **symmetry factor** $S$ of a $\phi^4$ diagram with fixed external points is the order of its automorphism group ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-4|Def. §CA.8.4]]): the number of permutations of the vertices and of the line-ends at each vertex that map the contraction pattern to itself, with the external points held fixed. A diagram with no such symmetry has $S = 1$.
>
> *Model:* [[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]]; *applies:* combinatorial, any order; other vertices: [[§C6a.9 Position-Space Feynman Rules#^rem-c6a-9-2|Remark: The same proof for other vertices]].
>
> *Source: PHY 513 Lecture 14, slide 17 ("If symmetry ⇒ same diagram then S = order of symmetry") · the user's PHY 513 notes, Ch. 14 §14.5 (Principle "The symmetry factor": "its symmetry group") · PS §4.4, p. 93 ("the number of ways of interchanging components without changing the diagram")*

^def-c6a-9-1

![[ph-qft-ca-7-4.svg]]
*The relabelling group ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-3|Def. §CA.8.3]]) acting on one labelled diagram $P$. (a) A leg permutation that maps $P$ to itself: an automorphism ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-4|Def. §CA.8.4]]). (b), (c) A leg permutation and a vertex permutation that change $P$ but not its drawing: they move $P$ inside its orbit, the diagram. Orbit–stabilizer gives the count at the bottom ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-5|Theorem §CA.8.5]]).*

> [!caution] Caution: Three S's
> $S$ here is the symmetry factor of a diagram. It is not the $S$-matrix $\hat S$ ([[§C6b.1 The S-Matrix and the Invariant Amplitude#^def-c6b-1-1|Def. §C6b.1.1]]; $S = U(\infty, -\infty)$ in Yu, eqs. (6.122)–(6.125)), nor the scalar bilinear $\mathsf S = \bar\psi\psi$ (sans-serif in these notes, [[Larsen PHY 513]]). Yu also writes $\mathcal S = 2$ for the factor that divides a cross section with two identical particles in the final state (eq. (7.123)), a different factor with a different origin (double counting of final states, not of contractions), written $S_{\rm id}$ in these notes ([[§C6b.9 Evaluating the Cross Section#^thm-c6b-9-4|Theorem §C6b.9.4]]). All four are listed in [[§C6b.1 The S-Matrix and the Invariant Amplitude#^cau-c6b-1-2|§C6b.1, Caution: Four S's]].
>
> *Source: Yu §6.2, §7.3 · the user's PHY 513 notes, Ch. 14, Concordance ("$S$ (diagrams): symmetry factor of a Feynman diagram (not the $S$-matrix or the scalar bilinear)")*

^cau-c6a-9-1

> [!theorem] Theorem §C6a.9.1: The Coefficient of a Diagram Is 1/S
> The term of order $\lambda^n$ of the numerator $\mathcal N_E$ is
>
> $$
> \frac{1}{n!}\Bigl(\frac{-i\lambda}{4!}\Bigr)^n\int d^4z_1\cdots d^4z_n\;\langle0|T\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_{n_{\rm ext}})\,\hat\phi_I(z_1)^4\cdots\hat\phi_I(z_n)^4\}|0\rangle = \sum_D\frac{(-i\lambda)^n}{S(D)}\int d^4z_1\cdots d^4z_n\prod_{\text{lines of }D}D_F ,
> $$
>
> the sum over the diagrams $D$ with the external points $x_1, \dots, x_{n_{\rm ext}}$ and $n$ vertices, $S(D)$ its symmetry factor ([[§C6a.9 Position-Space Feynman Rules#^def-c6a-9-1|Def. §C6a.9.1]]), and each line contributing $D_F$ of its two endpoints. Equivalently, $\frac1S = \frac{\text{number of complete contractions that produce }D}{n!\,(4!)^n}$.
>
> *Model:* [[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]]; *applies:* as in the opening: order $\lambda^n$ of the numerator, in $|0\rangle$.
>
> *Source: the user's PHY 513 notes, Ch. 14 §14.5 (Principle "The symmetry factor"; paragraph "Where the 4! goes") · PHY 513 Lecture 14, slide 17 · PS §4.4, pp. 92–93 · Yu §7.3, eq. (7.114) (the order-$n$ term), p. 293 (boxed: the factor from the symmetry of the diagram always agrees with the factor left over in the computation) · the user's note "Symmetry Factors and the Orbit–Stabilizer Theorem" (Oct 2026), Lemma "Invariance of the integral" (Step 5) and Theorem "Symmetry factor: counting pairings = counting symmetries" · PHY 513, Problem Set 8, Problem 1(a) (the user's general setup: the order-$\lambda^k$ term, $S = k!\,(4!)^k/N$, and the stabilizer alternative) · proof written here*

^thm-c6a-9-1

> [!derivation]- Derivation
> **Step 1** (the order-$n$ term). By [[§C6a.3 The Time-Evolution Operator and Time Ordering#^def-c6a-3-1|Def. §C6a.3.1]] and $\hat H_I(t) = \int d^3z\,\frac{\lambda}{4!}\hat\phi_I(t, \mathbf z)^4$ ([[§C6a.2 The Interaction Picture#^thm-c6a-2-6|Theorem §C6a.2.6]]), with $z_v = (t_v, \mathbf z_v)$,
>
> $$
> \frac{(-i)^n}{n!}\int dt_1\cdots dt_n\,T\{\hat H_I(t_1)\cdots\hat H_I(t_n)\} = \frac{(-i)^n}{n!}\Bigl(\frac{\lambda}{4!}\Bigr)^n\int dt_1d^3z_1\cdots dt_nd^3z_n\,T\{\hat\phi_I(z_1)^4\cdots\hat\phi_I(z_n)^4\} = \frac{1}{n!}\Bigl(\frac{-i\lambda}{4!}\Bigr)^n\int d^4z_1\cdots d^4z_n\,T\{\hat\phi_I(z_1)^4\cdots\hat\phi_I(z_n)^4\} .
> $$
>
> Multiplied by $\hat\phi_I(x_1)\cdots\hat\phi_I(x_{n_{\rm ext}})$ inside $T$ and taken between $\langle0|$ and $|0\rangle$, the integrals come out by linearity: this is the left side ([[§C6a.4 The Time-Evolution Operator Between Two Times#^ex-c6a-4-1|Example §C6a.4.1]] writes out $n = 2$).
>
> **Step 2** (label the fields as half-edges). Write the four factors at $z_v$ as $\hat\phi_{(v,1)}\hat\phi_{(v,2)}\hat\phi_{(v,3)}\hat\phi_{(v,4)}$, $\hat\phi_{(v,a)} \equiv \hat\phi_I(z_v)$, and $\hat\phi_{x_i} \equiv \hat\phi_I(x_i)$. The fields are indexed by the half-edges $X_{E,n}$ ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-2|Def. §CA.8.2]]), $N = n_{\rm ext} + 4n$ of them, and each half-edge has a point (the user's note calls the half-edges the "slots" $\mathcal M = E \sqcup L$ and $\mathrm{pt}$ the "point map" $v$):
>
> $$
> \mathrm{pt}(x_i) = x_i, \qquad \mathrm{pt}\bigl((v, a)\bigr) = z_v .
> $$
>
> **Step 3** (Wick's theorem: time order → normal order plus contractions). By [[§C6a.7 Wick's Theorem#^thm-c6a-7-2|Theorem §C6a.7.2]], with each contracted pair $\{h, h'\}$ replaced by $D_{hh'} \equiv D_F(\mathrm{pt}(h) - \mathrm{pt}(h'))$ ([[§C6a.6 Normal Ordering and Contractions#^def-c6a-6-1|Def. §C6a.6.1]]),
>
> $$
> \begin{aligned}
> T\Bigl\{\prod_{h\in X_{E,n}}\hat\phi_h\Bigr\} ={}& :\!\prod_{h}\hat\phi_h\!: + \sum_{\{h_1,h_2\}}D_{h_1h_2}\;:\!\prod_{h\ne h_1,h_2}\hat\phi_h\!: + \sum_{\{h_1,h_2\},\{h_3,h_4\}}D_{h_1h_2}\,D_{h_3h_4}\;:\!\prod_{h\ne h_1,\dots,h_4}\hat\phi_h\!: + \cdots\\
> &+ \sum_{P\in\mathcal P(X_{E,n})}\;\prod_{\{h,h'\}\in P}D_{hh'} ,
> \end{aligned}
> $$
>
> the terms with $k$ contracted pairs being $\binom{N}{2k}(2k - 1)!!$ in number ([[§C6a.7 Wick's Theorem#^der-c6a-7-2|Derivation §C6a.7.2]], by-product).
>
> **Step 4** (vacuum value: every remainder vanishes). Let $R \subseteq X_{E,n}$ be a nonempty remainder. By [[§C6a.6 Normal Ordering and Contractions#^thm-c6a-6-1|Theorem §C6a.6.1]], 1,
>
> $$
> :\!\prod_{h\in R}\hat\phi_h\!: \;=\; \sum_{A\subseteq R}\;\prod_{h\in A}\hat\phi_h^-\prod_{h\in R\setminus A}\hat\phi_h^+ ,
> $$
>
> and every term has a $\hat\phi^+$ on the right or a $\hat\phi^-$ on the left, which the free vacuum kills, $\hat\phi^+|0\rangle = 0 = \langle0|\hat\phi^-$ ([[§C6a.6 Normal Ordering and Contractions#^cau-c6a-6-2|§C6a.6, Caution: Normal ordering here refers to the free modes]]): with $h_\ast$ the last factor if $A \ne R$ and the first if $A = R$,
>
> $$
> \langle0|\prod_{h\in A}\hat\phi_h^-\prod_{h\in R\setminus A}\hat\phi_h^+|0\rangle = \begin{cases}\langle0|\cdots\,\hat\phi_{h_\ast}^+|0\rangle = \langle0|\cdots\,0 = 0, & A \ne R ,\\ \langle0|\hat\phi_{h_\ast}^-\,\cdots|0\rangle = 0\,\cdots|0\rangle = 0, & A = R \ne \varnothing ,\end{cases}
> $$
>
> so $\langle0|:\!\prod_{h\in R}\hat\phi_h\!:|0\rangle = 0$ ([[§C6a.6 Normal Ordering and Contractions#^thm-c6a-6-1|Theorem §C6a.6.1]], 2). Only the complete contractions survive ([[§C6a.7 Wick's Theorem#^thm-c6a-7-3|Theorem §C6a.7.3]]):
>
> $$
> \langle0|T\Bigl\{\prod_{h}\hat\phi_h\Bigr\}|0\rangle = \sum_{P\in\mathcal P(X_{E,n})}w(P), \qquad w(P) = \prod_{\{h,h'\}\in P}D_F\bigl(\mathrm{pt}(h) - \mathrm{pt}(h')\bigr), \qquad I(P) \equiv \int d^4z_1\cdots d^4z_n\,w(P) .
> $$
>
> The factor of a block $\{h, h'\}$ does not depend on which element is written first, because $D_F$ is even ([[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-2|Theorem §C2b.7.2]]; [[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-2|Theorem §C6a.8.2]], 1):
>
> $$
> D_F\bigl(\mathrm{pt}(h) - \mathrm{pt}(h')\bigr) = D_F\bigl(-(\mathrm{pt}(h') - \mathrm{pt}(h))\bigr) = D_F\bigl(\mathrm{pt}(h') - \mathrm{pt}(h)\bigr) ,
> $$
>
> so $w$ is a well-defined function of the pairing, whose blocks are unordered. For the Dirac field this fails, $S_F(-\xi) \ne S_F(\xi)$, and a line is an ordered pair $\hat\psi$, $\hat{\bar\psi}$ (Theorem §C6a.8.2, 2). A block inside one vertex, $\{(v, a), (v, b)\}$, gives $D_F(z_v - z_v) = D_F(0)$, a formal symbol at this level ([[§C6a.6 Normal Ordering and Contractions#^cau-c6a-6-3|§C6a.6, Caution: In what sense these identities hold]], item 2).
>
> So the left side of the theorem is $\frac{1}{n!}\bigl(\frac{-i\lambda}{4!}\bigr)^n\sum_PI(P)$. For example ($E = \{x, y\}$, $n = 1$), $P = \bigl\{\{x, (1,1)\}, \{y, (1,2)\}, \{(1,3), (1,4)\}\bigr\}$ has $w(P) = D_F(x - z_1)\,D_F(y - z_1)\,D_F(z_1 - z_1)$.
>
> **Step 5** ($I$ is constant on orbits: the point map intertwines the relabelling). Let $g = (\tau, \sigma) \in G_n$ ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-3|Def. §CA.8.3]]) and let $\rho_\sigma$ be the substitution of points $x_i \mapsto x_i$, $z_v \mapsto z_{\sigma(v)}$. From $g\cdot(v, a) = (\sigma(v), \tau_{\sigma(v)}(a))$ and $g\cdot x_i = x_i$,
>
> $$
> \mathrm{pt}\bigl(g\cdot(v, a)\bigr) = z_{\sigma(v)} = \rho_\sigma\bigl(\mathrm{pt}(v, a)\bigr), \qquad \mathrm{pt}(g\cdot x_i) = x_i = \rho_\sigma\bigl(\mathrm{pt}(x_i)\bigr), \qquad\text{i.e.}\quad \mathrm{pt}\circ g = \rho_\sigma\circ\mathrm{pt} :
> $$
>
> $\tau$ drops out, because all four legs of a vertex carry the same field $\hat\phi_I(z_v)$, and $\sigma$ only renames the points. The blocks of $g\cdot P$ are the $\{g\cdot h, g\cdot h'\}$ with $\{h, h'\} \in P$ ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^lem-ca-8-2|Lemma §CA.8.2]]), each once, so
>
> $$
> \begin{aligned}
> w(g\cdot P)(z_1, \dots, z_n) &= \prod_{\{k,k'\}\in g\cdot P}D_F\bigl(\mathrm{pt}(k) - \mathrm{pt}(k')\bigr) = \prod_{\{h,h'\}\in P}D_F\bigl(\mathrm{pt}(g\cdot h) - \mathrm{pt}(g\cdot h')\bigr)\\
> &= \prod_{\{h,h'\}\in P}D_F\bigl(\rho_\sigma\mathrm{pt}(h) - \rho_\sigma\mathrm{pt}(h')\bigr) = w(P)\bigl(z_{\sigma(1)}, \dots, z_{\sigma(n)}\bigr) .
> \end{aligned}
> $$
>
> (This is the user's note's Lemma "Invariance of the integral", $v\circ g = \rho\circ v$; its point map $v$ is $\mathrm{pt}$, its vertex permutation $\tau_g$ is $\sigma$ here.)
>
> Substituting $u_v = z_{\sigma(v)}$, a permutation of the four-blocks of coordinates of $\mathbb R^{4n}$ with $|\det| = 1$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]]; [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]]),
>
> $$
> I(g\cdot P) = \int d^4z_1\cdots d^4z_n\,w(P)\bigl(z_{\sigma(1)}, \dots, z_{\sigma(n)}\bigr) = \int d^4u_1\cdots d^4u_n\,w(P)(u_1, \dots, u_n) = I(P) .
> $$
>
> For example, with $n = 1$ and $\tau_1 = (1\,3)$, the $P$ of Step 4 goes to $g\cdot P = \bigl\{\{x, (1,3)\}, \{y, (1,2)\}, \{(1,1), (1,4)\}\bigr\}$, a different pairing with the same $w = D_F(x - z_1)D_F(y - z_1)D_F(z_1 - z_1)$.
>
> **Step 6** (group by diagrams). The orbits of $G_n$ on $\mathcal P(X_{E,n})$ partition it ([[§27 Orbits#^prop-27-1|493 Prop. §27.1]]) and are the diagrams, determined by their drawings ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-8|Theorem §CA.8.8]]). With $I(D)$ the common value on the orbit $D$, the integral of $\prod_{\text{lines of }D}D_F$,
>
> $$
> \sum_{P\in\mathcal P(X_{E,n})}I(P) = \sum_D\;\sum_{P\in D}I(P) = \sum_D|D|\,I(D) .
> $$
>
> **Step 7** (orbit size). $|D| = n!\,(4!)^n/S(D)$ ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-5|Theorem §CA.8.5]]).
>
> **Step 8** (cancel).
>
> $$
> \frac{1}{n!}\Bigl(\frac{-i\lambda}{4!}\Bigr)^n\sum_D\frac{n!\,(4!)^n}{S(D)}\,I(D) = \sum_D\frac{(-i\lambda)^n}{S(D)}\,I(D) .
> $$
>
> Check at $n = 1$, $E = \{x, y\}$: the two orbits have $|D| = 3$ and $12$ (rows (a) and (b) of [[§C6a.8 Feynman Diagrams for Correlation Functions#^der-c6a-8-1|Derivation §C6a.8.1]]), so $S = 24/3 = 8$ and $24/12 = 2$, and $\frac{-i\lambda}{4!}\bigl[3\,I_{\rm (a)} + 12\,I_{\rm (b)}\bigr] = -i\lambda\bigl[\frac18I_{\rm (a)} + \frac12I_{\rm (b)}\bigr]$, [[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-1|Theorem §C6a.8.1]].
>
> ⚑ By-product: the $\frac{1}{4!}$ in $\mathcal L_{\rm int} = -\frac{\lambda}{4!}\phi^4$ was chosen to cancel the $4!$ ways of attaching four distinct lines to the four identical fields at a vertex (PS p. 93: "This was the reason for the factor of 4! in the $\phi^4$ coupling"; Yu p. 292, after eq. (7.120)), and the $\frac{1}{n!}$ of the exponential cancels the $n!$ ways of naming the vertices. Both cancellations are complete exactly when $\operatorname{Aut}$ is trivial, $\frac{1}{n!}\bigl(\frac{1}{4!}\bigr)^n\cdot n!\,(4!)^n = 1$ → [[§C6a.9 Position-Space Feynman Rules#^rem-c6a-9-1|Remark: Where the 4! goes]].
>
> **What the derivation shows.**
> - "Divide by the symmetry factor" is orbit–stabilizer: the only input from physics is that the integrand does not see which leg of a vertex or which name of a vertex was used (Step 5).
> - Counting pairings and counting symmetries give the same number, $S(D) = n!\,(4!)^n/|D| = |\operatorname{Aut}(P)|$ for every $P \in D$ (Steps 7–8): the user's note states this as $S = k!\,(4!)^k/N = |\operatorname{Stab}(P)| = |\operatorname{Aut}(\Gamma_P)|$, with $k$ vertices and $N$ pairings.
> - Checked at first order ($S = 8, 2$; 3 and 12 of 24 contractions) and second order by enumeration ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^ex-ca-8-1|Example §CA.8.1]]).

^der-c6a-9-1

*Uses:* [[§C6a.3 The Time-Evolution Operator and Time Ordering#^def-c6a-3-1|Def. §C6a.3.1]], [[§C6a.2 The Interaction Picture#^thm-c6a-2-6|Theorem §C6a.2.6]], [[§C6a.7 Wick's Theorem#^thm-c6a-7-2|Theorem §C6a.7.2]], [[§C6a.6 Normal Ordering and Contractions#^thm-c6a-6-1|Theorem §C6a.6.1]], [[§C6a.7 Wick's Theorem#^thm-c6a-7-3|Theorem §C6a.7.3]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-5|Theorem §CA.8.5]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-8|Theorem §CA.8.8]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^lem-ca-8-2|Lemma §CA.8.2]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-2|Def. §CA.8.2]], [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-3|Def. §CA.8.3]], [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]], [[§27 Orbits#^prop-27-1|493 Prop. §27.1]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-2|Theorem §C2b.7.2]], [[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-2|Theorem §C6a.8.2]]

*Procedure:* [[P5 Symmetry Factor of a Diagram#^p5-1|P5, steps 1–4]]

![[ph-qft-ca-7-1.svg]]
*The orbit picture behind Step 5 ([[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-5|Theorem §CA.8.5]]). Left: one labelled diagram, a pairing of all half-edges (orange: leg $a$ of vertex $z_j$). Right: its diagram $D$; the map $\pi$ forgets the labels $j$ and $a$. The fiber $\pi^{-1}(D)$ is the orbit of the pairing under the relabelling group $G_n$, so $|\pi^{-1}(D)| = |G_n|/S$ by orbit–stabilizer, and dividing by $|G_n| = n!\,(4!)^n$ leaves $1/S$. (a) the tadpole, (b) the figure-eight, (c) the melon, (d)–(f) the sunset, the fish and the triangle of PHY 513, Problem Set 8, Problem 1(a); the stabilizers are the symmetries listed in [[§C6a.10 Symmetry Factors in Practice|§C6a.10]].*

> [!remark] Remark: Where the 4! goes
> Slide 17: "$\frac{1}{4!}$ largely cancels in combinatorics. It may not cancel entirely ⇒ multiply by $\frac1S$." If the four lines leaving the vertex each went to a different place, like $x$, $y$, $w$ and $u$, there would be no symmetry factor. In the tadpole two of the four legs go to $x$ and $y$, but the last two are joined to each other, and nothing distinguishes which end of their loop is which. Assign the four line-ends (to $x$, to $y$, loop end 1, loop end 2) to the legs $(a, b, c, d)$, a permutation of $(1, 2, 3, 4)$: $4! = 24$ assignments. Exchanging the two loop ends gives the same contraction,
>
> $$
> (a, b, c, d) \mapsto \{x, z_a\}\,\{y, z_b\}\,\{z_c, z_d\} \;\longleftarrow\; (a, b, d, c),
> $$
>
> so only $\frac{24}{2} = 12$ are different (rows (b) of [[§C6a.8 Feynman Diagrams for Correlation Functions#^der-c6a-8-1|Derivation §C6a.8.1]]), and $\frac{12}{4!} = \frac12$.
>
> *Source: PHY 513 Lecture 14, slide 17, and transcript · the user's PHY 513 notes, Ch. 14 §14.5 (paragraph "Where the 4! goes")*

^rem-c6a-9-1

The other theories of Problem Set 8 used in this chapter, whose vertices the next remark treats:

> [!model] Model §C6a.9.2: Cubic–Quartic Theory
> One real scalar field $\phi$ with
>
> $$
> \mathcal L = \tfrac12(\partial_\mu\phi)^2 - \tfrac12m^2\phi^2 - \frac{g}{3!}\phi^3 - \frac{\lambda}{4!}\phi^4 ,
> $$
>
> couplings of mass dimension $[g] = 1$, $[\lambda] = 0$ ([[§C6a.1 From Free to Interacting Fields#^thm-c6a-1-2|Theorem §C6a.1.2]]); vertices $-ig$ and $-i\lambda$ ([[§C6a.14 Feynman Rules for Polynomial Interactions#^thm-c6a-14-2|Theorem §C6a.14.2]]).
>
> *Assumptions:*
> 1. Those of [[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]], assumptions 2–5 (permanent interaction, gapped unique $|\Omega\rangle$, isolated one-particle states, free Fock space as the interaction-picture space).
> 2. $\lambda > 0$, so the potential $V = \phi^2\bigl(\frac{m^2}{2} + \frac{g}{6}\phi + \frac{\lambda}{24}\phi^2\bigr)$ is bounded below; its unique global minimum is $\phi = 0$ iff $g^2 < 3\lambda m^2$ (the bracket has no real zero; derived here, not from a source).
> 3. No symmetry $\phi \to -\phi$: correlators of an odd number of fields need not vanish (unlike [[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-5|Theorem §C6a.9.5]]).
> 4. $g$, $\lambda$ small; diagrams with $n_3$ cubic and $n_4$ quartic vertices are of order $g^{n_3}\lambda^{n_4}$, and $\lambda$ counts as $g^2/m^2$ (Problem Set 8, Problem 2).
>
> An instance of [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]].
>
> *Source: PHY 513, Problem Set 8, Problem 2 (statement: the Lagrangian, the vertices, "to think of λ as being of order g²/m²") · PS §4.1, p. 77 (a pure φ³ potential is unbounded below)*

^mod-c6a-9-2

> [!model] Model §C6a.9.3: The Complex Scalar with a Quartic Self-Interaction
> One complex scalar field $\phi$, with $\phi^\dagger$ an independent canonical field ([[§C2a.5 The Complex Scalar Field and Its Charge#^mod-c2a-5-1|Model §C2a.5.1]]):
>
> $$
> \mathcal L = \partial_\mu\phi^\dagger\,\partial^\mu\phi - m^2\phi^\dagger\phi - \frac{\lambda}{4}(\phi^\dagger\phi)^2 ;
> $$
>
> particles and antiparticles of the same mass $m$ ([[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-7|Theorem §C2a.5.7]]); vertex $-i\lambda$ with two $\phi$ and two $\phi^\dagger$ legs ([[§C6a.14 Feynman Rules for Polynomial Interactions#^thm-c6a-14-2|Theorem §C6a.14.2]]); lines oriented from $\phi^\dagger$ to $\phi$ ([[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-2|Theorem §C6a.8.2]], 3).
>
> *Assumptions:*
> 1. Those of [[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]], assumptions 2–5.
> 2. $\lambda > 0$, $m^2 > 0$: the potential $m^2\phi^\dagger\phi + \frac\lambda4(\phi^\dagger\phi)^2$ is bounded below with its minimum at $\phi = 0$.
> 3. $\mathcal L$ is invariant under $\phi \to e^{i\alpha}\phi$, so the charge of [[§C2a.5 The Complex Scalar Field and Its Charge#^thm-c2a-5-6|Theorem §C2a.5.6]] is conserved by the interaction.
> 4. $\lambda$ small.
>
> An instance of [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]].
>
> *Source: PHY 513, Problem Set 8, Problem 1(b) (statement: the Lagrangian (1), propagator, vertex $-i\lambda$, "the lines are oriented in the direction of the charge flow")*

^mod-c6a-9-3

> [!remark] Remark: The same proof for other vertices
> Nothing in [[§C6a.9 Position-Space Feynman Rules#^der-c6a-9-1|Derivation §C6a.9.1]] used the number 4 except as the number of legs per vertex, nor the reality of the field except through which pairs of fields have a nonzero contraction. In each case below the prefactor of the Dyson series is the inverse order of the relabelling group ([[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-4|Theorem §CA.9.4]], 1), so Steps 5–8 go through with $|G|$ in place of $n!\,(4!)^n$:
>
> $$
> \frac{1}{|G|}\sum_{\text{pairings}}(\cdots) = \sum_D\frac{1}{S(D)}(\cdots), \qquad S = \frac{|G|}{N_D} = |\operatorname{Stab}(P)| .
> $$
>
> - *Cubic vertex* $\frac{g}{3!}\phi^3$: three legs, $|G| = n!\,(3!)^n$, matching $\frac{1}{n!}\bigl(\frac{1}{3!}\bigr)^n$.
> - *Several vertex types*, $\frac{g}{3!}\phi^3 + \frac{\lambda}{4!}\phi^4$ with $n_3$ cubic and $n_4$ quartic vertices: the exponential gives $\frac{1}{(n_3 + n_4)!}\binom{n_3 + n_4}{n_3}\bigl(\frac{1}{3!}\bigr)^{n_3}\bigl(\frac{1}{4!}\bigr)^{n_4} = \frac{1}{n_3!\,n_4!}\bigl(\frac{1}{3!}\bigr)^{n_3}\bigl(\frac{1}{4!}\bigr)^{n_4}$, and vertices are permuted only within a type: $|G| = n_3!\,(3!)^{n_3}\,n_4!\,(4!)^{n_4}$.
> - *Complex scalar*, $\frac{\lambda}{4}(\hat\phi^\dagger\hat\phi)^2$: two $\hat\phi$ legs and two $\hat\phi^\dagger$ legs per vertex; only $\hat\phi$–$\hat\phi^\dagger$ pairs contract to a nonzero value ([[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-2|Theorem §C6a.8.2]], 3), so the pairings are restricted to those (the arrows), the leg group is $S_2\times S_2$, $|G| = n!\,(2!\,2!)^n$, matching $\frac{1}{n!}\bigl(\frac14\bigr)^n$; a symmetry preserves every arrow ([[§C6a.10 Symmetry Factors in Practice#^thm-c6a-10-2|Theorem §C6a.10.2]]).
>
> "In every case … the inverse prefactor is $|G|$, diagrams are orbits, and $S = |G|/N = |\operatorname{Stab}(P)|$."
>
> The rules that follow, for any polynomial interaction of real and complex scalars (one line per field type, vertex factor $-ig_t\prod_km_{t,k}!$, $\frac1S$), are stated and derived in [[§C6a.14 Feynman Rules for Polynomial Interactions|§C6a.14]] ([[§C6a.14 Feynman Rules for Polynomial Interactions#^thm-c6a-14-4|Theorem §C6a.14.4]]).
>
> *Source: the user's note "Symmetry Factors and the Orbit–Stabilizer Theorem" (Oct 2026), §8, Remark "The same proof for other vertices" · PHY 513, Problem Set 8, Problems 1(b) and 2(c)*

^rem-c6a-9-2


## The rules

> [!theorem] Theorem §C6a.9.4: Feynman Rules for Correlation Functions in Position Space
> In $\phi^4$ theory the numerator of the master formula with external points $x_1, \dots, x_{n_{\rm ext}}$ ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-7|Theorem §C6a.5.7]]) is, as a formal power series in $\lambda$,
>
> $$
> \langle0|T\Bigl\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_{n_{\rm ext}})\exp\Bigl[-i\int_{-T}^Tdt\,\hat H_I(t)\Bigr]\Bigr\}|0\rangle = \text{sum of all diagrams with } n_{\rm ext} \text{ external points and any number of vertices},
> $$
>
> each diagram ([[§C6a.8 Feynman Diagrams for Correlation Functions#^def-c6a-8-1|Def. §C6a.8.1]]; external points, [[§C6a.8 Feynman Diagrams for Correlation Functions#^def-c6a-8-2|Def. §C6a.8.2]]; vertices, [[§C6a.8 Feynman Diagrams for Correlation Functions#^def-c6a-8-3|Def. §C6a.8.3]]) being the product of:
>
> | element | factor |
> |---|---|
> | line (propagator) from $x$ to $y$ | $D_F(x - y)$ |
> | vertex at $z$ (four lines end) | $-i\lambda\int d^4z$ |
> | external point $x$ (one line ends) | $1$ |
> | the whole diagram | $1/S$, the symmetry factor ([[§C6a.9 Position-Space Feynman Rules#^def-c6a-9-1\|Def. §C6a.9.1]]) |
>
> A line may join any two points, external or internal, including a point to itself.
>
> *Model:* [[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]]; *applies:* as in the opening: all orders, as a formal power series; the numerator only; each line is the free-field, free-vacuum $D_F$ ([[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-2|Theorem §C2b.7.2]]).
>
> *Source: PHY 513 Lecture 14, slide 16 ("all diagrams with two external points and any number of internal points where four lines end") · the user's PHY 513 notes, Ch. 14 §14.4 (Principle "Feynman rules for correlation functions, position space"; a principle there, derived here) · PS §4.4, p. 94, rules 1–4 · Yu §7.3, eq. (7.120)*

^thm-c6a-9-4

> [!derivation]- Derivation
> **Step 1** (expand). By [[§C6a.3 The Time-Evolution Operator and Time Ordering#^def-c6a-3-1|Def. §C6a.3.1]] and Step 1 of [[§C6a.9 Position-Space Feynman Rules#^der-c6a-9-1|Derivation §C6a.9.1]],
>
> $$
> \langle0|T\Bigl\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_{n_{\rm ext}})\,e^{-i\int_{-T}^Tdt\,\hat H_I}\Bigr\}|0\rangle = \sum_{n\ge0}\frac{1}{n!}\Bigl(\frac{-i\lambda}{4!}\Bigr)^n\int d^4z_1\cdots d^4z_n\,\langle0|T\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_{n_{\rm ext}})\,\hat\phi_I(z_1)^4\cdots\hat\phi_I(z_n)^4\}|0\rangle .
> $$
>
> **Step 2** (each order). By [[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-1|Theorem §C6a.9.1]] the order-$n$ term is a sum over the diagrams $D$ with $n$ vertices, and each term splits into the factors of the table:
>
> $$
> \frac{(-i\lambda)^n}{S(D)}\int d^4z_1\cdots d^4z_n\prod_{\text{lines of }D}D_F = \frac{1}{S(D)}\;\underbrace{\prod_{v=1}^n\Bigl(-i\lambda\int d^4z_v\Bigr)}_{\text{vertices}}\;\underbrace{\prod_{\text{lines }\{a,b\}}D_F(a - b)}_{\text{lines}}\;\underbrace{\prod_{i=1}^{n_{\rm ext}}1}_{\text{external points}} ,
> $$
>
> the external points carrying no factor because they are not integrated. For $n = 0$ (no vertices) Steps 2–4 of [[§C6a.9 Position-Space Feynman Rules#^der-c6a-9-1|Derivation §C6a.9.1]] give $\langle0|T\{\hat\phi_I(x_1)\cdots\hat\phi_I(x_{n_{\rm ext}})\}|0\rangle = \sum_{P\in\mathcal P(E)}\prod_{\{x_i,x_j\}\in P}D_F(x_i - x_j)$ ([[§C6a.7 Wick's Theorem#^thm-c6a-7-3|Theorem §C6a.7.3]]), and $G_0 = \{e\}$, so every diagram has $S = 1$.
>
> **Step 3** (sum). The number of vertices is part of the diagram, so summing Step 2 over $n \ge 0$ lists each diagram once:
>
> $$
> \sum_{n\ge0}\;\sum_{D:\,n\text{ vertices}}\frac{1}{S(D)}\prod_v\Bigl(-i\lambda\int d^4z_v\Bigr)\prod_{\text{lines}}D_F = \sum_{\text{all }D}(\text{value of }D) .
> $$
>
> **What the derivation shows.**
> - The rules are a theorem about the Dyson series and Wick's theorem; the only convention in them is the $\frac{1}{4!}$ of the Lagrangian.
> - As $T \to \infty(1 - i\varepsilon)$ the time integrals of the vertices run along a tilted line; that this is consistent with the rules is [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-1|Theorem §C6a.12.1]].

^der-c6a-9-4

*Uses:* [[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-1|Theorem §C6a.9.1]], [[§C6a.7 Wick's Theorem#^thm-c6a-7-3|Theorem §C6a.7.3]]

> [!remark] Remark: What the rules say
> The slides' reading of the vertex: "$-i\lambda$ = amplitude for absorption/emission", "$\int d^4z$ superposition of interaction location" (slide 16). Between interactions "propagation is free". PS: "This is just the *superposition* principle of quantum mechanics: When a process can happen in alternative ways, we *add* the amplitudes for each possible way. To compute each individual amplitude, the Feynman rules tell us to *multiply* the amplitudes (propagators and vertex factors) for each independent part of the process" (p. 94).
>
> *Source: PHY 513 Lecture 14, slide 16, and transcript · PS §4.4, p. 94*

^rem-c6a-9-3

> [!theorem] Theorem §C6a.9.5: Correlation Functions of an Odd Number of Fields Vanish in φ⁴ Theory
> For $n_{\rm ext}$ odd, the numerator $\mathcal N_E$ vanishes at every order in $\lambda$, and so does $\langle\Omega|T\{\hat\phi_H(x_1)\cdots\hat\phi_H(x_{n_{\rm ext}})\}|\Omega\rangle$.
>
> *Model:* [[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]]; *applies:* as in the opening; every order in $\lambda$, numerator and $\langle\Omega|\cdots|\Omega\rangle$; it uses $\phi \to -\phi$, so it fails with a $\phi^3$ term.
>
> *Source: PS §4.4, p. 99 ("in $\phi^4$ theory, all correlation functions of an odd number of fields vanish") · proof written out here, both of PS's arguments*

^thm-c6a-9-5

> [!derivation]- Derivation
> **Step 1** (Wick). At order $n$ the free vacuum value has $N = n_{\rm ext} + 4n$ fields, an odd number for $n_{\rm ext}$ odd. Every term of Wick's theorem ([[§C6a.7 Wick's Theorem#^thm-c6a-7-2|Theorem §C6a.7.2]]) with $k$ contracted pairs, each a factor $D_{hh'} = D_F(\mathrm{pt}(h) - \mathrm{pt}(h'))$, leaves $N - 2k \ge 1$ fields in the colons, so
>
> $$
> \langle0|T\Bigl\{\prod_{h\in X_{E,n}}\hat\phi_h\Bigr\}|0\rangle = \sum_{k=0}^{(N-1)/2}\;\sum_{k\text{ pairs}}D_{h_1h_2}\cdots D_{h_{2k-1}h_{2k}}\;\underbrace{\langle0|:\!\textstyle\prod_{\text{rest}}\hat\phi_h\!:|0\rangle}_{=\,0,\ N - 2k\,\ge\,1\text{ fields}} = 0
> $$
>
> ([[§C6a.6 Normal Ordering and Contractions#^thm-c6a-6-1|Theorem §C6a.6.1]], 2; [[§C6a.7 Wick's Theorem#^thm-c6a-7-3|Theorem §C6a.7.3]]: no pairing of an odd set). For example, $n_{\rm ext} = 1$, $n = 1$: $T\{\hat\phi_x\hat\phi_{z_1}\cdots\hat\phi_{z_4}\}$ has terms $:\!\hat\phi_x\hat\phi_{z_1}\cdots\hat\phi_{z_4}\!:$, $D_F(x - z_1):\!\hat\phi_{z_2}\hat\phi_{z_3}\hat\phi_{z_4}\!:$, $D_F(x - z_1)\,D_F(z_2 - z_3):\!\hat\phi_{z_4}\!:$, …, each with at least one field in the colons.
>
> **Step 2** (the same with diagrams). Count line-ends: every line has two, and there is one at each external point and four at each vertex:
>
> $$
> 2\cdot\#\text{lines} = n_{\rm ext}\cdot1 + n\cdot4 .
> $$
>
> The left side is even and the right side is odd for $n_{\rm ext}$ odd, so no diagram exists.
>
> **Step 3** (the correlator). By [[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-7|Theorem §C6a.5.7]], with $\mathcal N_E = \sum_n\lambda^n\cdot0 = 0$ and $\mathcal N_\varnothing = 1 + c_1\lambda + c_2\lambda^2 + \cdots$, invertible as a power series, $\mathcal N_\varnothing^{-1} = 1 - c_1\lambda + (c_1^2 - c_2)\lambda^2 + \cdots$,
>
> $$
> \langle\Omega|T\{\hat\phi_H(x_1)\cdots\hat\phi_H(x_{n_{\rm ext}})\}|\Omega\rangle = \mathcal N_E\,\mathcal N_\varnothing^{-1} = 0 .
> $$
>
> **What the derivation shows.**
> - The interaction has an even number of fields, a reflection of the symmetry $\phi \to -\phi$ of $\phi^4$ theory ([[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]]).

^der-c6a-9-5

*Uses:* [[§C6a.7 Wick's Theorem#^thm-c6a-7-3|Theorem §C6a.7.3]], [[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-7|Theorem §C6a.5.7]]

> [!remark] Remark: Yu's route
> Yu reaches the same vertex factor from the other end. In §7.3 he expands the $S$-operator, $iT^{(n)} = \frac{1}{n!}\bigl(\frac{-i\lambda}{4!}\bigr)^n\int d^4x_1\cdots d^4x_n\,T[\phi^4(x_1)\cdots\phi^4(x_n)]$ (eq. (7.114)), which is the numerator of the master formula without external fields, and contracts it with initial and final particle states instead of fixed points. For $\phi\phi \to \phi\phi$ at first order the four external particles can be attached to the four legs in $4!$ ways, which cancels the $\frac{1}{4!}$ (eq. (7.119)), and he reads off the position-space vertex $-i\lambda\int d^4x$ (eq. (7.120)). His external lines are factors $1$ for scalar particles in momentum states, where the course has external points with $D_F$ to them; the two are related by the LSZ formula (QFT C10, planned).
>
> *Source: Yu §7.3, pp. 291–292*

^rem-c6a-9-4

> [!abstract]- Mathematical background
> Proved in CA; each line says what the physics above relies on.
>
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-2|Def. §CA.8.2]] — a contraction of the fields at the external points and of the four factors $\hat\phi_I(z_v)$ at each vertex is a pairing of half-edges.
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-3|Def. §CA.8.3]] — relabelling vertices and legs is a group.
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^lem-ca-8-3|Lemma §CA.8.3]] — which acts on the contractions.
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-4|Def. §CA.8.4]] — a diagram is an orbit, its automorphisms are the stabilizer, and $S$ is the stabilizer's order.
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^def-ca-8-5|Def. §CA.8.5]] — the same notions in graph language: two contractions give the same Feynman diagram when their graphs are isomorphic.
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-4|Theorem §CA.8.4]] — and the isomorphisms are exactly the relabellings, so diagrams are orbits and graph automorphisms are stabilizers.
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-5|Theorem §CA.8.5]] — orbit–stabilizer counts the contractions of one diagram.
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^thm-ca-8-8|Theorem §CA.8.8]] — and a diagram is its drawing.
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^lem-ca-8-2|Lemma §CA.8.2]] — a permutation of the half-edges acts on pairings block by block: the blocks of $g\cdot P$ are the images of the blocks of $P$, which makes the integral $I(P)$ constant on orbits (Derivation §C6a.9.1, Step 5).
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]] — renaming the integration variables $z_v \to z_{\sigma(v)}$ does not change the integral (Derivation §C6a.9.1, Step 5).
> - [[§CA.8 Pairings, Diagrams and Symmetry Factors#^ex-ca-8-1|Example §CA.8.1]] — the symmetry factors of first and second order by enumeration, the check of the coefficient $\frac1S$.
> - [[§CA.9 Splitting Pairings and the Exponential Formula#^thm-ca-9-4|Theorem §CA.9.4]] — part 1, the order of the relabelling group for vertices of other valences and kinds of legs: the prefactor of the Dyson series is $1/|G|$ in each theory of Remark: The same proof for other vertices.
> - [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-4|Theorem §CA.1.4]] — the $\frac{1}{n!}$ of the Dyson series is the volume of the ordered simplex; it is the factor the $n!$ relabellings of the vertices cancel (Connections).

> [!remark]- Connections
> - The rules turn a time-ordered expectation value into integrals over spacetime of products of Green's functions of the Klein–Gordon operator, the same structure as the iterated Born series of scattering theory, with $D_F$ for the free Green's function — [[§C10.1 The Lippmann–Schwinger Equation and the Born Approximation|QM §C10.1]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-5|Theorem §C2b.7.5]].
> - The $\frac{1}{n!}$ cancelled here is the volume of the ordered simplex of the Dyson series; the time ordering that produced it is now invisible, absorbed into the $D_F$'s — [[§CA.1 Exchanging Limits, Derivatives and Integrals#^thm-ca-1-4|Theorem §CA.1.4]], [[§C6a.3 The Time-Evolution Operator and Time Ordering#^thm-c6a-3-6|Theorem §C6a.3.6]].
> - The vanishing of odd correlators is the diagrammatic face of the $\mathbb Z_2$ symmetry $\phi \to -\phi$ of the Lagrangian, the symmetry that singles out $\phi^4$ among the renormalizable self-interactions — [[§C1b.3 Mass Dimension, Locality and Power Counting|§C1b.3]].
> - The same rules, with other lines and vertices, are QED; the slides say "In QED the symmetry factor is always S = 1", which holds for diagrams with external points (QED vacuum bubbles can have $S = 2$) — [[§C6a.10 Symmetry Factors in Practice#^cau-c6a-10-2|§C6a.10, Caution: "In QED the symmetry factor is always S = 1" holds for diagrams with external points]]; Yukawa theory: [[§C6d.4 First Order#^thm-c6d-4-7|§C6d.4, Theorem §C6d.4.7]]; QED: [[§C8a.4 Feynman Rules for QED#^thm-c8a-4-4|§C8a.4, Theorem §C8a.4.4]], item 3.
> - The same rules read off the generating functional of the path integral: the propagator from the Gaussian in the source, the vertex from $-\frac{i\lambda}{4!}\int d^4z\,\delta^4/\delta J(z)^4$, the external line from $-i\,\delta/\delta J$ — [[§C11.7 Feynman Rules from the Path Integral#^thm-c11-7-4|Theorem §C11.7.4]], [[§C11.7 Feynman Rules from the Path Integral#^ex-c11-7-1|Example §C11.7.1]].
