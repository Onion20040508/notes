---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 11
section: 88
tags: [differentiable-manifolds, math591]
---
← [[§87 Homotopy Invariance of De Rham Cohomology]] · ↑ [[· 11 Differential Forms]]

*Stage: forms — The sign that the wedge product keeps for you: the change of variables for top-degree forms carries the Jacobian determinant without absolute value; the integral of a top-degree form on $\mathbb{R}^m$, invariant under the diffeomorphisms with positive Jacobian; and the atlas whose transition maps all have that property — an orientation.*

*(Lecture 35, second half.)* The next topic is orientability, which leads to the integration of top-degree forms. The motivation is the change of variables for functions, which the calculus formula already forces.

> [!remark] Remark: Change of Variables for Functions
> Let $f \in C^\infty_0(\mathbb{R}^m)$ (Definition [[§56 Vector Fields#^def-56-11|§56.11]]) and $x = x(y)$ be a $C^1$ change of variables on $\mathbb{R}^m$. The calculus formula is
>
> $$
> \int_{\mathbb{R}^m} f(x)\, dx^1 \cdots dx^m \;=\; \int_{\mathbb{R}^m} f(x(y)) \; \left| \det \frac{\partial(x^1, \ldots, x^m)}{\partial(y^1, \ldots, y^m)} \right| \; dy^1 \cdots dy^m ,
> $$
>
> with the **absolute value** of the Jacobian determinant (Definition [[§7 The Regular Value Theorem#^def-7-1|§7.1]]). The absolute value is what the formula needs: if $f \geq 0$, then $\int f \geq 0$, and the integrand on the right must stay nonnegative, so the Jacobian factor is taken positive.
>
> *Source: Lecture 35*

^rem-88-1

Now let the same change of variables act on a top-degree form, instead of on a function. Let $F : \mathbb{R}^m \to \mathbb{R}^m$ be a diffeomorphism (Definition [[§19 Smooth Functions and Smooth Maps#^def-19-4|§19.4]]), written $x = F(y)$, and let $\omega = f\, dx^1 \wedge \cdots \wedge dx^m$ be a top-degree form. By the pullback formula (Proposition [[§80 Differential Forms on Manifolds#^prop-80-5|§80.5]](4)), in top degree there is a single wedge and the relevant minor is the full Jacobian determinant,

$$
F^{\ast}\omega \;=\; (f \circ F)\; \det(DF)\; dy^1 \wedge \cdots \wedge dy^m ,
$$

where $DF = \left( \frac{\partial F^i}{\partial y^j} \right)$ is the Jacobian matrix (Definition [[§7 The Regular Value Theorem#^def-7-1|§7.1]]). The formula looks like the calculus one, with one difference that is minor in appearance and substantial in effect: there is **no absolute value**, and the determinant may be negative. The lecture's point: keeping track of that sign is something the forms do for you, because the wedges already carry the Jacobian.

> [!definition] Definition §88.1: Integral of a Top-Degree Form on $\mathbb{R}^m$
> For every $f \in C^\infty_0(\mathbb{R}^m)$, define
>
> $$
> \int_{\mathbb{R}^m} f\, dx^1 \wedge \cdots \wedge dx^m \;:=\; \int_{\mathbb{R}^m} f ,
> $$
>
> the ordinary multiple integral of the function $f$.
>
> *Source: Lecture 35*
>
> *Lee: Ch. 16, Integration on Manifolds (integral over a domain of integration)*

^def-88-1

*(Lecture 35.)* The wedges are not decorative: once the $dx^i$ are written in order they define a top-degree form, and the definition is “erase the wedges and take the calculus integral.” The order of the $dx^i$ is part of the form.

> [!theorem] Proposition §88.1: Invariance of the Integral on $\mathbb{R}^m$
> Let $\omega = f\, dx^1 \wedge \cdots \wedge dx^m \in \Omega^m(\mathbb{R}^m)$ with $f \in C^\infty_0(\mathbb{R}^m)$, and let $F : \mathbb{R}^m \to \mathbb{R}^m$ be a diffeomorphism with $\det(DF) > 0$ everywhere. Then
>
> $$
> \int_{\mathbb{R}^m} F^{\ast}\omega \;=\; \int_{\mathbb{R}^m} \omega .
> $$
>
> *Source: Lecture 35*
>
> *Lee: Proposition 16.1*

^prop-88-1

> [!proof]+ Proof
> *(Lecture 35; written out.)* By Proposition [[§80 Differential Forms on Manifolds#^prop-80-5|§80.5]](4), $F^{\ast}\omega = (f \circ F)\, \det(DF)\, dy^1 \wedge \cdots \wedge dy^m$, so by Definition [[§88 Orientability#^def-88-1|§88.1]],
>
> $$
> \int_{\mathbb{R}^m} F^{\ast}\omega = \int_{\mathbb{R}^m} (f \circ F)\, \det(DF)\, dy^1 \cdots dy^m .
> $$
>
> Since $\det(DF) > 0$, the absolute value in the change-of-variables formula for functions (the remark *Change of Variables for Functions* above) is redundant, and the formula gives
>
> $$
> \int_{\mathbb{R}^m} (f \circ F)\, \det(DF)\, dy^1 \cdots dy^m = \int_{\mathbb{R}^m} f\, dx^1 \cdots dx^m = \int_{\mathbb{R}^m} \omega .
> $$

^pf-88-1

*Uses:* [[§80 Differential Forms on Manifolds#^prop-80-5|§80.5]], [[§88 Orientability#^def-88-1|Def. §88.1]]

*(Lecture 35.)* The reason the hypothesis $\det(DF) > 0$ is imposed is exactly so that, when this integral is used to define integrals on a manifold through coordinate charts and partitions of unity, the number is independent of the coordinate changes: one must only allow coordinate changes whose Jacobian has positive sign, and that is a demand placed on the manifold's atlas.

> [!definition] Definition §88.2: Orientation
> An **orientation** of a manifold $M$ is a maximal atlas $\mathcal{A}$ (Definition [[§17 Differentiable Structures#^def-17-10|§17.10]]) such that for all charts $(U_\alpha, \varphi_\alpha)$ and $(U_\beta, \varphi_\beta)$ of $\mathcal{A}$ with $U_\alpha \cap U_\beta \neq \emptyset$, the Jacobian of the transition map is positive:
>
> $$
> \det D(\varphi_\alpha \circ \varphi_\beta^{-1}) > 0
> $$
>
> on $\varphi_\beta(U_\alpha \cap U_\beta)$.
>
> *Source: Lecture 35*
>
> *Lee: Proposition 15.6 (The Orientation Determined by a Coordinate Atlas)*

^def-88-2

> [!remark] Remark: Not Every Manifold Is Orientable
> Not every manifold admits an orientation; deciding which do is the subject of the next lecture (Lecture 36).
>
> *Source: Lecture 35*

^rem-88-2
