---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 92
tags: [differentiable-manifolds, math591]
---
← [[§91 Integration of Forms on Oriented Manifolds]] · ↑ [[· 13 Orientation and Integration]] · [[§93 Orientation-Preserving Maps]] →

*Stage: forms — An oriented manifold has a top-degree form that is positive on every positive coordinate frame, and conversely a nowhere-vanishing top-degree form determines a unique orientation: orientable means having such a form. Examples: regular level sets and Lie groups. Pointwise, an orientation is one of the two classes of ordered bases.*

*(Lecture 36.)* Back to orientability. The definition by atlases is unwieldy: it asks for the existence of a complicated atlas. There is an equivalent definition using *orientation forms*. Throughout, $(M, \mathcal{A})$ is an oriented manifold of dimension $m \ge 1$, with positive charts $\varphi_\alpha = (x_\alpha^1, \ldots, x_\alpha^m)$, $\alpha \in \mathcal{A}$. For a chart, $\nu\big(\frac{\partial}{\partial x_\alpha^1}, \ldots, \frac{\partial}{\partial x_\alpha^m}\big)$ is the function on $U_\alpha$ obtained by evaluating $\nu$ on the moving frame of the chart, a multiple contraction (Proposition [[§84 Contraction by Vector Fields#^prop-84-2|§84.2]]).

> [!theorem] Lemma §92.1: Orientation Forms Exist
> Let $(M, \mathcal{A})$ be an oriented manifold.
>
> 1. There exists $\nu \in \Omega^m(M)$ such that for every $\alpha \in \mathcal{A}$,
>
> $$
> (\ast\ast) \qquad \nu\Big( \frac{\partial}{\partial x_\alpha^1}, \ldots, \frac{\partial}{\partial x_\alpha^m} \Big) > 0 \quad \text{on } U_\alpha .
> $$
>
> 2. If $\nu_1, \nu_2$ are any two such forms, there is $f \in C^\infty(M)$ with $f > 0$ and $\nu_2 = f\, \nu_1$.
>
> *Source: Lecture 36 · filled in*
>
> *Lee: Proposition 15.5; Proposition 15.6*

^lem-92-1

> [!proof]+ Proof
> *(Lecture 36; the check of $(\ast\ast)$ was left as an exercise and answered in class; details filled in.)*
>
> (1) *Existence.* Let $(\chi_\alpha)_{\alpha \in \mathcal{A}}$ be a partition of unity subordinate to the cover $\{U_\alpha\}_{\alpha \in \mathcal{A}}$ (Theorem [[§65 Partitions of Unity#^thm-65-7|§65.7]]), and put
>
> $$
> \nu = \sum_{\alpha \in \mathcal{A}} \chi_\alpha\; dx_\alpha^1 \wedge \cdots \wedge dx_\alpha^m .
> $$
>
> On each coordinate patch, $dx_\alpha^1 \wedge \cdots \wedge dx_\alpha^m$ is a smooth form on $U_\alpha$, which evaluates to $1$ on the frame of $\varphi_\alpha$ (Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]]). *(Filled in.)* Each term, extended by zero outside $U_\alpha$, is smooth on $M$, because $\operatorname{supp}\chi_\alpha$ is closed in $M$ and contained in $U_\alpha$ (the open sets $U_\alpha$ and $M \setminus \operatorname{supp}\chi_\alpha$ cover $M$; on the first the term is a smooth form, on the second it is $0$; Definition [[§80 Differential Forms on Manifolds#^def-80-4|§80.4]]). The sum is locally finite, since the supports of the $\chi_\alpha$ are (Definition [[§65 Partitions of Unity#^def-65-2|§65.2]](2)): near each point only finitely many terms are nonzero. So $\nu$ is well defined and smooth.
>
> *Checking $(\ast\ast)$.* Fix $\beta \in \mathcal{A}$ and $p \in U_\beta$. On an overlap there are contributions from other coordinate systems: for every $\alpha$ with $p \in U_\alpha$, Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]] and Proposition [[§32 The Cotangent Space#^prop-32-2|§32.2]] give
>
> $$
> \big( dx_\alpha^1 \wedge \cdots \wedge dx_\alpha^m \big)\Big( \frac{\partial}{\partial x_\beta^1}, \ldots, \frac{\partial}{\partial x_\beta^m} \Big)(p) = \det\Big( \frac{\partial x_\alpha^i}{\partial x_\beta^j}(p) \Big)_{i, j} = \det\big( \varphi_\alpha \circ \varphi_\beta^{-1} \big)'\big(\varphi_\beta(p)\big) > 0 ,
> $$
>
> the Jacobian of the transition map, which is positive because the transition maps are orientation preserving. In other words, the change of basis matrix from the frame $\partial/\partial x_\beta$ to the frame $\partial/\partial x_\alpha$ has positive determinant, and when it is applied inside the form the determinant comes out. Hence
>
> $$
> \nu\Big( \frac{\partial}{\partial x_\beta^1}, \ldots, \frac{\partial}{\partial x_\beta^m} \Big)(p) = \sum_{\alpha : p \in U_\alpha} \chi_\alpha(p)\, \det\Big( \frac{\partial x_\alpha^i}{\partial x_\beta^j}(p) \Big) > 0 ,
> $$
>
> a sum of nonnegative terms, at least one of them positive, since $\chi_\alpha \ge 0$ and $\sum_\alpha \chi_\alpha(p) = 1$.
>
> (2) At every $p$, $\Lambda^m T_p^{\ast}M$ is one-dimensional (Proposition [[§75 Multilinear Algebra#^prop-75-6|§75.6]]), and $(\nu_1)_p \neq 0$ by $(\ast\ast)$, so $(\nu_2)_p = f(p)\, (\nu_1)_p$ for a unique number $f(p)$. *(Filled in.)* On $U_\alpha$, evaluating both forms on the frame of the chart,
>
> $$
> f = \frac{\nu_2\big(\partial/\partial x_\alpha^1, \ldots, \partial/\partial x_\alpha^m\big)}{\nu_1\big(\partial/\partial x_\alpha^1, \ldots, \partial/\partial x_\alpha^m\big)} ,
> $$
>
> a quotient of positive smooth functions; so $f$ is smooth and positive.

^pf-92-1

*Uses:* [[§65 Partitions of Unity#^thm-65-7|§65.7]], [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§32 The Cotangent Space#^prop-32-2|§32.2]], [[§75 Multilinear Algebra#^prop-75-6|§75.6]], [[§80 Differential Forms on Manifolds#^def-80-4|Def. §80.4]], [[§65 Partitions of Unity#^def-65-2|Def. §65.2]]

> [!definition] Definition §92.1: Orientation Form
> Any $\nu \in \Omega^m(M)$ with property $(\ast\ast)$ of Lemma [[§92 Orientation Forms#^lem-92-1|§92.1]] is called an **orientation form** for $(M, \mathcal{A})$.
>
> *Source: Lecture 36*
>
> *Lee: Ch. 15, Orientations of Manifolds (orientation form)*

^def-92-1

> [!remark]- Connections
> - The volume form of an open subset of $\mathbb{R}^m$ is an orientation form for the atlas of the identity chart: [[§86 Lie Derivatives of Forms#^def-86-4|Def. §86.4]]; the area form of a surface with a unit normal: [[§80 Differential Forms on Manifolds#^def-80-10|Def. §80.10]], nowhere zero by [[§80 Differential Forms on Manifolds#^lem-80-9|Lem. §80.9]].
> - A symplectic form $\omega$ on a $2m$-dimensional manifold is non-degenerate at each point: [[§81 The Exterior Derivative#^def-81-6|Def. §81.6]].

An orientation form vanishes nowhere, since at each point it is nonzero on a basis. Conversely, and this is why the formulation is so nice:

> [!theorem] Proposition §92.2: A Nowhere-Vanishing Form Determines an Orientation
> Let $\nu \in \Omega^m(M)$ with $\nu_p \neq 0 \in \Lambda^m T_p^{\ast}M$ for every $p \in M$. Then $M$ is orientable, and there is a unique orientation of $M$ for which $\nu$ is an orientation form, namely the set of smooth charts on whose coordinate frame $\nu$ is positive:
>
> $$
> \mathcal{A}_\nu = \Big\{ \big(U, (x^1, \ldots, x^m)\big) \text{ smooth chart of } M : \nu\Big(\frac{\partial}{\partial x^1}, \ldots, \frac{\partial}{\partial x^m}\Big) > 0 \text{ on } U \Big\} .
> $$
>
> *Source: Lecture 36 · filled in*
>
> *Lee: Proposition 15.5*

^prop-92-2

> [!proof]+ Proof
> *(Lecture 36: the positive charts have to be singled out; details filled in.)* Let $\mathcal{A}_\nu$ be the set of the statement, and call its charts *positive*: a smooth chart $\varphi = (x^1, \ldots, x^m)$ is positive if and only if $\nu\big(\frac{\partial}{\partial x^1}, \ldots, \frac{\partial}{\partial x^m}\big) > 0$ on its domain. It remains to show that $\mathcal{A}_\nu$ is an orientation and the only one for which $\nu$ is an orientation form.
>
> *Enough charts* *(a question in class)*. Let $p \in M$ and take a chart at $p$ with connected domain. The function $\nu(\partial_{x^1}, \ldots, \partial_{x^m})$ is continuous and nowhere zero there, so it has one sign. If the sign is negative, relabel the first two coordinates, which changes the sign (the evaluation is alternating); for $m = 1$, replace $x^1$ by $-x^1$. So every chart with connected domain is positive or becomes positive after this change, and $\mathcal{A}_\nu$ is an atlas.
>
> *Transition maps.* By the argument of the proof of Lemma [[§92 Orientation Forms#^lem-92-1|§92.1]](1): if $\varphi_\alpha, \varphi_\beta \in \mathcal{A}_\nu$ and $p \in U_\alpha \cap U_\beta$, then $\frac{\partial}{\partial x_\beta^j} = \sum_i \frac{\partial x_\alpha^i}{\partial x_\beta^j}\, \frac{\partial}{\partial x_\alpha^i}$ (the universal formula of Theorem [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-8|§29.8]], applied to $D = \partial/\partial x_\beta^j|_p$ in the chart $\varphi_\alpha$), and since $\nu_p$ is an alternating $m$-form on an $m$-dimensional space (Proposition [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]]),
>
> $$
> \nu\Big( \frac{\partial}{\partial x_\beta^1}, \ldots, \frac{\partial}{\partial x_\beta^m} \Big) = \det\Big( \frac{\partial x_\alpha^i}{\partial x_\beta^j} \Big)\; \nu\Big( \frac{\partial}{\partial x_\alpha^1}, \ldots, \frac{\partial}{\partial x_\alpha^m} \Big)
> $$
>
> at $p$. Both evaluations are positive, so the Jacobian of $\varphi_\alpha \circ \varphi_\beta^{-1}$ is positive: $\mathcal{A}_\nu$ is an oriented atlas.
>
> *Maximal.* If a chart $\varphi$ has o.p. transition maps with all charts of $\mathcal{A}_\nu$, the same identity, with a positive chart $\varphi_\alpha$ at each point, shows that $\varphi$ is positive. So $\mathcal{A}_\nu$ is an orientation, and $\nu$ is an orientation form for it by definition. *Unique.* If $\nu$ is an orientation form for an orientation $\mathcal{A}'$, every chart of $\mathcal{A}'$ is positive, so $\mathcal{A}' \subseteq \mathcal{A}_\nu$, and $\mathcal{A}' = \mathcal{A}_\nu$ by the maximality of $\mathcal{A}'$.

^pf-92-2

*Uses:* [[§29 Coordinate Derivations and the Basis Theorem#^thm-29-8|§29.8]], [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]], [[§92 Orientation Forms#^lem-92-1|§92.1]]

> [!theorem] Corollary §92.3: Orientability and Nowhere-Vanishing Forms
> $M$ is orientable if and only if there exists a nowhere-vanishing smooth top-degree form $\nu \in \Omega^m(M)$.
>
> *Source: Lecture 36*
>
> *Lee: Proposition 15.5*

^cor-92-3

> [!proof]+ Proof
> If $M$ is orientable, an orientation form (Lemma [[§92 Orientation Forms#^lem-92-1|§92.1]]) vanishes nowhere; the converse is Proposition [[§92 Orientation Forms#^prop-92-2|§92.2]].

^pf-92-3

*Uses:* [[§92 Orientation Forms#^lem-92-1|§92.1]], [[§92 Orientation Forms#^prop-92-2|§92.2]]

So the complicated existence of an atlas reduces to the existence of a single form, and this gives a better sense of how to show that something is orientable.

> [!theorem] Proposition §92.4: A Connected Orientable Manifold Has Two Orientations
> Let $M$ be orientable, of dimension $m \ge 1$.
>
> 1. If $M$ is connected and $\nu$ is an orientation form for an orientation $\mathcal{A}$, then $M$ has exactly two orientations: $\mathcal{A} = \mathcal{A}_\nu$ and $\mathcal{A}_{-\nu}$, in the notation of Proposition [[§92 Orientation Forms#^prop-92-2|§92.2]].
> 2. If $M$ has $n$ connected components, it has exactly $2^n$ orientations.
>
> *Source: Lecture 36 · proof filled in*
>
> *Lee: Proposition 15.9*

^prop-92-4

> [!proof]+ Proof
> *(Announced in Lecture 36 for later; filled in from the orientation forms.)* *(1)* $-\nu$ vanishes nowhere, so $\mathcal{A}_{-\nu}$ is an orientation, and $\mathcal{A}_\nu = \mathcal{A}$ by the uniqueness in Proposition [[§92 Orientation Forms#^prop-92-2|§92.2]]. They are different: a chart cannot be positive for both $\nu$ and $-\nu$. Let $\mathcal{A}'$ be any orientation, with an orientation form $\nu'$. As in Lemma [[§92 Orientation Forms#^lem-92-1|§92.1]](2), $\nu' = f\nu$ with $f$ smooth and nowhere zero ($f = \nu'(\partial_{x^1}, \ldots)/\nu(\partial_{x^1}, \ldots)$ in any chart). Since $M$ is connected and $f$ is continuous, $f > 0$ everywhere or $f < 0$ everywhere. If $f > 0$, every chart positive for $\nu'$ is positive for $\nu$, so $\mathcal{A}' \subseteq \mathcal{A}_\nu$, and $\mathcal{A}' = \mathcal{A}_\nu$ by maximality; if $f < 0$, likewise $\mathcal{A}' = \mathcal{A}_{-\nu}$.
>
> *(2)* Let $M_1, \ldots, M_n$ be the components; they are open (Corollary [[§2 Topological Manifolds#^cor-2-9|§2.9]]), and each is orientable: restrict a nowhere-vanishing top-degree form of $M$ (Corollary [[§92 Orientation Forms#^cor-92-3|§92.3]]). By Proposition [[§92 Orientation Forms#^prop-92-2|§92.2]], the orientations of $M$ correspond to the nowhere-vanishing forms $\nu' \in \Omega^m(M)$ up to multiplication by positive functions, and as in (1), $\nu' = f\nu$ for a fixed orientation form $\nu$ and a smooth nowhere-zero $f$, which has a constant sign on each $M_i$. Two such forms give the same orientation exactly when their $f$'s have the same sign on every component, and every choice of signs occurs (take $f = \pm 1$ on each $M_i$, a smooth function because the $M_i$ are open). So there are $2^n$ orientations.

^pf-92-4

*Uses:* [[§92 Orientation Forms#^prop-92-2|§92.2]], [[§92 Orientation Forms#^lem-92-1|§92.1]], [[§2 Topological Manifolds#^cor-2-9|§2.9]], [[§92 Orientation Forms#^cor-92-3|§92.3]]

*Examples of orientable manifolds.* The first one: the regular level sets of the beginning of the semester (Theorem [[§7 The Regular Value Theorem#^thm-7-6|§7.6]]). The domain of $F$ could also be just an open set.

> [!example] Example §92.1: Regular Level Sets Are Orientable
> Let $F = (F^1, \ldots, F^k) : \mathbb{R}^{m+k} \to \mathbb{R}^k$ be smooth and $c \in \mathbb{R}^k$ a regular value, so that $M = F^{-1}(c)$ is an $m$-dimensional manifold, with $T_pM = \ker F'(p) \subseteq \mathbb{R}^{m+k}$ (Theorem [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]]). For $p \in M$ and $v^1, \ldots, v^m \in T_pM$, thought of as vectors in the ambient space, define
>
> $$
> \nu_p\big(v^1, \ldots, v^m\big) = \det\big( \nabla F^1(p), \ldots, \nabla F^k(p), v^1, \ldots, v^m \big) ,
> $$
>
> the $(m+k) \times (m+k)$ determinant of the matrix with these columns. Then $\nu$ is a nowhere-vanishing smooth $m$-form on $M$, so $M$ is orientable.
>
> *Source: Lecture 36*
>
> *Lee: Proposition 15.23 ($k = 1$); Proposition 15.21 (a hypersurface with a transverse field)*

^ex-92-1

> [!proof]+ Justification
> *(Lecture 36: the gradients are linearly independent because $c$ is a regular value, so $\nu$ vanishes nowhere; details filled in.)* $\nu_p$ is multilinear and alternating in $(v^1, \ldots, v^m)$, because the determinant is linear in each column and changes sign when two columns are exchanged. *Nowhere vanishing.* The gradients $\nabla F^i(p)$ are the rows of $F'(p)$, which has rank $k$, so they are linearly independent; and $T_pM = \ker F'(p)$ consists of the vectors orthogonal to all of them. Let $v^1, \ldots, v^m$ be a basis of $T_pM$. If $\sum_i a_i \nabla F^i(p) + \sum_j b_j v^j = 0$, the first sum is orthogonal to $T_pM$ and equals minus the second, which lies in $T_pM$; so both vanish, and all $a_i$ and $b_j$ are zero. The $m + k$ columns are linearly independent and $\nu_p \neq 0$. *Smooth.* On $\mathbb{R}^{m+k}$ the same formula, with $v^j \in \mathbb{R}^{m+k}$, defines an $m$-form $\tilde\nu$. It is a repeated contraction of the volume form (Definition [[§86 Lie Derivatives of Forms#^def-86-4|§86.4]]) by the smooth vector fields $\nabla F^1, \ldots, \nabla F^k$:
>
> $$
> \tilde\nu = \iota_{\nabla F^k} \cdots \iota_{\nabla F^1}\big( dx^1 \wedge \cdots \wedge dx^{m+k} \big) ,
> $$
>
> since each contraction inserts its field in the first free slot (Definition [[§84 Contraction by Vector Fields#^def-84-1|§84.1]]), and the volume form on $m + k$ vectors is the determinant of the matrix with these columns (Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]]). So $\tilde\nu$ is smooth (Lemma [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]]), and $\nu = \iota^{\ast}\tilde\nu$ for the inclusion $\iota : M \hookrightarrow \mathbb{R}^{m+k}$ is smooth (Proposition [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]](5)).

^pf-ex-92-1

*Uses:* [[§86 Lie Derivatives of Forms#^def-86-4|Def. §86.4]], [[§84 Contraction by Vector Fields#^def-84-1|Def. §84.1]], [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]], [[§80 Differential Forms on Manifolds#^prop-80-7|§80.7]]

![[m591-84-3.svg]]

*(Figure after the board; $k = 1$, $m = 2$.)* Example [[§92 Orientation Forms#^ex-92-1|§92.1]]: the gradient is normal to the level set, and $\nu_p(v^1, v^2) = \det\big(\nabla F(p), v^1, v^2\big)$ is the signed volume of the parallelepiped spanned by the normal and the two tangent vectors; it is nonzero exactly when $v^1, v^2$ is a basis of $T_pM$.

For $k = 1$ this is the construction of the area form of Assignment 9 (Definition [[§80 Differential Forms on Manifolds#^def-80-10|§80.10]]), where instead of the gradient of a single function there was a unit normal: for a surface $M = F^{-1}(c) \subseteq \mathbb{R}^3$ with $\mathbf{n} = \nabla F/|\nabla F|$, moving the first column to the last place is an even permutation of three columns, so $\nu_p(v, w) = \det(\nabla F(p), v, w) = |\nabla F(p)|\, \det(v, w, \mathbf{n}_p)$, and $\nu = |\nabla F|\, \alpha$. For instance, the spheres $S^m = F^{-1}(1)$, $F(x) = |x|^2$, are orientable.

> [!remark] Remark: The Klein Bottle
> The Klein bottle is not orientable; this has not been proved in the course. It can be embedded in $\mathbb{R}^4$. By Example [[§92 Orientation Forms#^ex-92-1|§92.1]], an embedded Klein bottle therefore cannot be written as $F^{-1}(c)$ for a regular value $c$ of a smooth $F : \mathbb{R}^4 \to \mathbb{R}^2$. Results of this kind are a first use of orientability.
>
> *Source: Lecture 36 · stated, not proved*

^rem-92-1

![[m591-84-a1.gif|600]]

*(Not from lecture; animation added, vault only.)* A frame $(v^1, v^2)$, with $v^1$ along the core circle (blue) and $v^2$ across the band (red), carried once around. On the cylinder it returns to the frame it started as (grey: the starting $v^2$). On the Möbius band $v^2$ returns reversed, so the frame has passed to the other class of ordered bases ([[§92 Orientation Forms#^def-92-2|Def. §92.2]]): no choice of positive bases can be made consistently around the band. The Möbius band, like the Klein bottle, which contains one, is not orientable; the notes state this without proof.

> [!example] Example §92.2: Lie Groups Are Orientable
> Let $G$ be a Lie group of dimension $m$ with Lie algebra $\mathfrak{g} = T_eG$. Take a nonzero $\nu_e \in \Lambda^m\mathfrak{g}^{\ast}$ and extend $\nu_e$ to a left-invariant form $\nu$ (Proposition [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-3|§85.3]], from the homework). It never vanishes, so $G$ is orientable.
>
> *Source: Lecture 36*
>
> *Lee: Proposition 15.19*

^ex-92-2

> [!remark]- Connections
> - Left-invariant forms and the isomorphism with $\Lambda^k\mathfrak{g}^{\ast}$, Assignment 9: [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-3|Prop. §85.3]], [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|Lem. §85.1]].

> [!proof]+ Justification
> *(Filled in.)* By Proposition [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-3|§85.3]], $\nu = \omega^{\nu_e}$ is smooth, with $\nu_g = \big(d(L_{g^{-1}})_g\big)^{\ast}\nu_e$. Since $d(L_{g^{-1}})_g$ is an isomorphism (Lemma [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]](2)), it carries a basis of $T_gG$ to a basis of $\mathfrak{g}$, on which $\nu_e \neq 0$ is nonzero; so $\nu_g \neq 0$. Apply Corollary [[§92 Orientation Forms#^cor-92-3|§92.3]].

^pf-ex-92-2

*Uses:* [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^prop-85-3|§85.3]], [[§85 Left-Invariant Forms and Lie Algebra Cohomology#^lem-85-1|§85.1]], [[§92 Orientation Forms#^cor-92-3|§92.3]]

**Transcription note (Lecture 36).** The handwritten notes write $\nu_e \in \Lambda^m \mathfrak{g}$; a top-degree form at $e$ is an element of $\Lambda^m\mathfrak{g}^{\ast} = \Lambda^m T_e^{\ast}G$.

> [!theorem] Lemma §92.5: The Jacobians of the Transition Maps of $TM$ and $T^{\ast}M$
> Let $(U, \varphi = (x^i))$ and $(V, \psi = (y^j))$ be smooth charts of $M$, of dimension $m \ge 1$, with $U \cap V \neq \varnothing$, and let $\tau = \psi \circ \varphi^{-1} : \varphi(U \cap V) \to \psi(U \cap V)$ be their transition map.
>
> 1. The transition map $\tilde\psi \circ \tilde\varphi^{-1}$ of the charts of $TM$ (Proposition [[§51 The Tangent Bundle#^prop-51-3|§51.3]]) has Jacobian determinant $\big(\det \tau'(r)\big)^2 > 0$ at every point $(r, v)$ of $\varphi(U \cap V) \times \mathbb{R}^m$.
> 2. The transition map $\hat\psi \circ \hat\varphi^{-1}$ of the charts of $T^{\ast}M$ (Proposition [[§52 The Cotangent Bundle#^prop-52-1|§52.1]]) has Jacobian determinant $1$ at every point $(r, \xi)$ of $\varphi(U \cap V) \times \mathbb{R}^m$.
>
> *Source: Assignment 11, Problem 1 · submitted solution*

^lem-92-5

> [!proof]+ Proof
> (1) For $p = \varphi^{-1}(r)$, the derivatives of $y^j$ in the chart $\varphi$ are those of its coordinate representation $y^j \circ \varphi^{-1} = \tau^j$ (Definition [[§29 Coordinate Derivations and the Basis Theorem#^def-29-3|§29.3]]): $\frac{\partial y^j}{\partial x^i}(p) = \frac{\partial \tau^j}{\partial r^i}(r)$. So by Proposition [[§51 The Tangent Bundle#^prop-51-3|§51.3]],
>
> $$
> \tilde\psi \circ \tilde\varphi^{-1}(r, v) = \big( \tau(r), \sigma(r, v) \big) , \qquad \sigma^j(r, v) = \sum_{i=1}^m \frac{\partial \tau^j}{\partial r^i}(r)\, v^i .
> $$
>
> Its Jacobian is the $2m \times 2m$ matrix with $m \times m$ blocks
>
> $$
> \begin{pmatrix} \partial \tau / \partial r & \partial \tau / \partial v \\ \partial \sigma / \partial r & \partial \sigma / \partial v \end{pmatrix} = \begin{pmatrix} \tau'(r) & 0 \\ C(r, v) & \tau'(r) \end{pmatrix} , \qquad C(r, v)_{jk} = \sum_{i=1}^m \frac{\partial^2 \tau^j}{\partial r^k\, \partial r^i}(r)\, v^i ,
> $$
>
> because $\tau(r)$ does not depend on $v$, and $\sigma$ is linear in $v$ with coefficient matrix $\tau'(r)$. The determinant of a block lower-triangular matrix is the product of the determinants of its diagonal blocks, so the Jacobian determinant is $\big(\det \tau'(r)\big)^2$; the block $C(r, v)$ does not enter. Finally, $\tau$ has the smooth inverse $\varphi \circ \psi^{-1}$, so the chain rule gives $(\varphi \circ \psi^{-1})'(\tau(r))\, \tau'(r) = I$, hence $\det \tau'(r) \neq 0$ and the square is positive.
>
> (2) *(Not from the assignment.)* By Proposition [[§52 The Cotangent Bundle#^prop-52-1|§52.1]], with $p = \varphi^{-1}(r)$, the transition map is $(r, \xi) \mapsto \big(\tau(r), B(r)\, \xi\big)$, where $B(r)$ has the entry $\frac{\partial x^i}{\partial y^j}(p)$ in row $j$ and column $i$. The matrix with entry $\frac{\partial x^i}{\partial y^j}(p)$ in row $i$ and column $j$ is the Jacobian of $\varphi \circ \psi^{-1}$ at $\psi(p) = \tau(r)$, as in (1), and by the chain rule it is $\tau'(r)^{-1}$. So $B(r) = \big(\tau'(r)^{-1}\big)^{\mathsf T}$ and $\det B(r) = 1 / \det \tau'(r)$. As in (1), the Jacobian of the transition map is block lower triangular, now with diagonal blocks $\tau'(r)$ and $B(r)$, so its determinant is $\det \tau'(r) \cdot \det B(r) = 1$.

^pf-92-5

*Uses:* [[§29 Coordinate Derivations and the Basis Theorem#^def-29-3|Def. §29.3]], [[§51 The Tangent Bundle#^prop-51-3|§51.3]], [[§52 The Cotangent Bundle#^prop-52-1|§52.1]]

> [!theorem] Proposition §92.6: Tangent and Cotangent Bundles Are Orientable
> For any manifold $M$, orientable or not, the manifolds $TM$ and $T^{\ast}M$ are orientable.
>
> *Source: Lecture 36 · Assignment 11, Problem 1*

^prop-92-6

> [!proof]+ Proof
> *(For $TM$ the submitted solution; for $T^{\ast}M$ filled in.)* If $m = 0$, then $T_pM = 0$ and $T_p^{\ast}M = 0$ for every $p$, so $TM$ and $T^{\ast}M$ are $0$-manifolds, which are orientable: an orientation assigns a sign to each point. *(Definitions [[§90 Orientability#^def-90-2|§90.2]]–[[§90 Orientability#^def-90-4|§90.4]] are made for dimension $m \ge 1$; for $0$-manifolds this sentence uses Lee's convention, Ch. 15, *Orientations of Manifolds*: an orientation of a $0$-manifold is a choice of sign $\pm 1$ at each point, and every $0$-manifold is orientable.)* Let $m \ge 1$. The charts $(TU, \tilde\varphi)$, as $(U, \varphi)$ ranges over the smooth charts of $M$, form a smooth atlas of $TM$ (Proposition [[§51 The Tangent Bundle#^prop-51-4|§51.4]]). By Lemma [[§92 Orientation Forms#^lem-92-5|§92.5]](1), every transition map between two of them has positive Jacobian determinant at every point of its domain, so they form an oriented atlas (Definition [[§90 Orientability#^def-90-2|§90.2]]). An oriented atlas determines an orientation (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-3|§91.3]]), so $TM$ is orientable (Definition [[§90 Orientability#^def-90-4|§90.4]]), with every chart $\tilde\varphi$ positive. For $T^{\ast}M$, the charts $(T^{\ast}U, \hat\varphi)$ form a smooth atlas (Proposition [[§52 The Cotangent Bundle#^prop-52-2|§52.2]]), and by Lemma [[§92 Orientation Forms#^lem-92-5|§92.5]](2) their transition maps have Jacobian determinant $1 > 0$; the same argument applies.

^pf-92-6

*Uses:* [[§51 The Tangent Bundle#^prop-51-4|§51.4]], [[§92 Orientation Forms#^lem-92-5|§92.5]], [[§90 Orientability#^def-90-2|Def. §90.2]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-3|§91.3]], [[§90 Orientability#^def-90-4|Def. §90.4]], [[§52 The Cotangent Bundle#^prop-52-2|§52.2]]

*More thoughts on orientability.* Orientability is a little subtle. For a surface, one can think of an orientation as a sense of rotation, chosen consistently from point to point: the kind of thing one does with Stokes' theorem, going around a curve one way. To make this precise, think in terms of bases of tangent spaces. Let $V$ be an abstract $m$-dimensional vector space, $m \ge 1$, and let

$$
\mathcal{B} = \{ \text{all ordered bases } (b_1, \ldots, b_m) \text{ of } V \} \subseteq V^m = V \times \cdots \times V .
$$

An element of $\mathcal{B}$ is an $m$-tuple of linearly independent vectors; the order matters. $\mathcal{B}$ is open in $V^m$.

> [!definition] Definition §92.2: Consistently Oriented Bases
> Two ordered bases $(b_1, \ldots, b_m)$ and $(f_1, \ldots, f_m)$ of $V$ are **equivalent**, or *consistently oriented*, written $(b_1, \ldots, b_m) \sim (f_1, \ldots, f_m)$, if the change of basis matrix has positive determinant: writing $b_i = \sum_j a_i^{\,j} f_j$ with $a_i^{\,j} \in \mathbb{R}$, $\det\big(a_i^{\,j}\big) > 0$.
>
> *Source: Lecture 36*
>
> *Lee: Ch. 15, Orientations of Vector Spaces*

^def-92-2

> [!theorem] Proposition §92.7: Two Classes of Bases
> Let $V$ be a real vector space of dimension $m \ge 1$ and $\mathcal{B}$ the set of its ordered bases.
>
> 1. $\sim$ is an equivalence relation on $\mathcal{B}$ with exactly two equivalence classes.
> 2. If $\nu \in \Lambda^m V^{\ast}$ is nonzero, the bases with $\nu(b_1, \ldots, b_m) > 0$ form one class: a nonzero top-degree form picks one of the two classes by the positivity condition.
> 3. Each class is open and closed in $\mathcal{B}$. So $\mathcal{B}$ is not connected.
>
> *Source: Lecture 36 · filled in*
>
> *Lee: Proposition 15.3*

^prop-92-7

> [!proof]+ Proof
> *(Lecture 36 stated these; the proofs are filled in.)* Write $[a]_{b, f}$ for the matrix $(a_i^{\,j})$ with $b_i = \sum_j a_i^{\,j} f_j$; it is invertible, since both are bases. *(1)* $[a]_{b, b} = I$, $[a]_{f, b} = [a]_{b, f}^{-1}$ and $[a]_{b, g} = [a]_{b, f}\,[a]_{f, g}$, so the determinants are multiplicative, and $\sim$ is reflexive, symmetric and transitive. Fix a basis $f$. Every basis $b$ has $\det [a]_{b, f} > 0$ or $< 0$, and $b \sim b'$ exactly when the two signs agree; both signs occur (exchange $f_1$ and $f_2$, or negate $f_1$ if $m = 1$), so there are exactly two classes. *(2)* $\nu(b_1, \ldots, b_m) = \det\big(a_i^{\,j}\big)\, \nu(f_1, \ldots, f_m)$ by Proposition [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]], and $\nu(f_1, \ldots, f_m) \neq 0$ because $\nu \neq 0$; so the sign of $\nu$ on a basis is constant on each class and opposite on the two. *(3)* The function $b \mapsto \det [a]_{b, f}$ is continuous on $\mathcal{B}$ (a polynomial in the coordinates of the $b_i$ in the basis $f$) and nowhere zero. The two classes are the preimages of $(0, \infty)$ and $(-\infty, 0)$, so both are open, and each is the complement of the other, hence closed.

^pf-92-7

*Uses:* [[§79 Pullbacks of Linear Forms#^prop-79-3|§79.3]]

> [!theorem] Theorem §92.8: The Two Classes Are the Connected Components
> $\mathcal{B}$ has exactly two connected components, the two classes of Proposition [[§92 Orientation Forms#^prop-92-7|§92.7]]. Nothing distinguishes one from the other.
>
> *Source: Lecture 36 · stated, not proved*

^thm-92-8

> [!remark]- Connections
> - The two components of $\mathrm{GL}(n, \mathbb{R})$: [[§16 The Classical Groups#^thm-16-2|Thm. §16.2]].

> [!proof]+ Proof
> *(Lecture 36 stated this as a claim; the reduction to the general linear group is filled in.)* By Proposition [[§92 Orientation Forms#^prop-92-7|§92.7]](3) there are at least two components, each contained in a class. It remains to see that each class is connected. Fix a basis $f$. The map $b \mapsto [a]_{b, f}$ is the restriction to $\mathcal{B}$ of a linear isomorphism $V^m \to \operatorname{Mat}(m, \mathbb{R})$ (the coordinates of the $b_i$ in the basis $f$), and it maps $\mathcal{B}$ onto the invertible matrices, since $(b_1, \ldots, b_m)$ is a basis exactly when its coordinate matrix is invertible. So it is a homeomorphism $\mathcal{B} \to \mathrm{GL}(m, \mathbb{R})$, and it carries the two classes onto $\det^{-1}(0, \infty)$ and $\det^{-1}(-\infty, 0)$. These are connected by Theorem [[§16 The Classical Groups#^thm-16-2|§16.2]], whose proof is not in these notes.

^pf-92-8

*Uses:* [[§92 Orientation Forms#^prop-92-7|§92.7]], [[§16 The Classical Groups#^thm-16-2|§16.2]]

> [!definition] Definition §92.3: Orientation of a Vector Space
> An **orientation** of $V$ is a choice of one of the two equivalence classes of ordered bases (Definition [[§92 Orientation Forms#^def-92-2|§92.2]], Proposition [[§92 Orientation Forms#^prop-92-7|§92.7]]).
>
> *Source: Lecture 36*
>
> *Lee: Ch. 15, Orientations of Vector Spaces; Proposition 15.3*

^def-92-3

So at every point $p$ of a manifold there are two choices of orientation of $T_pM$, and an orientation form tells you, at every point, which bases are positive: a nowhere-vanishing $m$-form picks one of the two classes of $T_pM$ at each $p$, continuously in $p$.

![[m591-84-4.svg]]

*(Figure after the board.)* On a surface, an orientation as a sense of rotation: at each point the positive ordered bases $(v^1, v^2)$ (red) turn the same way as the chosen rotation (blue), consistently from point to point.

Next: maps that preserve or reverse orientation ([[§93 Orientation-Preserving Maps|§93]]), which degree theory uses ([[§96 The Degree of a Map|§96]]).
