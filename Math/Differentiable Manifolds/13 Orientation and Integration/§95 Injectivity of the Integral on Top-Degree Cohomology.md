---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 95
tags: [differentiable-manifolds, math591]
---
← [[§94 Integration on Top-Degree Cohomology]] · ↑ [[· 13 Orientation and Integration]] · [[§96 The Degree of a Map]] →

*Stage: forms — A top-degree form with integral zero on a compact, connected, oriented manifold is exact. The proof passes to compactly supported forms on open sets: first on Euclidean space and balls, by induction on the dimension, then on unions of overlapping open sets, by a partition of unity.*

*(Lecture 38. The lecture gave this proof after the degree and its applications; it is placed here because the definition of the degree, [[§96 The Degree of a Map|§96]], uses it.)* The theorem that allows the degree to be defined in the first place is that for $M$ compact, oriented and connected, $\int_M : H^m(M) \to \mathbb{R}$ is an isomorphism (Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]]). It is well defined and onto ([[§94 Integration on Top-Degree Cohomology|§94]]). What remains is that its kernel is zero:

$$
\omega \in \Omega^m(M), \quad \int_M \omega = 0 \quad\Longrightarrow\quad \omega = d\eta \ \text{ for some } \eta \in \Omega^{m-1}(M) .
$$

The lecture sketched the proof in two steps and stated the key lemma; the details are filled in, along the lecture's route. Throughout, $m \ge 1$, and open subsets of an oriented manifold are oriented as in Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]].

> [!definition] Definition §95.1: Good Manifold
> An oriented, connected manifold $W$ of dimension $m$, not necessarily compact, is **good** if for every $\omega \in \Omega^m_0(W)$,
>
> $$
> \int_W \omega = 0 \quad\Longrightarrow\quad \omega = d\eta \ \text{ for some } \eta \in \Omega^{m-1}_0(W) .
> $$
>
> *Source: Lecture 38*

^def-95-1

