---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 91
tags: [differentiable-manifolds, math591]
---
← [[§90 Orientability]] · ↑ [[· 13 Orientation and Integration]] · [[§92 Orientation Forms]] →

*Stage: forms — Orientation-preserving diffeomorphisms leave integrals of top-degree forms unchanged; positive charts and a partition of unity then define the integral of a compactly supported top-degree form on an oriented manifold, independently of the choices.*

*(Lecture 36.)* The first topic is the integration of forms on manifolds, using the definitions of [[§90 Orientability|§90]]. The lecture opened with a question from the class, whether integration on a manifold depends on a metric; the answer is the remark *Other Theories of Integration* below.

> [!remark] Remark: Notation of Lecture 36
> - *Compact supports.* $\Omega^k_0(M)$ is the space of smooth $k$-forms with compact support (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-2|§91.2]]); the board writes “$\Omega^m_0$, compact supp”.
> - *Jacobians.* The board writes $F'(p)$ for the Jacobian matrix, as in Definition [[§7 The Regular Value Theorem#^def-7-1|§7.1]] and Theorem [[§25 The Geometric Tangent Space#^thm-25-3|§25.3]]; [[§90 Orientability|§90]] writes $DF$. They are the same matrix.
> - *o.p.* abbreviates orientation preserving (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-4|§91.4]]).
> - *Two sets of data.* The integral is defined from finitely many positive charts $(U_i, \varphi_i)_{i \in I}$ and a partition of unity $(\chi_i)_{i \in I}$; a second choice is $(V_j, \psi_j)_{j \in J}$ with $(\sigma_j)_{j \in J}$. Here $\sigma_j$ is a function, not a permutation.
> - *Charts of an atlas.* In [[§92 Orientation Forms|§92]] the charts of an atlas are $\varphi_\alpha = (x_\alpha^1, \ldots, x_\alpha^m)$, $\alpha \in \mathcal{A}$, with coordinate fields $\partial/\partial x_\alpha^j$ on $U_\alpha$. The index $\alpha$ names a chart; it is not a form.
> - *Orientation forms* are written $\nu$ (Lee: $\omega$). Tangent vectors are $v^1, \ldots, v^m$ (the board: $v_1, \ldots, v_m$).
> - *Bases.* In the last part the board writes $b_i = \sum_j m_i^{\,j} f_j$ for a change of basis; since $m$ is the dimension, the notes write $a_i^{\,j}$.

^rem-91-1

> [!remark] Remark: Other Theories of Integration
> There are other theories of integration on manifolds, which integrate other objects. One can integrate densities; a Riemannian metric gives a natural density, so on a Riemannian manifold one can integrate functions. MATH 591 covers the integration of forms. These are different objects, and forms need no metric: one only needs to orient the manifold.
>
> *Source: Lecture 36 · question in class*

^rem-91-2

