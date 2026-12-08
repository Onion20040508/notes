---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 12
section: 87
tags: [differentiable-manifolds, math591]
---
← [[§86 Cartan's Magic Formula]] · ↑ [[· 12 Differential Forms and De Rham Cohomology]] · [[§88 Homotopy Invariance of De Rham Cohomology]] →

*Stage: forms — On a symplectic manifold, a field is symplectic when its flow preserves the symplectic form, and Hamiltonian when its contraction into the form is exact. Cartan's formula and the commutator of the Lie derivative with the contraction give the relation between the two, the bracket of symplectic fields, and the Jacobi identity for the Poisson bracket.*

*From Assignment 10, Problem 3 (submitted). Basic facts of symplectic geometry, as an exercise in the formulas for exterior and Lie derivatives of [[§86 Cartan's Magic Formula|§86]]: Cartan's formula for closed forms (Corollary [[§86 Cartan's Magic Formula#^cor-86-6|§86.6]]) and the commutator of Proposition [[§86 Cartan's Magic Formula#^prop-86-13|§86.13]]. Throughout, $(M, \omega)$ is a symplectic manifold: $\omega$ is a closed two-form on $M$ that is non-degenerate at each point (Definition [[§81 The Exterior Derivative#^def-81-6|§81.6]]); for example $M = T^{\ast}N$ with $\omega = d\lambda$ (Theorem [[§81 The Exterior Derivative#^thm-81-13|§81.13]]). The dimension of $M$ is written $n$.*

*Part (a).*

> [!definition] Definition §87.1: Symplectic Vector Field
> A vector field $\mathbf{X} \in \mathfrak{X}(M)$ is **symplectic** if $\mathcal{L}_\mathbf{X}\omega = 0$.
>
> *Source: Assignment 10, Problem 3(a)*

^def-87-1

By Corollary [[§85 Lie Derivatives of Forms#^cor-85-7|§85.7]], this means that the flow of $\mathbf{X}$ preserves $\omega$: $\varphi_t^{\ast}\omega = \omega$ wherever defined.

> [!theorem] Proposition §87.1: Symplectic Fields and Closed One-Forms
> $\mathbf{X}$ is symplectic if and only if the one-form $\iota_\mathbf{X}\omega$ is closed.
>
> *Source: Assignment 10, Problem 3(a) · submitted solution*
>
> *Lee: Proposition 22.17 (proof)*

^prop-87-1

> [!proof]+ Proof
> Since $d\omega = 0$, $\mathcal{L}_\mathbf{X}\omega = d(\iota_\mathbf{X}\omega)$ (Corollary [[§86 Cartan's Magic Formula#^cor-86-6|§86.6]]). Hence $\mathcal{L}_\mathbf{X}\omega = 0$ if and only if $d(\iota_\mathbf{X}\omega) = 0$.

^pf-87-1

*Uses:* [[§86 Cartan's Magic Formula#^cor-86-6|§86.6]]

*Part (b).*

> [!theorem] Lemma §87.2: A Non-Degenerate Form Identifies Vectors with Covectors
> Let $B$ be a non-degenerate bilinear form on a finite-dimensional real vector space $W$ (Definition [[§81 The Exterior Derivative#^def-81-5|§81.5]]). Then
>
> $$
> \Phi : W \to W^{\ast} , \qquad \Phi(v) = B(v, \cdot\,) ,
> $$
>
> is a linear isomorphism.
>
> *Source: Assignment 10, Problem 3(b) · submitted solution*

^lem-87-2

> [!proof]+ Proof
> $\Phi$ is linear. Non-degeneracy says exactly that $\ker\Phi = 0$, so $\Phi$ is injective; since $\dim W = \dim W^{\ast}$, it is an isomorphism.

^pf-87-2

> [!theorem] Proposition §87.3: The Hamiltonian Field of a Function Exists and Is Unique
> For every $f \in C^\infty(M)$ there is exactly one vector field $\Xi_f$ on $M$ with
>
> $$
> \iota_{\Xi_f}\,\omega = -df ,
> $$
>
> and it is smooth. In a chart $(U, (x^1, \ldots, x^n))$, with $\omega_{ij} = \omega(\partial_i, \partial_j)$, $\Omega = (\omega_{ij})$ and $\Xi_f = \sum_i \xi^i\, \partial_i$, the components are
>
> $$
> \xi = \Omega^{-1}\, \nabla f , \qquad \text{that is,} \qquad \sum_{i=1}^n \omega_{ji}\, \xi^i = \frac{\partial f}{\partial x^j} \quad (j = 1, \ldots, n) .
> $$
>
> *Source: Assignment 10, Problem 3(b) · submitted solution*

^prop-87-3

> [!proof]+ Proof
> *Existence and uniqueness at each point.* Let $\Phi_p : T_pM \to T_p^{\ast}M$, $\Phi_p(v) = \omega_p(v, \cdot\,)$, a linear isomorphism by Lemma [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-2|§87.2]]. A vector field $\Xi$ satisfies $\iota_\Xi\omega = -df$ if and only if $\Phi_p(\Xi_p) = -df_p$ for every $p \in M$. So there is exactly one rough vector field with this property, $(\Xi_f)_p = \Phi_p^{-1}(-df_p)$.
>
> *Smoothness.* Let $(U, (x^i))$ be a chart and $\partial_i = \partial/\partial x^i$. In the chart, $\omega = \sum_{i<j} \omega_{ij}\, dx^i \wedge dx^j$ with $\omega_{ij} \in C^\infty(U)$; extending by $\omega_{ji} = -\omega_{ij}$ and $\omega_{ii} = 0$, and using $(dx^i \wedge dx^j)(\partial_k, \partial_l) = \delta^i_k \delta^j_l - \delta^i_l \delta^j_k$, we get $\omega_{ij} = \omega(\partial_i, \partial_j)$ for all $i, j$. A one-form on $U$ is determined by its values on $\partial_1, \ldots, \partial_n$, and
>
> $$
> (\iota_{\Xi_f}\omega)(\partial_j) = \omega(\Xi_f, \partial_j) = \sum_{i=1}^n \omega_{ij}\, \xi^i = -\sum_{i=1}^n \omega_{ji}\, \xi^i , \qquad -df(\partial_j) = -\frac{\partial f}{\partial x^j} .
> $$
>
> So the condition $\iota_{\Xi_f}\omega = -df$ on $U$ reads $\Omega(q)\, \xi(q) = \nabla f(q)$ for $q \in U$, with $\xi = (\xi^1, \ldots, \xi^n)^T$ and $\nabla f = (\partial_1 f, \ldots, \partial_n f)^T$. The matrix $\Omega(q)$ is the matrix of the non-degenerate form $\omega_q$ in the basis $(\partial_i|_q)$, so it is invertible (Lemma [[§81 The Exterior Derivative#^lem-81-12|§81.12]]), and $\xi(q) = \Omega(q)^{-1}\nabla f(q)$. By Cramer's rule, each entry of $\Omega^{-1}$ is a cofactor of $\Omega$ divided by $\det\Omega$; cofactors and $\det\Omega$ are polynomials in the smooth functions $\omega_{ij}$, and $\det\Omega$ vanishes nowhere on $U$. So the $\xi^i$ are smooth, and $\Xi_f$ is a smooth vector field.

^pf-87-3

*Uses:* [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-2|§87.2]], [[§81 The Exterior Derivative#^lem-81-12|§81.12]]

> [!definition] Definition §87.2: Hamiltonian Vector Field
> The field $\Xi_f$ of Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-3|§87.3]], with $\iota_{\Xi_f}\omega = -df$, is the **Hamiltonian vector field** of $f$. A vector field is **Hamiltonian** if it is $\Xi_f$ for some $f \in C^\infty(M)$.
>
> *Source: Assignment 10, Problem 3(b)*
>
> *Lee: Ch. 22, Hamiltonian Vector Fields (with the opposite sign: Lee's $X_f$ is $-\Xi_f$)*

^def-87-2

> [!remark]- Connections
> - Hamilton's equations in classical mechanics: [[§B7.1 The Legendre Transform and Hamilton's Equations#^thm-b7-1-2|Classical Mechanics §B7.1]]; the flow preserves phase-space volume (Liouville's theorem): [[§B7.2 Phase Space and Liouville's Theorem|Classical Mechanics §B7.2]].
> - The symplectic form of a cotangent bundle: [[§81 The Exterior Derivative#^thm-81-13|Thm. §81.13]]; the remark of Lecture 34 that Hamiltonian flows preserve it: [[§85 Lie Derivatives of Forms|§85]].

The negative sign is chosen, the assignment says, so that the formulas agree with the physicists':

> [!example] Example §87.1: Hamilton's Equations
> On $\mathbb{R}^{2k}$ with coordinates $(q_1, \ldots, q_k, p_1, \ldots, p_k)$, position and momentum, and $\omega = \sum_j dp_j \wedge dq_j$,
>
> $$
> \Xi_f = \sum_{j=1}^k \Big( \frac{\partial f}{\partial p_j}\, \frac{\partial}{\partial q_j} - \frac{\partial f}{\partial q_j}\, \frac{\partial}{\partial p_j} \Big) .
> $$
>
> Its integral curves are the solutions of Hamilton's equations $\dot q_j = \partial f/\partial p_j$, $\dot p_j = -\partial f/\partial q_j$.
>
> *Source: Assignment 10, Problem 3(b) · filled in*

^ex-87-1

> [!proof]+ Proof
> *(Stated in a footnote of the assignment; the check is filled in.)* $\omega$ is closed, and its matrix in the coordinate basis is invertible, so it is a symplectic form; it is the form of Theorem [[§81 The Exterior Derivative#^thm-81-13|§81.13]] on $T^{\ast}\mathbb{R}^k$, with $q = \bar x$ and $p = \xi$. For the field $\Xi$ on the right, by Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]],
>
> $$
> \iota_\Xi(dp_j \wedge dq_j) = dp_j(\Xi)\, dq_j - dq_j(\Xi)\, dp_j = -\frac{\partial f}{\partial q_j}\, dq_j - \frac{\partial f}{\partial p_j}\, dp_j .
> $$
>
> Summing over $j$ gives $\iota_\Xi\omega = -df$, so $\Xi = \Xi_f$ by the uniqueness in Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-3|§87.3]].

^pf-ex-87-1

*Uses:* [[§81 The Exterior Derivative#^thm-81-13|§81.13]], [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-3|§87.3]]

> [!theorem] Corollary §87.4: Conservation of Energy
> $\Xi_f(f) = 0$ for every $f \in C^\infty(M)$: $f$ is constant along the integral curves of its Hamiltonian field.
>
> *Source: Assignment 10, Problem 3(b) · submitted solution*
>
> *Lee: Proposition 22.16*

^cor-87-4

> [!proof]+ Proof
> By the definition of the differential, $\Xi_f(f) = df(\Xi_f)$. Using $df = -\iota_{\Xi_f}\omega$ and the definition of the contraction,
>
> $$
> \Xi_f(f) = df(\Xi_f) = -(\iota_{\Xi_f}\omega)(\Xi_f) = -\omega(\Xi_f, \Xi_f) = 0 ,
> $$
>
> since $\omega$ is alternating. Along an integral curve $\gamma$ of $\Xi_f$, $(f \circ \gamma)'(t) = (\Xi_f f)(\gamma(t)) = 0$.

^pf-87-4

![[m591-86-2.svg]]

*(Not from the assignment; figure added.)* Corollary [[§87 Symplectic and Hamiltonian Vector Fields#^cor-87-4|§87.4]] for the harmonic oscillator $f = \frac12(p^2 + q^2)$ on $\mathbb{R}^2$. The Hamiltonian field (orange) is tangent to the level sets of $f$ (blue), here circles, so $f$ is constant along its integral curves.

![[m591-86-a1.gif|600]]

*(Not from the assignment; animation added, vault only.)* The Hamiltonian flow of the pendulum, $f = \frac{1}{2}p^2 - \cos q$ with $\omega = dp \wedge dq$, so $\Xi_f = p\,\partial_q - \sin q\,\partial_p$ ([[§87 Symplectic and Hamiltonian Vector Fields#^ex-87-1|Ex. §87.1]]). A disc of initial conditions (orange) is carried by the flow. Each point stays on its level set of $f$ (blue): conservation of energy, [[§87 Symplectic and Hamiltonian Vector Fields#^cor-87-4|Cor. §87.4]]. The disc is sheared, since points on larger level sets go around more slowly, but its area stays the same: $\Xi_f$ is symplectic ([[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-5|Prop. §87.5]]), so its flow preserves $\omega$, the area form of the plane.

*Part (c): must every Hamiltonian field be symplectic, and conversely?*

> [!theorem] Proposition §87.5: Hamiltonian Fields Are the Symplectic Fields with Exact Contraction
> Let $\mathbf{X} \in \mathfrak{X}(M)$.
>
> 1. $\mathbf{X}$ is Hamiltonian if and only if the one-form $\iota_\mathbf{X}\omega$ is exact; then $\mathbf{X} = \Xi_f$ for every $f$ with $\iota_\mathbf{X}\omega = d(-f)$.
> 2. Every Hamiltonian field is symplectic.
>
> *Source: Assignment 10, Problem 3(c) · submitted solution*
>
> *Lee: Proposition 22.17*

^prop-87-5

> [!proof]+ Proof
> (1) If $\mathbf{X} = \Xi_f$, then $\iota_\mathbf{X}\omega = -df = d(-f)$ is exact. Conversely, if $\iota_\mathbf{X}\omega = dg$, then $\iota_\mathbf{X}\omega = -d(-g)$, so $\mathbf{X} = \Xi_{-g}$ by the uniqueness in Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-3|§87.3]]. (2) An exact form is closed, since $d \circ d = 0$ (Theorem [[§81 The Exterior Derivative#^thm-81-8|§81.8]](3)): $d(\iota_{\Xi_f}\omega) = -d(df) = 0$. So $\Xi_f$ is symplectic by Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-1|§87.1]].

^pf-87-5

*Uses:* [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-3|§87.3]], [[§81 The Exterior Derivative#^thm-81-8|§81.8]], [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-1|§87.1]]

So the question whether a symplectic field is Hamiltonian is the question whether a closed one-form is exact:

> [!theorem] Corollary §87.6: Symplectic Fields on Manifolds with Vanishing First Cohomology
> If $H^1(M) = 0$, every symplectic vector field on $M$ is Hamiltonian.
>
> *Source: not from the assignment*
>
> *Lee: Proposition 22.17*

^cor-87-6

> [!proof]+ Proof
> For a symplectic $\mathbf{X}$, $\iota_\mathbf{X}\omega$ is closed (Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-1|§87.1]]), hence exact when $H^1(M) = 0$ (Definition [[§82 De Rham Cohomology#^def-82-3|§82.3]]), and $\mathbf{X}$ is Hamiltonian by Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-5|§87.5]](1).

^pf-87-6

*Uses:* [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-1|§87.1]], [[§82 De Rham Cohomology#^def-82-3|Def. §82.3]], [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-5|§87.5]]

The converse of Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-5|§87.5]](2) fails in general. By (1) it suffices to find a symplectic manifold and a field $\mathbf{X}$ for which $\iota_\mathbf{X}\omega$ is closed but not exact.

> [!example] Example §87.2: A Symplectic Field That Is Not Hamiltonian
> On the cylinder $M = T^{\ast}S^1$ with $\omega = d\lambda$, let $(\theta, \xi)$ be the coordinates in which a covector at the point of angle $\theta$ is $\xi\, d\theta$. Then $\omega = d\xi \wedge d\theta$, and the vector field
>
> $$
> \mathbf{X} = \frac{\partial}{\partial \xi}
> $$
>
> is defined on all of $T^{\ast}S^1$, with $\iota_\mathbf{X}\omega = d\theta$. It is symplectic and not Hamiltonian.
>
> *Source: Assignment 10, Problem 3(c) · submitted solution*

^ex-87-2

> [!proof]+ Proof
> *The manifold.* $\omega = d\lambda$ is a symplectic form on $T^{\ast}S^1$ (Theorem [[§81 The Exterior Derivative#^thm-81-13|§81.13]]). Cover $S^1 \subseteq \mathbb{R}^2$ by two angle charts, $\theta : S^1 \setminus \{(-1, 0)\} \to (-\pi, \pi)$ and $\tilde\theta : S^1 \setminus \{(1, 0)\} \to (0, 2\pi)$, each inverse to $t \mapsto (\cos t, \sin t)$. On each component of the overlap, $\tilde\theta = \theta + c$ with $c \in \{0, 2\pi\}$ constant. Let $(\theta, \xi)$ and $(\tilde\theta, \tilde\xi)$ be the corresponding standard coordinates on $T^{\ast}S^1$, so that a covector is written $\xi\, d\theta = \tilde\xi\, d\tilde\theta$. Since $d\tilde\theta = d\theta$ on the overlap, $\tilde\xi = \xi$, and the transition map is $(\theta, \xi) \mapsto (\theta + c, \xi)$. Its Jacobian matrix is the identity, so on the overlap
>
> $$
> d\tilde\theta = d\theta , \qquad \frac{\partial}{\partial \tilde\xi} = \frac{\partial}{\partial \xi} .
> $$
>
> Hence there are a smooth one-form, denoted $d\theta$, and a smooth vector field $\mathbf{X} = \partial/\partial\xi$, both defined on all of $T^{\ast}S^1$ and given in each of the two charts by these formulas. By Proposition [[§81 The Exterior Derivative#^prop-81-10|§81.10]], $\lambda = \xi\, d\theta$ in each chart, so $\omega = d\lambda = d\xi \wedge d\theta$.
>
> *$\mathbf{X}$ is symplectic.* By Lemma [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]] with $k = 2$,
>
> $$
> \iota_\mathbf{X}\omega = (d\xi \wedge d\theta)\Big(\frac{\partial}{\partial \xi}, \cdot\,\Big) = d\xi\Big(\frac{\partial}{\partial \xi}\Big)\, d\theta - d\theta\Big(\frac{\partial}{\partial \xi}\Big)\, d\xi = d\theta .
> $$
>
> In each chart $d(d\theta) = 0$, so $\iota_\mathbf{X}\omega = d\theta$ is closed, and $\mathbf{X}$ is symplectic by Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-1|§87.1]].
>
> *$\mathbf{X}$ is not Hamiltonian.* Suppose $d\theta = dg$ for some $g \in C^\infty(T^{\ast}S^1)$. Let $\gamma : [0, 2\pi] \to T^{\ast}S^1$ send $t$ to the zero covector at $(\cos t, \sin t)$. Near each $t$, in one of the two charts, $\theta(\gamma(s)) = s + c$ for a constant $c$ and $\xi(\gamma(s)) = 0$, so $\gamma'(t) = \partial/\partial\theta|_{\gamma(t)}$. Then
>
> $$
> (g \circ \gamma)'(t) = dg\big(\gamma'(t)\big) = d\theta\Big(\frac{\partial}{\partial \theta}\Big|_{\gamma(t)}\Big) = 1 , \qquad t \in [0, 2\pi] ,
> $$
>
> and by the fundamental theorem of calculus $g(\gamma(2\pi)) - g(\gamma(0)) = 2\pi$. But $\gamma(2\pi) = \gamma(0)$, a contradiction. So $d\theta$ is not exact, and $\mathbf{X}$ is not Hamiltonian by Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-5|§87.5]](1).

^pf-ex-87-2

*Uses:* [[§81 The Exterior Derivative#^thm-81-13|§81.13]], [[§81 The Exterior Derivative#^prop-81-10|§81.10]], [[§78 Properties of the Wedge Product#^lem-78-2|§78.2]], [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-1|§87.1]], [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-5|§87.5]]

![[m591-86-3.svg]]

*(Not from the assignment; figure added.)* Example [[§87 Symplectic and Hamiltonian Vector Fields#^ex-87-2|§87.2]]: the cylinder $T^{\ast}S^1$ with the field $\partial/\partial\xi$ (orange), whose flow translates along the fibres. The contraction $\iota_\mathbf{X}\omega = d\theta$ integrates to $2\pi$ around the zero section (blue), so it is not the differential of a function.

*Part (d).*

> [!theorem] Proposition §87.7: The Bracket of Symplectic Fields Is Hamiltonian
> If $\mathbf{X}, \mathbf{Y}$ are symplectic vector fields, then
>
> $$
> [\mathbf{X}, \mathbf{Y}] = \Xi_{\omega(\mathbf{X}, \mathbf{Y})} .
> $$
>
> *Source: Assignment 10, Problem 3(d) · submitted solution*

^prop-87-7

> [!proof]+ Proof
> By Proposition [[§86 Cartan's Magic Formula#^prop-86-13|§86.13]] with the roles of $\mathbf{X}$ and $\mathbf{Y}$ exchanged, applied to $\omega$,
>
> $$
> \iota_{[\mathbf{Y}, \mathbf{X}]}\,\omega = \mathcal{L}_\mathbf{Y}\big(\iota_\mathbf{X}\omega\big) - \iota_\mathbf{X}\big(\mathcal{L}_\mathbf{Y}\omega\big) .
> $$
>
> Since $\mathbf{Y}$ is symplectic, the second term vanishes. Since $\mathbf{X}$ is symplectic, $\iota_\mathbf{X}\omega$ is closed (Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-1|§87.1]]), so by Corollary [[§86 Cartan's Magic Formula#^cor-86-6|§86.6]] and the definition of the contraction,
>
> $$
> \mathcal{L}_\mathbf{Y}\big(\iota_\mathbf{X}\omega\big) = d\big(\iota_\mathbf{Y}\iota_\mathbf{X}\omega\big) = d\big(\omega(\mathbf{X}, \mathbf{Y})\big) .
> $$
>
> Since $[\mathbf{Y}, \mathbf{X}] = -[\mathbf{X}, \mathbf{Y}]$ and the contraction is linear in the field, $\iota_{[\mathbf{X}, \mathbf{Y}]}\,\omega = -d\big(\omega(\mathbf{X}, \mathbf{Y})\big)$. This is the defining property of the Hamiltonian field of the function $\omega(\mathbf{X}, \mathbf{Y})$, so the uniqueness in Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-3|§87.3]] gives the claim.

^pf-87-7

*Uses:* [[§86 Cartan's Magic Formula#^prop-86-13|§86.13]], [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-1|§87.1]], [[§86 Cartan's Magic Formula#^cor-86-6|§86.6]], [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-3|§87.3]]

*Part (e).*

> [!definition] Definition §87.3: Poisson Bracket
> The **Poisson bracket** of $f, g \in C^\infty(M)$ is the function
>
> $$
> \{f, g\} = \omega(\Xi_f, \Xi_g) \in C^\infty(M) .
> $$
>
> *Source: Assignment 10, Problem 3(e)*
>
> *Lee: Ch. 22, Poisson Brackets (22.15), with Lee's sign convention for $X_f$*

^def-87-3

> [!remark]- Connections
> - The Poisson bracket of classical mechanics, $\sum_i (f_{q_i} g_{p_i} - f_{p_i} g_{q_i})$, is the bracket here with the opposite sign (for $\omega = \sum_j dp_j \wedge dq_j$, $\{f, g\} = \Xi_f(g) = \sum_j (f_{p_j} g_{q_j} - f_{q_j} g_{p_j})$): [[§B8.1 Poisson Brackets#^def-b8-1-1|Classical Mechanics §B8.1]], with its Jacobi identity [[§B8.1 Poisson Brackets#^thm-b8-1-2|Theorem §B8.1.2]].
> - Its quantum counterpart, the commutator: [[§C3.3 The Schrödinger and Heisenberg Pictures|Quantum Mechanics §C3.3]].

> [!theorem] Lemma §87.8: First Properties of the Poisson Bracket
> For $f, g \in C^\infty(M)$:
>
> 1. $\{f, g\} = \Xi_f(g) = -\Xi_g(f)$;
> 2. $\{f, g\} = -\{g, f\}$;
> 3. $[\Xi_f, \Xi_g] = \Xi_{\{f, g\}}$.
>
> *Source: Assignment 10, Problem 3(e) · filled in*
>
> *Lee: Proposition 22.19(b), (d)*

^lem-87-8

> [!proof]+ Proof
> *((1) is stated in the assignment; (2) and (3) are steps of the submitted solution.)* (1) $\Xi_f(g) = dg(\Xi_f) = -(\iota_{\Xi_g}\omega)(\Xi_f) = -\omega(\Xi_g, \Xi_f) = \omega(\Xi_f, \Xi_g)$, and exchanging $f$ and $g$, $\Xi_g(f) = \omega(\Xi_g, \Xi_f) = -\{f, g\}$. (2) $\omega$ is alternating. (3) $\Xi_f$ and $\Xi_g$ are symplectic (Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-5|§87.5]](2)), so by Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-7|§87.7]], $[\Xi_f, \Xi_g] = \Xi_{\omega(\Xi_f, \Xi_g)} = \Xi_{\{f, g\}}$.

^pf-87-8

*Uses:* [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-5|§87.5]], [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-7|§87.7]]

> [!theorem] Lemma §87.9: The Global Formula for $d$ on Two-Forms
> For $\omega \in \Omega^2(M)$ and $\mathbf{X}, \mathbf{Y}, \mathbf{Z} \in \mathfrak{X}(M)$,
>
> $$
> \begin{aligned}d\omega(\mathbf{X}, \mathbf{Y}, \mathbf{Z}) ={}& \mathbf{X}\,\omega(\mathbf{Y}, \mathbf{Z}) + \mathbf{Y}\,\omega(\mathbf{Z}, \mathbf{X}) + \mathbf{Z}\,\omega(\mathbf{X}, \mathbf{Y}) \\
> &- \omega([\mathbf{X}, \mathbf{Y}], \mathbf{Z}) - \omega([\mathbf{Y}, \mathbf{Z}], \mathbf{X}) - \omega([\mathbf{Z}, \mathbf{X}], \mathbf{Y}) .\end{aligned}
> $$
>
> *Source: Assignment 10, Problem 3(e) · submitted solution*
>
> *Lee: Proposition 14.32 ($k = 2$)*

^lem-87-9

> [!proof]+ Proof
> Theorem [[§84 Contraction by Vector Fields#^thm-84-6|§84.6]] with $k = 2$ and $(\mathbf{X}_0, \mathbf{X}_1, \mathbf{X}_2) = (\mathbf{X}, \mathbf{Y}, \mathbf{Z})$ reads
>
> $$
> \begin{aligned}d\omega(\mathbf{X}, \mathbf{Y}, \mathbf{Z}) ={}& \mathbf{X}\,\omega(\mathbf{Y}, \mathbf{Z}) - \mathbf{Y}\,\omega(\mathbf{X}, \mathbf{Z}) + \mathbf{Z}\,\omega(\mathbf{X}, \mathbf{Y}) \\
> &- \omega([\mathbf{X}, \mathbf{Y}], \mathbf{Z}) + \omega([\mathbf{X}, \mathbf{Z}], \mathbf{Y}) - \omega([\mathbf{Y}, \mathbf{Z}], \mathbf{X}) .\end{aligned}
> $$
>
> Since $\omega(\mathbf{X}, \mathbf{Z}) = -\omega(\mathbf{Z}, \mathbf{X})$ and $[\mathbf{X}, \mathbf{Z}] = -[\mathbf{Z}, \mathbf{X}]$, this is the cyclic form of the statement. (The submitted solution quotes the formula from Tu, Theorem 20.14.)

^pf-87-9

*Uses:* [[§84 Contraction by Vector Fields#^thm-84-6|§84.6]]

> [!theorem] Theorem §87.10: The Jacobi Identity for the Poisson Bracket
> For $f, g, h \in C^\infty(M)$,
>
> $$
> \{f, \{g, h\}\} + \{g, \{h, f\}\} + \{h, \{f, g\}\} = 0 .
> $$
>
> *Source: Assignment 10, Problem 3(e) · submitted solution*
>
> *Lee: Proposition 22.19(c)*

^thm-87-10

> [!proof]+ Proof
> *The Jacobi sum.* By Lemma [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-8|§87.8]](1), $\{f, \varphi\} = \Xi_f(\varphi)$ for every $\varphi \in C^\infty(M)$. Taking $\varphi = \{g, h\} = \omega(\Xi_g, \Xi_h)$, and permuting $f, g, h$ cyclically,
>
> $$
> \{f, \{g, h\}\} = \Xi_f\big(\omega(\Xi_g, \Xi_h)\big) , \quad \{g, \{h, f\}\} = \Xi_g\big(\omega(\Xi_h, \Xi_f)\big) , \quad \{h, \{f, g\}\} = \Xi_h\big(\omega(\Xi_f, \Xi_g)\big) .
> $$
>
> Let $J$ be the sum of the three; we show $J = 0$.
>
> *Applying $d\omega = 0$.* Take $(\mathbf{X}, \mathbf{Y}, \mathbf{Z}) = (\Xi_f, \Xi_g, \Xi_h)$ in Lemma [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-9|§87.9]]. The first three terms on the right are the three terms of $J$, and the left side vanishes since $d\omega = 0$. Hence
>
> $$
> J = \omega([\Xi_f, \Xi_g], \Xi_h) + \omega([\Xi_g, \Xi_h], \Xi_f) + \omega([\Xi_h, \Xi_f], \Xi_g) .
> $$
>
> *The bracket terms.* By Lemma [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-8|§87.8]](3) and (2),
>
> $$
> \omega([\Xi_f, \Xi_g], \Xi_h) = \omega\big(\Xi_{\{f, g\}}, \Xi_h\big) = \{\{f, g\}, h\} = -\{h, \{f, g\}\} ,
> $$
>
> and cyclically $\omega([\Xi_g, \Xi_h], \Xi_f) = -\{f, \{g, h\}\}$, $\omega([\Xi_h, \Xi_f], \Xi_g) = -\{g, \{h, f\}\}$. So the right-hand side is $-J$.
>
> *Conclusion.* $J = -J$, so $J = 0$.

^pf-87-10

*Uses:* [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-8|§87.8]], [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-9|§87.9]]

> [!theorem] Corollary §87.11: The Poisson Bracket Makes the Functions a Lie Algebra
> 1. The map $f \mapsto \Xi_f$, from $C^\infty(M)$ to $\mathfrak{X}(M)$, is linear.
> 2. $C^\infty(M)$ with the Poisson bracket is a Lie algebra (Definition [[§58 Lie Bracket and Lie Algebra#^def-58-2|§58.2]]).
> 3. $f \mapsto \Xi_f$ is a morphism of Lie algebras (Definition [[§58 Lie Bracket and Lie Algebra#^def-58-3|§58.3]]): $\Xi_{\{f, g\}} = [\Xi_f, \Xi_g]$.
>
> *Source: not from the assignment*
>
> *Lee: Corollary 22.20; Proposition 22.19*

^cor-87-11

> [!proof]+ Proof
> (1) For $f, g \in C^\infty(M)$ and $a, b \in \mathbb{R}$, the contraction is linear in the field (Lemma [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]]), so $\iota_{a\Xi_f + b\Xi_g}\omega = -a\, df - b\, dg = -d(af + bg)$, and $a\Xi_f + b\Xi_g = \Xi_{af + bg}$ by the uniqueness in Proposition [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-3|§87.3]]. (2) By (1) and the bilinearity of $\omega$, $\{f, g\} = \omega(\Xi_f, \Xi_g)$ is bilinear in $(f, g)$; it is antisymmetric (Lemma [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-8|§87.8]](2)) and satisfies the Jacobi identity (Theorem [[§87 Symplectic and Hamiltonian Vector Fields#^thm-87-10|§87.10]]). (3) is Lemma [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-8|§87.8]](3), with (1).

^pf-87-11

*Uses:* [[§84 Contraction by Vector Fields#^lem-84-1|§84.1]], [[§87 Symplectic and Hamiltonian Vector Fields#^prop-87-3|§87.3]], [[§87 Symplectic and Hamiltonian Vector Fields#^lem-87-8|§87.8]], [[§87 Symplectic and Hamiltonian Vector Fields#^thm-87-10|§87.10]]