The word is used only for this proof; it is not a standard term. The integral is always defined, since $\omega$ has compact support ([[§91 Integration of Forms on Oriented Manifolds|§91]]). The primitive $\eta$ is required to have compact support too, and this is the point: the Poincaré lemma (Corollary [[§89 Homotopy Invariance of De Rham Cohomology#^cor-89-10|§89.10]]) makes every top-degree form on a ball exact, but its primitive need not have compact support. The hypothesis $\int_W \omega = 0$ cannot be dropped: if $\omega = d\eta$ with $\eta$ compactly supported, then $\int_W \omega = 0$ by Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]]. In Lee's language, $W$ is good when integration is injective on the compactly supported cohomology $H^m_c(W)$ (Lee, Chapter 17, *Compactly Supported Cohomology*). The end result of the section is that every connected oriented manifold is good (Theorem [[§95 Injectivity of the Integral on Top-Degree Cohomology#^thm-95-8|§95.8]]).

Lecture 39 recalled the definition for an oriented manifold $W$ of dimension $m$ without the word connected: $W$ is (temporarily) called good if, for every $\omega \in \Omega^m_0(W)$, $\int_W \omega = 0$ implies $\omega = d\eta$ for some $\eta \in \Omega^{m-1}_0(W)$. Read that way, connectedness is a consequence rather than a hypothesis, and the lecture stated the main theorem in the form: an oriented manifold is good if and only if it is connected (Theorem [[§95 Injectivity of the Integral on Top-Degree Cohomology#^thm-95-9|§95.9]]). Its corollary is the injectivity of $\int_M$ on $H^m(M)$ (Corollary [[§95 Injectivity of the Integral on Top-Degree Cohomology#^cor-95-10|§95.10]]), and the key lemma is Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-6|§95.6]], proved in Lecture 39.

> [!theorem] Lemma §95.1: Goodness Passes along Diffeomorphisms
> Let $W$ and $W'$ be oriented, connected manifolds and $F : W' \to W$ a diffeomorphism. If $W$ is good, then $W'$ is good.
>
> *Source: Lecture 38 · filled in*

^lem-95-1

> [!proof]+ Proof
> *(The reason is from the lecture: the invariance of the integral; filled in.)* Since $W'$ is connected, $F$ is orientation preserving or orientation reversing (Proposition [[§93 Orientation-Preserving Maps#^prop-93-7|§93.7]]). Let $\omega' \in \Omega^m_0(W')$ with $\int_{W'} \omega' = 0$, and put $\omega = (F^{-1})^{\ast}\omega' \in \Omega^m(W)$. Its support is $F(\operatorname{supp}\omega')$, which is compact, and $F^{\ast}\omega = \omega'$. By Corollary [[§93 Orientation-Preserving Maps#^cor-93-6|§93.6]],
>
> $$
> \int_{W'} \omega' = \int_{W'} F^{\ast}\omega = \pm \int_W \omega ,
> $$
>
> so $\int_W \omega = 0$. Since $W$ is good, $\omega = d\eta$ with $\eta \in \Omega^{m-1}_0(W)$. Then $\omega' = F^{\ast}\omega = F^{\ast}(d\eta) = d(F^{\ast}\eta)$ (Theorem [[§81 The Exterior Derivative#^thm-81-10|§81.10]](4)), and $F^{\ast}\eta$ has the compact support $F^{-1}(\operatorname{supp}\eta)$.

^pf-95-1

*Uses:* [[§93 Orientation-Preserving Maps#^cor-93-6|§93.6]], [[§81 The Exterior Derivative#^thm-81-10|§81.10]], [[§93 Orientation-Preserving Maps#^prop-93-7|§93.7]]

The proof needs that $F$ preserves or reverses orientation; for a diffeomorphism of connected oriented manifolds this always holds (Proposition [[§93 Orientation-Preserving Maps#^prop-93-7|§93.7]], from Assignment 11). Where the lemma is applied below, the sign is also seen directly.

## Step 1: Euclidean Space and Balls Are Good

This step does not follow from the Poincaré lemma, because of the compact supports. The proof is by induction on the dimension, and the case of dimension $1$ shows the idea.

> [!theorem] Lemma §95.2: The Line Is Good
> $\mathbb{R}$ is good: if $f \in C^\infty_0(\mathbb{R})$ and $\int_{\mathbb{R}} f\, dx = 0$, then $f\, dx = dg$ for some $g \in C^\infty_0(\mathbb{R})$, namely
>
> $$
> g(x) = \int_{-R-1}^{x} f(t)\, dt ,
> $$
>
> where $\operatorname{supp} f \subseteq [-R, R]$. Moreover $\operatorname{supp} g \subseteq [-R, R]$.
>
> *Source: Lecture 38*
>
> *Lee: Lemma 17.27 (the case $n = p = 1$)*

^lem-95-2

> [!proof]+ Proof
> A one-form on $\mathbb{R}$ is $\omega = f\, dx$; it is compactly supported if $f$ is, with support in some large interval $[-R, R]$. Define $g$ as above, the accumulation function of $f$, starting to the left of the support. By the fundamental theorem of calculus $g' = f$, so $g$ is smooth and $dg = g'\, dx = f\, dx = \omega$. For $x < -R$, $g(x) = 0$, since $f = 0$ on $[-R-1, x]$. For $x > R$, the integral runs across the entire support, so $g(x) = \int_{\mathbb{R}} f\, dt = 0$. So $\operatorname{supp} g \subseteq [-R, R]$.

^pf-95-2

![[m591-95-1.svg]]

*(Figure after the board; the primitive is added.)* Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-2|§95.2]], with the colours of the figure in [[§94 Integration on Top-Degree Cohomology|§94]]: $f$ (dark) is supported in $[-R, R]$ with $\int f = 0$, so the positive area (red) and the negative area (blue) cancel. Its accumulation function $g$ (orange) starts at $0$ and returns to $0$ once the whole support has been crossed: a compactly supported primitive.

For dimension $2$ the lecture gave the plan. Now $\omega = f(x, y)\, dx \wedge dy$ with $\iint f\, dx\, dy = 0$, and one looks for compactly supported $P$, $Q$ with

$$
f = Q_x - P_y , \qquad\text{that is,}\qquad \omega = d(P\, dx + Q\, dy) .
$$

One integrates in the $x$ variable, $g(y) = \int f(x, y)\, dx$, a function of one variable, and reduces to the previous dimension. The next lemma carries this out in every dimension.

> [!theorem] Lemma §95.3: Compactly Supported Functions with Integral Zero Are Divergences
> Let $m \ge 1$ and $f \in C^\infty_0(\mathbb{R}^m)$ with $\displaystyle\int_{\mathbb{R}^m} f = 0$. Then there are $u_1, \ldots, u_m \in C^\infty_0(\mathbb{R}^m)$ with
>
> $$
> f = \sum_{i=1}^m \frac{\partial u_i}{\partial x^i} .
> $$
>
> *Source: Lecture 38 · filled in*

^lem-95-3

> [!proof]+ Proof
> *(The lecture named the induction on the dimension, did the case of dimension $1$ and sketched the step for dimension $2$; the induction is filled in.)* For $m = 1$ this is Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-2|§95.2]], with $u_1 = g$. Let $m \ge 2$, assume the statement in dimension $m - 1$, and let $f \in C^\infty_0(\mathbb{R}^m)$ with $\int f = 0$ and $\operatorname{supp} f \subseteq [-R, R]^m$. Write points as $(s, y)$ with $s = x^1 \in \mathbb{R}$ and $y = (x^2, \ldots, x^m) \in \mathbb{R}^{m-1}$.
>
> *Integrate out the first variable.* As in the lecture's plan, let
>
> $$
> g(y) = \int_{\mathbb{R}} f(s, y)\, ds = \int_{-R}^{R} f(s, y)\, ds .
> $$
>
> $g$ is smooth (differentiation under the integral sign over the compact interval $[-R, R]$; Lee, Theorem C.14), $g(y) = 0$ unless $y \in [-R, R]^{m-1}$, and $\int_{\mathbb{R}^{m-1}} g = \int_{\mathbb{R}^m} f = 0$, by Fubini's theorem for a continuous function with compact support. By the induction hypothesis,
>
> $$
> g = \sum_{i=2}^m \frac{\partial h_i}{\partial x^i} \qquad \text{with } h_2, \ldots, h_m \in C^\infty_0(\mathbb{R}^{m-1}) .
> $$
>
> *Correct $f$ along the lines in the $s$-direction.* Choose $e \in C^\infty_0(\mathbb{R})$ with $\operatorname{supp} e \subseteq [-R, R]$ and $\int_{\mathbb{R}} e = 1$ (Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]] on $\mathbb{R}$, with $p = 0$ and $O = (-R, R)$, gives $\theta = e\, dx$ with these properties, since $\int_{\mathbb{R}} e = \int_{\mathbb{R}} \theta = 1$ by Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|§91.3]]). The function $f(s, y) - g(y)\, e(s)$ has integral zero along every line in the $s$-direction, so, as for $m = 1$, put
>
> $$
> Q(s, y) = \int_{-R-1}^{s} \big( f(\sigma, y) - g(y)\, e(\sigma) \big)\, d\sigma .
> $$
>
> Then $\partial Q/\partial s = f(s, y) - g(y)\, e(s)$. $Q$ is smooth, as a partial antiderivative of a smooth function (Lemma [[§87 Cartan's Magic Formula#^lem-87-6|§87.6]]). $Q$ has compact support: it vanishes for $s < -R$, because the integrand vanishes there; for $s > R$, because then $Q(s, y) = g(y) - g(y) \cdot 1 = 0$; and for $y \notin [-R, R]^{m-1}$, because then $f(\sigma, y) = 0$ for all $\sigma$ and $g(y) = 0$. So $\operatorname{supp} Q \subseteq [-R, R]^m$.
>
> *Conclusion.* Since $e(s)$ does not depend on $y$, $g(y)\, e(s) = \sum_{i=2}^m \partial_i \big( h_i(y)\, e(s) \big)$. So
>
> $$
> f = \frac{\partial Q}{\partial x^1} + \sum_{i=2}^m \frac{\partial}{\partial x^i} \big( h_i(y)\, e(s) \big) ,
> $$
>
> which is the statement with $u_1 = Q$ and $u_i = h_i(y)\, e(s)$ for $i \ge 2$, all smooth with compact support. For $m = 2$, with $(x, y)$ for $(x^1, x^2)$, this is the lecture's $f = Q_x - P_y$, with $P = -h_2(y)\, e(x)$.

^pf-95-3

*Uses:* [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-2|§95.2]], [[§56 Vector Fields#^cor-56-7|§56.7]], [[§87 Cartan's Magic Formula#^lem-87-6|§87.6]], [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]], [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|Def. §91.3]]

> [!theorem] Lemma §95.4: An Open Ball Is Diffeomorphic to $\mathbb{R}^m$
> Let $B = B(c, r) \subseteq \mathbb{R}^m$ be an open ball. The map
>
> $$
> \Psi : B \to \mathbb{R}^m , \qquad \Psi(x) = \frac{x - c}{\sqrt{r^2 - |x - c|^2}} ,
> $$
>
> is a diffeomorphism with inverse $z \mapsto c + \dfrac{r z}{\sqrt{1 + |z|^2}}$, and $\det \Psi'(x) > 0$ for every $x \in B$: $\Psi$ is orientation preserving.
>
> *Source: not from lecture · filled in*

^lem-95-4

> [!proof]+ Proof
> Both formulas are smooth, since the square roots are of positive smooth functions. Write $y = x - c$ and $s = \sqrt{r^2 - |y|^2}$. *Inverse.* If $z = y/s$, then $1 + |z|^2 = r^2/s^2$, so $rz/\sqrt{1 + |z|^2} = y$. Conversely, if $y = rz/\sqrt{1 + |z|^2}$, then $|y| < r$ and $r^2 - |y|^2 = r^2/(1 + |z|^2)$, so $y/s = z$. *Jacobian.* $\partial(y_i/s)/\partial x^j = \delta_{ij}/s + y_i y_j/s^3$, so
>
> $$
> \Psi'(x) = \frac{1}{s}\Big( I + \frac{y\, y^T}{s^2} \Big) .
> $$
>
> The matrix in brackets fixes every vector orthogonal to $y$ and multiplies $y$ by $1 + |y|^2/s^2 = r^2/s^2$, so its determinant is $r^2/s^2$, and $\det \Psi'(x) = r^2 / s^{m+2} > 0$. (The homeomorphism of Lemma [[§1 Point-Set Topology Review#^lem-1-9|§1.9]] is not smooth at the center, which is why a different formula is used.) The identity charts of $B$ and $\mathbb{R}^m$ are positive for the standard orientations, so $\Psi$ is orientation preserving by Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]].

^pf-95-4

*Uses:* [[§1 Point-Set Topology Review#^lem-1-9|§1.9]], [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]]

> [!theorem] Proposition §95.5: Euclidean Space and Balls Are Good
> For every $m \ge 1$, $\mathbb{R}^m$ and every open ball $B \subseteq \mathbb{R}^m$, with the standard orientation, are good. So is every *coordinate ball* of an oriented manifold $W$: the domain $V$ of a positive chart $(V, \varphi)$ of $W$ for which $\varphi(V)$ is an open ball.
>
> *Source: Lecture 38 · filled in*
>
> *Lee: Lemma 17.27 (the case $p = n$)*

^prop-95-5

> [!proof]+ Proof
> *(The statement for balls is from the lecture. Lee proves it differently, with the ordinary Poincaré lemma.)* *$\mathbb{R}^m$.* A compactly supported $m$-form on $\mathbb{R}^m$ is $\omega = f\, dx^1 \wedge \cdots \wedge dx^m$ with $f \in C^\infty_0(\mathbb{R}^m)$, and $\int \omega = \int f$ (Definition [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|§91.3]]). If this is zero, take $u_1, \ldots, u_m$ as in Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-3|§95.3]] and let
>
> $$
> \eta = \sum_{i=1}^m (-1)^{i+1} u_i\; dx^1 \wedge \cdots \wedge \widehat{dx^i} \wedge \cdots \wedge dx^m \in \Omega^{m-1}_0(\mathbb{R}^m) .
> $$
>
> By Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-2|§94.2]], $d\eta = \big(\sum_i \partial u_i/\partial x^i\big)\, dx^1 \wedge \cdots \wedge dx^m = \omega$.
>
> *Balls.* By Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-4|§95.4]] there is an orientation-preserving diffeomorphism $\Psi : B \to \mathbb{R}^m$, so $B$ is good by Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-1|§95.1]].
>
> *Coordinate balls.* $V$ is connected, being homeomorphic to a ball. The chart $\varphi : V \to \varphi(V)$ is a diffeomorphism onto the ball $\varphi(V)$. It is orientation preserving: with the positive charts $(V, \varphi)$ of $V$ and the identity of $\varphi(V)$, its coordinate representation is the identity, with Jacobian determinant $1$ (Lemma [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]]). So $V$ is good by Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-1|§95.1]].

^pf-95-5

*Uses:* [[§91 Integration of Forms on Oriented Manifolds#^def-91-3|Def. §91.3]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-3|§95.3]], [[§94 Integration on Top-Degree Cohomology#^lem-94-2|§94.2]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-4|§95.4]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-1|§95.1]], [[§93 Orientation-Preserving Maps#^lem-93-3|§93.3]]

## Step 2: Connected Oriented Manifolds Are Good

The key step is a lemma on unions.

> [!theorem] Lemma §95.6: A Union of Two Overlapping Good Sets Is Good
> Let $W$ be an oriented manifold, and $A, B \subseteq W$ open, connected and good, with $A \cap B \neq \varnothing$. Then $A \cup B$ is good.
>
> *Source: Lecture 38 · Lecture 39*
>
> *Lee: Theorem 17.30 (the inductive step of the proof)*

^lem-95-6

> [!proof]+ Proof
> *(Lecture 38 stated the lemma and named the tool, a partition of unity; Lecture 39 gave this proof, in its notation: $\psi_A, \psi_B$ for the partition of unity and $\alpha, \beta$ for the primitives. The facts about supports, the existence of $\theta$, and the extension by zero are filled in.)* $A \cup B$ is connected, as a union of two connected sets that meet. Let $\omega \in \Omega^m_0(A \cup B)$ with $\int_{A \cup B} \omega = 0$. Forms with compact support in $A$ or in $B$ are regarded as forms on $A \cup B$ (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]]), with the same integrals (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-8|§91.8]]).
>
> *Splitting $\omega$.* Let $\{\psi_A, \psi_B\}$ be a partition of unity of $A \cup B$ subordinate to $\{A, B\}$ (Theorem [[§65 Partitions of Unity#^thm-65-7|§65.7]]):
>
> $$
> \psi_A + \psi_B \equiv 1 , \qquad \operatorname{supp}\psi_A \subseteq A , \qquad \operatorname{supp}\psi_B \subseteq B .
> $$
>
> Then $\omega = \psi_A\omega + \psi_B\omega$, and $\psi_A\omega \in \Omega^m_0(A)$: its support lies in $\operatorname{supp}\psi_A \cap \operatorname{supp}\omega$, a closed subset of the compact set $\operatorname{supp}\omega$, so it is compact, and it lies in $A$. Likewise $\psi_B\omega \in \Omega^m_0(B)$.
>
> *A form in the overlap.* Choose $\theta \in \Omega^m_0(A \cap B)$ with
>
> $$
> \int_{A \cap B} \theta = \int_A \psi_A\,\omega .
> $$
>
> *(Filled in: $A \cap B$ is a nonempty open subset of $W$, oriented as in Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]]; Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]], applied to the oriented manifold $A \cap B$ at one of its points, with $O = A \cap B$, gives $\theta_1 \in \Omega^m_0(A \cap B)$ with $\int_{A \cap B} \theta_1 = 1$; take $\theta = c\,\theta_1$ with $c = \int_A \psi_A\omega$.)* Write
>
> $$
> \omega = \underbrace{(\psi_A\omega - \theta)}_{\in\, \Omega^m_0(A)} + \underbrace{(\psi_B\omega + \theta)}_{\in\, \Omega^m_0(B)} .
> $$
>
> *Integrating.* The first part has integral $\int_A \psi_A\omega - \int_{A \cap B} \theta = 0$ by the choice of $\theta$. Integrating both sides, $0 = \int \omega = 0 + \int_B (\psi_B\omega + \theta)$, so the second part has integral zero too.
>
> *Primitives.* Since $A$ and $B$ are good, there are $\alpha \in \Omega^{m-1}_0(A)$ and $\beta \in \Omega^{m-1}_0(B)$ with
>
> $$
> \psi_A\omega - \theta = d\alpha , \qquad \psi_B\omega + \theta = d\beta .
> $$
>
> Extended by zero, $\alpha + \beta \in \Omega^{m-1}_0(A \cup B)$, and $\omega = d(\alpha + \beta)$. (In the notation of Lecture 38's statement, $\theta = c\,\theta_1$ is the transfer of the integral $c$ of the $A$-part, and $\alpha$, $\beta$ were called $\eta_A$, $\eta_B$.)

^pf-95-6

*Uses:* [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-8|§91.8]], [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]], [[§65 Partitions of Unity#^thm-65-7|§65.7]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]], [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]]

![[m591-95-2.svg]]

*(Figure after the board, Lecture 39; the equations are added.)* Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-6|§95.6]]: the form $\theta$ (orange), supported in the overlap of $A$ (solid) and $B$ (dashed), carries the integral $\int_A \psi_A\omega$ of the $A$-part of $\omega$ over to the $B$-part, so that both parts have integral zero.