> [!definition] Definition §91.1: Support of a Form
> The **support** of a $k$-form $\omega$ on $M$ is the closure $\operatorname{supp}\omega = \overline{\{p \in M : \omega_p \neq 0\}}$, as for functions (Definition [[§56 Vector Fields#^def-56-10|§56.10]]).
>
> *Source: Lecture 36 · filled in*

^def-91-1

> [!definition] Definition §91.2: Compactly Supported Forms
> A $k$-form $\omega$ on $M$ has **compact support** if its support (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-1|§91.1]]) is compact. The space of smooth $k$-forms on $M$ with compact support is written $\Omega^k_0(M)$; the board writes “compact supp” over the index $0$.
>
> *Source: Lecture 36 · filled in*

^def-91-2

> [!definition] Definition §91.3: Integral over an Open Subset of $\mathbb{R}^m$
> Let $U \subseteq \mathbb{R}^m$ be open and $\omega = f\, dx^1 \wedge \cdots \wedge dx^m \in \Omega^m_0(U)$. Then
>
> $$
> \int_U \omega := \int_U f\; dx^1 \cdots dx^m ,
> $$
>
> the ordinary integral of the function $f$.
>
> *Source: Lecture 35 · Lecture 36*
>
> *Lee: Ch. 16, Integration of Differential Forms*

^def-91-3

> [!remark]- Connections
> - On all of $\mathbb{R}^m$: [[§90 Orientability#^def-90-1|Def. §90.1]]; the invariance statement there, [[§90 Orientability#^prop-90-2|Prop. §90.2]], is the case $U = V = \mathbb{R}^m$ of [[§91 Integration of Forms on Oriented Manifolds#^thm-91-2|Thm. §91.2]].
> - The generalized Stokes theorem of MATH 452, where forms are integrated over parametrized sets: [[§40 The Generalized Stokes' Theorem|452 §40]].

Forms are always integrated in the degree equal to the dimension. In the notation $\int_U \omega$ there are no $d$'s: all of them are inside the form, already implicit. *(Filled in.)* Extending $f$ by zero outside $\operatorname{supp} f$ gives a function in $C^\infty_0(\mathbb{R}^m)$, and $\int_U \omega$ is the integral of Definition [[§90 Orientability#^def-90-1|§90.1]] of the extended form. The integral is linear in $\omega$.

> [!definition] Definition §91.4: Orientation-Preserving Diffeomorphism
> Let $U, V \subseteq \mathbb{R}^m$ be open and $F : V \to U$ a diffeomorphism. $F$ is **orientation preserving** (o.p.) if $\det F'(p) > 0$ for every $p \in V$, where $F'(p)$ is the Jacobian matrix (Definition [[§7 The Regular Value Theorem#^def-7-1|§7.1]]). It is **orientation reversing** if $\det F'(p) < 0$ for every $p \in V$.
>
> *Source: Lecture 36*
>
> *Lee: Ch. 15, Orientations of Manifolds; Exercise 15.14*

^def-91-4

> [!theorem] Lemma §91.1: Orientation-Preserving Diffeomorphisms Compose
> Let $F : V \to U$ and $G : U \to W$ be orientation-preserving diffeomorphisms between open subsets of $\mathbb{R}^m$.
>
> 1. $G \circ F$ is orientation preserving.
> 2. $F^{-1}$ is orientation preserving.
>
> *Source: Lecture 36 · filled in*
>
> *Lee: Exercise 15.14*

^lem-91-1

> [!proof]+ Proof
> *(Lecture 36 stated (1), as the observation that makes the theory self-consistent; (2) is filled in.)* *(1)* By the chain rule (Corollary [[§30 The Differential in Coordinates#^cor-30-3|§30.3]]), $(G \circ F)'(p) = G'(F(p))\, F'(p)$; the determinant of a product is the product of the determinants, and a product of positive numbers is positive. *(2)* $(F^{-1})'(F(p)) = F'(p)^{-1}$ has determinant $1/\det F'(p) > 0$.

^pf-91-1

*Uses:* [[§30 The Differential in Coordinates#^cor-30-3|§30.3]]

> [!theorem] Theorem §91.2: Integrals Are Invariant under Orientation-Preserving Diffeomorphisms
> Let $F : V \to U$ be a diffeomorphism between open subsets of $\mathbb{R}^m$ and $\omega \in \Omega^m_0(U)$.
>
> 1. If $F$ is orientation preserving, then $\displaystyle\int_V F^{\ast}\omega = \int_U \omega$.
> 2. If $F$ is orientation reversing, then $\displaystyle\int_V F^{\ast}\omega = -\int_U \omega$.
>
> *Source: Lecture 36 · filled in*
>
> *Lee: Proposition 16.3*

^thm-91-2

> [!proof]+ Proof
> *(Lecture 36 stated (1), as the change of variables formula plus $\det F' > 0$, and mentioned (2) without writing it; written out as in Proposition [[§90 Orientability#^prop-90-2|§90.2]].)* Write $\omega = f\, dx^1 \wedge \cdots \wedge dx^m$ with $f \in C^\infty_0(U)$. By Corollary [[§80 Differential Forms on Manifolds#^cor-80-8|§80.8]], $F^{\ast}\omega = (f \circ F)\, \det F'\; dy^1 \wedge \cdots \wedge dy^m$, whose coefficient vanishes outside the compact set $F^{-1}(\operatorname{supp} f)$; so $F^{\ast}\omega \in \Omega^m_0(V)$, and by Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|§91.3]] $\int_V F^{\ast}\omega = \int_V (f \circ F)\, \det F'\; dy^1 \cdots dy^m$. If $\det F' > 0$, the absolute value in the change of variables formula (Theorem [[§90 Orientability#^thm-90-1|§90.1]]) disappears, and the right-hand side is $\int_U f\; dx^1 \cdots dx^m = \int_U \omega$. If $\det F' < 0$, then $\det F' = -|\det F'|$ and the same theorem gives $-\int_U \omega$.

^pf-91-2

*Uses:* [[§90 Orientability#^prop-90-2|§90.2]], [[§80 Differential Forms on Manifolds#^cor-80-8|§80.8]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|Def. §91.3]], [[§90 Orientability#^thm-90-1|§90.1]]

On a manifold, $F$ will be replaced by the transition maps between coordinate patches, and that prompts the definition of [[§90 Orientability|§90]].

*Orientable and oriented* (Lecture 36). $M$ is orientable if there exists a $C^\infty$ atlas $\mathcal{A} = (\varphi_\alpha)_{\alpha \in \mathcal{A}}$ such that for all $\alpha, \beta$, the transition map $\varphi_\alpha \circ \varphi_\beta^{-1}$ is an o.p. diffeomorphism where defined:

$$
(\ast) \qquad \det\big( \varphi_\alpha \circ \varphi_\beta^{-1} \big)' > 0 \quad \text{on } \varphi_\beta(U_\alpha \cap U_\beta) .
$$

This is an oriented atlas (Definition [[§90 Orientability#^def-90-2|§90.2]]). Not all manifolds are orientable (Example [[§93 Orientation-Preserving Maps#^ex-93-2|§93.2]]). The next lemma shows that this agrees with Definition [[§90 Orientability#^def-90-4|§90.4]], where an orientable manifold is one with an orientation, an oriented atlas that is maximal among oriented atlases.

> [!theorem] Lemma §91.3: An Oriented Atlas Determines an Orientation
> Let $\mathcal{A}_0$ be an oriented atlas of $M$. Let $\mathcal{A}$ be the set of all smooth charts $(U, \varphi)$ of $M$ such that $\varphi \circ \varphi_\alpha^{-1}$ and $\varphi_\alpha \circ \varphi^{-1}$ are o.p. for every $(U_\alpha, \varphi_\alpha) \in \mathcal{A}_0$. Then $\mathcal{A}$ is an orientation containing $\mathcal{A}_0$, and it is the only orientation containing $\mathcal{A}_0$. In particular, $M$ has an oriented atlas if and only if it has an orientation.
>
> *Source: not from lecture · filled in*
>
> *Lee: Proposition 15.6*

^lem-91-3

> [!proof]+ Proof
> *(It reconciles the two forms of the definition.)* $\mathcal{A}_0 \subseteq \mathcal{A}$, since $\mathcal{A}_0$ is oriented (the inverses are o.p. by Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-1|§91.1]](2)), so $\mathcal{A}$ is an atlas. *$\mathcal{A}$ is oriented.* Let $(U, \varphi), (V, \psi) \in \mathcal{A}$ and $p \in U \cap V$; choose $(U_\alpha, \varphi_\alpha) \in \mathcal{A}_0$ at $p$. Near $\psi(p)$, $\varphi \circ \psi^{-1} = (\varphi \circ \varphi_\alpha^{-1}) \circ (\varphi_\alpha \circ \psi^{-1})$, a composite of o.p. maps, so its Jacobian determinant is positive at $\psi(p)$ (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-1|§91.1]](1)). *Maximal and unique.* If $\mathcal{A}'$ is any oriented atlas containing $\mathcal{A}_0$, every chart of $\mathcal{A}'$ has o.p. transitions with the charts of $\mathcal{A}_0$, so $\mathcal{A}' \subseteq \mathcal{A}$. Hence $\mathcal{A}$ is contained in no strictly larger oriented atlas, and an orientation containing $\mathcal{A}_0$ is contained in $\mathcal{A}$, and therefore equals it by its own maximality.

^pf-91-3

*Uses:* [[§91 Integration of Forms on Oriented Manifolds#^lem-91-1|§91.1]]

> [!definition] Definition §91.5: Oriented Manifold
> An **oriented manifold** is a pair $(M, \mathcal{A})$, where $\mathcal{A}$ is an orientation of $M$ (Definition [[§90 Orientability#^def-90-3|§90.3]]): an atlas with property $(\ast)$, maximal among the atlases with that property. The charts in $\mathcal{A}$ are called **positive charts**.
>
> *Source: Lecture 36*
>
> *Lee: Ch. 15, Orientations of Manifolds*

^def-91-5

**Transcription notes (Lecture 36).** The handwritten notes write “$M$ is oriented iff $\exists$ a $C^\infty$ atlas \ldots”; the property defined is orientability (“$M$ is orientable if and only if there exists”), and an oriented manifold is the pair. They also write “a maximal $C^\infty$ atlas s.t. $(\ast)$ holds”; as in the transcription note of [[§90 Orientability|§90]], the atlas is maximal among those satisfying $(\ast)$, since a maximal atlas in the sense of Definition [[§17 Differentiable Structures#^def-17-10|§17.10]] never satisfies $(\ast)$ (Example [[§90 Orientability#^ex-90-1|§90.1]]).

Lecture 36 announced here, for later, that a connected orientable manifold has exactly two orientations, and one with $25$ connected components, each orientable, has $2^{25}$. This is Proposition [[§92 Orientation Forms#^prop-92-4|§92.4]].

> [!definition] Definition §91.6: Standard Orientation of an Open Subset of $\mathbb{R}^m$
> Let $U \subseteq \mathbb{R}^m$ be a nonempty open set, $m \ge 1$. The atlas $\{(U, \mathrm{id}_U)\}$ is oriented (Definition [[§90 Orientability#^def-90-2|§90.2]]): its only transition map is $\mathrm{id}_U$, with Jacobian determinant $1$. The **standard orientation** of $U$ is the orientation containing it (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-3|§91.3]]).
>
> *Source: not from lecture · filled in*
>
> *Lee: Ch. 15, Orientations of Vector Spaces (the standard orientation of $\mathbb{R}^n$)*

^def-91-6

*(Filled in.)* By Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-3|§91.3]], a smooth chart $(V, \varphi)$ of $U$ is positive for the standard orientation if and only if $\varphi = \varphi \circ \mathrm{id}_U^{-1}$ and $\varphi^{-1}$ are orientation preserving (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-4|§91.4]]); by Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-1|§91.1]](2) the second follows from the first, so the positive charts are those with $\det \varphi'(x) > 0$ for every $x \in V$. With these orientations, Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-4|§91.4]] agrees with the notion of an orientation-preserving map between oriented manifolds (Definition [[§93 Orientation-Preserving Maps#^def-93-2|§93.2]]; Corollary [[§93 Orientation-Preserving Maps#^cor-93-4|§93.4]]).

*Integrating a form.* To close the circle of ideas, here is the definition of the integral, before returning to orientability. Positive charts cover $M$, so the support of a compactly supported form is covered by finitely many of them.

> [!definition] Definition §91.7: Integral of a Top-Degree Form on an Oriented Manifold
> Let $(M, \mathcal{A})$ be an oriented manifold of dimension $m$ and $\omega \in \Omega^m_0(M)$. Cover $\operatorname{supp}\omega$ by finitely many positive charts $(U_i, \varphi_i)_{i \in I}$, and let $(\chi_i)_{i \in I}$ be a partition of unity of $\bigcup_{i \in I} U_i$ subordinate to $\{U_i\}$ (Theorem [[§65 Partitions of Unity#^thm-65-7|§65.7]]), so that $\operatorname{supp}\chi_i \subseteq U_i$ for every $i$. Define
>
> $$
> \int_M \omega = \sum_{i \in I} \int_{\varphi_i(U_i)} \big(\varphi_i^{-1}\big)^{\ast}\big(\chi_i\,\omega\big) .
> $$
>
> *Source: Lecture 36*
>
> *Lee: Ch. 16, Integration on Manifolds (16.2)*

^def-91-7

> [!theorem] Lemma §91.4: The Terms of the Integral Are Defined
> In Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]]:
>
> 1. for each $i$, $\chi_i\omega \in \Omega^m_0(U_i)$: the form $\chi_i\omega$ localizes $\omega$ to $U_i$;
> 2. its pullback $\big(\varphi_i^{-1}\big)^{\ast}(\chi_i\omega)$ by the parametrization $\varphi_i^{-1} : \varphi_i(U_i) \to U_i$ is a top-degree form with compact support in the open set $\varphi_i(U_i) \subseteq \mathbb{R}^m$, so it is integrated as in Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|§91.3]], and the sum is finite;
> 3. $\omega = \sum_i \chi_i\omega$ on $M$, where each $\chi_i\omega$ is extended by $0$ outside $U_i$.
>
> *Source: Lecture 36 · filled in*

^lem-91-4

> [!proof]+ Proof
> (1) The support of $\chi_i\omega$ lies in $\operatorname{supp}\chi_i \cap \operatorname{supp}\omega$, a closed subset of the compact set $\operatorname{supp}\omega$, hence compact, and contained in $U_i$. (2) The support of the pullback is the image under the homeomorphism $\varphi_i$ of the support of $\chi_i\omega$, hence compact; and $I$ is finite. (3) *(Filled in.)* By (1), $\operatorname{supp}(\chi_i\omega)$ is a compact subset of $U_i$, hence closed in the Hausdorff space $M$. So $\chi_i\omega$, extended by $0$ outside $U_i$, is smooth on $M$: the open sets $U_i$ and $M \setminus \operatorname{supp}(\chi_i\omega)$ cover $M$, and on the first the extension is the smooth form $\chi_i\omega$, on the second it is $0$ (this is Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]] below). On $\bigcup_i U_i$, $\sum_i \chi_i\omega = \big(\sum_i \chi_i\big)\omega = \omega$ because $\sum_i \chi_i = 1$ there; outside $\bigcup_i U_i$ every term vanishes, and so does $\omega$, since $\operatorname{supp}\omega \subseteq \bigcup_i U_i$.

^pf-91-4

*Uses:* [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]]

> [!remark]- Connections
> - Partitions of unity: [[§65 Partitions of Unity|§65]]; oriented atlases and orientations: [[§90 Orientability#^def-90-2|Def. §90.2]], [[§90 Orientability#^def-90-3|Def. §90.3]].
> - The surface integrals of Calculus III, where a positive parametrization plays the role of a positive chart: [[§73 Stokes' Theorem in Calculus III#^def-73-4|Def. §73.4]], [[§73 Stokes' Theorem in Calculus III#^def-73-5|Def. §73.5]].

![[m591-84-1.svg]]

*(Figure after the board.)* Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]]. The support of $\omega$ is covered by finitely many positive charts. Each piece $\chi_i\omega$ is supported in one chart domain $U_i$; it is pulled back to $\varphi_i(U_i) \subseteq \mathbb{R}^m$ by the parametrization $\varphi_i^{-1}$, integrated there as in Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|§91.3]], and the finitely many numbers are added.

> [!theorem] Proposition §91.5: The Integral Does Not Depend on the Choices
> The number $\int_M \omega$ of Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]] does not depend on the choice of the positive charts $(U_i, \varphi_i)$ and the partition of unity $(\chi_i)$.
>
> *Source: Lecture 36 · filled in*
>
> *Lee: Proposition 16.5*

^prop-91-5

> [!proof]+ Proof
> *(Details filled in where marked.)* Let $(V_j, \psi_j, \sigma_j)_{j \in J}$ be another choice, with $J$ finite. Localize both choices into common domains: consider
>
> $$
> \eta_{ij} = \chi_i\, \sigma_j\, \omega , \qquad \text{supported in } W_{ij} = U_i \cap V_j .
> $$
>
> *(Filled in: $\operatorname{supp}\eta_{ij}$ is a closed subset of $\operatorname{supp}\omega$, hence compact, and lies in $\operatorname{supp}\chi_i \cap \operatorname{supp}\sigma_j \subseteq W_{ij}$.)*
>
> *Claim: for all $i, j$,*
>
> $$
> A_{ij} := \int_{\varphi_i(U_i)} \big(\varphi_i^{-1}\big)^{\ast}\eta_{ij} \;=\; \int_{\psi_j(V_j)} \big(\psi_j^{-1}\big)^{\ast}\eta_{ij} =: B_{ij} .
> $$
>
> Both sides integrate the same form $\eta_{ij}$, on the left through $\varphi_i$, on the right through $\psi_j$; this is the change of variables formula again. Let $F_{ij} = \psi_j \circ \varphi_i^{-1} : \varphi_i(W_{ij}) \to \psi_j(W_{ij})$ be the transition map. Following the diagram, $\psi_j^{-1} \circ F_{ij} = \varphi_i^{-1}$ on $\varphi_i(W_{ij})$, so by Lemma [[§81 The Exterior Derivative#^lem-81-6|§81.6]](1)
>
> $$
> F_{ij}^{\ast}\Big( \big(\psi_j^{-1}\big)^{\ast}\eta_{ij} \Big) = \big(\varphi_i^{-1}\big)^{\ast}\eta_{ij} .
> $$
>
> Very importantly, $F_{ij}$ is orientation preserving, because both charts $\varphi_i$ and $\psi_j$ are positive. So the claim follows from Theorem [[§91 Integration of Forms on Oriented Manifolds#^thm-91-2|§91.2]]. This is where orientability is needed. *(Filled in: the two integrands are compactly supported in $\varphi_i(W_{ij})$ and $\psi_j(W_{ij})$, so the integrals over $\varphi_i(U_i)$ and $\psi_j(V_j)$ are the integrals over these open subsets, to which the theorem applies.)*
>
> *Summing.* Fix $i$ and sum over $j$. The Euclidean integrals are linear and the sums are finite, so the sum can be brought inside:
>
> $$
> \sum_{j \in J} A_{ij} = \int_{\varphi_i(U_i)} \big(\varphi_i^{-1}\big)^{\ast}\Big( \chi_i \Big( \sum_{j \in J} \sigma_j \Big) \omega \Big) = \int_{\varphi_i(U_i)} \big(\varphi_i^{-1}\big)^{\ast}\big( \chi_i\,\omega \big) ,
> $$
>
> since $\sum_j \sigma_j = 1$ on $\bigcup_j V_j \supseteq \operatorname{supp}\omega$ *(filled in: and $\omega$ vanishes elsewhere)*. Summing now over $i$, $\sum_{i, j} A_{ij}$ is $\int_M \omega$ computed with the data $(\varphi_i, U_i, \chi_i)$. In the same way, summing first over $i$, $\sum_{i, j} B_{ij}$ is $\int_M \omega$ computed with the data $(\psi_j, V_j, \sigma_j)$. Since $A_{ij} = B_{ij}$, the two numbers agree.

^pf-91-5

*Uses:* [[§81 The Exterior Derivative#^lem-81-6|§81.6]], [[§91 Integration of Forms on Oriented Manifolds#^thm-91-2|§91.2]]

![[m591-84-2.svg]]

*(Figure after the board.)* The proof of Proposition [[§91 Integration of Forms on Oriented Manifolds#^prop-91-5|§91.5]]. The form $\eta_{ij} = \chi_i\sigma_j\omega$ is supported in the overlap $W_{ij} = U_i \cap V_j$ (grey), and its two coordinate expressions are related by the transition map $F_{ij}$ between the images of $W_{ij}$; $F_{ij}$ is orientation preserving because both charts are positive.

> [!remark] Remark: Computing Integrals in Practice
> In practical terms, partitions of unity are never used to actually compute an integral, because one can never write them down; they are very useful for theoretical reasons, as in the proof above. To compute an integral over a manifold, use charts, and throw away the boundaries between charts, which have measure zero, as in Calculus III.
>
> *Source: Lecture 36*

^rem-91-3

*Open subsets.* Later proofs cut a form into pieces supported in open subsets and integrate each piece there (the injectivity of the integral, [[§95 Injectivity of the Integral on Top-Degree Cohomology|§95]]; the degree at a regular value, [[§96 The Degree of a Map|§96]]). Three facts make this legitimate; the lectures use them without comment.

> [!theorem] Lemma §91.6: The Orientation of an Open Subset
> Let $(W, \mathcal{A})$ be an oriented manifold and $A \subseteq W$ a nonempty open subset.
>
> 1. The restriction of a positive chart of $W$ to a nonempty open subset of its domain is a positive chart of $W$.
> 2. The positive charts of $W$ whose domains lie in $A$ form an orientation of $A$.
>
> Open subsets of oriented manifolds are always given this orientation.
>
> *Source: not from lecture · filled in*
>
> *Lee: Proposition 15.11*

^lem-91-6

> [!proof]+ Proof
> (1) Let $(U, \varphi) \in \mathcal{A}$ and $U' \subseteq U$ open and nonempty. Then $(U', \varphi|_{U'})$ is a smooth chart of $W$, and its transition maps with any chart of $\mathcal{A}$ are restrictions, to open sets, of the transition maps of $\varphi$ with that chart; so their Jacobian determinants are positive. Hence $\mathcal{A} \cup \{(U', \varphi|_{U'})\}$ is an oriented atlas (Definition [[§90 Orientability#^def-90-2|§90.2]]). Since $\mathcal{A}$ is maximal among oriented atlases (Definition [[§90 Orientability#^def-90-3|§90.3]]), it contains $(U', \varphi|_{U'})$.
>
> (2) Let $\mathcal{A}_A$ be the set of charts of $\mathcal{A}$ with domains in $A$. *It is an oriented atlas of $A$.* Its charts are smooth charts of the open submanifold $A$. They cover $A$: for $p \in A$ and $(U, \varphi) \in \mathcal{A}$ with $p \in U$, the restriction of $\varphi$ to $U \cap A$ is in $\mathcal{A}_A$ by (1). Its transition maps have positive Jacobian determinants, because $\mathcal{A}_A \subseteq \mathcal{A}$. *It is maximal.* Let $\mathcal{B} \supseteq \mathcal{A}_A$ be an oriented atlas of $A$ and $(U, \varphi) \in \mathcal{B}$; it is a smooth chart of $W$ with $U \subseteq A$. Let $(U_\alpha, \varphi_\alpha) \in \mathcal{A}$ with $U \cap U_\alpha \neq \varnothing$. The restriction of $\varphi_\alpha$ to $U_\alpha \cap A$ is in $\mathcal{A}_A \subseteq \mathcal{B}$ by (1), and since $U \cap U_\alpha \subseteq A$, the transition maps between $\varphi$ and $\varphi_\alpha$ are the transition maps between $\varphi$ and this restriction, two charts of the oriented atlas $\mathcal{B}$. So their Jacobian determinants are positive, $\mathcal{A} \cup \{(U, \varphi)\}$ is an oriented atlas, and $(U, \varphi) \in \mathcal{A}$ by maximality. As $U \subseteq A$, $(U, \varphi) \in \mathcal{A}_A$. Hence $\mathcal{B} = \mathcal{A}_A$.

^pf-91-6

*Uses:* [[§90 Orientability#^def-90-2|Def. §90.2]], [[§90 Orientability#^def-90-3|Def. §90.3]]

> [!theorem] Lemma §91.7: Extension by Zero
> Let $W$ be a manifold, $A \subseteq W$ open, and $\eta \in \Omega^k_0(A)$. The form $\tilde\eta$ on $W$ that equals $\eta$ on $A$ and $0$ on $W \setminus A$ is smooth, with $\operatorname{supp}\tilde\eta = \operatorname{supp}\eta$; so $\tilde\eta \in \Omega^k_0(W)$. Moreover $d\tilde\eta$ is the extension by zero of $d\eta$.
>
> *Source: not from lecture · filled in*

^lem-91-7

> [!proof]+ Proof
> $K = \operatorname{supp}\eta$ is compact, hence closed in the Hausdorff space $W$. So the closure in $W$ of the set where $\tilde\eta \neq 0$ is contained in $K$, and it equals $K$. The open sets $A$ and $W \setminus K$ cover $W$; $\tilde\eta$ is $\eta$ on the first and $0$ on the second, so it is smooth near every point (Definition [[§80 Differential Forms on Manifolds#^def-80-4|§80.4]]). The exterior derivative is computed in charts (Corollary [[§81 The Exterior Derivative#^cor-81-8|§81.8]]), so $d\tilde\eta$ is $d\eta$ on $A$ and $0$ on $W \setminus K$: it is the extension by zero of $d\eta$, whose support lies in $K$.

^pf-91-7

*Uses:* [[§80 Differential Forms on Manifolds#^def-80-4|Def. §80.4]], [[§81 The Exterior Derivative#^cor-81-8|§81.8]]

By this lemma, $\Omega^k_0(A)$ is regarded as a subspace of $\Omega^k_0(W)$.

> [!theorem] Lemma §91.8: Integrals of Forms Supported in an Open Subset
> Let $W$ be an oriented $m$-manifold, $A \subseteq W$ open, and $\omega \in \Omega^m_0(W)$ with $\operatorname{supp}\omega \subseteq A$. Then $\omega|_A \in \Omega^m_0(A)$ and
>
> $$
> \int_A \omega|_A = \int_W \omega .
> $$
>
> *Source: not from lecture · filled in*

^lem-91-8

> [!proof]+ Proof
> The support of $\omega|_A$ in $A$ is $\operatorname{supp}\omega \cap A = \operatorname{supp}\omega$, which is compact. Cover $\operatorname{supp}\omega$ by finitely many positive charts $(U_i, \varphi_i)$ of $W$ with domains in $A$ (restrict positive charts of $W$, Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]](1)), and take a partition of unity $(\chi_i)$ of $\bigcup_i U_i$ subordinate to $\{U_i\}$. The $(U_i, \varphi_i)$ are also positive charts of $A$ (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]](2)), so Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|§91.7]] computes $\int_A \omega|_A$ and $\int_W \omega$ by the same sum; neither depends on the choices (Proposition [[§91 Integration of Forms on Oriented Manifolds#^prop-91-5|§91.5]]).

^pf-91-8

*Uses:* [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-7|Def. §91.7]], [[§91 Integration of Forms on Oriented Manifolds#^prop-91-5|§91.5]]
