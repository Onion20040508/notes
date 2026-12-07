---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 13
section: 93
tags: [differentiable-manifolds, math591]
---
← [[§92 Integration on Top-Degree Cohomology]] · ↑ [[· 13 Orientation and Integration]] · [[§94 The Degree of a Map]] →

*Stage: forms — A top-degree form with integral zero on a compact, connected, oriented manifold is exact. The proof passes to compactly supported forms on open sets: first on Euclidean space and balls, by induction on the dimension, then on unions of overlapping open sets, by a partition of unity.*

*(Lecture 38. The lecture gave this proof after the degree and its applications; it is placed here because the definition of the degree, [[§94 The Degree of a Map|§94]], uses it.)* The theorem that allows the degree to be defined in the first place is that for $M$ compact, oriented and connected, $\int_M : H^m(M) \to \mathbb{R}$ is an isomorphism (Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]]). It is well defined and onto ([[§92 Integration on Top-Degree Cohomology|§92]]). What remains is that its kernel is zero:

$$
\omega \in \Omega^m(M), \quad \int_M \omega = 0 \quad\Longrightarrow\quad \omega = d\eta \ \text{ for some } \eta \in \Omega^{m-1}(M) .
$$

The lecture sketched the proof in two steps and stated the key lemma; the details are filled in, along the lecture's route. Throughout, $m \ge 1$, and open subsets of an oriented manifold are oriented as in Lemma [[§89 Integration of Forms on Oriented Manifolds#^lem-89-5|§89.5]].

> [!definition] Definition §93.1: Good Manifold
> An oriented, connected manifold $W$ of dimension $m$, not necessarily compact, is **good** if for every $\omega \in \Omega^m_0(W)$,
>
> $$
> \int_W \omega = 0 \quad\Longrightarrow\quad \omega = d\eta \ \text{ for some } \eta \in \Omega^{m-1}_0(W) .
> $$
>
> *Source: Lecture 38*

^def-93-1