The lemma is applied to a cover, taken in a suitable order.

> [!theorem] Lemma §95.7: Ordering an Open Cover of a Connected Space
> Let $X$ be a connected topological space and $V_1, V_2, \ldots$ a finite or countably infinite cover of $X$ by nonempty open sets. Then the sets can be relabeled $U_1, U_2, \ldots$, each $V_i$ occurring exactly once, so that, with $W_k = U_1 \cup \cdots \cup U_k$,
>
> $$
> W_k \cap U_{k+1} \neq \varnothing \qquad \text{for every } k .
> $$
>
> *Source: Lecture 38 · filled in*

^lem-95-7

> [!proof]+ Proof
> *(The lecture's argument: start with any set; some other set must meet it, since otherwise the space would be disconnected; and so on. The case of infinitely many sets is filled in.)* *One more set.* Suppose that $U_1, \ldots, U_k$ have been chosen among the $V_i$ and that some $V_i$ are still unused. Then some unused $V_i$ meets $W_k$. Otherwise $W_k$ and the union of the unused sets would be disjoint nonempty open sets covering $X$, contradicting connectedness.
>
> *The relabeling.* Take $U_1 = V_1$, and at each stage let $U_{k+1}$ be the unused $V_i$ meeting $W_k$ with the smallest index $i$. If the cover is finite, the process stops when every set is used.
>
> *Every $V_j$ is used.* Let the cover be infinite, and suppose that some $V_j$ is never used. If $V_j$ met some $W_k$, it would be a candidate at every later stage, since the $W_k$ increase. Each stage uses a candidate with an index smaller than $j$, a different one each time, and there are only $j - 1$ such indices: a contradiction. So $V_j$ is disjoint from $W_\infty = \bigcup_k W_k$, and so is every set that is never used. Then $W_\infty$ and the union of the sets never used are disjoint nonempty open sets covering $X$, contradicting connectedness again.

^pf-95-7

![[m591-95-3.svg]]

*(Not from lecture; figure added.)* The relabeling of Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-7|§95.7]]: each new set $U_{k+1}$ (dashed) meets the union $W_k$ of the earlier ones (grey). The overlap (orange) is where the bump form $\theta$ of Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-6|§95.6]] lives, which passes goodness from $W_k$ to $W_{k+1}$.

