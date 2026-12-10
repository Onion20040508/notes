---
type: section
subject: "[[Functional Analysis]]"
chapter: 5
section: 25
tags: [functional-analysis, math556]
---
← [[§24 The Parallelogram Law and Jordan–von Neumann]] · ↑ [[· 5 Inner Product Spaces]] · [[§26 Bounded Linear Functionals and the Riesz Representation Theorem]] →

*Stage: inner products — Threads meet: convexity $\times$ completeness. Closest points; the orthogonal complement replaces the quotient of [[§2 Quotient Spaces and Complements#Quotient Spaces|§2]].*

*Lecture 7.*

Everything from here on uses completeness, and the results are the ones for which Hilbert spaces are named. On the method: much of what is proved below is familiar from $\mathbb{R}^n$, and the proofs there never used finite-dimensionality — so they go through unchanged. The one new ingredient is that a closest point must be *produced* as a limit, which is where completeness enters.

## Continuity of the Inner Product

> [!theorem] Lemma §25.1: The Inner Product is Continuous
> Let $(X, (\cdot,\cdot))$ be an inner product space. If $x_n \to x_0$ and $y_n \to y_0$ in $X$, then $(x_n, y_n) \to (x_0, y_0)$ in $\mathbb{F}$.
>
> *Lax: §6.1, Exercise 2*

^lem-25-1

> [!proof]+ Proof
> Insert $(x_0, y_n)$ and use sesquilinearity in each slot:
>
> $$
> (x_n, y_n) - (x_0, y_0) = (x_n - x_0,\, y_n) + (x_0,\, y_n - y_0).
> $$
>
> By the triangle inequality in $\mathbb{F}$ and Cauchy–Schwarz (Theorem [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]),
>
> $$
> \bigl| (x_n, y_n) - (x_0, y_0) \bigr| \le \|x_n - x_0\|\,\|y_n\| + \|x_0\|\,\|y_n - y_0\| .
> $$
>
> The second term tends to $0$ because $\|y_n - y_0\| \to 0$ and $\|x_0\|$ is a fixed number. For the first term, $\|x_n - x_0\| \to 0$, and the factor $\|y_n\|$ is bounded: $\|y_n\| \le \|y_n - y_0\| + \|y_0\| \le M$ for some $M$, since a sequence tending to $0$ is bounded. So the first term is at most $M\|x_n - x_0\| \to 0$.

^pf-25-1

*Uses:* [[§22 Definition and Examples#^def-22-1|Def. §22.1]], [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]], [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-2|§23.2]], [[§11 Normed Linear Spaces#^def-11-4|Def. §11.4]]

> [!remark] Remark
> The factor $\|y_n\|$ cannot be dropped and cannot a priori be assumed bounded; that it is bounded follows from convergence of $y_n$, by subadditivity. Continuity in each variable separately ($x_n \to x_0$ with $y$ fixed) is the special case $y_n = y_0$, and is what is used below. Continuity of the norm (Proposition [[§11 Normed Linear Spaces#^prop-11-4|§11.4]]) is the case $y_n = x_n$, $y_0 = x_0$.

^rem-25-1

## The Projection Theorem

> [!theorem] Theorem §25.2: Closest Point in a Closed Convex Set
> Let $H$ be a Hilbert space and $K \subset H$ a nonempty closed convex subset. For every $x_0 \in H$ there is a unique $y_0 \in K$ such that
>
> $$
> \|x_0 - y_0\| = \operatorname{dist}(x_0, K) := \inf_{y \in K} \|x_0 - y\| .
> $$
>
> *Lax: §6.2, Thm 2*

^thm-25-2

> [!proof]+ Proof
> If $x_0 \in K$, take $y_0 = x_0$; it is unique since $\|x_0 - y\| = 0$ forces $y = x_0$. So assume $x_0 \notin K$ and put $d = \operatorname{dist}(x_0, K)$.
>
> **Step 1: $d > 0$.** If $d = 0$ there would be $y_n \in K$ with $\|x_0 - y_n\| \to 0$, i.e. $y_n \to x_0$, and closedness of $K$ would give $x_0 \in K$.
>
> **Step 2: a minimizing sequence.** Since $d$ is the greatest lower bound of $\{\|x_0 - y\| : y \in K\}$, for each integer $m \ge 1$ there is $y_m \in K$ with
>
> $$
> d^2 \le \|x_0 - y_m\|^2 < d^2 + \frac{1}{m}. \tag{5.2}
> $$
>
> (The first inequality holds for every point of $K$.) We show $\{y_m\}$ is Cauchy; it then converges by completeness of $H$, and its limit lies in $K$ by closedness.
>
> **Step 3: Cauchy, via the parallelogram law.** Fix $m, n$. Apply the parallelogram law (Proposition [[§24 The Parallelogram Law and Jordan–von Neumann#^prop-24-1|§24.1]](a)) to $a = x_0 - y_m$ and $b = x_0 - y_n$, so that $a + b = 2x_0 - (y_m + y_n)$ and $a - b = y_n - y_m$:
>
> $$
> \|2x_0 - (y_m + y_n)\|^2 + \|y_n - y_m\|^2 = 2\|x_0 - y_m\|^2 + 2\|x_0 - y_n\|^2 .
> $$
>
> The first term is $4\,\bigl\| x_0 - \tfrac{y_m + y_n}{2} \bigr\|^2$, and the midpoint $\tfrac{y_m + y_n}{2}$ lies in $K$ by convexity, so this term is at least $4d^2$. Rearranging and using (5.2),
>
> $$
> \|y_n - y_m\|^2 = 2\|x_0 - y_m\|^2 + 2\|x_0 - y_n\|^2 - 4\,\Bigl\| x_0 - \frac{y_m + y_n}{2} \Bigr\|^2 < 2\Bigl( d^2 + \frac1m \Bigr) + 2\Bigl( d^2 + \frac1n \Bigr) - 4d^2 = \frac2m + \frac2n ,
> $$
>
> which tends to $0$ as $m, n \to \infty$. So $\{y_m\}$ is Cauchy.
>
> **Step 4: the limit is a closest point.** By completeness there is $y_0 \in H$ with $y_m \to y_0$, and $y_0 \in K$ because $K$ is closed. By continuity of the norm (Proposition [[§11 Normed Linear Spaces#^prop-11-4|§11.4]]), $x_0 - y_m \to x_0 - y_0$ gives
>
> $$
> \|x_0 - y_0\|^2 = \lim_{m \to \infty} \|x_0 - y_m\|^2 = d^2 ,
> $$
>
> the last equality by (5.2). (A continuity lemma is needed at this point; Lemma [[§25 Projection and Orthogonal Decomposition#^lem-25-1|§25.1]] supplies one, but continuity of the norm suffices here.)
>
> **Step 5: uniqueness.** Let $y_0, y_1 \in K$ both satisfy $\|x_0 - y_0\| = \|x_0 - y_1\| = d$. The parallelogram law with $a = x_0 - y_0$, $b = x_0 - y_1$ gives
>
> $$
> \|2x_0 - (y_0 + y_1)\|^2 + \|y_0 - y_1\|^2 = 2d^2 + 2d^2 = 4d^2 .
> $$
>
> As in Step 3, the first term is $4\|x_0 - \tfrac{y_0 + y_1}{2}\|^2 \ge 4d^2$, since the midpoint is in $K$. So $\|y_0 - y_1\|^2 \le 0$, i.e. $y_0 = y_1$.

^pf-25-2

*Uses:* [[§23 Cauchy–Schwarz and the Induced Norm#^def-23-1|Def. §23.1]], [[§24 The Parallelogram Law and Jordan–von Neumann#^prop-24-1|§24.1]], [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-3|Def. §3.3]], [[§11 Normed Linear Spaces#^def-11-5|Def. §11.5]], [[§11 Normed Linear Spaces#^def-11-6|Def. §11.6]], [[§11 Normed Linear Spaces#^prop-11-4|§11.4]], [[§25 Projection and Orthogonal Decomposition#^lem-25-1|§25.1]]

> [!remark]- Connections
> - The finite-dimensional case, minimizing distance to a subspace: [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-61|LADR 6.61]].
> - The minimize-then-perturb pattern: [[Functional Analysis Problem-Solving Techniques#^rem-t11|Technique 11]].
> - Computational version: [[§52 Orthogonal Projections#^thm-52-3|235 Thm. §52.3]] (the case of a subspace of ℝⁿ, where the closest point is the orthogonal projection, with worked distances).

![[m556-18-1.svg]]
*A minimizing sequence $y_n \in K$ (gray dashes) with $\|x_0 - y_n\| \to \operatorname{dist}(x_0, K)$, converging to the closest point $y_0$ (red). The dotted arc is the sphere of radius $\operatorname{dist}(x_0, K)$ about $x_0$: it touches $K$ only at $y_0$. The proof has to produce $y_0$ as a limit, which is where completeness and closedness enter.*

![[m556-18-4.svg]]
*Uniqueness needs the inner product. The same half-plane $K$ (blue) and the same point $x_0$, with the ball of radius $\operatorname{dist}(x_0, K)$ in two norms (dashed). The round Euclidean ball touches $K$ at a single point $y_0$ (red); the $\ell^1$ ball has a flat edge lying along the boundary of $K$, so every point of that segment (red) is a closest point. The midpoint of two of them is just as close, which the parallelogram law forbids in a Hilbert space.*

![[m556-18-a1.gif|480]]

*(Not from lecture; animation added, vault only.)* The half-plane $K = \{x_1 + x_2 \ge 2\}$ of the figure and a point $x_0$ moving on a circle. Left, Euclidean: the ball of radius $\operatorname{dist}(x_0, K)$ touches $K$ at a single point (red), the foot of the perpendicular. Right, $\ell^1$: the ball is a diamond whose edge is parallel to $\partial K$, and it touches along a whole segment of closest points.

> [!remark] Remark: Where Each Hypothesis Enters
> Convexity puts the midpoint $\tfrac{y_m + y_n}{2}$ in $K$, which is what makes the cross term in the parallelogram law large and forces $\|y_n - y_m\|$ small; this is the whole mechanism, and it is why the parallelogram law — hence an inner product, not merely a norm — is needed. Completeness of $H$ turns the Cauchy sequence into a limit; closedness of $K$ keeps that limit in $K$. The theorem fails without each: in $\ell^1$ (no inner product) closest points need not be unique (Example [[§25 Projection and Orthogonal Decomposition#^ex-25-1|§25.1]]); in an incomplete inner product space a minimizing sequence need not converge (Example [[§25 Projection and Orthogonal Decomposition#^ex-25-2|§25.2]]); for $K$ open the infimum need not be attained (Example [[§25 Projection and Orthogonal Decomposition#^ex-25-3|§25.3]]); for $K$ closed but not convex closest points need not be unique (Example [[§25 Projection and Orthogonal Decomposition#^ex-25-4|§25.4]]). The same midpoint argument gives uniqueness.

^rem-25-2

> [!example] Example §25.1: Closest Points in $\ell^1$ Need Not Be Unique
> In the Banach space $\ell^1$ (Theorem [[§18 Minkowski's Inequality and the Spaces ℓᵖ#^thm-18-5|§18.5]]) let
>
> $$
> K = \{ t e_1 + (1 - t) e_2 : 0 \le t \le 1 \}, \qquad x_0 = 0 .
> $$
>
> We show that $K$ is nonempty, closed and convex, and that every point of $K$ is a closest point to $x_0$.
>
> *Convex.* For $t, s, \lambda \in [0,1]$, $(1 - \lambda)\bigl( t e_1 + (1-t) e_2 \bigr) + \lambda \bigl( s e_1 + (1-s) e_2 \bigr) = u e_1 + (1 - u) e_2$ with $u = (1 - \lambda) t + \lambda s \in [0,1]$.
>
> *Closed.* Let $y_k = t_k e_1 + (1 - t_k) e_2 \in K$ converge to $y$ in $\ell^1$. A single coordinate is at most the $\ell^1$ norm, so $|t_k - y_1| \le \|y_k - y\|_1 \to 0$, and $t_k \to t := y_1 \in [0,1]$ because $[0,1]$ is closed. Then $\|y_k - (t e_1 + (1-t) e_2)\|_1 = |t_k - t| + |t - t_k| \to 0$, and by uniqueness of limits $y = t e_1 + (1-t) e_2 \in K$.
>
> *Every point is closest.* For $y = t e_1 + (1-t) e_2 \in K$, $\|x_0 - y\|_1 = |t| + |1 - t| = t + (1 - t) = 1$. So $\operatorname{dist}(x_0, K) = 1$, and it is attained at every one of the infinitely many points of $K$.
>
> Here $\ell^1$ is complete and $K$ is closed and convex; what is missing is the parallelogram law, which fails in $\ell^1$ (Corollary [[§24 The Parallelogram Law and Jordan–von Neumann#^cor-24-3|§24.3]]).
>
> *Source: filled in*

^ex-25-1

> [!example] Example §25.2: No Closest Point in an Incomplete Inner Product Space
> Let $X = c_{00}$, the finitely supported sequences, with the inner product $(y, z) = \sum_i y_i \overline{z_i}$ of $\ell^2$ (Example [[§22 Definition and Examples#^ex-22-2|§22.2]]); $X$ is an inner product space that is not complete. Let $a = (1, \tfrac12, \tfrac13, \ldots) \in \ell^2$, which is not in $c_{00}$, and
>
> $$
> K = \{ y \in c_{00} : (y, a) = 1 \} = \Bigl\{ y \in c_{00} : \sum_i \frac{y_i}{i} = 1 \Bigr\}, \qquad x_0 = 0 .
> $$
>
> We show that $K$ is a nonempty closed convex subset of $X$, that $\operatorname{dist}(x_0, K) = 1/\|a\|$, that no point of $K$ attains it, and that a minimizing sequence has no limit in $X$. All norms are $\ell^2$ norms.
>
> *Nonempty, convex, closed.* $e_1 \in K$. If $(y, a) = (z, a) = 1$ and $\lambda \in [0,1]$, then $((1 - \lambda) y + \lambda z, a) = 1$. If $y_k \in K$ and $y_k \to y$ in $X$, then $(y_k, a) \to (y, a)$ by continuity of the inner product of $\ell^2$ (Lemma [[§25 Projection and Orthogonal Decomposition#^lem-25-1|§25.1]]), so $(y, a) = 1$ and $y \in K$.
>
> *A lower bound.* For $y \in K$, Cauchy–Schwarz (Theorem [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]) gives $1 = |(y, a)| \le \|y\|\,\|a\|$, so $\|y\| \ge 1/\|a\|$.
>
> *A minimizing sequence.* Let $a^{(n)} = (1, \tfrac12, \ldots, \tfrac1n, 0, 0, \ldots) \in c_{00}$ and $y^{(n)} = a^{(n)} / \|a^{(n)}\|^2$. Then $(y^{(n)}, a) = \sum_{i \le n} i^{-2} / \|a^{(n)}\|^2 = 1$, so $y^{(n)} \in K$, and $\|y^{(n)}\| = 1/\|a^{(n)}\| \to 1/\|a\|$ because $\|a^{(n)}\|^2 = \sum_{i \le n} i^{-2} \to \|a\|^2$. With the lower bound, $\operatorname{dist}(x_0, K) = 1/\|a\|$.
>
> *Not attained.* Suppose $y \in K$ with $\|y\| = 1/\|a\|$, and put $c = 1/\|a\|^2$. Expanding as in [[§23 Cauchy–Schwarz and the Induced Norm#^pf-23-1|(5.1)]], and using $(y, a) = 1$,
>
> $$
> \|y - c\,a\|^2 = \|y\|^2 - 2c\operatorname{Re}(y, a) + c^2 \|a\|^2 = \frac{1}{\|a\|^2} - \frac{2}{\|a\|^2} + \frac{1}{\|a\|^2} = 0 ,
> $$
>
> so $y = a / \|a\|^2$, which has every entry nonzero and is not in $c_{00}$: a contradiction.
>
> *The minimizing sequence does not converge in $X$.* In $\ell^2$, $a^{(n)} \to a$ (the tail $\sum_{i > n} i^{-2} \to 0$) and $\|a^{(n)}\| \to \|a\|$, so $y^{(n)} \to a / \|a\|^2$; in particular $\{y^{(n)}\}$ is Cauchy in $X$. A limit in $X$ would be a limit in $\ell^2$, hence equal to $a / \|a\|^2 \notin c_{00}$ by uniqueness of limits. So the Cauchy minimizing sequence has no limit in $X$: exactly the step of Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-2|§25.2]] that uses completeness.
>
> *Source: filled in*

^ex-25-2

> [!example] Example §25.3: An Open Convex Set Without a Closest Point
> Let $H \neq \{0\}$ be a Hilbert space, $K = \{ y \in H : \|y\| < 1 \}$ the open unit ball, and $x_0 \in H$ with $\|x_0\| = 2$. We show that $K$ is nonempty and convex, that $\operatorname{dist}(x_0, K) = 1$, and that no point of $K$ attains it.
>
> *Convex.* If $\|y\|, \|z\| < 1$ and $\lambda \in [0,1]$, then $\|(1 - \lambda) y + \lambda z\| \le (1 - \lambda)\|y\| + \lambda\|z\| < 1$. And $0 \in K$.
>
> *No point attains the distance $1$.* For $y \in K$, the reverse triangle inequality gives $\|x_0 - y\| \ge \|x_0\| - \|y\| > 2 - 1 = 1$.
>
> *The infimum is $1$.* For $0 < t < 1$, $y_t = \tfrac{t}{2} x_0$ has $\|y_t\| = t < 1$, so $y_t \in K$, and $\|x_0 - y_t\| = (1 - \tfrac t2)\,\|x_0\| = 2 - t \to 1$ as $t \to 1$.
>
> So $\operatorname{dist}(x_0, K) = 1$ is not attained. The points $y_t$ approach $x_0 / 2$, which has norm $1$ and lies outside $K$: $K$ is not closed.
>
> *Source: filled in*

^ex-25-3

> [!example] Example §25.4: Closest Points in a Non-Convex Set Need Not Be Unique
> Let $H \neq \{0\}$ be a Hilbert space, $K = \{ y \in H : \|y\| = 1 \}$ the unit sphere, and $x_0 = 0$. We show that $K$ is nonempty and closed but not convex, and that every point of $K$ is a closest point to $x_0$, so that the closest point is not unique.
>
> *Nonempty, with at least two points.* Since $H \neq \{0\}$ there is $w \in H$ with $w \neq 0$. Put $y = w / \|w\|$; then $\|y\| = 1$, so $y \in K$. Also $\|{-y}\| = \|y\| = 1$, so $-y \in K$, and $-y \neq y$ because $y \neq 0$.
>
> *Closed.* Let $y_k \in K$ with $y_k \to z$ in $H$. By continuity of the norm (Proposition [[§11 Normed Linear Spaces#^prop-11-4|§11.4]]), $\|z\| = \lim_{k} \|y_k\| = 1$, so $z \in K$.
>
> *Not convex.* The points $y$ and $-y$ lie in $K$, but their midpoint $\tfrac12 y + \tfrac12 (-y) = 0$ has norm $0 \neq 1$, so it does not lie in $K$.
>
> *Every point is closest.* For every $u \in K$, $\|x_0 - u\| = \|u\| = 1$. So $\operatorname{dist}(x_0, K) = 1$, and it is attained at every point of $K$, in particular at the two different points $y$ and $-y$.
>
> Here $H$ is complete and $K$ is nonempty and closed; what is missing is convexity. Step 5 of the proof of Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-2|§25.2]] uses that the midpoint of two closest points lies in $K$; here that midpoint is $0 \notin K$.
>
> *Source: not from lecture · filled in*

^ex-25-4

> [!remark] Remark: Comparison with Lax
> The statement and proof are Lax's Theorem 6.2, which assumes $K$ nonempty; the hypothesis is needed (for $K = \varnothing$ the infimum is $+\infty$). Existence, without uniqueness, holds in every reflexive Banach space (Theorem [[§45 Weak Sequential Compactness#^thm-45-11|§45.11]]). Lax also proves the same result in any *uniformly convex* Banach space (§5.2, Theorem 8), where the parallelogram law is replaced by a quantitative form of the strict convexity of the unit ball; Hilbert spaces are the model case. Not covered in lecture.

^rem-25-3

## Orthogonal Complements

> [!definition] Definition §25.1: Orthogonality
> Let $(X, (\cdot,\cdot))$ be an inner product space. Two vectors $x, y \in X$ are **orthogonal** (or perpendicular), written $x \perp y$, if $(x, y) = 0$.
>
> *Lax: §6.1 and §6.2, definitions*

^def-25-1

> [!remark]- Connections
> - The finite-dimensional home: [[§20 Inner Products and Norms#^ladr-6-10|LADR 6.10]] (orthogonal).
> - Computational version: [[§49 Inner Product, Length, and Orthogonality#^def-49-5|235 Def. §49.5]] (orthogonal vectors).

> [!definition] Definition §25.2: Orthogonal Complement
> Let $(X, (\cdot,\cdot))$ be an inner product space. For a subset $M \subset X$, the **orthogonal complement** of $M$ is
>
> $$
> M^\perp = \{ v \in X : (v, y) = 0 \text{ for all } y \in M \} .
> $$
>
> *Lax: §6.1 and §6.2, definitions*

^def-25-2

> [!remark]- Connections
> - The finite-dimensional home: [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-46|LADR 6.46]] (orthogonal complement).
> - Computational version: [[§50 Orthogonal Complements and Angles#^def-50-1|235 Def. §50.1]] (orthogonal complement of a subspace of ℝⁿ).

Note that $M$ is any subset, not necessarily a subspace, and that $x \perp y$ iff $y \perp x$ by skew-symmetry.

> [!theorem] Proposition §25.3: $M^\perp$ is a Closed Subspace
> For every subset $M$ of an inner product space $X$, $M^\perp$ is a closed linear subspace of $X$.
>
> *Lax: §6.2, Thm 3(i)*

^prop-25-3

> [!proof]+ Proof
> *Subspace.* If $v_1, v_2 \in M^\perp$ and $a, b \in \mathbb{F}$, then for every $y \in M$, $(av_1 + bv_2, y) = a(v_1, y) + b(v_2, y) = 0$ by linearity in the first slot; and $0 \in M^\perp$.
>
> *Closed.* Let $v_n \in M^\perp$ with $v_n \to v$ in $X$. For each $y \in M$, Lemma [[§25 Projection and Orthogonal Decomposition#^lem-25-1|§25.1]] (with $y_n = y$ constant) gives $(v, y) = \lim_n (v_n, y) = 0$. So $v \in M^\perp$.

^pf-25-3

*Uses:* [[§25 Projection and Orthogonal Decomposition#^def-25-1|Def. §25.1]], [[§25 Projection and Orthogonal Decomposition#^def-25-2|Def. §25.2]], [[§25 Projection and Orthogonal Decomposition#^lem-25-1|§25.1]], [[§1 Linear Spaces#^def-1-2|Def. §1.2]], [[§11 Normed Linear Spaces#^def-11-6|Def. §11.6]]

> [!remark]- Connections
> - The finite-dimensional home: [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-48|LADR 6.48]].
> - Computational version: [[§50 Orthogonal Complements and Angles#^thm-50-1|235 Thm. §50.1]] (in ℝⁿ the complement is a subspace, tested on a spanning set).

> [!definition] Definition §25.3: Internal Direct Sum
> Let $Y_1, Y_2$ be linear subspaces of a linear space $X$. We write $X = Y_1 \oplus Y_2$, and call $X$ the **internal direct sum** of $Y_1$ and $Y_2$, if for every $x \in X$ there are unique $y_1 \in Y_1$ and $y_2 \in Y_2$ with $x = y_1 + y_2$.

^def-25-3

> [!remark]- Connections
> - Axler's definition: [[§3 Subspaces#^ladr-1-41|LADR 1.41]]; for two subspaces, [[§3 Subspaces#^ladr-1-46|LADR 1.46]] (and [[Condition for a direct sum|LADR 1.45]]).

> [!remark] Remark: Internal and External
> By Proposition [[§1 Linear Spaces#^prop-1-3|§1.3]], $X = Y_1 \oplus Y_2$ holds iff $Y_1 + Y_2 = X$ and $Y_1 \cap Y_2 = \{0\}$, and then $(y_1, y_2) \mapsto y_1 + y_2$ is an isomorphism from the external direct sum of Definition [[§1 Linear Spaces#^def-1-4|§1.4]] onto $X$; so the same symbol for the two notions causes no harm. This is the definition of Axler; it is introduced here because the theorem below needs it. In the language of [[§2 Quotient Spaces and Complements#Complements and the Isomorphism X ≅ X/Y ⊕ Y|§2]], $X = Y \oplus W$ says exactly that $W$ is a complement of $Y$.

^rem-25-4

> [!theorem] Theorem §25.4: Orthogonal Decomposition
> Let $H$ be a Hilbert space and $Y \subset H$ a closed linear subspace. Then
> - (1) $H = Y \oplus Y^\perp$ (Definition [[§25 Projection and Orthogonal Decomposition#^def-25-3|§25.3]]): every $x \in H$ can be written in exactly one way as $x = y + v$ with $y \in Y$, $v \in Y^\perp$;
> - (2) $(Y^\perp)^\perp = Y$.
>
> *Lax: §6.2, Thm 3*

^thm-25-4

> [!proof]+ Proof
> **(1), existence.** Let $x_0 \in H$. Since $Y$ is a linear subspace it is nonempty ($0 \in Y$) and convex, and it is closed by hypothesis. By Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-2|§25.2]] there is a unique $y_0 \in Y$ with $\|x_0 - y_0\| = \operatorname{dist}(x_0, Y)$. Put $v = x_0 - y_0$, so $x_0 = y_0 + v$. It remains to show $v \in Y^\perp$, i.e. $(v, y) = 0$ for every $y \in Y$.
>
> *Perturbing the minimizer.* Fix $y \in Y$ and $t \in \mathbb{F}$. Since $y_0 + ty \in Y$ (a subspace), the minimality of $y_0$ gives
>
> $$
> \|v\|^2 = \|x_0 - y_0\|^2 \le \|x_0 - (y_0 + ty)\|^2 = \|v - ty\|^2 .
> $$
>
> Expanding the right side by [[§23 Cauchy–Schwarz and the Induced Norm#^pf-23-1|(5.1)]] with $v$, $-t$ in place of $x$, $t$, and using $\operatorname{Re}\bigl( t\,(y, v) \bigr) = \operatorname{Re}\bigl( \bar{t}\,(v, y) \bigr)$ (the two numbers are conjugate),
>
> $$
> \|v - ty\|^2 = \|v\|^2 - 2\operatorname{Re}\bigl( \bar{t}\,(v, y) \bigr) + |t|^2\|y\|^2 ,
> $$
>
> so, for all $t \in \mathbb{F}$,
>
> $$
> |t|^2 \|y\|^2 - 2\operatorname{Re}\bigl( \bar{t}\,(v,y) \bigr) \ge 0 . \tag{5.3}
> $$
>
> *Choosing $t$.* Suppose $(v, y) \neq 0$; then $y \neq 0$. Write $(v, y) = e^{i\theta}\,|(v,y)|$ and take $t = s\,e^{i\theta}$ with $s > 0$ real, so that $\bar{t}\,(v,y) = s\,|(v,y)|$ is real and (5.3) reads
>
> $$
> s^2\|y\|^2 - 2s\,|(v,y)| \ge 0, \qquad \text{i.e.} \qquad s\,\|y\|^2 \ge 2\,|(v,y)| .
> $$
>
> This fails for $0 < s < 2|(v,y)| / \|y\|^2$ — explicitly, $s = |(v,y)|/\|y\|^2$ gives $s^2\|y\|^2 - 2s|(v,y)| = -|(v,y)|^2/\|y\|^2 < 0$ — a contradiction. Hence $(v, y) = 0$ for every $y \in Y$, and $v \in Y^\perp$. (An argument of this kind must state precisely how small is small enough, as done here.)
>
> **(1), uniqueness.** Suppose $x = y + v = y' + v'$ with $y, y' \in Y$ and $v, v' \in Y^\perp$. Then $y - y' = v' - v$ lies in $Y \cap Y^\perp$ (both are subspaces, Proposition [[§25 Projection and Orthogonal Decomposition#^prop-25-3|§25.3]]). But if $w \in Y \cap Y^\perp$ then $(w, w) = 0$ by definition of $Y^\perp$ with $w$ as the element of $Y$, so $w = 0$ by positivity. Hence $y = y'$ and $v = v'$.
>
> **(2).** $Y \subset (Y^\perp)^\perp$ is the definition: an element of $Y$ is orthogonal to every element of $Y^\perp$. Conversely let $x \in (Y^\perp)^\perp$. By (1), $x = y + v$ with $y \in Y$, $v \in Y^\perp$. Take the inner product with $v$:
>
> $$
> (x, v) = (y, v) + (v, v) = 0 + (v, v),
> $$
>
> using $y \perp v$. But $(x, v) = 0$, because $x \in (Y^\perp)^\perp$ and $v \in Y^\perp$. So $(v, v) = 0$, $v = 0$, and $x = y \in Y$.

^pf-25-4

*Uses:* [[§25 Projection and Orthogonal Decomposition#^thm-25-2|§25.2]], [[§23 Cauchy–Schwarz and the Induced Norm#^pf-23-1|§23.1 (5.1)]], [[§25 Projection and Orthogonal Decomposition#^prop-25-3|§25.3]], [[§25 Projection and Orthogonal Decomposition#^def-25-1|Def. §25.1]], [[§25 Projection and Orthogonal Decomposition#^def-25-2|Def. §25.2]], [[§25 Projection and Orthogonal Decomposition#^def-25-3|Def. §25.3]], [[§22 Definition and Examples#^def-22-1|Def. §22.1]], [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-3|Def. §3.3]]

> [!remark]- Connections
> - Announced in Chapter 1 as the missing hypothesis of [[§2 Quotient Spaces and Complements#^cor-2-9|§2.9]] (orthogonal complement as a model of the quotient).
> - The finite-dimensional home: [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-49|LADR 6.49]] ($V = U \oplus U^\perp$), [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-52|LADR 6.52]] ($(U^\perp)^\perp = U$), [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-55|LADR 6.55]] (orthogonal projection).
> - Used for the Riesz representation theorem: [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^lem-26-4|§26.4]].
> - Computational version: [[§52 Orthogonal Projections#^thm-52-1|235 Thm. §52.1]] (the ℝⁿ case, with the projection computed from an orthogonal basis) and, for (2), [[§50 Orthogonal Complements and Angles#^cor-50-4|235 Cor. §50.4]].

![[m556-18-2.svg]]
*The decomposition $x_0 = y_0 + v$: $y_0 \in Y$ is the closest point of $Y$ to $x_0$ (Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-2|§25.2]]), and the error $v = x_0 - y_0$ (red arrow) is perpendicular to $Y$, i.e. parallel to the line $Y^\perp$.*

> [!definition] Definition §25.4: Orthogonal Projection
> Let $Y$ be a closed subspace of a Hilbert space $H$. By Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]] every $x \in H$ is uniquely $x = y + v$ with $y \in Y$, $v \in Y^\perp$. The **orthogonal projection** onto $Y$ is $P_Y x = y$.
>
> *Source: not from lecture*

^def-25-4

> [!remark]- Connections
> - Finite-dimensional $Y$ in LADR: [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-55|LADR 6.55]].
> - Used in Quantum Mechanics: a selective measurement (filtration) is an orthogonal projection — [[§C1.3 Measurements, Compatible Observables and Uncertainty#^def-c1-3-1|QM Def. §C1.3.1]].

> [!remark] Remark: The Promise of Lecture 1 is Kept
> Corollary [[§2 Quotient Spaces and Complements#^cor-2-9|§2.9]] (HW1; the statement was suggested in Lecture 1) said: *if* $X = Y + Y^\perp$, then $Y^\perp$ is a complement of $Y$ and $X/Y \cong Y^\perp$. The theorem just proved supplies the hypothesis for every closed subspace of a Hilbert space, so in that setting the quotient $X/Y$ really is the orthogonal complement, as the picture in [[§2 Quotient Spaces and Complements#Quotient Spaces|§2]] suggested; the remark following Corollary [[§2 Quotient Spaces and Complements#^cor-2-9|§2.9]] identified exactly this theorem as the missing piece. The hypotheses are sharp: for the subspace $c_{00} \subset \ell^2$, which is not closed, both (1) and (2) fail (Example [[§25 Projection and Orthogonal Decomposition#^ex-25-5|§25.5]]). For an arbitrary subset $M$, $(M^\perp)^\perp = \overline{\operatorname{span}}\, M$ (Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-7|§25.7]]).

^rem-25-5

> [!example] Example §25.5: The Non-Closed Subspace $c_{00}$ of $\ell^2$
> Let $c_{00} \subset \ell^2$ be the subspace of finitely supported sequences, and $a = (1, \tfrac12, \tfrac13, \ldots) \in \ell^2$. Then $a \notin c_{00}$, but $a$ is the $\ell^2$-limit of its truncations $(1, \ldots, \tfrac1n, 0, \ldots) \in c_{00}$ (the tail $\sum_{i > n} i^{-2}$ tends to $0$), so $c_{00}$ is not closed. We show that both conclusions of Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]] fail for $Y = c_{00}$.
>
> *$c_{00}^\perp = \{0\}$.* Each $e_j$ lies in $c_{00}$. If $v \in c_{00}^\perp$, then $0 = (v, e_j) = v_j \cdot \overline{1} = v_j$ for every $j$, so $v = 0$.
>
> *(1) fails.* $c_{00} + c_{00}^\perp = c_{00} + \{0\} = c_{00}$, which does not contain $a$; so $\ell^2 \neq c_{00} \oplus c_{00}^\perp$.
>
> *(2) fails.* $(c_{00}^\perp)^\perp = \{0\}^\perp = \ell^2$, since every vector is orthogonal to $0$; and $\ell^2 \neq c_{00}$.

^ex-25-5

> [!remark] Remark
> The proof of (1) is the first-variation argument of calculus, in the form “at a minimum the derivative vanishes”: $y_0$ minimizes $y \mapsto \|x_0 - y\|^2$ over $Y$, so moving $y_0$ along any direction $y \in Y$ cannot decrease the value, and [[§25 Projection and Orthogonal Decomposition#^pf-25-4|(5.3)]] is the statement that the linear term in $t$ of the expansion must vanish. The rotation $t = s e^{i\theta}$ is [[Functional Analysis Problem-Solving Techniques#^rem-t8|Technique 8]] again. Riesz's lemma (Lemma [[§20 Compactness and the Unit Ball#^lem-20-2|§20.2]]) was the substitute for this argument in a bare normed space; here the constant $\tfrac12$ improves to an exact orthogonal vector, as the remark *On the Constant* after Proposition [[§20 Compactness and the Unit Ball#^prop-20-4|§20.4]] anticipated; Proposition [[§25 Projection and Orthogonal Decomposition#^prop-25-5|§25.5]] below records this.

^rem-25-6

> [!theorem] Proposition §25.5: Riesz's Lemma with Constant One in a Hilbert Space
>
> - (1) Let $X$ be an inner product space, $Y \subset X$ a linear subspace, and $z \in Y^\perp$ with $\|z\| = 1$. Then $\|z - y\| \ge 1$ for every $y \in Y$, and $\operatorname{dist}(z, Y) = 1$.
> - (2) Let $H$ be a Hilbert space and $Y$ a closed proper subspace of $H$. Then there is $z \in Y^\perp$ with $\|z\| = 1$; hence $\operatorname{dist}(z, Y) = 1$, and Corollary [[§20 Compactness and the Unit Ball#^cor-20-3|§20.3]] holds with $\theta = 1$, in contrast with Proposition [[§20 Compactness and the Unit Ball#^prop-20-4|§20.4]].
>
> *Source: not from lecture*

^prop-25-5

> [!proof]+ Proof
> (1) Let $y \in Y$. Then $(z, y) = 0$, and $(y, z) = \overline{(z, y)} = 0$. Expanding by sesquilinearity,
>
> $$
> \|z - y\|^2 = \|z\|^2 - (z, y) - (y, z) + \|y\|^2 = 1 + \|y\|^2 \ge 1 .
> $$
>
> So $\operatorname{dist}(z, Y) \ge 1$, and $y = 0 \in Y$ gives $\|z - 0\| = 1$; hence $\operatorname{dist}(z, Y) = 1$.
>
> (2) Since $Y \neq H$, choose $x_0 \in H \setminus Y$. By Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]](1), $x_0 = y_0 + v$ with $y_0 \in Y$ and $v \in Y^\perp$, and $v \neq 0$, for otherwise $x_0 = y_0 \in Y$. Put $z = v / \|v\|$. Then $\|z\| = 1$ and $z \in Y^\perp$, a linear subspace (Proposition [[§25 Projection and Orthogonal Decomposition#^prop-25-3|§25.3]]). Apply (1).

^pf-25-5

*Uses:* [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]], [[§25 Projection and Orthogonal Decomposition#^prop-25-3|§25.3]]

## The Double Complement

> [!theorem] Lemma §25.6: A Set and Its Closed Span Have the Same Complement
> For any subset $M$ of an inner product space $X$, $M^\perp = \bigl( \overline{\operatorname{span}}\, M \bigr)^\perp$.
>
> *Source: HW4, Problem 2, Step 1*

^lem-25-6

> [!proof]+ Proof
> (HW4, Problem 2, Step 1.) Let $Y = \overline{\operatorname{span}}\, M$. Since $M \subset Y$, every vector orthogonal to $Y$ is orthogonal to $M$. Conversely, let $v \in M^\perp$. For a finite combination $z = \sum_i a_i m_i$ with $m_i \in M$, $(z, v) = \sum_i a_i (m_i, v) = \sum_i a_i\,\overline{(v, m_i)} = 0$, so $v \perp \operatorname{span} M$; and if $z_n \to y$ with $z_n \in \operatorname{span} M$, then $(y, v) = \lim_n (z_n, v) = 0$ by Lemma [[§25 Projection and Orthogonal Decomposition#^lem-25-1|§25.1]]. So $v \in Y^\perp$.

^pf-25-6

*Uses:* [[§25 Projection and Orthogonal Decomposition#^def-25-1|Def. §25.1]], [[§25 Projection and Orthogonal Decomposition#^def-25-2|Def. §25.2]], [[§1 Linear Spaces#^prop-1-5|§1.5]], [[§11 Normed Linear Spaces#^def-11-9|Def. §11.9]], [[§11 Normed Linear Spaces#^prop-11-7|§11.7]], [[§25 Projection and Orthogonal Decomposition#^lem-25-1|§25.1]]

> [!remark]- Connections
> - Re-proved for orthonormal sets: [[§27 Orthonormal Sets and Bases#^prop-27-9|§27.9]].
> - Computational version: [[§50 Orthogonal Complements and Angles#^thm-50-1|235 Thm. §50.1]](1) (orthogonality to a subspace of ℝⁿ is tested on a spanning set).

> [!theorem] Theorem §25.7: The Double Complement
> For any subset $M$ of a Hilbert space $H$,
>
> $$
> (M^\perp)^\perp = \overline{\operatorname{span}}\, M .
> $$
>
> In particular $M^\perp = \{0\}$ if and only if $\operatorname{span} M$ is dense in $H$.
>
> *Source: HW4, Problem 2*
>
> *Lax: §6.4, Thm 7*

^thm-25-7

> [!proof]+ Proof
> (HW4, Problem 2.) $Y = \overline{\operatorname{span}}\, M$ is a closed linear subspace (Definition [[§11 Normed Linear Spaces#^def-11-9|§11.9]]). By Lemma [[§25 Projection and Orthogonal Decomposition#^lem-25-6|§25.6]] and Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]](2),
>
> $$
> (M^\perp)^\perp = (Y^\perp)^\perp = Y .
> $$
>
> For the last statement: if $M^\perp = \{0\}$ then $Y = \{0\}^\perp = H$; conversely, if $Y = H$ then $M^\perp = Y^\perp = H^\perp = \{0\}$, since a vector orthogonal to itself is $0$.

^pf-25-7

*Uses:* [[§11 Normed Linear Spaces#^def-11-9|Def. §11.9]], [[§11 Normed Linear Spaces#^def-11-7|Def. §11.7]], [[§11 Normed Linear Spaces#^def-11-8|Def. §11.8]], [[§25 Projection and Orthogonal Decomposition#^lem-25-6|§25.6]], [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]], [[§22 Definition and Examples#^def-22-1|Def. §22.1]]

> [!theorem] Lemma §25.8: One Inclusion Holds Without Completeness
> For any subset $M$ of an inner product space $X$, $\overline{\operatorname{span}}\, M \subset (M^\perp)^\perp$.

^lem-25-8

> [!proof]+ Proof
> Let $m \in M$. For every $v \in M^\perp$, $(m, v) = \overline{(v, m)} = 0$; so $m \in (M^\perp)^\perp$, i.e. $M \subset (M^\perp)^\perp$. By Proposition [[§25 Projection and Orthogonal Decomposition#^prop-25-3|§25.3]], $(M^\perp)^\perp$ is a closed linear subspace of $X$. It contains $M$, hence contains $\operatorname{span} M$ (a subspace contains all finite linear combinations of its elements), hence contains the closure $\overline{\operatorname{span} M} = \overline{\operatorname{span}}\, M$ (Definition [[§11 Normed Linear Spaces#^def-11-9|§11.9]]), since a closed set contains the limits of its convergent sequences.

^pf-25-8

*Uses:* [[§25 Projection and Orthogonal Decomposition#^prop-25-3|§25.3]], [[§11 Normed Linear Spaces#^def-11-9|Def. §11.9]]

> [!remark] Remark
> Without completeness only one inclusion survives: the inclusion of Lemma [[§25 Projection and Orthogonal Decomposition#^lem-25-8|§25.8]] holds in any inner product space. The reverse inclusion is where Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]](2), and hence completeness, is used. The last statement of the theorem is the general form of Proposition [[§27 Orthonormal Sets and Bases#^prop-27-9|§27.9]]: an orthonormal set is complete exactly when its span is dense.

^rem-25-7

> [!remark]- Connections
> - The finite-dimensional home: [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-52|LADR 6.52]], [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-54|LADR 6.54]].
> - The special case of an orthonormal set, re-proved: [[§27 Orthonormal Sets and Bases#^prop-27-9|§27.9]]; as an application of [[Functional Analysis Problem-Solving Techniques#^ex-t14|Technique 14]].
> - Computational version: [[§50 Orthogonal Complements and Angles#^cor-50-4|235 Cor. §50.4]] (the double complement in ℝⁿ) and [[§50 Orthogonal Complements and Angles#^thm-50-2|235 Thm. §50.2]] (the complement of the rows of a matrix is its null space).

## Example: Even and Odd Functions

> [!theorem] Proposition §25.9: Even and Odd Functions
> In $L^2[-1,1]$ let $E$ be the set of even functions ($f(-x) = f(x)$ a.e.) and $O$ the set of odd functions ($f(-x) = -f(x)$ a.e.). Then:
> - (a) $E^\perp = O$ and $O^\perp = E$;
> - (b) $E$ and $O$ are closed subspaces, and $L^2[-1,1] = E \oplus O$: every $f$ is uniquely $f = f_e + f_o$ with
>
> $$
> f_e(x) = \tfrac12\bigl( f(x) + f(-x) \bigr) \in E, \qquad f_o(x) = \tfrac12\bigl( f(x) - f(-x) \bigr) \in O ,
> $$
>
> and $f_e$ is the closest point of $E$ to $f$.
>
> *Source: HW4, Problem 1 (for $E^\perp = O$)*

^prop-25-9

> [!proof]+ Proof
> (HW4, Problem 1, for $E^\perp = O$.)
> Throughout, $\mathbb{F}$ is $\mathbb{R}$ or $\mathbb{C}$, $L^2 = L^2[-1,1]$ with $(f,g) = \int_{-1}^1 f\,\bar{g}\,dx$, and elements of $L^2$ are functions up to equality almost everywhere. A function $f \in L^2$ is *even* if $f(-x) = f(x)$ for a.e. $x$, and *odd* if $f(-x) = -f(x)$ for a.e. $x$. We show that
>
> $$
> S^\perp = \{ g \in L^2[-1,1] : g \text{ is odd} \}.
> $$
>
> We use one fact from real analysis: Lebesgue measure on $[-1,1]$ is invariant under $x \mapsto -x$, so for integrable $h$, $\int_{-1}^1 h(-x)\,dx = \int_{-1}^1 h(x)\,dx$, and $x \mapsto -x$ maps null sets to null sets.
>
> **Step 1: the reflection.** For $f \in L^2$ put $(Rf)(x) = f(-x)$. This is well defined on classes (reflection preserves null sets), $Rf \in L^2$ with $\int |Rf|^2 = \int |f|^2$, and $R$ is linear with $R(Rf) = f$. By definition, $f$ is even iff $Rf = f$ and odd iff $Rf = -f$. For $f \in L^2$ put
>
> $$
> f_e = \tfrac12 (f + Rf), \qquad f_o = \tfrac12 (f - Rf).
> $$
>
> Then $f_e, f_o \in L^2$, $f = f_e + f_o$, $R f_e = \tfrac12(Rf + f) = f_e$ and $R f_o = \tfrac12(Rf - f) = -f_o$; so $f_e$ is even and $f_o$ is odd.
>
> **Step 2: odd functions lie in $S^\perp$.** Let $f \in S$ and $g$ odd. The function $h = f\bar{g}$ is integrable (by the Cauchy–Schwarz inequality in $L^2$) and $h(-x) = f(-x)\overline{g(-x)} = -f(x)\overline{g(x)} = -h(x)$ for a.e. $x$. By reflection invariance,
>
> $$
> (f, g) = \int_{-1}^1 h(x)\,dx = \int_{-1}^1 h(-x)\,dx = -\int_{-1}^1 h(x)\,dx = -(f, g),
> $$
>
> so $(f, g) = 0$. Hence $g \in S^\perp$. By the conjugate symmetry $(g,f) = \overline{(f,g)}$, also $(g, f) = 0$.
>
> **Step 3: every element of $S^\perp$ is odd.** Let $g \in S^\perp$ and write $g = g_e + g_o$ as in Step 1. Since $g_e \in S$, the definition of $S^\perp$ gives $(g, g_e) = 0$. On the other hand, by Step 2 (with $f = g_e$ even and $g_o$ odd), $(g_o, g_e) = 0$, so
>
> $$
> 0 = (g, g_e) = (g_e, g_e) + (g_o, g_e) = \|g_e\|^2 .
> $$
>
> Hence $g_e = 0$ in $L^2$, i.e. $g = g_o$ is odd.
>
> By Steps 2 and 3, $E^\perp = O$.
>
> **Step 4: $O^\perp = E$.** By Step 2 every even function is orthogonal to every odd function, so $E \subset O^\perp$. If $g \in O^\perp$, write $g = g_e + g_o$; since $g_o \in O$, $0 = (g, g_o) = (g_e, g_o) + (g_o, g_o) = \|g_o\|^2$, so $g = g_e \in E$. (Not part of the homework.)
>
> **Step 5: (b).** By (a) and Proposition [[§25 Projection and Orthogonal Decomposition#^prop-25-3|§25.3]], $E = O^\perp$ and $O = E^\perp$ are closed subspaces. The decomposition $f = f_e + f_o$ of Step 1 has $f_e \in E$ and $f_o \in O = E^\perp$, so it is the decomposition of Theorem [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]] for $Y = E$; its uniqueness is part of that theorem, and $f_e$ is the closest point of $E$ to $f$ by the proof of that theorem. (Not part of the homework.)

^pf-25-9

*Uses:* [[§22 Definition and Examples#^ex-22-3|Ex. §22.3]], [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]], [[§25 Projection and Orthogonal Decomposition#^def-25-1|Def. §25.1]], [[§25 Projection and Orthogonal Decomposition#^def-25-2|Def. §25.2]], [[§25 Projection and Orthogonal Decomposition#^prop-25-3|§25.3]], [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]]

> [!remark]- Connections
> - The parity operator in the quantum mechanics chapter: [[§58 The Completeness Relation#^ex-58-1|Ex. §58.1]]; the method: [[Functional Analysis Problem-Solving Techniques#^ex-t14|Technique 14]].
> - Computational version: even and odd functions on a symmetric interval, [[§11 Even and Odd Functions; Half-Range Expansions#^def-11-1|341 Def. §11.1]]; the split $f = f_e + f_o$ of Step 1, [[§11 Even and Odd Functions; Half-Range Expansions#^prop-11-1|341 Prop. §11.1]]; the vanishing integral of an odd function used in Step 2, [[§11 Even and Odd Functions; Half-Range Expansions#^thm-11-2|341 Thm. §11.2]]. There the two parts give the cosine and sine series.

![[m556-18-3.svg]]
*$e^x$ on $[-1,1]$ (black) with its even part $\cosh x$ (red) and odd part $\sinh x$ (blue); at every $x$ the red and blue values add up to the black one.*

For $f(x) = e^x$ the decomposition is $e^x = \cosh x + \sinh x$: the even part is the orthogonal projection of $e^x$ onto $E$, and the odd part is orthogonal to every even function.

## An Application: A Sharp Integral Inequality

> [!theorem] Proposition §25.10: A Sharp Integral Inequality
> Let $f \in C^2([a,b])$ with $f(a) = f(b) = 0$, $f'(a) = 1$, $f'(b) = 0$, and $L = b - a$. Then
>
> $$
> \int_a^b |f''(x)|^2\,dx \ge \frac{4}{L},
> $$
>
> with equality for $f_{\ast}(x) = (x - a)\bigl( 1 - \tfrac{x-a}{L} \bigr)^2$.
>
> *Source: HW4, Problem 4*

^prop-25-10

> [!proof]+ Proof
> (HW4, Problem 4.)
> Write $L = b - a > 0$. Functions may be real or complex valued; all integrals are Riemann integrals of continuous functions. We use the Cauchy–Schwarz inequality for the inner product $(u, v) = \int_a^b u\,\bar{v}\,dx$ on $C([a,b])$ (the restriction of the $L^2$ inner product; Theorem [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]).
>
> **Step 1: an identity for $f''$.** Let $g(x) = 1 - \dfrac{3(x - a)}{2L}$, a real polynomial with $g(a) = 1$ and $g'(x) = -\dfrac{3}{2L}$. Since $f' \in C^1([a,b])$ and $g \in C^1([a,b])$, integration by parts gives
>
> $$
> \int_a^b f''(x)\,g(x)\,dx = \bigl[ f'(x)\,g(x) \bigr]_a^b - \int_a^b f'(x)\,g'(x)\,dx .
> $$
>
> The boundary term is $f'(b)g(b) - f'(a)g(a) = 0 \cdot g(b) - 1 \cdot 1 = -1$. Since $g'$ is the constant $-\frac{3}{2L}$, the fundamental theorem of calculus gives
>
> $$
> \int_a^b f'(x)\,g'(x)\,dx = -\frac{3}{2L}\bigl( f(b) - f(a) \bigr) = 0 .
> $$
>
> Hence
>
> $$
> \int_a^b f''(x)\,g(x)\,dx = -1 .
> $$
>
> **Step 2: the norm of $g$.** With $t = x - a$,
>
> $$
> \int_a^b |g(x)|^2\,dx = \int_0^L \Bigl( 1 - \frac{3t}{2L} \Bigr)^2 dt = \int_0^L \Bigl( 1 - \frac{3t}{L} + \frac{9t^2}{4L^2} \Bigr) dt = L - \frac{3L}{2} + \frac{3L}{4} = \frac{L}{4} .
> $$
>
> **Step 3: Cauchy–Schwarz.** Since $g$ is real, $\int_a^b f'' g\,dx = (f'', g)$. By Step 1 and Cauchy–Schwarz,
>
> $$
> 1 = \bigl| (f'', g) \bigr| \le \Bigl( \int_a^b |f''|^2\,dx \Bigr)^{1/2} \Bigl( \int_a^b |g|^2\,dx \Bigr)^{1/2} = \Bigl( \int_a^b |f''|^2\,dx \Bigr)^{1/2} \sqrt{\frac{L}{4}} .
> $$
>
> Squaring and rearranging,
>
> $$
> \int_a^b |f''(x)|^2\,dx \ge \frac{4}{L} = \frac{4}{b - a}.
> $$
>
> **Step 4: sharpness.** (Not part of the homework.) Let $f_{\ast}(x) = (x - a)\bigl(1 - \frac{x - a}{L}\bigr)^2$. With $t = x - a$, $f_{\ast} = t - \frac{2t^2}{L} + \frac{t^3}{L^2}$, so $f_{\ast}(a) = 0$ and $f_{\ast}(b) = L - 2L + L = 0$; $f_{\ast}' = 1 - \frac{4t}{L} + \frac{3t^2}{L^2}$ equals $1$ at $t = 0$ and $1 - 4 + 3 = 0$ at $t = L$; and $f_{\ast}'' = -\frac{4}{L} + \frac{6t}{L^2} = -\frac{4}{L}\,g$. Hence, by Step 2,
>
> $$
> \int_a^b |f_{\ast}''|^2\,dx = \frac{16}{L^2} \int_a^b g^2\,dx = \frac{16}{L^2} \cdot \frac{L}{4} = \frac{4}{L}.
> $$

^pf-25-10

*Uses:* [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]], [[§22 Definition and Examples#^ex-22-3|Ex. §22.3]], [[§34 Fundamental Theorem of Calculus#^thm-34-3|451 §34.3]], [[Fundamental Theorem of Calculus|451 §34.4]]

> [!remark]- Connections
> - The method: [[Functional Analysis Problem-Solving Techniques#^ex-t13|Technique 13]]; the finite-dimensional minimization it rests on: [[§22 Orthogonal Complements and Minimization Problems#^ladr-6-61|LADR 6.61]].

> [!remark] Remark: Where $g$ Comes From
> The boundary conditions fix two inner products of $h = f''$ with fixed functions: $\int_a^b h = f'(b) - f'(a) = -1$, and, by Taylor's formula with integral remainder, $\int_a^b (b - x)\,h(x)\,dx = f(b) - f(a) - f'(a)L = -L$. Let $Y = \operatorname{span}\{1, x\}$, a closed (finite-dimensional) subspace of $L^2[a,b]$, and decompose $h = h_Y + h_\perp$ with $h_Y \in Y$, $h_\perp \perp Y$. The two constraints involve only $h_Y$, while $\|h\|^2 = \|h_Y\|^2 + \|h_\perp\|^2 \ge \|h_Y\|^2$ by [[§27 Orthonormal Sets and Bases#^lem-27-1|Pythagoras]], proved in [[§27 Orthonormal Sets and Bases|§27]] (Lemma [[§27 Orthonormal Sets and Bases#^lem-27-1|§27.1]]). So the minimum of $\|h\|$ under the constraints is attained by an element of $Y$ — a linear function — and that is why testing against a linear $g$ loses nothing. This is the [[§25 Projection and Orthogonal Decomposition#^thm-25-2|projection theorem]] at work: the constraint set is a closed affine subspace, and its point closest to $0$ lies in the orthogonal complement of the directions along it. It is also a first example of the calculus of variations recast in a Hilbert space.

^rem-25-8
