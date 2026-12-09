---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 90
tags: [differentiable-manifolds, math591]
---
← [[§89 Homotopy Invariance of De Rham Cohomology]] · ↑ [[· 13 Orientation and Integration]] · [[§91 Integration of Forms on Oriented Manifolds]] →

*Stage: forms — The sign that forms keep: a top-degree form changes under a diffeomorphism by the Jacobian determinant itself, not its absolute value; so the integral of a top-degree form on $\mathbb{R}^m$ is invariant only under diffeomorphisms with positive Jacobian, and integrating on a manifold needs an atlas whose transition maps all have that property, an orientation.*

*(Lecture 35, second half.)* The next topic is orientability, which leads to the integration of top-degree forms. The motivation is the change of variables formula of calculus.

> [!theorem] Theorem §90.1: Change of Variables in a Multiple Integral
> Let $F : V \to W$ be a diffeomorphism between open subsets of $\mathbb{R}^m$, written $x = F(y)$, and let $f : W \to \mathbb{R}$ be continuous with compact support. Then
>
> $$
> \int_W f(x)\; dx^1 \cdots dx^m = \int_V f\big(F(y)\big)\; \Big| \det\Big( \frac{\partial F^i}{\partial y^j}(y) \Big) \Big|\; dy^1 \cdots dy^m ,
> $$
>
> with the **absolute value** of the Jacobian determinant (Definition [[§7 The Regular Value Theorem#^def-7-1|§7.1]]).
>
> *Source: Lecture 35 · stated, not proved*

^thm-90-1

> [!remark]- Connections
> - The theorem in MATH 452, with proof: [[§25 Change of Variables on General Domains#^thm-25-6|452 Thm. §25.6]]; polar coordinates, [[§22 Properties of the Integral#^thm-22-6|452 Thm. §22.6]].

> [!proof]+ Proof (not given in this course)
> A theorem of analysis (MATH 452), recalled in Lecture 35.

^pf-90-1

The absolute value is needed: if $f \ge 0$, the left-hand side is $\ge 0$, and the integrand on the right is then $\ge 0$ only if the Jacobian factor is taken positive. The board first wrote the formula without it, and the class supplied it.

Now let the same change of variables act on a top-degree form instead of a function. For $\omega = f\, dx^1 \wedge \cdots \wedge dx^m$, Corollary [[§80 Differential Forms on Manifolds#^cor-80-8|§80.8]], with the identity charts, gives

$$
F^{\ast}\omega = (f \circ F)\, \det\Big( \frac{\partial F^i}{\partial y^j} \Big)\; dy^1 \wedge \cdots \wedge dy^m .
$$

The formula looks like the calculus one, with one difference that is small in appearance and large in effect: there is **no absolute value**, and the determinant may be negative. Forms keep track of the sign; the wedges carry the Jacobian.

> [!definition] Definition §90.1: Integral of a Top-Degree Form on $\mathbb{R}^m$
> Let $\omega = f\, dx^1 \wedge \cdots \wedge dx^m$ with $f \in C^\infty_0(\mathbb{R}^m)$ (Definition [[§56 Vector Fields#^def-56-11|§56.11]]). The **integral** of $\omega$ is
>
> $$
> \int_{\mathbb{R}^m} f\, dx^1 \wedge \cdots \wedge dx^m = \int_{\mathbb{R}^m} f\; dx^1 \cdots dx^m ,
> $$
>
> the ordinary multiple integral of the coefficient function $f$.
>
> *Source: Lecture 35*
>
> *Lee: Ch. 16, Integration of Differential Forms*

^def-90-1

The recipe is: write the form with the $dx^i$ in increasing order, then erase the wedges and take the Calculus III integral. The order is part of the form: $dx^2 \wedge dx^1 \wedge dx^3 \wedge \cdots \wedge dx^m = -\,dx^1 \wedge dx^2 \wedge \cdots \wedge dx^m$ (Proposition [[§78 Properties of the Wedge Product#^prop-78-4|§78.4]](3)), so its integral is $-\int f$.

> [!theorem] Proposition §90.2: Invariance of the Integral under Diffeomorphisms
> Let $\omega = f\, dx^1 \wedge \cdots \wedge dx^m$ with $f \in C^\infty_0(\mathbb{R}^m)$, and let $F : \mathbb{R}^m \to \mathbb{R}^m$ be a diffeomorphism.
>
> 1. If $\det DF > 0$ everywhere, then $\int_{\mathbb{R}^m} F^{\ast}\omega = \int_{\mathbb{R}^m} \omega$.
> 2. If $\det DF < 0$ everywhere, then $\int_{\mathbb{R}^m} F^{\ast}\omega = -\int_{\mathbb{R}^m} \omega$.
>
> *Source: Lecture 35 · filled in*
>
> *Lee: Proposition 16.1*

^prop-90-2

> [!proof]+ Proof
> *(Lecture 35 stated (1); the support and (2) are filled in.)* *$F^{\ast}\omega$ has compact support.* Its coefficient $(f \circ F) \det DF$ vanishes outside $F^{-1}(\operatorname{supp} f)$, which is compact as the image of the compact set $\operatorname{supp} f$ under the continuous map $F^{-1}$. So $\int F^{\ast}\omega$ is defined (Definition [[§90 Orientability#^def-90-1|§90.1]]), and by the formula above
>
> $$
> \int_{\mathbb{R}^m} F^{\ast}\omega = \int_{\mathbb{R}^m} (f \circ F)\, \det DF\; dy^1 \cdots dy^m .
> $$
>
> *(1)* If $\det DF > 0$, then $\det DF = |\det DF|$, and Theorem [[§90 Orientability#^thm-90-1|§90.1]] turns the right-hand side into $\int f\, dx^1 \cdots dx^m = \int \omega$. *(2)* If $\det DF < 0$, then $\det DF = -|\det DF|$, and the same theorem gives $-\int f = -\int \omega$.

^pf-90-2

*Uses:* [[§90 Orientability#^def-90-1|Def. §90.1]], [[§90 Orientability#^thm-90-1|§90.1]]

![[m591-83-3.svg]]

*(Not from lecture; figure added.)* Proposition [[§90 Orientability#^prop-90-2|§90.2]] for linear maps of the plane. $F_+$ (a rotation followed by a stretch) carries the frame $(e_1, e_2)$ to a frame turning the same way, and $F_+^{\ast}(dx^1 \wedge dx^2) = (\det DF_+)\, dy^1 \wedge dy^2$ with a positive factor; $F_-$ (a reflection followed by a rotation) reverses the turn, and the factor is negative. The calculus integral sees only the area, $|\det DF|$; the integral of the form also sees the turn.

To integrate forms on a manifold, they will be written in charts and the pieces added up with a partition of unity. The number must not depend on the charts, so, by Proposition [[§90 Orientability#^prop-90-2|§90.2]], only coordinate changes with positive Jacobian determinant may occur. That is a demand on the atlas of the manifold.

> [!definition] Definition §90.2: Oriented Atlas
> Let $M$ be a manifold of dimension $m \ge 1$. An atlas $\mathcal{A}$ of the smooth structure of $M$ is **oriented** if for all charts $(U_\alpha, \varphi_\alpha)$, $(U_\beta, \varphi_\beta)$ of $\mathcal{A}$ with $U_\alpha \cap U_\beta \neq \emptyset$,
>
> $$
> \det D\big( \varphi_\alpha \circ \varphi_\beta^{-1} \big) > 0 \qquad \text{at every point of } \varphi_\beta(U_\alpha \cap U_\beta) .
> $$
>
> *Source: Lecture 35*
>
> *Lee: Ch. 15, consistently oriented atlas (before Proposition 15.6)*

^def-90-2

> [!definition] Definition §90.3: Orientation
> An **orientation** of a manifold $M$ of dimension $m \ge 1$ is an oriented atlas (Definition [[§90 Orientability#^def-90-2|§90.2]]) that is maximal among oriented atlases: it is contained in no strictly larger oriented atlas.
>
> *Source: Lecture 35*
>
> *Lee: Proposition 15.6*

^def-90-3

> [!remark]- Connections
> - Orientation of a surface in $\mathbb{R}^3$ by a unit normal, and positive parametrizations: [[§73 Stokes' Theorem in Calculus III#^def-73-3|Def. §73.3]], [[§73 Stokes' Theorem in Calculus III#^def-73-4|Def. §73.4]]; the area form defined with a unit normal: [[§80 Differential Forms on Manifolds#^def-80-10|Def. §80.10]].

> [!definition] Definition §90.4: Orientable Manifold
> A manifold is **orientable** if it has an orientation (Definition [[§90 Orientability#^def-90-3|§90.3]]).
>
> *Source: Lecture 35*
>
> *Lee: Ch. 15, Orientations of Manifolds*

^def-90-4

**Transcription note (Lecture 35).** The board defines an orientation as “a (maximal) atlas” with positive Jacobians of all coordinate changes. “Maximal” cannot mean a maximal atlas in the sense of Definition [[§17 Differentiable Structures#^def-17-10|§17.10]], which contains every compatible chart: such an atlas is never oriented (Example [[§90 Orientability#^ex-90-1|§90.1]]). It is read here as maximal among the oriented atlases.

> [!example] Example §90.1: A Maximal Atlas Is Never Oriented
> Let $M$ be a manifold of dimension $m \ge 1$ and $\mathcal{A}$ its maximal atlas (Definition [[§17 Differentiable Structures#^def-17-10|§17.10]]). Then $\mathcal{A}$ is not oriented.
>
> *Source: not from lecture*

^ex-90-1

> [!proof]+ Working out the example
> Let $(U, \varphi)$ be a chart of $\mathcal{A}$ with $U \neq \emptyset$, and $\rho : \mathbb{R}^m \to \mathbb{R}^m$ the reflection $\rho(r^1, r^2, \ldots, r^m) = (-r^1, r^2, \ldots, r^m)$, a diffeomorphism with $\rho^{-1} = \rho$ and $\det D\rho = -1$. Then $(U, \rho \circ \varphi)$ is a chart, compatible with every chart of $\mathcal{A}$: its transition maps with $(V, \psi) \in \mathcal{A}$ are $\rho \circ (\varphi \circ \psi^{-1})$ and $(\psi \circ \varphi^{-1}) \circ \rho$, composites of smooth maps. So it lies in $\mathcal{A}$, by maximality. Its transition map with $(U, \varphi)$ is $(\rho \circ \varphi) \circ \varphi^{-1} = \rho$ on $\varphi(U)$, with determinant $-1 < 0$.

^pf-ex-90-1

> [!remark] Remark: Not Every Manifold Is Orientable
> Not every manifold has an orientation (for example $\mathbb{RP}^n$ for even $n$, Example [[§93 Orientation-Preserving Maps#^ex-93-2|§93.2]]); which ones do is the subject of the next lecture ([[§92 Orientation Forms|§92]]: exactly those with a nowhere-vanishing top-degree form, Corollary [[§92 Orientation Forms#^cor-92-3|§92.3]]).
>
> *Source: Lecture 35*

^rem-90-1