> [!theorem] Theorem §95.8: Connected Oriented Manifolds Are Good
> Every connected, oriented manifold $W$ of dimension $m \ge 1$ is good: every $\omega \in \Omega^m_0(W)$ with $\int_W \omega = 0$ is $d\eta$ for some $\eta \in \Omega^{m-1}_0(W)$.
>
> *Source: Lecture 38*
>
> *Lee: Theorem 17.30*

^thm-95-8

> [!proof]+ Proof
> *(The passage from the sets $W_k$ to $W$ is filled in.)* *A cover by good sets.* Every point of $W$ lies in a coordinate ball: restrict a positive chart at the point to the preimage of a small ball (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]](1)). Coordinate balls are connected and good (Proposition [[§95 Injectivity of the Integral on Top-Degree Cohomology#^prop-95-5|§95.5]]). By second countability, countably many of them cover $W$ (Lemma [[§62 Sets of Measure Zero#^lem-62-3|§62.3]]); call them $V_1, V_2, \ldots$.
>
> *The order.* By Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-7|§95.7]], relabel them $U_1, U_2, \ldots$ so that $W_k \cap U_{k+1} \neq \varnothing$ for every $k$, where $W_k = U_1 \cup \cdots \cup U_k$.
>
> *Each $W_k$ is connected and good,* by induction on $k$. $W_1 = U_1$ is a coordinate ball. If $W_k$ is connected and good, then $W_{k+1} = W_k \cup U_{k+1}$ is a union of two open, connected, good sets that meet, so it is connected and good by Lemma [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-6|§95.6]].
>
> *$W$ is good.* Let $\omega \in \Omega^m_0(W)$ with $\int_W \omega = 0$. The compact set $\operatorname{supp}\omega$ is covered by the increasing open sets $W_k$, so $\operatorname{supp}\omega \subseteq W_k$ for some $k$. By Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-8|§91.8]], $\omega|_{W_k} \in \Omega^m_0(W_k)$ with integral $\int_W \omega = 0$, so $\omega|_{W_k} = d\eta$ with $\eta \in \Omega^{m-1}_0(W_k)$. Extended by zero, $\eta \in \Omega^{m-1}_0(W)$ and $d\eta = \omega$ (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]]).

