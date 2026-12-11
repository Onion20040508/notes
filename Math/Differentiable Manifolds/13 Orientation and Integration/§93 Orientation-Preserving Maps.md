---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 93
tags: [differentiable-manifolds, math591]
---
← [[§92 Orientation Forms]] · ↑ [[· 13 Orientation and Integration]] · [[§94 Integration on Top-Degree Cohomology]] →

*Stage: forms — Positive and negative bases of a tangent space, maps that preserve or reverse orientation at a point (checked by Jacobians in positive charts), and the sign of the integral under a diffeomorphism. On a connected manifold a local diffeomorphism preserves orientation everywhere or reverses it everywhere; the antipodal map of $S^n$ does the one or the other according to the parity of $n$.*

*(Lecture 37.)* Two definitions related to orientation, used in degree theory ([[§96 The Degree of a Map|§96]]) and in the homework. Throughout, $M$ and $N$ are oriented manifolds (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-5|§91.5]]) of dimension $m \ge 1$.

> [!remark] Remark: Notation of Lecture 37
> - *Braces.* The board writes two cases at once in braces, $\left\{ \begin{smallmatrix} \text{pos} \\ \text{neg} \end{smallmatrix} \right\}$ with $\left\{ \begin{smallmatrix} > 0 \\ < 0 \end{smallmatrix} \right\}$; these notes spell out both cases. o.p. and o.r. abbreviate orientation preserving and reversing.
> - *Coordinate representations.* The board writes $\tilde F$ for $\psi \circ F \circ \varphi^{-1}$; these notes write $\hat F$, and keep $\tilde F$ for the lift $\mathbb{R} \to \mathbb{R}$ of a circle map ([[§96 The Degree of a Map|§96]]).
> - *Omitted factors.* $dx^1 \wedge \cdots \wedge \widehat{dx^j} \wedge \cdots \wedge dx^m$ means that $dx^j$ is omitted.
> - *Preimage points.* The board writes $F^{-1}(q) = \{p_1, \ldots, p_k\}$ and uses $k$ also for the winding number; these notes write $K$ for the number of preimage points. $(-1)^{p_j}$ is a sign attached to the point $p_j$.
> - *The circle.* $S^1$ is the set of unit complex numbers, and $t \mapsto e^{it}$ is the map $p(t) = (\cos t, \sin t)$ of Lemma [[§83 The First Cohomology of the Circle#^lem-83-3|§83.3]].

^rem-93-1

> [!definition] Definition §93.1: Positive and Negative Bases
> Let $M$ be oriented and $p \in M$. A basis $(v^1, \ldots, v^m)$ of $T_pM$ is **positive** if $\nu(v^1, \ldots, v^m) > 0$ for every orientation form $\nu \in \Omega^m(M)$ (Definition [[§92 Orientation Forms#^def-92-1|§92.1]]), and **negative** if $\nu(v^1, \ldots, v^m) < 0$ for every orientation form $\nu$.
>
> *Source: Lecture 37*
>
> *Lee: Ch. 15, Orientations of Manifolds*

^def-93-1

> [!theorem] Lemma §93.1: Positive Bases and Positive Charts
> Let $M$ be oriented, $p \in M$, and $\nu$ an orientation form.
>
> 1. A basis of $T_pM$ is positive if and only if $\nu$ is positive on it, and negative if and only if $\nu$ is negative on it: one orientation form suffices.
> 2. Every basis of $T_pM$ is either positive or negative. The positive bases form one of the two classes of Definition [[§92 Orientation Forms#^def-92-2|§92.2]], an orientation of $T_pM$ (Definition [[§92 Orientation Forms#^def-92-3|§92.3]]), and the negative bases form the other.
> 3. A smooth chart $(U, (x^i))$ of $M$ is positive if and only if its coordinate basis $\big(\partial/\partial x^1|_q, \ldots, \partial/\partial x^m|_q\big)$ is positive at every $q \in U$. In particular the restriction of a positive chart to an open subset of its domain is positive.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Ch. 15, Orientations of Manifolds; Proposition 15.5*

^lem-93-1

> [!proof]+ Proof
> *(Lecture 37 noted that there are only two possibilities, because $\nu_p \neq 0$; the rest is filled in.)* (1) Another orientation form is $f\nu$ with $f > 0$ (Lemma [[§92 Orientation Forms#^lem-92-1|§92.1]](2)), and $f(p)\,\nu(v^1, \ldots, v^m)$ has the sign of $\nu(v^1, \ldots, v^m)$.
>
> (2) $\nu_p \neq 0$, since $\nu$ is positive on the coordinate basis of a positive chart at $p$. By Proposition [[§92 Orientation Forms#^prop-92-7|§92.7]](2), the bases on which $\nu_p$ is positive form one class; on the bases of the other class $\nu_p$ has the opposite sign. With (1), these are the positive and the negative bases.
>
> (3) $\nu$ is an orientation form for the orientation $\mathcal{A}$ of $M$ and also for the orientation $\mathcal{A}_\nu$ of Proposition [[§92 Orientation Forms#^prop-92-2|§92.2]], the charts on which $\nu(\partial/\partial x^1, \ldots, \partial/\partial x^m) > 0$; by the uniqueness in that proposition, $\mathcal{A} = \mathcal{A}_\nu$. So a chart is positive exactly when $\nu$ is positive on its coordinate basis at every point, which by (1) means that this basis is positive. The condition is pointwise, so it passes to restrictions.

^pf-93-1

*Uses:* [[§92 Orientation Forms#^lem-92-1|§92.1]], [[§92 Orientation Forms#^prop-92-7|§92.7]], [[§92 Orientation Forms#^prop-92-2|§92.2]]

> [!definition] Definition §93.2: Orientation Preserving and Reversing at a Point
> Let $M$ and $N$ be oriented, with $\dim M = \dim N$, and $F : M \to N$ smooth. $F$ is **orientation preserving** at $p \in M$ if $dF_p : T_pM \to T_{F(p)}N$ maps positive bases to positive bases, and **orientation reversing** at $p$ if $dF_p$ maps positive bases to negative bases. $F$ is orientation preserving (reversing) if it is so at every point.
>
> *Source: Lecture 37*
>
> *Lee: Ch. 15, Orientations of Manifolds*

^def-93-2

> [!remark]- Connections
> - The Euclidean case, for diffeomorphisms between open subsets of $\mathbb{R}^m$: [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|Def. §91.3]]; frames under orientation-preserving and reversing maps: [[§90 Orientability|§90]].
> - Pointwise, an orientation is a class of ordered bases: [[§92 Orientation Forms#^def-92-3|Def. §92.3]].

In either case $dF_p$ is an isomorphism, since it maps a basis of $T_pM$ to a basis of $T_{F(p)}N$, a vector space of the same dimension. If $dF_p$ is not invertible, $F$ is neither orientation preserving nor reversing at $p$.

> [!theorem] Lemma §93.2: Bases under an Orientation-Preserving or Reversing Differential
> Let $F : M \to N$ be smooth between oriented manifolds of the same dimension and $p \in M$.
>
> 1. If $F$ is orientation preserving at $p$, a basis $b$ of $T_pM$ is positive if and only if $dF_p\, b$ is positive.
> 2. If $F$ is orientation reversing at $p$, a basis $b$ of $T_pM$ is positive if and only if $dF_p\, b$ is negative.
>
> *Source: not from lecture · filled in*

^lem-93-2

> [!proof]+ Proof
> For an ordered basis $b = (b_1, \ldots, b_m)$, $dF_p\, b$ is $(dF_p b_1, \ldots, dF_p b_m)$. Fix a positive basis $e$ of $T_pM$ and write $b_i = \sum_j a_i^{\,j} e_j$. By linearity $dF_p b_i = \sum_j a_i^{\,j}\, dF_p e_j$, and for an orientation form $\nu_N$ of $N$, Proposition [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]] gives
>
> $$
> \nu_N(dF_p\, b) = \det\big(a_i^{\,j}\big)\; \nu_N(dF_p\, e) .
> $$
>
> By Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](2) and Definition [[§92 Orientation Forms#^def-92-2|§92.2]], $b$ is positive exactly when $\det(a_i^{\,j}) > 0$. (1) $\nu_N(dF_p\, e) > 0$, so $\nu_N(dF_p\, b)$ has the sign of $\det(a_i^{\,j})$. (2) $\nu_N(dF_p\, e) < 0$, so $\nu_N(dF_p\, b)$ has the opposite sign. Conclude with Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](1).

^pf-93-2

*Uses:* [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]], [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]], [[§92 Orientation Forms#^def-92-2|Def. §92.2]]

*How to check this in practice*: use positive charts.

![[m591-91-1.svg]]

*(Diagram after the board.)* Positive charts $\varphi$ of $M$ and $\psi$ of $N$, with $F(U) \subseteq V$. The sign of $\det \hat F'$ at $\varphi(p)$ says whether $F$ is orientation preserving or reversing at $p$ (Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]]).

> [!theorem] Lemma §93.3: Orientation Preserving in Positive Charts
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

^lem-93-3

> [!proof]+ Proof
> *(Lecture 37 stated this, to be checked by looking at the Jacobian; filled in.)* Let $b = \big(\partial/\partial x^1|_p, \ldots, \partial/\partial x^m|_p\big)$ and $e = \big(\partial/\partial y^1|_{F(p)}, \ldots, \partial/\partial y^m|_{F(p)}\big)$; both are positive (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](3)). By Theorem [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], $dF_p(\partial/\partial x^i|_p) = \sum_j \frac{\partial \hat F^j}{\partial x^i}(\varphi(p))\, \partial/\partial y^j|_{F(p)}$, and with an orientation form $\nu_N$ of $N$, Proposition [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]] gives
>
> $$
> \nu_N\big( dF_p\, b \big) = \det \hat F'(\varphi(p))\; \nu_N(e) , \qquad \nu_N(e) > 0 .
> $$
>
> (1) If $\det \hat F'(\varphi(p)) > 0$, then $dF_p\, b$ is positive (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](1)). Every positive basis $b'$ is $b'_i = \sum_k a_i^{\,k} b_k$ with $\det(a_i^{\,k}) > 0$ (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](2)), so $\nu_N(dF_p\, b') = \det(a_i^{\,k})\, \nu_N(dF_p\, b) > 0$, by Proposition [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]] again: $F$ is orientation preserving at $p$. Conversely, if $F$ is orientation preserving at $p$, then $dF_p\, b$ is positive, so $\det \hat F'(\varphi(p)) > 0$. (2) is the same with the signs reversed. For open subsets of $\mathbb{R}^m$ with the identity charts, $\hat F = F$: Corollary [[§93 Orientation-Preserving Maps#^cor-93-4|§93.4]] below.

^pf-93-3

*Uses:* [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]], [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-4|Def. §91.4]], [[§93 Orientation-Preserving Maps#^cor-93-4|§93.4]]

> [!theorem] Corollary §93.4: Orientation Preserving for Open Subsets of $\mathbb{R}^m$
> Let $U, V \subseteq \mathbb{R}^m$ be nonempty open sets with their standard orientations (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-6|§91.6]]), and $F : V \to U$ a diffeomorphism. Then $F$ is orientation preserving (reversing) in the sense of Definition [[§93 Orientation-Preserving Maps#^def-93-2|§93.2]] if and only if it is orientation preserving (reversing) in the sense of Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-4|§91.4]].
>
> *Source: not from lecture · filled in*

^cor-93-4

> [!proof]+ Proof
> *(Filled in.)* The identity charts $(V, \mathrm{id}_V)$ and $(U, \mathrm{id}_U)$ are positive (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-6|§91.6]]), and $F(V) \subseteq U$, so Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]] applies with $\varphi = \mathrm{id}_V$ and $\psi = \mathrm{id}_U$; then $\hat F = \mathrm{id}_U \circ F \circ \mathrm{id}_V^{-1} = F$. By Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]](1), $F$ is orientation preserving at $p \in V$ if and only if $\det F'(p) > 0$. So $F$ is orientation preserving at every point (Definition [[§93 Orientation-Preserving Maps#^def-93-2|§93.2]]) if and only if $\det F'(p) > 0$ for every $p \in V$, which is Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-4|§91.4]]. By Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]](2), the same holds for orientation reversing, with $\det F'(p) < 0$.

^pf-93-4

*Uses:* [[§91 Integration of Forms on Oriented Manifolds#^def-91-6|Def. §91.6]], [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]], [[§93 Orientation-Preserving Maps#^def-93-2|Def. §93.2]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-4|Def. §91.4]]

> [!theorem] Lemma §93.5: Orientation Preserving near a Point
> If $F : M \to N$ is orientation preserving (reversing) at $p$, it is orientation preserving (reversing) at every point of a neighbourhood of $p$.
>
> *Source: Lecture 37 · filled in*

^lem-93-5

> [!proof]+ Proof
> *(Lecture 37: by continuity; filled in.)* Take positive charts $(U_0, \varphi_0)$ at $p$ and $(V, \psi)$ at $F(p)$, and let $U = U_0 \cap F^{-1}(V)$, open because $F$ is continuous; $\varphi = \varphi_0|_U$ is a positive chart (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](3)) with $F(U) \subseteq V$. The function $\det \hat F'$ is continuous on $\varphi(U)$ and positive (negative) at $\varphi(p)$ by Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]], so it is positive (negative) on an open neighbourhood $W$ of $\varphi(p)$. By the same lemma, $F$ is orientation preserving (reversing) on the neighbourhood $\varphi^{-1}(W)$ of $p$.

^pf-93-5

*Uses:* [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]], [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]]

> [!theorem] Corollary §93.6: Integrals under Orientation-Preserving or Reversing Diffeomorphisms
> Let $F : M \to N$ be a diffeomorphism of oriented $m$-manifolds and $\omega \in \Omega^m_0(N)$.
>
> 1. If $F$ is orientation preserving, then $\displaystyle\int_M F^{\ast}\omega = \int_N \omega$.
> 2. If $F$ is orientation reversing, then $\displaystyle\int_M F^{\ast}\omega = -\int_N \omega$.
>
> *Source: Lecture 37 · filled in*
>
> *Lee: Proposition 16.6(d)*

^cor-93-6

> [!proof]+ Proof
> *(Lecture 37: by the definition of the integral with a partition of unity, this reduces to the Euclidean case, Theorem [[§91 Integration of Forms on Oriented Manifolds#^thm-91-2|§91.2]]; details filled in.)* $F^{\ast}\omega$ has support $F^{-1}(\operatorname{supp}\omega)$, compact because $F$ is a homeomorphism; so $F^{\ast}\omega \in \Omega^m_0(M)$. Cover $\operatorname{supp}\omega$ by finitely many positive charts $(V_i, \psi_i)$ of $N$, with a subordinate partition of unity $(\sigma_i)$ of $\bigcup_i V_i$. Put $U_i = F^{-1}(V_i)$. The sets $U_i$ cover $\operatorname{supp} F^{\ast}\omega$, and the functions $\sigma_i \circ F$ form a partition of unity of $\bigcup_i U_i$ subordinate to $\{U_i\}$, since $\operatorname{supp}(\sigma_i \circ F) = F^{-1}(\operatorname{supp}\sigma_i) \subseteq U_i$. Also $(\sigma_i \circ F)\, F^{\ast}\omega = F^{\ast}(\sigma_i\,\omega)$ (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]]).
>
> (1) Let $\varphi_i = \psi_i \circ F|_{U_i}$, a smooth chart of $M$ with $\varphi_i(U_i) = \psi_i(V_i)$. In these charts $\hat F = \psi_i \circ F \circ \varphi_i^{-1}$ is the identity, so $dF_q$ maps the coordinate basis of $\varphi_i$ at $q$ to that of $\psi_i$ at $F(q)$ (Theorem [[§30 The Differential in Coordinates#^thm-30-2|§30.2]]), which is positive; by Lemma [[§93 Orientation-Preserving Maps#^lem-93-2|§93.2]](1) the coordinate basis of $\varphi_i$ is positive, and $\varphi_i$ is a positive chart (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](3)). Since $\varphi_i^{-1} = F^{-1} \circ \psi_i^{-1}$, Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]] gives
>
> $$
> \big(\varphi_i^{-1}\big)^{\ast} F^{\ast}(\sigma_i\,\omega) = \big(\psi_i^{-1}\big)^{\ast} \big(F^{-1}\big)^{\ast} F^{\ast}(\sigma_i\,\omega) = \big(\psi_i^{-1}\big)^{\ast} (\sigma_i\,\omega) ,
> $$
>
> so the sums of Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]] for $\int_M F^{\ast}\omega$ (charts $\varphi_i$, partition $\sigma_i \circ F$) and for $\int_N \omega$ (charts $\psi_i$, partition $\sigma_i$) agree term by term; by Proposition [[§91 Integration of Forms on Oriented Manifolds#^prop-91-5|§91.5]] they compute the two integrals.
>
> (2) Let $r(x^1, x^2, \ldots, x^m) = (-x^1, x^2, \ldots, x^m)$, so $r^{-1} = r$ and $\det r' = -1$, and let $\varphi_i = r \circ \psi_i \circ F|_{U_i}$. Now $\hat F = \psi_i \circ F \circ \varphi_i^{-1} = r$, so $dF_q$ maps the coordinate basis of $\varphi_i$ to $\big(-\partial/\partial y^1, \partial/\partial y^2, \ldots, \partial/\partial y^m\big)$ at $F(q)$, a negative basis; by Lemma [[§93 Orientation-Preserving Maps#^lem-93-2|§93.2]](2) the coordinate basis of $\varphi_i$ is positive, and $\varphi_i$ is positive. As in (1), with $\varphi_i^{-1} = F^{-1} \circ \psi_i^{-1} \circ r$,
>
> $$
> \int_{\varphi_i(U_i)} \big(\varphi_i^{-1}\big)^{\ast} F^{\ast}(\sigma_i\,\omega) = \int_{r(\psi_i(V_i))} r^{\ast} \big(\psi_i^{-1}\big)^{\ast}(\sigma_i\,\omega) = -\int_{\psi_i(V_i)} \big(\psi_i^{-1}\big)^{\ast}(\sigma_i\,\omega) ,
> $$
>
> by Theorem [[§91 Integration of Forms on Oriented Manifolds#^thm-91-2|§91.2]](2) for the orientation-reversing diffeomorphism $r : r(\psi_i(V_i)) \to \psi_i(V_i)$. Summing over $i$ gives $\int_M F^{\ast}\omega = -\int_N \omega$.

^pf-93-6

*Uses:* [[§91 Integration of Forms on Oriented Manifolds#^thm-91-2|§91.2]], [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]], [[§30 The Differential in Coordinates#^thm-30-2|§30.2]], [[§93 Orientation-Preserving Maps#^lem-93-2|§93.2]], [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]], [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|Def. §91.7]], [[§91 Integration of Forms on Oriented Manifolds#^prop-91-5|§91.5]]

**Transcription note (Lecture 37).** The handwritten notes end the corollary with “$= \pm\int_N N$”; the right-hand side is $\pm\int_N \omega$.

## Local Diffeomorphisms and Orientation

*From Assignment 11, Problems 2, 3(b) and 6(a) (submitted). On a connected manifold, a local diffeomorphism preserves orientation everywhere or reverses it everywhere; it pulls orientation forms back to orientation forms, up to sign; and the antipodal map of a sphere is an example of either kind, depending on the dimension.*

> [!theorem] Proposition §93.7: Local Diffeomorphisms of a Connected Manifold Preserve or Reverse Orientation
> Let $M$ and $N$ be oriented, with $M$ connected, and $F : M \to N$ a local diffeomorphism (Definition [[§35 Local Diffeomorphisms#^def-35-1|§35.1]]). Then $F$ is orientation preserving or orientation reversing (Definition [[§93 Orientation-Preserving Maps#^def-93-2|§93.2]]). In particular, a diffeomorphism from a connected oriented manifold to an oriented manifold is orientation preserving or orientation reversing.
>
> *Source: Assignment 11, Problem 2 · submitted solution*
>
> *Lee: Problem 15-2*

^prop-93-7

> [!proof]+ Proof
> *(The submitted solution derives the criterion of Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]] and the openness of Lemma [[§93 Orientation-Preserving Maps#^lem-93-5|§93.5]] in its own charts; here they are cited.)* Let $M_+$ be the set of points of $M$ at which $F$ is orientation preserving, and $M_-$ the set of points at which it is orientation reversing.
>
> *$M$ is the disjoint union of $M_+$ and $M_-$.* Let $p \in M$, and let $G$ be a local inverse of $F$ at $p$. The chain rule applied to $G \circ F = \mathrm{id}$ near $p$ and $F \circ G = \mathrm{id}$ near $F(p)$ shows that $dF_p$ is invertible. Take positive charts $(U, \varphi)$ at $p$ and $(V, \psi)$ at $F(p)$ with $F(U) \subseteq V$, as in the proof of Lemma [[§93 Orientation-Preserving Maps#^lem-93-5|§93.5]], and let $\hat F = \psi \circ F \circ \varphi^{-1}$. The matrix of $dF_p$ in the coordinate bases is $\hat F'(\varphi(p))$ (Theorem [[§30 The Differential in Coordinates#^thm-30-2|§30.2]]), so $\det \hat F'(\varphi(p)) \neq 0$: it is either positive or negative. By Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]], $p$ lies in $M_+$ in the first case and in $M_-$ in the second, and not in both.
>
> *$M_+$ and $M_-$ are open.* This is Lemma [[§93 Orientation-Preserving Maps#^lem-93-5|§93.5]].
>
> *Conclusion.* $M_+$ and $M_-$ are disjoint open sets with union $M$. Since $M$ is connected, one of them is empty: $M = M_+$, and $F$ is orientation preserving, or $M = M_-$, and $F$ is orientation reversing.

^pf-93-7

*Uses:* [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]], [[§93 Orientation-Preserving Maps#^lem-93-5|§93.5]], [[§30 The Differential in Coordinates#^thm-30-2|§30.2]]

> [!theorem] Lemma §93.8: Pulling Back an Orientation Form by a Local Diffeomorphism
> Let $F : M \to N$ be a local diffeomorphism, $N$ oriented, and $\mu$ an orientation form of $N$ (Definition [[§92 Orientation Forms#^def-92-1|§92.1]]).
>
> 1. $F^{\ast}\mu$ vanishes nowhere, so $M$ is orientable. Consequently, a manifold that has a local diffeomorphism into an orientable manifold is orientable.
> 2. Let $M$ be oriented. If $F$ is orientation preserving, then $F^{\ast}\mu$ is an orientation form of $M$; if $F$ is orientation reversing, then $-F^{\ast}\mu$ is an orientation form of $M$.
>
> *Source: Assignment 11, Problem 3(b) · submitted solution*
>
> *Lee: Proposition 15.15 (part (1)); Exercise 15.13 (part (2))*

^lem-93-8

> [!proof]+ Proof
> (1) *(Not from the assignment.)* A local diffeomorphism has $\dim M = \dim N =: m$, and $dF_p$ is invertible at every $p$ (proof of Proposition [[§93 Orientation-Preserving Maps#^prop-93-7|§93.7]]). Let $(v^1, \ldots, v^m)$ be a basis of $T_pM$. By the definition of the pullback (Definition [[§80 Differential Forms on Manifolds#^def-80-9|§80.9]]),
>
> $$
> (F^{\ast}\mu)_p\big(v^1, \ldots, v^m\big) = \mu_{F(p)}\big( dF_p v^1, \ldots, dF_p v^m \big) ,
> $$
>
> and $(dF_p v^1, \ldots, dF_p v^m)$ is a basis of $T_{F(p)}N$, on which $\mu$ is positive or negative (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](2) and (1)); so $(F^{\ast}\mu)_p \neq 0$. The form $F^{\ast}\mu$ is smooth (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]](5)) and vanishes nowhere, so $M$ is orientable by Corollary [[§92 Orientation Forms#^cor-92-3|§92.3]]. For the last sentence of (1): if $N$ is only orientable, choose an orientation of $N$ and an orientation form $\mu$ for it (Lemma [[§92 Orientation Forms#^lem-92-1|§92.1]]), and apply what was just shown.
>
> (2) Let $p \in M$ and $b = (v^1, \ldots, v^m)$ a positive basis of $T_pM$. If $F$ is orientation preserving, $dF_p\, b$ is a positive basis of $T_{F(p)}N$, so by the display $(F^{\ast}\mu)_p(b) = \mu(dF_p\, b) > 0$ (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](1)). In particular $F^{\ast}\mu$ is positive on the coordinate basis of every positive chart of $M$ (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](3)), which is property $(\ast\ast)$ of Lemma [[§92 Orientation Forms#^lem-92-1|§92.1]]: $F^{\ast}\mu$ is an orientation form of $M$. If $F$ is orientation reversing, $dF_p\, b$ is negative, $(F^{\ast}\mu)_p(b) < 0$, and the same argument applies to $-F^{\ast}\mu$.

^pf-93-8

*Uses:* [[§93 Orientation-Preserving Maps#^prop-93-7|§93.7]], [[§80 Differential Forms on Manifolds#^def-80-9|Def. §80.9]], [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]], [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]], [[§92 Orientation Forms#^cor-92-3|§92.3]], [[§92 Orientation Forms#^lem-92-1|§92.1]]

> [!example] Example §93.1: The Antipodal Map
> Let $n \ge 1$, and orient $S^n = \{ x \in \mathbb{R}^{n+1} : |x|^2 = 1 \}$ by the form $\nu$ of Example [[§92 Orientation Forms#^ex-92-1|§92.1]] for the function $|x|^2$ and the value $1$. Since the gradient of $|x|^2$ at $p$ is $2p$, a basis $(v^1, \ldots, v^n)$ of $T_pS^n$ is positive if and only if
>
> $$
> \det\big( p, v^1, \ldots, v^n \big) > 0 ,
> $$
>
> the determinant of the matrix with these columns. The **antipodal map**
>
> $$
> A : S^n \to S^n , \qquad A(p) = -p ,
> $$
>
> is orientation preserving if $n$ is odd and orientation reversing if $n$ is even.
>
> *Source: Assignment 11, Problem 6(a) · submitted solution*
>
> *Lee: Problem 15-3*

^ex-93-1

> [!proof]+ Proof
> *The orientation.* By Example [[§92 Orientation Forms#^ex-92-1|§92.1]], $\nu_p(v^1, \ldots, v^n) = \det(2p, v^1, \ldots, v^n) = 2 \det(p, v^1, \ldots, v^n)$ defines a nowhere-vanishing $n$-form, which determines an orientation of $S^n$ (Proposition [[§92 Orientation Forms#^prop-92-2|§92.2]]); for it, $\nu$ is an orientation form, and a basis is positive if and only if $\nu$ is positive on it (Lemma [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]](1)).
>
> *The differential.* $A$ is the restriction of the linear map $L(x) = -x$ of $\mathbb{R}^{n+1}$, so it is smooth (Lemma [[§37 Regular Submanifolds#^lem-37-5|§37.5]]). With $\iota : S^n \hookrightarrow \mathbb{R}^{n+1}$ the inclusion, $\iota \circ A = L \circ \iota$, so by the chain rule $d\iota\, dA_p = dL\, d\iota$. With tangent vectors to $S^n$ regarded as vectors of $\mathbb{R}^{n+1}$, $T_pS^n = p^\perp = T_{-p}S^n$ (Theorem [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]]), and
>
> $$
> dA_p(v) = -v \qquad (v \in T_pS^n) .
> $$
>
> *The sign.* Let $(v^1, \ldots, v^n)$ be a positive basis of $T_pS^n$. Its image $(-v^1, \ldots, -v^n)$ is a basis of $T_{-p}S^n$, positive if and only if $\det(-p, -v^1, \ldots, -v^n) > 0$. Multiplying each of the $n + 1$ columns by $-1$,
>
> $$
> \det\big( -p, -v^1, \ldots, -v^n \big) = (-1)^{n+1} \det\big( p, v^1, \ldots, v^n \big) .
> $$
>
> So $dA_p$ maps positive bases to positive bases if $n$ is odd and to negative bases if $n$ is even, at every $p$ (Definition [[§93 Orientation-Preserving Maps#^def-93-2|§93.2]]).

^pf-ex-93-1

*Uses:* [[§92 Orientation Forms#^ex-92-1|Ex. §92.1]], [[§92 Orientation Forms#^prop-92-2|§92.2]], [[§93 Orientation-Preserving Maps#^lem-93-1|§93.1]], [[§37 Regular Submanifolds#^lem-37-5|§37.5]], [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]], [[§93 Orientation-Preserving Maps#^def-93-2|Def. §93.2]]

![[m591-92-2.svg]]

*(Not from the assignment; figure added.)* Example [[§93 Orientation-Preserving Maps#^ex-93-1|§93.1]]. Gray: the outward normal, which is the first column of the determinant. Left, $n = 1$: at $-p$ the image $-v$ again turns counterclockwise, so a positive basis goes to a positive one and $A$ preserves orientation. Right, $n = 2$, in perspective, with $v^1$ pointing away from the viewer and $-v^1$ toward the viewer: the normal and both tangent vectors change sign, an odd number of columns, so a positive basis (blue) goes to a negative one (red).

The assignment orients $S^n$ as the boundary of the unit ball. Orientations of boundaries come with Stokes' theorem: the boundary orientation puts an outward vector first (Proposition [[§101 Orientation of Manifolds with Boundary#^prop-101-1|§101.1]]), and the outward normal at $p$ is $p$ itself, so it is the orientation used here. For a map of $S^n$ to itself, preserving or reversing orientation does not depend on which of the two orientations is used, as long as source and target get the same one: reversing both changes the sign of positivity twice.

> [!example] Example §93.2: Even-Dimensional Real Projective Spaces Are Not Orientable
> Let $n \ge 2$ be even. Then $\mathbb{RP}^n$ is not orientable.
>
> *Source: not from lecture · filled in*
>
> *Lee: Example 15.37 (with Problem 15-3)*

^ex-93-2

> [!proof]+ Working out the example
> *(Not from lecture; filled in from Example [[§93 Orientation-Preserving Maps#^ex-93-1|§93.1]].)* Suppose, to the contrary, that $\mathbb{RP}^n$ is orientable. By Corollary [[§92 Orientation Forms#^cor-92-3|§92.3]] there is $\mu \in \Omega^n(\mathbb{RP}^n)$ that vanishes nowhere, and by Proposition [[§92 Orientation Forms#^prop-92-2|§92.2]] $\mu$ is an orientation form for an orientation of $\mathbb{RP}^n$.
>
> *Two forms on $S^n$.* The projection $\pi : S^n \to \mathbb{RP}^n$, $\pi(x) = [x]$, is a local diffeomorphism (Example [[§35 Local Diffeomorphisms#^ex-35-4|§35.4]]), so $\pi^{\ast}\mu \in \Omega^n(S^n)$ vanishes nowhere (Lemma [[§93 Orientation-Preserving Maps#^lem-93-8|§93.8]](1)). Let $\nu$ be the form of Example [[§93 Orientation-Preserving Maps#^ex-93-1|§93.1]], $\nu_p(v^1, \ldots, v^n) = 2 \det(p, v^1, \ldots, v^n)$, which also vanishes nowhere. By Lemma [[§87 Cartan's Magic Formula#^lem-87-4|§87.4]] there is a smooth function $f$ on $S^n$ with $\pi^{\ast}\mu = f\,\nu$, and $f$ vanishes nowhere because $\pi^{\ast}\mu$ does.
>
> *$f(-p) = -f(p)$.* Let $A(p) = -p$ be the antipodal map. Since $[-x] = [x]$, $\pi \circ A = \pi$, so by Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]](1)
>
> $$
> A^{\ast}(\pi^{\ast}\mu) = (\pi \circ A)^{\ast}\mu = \pi^{\ast}\mu .
> $$
>
> On the other hand, let $p \in S^n$ and $(v^1, \ldots, v^n)$ a basis of $T_pS^n$. By the definition of the pullback (Definition [[§80 Differential Forms on Manifolds#^def-80-9|§80.9]]) and $dA_p(v) = -v$ (proof of Example [[§93 Orientation-Preserving Maps#^ex-93-1|§93.1]]),
>
> $$
> \begin{aligned}(A^{\ast}\nu)_p\big(v^1, \ldots, v^n\big) &= \nu_{-p}\big(-v^1, \ldots, -v^n\big) = 2 \det\big(-p, -v^1, \ldots, -v^n\big) \\
> &= (-1)^{n+1}\, 2 \det\big(p, v^1, \ldots, v^n\big) = -\nu_p\big(v^1, \ldots, v^n\big) ,\end{aligned}
> $$
>
> since $n + 1$ is odd. So $A^{\ast}\nu = -\nu$, and by Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]](2)
>
> $$
> f\,\nu = \pi^{\ast}\mu = A^{\ast}(f\,\nu) = (f \circ A)\, A^{\ast}\nu = -(f \circ A)\,\nu .
> $$
>
> By the uniqueness in Lemma [[§87 Cartan's Magic Formula#^lem-87-4|§87.4]], $f = -(f \circ A)$, that is, $f(-p) = -f(p)$ for every $p \in S^n$.
>
> *A contradiction.* Fix $p \in S^n$ and a unit vector $q \in \mathbb{R}^{n+1}$ orthogonal to $p$ (it exists since $n + 1 \ge 2$). The curve $\gamma(t) = \cos t\; p + \sin t\; q$, $t \in [0, \pi]$, is continuous with values in $S^n$, since $|\gamma(t)|^2 = \cos^2 t + \sin^2 t = 1$ by $p \perp q$, and it runs from $\gamma(0) = p$ to $\gamma(\pi) = -p$. The continuous function $f \circ \gamma$ takes the values $f(p)$ and $-f(p)$, of opposite signs, at the ends of $[0, \pi]$, so by the intermediate value theorem it vanishes at some $t$. This contradicts $f(\gamma(t)) \neq 0$. Hence $\mathbb{RP}^n$ is not orientable.

^pf-ex-93-2

*Uses:* [[§93 Orientation-Preserving Maps#^ex-93-1|Ex. §93.1]], [[§92 Orientation Forms#^cor-92-3|§92.3]], [[§92 Orientation Forms#^prop-92-2|§92.2]], [[§35 Local Diffeomorphisms#^ex-35-4|Ex. §35.4]], [[§93 Orientation-Preserving Maps#^lem-93-8|§93.8]], [[§87 Cartan's Magic Formula#^lem-87-4|§87.4]], [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§80 Differential Forms on Manifolds#^def-80-9|Def. §80.9]], [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]]

For odd $n$ the same computation gives $A^{\ast}\nu = \nu$ and no contradiction; $\mathbb{RP}^n$ is then orientable (Lee, Example 15.37), which is not proved in these notes.
