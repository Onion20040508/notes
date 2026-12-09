---
type: section
subject: "[[Quantum Field Theory]]"
level: C
chapter: C6a
section: C6a.11
conventions: "[[Larsen PHY 513]]"
tags: [quantum-field-theory, level-c]
---
← [[§C6a.10 Symmetry Factors in Practice]] · ↑ [[· C6a Interactions and Correlation Functions]] · [[§C6a.12 The iε Limit and Vacuum Bubbles]] →

*Sources: the user's PHY 513 notes, Ch. 14 §14.6 (Derivation "From position space to momentum space", Principle "Feynman rules in momentum space", paragraph "The momentum-space two-point function") · PHY 513 Lecture 14 (Larsen, 26 Oct 2026), Part B, slides 19–20, slide 25 (bottom), and transcript · Peskin & Schroeder, An Introduction to Quantum Field Theory, §4.4, pp. 94–95, eqs. (4.46)–(4.47) · Yu Zhao-Huan, 量子场论讲义, §7.2, pp. 287–288 (rules 8, 10, 11 of the momentum-space rules of Yukawa theory); §7.3, p. 296 (the $\phi^4$ vertex); §10.5.1, eqs. (10.198)–(10.203).*

The position-space rules ([[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-4|Theorem §C6a.9.4]]) leave an integral $\int d^4z$ at every vertex. Writing every propagator in its four-momentum form ([[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]]; slide 19, PS eq. (4.46))
$$
D_F(x - y) = \int\frac{d^4p}{(2\pi)^4}\,\frac{i}{p^2 - m^2 + i\varepsilon}\,e^{-ip\cdot(x-y)}
$$
and thinking of its two plane waves as belonging to the two ends of the line, the vertex integrals can be done: each produces a delta function of the momenta that meet there, momentum conservation. What is left is a product of propagators $i/(p^2 - m^2 + i\varepsilon)$ and vertex factors $-i\lambda$, with an integral over each momentum that conservation does not fix. Yu states momentum-space rules in §7.2 for $T$-matrix elements of Yukawa theory (external lines are factors $1$, $u$, $v$ instead of $e^{-ip\cdot x}$, and the amplitude $i\mathcal M$ is separated from an overall $(2\pi)^4\delta^4(p_i - p_f)$), adds the $\phi^4$ vertex on p. 296, and obtains the correlation-function version by Fourier transforming $G^{(n)}$ in §10.5.1 (eqs. (10.198)–(10.203)).

**Setup** ([[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]], an instance of [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]): as in [[§C6a.8 Feynman Diagrams for Correlation Functions|§C6a.8]], the expansion in $\lambda$ of the numerator of the master formula ([[§C6a.5 The Interacting Vacuum and the Two-Point Function#^thm-c6a-5-6|Theorem §C6a.5.6]]), free-vacuum values $\langle0|T\{\cdots\}|0\rangle$; the correlator in $|\Omega\rangle$ is numerator over denominator ([[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-5|Theorem §C6a.12.5]]); identities hold order by order, as formal power series.

*Conventions* ([[Larsen PHY 513]]): $\tilde D_F(p) = \frac{i}{p^2 - m^2 + i\varepsilon}$; a momentum $p$ assigned to a line from $a$ to $b$ means the factor $e^{-ip\cdot a}$ at $a$ and $e^{+ip\cdot b}$ at $b$ ("$p$ flows from $a$ to $b$"); a momentum flowing *into* a point $z$ carries $e^{+ip\cdot z}$ there.

Three Fourier tricks do the work, each proved in [[§CA.4 Fourier Transforms and Fourier Tricks|§CA.4]] and listed at the end. The plane waves meeting at a vertex integrate to a delta function, as tempered distributions in $p$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]):

$$
\int d^4z\,e^{ip\cdot z} = (2\pi)^4\delta^4(p) .
$$

Doing the space(time) integral before the momentum integrals is an exchange of integrals, justified for wave packets and, for the propagators here, after smearing the external points ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-7|Theorem §CA.4.7]]); and momenta are relabelled and their directions reversed freely, $\int d^4p\,F(p) = \int d^4p\,F(-p)$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]]).

## Correlation functions in momentum space

