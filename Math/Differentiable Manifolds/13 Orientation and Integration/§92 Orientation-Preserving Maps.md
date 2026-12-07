---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 92
tags: [differentiable-manifolds, math591]
---
← [[§91 Orientation Forms]] · ↑ [[· 13 Orientation and Integration]] · [[§93 Integration on Top-Degree Cohomology]] →

*Stage: forms — Positive and negative bases of a tangent space, maps that preserve or reverse orientation at a point (checked by Jacobians in positive charts), and the sign of the integral under a diffeomorphism.*

*(Lecture 37.)* Two definitions related to orientation, used in degree theory ([[§95 The Degree of a Map|§95]]) and in the homework. Throughout, $M$ and $N$ are oriented manifolds (Definition [[§90 Integration of Forms on Oriented Manifolds#^def-90-4|§90.4]]) of dimension $m \ge 1$.

> [!remark] Remark: Notation of Lecture 37
> - *Braces.* The board writes two cases at once in braces, $\left\{ \begin{smallmatrix} \text{pos} \\ \text{neg} \end{smallmatrix} \right\}$ with $\left\{ \begin{smallmatrix} > 0 \\ < 0 \end{smallmatrix} \right\}$; these notes spell out both cases. o.p. and o.r. abbreviate orientation preserving and reversing.
> - *Coordinate representations.* The board writes $\tilde F$ for $\psi \circ F \circ \varphi^{-1}$; these notes write $\hat F$, and keep $\tilde F$ for the lift $\mathbb{R} \to \mathbb{R}$ of a circle map ([[§95 The Degree of a Map|§95]]).
> - *Omitted factors.* $dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m$ means that $dx^j$ is omitted.
> - *Preimage points.* The board writes $F^{-1}(q) = \{p_1, \ldots, p_k\}$ and uses $k$ also for the winding number; these notes write $K$ for the number of preimage points. $(-1)^{p_j}$ is a sign attached to the point $p_j$.
> - *The circle.* $S^1$ is the set of unit complex numbers, and $t \mapsto e^{it}$ is the map $p(t) = (\cos t, \sin t)$ of Lemma [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]].

^rem-92-1

> [!definition] Definition §92.1: Positive and Negative Bases
> Let $M$ be oriented and $p \in M$. A basis $(v^1, \ldots, v^m)$ of $T_pM$ is **positive** if $\nu(v^1, \ldots, v^m) > 0$ for every orientation form $\nu \in \Omega^m(M)$ (Definition [[§91 Orientation Forms#^def-91-1|§91.1]]), and **negative** if $\nu(v^1, \ldots, v^m) < 0$ for every orientation form $\nu$.
>
> *Source: Lecture 37*
>
> *Lee: Ch. 15, Orientations of Manifolds*

^def-92-1

> [!theorem] Lemma §92.1: Positive Bases and Positive Charts
> Let $M$ be oriented, $p \in M$, and $\nu$ an orientation form.
>
> 1. A basis of $T_pM$ is positive if and only if $\nu$ is positive on it, and negative if and only if $\nu$ is negative on it: one orientation form suffices.
> 2. Every basis of $T_pM$ is either positive or negative. The positive bases form one of the two classes of Definition [[§91 Orientation Forms#^def-91-2|§91.2]], an orientation of $T_pM$ (Definition [[§91 Orientation Forms#^def-91-3|§91.3]]), and the negative bases form the other.
> 3. A smooth chart $(U, (x^i))$ of $M$ is positive if and only if its coordinate basis $\big(\partial/\partial x^1|_q, \ldots, \partial/\partial x^m|_q\big)$ is positive at every $q \in U$. In particular the restriction of a positive chart to an open subset of its domain is positive.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Ch. 15, Orientations of Manifolds; Proposition 15.5*

^lem-92-1

> [!proof]+ Proof
> *(Lecture 37 noted that there are only two possibilities, because $\nu_p \neq 0$; the rest is filled in.)* (1) Another orientation form is $f\nu$ with $f > 0$ (Lemma [[§91 Orientation Forms#^lem-91-1|§91.1]](2)), and $f(p)\,\nu(v^1, \ldots, v^m)$ has the sign of $\nu(v^1, \ldots, v^m)$.
>
> (2) $\nu_p \neq 0$, since $\nu$ is positive on the coordinate basis of a positive chart at $p$. By Proposition [[§91 Orientation Forms#^prop-91-6|§91.6]](2), the bases on which $\nu_p$ is positive form one class; on the bases of the other class $\nu_p$ has the opposite sign. With (1), these are the positive and the negative bases.
>
> (3) $\nu$ is an orientation form for the orientation $\mathcal{A}$ of $M$ and also for the orientation $\mathcal{A}_\nu$ of the proof of Proposition [[§91 Orientation Forms#^prop-91-2|§91.2]], the charts on which $\nu(\partial/\partial x^1, \ldots, \partial/\partial x^m) > 0$; by the uniqueness in that proposition, $\mathcal{A} = \mathcal{A}_\nu$. So a chart is positive exactly when $\nu$ is positive on its coordinate basis at every point, which by (1) means that this basis is positive. The condition is pointwise, so it passes to restrictions.

^pf-92-1

*Uses:* [[§91 Orientation Forms#^lem-91-1|§91.1]], [[§91 Orientation Forms#^prop-91-6|§91.6]], [[§91 Orientation Forms#^prop-91-2|§91.2]]

> [!definition] Definition §92.2: Orientation Preserving and Reversing at a Point
> Let $M$ and $N$ be oriented, with $\dim M = \dim N$, and $F : M \to N$ smooth. $F$ is **orientation preserving** at $p \in M$ if $dF_p : T_pM \to T_{F(p)}N$ maps positive bases to positive bases, and **orientation reversing** at $p$ if $dF_p$ maps positive bases to negative bases. $F$ is orientation preserving (reversing) if it is so at every point.
>
> *Source: Lecture 37*
>
> *Lee: Ch. 15, Orientations of Manifolds*

^def-92-2


> [!remark]- Connections
> - The Euclidean case, for diffeomorphisms between open subsets of $\mathbb{R}^m$: [[§90 Integration of Forms on Oriented Manifolds#^def-90-2|Def. §90.2]]; frames under orientation-preserving and reversing maps: [[§89 Orientability|§89]].
> - Pointwise, an orientation is a class of ordered bases: [[§91 Orientation Forms#^def-91-3|Def. §91.3]].

In either case $dF_p$ is an isomorphism, since it maps a basis of $T_pM$ to a basis of $T_{F(p)}N$, a vector space of the same dimension. If $dF_p$ is not invertible, $F$ is neither orientation preserving nor reversing at $p$.

> [!theorem] Lemma §92.2: Bases under an Orientation-Preserving or Reversing Differential
> Let $F : M \to N$ be smooth between oriented manifolds of the same dimension and $p \in M$.
>
> 1. If $F$ is orientation preserving at $p$, a basis $b$ of $T_pM$ is positive if and only if $dF_p\, b$ is positive.
> 2. If $F$ is orientation reversing at $p$, a basis $b$ of $T_pM$ is positive if and only if $dF_p\, b$ is negative.
>
> *Source: not from lecture · filled in*

^lem-92-2

> [!proof]+ Proof
> For an ordered basis $b = (b_1, \ldots, b_m)$, $dF_p\, b$ is $(dF_p b_1, \ldots, dF_p b_m)$. Fix a positive basis $e$ of $T_pM$ and write $b_i = \sum_j a_i^{\,j} e_j$. By linearity $dF_p b_i = \sum_j a_i^{\,j}\, dF_p e_j$, and for an orientation form $\nu_N$ of $N$, Proposition [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]] gives
>
> $$
> \nu_N(dF_p\, b) = \det\big(a_i^{\,j}\big)\; \nu_N(dF_p\, e) .
> $$
>
> By Lemma [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]](2) and Definition [[§91 Orientation Forms#^def-91-2|§91.2]], $b$ is positive exactly when $\det(a_i^{\,j}) > 0$. (1) $\nu_N(dF_p\, e) > 0$, so $\nu_N(dF_p\, b)$ has the sign of $\det(a_i^{\,j})$. (2) $\nu_N(dF_p\, e) < 0$, so $\nu_N(dF_p\, b)$ has the opposite sign. Conclude with Lemma [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]](1).

^pf-92-2

*Uses:* [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]], [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]], [[§91 Orientation Forms#^def-91-2|Def. §91.2]]

*How to check this in practice*: use positive charts.

![[m591-91-1.svg]]

*(Diagram after the board.)* Positive charts $\varphi$ of $M$ and $\psi$ of $N$, with $F(U) \subseteq V$. The sign of $\det \hat F'$ at $\varphi(p)$ says whether $F$ is orientation preserving or reversing at $p$ (Lemma [[§92 Orientation-Preserving Maps#^lem-92-3|§92.3]]).

> [!theorem] Lemma §92.3: Orientation Preserving in Positive Charts
> Let $(U, \varphi = (x^i))$ and $(V, \psi = (y^j))$ be positive charts of $M$ and $N$ with $F(U) \subseteq V$, and $\hat F = \psi \circ F \circ \varphi^{-1} : \varphi(U) \to \psi(V)$. Let $p \in U$.
>
> 1. $F$ is orientation preserving at $p$ if and only if $\det \hat F'(\varphi(p)) > 0$.
> 2. $F$ is orientation reversing at $p$ if and only if $\det \hat F'(\varphi(p)) < 0$.
>
> So the sign of $\det \hat F'$ on $\varphi(U)$ says where on $U$ the map $F$ is orientation preserving or reversing.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Exercise 15.13*

^lem-92-3

> [!proof]+ Proof
> *(Lecture 37 stated this, to be checked by looking at the Jacobian; filled in.)* Let $b = \big(\partial/\partial x^1|_p, \ldots, \partial/\partial x^m|_p\big)$ and $e = \big(\partial/\partial y^1|_{F(p)}, \ldots, \partial/\partial y^m|_{F(p)}\big)$; both are positive (Lemma [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]](3)). By Theorem [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], $dF_p(\partial/\partial x^i|_p) = \sum_j \frac{\partial \hat F^j}{\partial x^i}(\varphi(p))\, \partial/\partial y^j|_{F(p)}$, and with an orientation form $\nu_N$ of $N$, Proposition [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]] gives
>
> $$
> \nu_N\big( dF_p\, b \big) = \det \hat F'(\varphi(p))\; \nu_N(e) , \qquad \nu_N(e) > 0 .
> $$
>
> (1) If $\det \hat F'(\varphi(p)) > 0$, then $dF_p\, b$ is positive (Lemma [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]](1)). Every positive basis $b'$ is $b'_i = \sum_k a_i^{\,k} b_k$ with $\det(a_i^{\,k}) > 0$ (Lemma [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]](2)), so $\nu_N(dF_p\, b') = \det(a_i^{\,k})\, \nu_N(dF_p\, b) > 0$, by Proposition [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]] again: $F$ is orientation preserving at $p$. Conversely, if $F$ is orientation preserving at $p$, then $dF_p\, b$ is positive, so $\det \hat F'(\varphi(p)) > 0$. (2) is the same with the signs reversed. For open subsets of $\mathbb{R}^m$ with the identity charts, $\hat F = F$, and this is Definition [[§90 Integration of Forms on Oriented Manifolds#^def-90-3|§90.3]].

^pf-92-3

*Uses:* [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]], [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]], [[§90 Integration of Forms on Oriented Manifolds#^def-90-3|Def. §90.3]]

> [!theorem] Lemma §92.4: Orientation Preserving near a Point
> If $F : M \to N$ is orientation preserving (reversing) at $p$, it is orientation preserving (reversing) at every point of a neighbourhood of $p$.
>
> *Source: Lecture 37 · filled in*

^lem-92-4

> [!proof]+ Proof
> *(Lecture 37: by continuity; filled in.)* Take positive charts $(U_0, \varphi_0)$ at $p$ and $(V, \psi)$ at $F(p)$, and let $U = U_0 \cap F^{-1}(V)$, open because $F$ is continuous; $\varphi = \varphi_0|_U$ is a positive chart (Lemma [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]](3)) with $F(U) \subseteq V$. The function $\det \hat F'$ is continuous on $\varphi(U)$ and positive (negative) at $\varphi(p)$ by Lemma [[§92 Orientation-Preserving Maps#^lem-92-3|§92.3]], so it is positive (negative) on an open neighbourhood $W$ of $\varphi(p)$. By the same lemma, $F$ is orientation preserving (reversing) on the neighbourhood $\varphi^{-1}(W)$ of $p$.

^pf-92-4

*Uses:* [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]], [[§92 Orientation-Preserving Maps#^lem-92-3|§92.3]]

> [!theorem] Corollary §92.5: Integrals under Orientation-Preserving or Reversing Diffeomorphisms
> Let $F : M \to N$ be a diffeomorphism of oriented $m$-manifolds and $\omega \in \Omega^m_0(N)$.
>
> 1. If $F$ is orientation preserving, then $\displaystyle\int_M F^{\ast}\omega = \int_N \omega$.
> 2. If $F$ is orientation reversing, then $\displaystyle\int_M F^{\ast}\omega = -\int_N \omega$.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Proposition 16.6(d)*

^cor-92-5

> [!proof]+ Proof
> *(Lecture 37: by the definition of the integral with a partition of unity, this reduces to the Euclidean case, Theorem [[§90 Integration of Forms on Oriented Manifolds#^thm-90-2|§90.2]]; details filled in.)* $F^{\ast}\omega$ has support $F^{-1}(\operatorname{supp}\omega)$, compact because $F$ is a homeomorphism; so $F^{\ast}\omega \in \Omega^m_0(M)$. Cover $\operatorname{supp}\omega$ by finitely many positive charts $(V_i, \psi_i)$ of $N$, with a subordinate partition of unity $(\sigma_i)$ of $\bigcup_i V_i$. Put $U_i = F^{-1}(V_i)$. The sets $U_i$ cover $\operatorname{supp} F^{\ast}\omega$, and the functions $\sigma_i \circ F$ form a partition of unity of $\bigcup_i U_i$ subordinate to $\{U_i\}$, since $\operatorname{supp}(\sigma_i \circ F) = F^{-1}(\operatorname{supp}\sigma_i) \subseteq U_i$. Also $(\sigma_i \circ F)\, F^{\ast}\omega = F^{\ast}(\sigma_i\,\omega)$ (Proposition [[§80 Differential Forms on Manifolds#^prop-80-6|§80.6]]).
>
> (1) Let $\varphi_i = \psi_i \circ F|_{U_i}$, a smooth chart of $M$ with $\varphi_i(U_i) = \psi_i(V_i)$. In these charts $\hat F = \psi_i \circ F \circ \varphi_i^{-1}$ is the identity, so $dF_q$ maps the coordinate basis of $\varphi_i$ at $q$ to that of $\psi_i$ at $F(q)$ (Theorem [[§30 The Differential in Coordinates#^thm-30-2|§30.2]]), which is positive; by Lemma [[§92 Orientation-Preserving Maps#^lem-92-2|§92.2]](1) the coordinate basis of $\varphi_i$ is positive, and $\varphi_i$ is a positive chart (Lemma [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]](3)). Since $\varphi_i^{-1} = F^{-1} \circ \psi_i^{-1}$, Lemma [[§81 The Exterior Derivative#^lem-81-4|§81.4]] gives
>
> $$
> \big(\varphi_i^{-1}\big)^{\ast} F^{\ast}(\sigma_i\,\omega) = \big(\psi_i^{-1}\big)^{\ast} \big(F^{-1}\big)^{\ast} F^{\ast}(\sigma_i\,\omega) = \big(\psi_i^{-1}\big)^{\ast} (\sigma_i\,\omega) ,
> $$
>
> so the sums of Definition [[§90 Integration of Forms on Oriented Manifolds#^def-90-5|§90.5]] for $\int_M F^{\ast}\omega$ (charts $\varphi_i$, partition $\sigma_i \circ F$) and for $\int_N \omega$ (charts $\psi_i$, partition $\sigma_i$) agree term by term; by Proposition [[§90 Integration of Forms on Oriented Manifolds#^prop-90-4|§90.4]] they compute the two integrals.
>
> (2) Let $r(x^1, x^2, \ldots, x^m) = (-x^1, x^2, \ldots, x^m)$, so $r^{-1} = r$ and $\det r' = -1$, and let $\varphi_i = r \circ \psi_i \circ F|_{U_i}$. Now $\hat F = \psi_i \circ F \circ \varphi_i^{-1} = r$, so $dF_q$ maps the coordinate basis of $\varphi_i$ to $\big(-\partial/\partial y^1, \partial/\partial y^2, \ldots, \partial/\partial y^m\big)$ at $F(q)$, a negative basis; by Lemma [[§92 Orientation-Preserving Maps#^lem-92-2|§92.2]](2) the coordinate basis of $\varphi_i$ is positive, and $\varphi_i$ is positive. As in (1), with $\varphi_i^{-1} = F^{-1} \circ \psi_i^{-1} \circ r$,
>
> $$
> \int_{\varphi_i(U_i)} \big(\varphi_i^{-1}\big)^{\ast} F^{\ast}(\sigma_i\,\omega) = \int_{r(\psi_i(V_i))} r^{\ast} \big(\psi_i^{-1}\big)^{\ast}(\sigma_i\,\omega) = -\int_{\psi_i(V_i)} \big(\psi_i^{-1}\big)^{\ast}(\sigma_i\,\omega) ,
> $$
>
> by Theorem [[§90 Integration of Forms on Oriented Manifolds#^thm-90-2|§90.2]](2) for the orientation-reversing diffeomorphism $r : r(\psi_i(V_i)) \to \psi_i(V_i)$. Summing over $i$ gives $\int_M F^{\ast}\omega = -\int_N \omega$.

^pf-92-5

*Uses:* [[§90 Integration of Forms on Oriented Manifolds#^thm-90-2|§90.2]], [[§80 Differential Forms on Manifolds#^prop-80-6|§80.6]], [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], [[§92 Orientation-Preserving Maps#^lem-92-2|§92.2]], [[§92 Orientation-Preserving Maps#^lem-92-1|§92.1]], [[§81 The Exterior Derivative#^lem-81-4|§81.4]], [[§90 Integration of Forms on Oriented Manifolds#^def-90-5|Def. §90.5]], [[§90 Integration of Forms on Oriented Manifolds#^prop-90-4|§90.4]]

**Transcription note (Lecture 37).** The handwritten notes end the corollary with “$= \pm\int_N N$”; the right-hand side is $\pm\int_N \omega$.
