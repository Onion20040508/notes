---
type: section
subject: "[[Functional Analysis]]"
chapter: 7
section: 39
tags: [functional-analysis, math556]
---
← [[§38 ℝⁿ, Cᵐ and Lᵖ]] · ↑ [[· 7 Inverses, Open Maps, and Baire Category]] · [[§40 The Baire Category Theorem]] →

*Stage: maps — Thread: completeness. Existence, uniqueness and stability for a bounded linear equation; the first two are algebra, the third needs completeness.*

*Lecture 15.*

> [!remark] Remark: Midterm Remarks
> Two problems from the midterm.
>
> 1. *The completion of $C^1[a,b]$ under $\|f\| = \max_{[a,b]} |f|$ is $C[a,b]$.* All that was needed: $C^1[a,b]$ is dense in $(C[a,b], \|\cdot\|_\infty)$, because already the polynomials are dense in this norm (Weierstrass), and $C[a,b]$ is complete (Theorem [[§12 Completeness#^thm-12-1|§12.1]]); so $C[a,b]$ is the completion (Proposition [[§13 The Completion of a Normed Space#^prop-13-3|§13.3]]). The abstract completion by equivalence classes of Cauchy sequences is not needed in practice; one identifies a complete space in which the given space is dense.
> 2. *If $\{e_\alpha\}_{\alpha \in \Lambda}$ are nonzero vectors of a Hilbert space with $(x, y) = \sum_{\alpha \in \Lambda} (x, e_\alpha)\, \overline{(y, e_\alpha)}$ for all $x, y$, then $\{e_\alpha\}$ is a complete orthonormal set.* Orthonormality is not assumed and has to be proved along with completeness. The vectors are assumed nonzero, since a zero vector cannot belong to an orthonormal set.

^rem-39-1

## Three Questions

Let $X, Y$ be normed linear spaces and $M : X \to Y$ a bounded linear map. Consider the equation

$$
M x = y . \tag{$\ast$}
$$

Two sets attached to $M$ decide the first two of the three questions below.

> [!definition] Definition §39.1: Range
> Let $M : X \to Y$ be a linear map. The **range** of $M$ is $R(M) = \{ Mx : x \in X \}$.

^def-39-1

> [!definition] Definition §39.2: Null Space
> Let $M : X \to Y$ be a linear map. The **null space** (or **kernel**, or null set) of $M$ is $N(M) = \{ x \in X : Mx = 0 \}$. For a linear functional this is the kernel of Definition [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^def-26-2|§26.2]].

^def-39-2

1. *Existence.* For given $y \in Y$, is there a solution $x \in X$ of $(\ast)$? For every $y$: yes if and only if $R(M) = Y$.
2. *Uniqueness.* Is the solution unique? Yes if and only if $N(M) = \{0\}$.
3. *Stability.* Assume $M : X \to Y$ is one-to-one and onto, so that $M^{-1} : Y \to X$ exists and $(\ast)$ is solved by $x = M^{-1} y$. Does a small error in $y$ imply a small error in $x$? Yes if $M^{-1}$ is continuous.

(For (2): if $Mx_1 = Mx_2 = y$ then $M(x_1 - x_2) = 0$, so $N(M) = \{0\}$ forces $x_1 = x_2$; conversely, if $0 \ne w \in N(M)$ and $Mx = y$, then $x + w$ is a second solution. (1) is the definition of $R(M)$.) Question (3) is the one that matters in practice: data are never exact, and one hopes that the computed solution is close to the true one. Continuity of $M^{-1}$ is exactly this: for every $\varepsilon > 0$ there is $\delta > 0$ such that $\|y_1 - y_2\| < \delta$ implies $\|M^{-1} y_1 - M^{-1} y_2\| < \varepsilon$. This is called **stability**. In finite dimensions $M$ is a matrix and all three questions are linear algebra; the first two can be fixed in general, as follows, while the third is hard.

## Quotienting Out the Null Space

> [!theorem] Theorem §39.1: Null Space and the Induced Map
> Let $X, Y$ be normed linear spaces and $M \in \mathcal{L}(X, Y)$. Then:
>
> 1. The null space $N = N(M)$ is a closed linear subspace of $X$.
> 2. There is a natural definition of $M$ on $X/N$: the map $M_0 : X/N \to Y$, $M_0[x] = Mx$, is a bounded linear map and is one-to-one, and $M_0 : X/N \to R(M)$ is one-to-one and onto. Moreover $\|M_0\| = \|M\|$.

^thm-39-1

> [!proof]+ Proof
> (1) *Linear subspace:* $M0 = 0$, and if $Mx_1 = Mx_2 = 0$ then $M(c_1 x_1 + c_2 x_2) = c_1 Mx_1 + c_2 Mx_2 = 0$. *Closed:* if $x_n \in N$ and $x_n \to x_0$, then, $M$ being bounded and hence continuous (Proposition [[§30 Boundedness and Continuity#^prop-30-2|§30.2]]), $0 = Mx_n \to Mx_0$, so $Mx_0 = 0$.
>
> (2) Since $N$ is closed, $X/N$ is a normed linear space (Theorem [[§14 New Normed Spaces from Old#^thm-14-9|§14.9]]): its elements are the equivalence classes $[x] = \{ x + w : w \in N \}$, $x \in X$, with $[x_1] = [x_2]$ if and only if $x_1 - x_2 \in N$, and
>
> $$
> \|[x]\| = \inf_{x' \in [x]} \|x'\| = \inf_{w \in N} \|x + w\| .
> $$
>
> Define $M_0[x] = Mx$ for all $x \in X$.
>
> **Well defined, and one-to-one.** Since $M$ is linear,
>
> $$
> M x_1 = M x_2 \iff M(x_1 - x_2) = 0 \iff x_1 - x_2 \in N \iff [x_1] = [x_2] .
> $$
>
> The implication “$\Leftarrow$” says the value $Mx$ does not depend on the representative $x$ of $[x]$: $M_0$ is well defined. The implication “$\Rightarrow$” says $M_0[x_1] = M_0[x_2]$ forces $[x_1] = [x_2]$: $M_0$ is one-to-one.
>
> **Linear.** $M_0(c_1[x_1] + c_2[x_2]) = M_0[c_1 x_1 + c_2 x_2] = M(c_1 x_1 + c_2 x_2) = c_1 M_0[x_1] + c_2 M_0[x_2]$.
>
> **Bounded.** For every $w \in N$, $Mx = M(x + w)$, so
>
> $$
> \|M_0[x]\|_Y = \|Mx\|_Y = \|M(x + w)\|_Y \le \|M\|\, \|x + w\|_X \qquad \text{for all } w \in N .
> $$
>
> Taking the infimum over $w \in N$,
>
> $$
> \|M_0[x]\|_Y \le \|M\| \inf_{w \in N} \|x + w\|_X = \|M\|\, \|[x]\| .
> $$
>
> So $M_0 : X/N \to Y$ is bounded, and $\|M_0\| \le \|M\|$.
>
> **Onto $R(M)$.** The values of $M_0$ are the values $Mx$ of $M$, so $M_0(X/N) = R(M)$; with one-to-one, $M_0 : X/N \to R(M)$ is a bijection.
>
> **$\|M_0\| = \|M\|$.** Since $\|[x]\| \le \|x\|$ (take $w = 0$ in the infimum), for every $x \in X$
>
> $$
> \|Mx\| = \|M_0[x]\| \le \|M_0\|\, \|[x]\| \le \|M_0\|\, \|x\| ,
> $$
>
> so $\|M\| = \sup_{\|x\| = 1} \|Mx\| \le \|M_0\|$. With the previous step, $\|M_0\| = \|M\|$.

^pf-39-1

*Uses:* [[§30 Boundedness and Continuity#^prop-30-2|§30.2]], [[§14 New Normed Spaces from Old#^thm-14-9|§14.9]]

> [!remark] Remark: The First Isomorphism Theorem, with Norms
> Algebraically, Theorem [[§39 Solving Mx = y#^thm-39-1|§39.1]](2) is the first isomorphism theorem of linear algebra: $X/N(M) \cong R(M)$. The null space often represents a symmetry of the problem, and quotienting it out removes the non-uniqueness; restricting the target to $R(M)$ removes the non-existence. What the theorem does not give is a bounded inverse: $M_0^{-1} : R(M) \to X/N$ is linear but need not be bounded, and $R(M)$ need not be closed in $Y$. If $X$ and $Y$ are Banach spaces and $R(M)$ is closed, then $X/N$ and $R(M)$ are Banach spaces (the completeness of the quotient $X/N$ is not proved in these notes), and Banach's theorem below shows that $M_0^{-1}$ is bounded. A proof that does not use the completeness of $X/N$ is the direction ($\Rightarrow$) of Proposition [[§41 The Open Mapping Theorem and Its Consequences#^prop-41-5|§41.5]]: its inequality reads $\|[x]\| \le a\, \|M_0[x]\|$, because $d(x, N) = \|[x]\|$. So question (3) is the real one.

^rem-39-2

![[m556-39-1.svg]]

Theorem [[§39 Solving Mx = y#^thm-39-1|§39.1]] as a diagram: $M$ factors as the quotient map $x \mapsto [x]$, the one-to-one and onto map $M_0$, and the inclusion of $R(M)$ in $Y$. Passing to $X/N(M)$ removes non-uniqueness, shrinking the target to $R(M)$ removes non-existence; whether $M_0^{-1}$ is bounded is question (3).

## Banach's Theorem and Open Maps

> [!theorem] Theorem §39.2: Banach's Inverse Mapping Theorem
> Let $X, Y$ be Banach spaces and $M : X \to Y$ a [[§30 Boundedness and Continuity#^def-30-2|bounded linear map]]. Assume $M$ is one-to-one and onto. Then $M^{-1} : Y \to X$ is also a bounded linear map.
> The inverse is *not* assumed to be bounded, and it is essential that *both* $X$ and $Y$ are Banach spaces.
>
> *Lax: §15.5, Thm 11*

^thm-39-2

The proof will be given after the Baire category theorem ([[§41 The Open Mapping Theorem and Its Consequences#^pf-39-2|§41]], Lecture 16).
($M^{-1}$ is linear: given $y_1, y_2 \in Y$, put $x_i = M^{-1} y_i$; then $M(c_1 x_1 + c_2 x_2) = c_1 y_1 + c_2 y_2$, so $M^{-1}(c_1 y_1 + c_2 y_2) = c_1 x_1 + c_2 x_2$.) So the content of the theorem is boundedness, i.e. continuity, of $M^{-1}$, and continuity can be expressed through open sets:

$$
\begin{aligned}M^{-1} : Y \to X \text{ bounded} &\iff M^{-1} \text{ continuous} \\
&\iff \text{for every open } O \subset X,\ (M^{-1})^{-1}(O) = M(O) \text{ is open in } Y .\end{aligned}
$$

The completeness of $Y$ cannot be dropped from Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]. The identity map from $C^1[a,b]$ with the norm $\|f\|_{C^1} = \max|f| + \max|f'|$ to $C^1[a,b]$ with the norm $\max|f|$ is linear, bounded (because $\max|f| \le \|f\|_{C^1}$), one-to-one and onto, and its domain is a Banach space; but its inverse is not bounded, because the two norms are not equivalent. The target space is not complete (Example [[§41 The Open Mapping Theorem and Its Consequences#^ex-41-1|§41.1]]).

> [!theorem] Lemma §39.3: Continuity by Open Sets
> A map $f$ between metric spaces is (sequentially) continuous if and only if $f^{-1}(U)$ is open for every open $U$.

^lem-39-3

> [!proof]+ Proof
> (Not covered in lecture; MATH 451.) ($\Rightarrow$) Let $U$ be open and $x \in f^{-1}(U)$. If no ball $B(x, 1/n)$ were contained in $f^{-1}(U)$, there would be $x_n$ with $d(x_n, x) < 1/n$ and $f(x_n) \notin U$; then $x_n \to x$, so $f(x_n) \to f(x) \in U$, and since $U$ is open, $f(x_n) \in U$ for large $n$ — a contradiction. ($\Leftarrow$) Let $x_n \to x$ and $\varepsilon > 0$. The set $f^{-1}(B(f(x), \varepsilon))$ is open and contains $x$, so it contains some $B(x, \delta)$; for large $n$, $x_n \in B(x, \delta)$, so $d(f(x_n), f(x)) < \varepsilon$.

^pf-39-3

> [!definition] Definition §39.3: Open Map
> Let $X, Y$ be normed linear spaces (or metric spaces). A map $M : X \to Y$ is **open** if for every open $O \subset X$ the image $M(O)$ is open in $Y$.
>
> *Lax: §15.5, Thm 10 (the open mapping principle)*

^def-39-3

So a bounded linear bijection $M$ has a bounded inverse exactly when $M$ is an open map, and Banach's theorem is a consequence of the open mapping theorem: *if $X, Y$ are Banach spaces and $M : X \to Y$ is a bounded linear map that is one-to-one and onto, then $M$ is open*. This is what will be proved.
(The standard open mapping theorem assumes only that $M$ is onto; one-to-one is needed only to speak of $M^{-1}$.)

## Closed Maps

> [!definition] Definition §39.4: Graph of a Linear Map
> Let $X, Y$ be normed linear spaces and let $D(M) \subset X$ be the domain of a linear map $M$ (a linear subspace on which $M$ is defined, possibly not all of $X$). The **graph** of $M : D(M) \to Y$ is the subset
>
> $$
> G(M) = \{ (x, Mx) : x \in D(M) \}
> $$
>
> of $X \times Y$.

^def-39-4

> [!definition] Definition §39.5: Closed Map
> Let $X, Y$ be normed linear spaces and $M : D(M) \to Y$ a linear map with domain $D(M) \subset X$. $M$ is a **closed map** if its graph $G(M)$ (Definition [[§39 Solving Mx = y#^def-39-4|§39.4]]) is a closed set in $X \times Y$. That is: for any sequence $\{x_n\}_{n=1}^\infty$ in $D(M)$, if $x_n \to x_0$ in $X$ and $Mx_n \to y_0$ in $Y$, then $x_0 \in D(M)$ and $y_0 = Mx_0$.
>
> *Lax: §15.5, definition before Thm 12*

^def-39-5

(Here $X \times Y$ carries one of the equivalent norms of Proposition [[§14 New Normed Spaces from Old#^prop-14-8|§14.8]], say $\|(x, y)\| = \|x\|_X + \|y\|_Y$, so that $(x_n, y_n) \to (x_0, y_0)$ if and only if $x_n \to x_0$ and $y_n \to y_0$. A set is closed if it contains the limits of its convergent sequences (Definition [[§11 Normed Linear Spaces#^def-11-6|§11.6]]); for the graph, the limit $(x_0, y_0)$ of $(x_n, Mx_n)$ lies in $G(M)$ exactly when $x_0 \in D(M)$ and $y_0 = Mx_0$. In words: if a sequence in the graph has a limit, the limit is in the graph.)

> [!example] Example §39.1: Continuous Maps are Closed
> If $M : X \to Y$ is continuous (with $D(M) = X$), then $M$ is closed: if $x_n \to x_0$, continuity gives $Mx_n \to Mx_0$, and limits are unique, so $y_0 = Mx_0$.
> The domain matters: for $D(M)$ not closed, a continuous $M$ need not be closed. For example, let $D(M)$ be the polynomials in $X = Y = C[0,1]$ with the maximum norm, and $Mx = x$. The Taylor polynomials $x_n$ of $e^t$ converge to $e^t$ uniformly, and so do $Mx_n = x_n$, but $e^t \notin D(M)$.

^ex-39-1

![[m556-39-2.svg]]

Closedness of a graph, in a picture. Left: the points $(x_n, Mx_n)$ of the graph converge, and the limit lies on the graph. Right: the example above, $Mx = x$ on the polynomials in $C[0,1]$; the Taylor polynomials $x_n$ of $e^t$ give points $(x_n, x_n)$ of the graph converging to $(e^t, e^t)$, which is missing, since $e^t$ is not a polynomial. $M$ is continuous but not closed: its domain is not closed.

![[m556-39-a1.gif|460]]

*(Not from lecture; animation added, vault only.)* The right half of the figure in motion: the Taylor polynomials $T_n$ of $e^x$, $n = 0, \ldots, 8$, converge to $e^x$ (red) in $C[0, 1]$, with the error falling below $10^{-6}$ (right). The graph points $(T_n, MT_n) = (T_n, T_n)$ converge to $(e^x, e^x)$, which is not on the graph, since $e^x$ is not a polynomial.

> [!remark] Remark: Why Not “Closed Sets to Closed Sets”
> A closed map is not defined, by analogy with open maps, as one taking closed sets to closed sets: that is a different notion, not equivalent to this one (Example [[§39 Solving Mx = y#^ex-39-2|§39.2]]), and it is not the one used here; the graph definition is.

^rem-39-3

> [!example] Example §39.2: The Projection onto the First Coordinate
> The projection $P : \mathbb{R}^2 \to \mathbb{R}$, $P(x, y) = x$, is closed in the graph sense (Definition [[§39 Solving Mx = y#^def-39-5|§39.5]]), but it maps the closed set $H = \{ (x, y) : xy = 1 \}$ onto $\mathbb{R} \setminus \{0\}$, which is not closed.
>
> *Closed graph.* $P$ is linear and $|P(x, y)| = |x| \le \|(x, y)\|$ for the Euclidean norm, so $P$ is bounded, hence continuous, hence closed by Example [[§39 Solving Mx = y#^ex-39-1|§39.1]].
>
> *$H$ is closed.* If $(x_n, y_n) \in H$ and $(x_n, y_n) \to (x, y)$, then $x_n \to x$ and $y_n \to y$, so $xy = \lim_n x_n y_n = 1$ and $(x, y) \in H$.
>
> *$P(H) = \mathbb{R} \setminus \{0\}$, not closed.* If $xy = 1$ then $x \neq 0$; conversely, for $x \neq 0$, $(x, 1/x) \in H$ and $P(x, 1/x) = x$. The points $\frac1n \in P(H)$ converge to $0 \notin P(H)$, so $P(H)$ is not closed.
>
> *Source: not from lecture*

^ex-39-2

A closed map need not be continuous. This is why one cares about such a weak notion — differentiation, the most important operator in analysis, is not bounded, but it is closed.

> [!example] Example §39.3: Differentiation is Closed
> Let $X = Y = C[0,1]$ with $\|x\| = \max_{t \in [0,1]} |x(t)|$, and
>
> $$
> (Mx)(t) = \frac{d}{dt}\, x(t) = x'(t), \qquad D(M) = C^1[0,1] .
> $$
>
> Then $M : D(M) \to Y$ is a closed map. It is linear, and it is not bounded (Proposition [[§30 Boundedness and Continuity#^prop-30-6|§30.6]]; compare Proposition [[§30 Boundedness and Continuity#^prop-30-5|§30.5]]).

^ex-39-3

> [!proof]+ Proof
> Let $(x_n, x_n')$ be a sequence in $G(M)$, and assume $(x_n, x_n') \to (x_0, y_0) \in C[0,1] \times C[0,1]$. We want $y_0 = x_0'$, i.e. $x_0 \in C^1[0,1]$ and $x_0' = y_0$.
>
> Let $y_n = x_n' \in C[0,1]$; by assumption $\{x_n'\}$ converges in $C[0,1]$ to $y_0$, i.e.
>
> $$
> \max_{t \in [0,1]} |x_n'(t) - y_0(t)| \to 0 \qquad (n \to \infty) .
> $$
>
> Let
>
> $$
> \bar x(t) = \int_0^t y_0(s)\, ds ;
> $$
>
> we want to show $\bar x(t) = x_0(t) - x_0(0)$. For each fixed $t \in [0,1]$,
>
> $$
> \Bigl| \int_0^t \bigl( x_n'(s) - y_0(s) \bigr)\, ds \Bigr| \le \int_0^t |x_n'(s) - y_0(s)|\, ds \le \max_{s \in [0,1]} |x_n'(s) - y_0(s)| ,
> $$
>
> since $t \le 1$; taking the supremum over $t$,
>
> $$
> \sup_{t \in [0,1]} \Bigl| \int_0^t \bigl( x_n'(s) - y_0(s) \bigr)\, ds \Bigr| \le \max_{s \in [0,1]} |x_n'(s) - y_0(s)| \to 0 .
> $$
>
> But $x_n \in C^1[0,1]$, so by the fundamental theorem of calculus
>
> $$
> \int_0^t \bigl( x_n'(s) - y_0(s) \bigr)\, ds = x_n(t) - x_n(0) - \bar x(t) .
> $$
>
> Now also $\max_{[0,1]} |x_n(t) - x_0(t)| \to 0$, so $x_n(t) - x_n(0) - \bar x(t) \to x_0(t) - x_0(0) - \bar x(t)$ for each $t$. Limits are unique, so $x_0(t) - x_0(0) - \bar x(t) = 0$:
>
> $$
> x_0(t) = x_0(0) + \bar x(t) = x_0(0) + \int_0^t y_0(s)\, ds \qquad \text{for all } t \in [0,1] .
> $$
>
> Since $y_0$ is continuous, the fundamental theorem of calculus gives $x_0 \in C^1[0,1]$ and $x_0'(t) = y_0(t)$.

^pf-ex-39-3

> [!definition] Definition §39.6: Graph Norm
> Let $X, Y$ be normed linear spaces, $D(M) \subset X$ a linear subspace and $M : D(M) \to Y$ a linear map. The **graph norm** of $M$ on $D(M)$ is
>
> $$
> \|x\|_G = \|x\|_X + \|Mx\|_Y , \qquad x \in D(M) .
> $$
>
> That $\|\cdot\|_G$ is a norm on $D(M)$ is verified at the beginning of the proof of Proposition [[§39 Solving Mx = y#^prop-39-4|§39.4]].

^def-39-6

> [!remark] Remark: Which $C^1$; the Graph Norm
> Here $C^1$ is classical $C^1$. The domain is $C^1$ even though there are differentiable functions that are not $C^1$: the domain may be chosen smaller than the largest possible one, but not larger; here only $C^1$ matters.
> The proof is the argument that $C^1[a,b]$ is complete in the norm $\max|f| + \max|f'|$ (Part 2 of the proof of Proposition [[§13 The Completion of a Normed Space#^prop-13-5|§13.5]]). That is no coincidence: a linear map is closed exactly when its domain is complete in the graph norm $\|x\| + \|Mx\|$ (Definition [[§39 Solving Mx = y#^def-39-6|§39.6]]), provided $X$ and $Y$ are complete (Proposition [[§39 Solving Mx = y#^prop-39-4|§39.4]]), and for $M = \frac{d}{dt}$ the graph norm is $\max|x| + \max|x'|$. Note that $D(M) = C^1[0,1]$ is not closed in $C[0,1]$ (it is dense), which is how a closed map can fail to be continuous.

^rem-39-4

> [!theorem] Proposition §39.4: Closed if and only if the Domain is Complete in the Graph Norm
> Let $X, Y$ be Banach spaces, $D(M) \subset X$ a linear subspace and $M : D(M) \to Y$ linear. On $D(M)$ let $\|x\|_G = \|x\|_X + \|Mx\|_Y$ be the graph norm (Definition [[§39 Solving Mx = y#^def-39-6|§39.6]]). Then $M$ is a closed map (Definition [[§39 Solving Mx = y#^def-39-5|§39.5]]) if and only if $(D(M), \|\cdot\|_G)$ is complete.

^prop-39-4

> [!proof]+ Proof
> *(Not from lecture.)* $\|\cdot\|_G$ is a norm on $D(M)$: it is homogeneous and subadditive because $M$ is linear and $\|\cdot\|_X$, $\|\cdot\|_Y$ are norms, and $\|x\|_G \ge \|x\|_X > 0$ for $x \neq 0$. Note that $\|x_n - x\|_G \to 0$ means exactly $x_n \to x$ in $X$ and $Mx_n \to Mx$ in $Y$.
>
> **($\Rightarrow$)** Let $M$ be closed and $\{x_n\} \subset D(M)$ Cauchy in $\|\cdot\|_G$. Since $\|x_n - x_m\|_X$ and $\|Mx_n - Mx_m\|_Y$ are both at most $\|x_n - x_m\|_G$, $\{x_n\}$ is Cauchy in $X$ and $\{Mx_n\}$ is Cauchy in $Y$. Both are complete, so $x_n \to x_0$ in $X$ and $Mx_n \to y_0$ in $Y$. As $M$ is closed, $x_0 \in D(M)$ and $y_0 = Mx_0$. Hence $\|x_n - x_0\|_G = \|x_n - x_0\|_X + \|Mx_n - Mx_0\|_Y \to 0$.
>
> **($\Leftarrow$)** Let $(D(M), \|\cdot\|_G)$ be complete, and let $x_n \in D(M)$ with $x_n \to x_0$ in $X$ and $Mx_n \to y_0$ in $Y$. Convergent sequences are Cauchy, so $\|x_n - x_m\|_G = \|x_n - x_m\|_X + \|Mx_n - Mx_m\|_Y \to 0$: $\{x_n\}$ is Cauchy in $\|\cdot\|_G$, and $x_n \to x$ in $\|\cdot\|_G$ for some $x \in D(M)$. Then $x_n \to x$ in $X$ and $Mx_n \to Mx$ in $Y$; by uniqueness of limits, $x_0 = x \in D(M)$ and $y_0 = Mx = Mx_0$. So $M$ is closed. (This direction does not use completeness of $X$ and $Y$.)

^pf-39-4