The word is used only for this proof; it is not a standard term. The integral is always defined, since $\omega$ has compact support ([[§89 Integration of Forms on Oriented Manifolds|§89]]). The primitive $\eta$ is required to have compact support too, and this is the point: the Poincaré lemma (Corollary [[§87 Homotopy Invariance of De Rham Cohomology#^cor-87-9|§87.9]]) makes every top-degree form on a ball exact, but its primitive need not have compact support. The hypothesis $\int_W \omega = 0$ cannot be dropped: if $\omega = d\eta$ with $\eta$ compactly supported, then $\int_W \omega = 0$ by Proposition [[§92 Integration on Top-Degree Cohomology#^prop-92-3|§92.3]]. In Lee's language, $W$ is good when integration is injective on the compactly supported cohomology $H^m_c(W)$ (Lee, Chapter 17, *Compactly Supported Cohomology*). The end result of the section is that every connected oriented manifold is good (Theorem [[§93 Injectivity of the Integral on Top-Degree Cohomology#^thm-93-8|§93.8]]).

> [!theorem] Lemma §93.1: Goodness Passes along Diffeomorphisms
> Let $W$ and $W'$ be oriented, connected manifolds and $F : W' \to W$ a diffeomorphism that is orientation preserving, or orientation reversing (Definition [[§91 Orientation-Preserving Maps#^def-91-2|§91.2]]). If $W$ is good, then $W'$ is good.
>
> *Source: Lecture 38 · filled in*

^lem-93-1

> [!proof]+ Proof
> *(The reason is from the lecture: the invariance of the integral; filled in.)* Let $\omega' \in \Omega^m_0(W')$ with $\int_{W'} \omega' = 0$, and put $\omega = (F^{-1})^{\ast}\omega' \in \Omega^m(W)$. Its support is $F(\operatorname{supp}\omega')$, which is compact, and $F^{\ast}\omega = \omega'$. By Corollary [[§91 Orientation-Preserving Maps#^cor-91-5|§91.5]],
>
> $$
> \int_{W'} \omega' = \int_{W'} F^{\ast}\omega = \pm \int_W \omega ,
> $$
>
> so $\int_W \omega = 0$. Since $W$ is good, $\omega = d\eta$ with $\eta \in \Omega^{m-1}_0(W)$. Then $\omega' = F^{\ast}\omega = F^{\ast}(d\eta) = d(F^{\ast}\eta)$ (Theorem [[§81 The Exterior Derivative#^thm-81-7|§81.7]](4)), and $F^{\ast}\eta$ has the compact support $F^{-1}(\operatorname{supp}\eta)$.

^pf-93-1

*Uses:* [[§91 Orientation-Preserving Maps#^cor-91-5|§91.5]], [[§81 The Exterior Derivative#^thm-81-7|§81.7]]

The lecture stated this for every diffeomorphism. That a diffeomorphism of connected oriented manifolds is always orientation preserving or orientation reversing is a problem of Assignment 11, so that remark is added after the homework is handed in; below, the hypothesis is checked directly each time.

## Step 1: Euclidean Space and Balls Are Good

This step does not follow from the Poincaré lemma, because of the compact supports. The proof is by induction on the dimension, and the case of dimension $1$ shows the idea.

> [!theorem] Lemma §93.2: The Line Is Good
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

^lem-93-2

> [!proof]+ Proof
> A one-form on $\mathbb{R}$ is $\omega = f\, dx$; it is compactly supported if $f$ is, with support in some large interval $[-R, R]$. Define $g$ as above, the accumulation function of $f$, starting to the left of the support. By the fundamental theorem of calculus $g' = f$, so $g$ is smooth and $dg = g'\, dx = f\, dx = \omega$. For $x < -R$, $g(x) = 0$, since $f = 0$ on $[-R-1, x]$. For $x > R$, the integral runs across the entire support, so $g(x) = \int_{\mathbb{R}} f\, dt = 0$. So $\operatorname{supp} g \subseteq [-R, R]$.

^pf-93-2

![[m591-95-1.svg]]

*(Figure after the board; the primitive is added.)* Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-2|§93.2]], with the colours of the figure in [[§92 Integration on Top-Degree Cohomology|§92]]: $f$ (dark) is supported in $[-R, R]$ with $\int f = 0$, so the positive area (red) and the negative area (blue) cancel. Its accumulation function $g$ (orange) starts at $0$ and returns to $0$ once the whole support has been crossed: a compactly supported primitive.

For dimension $2$ the lecture gave the plan. Now $\omega = f(x, y)\, dx \wedge dy$ with $\iint f\, dx\, dy = 0$, and one looks for compactly supported $P$, $Q$ with

$$
f = Q_x - P_y , \qquad\text{that is,}\qquad \omega = d(P\, dx + Q\, dy) .
$$

One integrates in the $x$ variable, $g(y) = \int f(x, y)\, dx$, a function of one variable, and reduces to the previous dimension. The next lemma carries this out in every dimension.

> [!theorem] Lemma §93.3: Compactly Supported Functions with Integral Zero Are Divergences
> Let $m \ge 1$ and $f \in C^\infty_0(\mathbb{R}^m)$ with $\displaystyle\int_{\mathbb{R}^m} f = 0$. Then there are $u_1, \ldots, u_m \in C^\infty_0(\mathbb{R}^m)$ with
>
> $$
> f = \sum_{i=1}^m \frac{\partial u_i}{\partial x^i} .
> $$
>
> *Source: Lecture 38 · filled in*

^lem-93-3

> [!proof]+ Proof
> *(The lecture named the induction on the dimension, did the case of dimension $1$ and sketched the step for dimension $2$; the induction is filled in.)* For $m = 1$ this is Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-2|§93.2]], with $u_1 = g$. Let $m \ge 2$, assume the statement in dimension $m - 1$, and let $f \in C^\infty_0(\mathbb{R}^m)$ with $\int f = 0$ and $\operatorname{supp} f \subseteq [-R, R]^m$. Write points as $(s, y)$ with $s = x^1 \in \mathbb{R}$ and $y = (x^2, \ldots, x^m) \in \mathbb{R}^{m-1}$.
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
> *Correct $f$ along the lines in the $s$-direction.* Choose $e \in C^\infty_0(\mathbb{R})$ with $\operatorname{supp} e \subseteq [-R, R]$ and $\int_{\mathbb{R}} e = 1$ (a nonnegative bump function, Corollary [[§56 Vector Fields#^cor-56-7|§56.7]], divided by its integral). The function $f(s, y) - g(y)\, e(s)$ has integral zero along every line in the $s$-direction, so, as for $m = 1$, put
>
> $$
> Q(s, y) = \int_{-R-1}^{s} \big( f(\sigma, y) - g(y)\, e(\sigma) \big)\, d\sigma .
> $$
>
> Then $\partial Q/\partial s = f(s, y) - g(y)\, e(s)$. $Q$ is smooth: substituting $\sigma = -R - 1 + u\,(s + R + 1)$ writes it as $(s + R + 1)$ times an integral over $u \in [0, 1]$ of a smooth function of $(u, s, y)$ (Lee, Theorem C.14). $Q$ has compact support: it vanishes for $s < -R$, because the integrand vanishes there; for $s > R$, because then $Q(s, y) = g(y) - g(y) \cdot 1 = 0$; and for $y \notin [-R, R]^{m-1}$, because then $f(\sigma, y) = 0$ for all $\sigma$ and $g(y) = 0$. So $\operatorname{supp} Q \subseteq [-R, R]^m$.
>
> *Conclusion.* Since $e(s)$ does not depend on $y$, $g(y)\, e(s) = \sum_{i=2}^m \partial_i \big( h_i(y)\, e(s) \big)$. So
>
> $$
> f = \frac{\partial Q}{\partial x^1} + \sum_{i=2}^m \frac{\partial}{\partial x^i} \big( h_i(y)\, e(s) \big) ,
> $$
>
> which is the statement with $u_1 = Q$ and $u_i = h_i(y)\, e(s)$ for $i \ge 2$, all smooth with compact support. For $m = 2$, with $(x, y)$ for $(x^1, x^2)$, this is the lecture's $f = Q_x - P_y$, with $P = -h_2(y)\, e(x)$.

^pf-93-3

*Uses:* [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-2|§93.2]], [[§56 Vector Fields#^cor-56-7|§56.7]]

> [!theorem] Lemma §93.4: An Open Ball Is Diffeomorphic to $\mathbb{R}^m$
> Let $B = B(c, r) \subseteq \mathbb{R}^m$ be an open ball. The map
>
> $$
> \Psi : B \to \mathbb{R}^m , \qquad \Psi(x) = \frac{x - c}{\sqrt{r^2 - |x - c|^2}} ,
> $$
>
> is a diffeomorphism with inverse $z \mapsto c + \dfrac{r z}{\sqrt{1 + |z|^2}}$, and $\det \Psi'(x) > 0$ for every $x \in B$: $\Psi$ is orientation preserving.
>
> *Source: not from lecture · filled in*

^lem-93-4

> [!proof]+ Proof
> Both formulas are smooth, since the square roots are of positive smooth functions. Write $y = x - c$ and $s = \sqrt{r^2 - |y|^2}$. *Inverse.* If $z = y/s$, then $1 + |z|^2 = r^2/s^2$, so $rz/\sqrt{1 + |z|^2} = y$. Conversely, if $y = rz/\sqrt{1 + |z|^2}$, then $|y| < r$ and $r^2 - |y|^2 = r^2/(1 + |z|^2)$, so $y/s = z$. *Jacobian.* $\partial(y_i/s)/\partial x^j = \delta_{ij}/s + y_i y_j/s^3$, so
>
> $$
> \Psi'(x) = \frac{1}{s}\Big( I + \frac{y\, y^T}{s^2} \Big) .
> $$
>
> The matrix in brackets fixes every vector orthogonal to $y$ and multiplies $y$ by $1 + |y|^2/s^2 = r^2/s^2$, so its determinant is $r^2/s^2$, and $\det \Psi'(x) = r^2 / s^{m+2} > 0$. (The homeomorphism of Lemma [[§1 Point-Set Topology Review#^lem-1-9|§1.9]] is not smooth at the center, which is why a different formula is used.) The identity charts of $B$ and $\mathbb{R}^m$ are positive for the standard orientations, so $\Psi$ is orientation preserving by Lemma [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]].

^pf-93-4

*Uses:* [[§1 Point-Set Topology Review#^lem-1-9|§1.9]], [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]]

> [!theorem] Proposition §93.5: Euclidean Space and Balls Are Good
> For every $m \ge 1$, $\mathbb{R}^m$ and every open ball $B \subseteq \mathbb{R}^m$, with the standard orientation, are good. So is every *coordinate ball* of an oriented manifold $W$: the domain $V$ of a positive chart $(V, \varphi)$ of $W$ for which $\varphi(V)$ is an open ball.
>
> *Source: Lecture 38 · filled in*
>
> *Lee: Lemma 17.27 (the case $p = n$)*

^prop-93-5

> [!proof]+ Proof
> *(The statement for balls is from the lecture. Lee proves it differently, with the ordinary Poincaré lemma.)* *$\mathbb{R}^m$.* A compactly supported $m$-form on $\mathbb{R}^m$ is $\omega = f\, dx^1 \wedge \cdots \wedge dx^m$ with $f \in C^\infty_0(\mathbb{R}^m)$, and $\int \omega = \int f$ (Definition [[§89 Integration of Forms on Oriented Manifolds#^def-89-2|§89.2]]). If this is zero, take $u_1, \ldots, u_m$ as in Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-3|§93.3]] and let
>
> $$
> \eta = \sum_{i=1}^m (-1)^{i+1} u_i\; dx^1 \wedge \cdots \wedge \widehat{dx^i} \wedge \cdots \wedge dx^m \in \Omega^{m-1}_0(\mathbb{R}^m) .
> $$
>
> By Lemma [[§92 Integration on Top-Degree Cohomology#^lem-92-2|§92.2]], $d\eta = \big(\sum_i \partial u_i/\partial x^i\big)\, dx^1 \wedge \cdots \wedge dx^m = \omega$.
>
> *Balls.* By Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-4|§93.4]] there is an orientation-preserving diffeomorphism $\Psi : B \to \mathbb{R}^m$, so $B$ is good by Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-1|§93.1]].
>
> *Coordinate balls.* $V$ is connected, being homeomorphic to a ball. The chart $\varphi : V \to \varphi(V)$ is a diffeomorphism onto the ball $\varphi(V)$. It is orientation preserving: with the positive charts $(V, \varphi)$ of $V$ and the identity of $\varphi(V)$, its coordinate representation is the identity, with Jacobian determinant $1$ (Lemma [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]]). So $V$ is good by Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-1|§93.1]].

^pf-93-5

*Uses:* [[§89 Integration of Forms on Oriented Manifolds#^def-89-2|Def. §89.2]], [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-3|§93.3]], [[§92 Integration on Top-Degree Cohomology#^lem-92-2|§92.2]], [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-4|§93.4]], [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-1|§93.1]], [[§91 Orientation-Preserving Maps#^lem-91-3|§91.3]]

## Step 2: Connected Oriented Manifolds Are Good

The key step is a lemma on unions.

> [!theorem] Lemma §93.6: A Union of Two Overlapping Good Sets Is Good
> Let $W$ be an oriented manifold, and $A, B \subseteq W$ open, connected and good, with $A \cap B \neq \varnothing$. Then $A \cup B$ is good.
>
> *Source: Lecture 38 · filled in*
>
> *Lee: Theorem 17.30 (the inductive step of the proof)*

^lem-93-6

> [!proof]+ Proof
> *(The lecture stated the lemma and named the tool, a partition of unity; the argument is filled in, following Lee.)* $A \cup B$ is connected, as a union of two connected sets that meet. Let $\omega \in \Omega^m_0(A \cup B)$ with $\int_{A \cup B} \omega = 0$. Forms with compact support in $A$ or in $B$ are regarded as forms on $A \cup B$ (Lemma [[§89 Integration of Forms on Oriented Manifolds#^lem-89-6|§89.6]]), with the same integrals (Lemma [[§89 Integration of Forms on Oriented Manifolds#^lem-89-7|§89.7]]).
>
> *An auxiliary bump form in the overlap.* As in the proof of Proposition [[§92 Integration on Top-Degree Cohomology#^prop-92-5|§92.5]], a bump function with support in the domain of a positive chart that lies in the nonempty open set $A \cap B$ gives $\theta \in \Omega^m_0(A \cup B)$ with $\operatorname{supp}\theta \subseteq A \cap B$ and $\int \theta = 1$.
>
> *Splitting $\omega$.* Let $\{\rho_A, \rho_B\}$ be a partition of unity of $A \cup B$ subordinate to $\{A, B\}$ (Theorem [[§65 Partitions of Unity#^thm-65-7|§65.7]]), so $\omega = \rho_A\omega + \rho_B\omega$. The support of $\rho_A\omega$ lies in $\operatorname{supp}\rho_A \cap \operatorname{supp}\omega$, a closed subset of the compact set $\operatorname{supp}\omega$, so it is compact, and it lies in $A$; likewise for $\rho_B\omega$ and $B$. Let
>
> $$
> c = \int_{A \cup B} \rho_A\,\omega .
> $$
>
> *On $A$.* $\rho_A\omega - c\,\theta$ is compactly supported in $A$, with integral $c - c \cdot 1 = 0$. Since $A$ is good, $\rho_A\omega - c\,\theta = d\eta_A$ with $\eta_A \in \Omega^{m-1}_0(A)$.
>
> *On $B$.* $\rho_B\omega + c\,\theta$ is compactly supported in $B$, with integral
>
> $$
> \int \rho_B\,\omega + c = \int \omega - \int \rho_A\,\omega + c = 0 - c + c = 0 .
> $$
>
> Since $B$ is good, $\rho_B\omega + c\,\theta = d\eta_B$ with $\eta_B \in \Omega^{m-1}_0(B)$.
>
> *Gluing.* Extended by zero, $\eta = \eta_A + \eta_B \in \Omega^{m-1}_0(A \cup B)$, and
>
> $$
> d\eta = (\rho_A\omega - c\,\theta) + (\rho_B\omega + c\,\theta) = \omega .
> $$

^pf-93-6

*Uses:* [[§89 Integration of Forms on Oriented Manifolds#^lem-89-6|§89.6]], [[§89 Integration of Forms on Oriented Manifolds#^lem-89-7|§89.7]], [[§92 Integration on Top-Degree Cohomology#^prop-92-5|§92.5]], [[§65 Partitions of Unity#^thm-65-7|§65.7]]

![[m591-95-2.svg]]

*(Not from lecture; figure added.)* Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-6|§93.6]]: the bump form $\theta$ (orange) in the overlap of $A$ (solid) and $B$ (dashed) carries the integral $c$ of the $A$-part of $\omega$ over to the $B$-part, so that both parts have integral zero.

The lemma is applied to a cover, taken in a suitable order.

> [!theorem] Lemma §93.7: Ordering an Open Cover of a Connected Space
> Let $X$ be a connected topological space and $V_1, V_2, \ldots$ a finite or countably infinite cover of $X$ by nonempty open sets. Then the sets can be relabeled $U_1, U_2, \ldots$, each $V_i$ occurring exactly once, so that, with $W_k = U_1 \cup \cdots \cup U_k$,
>
> $$
> W_k \cap U_{k+1} \neq \varnothing \qquad \text{for every } k .
> $$
>
> *Source: Lecture 38 · filled in*

^lem-93-7

> [!proof]+ Proof
> *(The lecture's argument: start with any set; some other set must meet it, since otherwise the space would be disconnected; and so on. The case of infinitely many sets is filled in.)* *One more set.* Suppose that $U_1, \ldots, U_k$ have been chosen among the $V_i$ and that some $V_i$ are still unused. Then some unused $V_i$ meets $W_k$. Otherwise $W_k$ and the union of the unused sets would be disjoint nonempty open sets covering $X$, contradicting connectedness.
>
> *The relabeling.* Take $U_1 = V_1$, and at each stage let $U_{k+1}$ be the unused $V_i$ meeting $W_k$ with the smallest index $i$. If the cover is finite, the process stops when every set is used.
>
> *Every $V_j$ is used.* Let the cover be infinite, and suppose that some $V_j$ is never used. If $V_j$ met some $W_k$, it would be a candidate at every later stage, since the $W_k$ increase. Each stage uses a candidate with an index smaller than $j$, a different one each time, and there are only $j - 1$ such indices: a contradiction. So $V_j$ is disjoint from $W_\infty = \bigcup_k W_k$, and so is every set that is never used. Then $W_\infty$ and the union of the sets never used are disjoint nonempty open sets covering $X$, contradicting connectedness again.

^pf-93-7

![[m591-95-3.svg]]

*(Not from lecture; figure added.)* The relabeling of Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-7|§93.7]]: each new set $U_{k+1}$ (dashed) meets the union $W_k$ of the earlier ones (grey). The overlap (orange) is where the bump form $\theta$ of Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-6|§93.6]] lives, which passes goodness from $W_k$ to $W_{k+1}$.

> [!theorem] Theorem §93.8: Connected Oriented Manifolds Are Good
> Every connected, oriented manifold $W$ of dimension $m \ge 1$ is good: every $\omega \in \Omega^m_0(W)$ with $\int_W \omega = 0$ is $d\eta$ for some $\eta \in \Omega^{m-1}_0(W)$.
>
> *Source: Lecture 38*
>
> *Lee: Theorem 17.30*

^thm-93-8

> [!proof]+ Proof
> *(The passage from the sets $W_k$ to $W$ is filled in.)* *A cover by good sets.* Every point of $W$ lies in a coordinate ball: restrict a positive chart at the point to the preimage of a small ball (Lemma [[§89 Integration of Forms on Oriented Manifolds#^lem-89-5|§89.5]](1)). Coordinate balls are connected and good (Proposition [[§93 Injectivity of the Integral on Top-Degree Cohomology#^prop-93-5|§93.5]]). By second countability, countably many of them cover $W$ (Lemma [[§62 Sets of Measure Zero#^lem-62-3|§62.3]]); call them $V_1, V_2, \ldots$.
>
> *The order.* By Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-7|§93.7]], relabel them $U_1, U_2, \ldots$ so that $W_k \cap U_{k+1} \neq \varnothing$ for every $k$, where $W_k = U_1 \cup \cdots \cup U_k$.
>
> *Each $W_k$ is connected and good,* by induction on $k$. $W_1 = U_1$ is a coordinate ball. If $W_k$ is connected and good, then $W_{k+1} = W_k \cup U_{k+1}$ is a union of two open, connected, good sets that meet, so it is connected and good by Lemma [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-6|§93.6]].
>
> *$W$ is good.* Let $\omega \in \Omega^m_0(W)$ with $\int_W \omega = 0$. The compact set $\operatorname{supp}\omega$ is covered by the increasing open sets $W_k$, so $\operatorname{supp}\omega \subseteq W_k$ for some $k$. By Lemma [[§89 Integration of Forms on Oriented Manifolds#^lem-89-7|§89.7]], $\omega|_{W_k} \in \Omega^m_0(W_k)$ with integral $\int_W \omega = 0$, so $\omega|_{W_k} = d\eta$ with $\eta \in \Omega^{m-1}_0(W_k)$. Extended by zero, $\eta \in \Omega^{m-1}_0(W)$ and $d\eta = \omega$ (Lemma [[§89 Integration of Forms on Oriented Manifolds#^lem-89-6|§89.6]]).

^pf-93-8

*Uses:* [[§89 Integration of Forms on Oriented Manifolds#^lem-89-5|§89.5]], [[§93 Injectivity of the Integral on Top-Degree Cohomology#^prop-93-5|§93.5]], [[§62 Sets of Measure Zero#^lem-62-3|§62.3]], [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-7|§93.7]], [[§93 Injectivity of the Integral on Top-Degree Cohomology#^lem-93-6|§93.6]], [[§89 Integration of Forms on Oriented Manifolds#^lem-89-7|§89.7]], [[§89 Integration of Forms on Oriented Manifolds#^lem-89-6|§89.6]]

> [!theorem] Corollary §93.9: Integration Is Injective on Top-Degree Cohomology
> Let $M$ be a compact, connected, oriented manifold of dimension $m \ge 1$. If $\omega \in \Omega^m(M)$ and $\int_M \omega = 0$, then $\omega$ is exact. Hence $\int_M : H^m(M) \to \mathbb{R}$ is injective, and Theorem [[§83 The First Cohomology of the Circle#^thm-83-5|§83.5]] is proved.
>
> *Source: Lecture 38*
>
> *Lee: Theorem 17.31*

^cor-93-9

> [!remark]- Connections
> - The statement this completes: [[§83 The First Cohomology of the Circle#^thm-83-5|Thm. §83.5]]; the case of the circle, done by hand: [[§83 The First Cohomology of the Circle#^prop-83-4|Prop. §83.4]].
> - It is what makes the degree well defined: [[§94 The Degree of a Map#^def-94-1|Def. §94.1]].

> [!proof]+ Proof
> Since $M$ is compact, every form on $M$ has compact support: $\Omega^k_0(M) = \Omega^k(M)$. By Theorem [[§93 Injectivity of the Integral on Top-Degree Cohomology#^thm-93-8|§93.8]], $\omega = d\eta$ with $\eta \in \Omega^{m-1}(M)$. So the kernel of $\int_M$ on $H^m(M)$ is zero. With the surjectivity (Proposition [[§92 Integration on Top-Degree Cohomology#^prop-92-5|§92.5]]), $\int_M$ is an isomorphism.

^pf-93-9

*Uses:* [[§93 Injectivity of the Integral on Top-Degree Cohomology#^thm-93-8|§93.8]], [[§92 Integration on Top-Degree Cohomology#^prop-92-5|§92.5]]

For compact $M$ the compact supports are automatic in the statement, but the proof needs them: the induction passes through open sets, which are not compact even when $M$ is.

**Transcription notes (Lecture 38, injectivity).** (1) The handwritten definition of “good” reads “$\exists\, \eta \in \Omega^m_0(W)$”; the primitive of an $m$-form is an $(m-1)$-form, $\eta \in \Omega^{m-1}_0(W)$, as in the board's statement of what must be shown. (2) The handwritten case $n = 1$ reads “$\deg g(x) = \int_{-R-1}^x f(t)\, dt$”; the word is “def”: define $g(x) = \ldots$. (3) “Let $\{U_i\}$ be an open cover of $M$ be a good manifold” means an open cover of $M$ by good open sets, for example coordinate balls. (4) “$A \cap B \neq 0$” means $A \cap B \neq \varnothing$. (5) The definition was first spoken for a manifold $M$; the letter was changed to $W$, which need not be compact.
