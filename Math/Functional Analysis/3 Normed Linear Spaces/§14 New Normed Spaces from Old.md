---
type: section
subject: "[[Functional Analysis]]"
chapter: 3
section: 14
tags: [functional-analysis, math556]
---
← [[§13 The Completion of a Normed Space]] · ↑ [[· 3 Normed Linear Spaces]] · [[§15 ℝⁿ, C［a,b］ and ℓᵖ]] →

*Stage: norms — Thread: dimension. In finite dimensions all norms are equivalent (Theorem [[§14 New Normed Spaces from Old#^thm-14-4|§14.4]]); subspaces, direct sums and quotients acquire norms.*

*Lecture 4.*

The constructions of [[· 1 Linear Spaces|Chapter 1]] — subspaces, direct sums, quotients — each acquire a natural norm. The first two are immediate; the quotient requires a hypothesis and a proof.

## Equivalent Norms

> [!definition] Definition §14.1: Equivalent Norms
> Let $X$ be a linear space with two norms $\|\cdot\|_1$ and $\|\cdot\|_2$. They are **equivalent** if there are constants $c_1, c_2 > 0$ such that
>
> $$
> c_1 \|x\|_2 \;\le\; \|x\|_1 \;\le\; c_2 \|x\|_2 \qquad \text{for all } x \in X.
> $$
>
> *Lax: §5.1, (5)*

^def-14-1

> [!remark]- Connections
> - The prototype on $\mathbb{R}^n$: [[§13 Some Topological Concepts in Metric Spaces#^prop-13-1|451 §13.1]] (Euclidean vs. max distance), and in topological terms [[§12 Metric Topology#^lem-12-1|590 §12.1]], [[§12 Metric Topology#^thm-12-2|590 §12.2]].

If $B_1$ and $B_2$ denote the closed unit balls of $\|\cdot\|_1$ and $\|\cdot\|_2$, the definition says exactly that $\tfrac{1}{c_2} B_2 \subset B_1 \subset \tfrac{1}{c_1} B_2$: if $\|x\|_1 \le 1$ then $\|x\|_2 \le 1/c_1$, and if $\|x\|_2 \le 1/c_2$ then $\|x\|_1 \le 1$. Each unit ball is squeezed between two scaled copies of the other.

![[m556-10-1.svg]]
*For the maximum and Euclidean norms on $\mathbb{R}^2$ ([[§11 Normed Linear Spaces#^ex-11-2|Ex. §11.2]]), $\|x\|_\infty \le \|x\|_2 \le \sqrt{2}\,\|x\|_\infty$: the disk contains the dashed square and lies inside the solid one.*

![[m556-10-a1.gif|460]]

*(Not from lecture; animation added, vault only.)* $x$ runs around the Euclidean unit circle: the ratio $\|x\|_2/\|x\|_\infty$ (right) oscillates between $1$, on the axes, and $\sqrt2$, on the diagonals, never outside these constants: the two norms are equivalent.

The constants must work for all $x$ at once: the condition says that the ratio $\|x\|_1 / \|x\|_2$ is bounded above and below on $X \setminus \{0\}$. Its meaning is topological.

> [!theorem] Proposition §14.1: Equivalent Norms Have the Same Convergence
> Let $\|\cdot\|_1$ and $\|\cdot\|_2$ be equivalent norms on $X$. Then:
>
> - (a) a sequence converges to $x$ in $\|\cdot\|_1$ if and only if it converges to $x$ in $\|\cdot\|_2$;
> - (b) a sequence is Cauchy for $\|\cdot\|_1$ if and only if it is Cauchy for $\|\cdot\|_2$;
> - (c) a subset of $X$ is closed for $\|\cdot\|_1$ if and only if it is closed for $\|\cdot\|_2$;
> - (d) $(X, \|\cdot\|_1)$ is complete if and only if $(X, \|\cdot\|_2)$ is.

^prop-14-1

> [!proof]+ Proof
> (Not covered in lecture.) Let $c_1, c_2 > 0$ with $c_1\|x\|_2 \le \|x\|_1 \le c_2\|x\|_2$ for all $x \in X$ (Definition [[§14 New Normed Spaces from Old#^def-14-1|§14.1]]).
>
> (a) We have $\|x_n - x\|_1 \le c_2\|x_n - x\|_2$ and $\|x_n - x\|_2 \le c_1^{-1}\|x_n - x\|_1$, so $\|x_n - x\|_1 \to 0$ if and only if $\|x_n - x\|_2 \to 0$.
>
> (b) The same two inequalities applied to $x_m - x_k$: if $\|x_m - x_k\|_2 < \varepsilon / c_2$ for all $m, k \ge N$, then $\|x_m - x_k\|_1 < \varepsilon$ for all $m, k \ge N$; and if $\|x_m - x_k\|_1 < c_1 \varepsilon$ for all $m, k \ge N$, then $\|x_m - x_k\|_2 < \varepsilon$ for all $m, k \ge N$.
>
> (c) A subset $S$ is closed for a norm if and only if it contains the limit of every sequence in $S$ that converges for that norm (Definition [[§11 Normed Linear Spaces#^def-11-6|§11.6]]). By (a) the convergent sequences, and their limits, are the same for the two norms.
>
> (d) A normed space is complete if and only if each of its Cauchy sequences converges (Definition [[§12 Completeness#^def-12-1|§12.1]]). By (b) the Cauchy sequences are the same for the two norms, and by (a) so are the convergent sequences.

^pf-14-1

*Uses:* [[§14 New Normed Spaces from Old#^def-14-1|Def. §14.1]], [[§11 Normed Linear Spaces#^def-11-4|Def. §11.4]], [[§11 Normed Linear Spaces#^def-11-5|Def. §11.5]], [[§11 Normed Linear Spaces#^def-11-6|Def. §11.6]], [[§12 Completeness#^def-12-1|Def. §12.1]]

> [!theorem] Proposition §14.2: Continuity of One Norm with Respect to Another
> Let $\|\cdot\|_1$ and $\|\cdot\|_2$ be norms on $X$. Then $\|x_n - x\|_2 \to 0$ implies $\|x_n\|_1 \to \|x\|_1$ for all sequences if and only if there is a constant $C$ with $\|x\|_1 \le C\|x\|_2$ for all $x \in X$. Consequently the two norms are equivalent iff each is continuous with respect to the other in this sense.

^prop-14-2

> [!proof]+ Proof
> ($\Leftarrow$) By the reverse triangle inequality, $\bigl|\,\|x_n\|_1 - \|x\|_1\,\bigr| \le \|x_n - x\|_1 \le C\|x_n - x\|_2 \to 0$.
>
> ($\Rightarrow$) Suppose no such $C$ exists. Then for each $n$ there is $x_n$ with $\|x_n\|_1 > n\|x_n\|_2$; necessarily $x_n \neq 0$, so $\|x_n\|_2 > 0$. Put $z_n = x_n / (n\|x_n\|_2)$. Then $\|z_n\|_2 = 1/n \to 0$, so $z_n \to 0$ in $\|\cdot\|_2$, while $\|z_n\|_1 = \|x_n\|_1 / (n\|x_n\|_2) > 1$, so $\|z_n\|_1 \not\to 0 = \|0\|_1$. This contradicts the continuity. (Not covered in lecture.)

^pf-14-2

*Uses:* [[§11 Normed Linear Spaces#^lem-11-3|§11.3]], [[§11 Normed Linear Spaces#^def-11-1|Def. §11.1]], [[§14 New Normed Spaces from Old#^def-14-1|Def. §14.1]]

Anything defined in terms of convergence cannot tell equivalent norms apart. Conversely, completeness can tell inequivalent norms apart:

> [!theorem] Corollary §14.3: A Complete and an Incomplete Norm are Not Equivalent
> Let $\|\cdot\|_1$ and $\|\cdot\|_2$ be norms on one linear space $X$ such that $(X, \|\cdot\|_1)$ is complete and $(X, \|\cdot\|_2)$ is not. Then $\|\cdot\|_1$ and $\|\cdot\|_2$ are not equivalent.

^cor-14-3

> [!proof]+ Proof
> If they were equivalent, Proposition [[§14 New Normed Spaces from Old#^prop-14-1|§14.1]](d) would give that $(X, \|\cdot\|_1)$ is complete if and only if $(X, \|\cdot\|_2)$ is, contradicting the hypothesis.

^pf-14-3

*Uses:* [[§14 New Normed Spaces from Old#^prop-14-1|§14.1]]

> [!example] Example §14.1: $\|\cdot\|_\infty$ and $\|\cdot\|_{L^1}$ on $C[a,b]$ are Not Equivalent
> On $C[a,b]$ ($a < b$) consider $\|f\|_\infty = \max_{[a,b]} |f|$ and $\|f\|_{L^1} = \int_a^b |f(t)|\,dt$. The space is complete under $\|\cdot\|_\infty$ and not under $\|\cdot\|_{L^1}$, so by Corollary [[§14 New Normed Spaces from Old#^cor-14-3|§14.3]] the two norms are not equivalent.
>
> *(Justification filled in.)* $\|\cdot\|_{L^1}$ is a norm on $C[a,b]$: homogeneity and the triangle inequality follow from those of $|\cdot|$ and linearity and monotonicity of the integral, and a continuous $|f| \ge 0$ with $\int_a^b |f| = 0$ vanishes identically. Completeness under $\|\cdot\|_\infty$ is Theorem [[§12 Completeness#^thm-12-1|§12.1]]. For incompleteness under $\|\cdot\|_{L^1}$, let $c = (a+b)/2$ and, for $n > 2/(b-a)$ (so that $c + 1/n < b$),
>
> $$
> g_n(t) = \begin{cases} 0, & a \le t \le c, \\ n(t - c), & c \le t \le c + 1/n, \\ 1, & c + 1/n \le t \le b, \end{cases}
> $$
>
> a continuous function with values in $[0,1]$.
>
> 1. *Cauchy.* For $m \ge n$, $g_m$ and $g_n$ agree outside $[c, c + 1/n]$ and both take values in $[0,1]$, so $\|g_m - g_n\|_{L^1} \le 1/n$.
> 2. *No continuous limit.* Suppose $\|g_n - g\|_{L^1} \to 0$ with $g \in C[a,b]$. Since $g_n = 0$ on $[a,c]$, $\int_a^c |g| \le \|g - g_n\|_{L^1} \to 0$, so $g = 0$ on $[a,c]$ by continuity. For $0 < \delta < b - c$ and $n \ge 1/\delta$, $g_n = 1$ on $[c + \delta, b]$, so $\int_{c+\delta}^b |g - 1| \le \|g - g_n\|_{L^1} \to 0$ and $g = 1$ on $[c + \delta, b]$. As $\delta$ is arbitrary, $g = 1$ on $(c, b]$, while $g(c) = 0$: $g$ is not continuous at $c$, a contradiction.
>
> So $\{g_n\}$ is Cauchy in $\bigl(C[a,b], \|\cdot\|_{L^1}\bigr)$ without a limit there.

^ex-14-1

> [!theorem] Theorem §14.4: All Norms on a Finite-Dimensional Space are Equivalent
> Let $X$ be a finite-dimensional linear space over $\mathbb{F}$. Any two norms on $X$ are equivalent.
>
> *Source: HW2, Problem 2(a)*

^thm-14-4

> [!proof]+ Proof
> (HW2, Problem 2(a).) If $X = \{0\}$ every norm is identically $0$ and there is nothing to prove; assume $n = \dim X \ge 1$. Since $X$ is finite dimensional, it has a basis $\{e_1, \ldots, e_n\}$, and every $x \in X$ can be written uniquely as $x = \sum_{i=1}^n a_i e_i$ with $a_i \in \mathbb{F}$. Two norms $\|\cdot\|_a$ and $\|\cdot\|_b$ on $X$ are equivalent, written $\|\cdot\|_a \sim \|\cdot\|_b$, if there are constants $c, C > 0$ with $c\,\|x\|_a \le \|x\|_b \le C\,\|x\|_a$ for all $x$ (this is Definition [[§14 New Normed Spaces from Old#^def-14-1|§14.1]]).
>
> **Step 1: equivalence of norms is an equivalence relation.** *Reflexivity:* $1 \cdot \|x\|_a \le \|x\|_a \le 1 \cdot \|x\|_a$. *Symmetry:* suppose $c_1\|x\|_a \le \|x\|_b \le c_2\|x\|_a$ for all $x$, with $c_1, c_2 > 0$. Dividing the right-hand inequality by $c_2$ gives $\frac{1}{c_2}\|x\|_b \le \|x\|_a$, and dividing the left-hand one by $c_1$ gives $\|x\|_a \le \frac{1}{c_1}\|x\|_b$; hence $\frac{1}{c_2}\|x\|_b \le \|x\|_a \le \frac{1}{c_1}\|x\|_b$. *Transitivity:* if $c_1\|x\|_a \le \|x\|_b \le c_2\|x\|_a$ and $d_1\|x\|_b \le \|x\|_c \le d_2\|x\|_b$ for all $x$, with all four constants positive, then
>
> $$
> d_1 c_1\,\|x\|_a \le d_1\,\|x\|_b \le \|x\|_c \le d_2\,\|x\|_b \le d_2 c_2\,\|x\|_a .
> $$
>
> **Step 2: a reference norm.** Define $\|x\|_1 = \sum_{i=1}^n |a_i|$ for $x = \sum_i a_i e_i$. *Positivity:* each $|a_i| \ge 0$, so $\|x\|_1 \ge 0$; if $\|x\|_1 = 0$ then every $a_i = 0$ and $x = 0$; conversely if $x = 0$ then all $a_i = 0$ by uniqueness of the expansion, and $\|x\|_1 = 0$. *Homogeneity:* $kx = \sum_i (k a_i) e_i$, so $\|kx\|_1 = \sum_i |k a_i| = |k|\,\|x\|_1$. *Triangle inequality:* for $x = \sum a_i e_i$, $y = \sum b_i e_i$, $x + y = \sum (a_i + b_i) e_i$ and $\|x + y\|_1 = \sum_i |a_i + b_i| \le \sum_i (|a_i| + |b_i|) = \|x\|_1 + \|y\|_1$. By Step 1 it suffices to prove that an arbitrary norm $\|\cdot\|'$ on $X$ is equivalent to $\|\cdot\|_1$.
>
> **Step 3: the inequality $C_1\|x\|' \le \|x\|_1$.** Fix a norm $\|\cdot\|'$. For each $i$, both $\|e_i\|'$ and $\|e_i\|_1 = 1$ are positive reals, so there is $c_i > 0$ with $c_i\|e_i\|' = \|e_i\|_1 = 1$. The finite set $\{c_1, \ldots, c_n\}$ has a minimum $C_1 = \min_i c_i > 0$, and for every $i$,
>
> $$
> C_1 \|e_i\|' \le c_i \|e_i\|' = 1 = \|e_i\|_1 .
> $$
>
> Multiplying by $|a_i| \ge 0$ and using homogeneity, $C_1\|a_i e_i\|' = C_1|a_i|\,\|e_i\|' \le |a_i|\,\|e_i\|_1 = |a_i|$. For $x = \sum_i a_i e_i$, subadditivity of $\|\cdot\|'$ and the above, summed over $i$, give
>
> $$
> C_1\|x\|' \le C_1 \sum_{i=1}^n \|a_i e_i\|' \le \sum_{i=1}^n |a_i| = \|x\|_1 .
> $$
>
> **Step 4: $\|\cdot\|'$ is continuous on $(X, \|\cdot\|_1)$.** By Step 3, $\|z\|' \le \frac{1}{C_1}\|z\|_1$ for every $z$. Hence, by the reverse triangle inequality for $\|\cdot\|'$,
>
> $$
> \bigl|\,\|x\|' - \|y\|'\,\bigr| \le \|x - y\|' \le \frac{1}{C_1}\,\|x - y\|_1 .
> $$
>
> Given $\varepsilon > 0$, take $\delta = C_1\varepsilon$: if $\|x - y\|_1 < \delta$ then $\bigl|\,\|x\|' - \|y\|'\,\bigr| < \varepsilon$. So $\|\cdot\|' : X \to \mathbb{R}$ is continuous when distances in $X$ are measured by $\|\cdot\|_1$.
>
> **Step 5: the unit sphere of $\|\cdot\|_1$ is sequentially compact.** Let $S = \{x \in X : \|x\|_1 = 1\}$ and let $\{x^{(k)}\} \subset S$, $x^{(k)} = \sum_i a^{(k)}_i e_i$. Each coordinate sequence is bounded, $|a^{(k)}_i| \le \|x^{(k)}\|_1 = 1$. By [[Bolzano–Weierstrass Theorem|Bolzano–Weierstrass]] in $\mathbb{F}$ applied $n$ times — extract a subsequence along which $a^{(k)}_1$ converges, then a further subsequence along which $a^{(k)}_2$ converges, and so on — there is a subsequence $\{x^{(k_r)}\}$ with $a^{(k_r)}_i \to a_i$ for every $i = 1, \ldots, n$. Put $x = \sum_i a_i e_i$. Then $\|x^{(k_r)} - x\|_1 = \sum_i |a^{(k_r)}_i - a_i| \to 0$ (a finite sum of terms tending to $0$), and $\|x\|_1 = \sum_i |a_i| = \lim_r \sum_i |a^{(k_r)}_i| = 1$, so $x \in S$. Thus every sequence in $S$ has a subsequence converging in $\|\cdot\|_1$ to a point of $S$, which is what sequential compactness of $S$ means (defined in [[§20 Compactness and the Unit Ball|§20]], Definition [[§20 Compactness and the Unit Ball#^def-20-1|§20.1]]).
>
> **Step 6: $\|\cdot\|'$ attains a positive minimum on $S$.** Let $c = \inf_{x \in S} \|x\|' \ge 0$. Choose $x^{(k)} \in S$ with $\|x^{(k)}\|' \to c$, and by Step 5 a subsequence $x^{(k_r)} \to x^{\ast} \in S$ in $\|\cdot\|_1$. By Step 4, $\|x^{(k_r)}\|' \to \|x^{\ast}\|'$, so $\|x^{\ast}\|' = c$. Since $x^{\ast} \in S$ we have $x^{\ast} \ne 0$, hence $c = \|x^{\ast}\|' > 0$ by positivity of $\|\cdot\|'$.
>
> **Step 7: $c\,\|x\|_1 \le \|x\|'$.** For $x = 0$ both sides vanish. For $x \ne 0$, $x/\|x\|_1 \in S$, so by homogeneity
>
> $$
> \|x\|' = \|x\|_1 \cdot \Bigl\| \frac{x}{\|x\|_1} \Bigr\|' \ge c\,\|x\|_1.
> $$
>
> With Step 3, $c\|x\|_1 \le \|x\|' \le C_1^{-1}\|x\|_1$ for all $x$, i.e. $\|\cdot\|' \sim \|\cdot\|_1$. By Step 1, any two norms on $X$ are equivalent.

^pf-14-4

*Uses:* [[§14 New Normed Spaces from Old#^def-14-1|Def. §14.1]], [[§11 Normed Linear Spaces#^def-11-1|Def. §11.1]], [[§11 Normed Linear Spaces#^lem-11-3|§11.3]], [[Bolzano–Weierstrass Theorem|451 Bolzano–Weierstrass]], [[§20 Compactness and the Unit Ball#^def-20-1|Def. §20.1]]

> [!remark]- Connections
> - The case $X = \mathbb{R}^n$ with the Euclidean and max norms: [[§13 Some Topological Concepts in Metric Spaces#^prop-13-1|451 §13.1]], [[§12 Metric Topology#^thm-12-2|590 §12.2]]; coordinatewise Bolzano–Weierstrass in $\mathbb{R}^n$: [[§13 Some Topological Concepts in Metric Spaces#^thm-13-3|451 §13.3]].
> - Used later: the $p$-norms on $\mathbb{R}^2$ after [[§18 Minkowski's Inequality and the Spaces ℓᵖ#^prop-18-4|§18.4]], the compact unit ball [[§20 Compactness and the Unit Ball#^ex-20-1|Ex. §20.1]]; through [[§14 New Normed Spaces from Old#^cor-14-5|§14.5]], completeness of $\ell^p$ ([[§18 Minkowski's Inequality and the Spaces ℓᵖ#^thm-18-5|§18.5]]).

> [!remark] Remark: Finite Dimension is Necessary
> The two inequalities are of different depth. $C_1\|x\|' \le \|x\|_1$ is pure algebra (Step 3): a norm is controlled by its values on a basis. The reverse inequality needs compactness of the unit sphere, which is exactly what fails in infinite dimensions (Example [[§14 New Normed Spaces from Old#^ex-14-2|§14.2]] below), and correspondingly the theorem fails there: on $\ell^1$ the norms $\|\cdot\|_1$ and $\|\cdot\|_2$ are not equivalent (Proposition [[§18 Minkowski's Inequality and the Spaces ℓᵖ#^prop-18-4|§18.4]](c)). Note also what Step 4 shows: an arbitrary norm is continuous for the $\|\cdot\|_1$-topology before we know the two are equivalent; this is the easy direction of Proposition [[§14 New Normed Spaces from Old#^prop-14-2|§14.2]].

^rem-14-1

> [!example] Example §14.2: The Unit Sphere of $\ell^1$ is Not Sequentially Compact
> This example uses $\ell^1$ (Definition [[§18 Minkowski's Inequality and the Spaces ℓᵖ#^def-18-1|§18.1]], Chapter 4) and sequential compactness (Definition [[§20 Compactness and the Unit Ball#^def-20-1|§20.1]], [[§20 Compactness and the Unit Ball|§20]]) ahead of their definitions. The unit sphere $\{a \in \ell^1 : \|a\|_1 = 1\}$ contains the unit vectors $e_1, e_2, \ldots$ with $\|e_i - e_j\|_1 = 2$ for $i \neq j$, and $\{e_i\}$ has no convergent subsequence. So Step 5 of the proof of Theorem [[§14 New Normed Spaces from Old#^thm-14-4|§14.4]] has no infinite-dimensional analogue.
>
> *(Justification filled in.)* $e_i$ has a single nonzero entry $1$, so $\|e_i\|_1 = 1$; for $i \neq j$, $e_i - e_j$ has exactly two nonzero entries, $1$ and $-1$, so $\|e_i - e_j\|_1 = 2$. A convergent subsequence $\{e_{i_r}\}$ would be Cauchy (Proposition [[§11 Normed Linear Spaces#^prop-11-6|§11.6]](b)), so $\|e_{i_r} - e_{i_s}\|_1 < 1$ for all large $r \neq s$; but distinct terms are at distance $2$.

^ex-14-2

> [!theorem] Corollary §14.5: Finite-Dimensional Normed Spaces are Complete
> Every finite-dimensional normed linear space is a Banach space.

^cor-14-5

> [!proof]+ Proof
> (Not covered in lecture.) Let $(Y, \|\cdot\|)$ be finite-dimensional with basis $e_1, \ldots, e_n$, and let $\|\cdot\|_1$ be the coordinate norm of Step 2 above. By Theorem [[§14 New Normed Spaces from Old#^thm-14-4|§14.4]] the two norms are equivalent, so by Proposition [[§14 New Normed Spaces from Old#^prop-14-1|§14.1]](d) it suffices to show that $(Y, \|\cdot\|_1)$ is complete. If $y_k = \sum_i a^{(k)}_i e_i$ is Cauchy for $\|\cdot\|_1$, then $|a^{(k)}_i - a^{(m)}_i| \le \|y_k - y_m\|_1$, so each coordinate sequence is Cauchy in $\mathbb{F}$ and converges to some $a_i$. Put $y = \sum_i a_i e_i \in Y$; then $\|y_k - y\|_1 = \sum_{i=1}^n |a^{(k)}_i - a_i| \to 0$.

^pf-14-5

*Uses:* [[§14 New Normed Spaces from Old#^thm-14-4|§14.4]], [[§14 New Normed Spaces from Old#^prop-14-1|§14.1]], [[§12 Completeness#^def-12-2|Def. §12.2]], [[§10a Cauchy Sequences#^thm-10a-3|451 §10a.3]] (completeness of the scalars)

> [!remark]- Connections
> - Completeness of $\mathbb{R}^n$ with the Euclidean metric: [[§13 Some Topological Concepts in Metric Spaces#^thm-13-2|451 §13.2]]; with $\|\cdot\|_1$, $\|\cdot\|_2$: [[§34 Normed Linear Spaces and Lᵖ Spaces#^ex-34-4|551 Ex. §34.4]].

> [!theorem] Corollary §14.6: Finite-Dimensional Subspaces are Closed
> Every finite-dimensional linear subspace $Y$ of a normed linear space $(X, \|\cdot\|)$ is closed in $X$.
>
> *Source: HW2, Problem 2(b)*

^cor-14-6

> [!proof]+ Proof
> (HW2, Problem 2(b).) By Corollary [[§14 New Normed Spaces from Old#^cor-14-5|§14.5]], $Y$ with the restricted norm is complete, and a complete subset of a normed space is closed (Lemma [[§12 Completeness#^lem-12-2|§12.2]]).

^pf-14-6

*Uses:* [[§14 New Normed Spaces from Old#^cor-14-5|§14.5]], [[§12 Completeness#^lem-12-2|§12.2]], [[§14 New Normed Spaces from Old#^prop-14-7|§14.7]]

> [!example] Example §14.3: The Finitely Supported Sequences are Not Closed in $\ell^p$
> Corollary [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]] fails for infinite-dimensional subspaces. The finitely supported sequences $c_{00} = \{ a \in \ell : a_i = 0 \text{ for all but finitely many } i \}$ form a subspace of $\ell^p$, $1 \le p < \infty$ (Definition [[§18 Minkowski's Inequality and the Spaces ℓᵖ#^def-18-1|§18.1]], used here ahead of its definition), which is not closed: for $a \in \ell^p$ the truncations $(a_1, \ldots, a_n, 0, \ldots)$ lie in $c_{00}$ and converge to $a$, since $\sum_{i > n} |a_i|^p \to 0$, while $a = (2^{-i})_{i \ge 1}$, say, is not finitely supported. This is why Theorem [[§14 New Normed Spaces from Old#^thm-14-9|§14.9]] had to assume $Y$ closed.
>
> *(Details filled in.)*
>
> 1. *$c_{00}$ is a subspace of $\ell^p$.* A finitely supported sequence has a finite sum $\sum_i |a_i|^p$, so $c_{00} \subset \ell^p$; sums and scalar multiples of finitely supported sequences are finitely supported.
> 2. *Truncations converge.* For $a \in \ell^p$ and $a^{(n)} = (a_1, \ldots, a_n, 0, \ldots) \in c_{00}$, $\|a - a^{(n)}\|_p^p = \sum_{i > n} |a_i|^p$, the tail of the convergent series $\sum_i |a_i|^p$, which tends to $0$. So every $a \in \ell^p$ lies in the closure $\overline{c_{00}}$.
> 3. *$c_{00} \neq \ell^p$.* $a = (2^{-i})_{i \ge 1}$ has $\sum_i |a_i|^p = \sum_i 2^{-ip} < \infty$, so $a \in \ell^p$, and no entry vanishes, so $a \notin c_{00}$.
>
> Thus $\overline{c_{00}} = \ell^p \neq c_{00}$, and $c_{00}$ is not closed (Proposition [[§11 Normed Linear Spaces#^prop-11-7|§11.7]](b)).

^ex-14-3

## Subspaces and Direct Sums

> [!theorem] Proposition §14.7: Subspace Norm
> Let $(X, \|\cdot\|)$ be a normed linear space and $Y$ a linear subspace of $X$. Then $(Y, \|\cdot\|)$, with the norm restricted to $Y$, is a normed linear space.
>
> *Lax: §5.1, construction (i)*

^prop-14-7

> [!proof]+ Proof
> The three axioms hold for all $x, y \in X$, hence for all $x, y \in Y$; nothing to prove.

^pf-14-7

*Uses:* [[§11 Normed Linear Spaces#^def-11-1|Def. §11.1]], [[§1 Linear Spaces#^def-1-2|Def. §1.2]]

> [!remark]- Connections
> - The restricted norm gives the restricted metric, whose topology is the [[§5 Subspace Topology#^def-5-1|subspace topology]]: [[§12 Metric Topology#^thm-12-6|590 Thm. §12.6]].

> [!theorem] Proposition §14.8: Norms on a Direct Sum
> Let $(X, \|\cdot\|_X)$ and $(Y, \|\cdot\|_Y)$ be normed linear spaces. Each of the following is a norm on $X \oplus Y$:
>
> $$\begin{aligned}
> \|(x, y)\|_2 &= \bigl( \|x\|_X^2 + \|y\|_Y^2 \bigr)^{1/2}, \\
> \|(x, y)\|_\infty &= \max\{ \|x\|_X,\ \|y\|_Y \}, \\
> \|(x, y)\|_1 &= \|x\|_X + \|y\|_Y.
> \end{aligned}$$
>
> *Lax: §5.1, construction (ii) and Exercise 1*

^prop-14-8

> [!proof]+ Proof
> (Left as an exercise in lecture.) Write $\|(x,y)\|_{\ast}$ for any of the three, and $N_{\ast}$ for the corresponding norm on $\mathbb{R}^2$ ($N_2(s,t) = (s^2 + t^2)^{1/2}$, $N_\infty(s,t) = \max\{|s|,|t|\}$, $N_1(s,t) = |s| + |t|$), so that $\|(x,y)\|_{\ast} = N_{\ast}(\|x\|_X, \|y\|_Y)$. Each $N_{\ast}$ is a norm on $\mathbb{R}^2$ (Examples [[§11 Normed Linear Spaces#^ex-11-2|§11.2]] and [[§5 Statement and Motivation#^ex-5-1|§5.1]]) and is *monotone* on the non-negative quadrant: $0 \le s \le s'$, $0 \le t \le t'$ imply $N_{\ast}(s,t) \le N_{\ast}(s',t')$, as is clear from the three formulas.
>
> *Positivity.* $\|(x,y)\|_{\ast} \ge 0$, and it is $0$ iff $N_{\ast}(\|x\|_X, \|y\|_Y) = 0$ iff $\|x\|_X = \|y\|_Y = 0$ iff $x = 0$ and $y = 0$ iff $(x,y) = (0,0)$.
>
> *Homogeneity.* $\|(ax, ay)\|_{\ast} = N_{\ast}(|a|\,\|x\|_X, |a|\,\|y\|_Y) = |a|\,N_{\ast}(\|x\|_X, \|y\|_Y) = |a|\,\|(x,y)\|_{\ast}$, by homogeneity of $\|\cdot\|_X$, $\|\cdot\|_Y$ and then of $N_{\ast}$ (with the scalar $|a| \ge 0$).
>
> *Subadditivity.* By subadditivity in $X$ and $Y$, $\|x + x'\|_X \le \|x\|_X + \|x'\|_X$ and $\|y + y'\|_Y \le \|y\|_Y + \|y'\|_Y$. By monotonicity and then subadditivity of $N_{\ast}$ on $\mathbb{R}^2$,
>
> $$
> \begin{aligned}
> \|(x,y) + (x',y')\|_{\ast} &= N_{\ast}\bigl(\|x+x'\|_X, \|y+y'\|_Y\bigr) \le N_{\ast}\bigl(\|x\|_X + \|x'\|_X,\ \|y\|_Y + \|y'\|_Y\bigr) \\
> &\le N_{\ast}(\|x\|_X, \|y\|_Y) + N_{\ast}(\|x'\|_X, \|y'\|_Y) = \|(x,y)\|_{\ast} + \|(x',y')\|_{\ast}.
> \end{aligned}
> $$

^pf-14-8

*Uses:* [[§11 Normed Linear Spaces#^def-11-1|Def. §11.1]], [[§11 Normed Linear Spaces#^ex-11-2|Ex. §11.2]], [[§5 Statement and Motivation#^ex-5-1|Ex. §5.1]], [[§1 Linear Spaces#^def-1-4|Def. §1.4]]

> [!remark]- Connections
> - The underlying linear space $X \oplus Y = X \times Y$: [[§1 Linear Spaces#^prop-1-3|§1.3]], [[§11 Products and Quotients of Vector Spaces#^ladr-3-87|LADR 3.87]], [[§11 Products and Quotients of Vector Spaces#^ladr-3-89|LADR 3.89]].

These three norms are equivalent to one another (the constants are the ones comparing $\|\cdot\|_1, \|\cdot\|_2, \|\cdot\|_\infty$ on $\mathbb{R}^2$), so which one is used is a matter of convenience. One can equally use the $p$-norm $(\|x\|_X^p + \|y\|_Y^p)^{1/p}$.

## The Quotient Norm

For a quotient $X / Y$, an equivalence class $[x] = x + Y$ contains many elements, each with its own norm. The natural choice of a norm for the class is the smallest length available in it.

> [!theorem] Theorem §14.9: Quotient Norm
> Let $(X, \|\cdot\|)$ be a normed linear space and $Y$ a *closed* linear subspace of $X$. For $[x] \in X / Y$ define
>
> $$
> \bigl\| [x] \bigr\| := \inf_{x' \in [x]} \|x'\| = \inf_{y \in Y} \|x + y\|.
> $$
>
> Then this is a norm on $X / Y$.
>
> *Lax: §5.1, Thm 1*

^thm-14-9

> [!proof]+ Proof
> $\|[x]\|$ is well defined: the set $\{\|x'\| : x' \in [x]\}$ is nonempty and bounded below by $0$, so its infimum is a real number $\ge 0$, and it depends only on the class, not on the representative $x$, since the set does. So $\|\cdot\| : X/Y \to \mathbb{R}_+$.
>
> **Homogeneity.** Let $x_0 \in X$ and $a \in \mathbb{F}$. If $a = 0$ then $[a x_0] = [0] = Y$, and $\inf_{y \in Y} \|y\| = 0$ (attained at $y = 0$), which equals $|0|\,\|[x_0]\|$. If $a \ne 0$: since $Y$ is a subspace, $y \in Y$ iff $y/a \in Y$, so
>
> $$
> [a x_0] = \{ a x_0 + y : y \in Y \} = \{ a(x_0 + y') : y' \in Y \}
> $$
>
> (substitute $y = a y'$). Hence, by homogeneity of the norm on $X$ and the fact that constants pull out of infima,
>
> $$
> \|[a x_0]\| = \inf_{y' \in Y} \|a(x_0 + y')\| = \inf_{y' \in Y} |a|\,\|x_0 + y'\| = |a| \inf_{y' \in Y} \|x_0 + y'\| = |a|\, \|[x_0]\|.
> $$
>
> (Left as an exercise in lecture.)
>
> **Subadditivity.** Let $[x], [y] \in X/Y$; we show $\|[x + y]\| \le \|[x]\| + \|[y]\|$. Fix $\varepsilon > 0$. Since $\|[x]\|$ is the greatest lower bound of $\{\|x'\| : x' \in [x]\}$, the number $\|[x]\| + \varepsilon$ is not a lower bound, so there is $x_0 \in [x]$ with
>
> $$
> \|x_0\| \le \|[x]\| + \varepsilon;
> $$
>
> likewise there is $y_0 \in [y]$ with $\|y_0\| \le \|[y]\| + \varepsilon$. Now $x_0 + y_0 \in [x + y]$: indeed $(x_0 + y_0) - (x + y) = (x_0 - x) + (y_0 - y) \in Y$, both summands lying in $Y$. Therefore, by definition of the infimum and subadditivity of $\|\cdot\|$ on $X$,
>
> $$
> \|[x + y]\| \le \|x_0 + y_0\| \le \|x_0\| + \|y_0\| \le \|[x]\| + \|[y]\| + 2\varepsilon.
> $$
>
> Since $\varepsilon > 0$ was arbitrary, $\|[x+y]\| \le \|[x]\| + \|[y]\|$.
>
> **Positivity.** Non-negativity was noted above. It remains to show that $\|[x]\| = 0$ implies $[x] = [0]$, i.e. $x \in Y$; this is where closedness of $Y$ is used. Suppose $\|[x]\| = \inf_{x' \in [x]} \|x'\| = 0$. Then there is a sequence $x_n \in [x]$ with $\|x_n\| \to 0$ (an infimum is approached by elements of the set). Since $x_n \in [x]$, we have $x_n - x \in Y$ for every $n$. And
>
> $$
> \bigl\| (x_n - x) - (-x) \bigr\| = \|x_n\| \to 0,
> $$
>
> so the sequence $\{x_n - x\} \subset Y$ converges to $-x$. Because $Y$ is closed, $-x \in Y$, hence $x \in Y$ (subspace), hence $[x] = [0]$.

^pf-14-9

*Uses:* [[§1 Linear Spaces#^def-1-2|Def. §1.2]], [[§2 Quotient Spaces and Complements#^def-2-2|Def. §2.2]], [[§2 Quotient Spaces and Complements#^def-2-3|Def. §2.3]], [[§2 Quotient Spaces and Complements#^prop-2-2|§2.2]], [[§11 Normed Linear Spaces#^def-11-1|Def. §11.1]], [[§11 Normed Linear Spaces#^def-11-6|Def. §11.6]], [[Characterization of the Supremum|451 Characterization of the Supremum]]

> [!remark]- Connections
> - The quotient space itself: [[§2 Quotient Spaces and Complements#^prop-2-2|§2.2]], [[§11 Products and Quotients of Vector Spaces#^ladr-3-99|LADR 3.99]], [[§11 Products and Quotients of Vector Spaces#^ladr-3-103|LADR 3.103]]; a seminorm made into a norm by passing to a quotient: [[§34 Normed Linear Spaces and Lᵖ Spaces#^ex-34-3|551 Ex. §34.3]] ($BV$ modulo constants).
> - With an inner product the infimum is attained at the foot of the perpendicular: [[§25 Projection and Orthogonal Decomposition#^thm-25-2|§25.2]], [[§25 Projection and Orthogonal Decomposition#^thm-25-4|§25.4]].

![[m556-10-2.svg]]
*The quotient norm in the plane: the classes are the translates of $Y$ (gray, with $[x]$ in red), and $\|[x]\|$ is the norm of the point $x'$ of $[x]$ closest to $0$.*

![[m556-10-a2.gif|420]]

*(Not from lecture; animation added, vault only.)* First $x$ slides along its class $[x] = x + Y$ (red): the shortest representative $x'$, and with it $\|[x]\| = \operatorname{dist}(x, Y) = 1.20$, do not change. Then the class itself moves, and $\|[x]\|$ changes with its distance from $Y$.

The classes are the parallel translates of $Y$; $\|[x]\|$ is the distance from the origin to the translate $[x]$, i.e. the norm of its closest point. With an inner product that point would be the foot of the perpendicular from $0$ (dashed); without one there is no perpendicular, the infimum need not be attained, and only the number $\inf \|x'\|$ is available. This is the same substitution of “quotient” for “orthogonal complement” as in [[§2 Quotient Spaces and Complements#Quotient Spaces|§2]].

> [!theorem] Proposition §14.10: The Quotient Seminorm; Closedness is Necessary
> Let $Y$ be any linear subspace of a normed linear space $X$, closed or not. Then $\|[x]\| = \inf_{y \in Y}\|x + y\|$ is a seminorm on $X/Y$, and it is a norm if and only if $Y$ is closed.

^prop-14-10

> [!proof]+ Proof
> Well-definedness, homogeneity and subadditivity were proved in Theorem [[§14 New Normed Spaces from Old#^thm-14-9|§14.9]] without using closedness, so $\|\cdot\|$ is a seminorm; if $Y$ is closed it is a norm by that theorem. Conversely, suppose $Y$ is not closed: there are $y_n \in Y$ with $y_n \to x$ for some $x \notin Y$. Then $x - y_n \in [x]$, so $\|[x]\| \le \|x - y_n\| \to 0$, i.e. $\|[x]\| = 0$, while $[x] \neq [0]$ because $x \notin Y$. So positivity fails. (Not stated in lecture.)

^pf-14-10

*Uses:* [[§14 New Normed Spaces from Old#^thm-14-9|§14.9]], [[§11 Normed Linear Spaces#^def-11-2|Def. §11.2]], [[§11 Normed Linear Spaces#^def-11-6|Def. §11.6]]