^pf-95-8

*Uses:* [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^prop-95-5|§95.5]], [[§62 Sets of Measure Zero#^lem-62-3|§62.3]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-7|§95.7]], [[§95 Injectivity of the Integral on Top-Degree Cohomology#^lem-95-6|§95.6]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-8|§91.8]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]]

> [!theorem] Theorem §95.9: Good Means Connected
> Let $W$ be an oriented manifold of dimension $m \ge 1$. Then $W$ has the property of Definition [[§95 Injectivity of the Integral on Top-Degree Cohomology#^def-95-1|§95.1]], for every $\omega \in \Omega^m_0(W)$,
>
> $$
> \int_W \omega = 0 \quad\Longrightarrow\quad \omega = d\eta \ \text{ for some } \eta \in \Omega^{m-1}_0(W) ,
> $$
>
> if and only if $W$ is connected.
>
> *Source: Lecture 39*

^thm-95-9

> [!proof]+ Proof
> *(Lecture 39 stated the theorem; the “if” part is Theorem [[§95 Injectivity of the Integral on Top-Degree Cohomology#^thm-95-8|§95.8]], and the “only if” part is filled in.)* *If.* Theorem [[§95 Injectivity of the Integral on Top-Degree Cohomology#^thm-95-8|§95.8]]. *Only if.* Suppose $W = W_1 \sqcup W_2$ with $W_1$, $W_2$ open, disjoint and nonempty. Lemma [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]], applied to the nonempty open subsets $W_i$ (oriented as in Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]]), gives $\theta_i \in \Omega^m_0(W_i)$ with $\int_{W_i} \theta_i = 1$; extended by zero, $\theta_i \in \Omega^m_0(W)$ (Lemma [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]]). Then $\omega = \theta_1 - \theta_2 \in \Omega^m_0(W)$ has $\int_W \omega = 0$. If $\omega = d\eta$ with $\eta \in \Omega^{m-1}_0(W)$, then $\eta|_{W_1}$ has support $\operatorname{supp}\eta \cap W_1$, a closed subset of the compact $\operatorname{supp}\eta$ ($W_1$ is closed in $W$, its complement $W_2$ being open), so $\eta|_{W_1} \in \Omega^{m-1}_0(W_1)$. By Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]] on $W_1$,
>
> $$
> 1 = \int_{W_1} \theta_1 = \int_{W_1} \omega|_{W_1} = \int_{W_1} d\big(\eta|_{W_1}\big) = 0 ,
> $$
>
> a contradiction. So the property fails for disconnected $W$.

^pf-95-9

*Uses:* [[§95 Injectivity of the Integral on Top-Degree Cohomology#^thm-95-8|§95.8]], [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]], [[§94 Integration on Top-Degree Cohomology#^prop-94-4|§94.4]], [[§94 Integration on Top-Degree Cohomology#^lem-94-6|§94.6]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-6|§91.6]], [[§91 Integration of Forms on Oriented Manifolds#^lem-91-7|§91.7]]

> [!theorem] Corollary §95.10: Integration Is Injective on Top-Degree Cohomology
> Let $M$ be a compact, connected, oriented manifold of dimension $m \ge 1$. If $\omega \in \Omega^m(M)$ and $\int_M \omega = 0$, then $\omega$ is exact. Hence $\int_M : H^m(M) \to \mathbb{R}$ is injective, and Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]] is proved.
>
> *Source: Lecture 38 · Lecture 39*
>
> *Lee: Theorem 17.31*

^cor-95-10

> [!remark]- Connections
> - The statement this completes: [[§83 The First Cohomology of the Circle#^thm-83-5|Thm. §83.5]]; the case of the circle, done by hand: [[§83 The First Cohomology of the Circle#^prop-83-4|Prop. §83.4]].
> - It is what makes the degree well defined: [[§96 The Degree of a Map#^def-96-1|Def. §96.1]].

> [!proof]+ Proof
> Since $M$ is compact, every form on $M$ has compact support: $\Omega^k_0(M) = \Omega^k(M)$. By Theorem [[§95 Injectivity of the Integral on Top-Degree Cohomology#^thm-95-8|§95.8]], $\omega = d\eta$ with $\eta \in \Omega^{m-1}(M)$. So the kernel of $\int_M$ on $H^m(M)$ is zero. With the surjectivity (Proposition [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]]), $\int_M$ is an isomorphism.

^pf-95-10

*Uses:* [[§95 Injectivity of the Integral on Top-Degree Cohomology#^thm-95-8|§95.8]], [[§94 Integration on Top-Degree Cohomology#^prop-94-7|§94.7]]

For compact $M$ the compact supports are automatic in the statement, but the proof needs them: the induction passes through open sets, which are not compact even when $M$ is.

**Transcription notes (Lecture 38, injectivity).** (1) The handwritten definition of “good” reads “$\exists\, \eta \in \Omega^m_0(W)$”; the primitive of an $m$-form is an $(m-1)$-form, $\eta \in \Omega^{m-1}_0(W)$, as in the board's statement of what must be shown. (2) The handwritten case $n = 1$ reads “$\deg g(x) = \int_{-R-1}^x f(t)\, dt$”; the word is “def”: define $g(x) = \ldots$. (3) “Let $\{U_i\}$ be an open cover of $M$ be a good manifold” means an open cover of $M$ by good open sets, for example coordinate balls. (4) “$A \cap B \neq 0$” means $A \cap B \neq \varnothing$. (5) The definition was first spoken for a manifold $M$; the letter was changed to $W$, which need not be compact.

**Transcription notes (Lecture 39, injectivity).** (1) The handwritten corollary reads “if $M$ is connected \& oriented, then $\int : H^m(M) \to \mathbb{R}$ is injective”; $M$ must also be compact, for $\int_M$ to be defined on all of $H^m(M)$ (Corollary [[§95 Injectivity of the Integral on Top-Degree Cohomology#^cor-95-10|§95.10]]). (2) In the proof of the key lemma, the handwritten “integrate both sides $\Rightarrow \int \psi_B\omega = 0$” should read $\int (\psi_B\omega + \theta) = 0$: it is the second part of the splitting whose integral vanishes. (3) The primitives are written $\alpha \in \Omega^{m-1}(A)$, $\beta \in \Omega^{m-1}(B)$; they have compact support, $\alpha \in \Omega^{m-1}_0(A)$ and $\beta \in \Omega^{m-1}_0(B)$, which is what goodness of $A$ and $B$ provides and what the extension by zero needs. (4) The handwritten theorem “$W$ is good iff $W$ is connected” refers to the definition recalled without the word connected (see the paragraph after Definition [[§95 Injectivity of the Integral on Top-Degree Cohomology#^def-95-1|§95.1]]).
