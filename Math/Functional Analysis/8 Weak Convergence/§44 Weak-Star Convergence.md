---
type: section
subject: "[[Functional Analysis]]"
chapter: 8
section: 44
tags: [functional-analysis, math556]
---
← [[§43 Weak Convergence]] · ↑ [[· 8 Weak Convergence]] · [[§45 Weak Sequential Compactness]] →

*Stage: maps — Thread: functionals. On a dual space $X'$, convergence tested only against the elements of $X$: weaker than weak convergence, with the same kind of criteria and norm bound, and the notion that the compactness theorems of the next section use.*

*Lecture 18 (Thu Nov 5), end; the sources are those of [[§43 Weak Convergence|§43]].*

A bounded sequence need not have a weakly convergent subsequence (Example [[§43 Weak Convergence#^ex-43-3|§43.3]]); [[§45 Weak Sequential Compactness|§45]] shows that it has one in a reflexive space. The way there goes through a still weaker notion of convergence, on dual spaces.

> [!definition] Definition §44.1: Weak-$\ast$ Convergence
> Let $X$ be a normed linear space and let $\{\ell_n\}_{n=1}^\infty$ and $\ell_0$ be in $X'$. We say $\ell_n$ **converges to $\ell_0$ in the weak-$\ast$ sense**, and write $\mathop{\mathrm{w}^{\ast}\text{-}\mathrm{lim}}_{n \to \infty} \ell_n = \ell_0$ or $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$, if for every $x \in X$
>
> $$
> \lim_{n \to \infty} \ell_n(x) = \ell_0(x) .
> $$
>
> *Lax: §10.3, definition (there $X$ is a Banach space)*

^def-44-1

On $X'$ two notions are available: weak convergence ($X'$ is a normed space, test against $(X')' = X''$) and weak-$\ast$ convergence (test against $X$).

> [!theorem] Proposition §44.1: Weak Implies Weak-$\ast$
> Let $X$ be a normed linear space, and $\{\ell_n\}_{n=1}^\infty$, $\ell_0$ in $X'$.
>
> 1. If $\ell_n \rightharpoonup \ell_0$ in $X'$, then $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$ in $X'$. So weak-$\ast$ is the weaker notion.
> 2. *(Not from lecture.)* If $X$ is reflexive (Definition [[§37 Separable Duals and Reflexive Spaces#^def-37-1|§37.1]]), the two notions coincide.
>
> *Lax: §10.3, Remark 1 (part (2))*

^prop-44-1

> [!proof]+ Proof
> (1) Since $X \subset X''$, isometrically embedded by $i(x)(\ell) = \ell(x)$ (Proposition [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]]), each $x \in X$ gives the test element $i(x) \in X''$, and weak convergence in $X'$ gives
>
> $$
> \ell_n(x) = i(x)(\ell_n) \longrightarrow i(x)(\ell_0) = \ell_0(x) .
> $$
>
> As $x \in X$ is arbitrary, $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$. Weak convergence tests against every element of $X''$, weak-$\ast$ only against those in $X$.
>
> (2) If $X$ is reflexive, every element of $X''$ is in $X$: for $\eta \in X''$ there is $x \in X$ with $\eta = i(x)$. So if $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$, then $\eta(\ell_n) = \ell_n(x) \to \ell_0(x) = \eta(\ell_0)$ for every $\eta \in X''$, i.e. $\ell_n \rightharpoonup \ell_0$. With (1), the two notions coincide.

^pf-44-1

*Uses:* [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]], [[§37 Separable Duals and Reflexive Spaces#^def-37-1|Def. §37.1]]

> [!example] Example §44.1: Weak-$\ast$ but Not Weak
> $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$ does not imply $\ell_n \rightharpoonup \ell_0$. Let $\ell^\infty_0 = c_0 = \{ (a_1, a_2, \ldots) : \lim_n a_n = 0 \}$ (Definition [[§29 Sequence and Function Spaces#^def-29-1|§29.1]]). Then $(c_0)' = \ell^1$ (Proposition [[§36 Duality in Normed Spaces#^prop-36-8|§36.8]]) and $(\ell^1)' = \ell^\infty$ (Theorem [[§36 Duality in Normed Spaces#^thm-36-4|§36.4]]). Consider $e_n = (0, \ldots, 0, 1, 0, \ldots) \in \ell^1$.
> - $e_n \overset{\ast}{\rightharpoonup} 0$ in $\ell^1 = (c_0)'$: for every $a = (a_1, a_2, \ldots) \in c_0$, $\langle a, e_n \rangle = a_n \to 0$.
> - $e_n \not\rightharpoonup 0$ in $\ell^1$: for $a = (a_1, a_2, \ldots) \in \ell^\infty = (\ell^1)'$, $\langle e_n, a \rangle = a_n$, which need not converge, since $a$ is only bounded.
>
> For instance $a = (1, 1, 1, \ldots)$ gives $\langle e_n, a \rangle = 1 \not\to 0$, and $a = (1, -1, 1, -1, \ldots)$ gives a sequence with no limit at all, so $\{e_n\}$ has no weak limit in $\ell^1$ (any weak limit would also be a weak-$\ast$ limit by Proposition [[§44 Weak-Star Convergence#^prop-44-1|§44.1]], hence $0$, since a weak-$\ast$ limit is a pointwise limit and therefore unique). (The pairings are the bar-free ones, $\langle x, b \rangle = \sum_j x_j b_j$, of Corollary [[§36 Duality in Normed Spaces#^cor-36-5|§36.5]].)
>
> *(Not from lecture.)* Lax's example (§10.3, Example 5) is of the same kind. Let $X = C[-1, 1]$, real-valued, with the maximum norm, and for $h \in X$ let
>
> $$
> m_n(h) = \frac{n}{2} \int_{-1/n}^{1/n} h(t)\, dt , \qquad \delta_0(h) = h(0) .
> $$
>
> Then $|m_n(h)| \le \frac{n}{2} \cdot \frac{2}{n}\, \|h\| = \|h\|$, so $m_n \in X'$; and $|m_n(h) - h(0)| = \bigl| \frac{n}{2} \int_{-1/n}^{1/n} \bigl( h(t) - h(0) \bigr)\, dt \bigr| \le \max_{|t| \le 1/n} |h(t) - h(0)| \to 0$ by the continuity of $h$ at $0$. So $m_n \overset{\ast}{\rightharpoonup} \delta_0$. But $\{m_n\}$ has no weak limit in $X'$. A weak limit would also be a weak-$\ast$ limit (Proposition [[§44 Weak-Star Convergence#^prop-44-1|§44.1]](1)), hence equal to $\delta_0$, and then Mazur's theorem (Theorem [[§43 Weak Convergence#^thm-43-12|§43.12]], in the normed space $X'$) would give a convex combination $c = \sum_{k=1}^N \lambda_k m_k$ with $\|\delta_0 - c\| < \frac34$. No such $c$ exists: given $N$ and $c$, the tent function $h(t) = \max\{0, 1 - 2N|t|\}$ lies in $X$, has $\|h\| = h(0) = 1$, satisfies $0 \le h \le 1$, and vanishes outside $[-\frac{1}{2N}, \frac{1}{2N}]$, with $\int_{-1}^1 h(t)\, dt = \frac{1}{2N}$. So $0 \le m_k(h) \le \frac{k}{2} \cdot \frac{1}{2N} \le \frac14$ for $k \le N$, hence $0 \le c(h) \le \frac14$, and
>
> $$
> \|\delta_0 - c\| \ge |\delta_0(h) - c(h)| = 1 - c(h) \ge \tfrac34 .
> $$
>
> Lax argues instead with a bounded discontinuous test function $g$, which acts on $X'$, the signed Borel measures on $[-1, 1]$ (Lax, Ch. 8, Thm 14, not proved in these notes), by $\mu \mapsto \int g\, d\mu$. A jump of $g$ at $0$ is not enough, since $m_n(g) \to \frac12 \bigl( g(0^+) + g(0^-) \bigr)$: for $g(t) = \operatorname{sign} t$, with $g(0) = 0$, $m_n(g) = 0 = g(0)$ for every $n$. The function $g = \chi_{(0, 1]}$ works: $m_n(g) = \frac12$ for every $n$, while $g(0) = 0$.

^ex-44-1

![[m556-43-5.svg]]

The same sequence $e_n \in \ell^1$ seen by two families of test vectors. Weak-$\ast$ convergence tests only against $c_0$ (left): the pairings are the entries $a_n$ of a null sequence, so they tend to $0$. Weak convergence must also pass the tests by $\ell^\infty = (\ell^1)'$ (right), and a bounded sequence that does not converge defeats it.

As for weak convergence, Banach–Steinhaus gives a criterion, and the norm of the limit is controlled.

> [!theorem] Theorem §44.2: Criterion for Weak-$\ast$ Convergence
> Let $X$ be a Banach space, $\{\ell_n\}_{n=1}^\infty \subset X'$ and $\ell_0 \in X'$. Then $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$ in $X'$ if and only if
>
> 1. $\sup_n \|\ell_n\| < \infty$, and
> 2. $\lim_{n \to \infty} \ell_n(x) = \ell_0(x)$ for all $x \in D$, where $D$ is a dense subset of $X$.

^thm-44-2

> [!proof]+ Proof
> Banach–Steinhaus (Theorem [[§42 Uniform Boundedness and Approximation#^thm-42-7|§42.7]]) for the bounded linear maps $\ell_n, \ell_0 : X \to \mathbb{F}$: pointwise convergence on $X$ holds if and only if the $\ell_n$ are uniformly bounded and converge on a dense subset.

^pf-44-2

*Uses:* [[§42 Uniform Boundedness and Approximation#^thm-42-7|§42.7]]

> [!remark] Remark: The Weak-$\ast$ Criteria Need $X$ Complete
> In the lecture the theorem above, and the next one, were stated for a normed linear space $X$; Lax (§10.3) assumes $X$ Banach from the start. Banach–Steinhaus, however, needs the domain of the maps to be complete, and here the domain is $X$ (in Theorem [[§43 Weak Convergence#^thm-43-5|§43.5]] the domain was $X'$, which is always complete). The direction ($\Leftarrow$) holds for any normed $X$ (the $\varepsilon/2$ argument does not use completeness), but ($\Rightarrow$), weak-$\ast$ convergent implies bounded, can fail (Example [[§44 Weak-Star Convergence#^ex-44-2|§44.2]]). So in both theorems $X$ is assumed to be a Banach space; the bound $\|\ell_0\| \le \liminf \|\ell_n\|$ holds for any normed $X$.

^rem-44-1

> [!example] Example §44.2: An Unbounded Weak-$\ast$ Null Sequence on $c_{00}$
> Let $X = c_{00}$, the finitely supported sequences with the maximum norm (not complete, Example [[§42 Uniform Boundedness and Approximation#^ex-42-2|§42.2]]), and $\ell_n(x) = n\, x_n$. These are the functionals $A_n$ of Example [[§42 Uniform Boundedness and Approximation#^ex-42-2|§42.2]], so $\ell_n \in X'$ with $\|\ell_n\| = n$.
>
> 1. *$\ell_n \overset{\ast}{\rightharpoonup} 0$.* For each $x \in c_{00}$, $\ell_n(x) = 0$ once $n$ exceeds the support of $x$, so $\ell_n(x) \to 0$.
> 2. *Not bounded.* $\sup_n \|\ell_n\| = \sup_n n = \infty$.
>
> So for the normed space $c_{00}$ the direction ($\Rightarrow$) of Theorem [[§44 Weak-Star Convergence#^thm-44-2|§44.2]] fails, and so does the boundedness in Theorem [[§44 Weak-Star Convergence#^thm-44-3|§44.3]].
>
> *Source: not from lecture*

^ex-44-2

> [!theorem] Theorem §44.3: The Norm of a Weak-$\ast$ Limit
> Let $X$ be a Banach space, $\{\ell_n\}_{n=1}^\infty \subset X'$, $\ell_0 \in X'$, and assume $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$ in $X'$. Then $\sup_n \|\ell_n\| < \infty$, and
>
> $$
> \|\ell_0\| \le \liminf_{n \to \infty} \|\ell_n\| .
> $$
>
> *Lax: §10.3, Thm 11 (bounded) and Exercise 6 (the norm bound)*

^thm-44-3

> [!proof]+ Proof
> *Bounded:* for each $x \in X$ the sequence $\{\ell_n(x)\}$ converges, so it is bounded: $\sup_n |\ell_n(x)| < \infty$. Since $X$ is a Banach space, the uniform boundedness principle (Theorem [[§42 Uniform Boundedness and Approximation#^thm-42-6|§42.6]]), applied to the family $\{\ell_n\} \subset \mathcal{L}(X, \mathbb{F})$, gives $\sup_n \|\ell_n\| < \infty$.
>
> *The norm bound.* The proof is almost the same as that of Theorem [[§43 Weak Convergence#^thm-43-6|§43.6]], but now the norm of $\ell_0$ is computed by its definition, without Hahn–Banach:
>
> $$
> \|\ell_0\| = \sup_{x \in X,\ \|x\| \le 1} |\ell_0(x)| , \qquad \ell_0(x) = \lim_{n \to \infty} \ell_n(x) .
> $$
>
> For $\|x\| \le 1$, $|\ell_0(x)| = \lim_n |\ell_n(x)| = \liminf_n |\ell_n(x)| \le \liminf_n \|\ell_n\|\, \|x\| \le \liminf_n \|\ell_n\|$. Take the supremum over $\|x\| \le 1$.

^pf-44-3

*Uses:* [[§42 Uniform Boundedness and Approximation#^thm-42-6|§42.6]], [[§43 Weak Convergence#^thm-43-6|§43.6]]

The remaining question is under what conditions a bounded sequence has a weak-$\ast$ convergent subsequence; it is taken up in [[§45 Weak Sequential Compactness|§45]].