> [!definition] Definition §C6a.11.1: Correlation Functions in Momentum Space
> The **momentum-space $n$-point function** is the Fourier transform ([[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]]) of $G^{(n)}(x_1, \dots, x_n)$ in every point,
>
> $$
> \tilde G^{(n)}(p_1, \dots, p_n) = \int d^4x_1\cdots d^4x_n\;e^{i(p_1\cdot x_1 + \cdots + p_n\cdot x_n)}\,G^{(n)}(x_1, \dots, x_n) ,
> $$
>
> with $p_i$ the momentum flowing into the diagram at $x_i$ (it cancels the factor $e^{-ip_i\cdot x_i}$ of [[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-2|Theorem §C6a.11.2]]). For $n = 2$, translation invariance lets one point sit at $0$:
>
> $$
> \tilde G^{(2)}(p) = \int d^4x\;e^{ip\cdot x}\,G^{(2)}(x, 0) ,
> $$
>
> and for the free field in the free vacuum this is the propagator in momentum space, $\tilde G^{(2)}_0(p) = \int d^4\xi\,e^{ip\cdot\xi}D_F(\xi) = \tilde D_F(p) = \dfrac{i}{p^2 - m^2 + i\varepsilon}$ ([[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]], inverted by [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]]).
>
> *Model:* [[§C6a.0 Setups and Observables#^mod-c6a-0-3|Model §C6a.0.3]]; *applies:* $G^{(n)}$ is the free-vacuum value $\langle0|T\{\cdots\}|0\rangle$ term by term in the expansion of the numerator, or the full $\langle\Omega|T\{\hat\phi_H\cdots\}|\Omega\rangle$; a tempered distribution, transformed in $\mathcal S'$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]]).
>
> *Source: Yu §10.5.1, p. 468, eq. (10.199) ($\tilde G^{(2)}(p) \equiv \int d^4x_1\,e^{ip\cdot x_1}G^{(2)}(x_1, 0)$), eq. (10.200) (its free part $\tilde D_F(p)$), p. 469, the box after eq. (10.203) ("the Fourier transform of a multi-point correlation function corresponds to the Feynman diagrams in momentum space") · PHY 513 Lecture 14, slide 25 (bottom), the momentum-space two-point function*

^def-c6a-11-1

## Momentum conservation at the vertices

> [!theorem] Theorem §C6a.11.1: Momentum Is Conserved at Every Vertex
> Take a vertex $z$ of a position-space diagram ([[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-4|Theorem §C6a.9.4]]) at which four lines end, coming from the points $a_1, \dots, a_4$.
> 1. *Where the plane waves come from.* Each line is the free two-point function, written by its momentum-space form $\tilde D_F$ ([[§C6a.11 Feynman Rules in Momentum Space#^def-c6a-11-1|Def. §C6a.11.1]]), with $p_j$ the momentum flowing from $a_j$ into $z$:
>
> $$
> D_F(a_j - z) = \int\frac{d^4p_j}{(2\pi)^4}\,\frac{i}{p_j^2 - m^2 + i\varepsilon}\,e^{-ip_j\cdot a_j}\,e^{+ip_j\cdot z}  .
> $$
>
>    So the $z$-dependence of $\prod_{j=1}^4D_F(a_j - z)$ is $e^{i(p_1 + p_2 + p_3 + p_4)\cdot z}$.
>
> 2. *The vertex integral.* By [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]], an identity of tempered distributions in the momenta,
>
> $$
> \int d^4z\;e^{i(p_1 + p_2 + p_3 + p_4)\cdot z} = (2\pi)^4\,\delta^4(p_1 + p_2 + p_3 + p_4), \qquad \int d^4z\prod_{j=1}^4D_F(a_j - z) = \int\prod_{j=1}^4\frac{d^4p_j}{(2\pi)^4}\frac{i\,e^{-ip_j\cdot a_j}}{p_j^2 - m^2 + i\varepsilon}\;(2\pi)^4\delta^4(p_1 + \dots + p_4) .
> $$
>
>    The four-momentum flowing into every vertex is zero.
> 3. A loop, a line from $z$ back to $z$, contributes $e^{+ik\cdot z}e^{-ik\cdot z} = 1$ and no momentum.
>
> *Model:* [[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]]; *applies:* as in the opening; any vertex without derivatives; an identity of distributions, every order.
>
> *Source: PHY 513 Lecture 14, slide 19 · the user's PHY 513 notes, Ch. 14 §14.6 (Derivation "From position space to momentum space") · PS §4.4, eq. (4.47) (with $p_4$ drawn leaving: $(2\pi)^4\delta^{(4)}(p_1 + p_2 + p_3 - p_4)$)*

^thm-c6a-11-1

> [!derivation]- Derivation
> **Step 1** (each line in Fourier form). By [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]] (the momentum-space two-point function $\tilde D_F$ of [[§C6a.11 Feynman Rules in Momentum Space#^def-c6a-11-1|Def. §C6a.11.1]]), $D_F(a - b) = \int\frac{d^4p}{(2\pi)^4}\tilde D_F(p)\,e^{-ip\cdot a}e^{+ip\cdot b}$. For the four lines at $z$, with momenta oriented into $z$ and $a_j$ the other endpoint,
>
> $$
> D_F(a_j - z) = \int\frac{d^4p_j}{(2\pi)^4}\,\tilde D_F(p_j)\,e^{-ip_j\cdot a_j}\,e^{+ip_j\cdot z}, \qquad j = 1, \dots, 4 .
> $$
>
> For a loop at $z$ the two plane waves sit at the same point:
>
> $$
> D_F(z - z) = \int\frac{d^4k}{(2\pi)^4}\,\tilde D_F(k)\,e^{-ik\cdot z}e^{+ik\cdot z} = \int\frac{d^4k}{(2\pi)^4}\,\tilde D_F(k) ,
> $$
>
> independent of $z$.
>
> **Step 2** (collect the $z$-dependence). Multiplying the four lines,
>
> $$
> \prod_{j=1}^4D_F(a_j - z) = \int\prod_{j=1}^4\frac{d^4p_j}{(2\pi)^4}\,\tilde D_F(p_j)\,e^{-ip_j\cdot a_j}\;\cdot\;e^{i(p_1 + p_2 + p_3 + p_4)\cdot z} .
> $$
>
> If the vertex has a loop, two of the four lines are replaced by it:
>
> $$
> D_F(a_1 - z)\,D_F(a_2 - z)\,D_F(z - z) = \int\frac{d^4p_1}{(2\pi)^4}\frac{d^4p_2}{(2\pi)^4}\frac{d^4k}{(2\pi)^4}\,\tilde D_F(p_1)\tilde D_F(p_2)\tilde D_F(k)\,e^{-ip_1\cdot a_1}e^{-ip_2\cdot a_2}\;\cdot\;e^{i(p_1 + p_2)\cdot z} .
> $$
>
> **Step 3** (exchange and integrate). Doing the $z$-integral first, before the momentum integrals (the physicists' route of [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-7|Theorem §CA.4.7]], valid after smearing the external points), [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]] gives
>
> $$
> \int d^4z\prod_{j=1}^4D_F(a_j - z) = \int\prod_{j=1}^4\frac{d^4p_j}{(2\pi)^4}\,\tilde D_F(p_j)\,e^{-ip_j\cdot a_j}\;\int d^4z\,e^{i(p_1 + \dots + p_4)\cdot z} = \int\prod_{j=1}^4\frac{d^4p_j}{(2\pi)^4}\,\tilde D_F(p_j)\,e^{-ip_j\cdot a_j}\;(2\pi)^4\delta^4(p_1 + \dots + p_4) .
> $$
>
> ⚑ By-product: the factor is $(2\pi)^4\delta^4$, not $\delta^4$; the $(2\pi)^4$ cancels one $\frac{1}{(2\pi)^4}$ of a momentum integral when the delta is used,
>
> $$
> \int\frac{d^4p_4}{(2\pi)^4}\,(2\pi)^4\delta^4(p_1 + p_2 + p_3 + p_4)\,F(p_4) = F(-p_1 - p_2 - p_3),
> $$
>
> which is why every remaining momentum integral carries $\frac{d^4p}{(2\pi)^4}$.
>
> ⚑ By-product: $\int d^4z$ over all of $\mathbb R^4$ assumes the vertex time runs over the real axis. In the master formula it runs from $-T(1 - i\varepsilon)$ to $T(1 - i\varepsilon)$ → [[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-1|Theorem §C6a.12.1]].
>
> **What the derivation shows.**
> - Translation invariance of the vertex integral is momentum conservation; the delta functions do the vertex integrals once and for all.

^der-c6a-11-1

*Uses:* [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-7|Theorem §CA.4.7]]

> [!theorem] Theorem §C6a.11.2: Feynman Rules for Correlation Functions in Momentum Space
> Each diagram of [[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-4|Theorem §C6a.9.4]] equals the following expression:
>
> | element | factor |
> |---|---|
> | line (propagator) with momentum $p$ | $\dfrac{i}{p^2 - m^2 + i\varepsilon}$ |
> | vertex (four lines end) | $-i\lambda$ |
> | external point $x$, momentum $p$ entering the diagram at $x$ | $e^{-ip\cdot x}$ |
>
> 1. momentum is conserved at each vertex; the direction assigned to an internal momentum is arbitrary ([[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-2|Theorem §C6a.8.2]], 1);
> 2. every momentum not fixed by conservation is integrated with $\int\frac{d^4p}{(2\pi)^4}$: one per independent loop, plus, for a correlation function with external points, the momenta of the external lines not fixed by the others;
> 3. the result is divided by the symmetry factor $S$ ([[§C6a.9 Position-Space Feynman Rules#^def-c6a-9-1|Def. §C6a.9.1]]).
>
> If the external points are Fourier transformed as well ([[§C6a.11 Feynman Rules in Momentum Space#^def-c6a-11-1|Def. §C6a.11.1]]), the factors $e^{-ip\cdot x}$ disappear: $\tilde G^{(n)}(p_1, \dots, p_n)$ is the sum of the diagrams with every external line a factor $\tilde D_F(p_i)$, every momentum fixed or integrated as above, and one overall $(2\pi)^4\delta^4$ of the momenta entering each connected component (Step 8; Yu's box on p. 469).
>
> *Model:* [[§C6a.1 From Free to Interacting Fields#^mod-c6a-1-1|Model §C6a.1.1]]; *applies:* as in the opening; each line is the free-field, free-vacuum $\tilde D_F$ ([[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-10|Theorem §C2b.7.10]]).
>
> *Source: PHY 513 Lecture 14, slide 20 · the user's PHY 513 notes, Ch. 14 §14.6 (Principle "Feynman rules in momentum space") · PS §4.4, p. 95, rules 1–6 · Yu §7.2, rules 8, 10, 11 (pp. 287–288), §7.3, p. 296 (vertex $-i\lambda$, divide by $S$); §10.5.1, box after eq. (10.203) ("the Fourier transform of a multi-point correlation function corresponds to the Feynman diagrams in momentum space")*

^thm-c6a-11-2

> [!derivation]- Derivation
> **Step 1** (the diagram in position space). Take a diagram with $V$ vertices $z_1, \dots, z_V$, $I$ internal lines (between vertices, loops included) and $n_{\rm ext}$ external points. Orient each line $\ell$, from $a_\ell$ to $b_\ell$. By [[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-4|Theorem §C6a.9.4]] its value is
>
> $$
> \frac1S\prod_{v=1}^V\Bigl(-i\lambda\int d^4z_v\Bigr)\prod_\ell D_F(a_\ell - b_\ell) .
> $$
>
> **Step 2** (Fourier form of every line). Insert $D_F(a_\ell - b_\ell) = \int\frac{d^4p_\ell}{(2\pi)^4}\tilde D_F(p_\ell)\,e^{-ip_\ell\cdot a_\ell}e^{+ip_\ell\cdot b_\ell}$ (Step 1 of [[§C6a.11 Feynman Rules in Momentum Space#^der-c6a-11-1|Derivation §C6a.11.1]]). The orientation does not matter: with $p \to -p$ ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]], 1) and $\tilde D_F(-p) = \tilde D_F(p)$ (it depends on $p^2$ only; [[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-2|Theorem §C6a.8.2]], 1),
>
> $$
> D_F(b - a) = \int\frac{d^4p}{(2\pi)^4}\tilde D_F(p)\,e^{-ip\cdot b}e^{+ip\cdot a} = \int\frac{d^4p}{(2\pi)^4}\tilde D_F(-p)\,e^{+ip\cdot b}e^{-ip\cdot a} = D_F(a - b) .
> $$
>
> This is rule 1's second sentence.
>
> **Step 3** (vertices). Collect the plane waves at each vertex. With $P_v = \sum_{\ell\text{ ending at }v}p_\ell - \sum_{\ell\text{ starting at }v}p_\ell$ the momentum flowing into $z_v$ (a loop at $v$ contributes $p_\ell - p_\ell = 0$),
>
> $$
> \frac1S\int\prod_\ell\frac{d^4p_\ell}{(2\pi)^4}\tilde D_F(p_\ell)\;\prod_{\text{ext. ends}}e^{\mp ip_\ell\cdot x}\;\prod_{v=1}^V\Bigl[(-i\lambda)\int d^4z_v\,e^{iP_v\cdot z_v}\Bigr] = \frac1S\int\prod_\ell\frac{d^4p_\ell}{(2\pi)^4}\tilde D_F(p_\ell)\;\prod_{\text{ext. ends}}e^{\mp ip_\ell\cdot x}\;\prod_{v=1}^V\Bigl[(-i\lambda)\,(2\pi)^4\delta^4(P_v)\Bigr]
> $$
>
> ([[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-1|Theorem §C6a.11.1]]): of the vertex factor $-i\lambda\int d^4z$ there remains $-i\lambda$, with conservation $P_v = 0$.
>
> **Step 4** (lines). Each line leaves $\frac{d^4p_\ell}{(2\pi)^4}\tilde D_F(p_\ell)$: the propagator rule.
>
> **Step 5** (external points). A line ending at the external point $x$ leaves its plane wave there; oriented from $x$ into the diagram it is $e^{-ip\cdot x}$: "the wave function factor for a real particle" (slide 19).
>
> **Step 6** (use the deltas). Each delta does one momentum integral, its $(2\pi)^4$ cancelling that integral's $(2\pi)^{-4}$ (⚑ of [[§C6a.11 Feynman Rules in Momentum Space#^der-c6a-11-1|Derivation §C6a.11.1]]). In a connected piece with at least one external point and at least one vertex the $V$ deltas of its vertices are independent (order the vertices along a spanning tree from an external point; each new vertex fixes the momentum of the tree line leading to it), so of its $I + n_{\rm ext}$ momentum integrals
>
> $$
> (I + n_{\rm ext}) - V
> $$
>
> remain. (A single line from $x$ to $y$ has one momentum and no delta.)
>
> ⚑ By-product: a connected graph with $N$ nodes and $M$ edges has $M - N + 1$ independent cycles. Here $N = V + n_{\rm ext}$ and $M = I + n_{\rm ext}$, so
>
> $$
> L = (I + n_{\rm ext}) - (V + n_{\rm ext}) + 1 = I - V + 1, \qquad (I + n_{\rm ext}) - V = L + n_{\rm ext} - 1 :
> $$
>
> one integral per loop and the external momenta but one, fixed by overall conservation. For the tadpole ($V = 1$, $I = 1$, $n_{\rm ext} = 2$): $L = 1$, two integrals ([[§C6a.11 Feynman Rules in Momentum Space#^ex-c6a-11-1|Example §C6a.11.1]]). Written here (the counting is not on the slides; PS p. 95 "integrate over each undetermined momentum"); for any valences, several pieces and the count of internal lines from the legs, with the spanning-tree proof of $M - N + 1$: [[§C6a.14 Feynman Rules for Polynomial Interactions#^thm-c6a-14-3|Theorem §C6a.14.3]].
>
> **Step 7** ($S$). The coefficient $1/S$ of [[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-1|Theorem §C6a.9.1]] is a number and is unchanged.
>
> **Step 8** (Fourier transform in the external points). For a factor $\int\frac{d^4p}{(2\pi)^4}e^{-ip\cdot x}F(p)$, by [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]],
>
> $$
> \int d^4x\,e^{iq\cdot x}\int\frac{d^4p}{(2\pi)^4}\,e^{-ip\cdot x}F(p) = \int\frac{d^4p}{(2\pi)^4}\,(2\pi)^4\delta^4(q - p)\,F(p) = F(q) :
> $$
>
> the external momentum becomes the transform variable and its integral and plane wave disappear, leaving the overall delta of conservation (Yu eqs. (10.199)–(10.203)).
>
> **What the derivation shows.**
> - The momentum-space rules are the position-space rules with the vertex integrals done; nothing new is assumed.
> - Loop momenta are not fixed by conservation, and their integrals are where the divergences live ([[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-3|Theorem §C6a.11.3]], below).

^der-c6a-11-2

*Uses:* [[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-4|Theorem §C6a.9.4]], [[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-1|Theorem §C6a.11.1]], [[§C6a.9 Position-Space Feynman Rules#^thm-c6a-9-1|Theorem §C6a.9.1]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]], [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]], [[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-2|Theorem §C6a.8.2]]

> [!caution] Caution: Momentum directions
> The slides attach $e^{-ip\cdot x}$ to the start and $e^{ip\cdot y}$ to the end of a line and add the momenta at a vertex as $e^{i(p_1 + p_2 + p_3 + p_4)\cdot z}$, all four flowing in (slide 19). PS draw $p_4$ leaving the vertex, $e^{+ip_4\cdot z}$ with their sign of the exponent, and get $\delta^{(4)}(p_1 + p_2 + p_3 - p_4)$ (eq. (4.47)). Only the arrow convention differs; the content, "momentum in = momentum out", is the same. For an external point the slides' "$e^{-ipx}$ (incoming momenta)" means $p$ flows from $x$ into the diagram.
>
> *Source: PHY 513 Lecture 14, slides 19–20 · PS §4.4, eq. (4.47) and p. 95*

^cau-c6a-11-1

> [!example] Example §C6a.11.1: The Tadpole in Momentum Space
> ![[ph-qft-c6a-10-1.svg]]
>
> The first-order tadpole of the two-point function ([[§C6a.8 Feynman Diagrams for Correlation Functions#^thm-c6a-8-1|Theorem §C6a.8.1]]) is
>
> $$
> -\frac{i\lambda}{2}\int d^4z\,D_F(x - z)\,D_F(z - z)\,D_F(z - y) = \int\frac{d^4p}{(2\pi)^4}\,e^{-ip\cdot(x-y)}\;\frac{i}{p^2 - m^2 + i\varepsilon}\Bigl[-\frac{i\lambda}{2}\int\frac{d^4k}{(2\pi)^4}\frac{i}{k^2 - m^2 + i\varepsilon}\Bigr]\frac{i}{p^2 - m^2 + i\varepsilon} .
> $$
>
> **Step 0** (where the left side comes from). The twelve complete contractions of class (b) in Step 4 of [[§C6a.8 Feynman Diagrams for Correlation Functions#^der-c6a-8-1|Derivation §C6a.8.1]],
>
> $$
> \{x, z_a\}\,\{y, z_b\}\,\{z_c, z_d\} \;\longmapsto\; D_F(x - z)\,D_F(y - z)\,D_F(z - z) \qquad (a \ne b),
> $$
>
> each with $-\frac{i\lambda}{4!}\int d^4z$, give $-\frac{12\,i\lambda}{24}\int d^4z\,D_F(x - z)D_F(z - z)D_F(z - y)$, the left side.
>
> **Step 1** (Fourier forms). Momentum $p_1$ from $x$ to $z$, $p_2$ from $z$ to $y$, $k$ around the loop:
>
> $$
> D_F(x - z) = \int\frac{d^4p_1}{(2\pi)^4}\tilde D_F(p_1)e^{-ip_1\cdot x}e^{ip_1\cdot z},\quad D_F(z - y) = \int\frac{d^4p_2}{(2\pi)^4}\tilde D_F(p_2)e^{-ip_2\cdot z}e^{ip_2\cdot y},\quad D_F(z - z) = \int\frac{d^4k}{(2\pi)^4}\tilde D_F(k) .
> $$
>
> **Step 2** (substitute). The left side becomes
>
> $$
> -\frac{i\lambda}{2}\int d^4z\int\frac{d^4p_1}{(2\pi)^4}\frac{d^4p_2}{(2\pi)^4}\frac{d^4k}{(2\pi)^4}\,\tilde D_F(p_1)\tilde D_F(k)\tilde D_F(p_2)\,e^{-ip_1\cdot x}e^{ip_2\cdot y}\;e^{i(p_1 - p_2)\cdot z} ,
> $$
>
> the $z$-dependence being $e^{ip_1\cdot z}e^{-ip_2\cdot z} = e^{i(p_1 - p_2)\cdot z}$ (the loop's plane waves cancel).
>
> **Step 3** (the vertex). $\int d^4z\,e^{i(p_1 - p_2)\cdot z} = (2\pi)^4\delta^4(p_1 - p_2)$ ([[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-1|Theorem §C6a.11.1]]):
>
> $$
> -\frac{i\lambda}{2}\int\frac{d^4p_1}{(2\pi)^4}\frac{d^4p_2}{(2\pi)^4}\frac{d^4k}{(2\pi)^4}\,\tilde D_F(p_1)\tilde D_F(k)\tilde D_F(p_2)\,e^{-ip_1\cdot x}e^{ip_2\cdot y}\,(2\pi)^4\delta^4(p_1 - p_2) .
> $$
>
> **Step 4** (integrate the delta). The $p_2$-integral sets $p_2 = p_1 \equiv p$, its $(2\pi)^{-4}$ cancels the $(2\pi)^4$, and $e^{-ip\cdot x}e^{ip\cdot y} = e^{-ip\cdot(x-y)}$:
>
> $$
> -\frac{i\lambda}{2}\int\frac{d^4p}{(2\pi)^4}\frac{d^4k}{(2\pi)^4}\,\tilde D_F(p)\,\tilde D_F(k)\,\tilde D_F(p)\,e^{-ip\cdot(x-y)} ,
> $$
>
> which is the right side with $\tilde D_F(p) = \frac{i}{p^2 - m^2 + i\varepsilon}$.
>
> **Step 5** (read off). The momentum $p$ enters at $x$ and leaves at $y$, unchanged by the vertex; $k$ circulates in the loop and is integrated over, undetermined by conservation ($L = 1$, $n_{\rm ext} = 2$: two integrals, [[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-2|Theorem §C6a.11.2]]). The bracket is the loop with its vertex and symmetry factor.
>
> (The user's notes call this "the second-order term of the two-point function"; it is the term of first order in $\lambda$.)
>
> *Source: the user's PHY 513 notes, Ch. 14 §14.6 (Derivation "From position space to momentum space", example "the tadpole") · PHY 513 Lecture 14, slide 25 (bottom diagram)*

^ex-c6a-11-1

> [!theorem] Theorem §C6a.11.3: The Loop Factor D_F(0) Diverges Quadratically
> After the Wick rotation the loop factor of the tadpole is a Euclidean integral,
>
> $$
> D_F(0) = \int\frac{d^4k}{(2\pi)^4}\frac{i}{k^2 - m^2 + i\varepsilon} = \int\frac{d^4k_E}{(2\pi)^4}\frac{1}{k_E^2 + m^2} ,
> $$
>
> and with the cutoff $k_E \le \Lambda$
>
> $$
> D_F(0)_\Lambda = \frac{1}{16\pi^2}\Bigl[\Lambda^2 - m^2\ln\Bigl(1 + \frac{\Lambda^2}{m^2}\Bigr)\Bigr] = \frac{\Lambda^2}{16\pi^2} + O(m^2\ln\Lambda) \qquad (\Lambda \to \infty) :
> $$
>
> it diverges quadratically.
>
> *Model:* [[§C2a.1 Canonical Quantization of Fields#^mod-c2a-1-1|Model §C2a.1.1]]; *applies:* the free-field loop factor in $|0\rangle$, regularized by the cutoff; it enters $\phi^4$ at first order.
>
> *Source: PHY 513 Lecture 14, transcript ("you divide it by zero … doesn't actually make sense") · the user's PHY 513 notes, Ch. 14 §14.6 (paragraph "The momentum-space two-point function": "The loop integral over $k$ diverges at large $k$") · the cutoff evaluation written here*

^thm-c6a-11-3

> [!derivation]- Derivation
> **Step 1** (Wick rotation). [[§C2b.8 Wick Rotation and the Two-Point Family#^thm-c2b-8-1|Theorem §C2b.8.1]] with $F = 1$ (analytic everywhere; $1/(k^2 - m^2)$ decays like $1/|k^0|^2$, faster than $1/|k^0|$): $k^0 = ik_4$, $k^2 = -k_E^2$, $dk^0 = i\,dk_4$, and
>
> $$
> \int\frac{d^4k}{(2\pi)^4}\frac{i}{k^2 - m^2 + i\varepsilon} = \int\frac{i\,dk_4\,d^3k}{(2\pi)^4}\,\frac{i}{-k_E^2 - m^2} = \int\frac{d^4k_E}{(2\pi)^4}\frac{1}{k_E^2 + m^2} .
> $$
>
> **Step 2** (polar coordinates). The integrand depends on $k_E = |k_E|$ only; $d^4k_E = 2\pi^2k_E^3\,dk_E$ ($2\pi^2$ the area of the unit 3-sphere):
>
> $$
> D_F(0)_\Lambda = \frac{2\pi^2}{(2\pi)^4}\int_0^\Lambda\frac{k_E^3\,dk_E}{k_E^2 + m^2} = \frac{1}{8\pi^2}\int_0^\Lambda\frac{k_E^3\,dk_E}{k_E^2 + m^2} .
> $$
>
> **Step 3** (substitute $u = k_E^2$, $du = 2k_E\,dk_E$).
>
> $$
> \int_0^\Lambda\frac{k_E^3\,dk_E}{k_E^2 + m^2} = \frac12\int_0^{\Lambda^2}\frac{u\,du}{u + m^2} = \frac12\int_0^{\Lambda^2}\Bigl(1 - \frac{m^2}{u + m^2}\Bigr)du = \frac12\Bigl[\Lambda^2 - m^2\ln\frac{\Lambda^2 + m^2}{m^2}\Bigr] .
> $$
>
> **Step 4** (insert). $\frac{1}{8\pi^2}\cdot\frac12 = \frac{1}{16\pi^2}$, which is the statement; $m^2\ln(1 + \Lambda^2/m^2) = 2m^2\ln\Lambda + O(1)$.
>
> **What the derivation shows.**
> - The divergence is ultraviolet (large $k_E$) and quadratic; the mass only enters the subleading logarithm.

^der-c6a-11-3

*Uses:* [[§C2b.8 Wick Rotation and the Two-Point Family#^thm-c2b-8-1|Theorem §C2b.8.1]]

> [!remark] Remark: The first ultraviolet divergence
> The loop factor $D_F(0)$ diverges at large $k$, quadratically with the cutoff ([[§C6a.11 Feynman Rules in Momentum Space#^thm-c6a-11-3|Theorem §C6a.11.3]]). In position space the same divergence is the value of $D_F$ at zero separation, where $D_F(\xi)$ behaves like $-1/(4\pi^2\xi^2)$ ([[§C2b.3 Explicit Forms of the Wightman Function#^thm-c2b-3-5|Theorem §C2b.3.5]], [[§C2b.8 Wick Rotation and the Two-Point Family#^thm-c2b-8-3|Theorem §C2b.8.3]]) and has no value ([[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-2|Theorem §CA.3.2]]). The vacuum bubbles contain the same factor ($D_F$ of $z$ minus $z$, at a single vertex), which has no meaning either. This is the first appearance of the ultraviolet divergences that renormalization deals with, beyond this course (PHY 523; PS ch. 7, 10).
>
> *Source: PHY 513 Lecture 14, transcript · the user's PHY 513 notes, Ch. 14 §14.6 (paragraph "The momentum-space two-point function")*

^rem-c6a-11-1

> [!example]- ★ Example §C6a.11.2: The First-Order Numerator with a Normal-Ordered Interaction
> ![[ph-qft-c6a-10-2.svg]]
>
> Take $\hat{\mathcal H}_{\rm int} = \frac{\lambda}{4!}:\!\hat\phi_I^4\!:$ instead of $\frac{\lambda}{4!}\hat\phi_I^4$ (a choice of these notes, not of the course or PS). Write $D_0 = D_F(0)$, $D_{xz} = D_F(x - z)$ etc.
>
> **Step 1** (normal order at one point). Wick's theorem at coincident points (formal, as in [[§C6a.7 Wick's Theorem#^cau-c6a-7-2|§C6a.7, Caution: In what sense Wick's theorem holds]]) with every contraction $= D_0$: $\hat\phi^2 = \,:\!\hat\phi^2\!: + D_0$ and $\hat\phi^4 = \,:\!\hat\phi^4\!: + 6D_0:\!\hat\phi^2\!: + 3D_0^2$ ([[§C6a.7 Wick's Theorem#^ex-c6a-7-1|Example §C6a.7.1]]: 6 one-pair and 3 two-pair terms). Hence
>
> $$
> :\!\hat\phi_I(z)^4\!: = \hat\phi_I(z)^4 - 6D_0\bigl(\hat\phi_I(z)^2 - D_0\bigr) - 3D_0^2 = \hat\phi_I(z)^4 - 6D_0\,\hat\phi_I(z)^2 + 3D_0^2 .
> $$
>
> **Step 2** (the three vacuum values). From [[§C6a.8 Feynman Diagrams for Correlation Functions#^der-c6a-8-1|Derivation §C6a.8.1]], and by Wick's theorem for four and two fields,
>
> $$
> \langle0|T\{\hat\phi_x\hat\phi_y\hat\phi_I(z)^4\}|0\rangle = 3D_{xy}D_0^2 + 12D_{xz}D_{yz}D_0, \quad \langle0|T\{\hat\phi_x\hat\phi_y\hat\phi_I(z)^2\}|0\rangle = D_{xy}D_0 + 2D_{xz}D_{yz}, \quad \langle0|T\{\hat\phi_x\hat\phi_y\}|0\rangle = D_{xy} ,
> $$
>
> the middle one from the $3!! = 3$ pairings $\{x, y\}\,\{z_1, z_2\}$, $\{x, z_1\}\,\{y, z_2\}$, $\{x, z_2\}\,\{y, z_1\}$.
>
> **Step 3** (combine).
>
> $$
> \langle0|T\{\hat\phi_x\hat\phi_y:\!\hat\phi_I(z)^4\!:\}|0\rangle = \bigl(3D_{xy}D_0^2 + 12D_{xz}D_{yz}D_0\bigr) - 6D_0\bigl(D_{xy}D_0 + 2D_{xz}D_{yz}\bigr) + 3D_0^2D_{xy} = (3 - 6 + 3)D_{xy}D_0^2 + (12 - 12)D_{xz}D_{yz}D_0 = 0 .
> $$
>
> Every one of the 15 contractions of [[§C6a.8 Feynman Diagrams for Correlation Functions#^der-c6a-8-1|Derivation §C6a.8.1]] contains a pair $\{z_a, z_b\}$ inside the vertex, and all are removed: neither the tadpole nor the figure-eight appears, exactly the diagrams with $D_F(0)$.
>
> In general (stated, not proved here: Wick's theorem for products with normal-ordered blocks omits the contractions inside a block) no self-contraction at a vertex survives. This removes the vacuum part of $\hat\phi^4$ at a point ([[§C6a.1 From Free to Interacting Fields#^rem-c6a-1-4|§C6a.1, ★ Remark: In what sense φ̂⁴(x) is defined]], [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-7|Theorem §C2b.7.7]]) but not the divergences of higher loops. The course and PS keep $\hat\phi^4$ without colons.
>
> *Source: written here*

^ex-c6a-11-2

> [!remark] Remark: In what sense the momentum-space rules hold
> At fixed $\varepsilon > 0$, $\tilde D_F$ is a smooth bounded function ([[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-9|Theorem §C2b.7.9]], 1), so products of propagators at the same momentum (as in [[§C6a.11 Feynman Rules in Momentum Space#^ex-c6a-11-1|Example §C6a.11.1]]) are defined, and $\varepsilon \to 0^+$ is taken at the end, after integrating against the external factors. The vertex deltas are tempered distributions ([[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]]); in a connected piece attached to external points they are independent and can be integrated one after the other. Two things remain formal: loop integrals, which diverge until the theory is regularized (Remark: The first ultraviolet divergence), and the deltas of vacuum bubbles, where conservation at the last vertex is automatic and the delta is evaluated at zero, $(2\pi)^4\delta^4(0)$ ([[§C6a.12 The iε Limit and Vacuum Bubbles#^thm-c6a-12-3|Theorem §C6a.12.3]]).
>
> *Source: written here, from [[§C2b.7 Time Ordering, the Feynman Propagator and the iε Prescription#^thm-c2b-7-9|Theorem §C2b.7.9]] and [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]] · PS §4.4, p. 96*

^rem-c6a-11-2

> [!remark] Remark: Yu's route
> Yu writes the momentum-space rules first for $T$-matrix elements of Yukawa theory (§7.2, rules 1–12, pp. 287–288). The scalar propagator $\frac{i}{p^2 - m_\phi^2 + i\epsilon}$ (rule 8), conservation at each vertex (rule 10) and $\int\frac{d^4p}{(2\pi)^4}$ for each undetermined loop momentum (rule 11) are the rules here; his external lines are factors $1$ (scalars, rules 6–7) or spinors $u$, $\bar v$, $\bar u$, $v$, because the external particles are in momentum eigenstates and an overall $(2\pi)^4\delta^4(p_i - p_f)$ is split off the amplitude. For $\phi^4$ theory he adds the vertex $-i\lambda$ and "divide by the symmetry factor" (p. 296). For correlation functions he Fourier transforms $G^{(2)}$ in the external points (eqs. (10.199)–(10.203)), where the $\delta m^2$ insertions form a geometric series that shifts the pole of the propagator (eqs. (10.204)–(10.207)); the course has no counterterm yet.
>
> *Source: Yu §7.2, pp. 286–288; §7.3, p. 296; §10.5.1, pp. 468–470*

^rem-c6a-11-3

> [!abstract]- Mathematical background
> Proved in CA; each line says what the physics above relies on.
>
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-3|Theorem §CA.4.3]] — the plane waves meeting at a vertex integrate to a delta function.
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-7|Theorem §CA.4.7]] — doing the space(time) integral before the momentum integrals is an exchange of integrals, justified for wave packets and, for the propagators here, after smearing the external points.
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-6|Theorem §CA.4.6]] — momenta are relabelled and their directions reversed freely.
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^def-ca-4-1|Def. §CA.4.1]] — the Fourier convention of Definition §C6a.11.1: $e^{+ip\cdot x}$ with $\int d^4x$ for the transform, all factors of $2\pi$ with the momentum integrals.
> - [[§CA.4 Fourier Transforms and Fourier Tricks#^thm-ca-4-2|Theorem §CA.4.2]] — the Fourier transform is a bijection of tempered distributions: the correlation functions are transformed in $\mathcal S'$, and $\tilde D_F(p)$ is the transform of $D_F(\xi)$ (Definition §C6a.11.1).
> - [[§CA.3 Products of Distributions and Operator-Valued Distributions#^thm-ca-3-2|Theorem §CA.3.2]] — a distribution has no value at its singular point: $D_F(0)$, the loop factor of the tadpole and of the vacuum bubbles, is not a number (Remark: The first ultraviolet divergence).

> [!remark]- Connections
> - Momentum conservation at a vertex is translation invariance of the interaction, the same invariance that makes $\hat P$ a conserved Noether charge — [[§C1b.5 Noether's Theorem|§C1b.5]], [[§C2a.3 Energy, Momentum and the Zero-Point Energy|§C2a.3]].
> - A propagator $\frac{i}{p^2 - m^2 + i\varepsilon}$ is the Fourier transform of a Green's function, so the rules in momentum space turn integral equations into algebra, as the Fourier transform turns a linear differential equation into multiplication — [[§CA.4 Fourier Transforms and Fourier Tricks#^rem-ca-4-1|§CA.4, Remark: A linear equation becomes algebra]].
> - Loop integrals are done after the Wick rotation, in Euclidean momentum space — [[§C2b.8 Wick Rotation and the Two-Point Family#^thm-c2b-8-1|Theorem §C2b.8.1]].
> - The momentum-space two-point function through first order, without the vacuum bubble, is assembled in [[§C6a.12 The iε Limit and Vacuum Bubbles#^ex-c6a-12-4|Example §C6a.12.4]].
> - The same rules read off the generating functional of the path integral (Lecture 24), and the comparison of the two routes — [[§C11.7 Feynman Rules from the Path Integral#^thm-c11-7-4|Theorem §C11.7.4]], [[§C11.7 Feynman Rules from the Path Integral#^thm-c11-7-5|Theorem §C11.7.5]].
