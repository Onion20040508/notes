---
type: section
subject: "[[Functional Analysis]]"
chapter: 8
section: 43
tags: [functional-analysis, math556]
---
← [[§42 Uniform Boundedness and Approximation]] · ↑ [[· 8 Weak Convergence]] · [[§44 Weak Sequential Compactness]] →

*Stage: maps — Thread: functionals. Convergence tested against $X'$ (weak) or against $X$ (weak-$\ast$); Banach–Steinhaus gives the working criteria, Hahn–Banach the uniqueness, the norm bound and Mazur's theorem.*

*Lecture 18 (Thu Nov 5). Sources: the handwritten notes of the lecture and the Otter.ai transcript. The order is the lecture's, except that the hyperplane separation theorem in normed spaces now precedes Mazur's theorem, whose proof uses it.*

## Definitions

Recall that the closed unit ball in $\mathbb{R}^n$ is compact, while the closed unit ball of an infinite-dimensional normed linear space is not (Theorem [[§20 Compactness and the Unit Ball#^thm-20-5|§20.5]]); this is one of the main differences between finite and infinite dimensions. It is always useful to extract a convergent subsequence from a bounded sequence. Since this is impossible in general, one weakens the notion of convergence instead. This is the motivation for weak convergence.

> [!definition] Definition §43.1: Weak and Strong Convergence
> Let $X$ be a normed linear space, $\{x_n\}_{n=1}^\infty$ a sequence in $X$ and $x_0 \in X$.
>
> 1. $\{x_n\}$ **converges weakly** to $x_0$ if for every $\ell \in X'$,
>
> $$
> \lim_{n \to \infty} \ell(x_n) = \ell(x_0) .
> $$
>
> We write $\mathop{\text{w-lim}}_{n \to \infty} x_n = x_0$, or $x_n \rightharpoonup x_0$ as $n \to \infty$.
> 2. $\{x_n\}$ **converges strongly** to $x_0$ if $\lim_{n \to \infty} \|x_n - x_0\| = 0$. We write $\mathop{\text{s-lim}}_{n \to \infty} x_n = x_0$, or simply $\lim_{n \to \infty} x_n = x_0$, or $x_n \to x_0$.
>
> *Lax: Ch. 10, definition at the start of the chapter*

^def-43-1

“Converges” without qualification means strongly, i.e. in norm.

> [!theorem] Proposition §43.1: Basic Properties of Weak Limits
> Let $X$ be a normed linear space.
>
> 1. If $\mathop{\text{s-lim}}_{n \to \infty} x_n = x_0$, then $\mathop{\text{w-lim}}_{n \to \infty} x_n = x_0$.
> 2. If $x_n \rightharpoonup x_0$ and $x_n \rightharpoonup z_0$, then $x_0 = z_0$: weak limits are unique.
>
> *Lax: Ch. 10, the remark after the definition (part (1))*

^prop-43-1

> [!proof]+ Proof
> (1) For every $\ell \in X'$,
>
> $$
> |\ell(x_n) - \ell(x_0)| = |\ell(x_n - x_0)| \le \|\ell\|\, \|x_n - x_0\| \to 0 \qquad (n \to \infty),
> $$
>
> so $x_n \rightharpoonup x_0$.
>
> (2) If $x_n \rightharpoonup x_0$ and $x_n \rightharpoonup z_0$, then for every $\ell \in X'$
>
> $$
> \ell(x_0 - z_0) = \ell(x_0) - \ell(z_0) = \lim_{n \to \infty} \bigl( \ell(x_n) - \ell(x_n) \bigr) = 0 .
> $$
>
> For every $x \in X$, $\|x\| = \max_{\ell \in X',\ \|\ell\| \le 1} |\ell(x)|$ (Theorem [[§36 Duality in Normed Spaces#^thm-36-2|§36.2]], a consequence of Hahn–Banach). Hence
>
> $$
> \|x_0 - z_0\| = \max_{\ell \in X',\ \|\ell\| \le 1} |\ell(x_0 - z_0)| = 0 .
> $$
>
> So $x_0 = z_0$.

^pf-43-1

*Uses:* [[§36 Duality in Normed Spaces#^thm-36-2|§36.2]]

If a sequence could converge weakly to two different limits, the notion would make no sense.

> [!theorem] Proposition §43.2: Weak and Strong Convergence Agree in Finite Dimensions
> Let $X$ be a finite-dimensional normed linear space over $\mathbb{F}$, $\{x_n\}_{n=1}^\infty \subset X$ and $x_0 \in X$. Then
>
> $$
> x_n \rightharpoonup x_0 \qquad \text{if and only if} \qquad \mathop{\text{s-lim}}_{n \to \infty} x_n = x_0 .
> $$
>
> *Source: HW10, Problem 1 · filled in*

^prop-43-2

> [!proof]+ Proof
> ($\Leftarrow$) is Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]](1), which holds in every normed linear space.
>
> ($\Rightarrow$) If $X = \{0\}$ there is nothing to prove. Otherwise let $e_1, \ldots, e_d$ be a basis of $X$. Every $x \in X$ has a unique expansion
>
> $$
> x = c_1(x)\, e_1 + \cdots + c_d(x)\, e_d ,
> $$
>
> and each coordinate $c_j : X \to \mathbb{F}$ is a linear functional: the expansion of $ax + by$ is $\sum_j \bigl( a\, c_j(x) + b\, c_j(y) \bigr) e_j$, by uniqueness. A linear functional on a finite-dimensional normed space is bounded (Proposition [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^prop-26-1|§26.1]]), so $c_j \in X'$ for $j = 1, \ldots, d$. Assume $x_n \rightharpoonup x_0$. Then $c_j(x_n) \to c_j(x_0)$ as $n \to \infty$, for each $j$. By the triangle inequality,
>
> $$
> \|x_n - x_0\| = \Bigl\| \sum_{j=1}^d \bigl( c_j(x_n) - c_j(x_0) \bigr) e_j \Bigr\| \le \sum_{j=1}^d |c_j(x_n) - c_j(x_0)|\, \|e_j\| \to 0 \qquad (n \to \infty) ,
> $$
>
> a finite sum of sequences that tend to $0$. So $x_n \to x_0$ in the norm.

^pf-43-2

*Uses:* [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]], [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^prop-26-1|§26.1]]

> [!remark]- Connections
> - Linear functionals on a finite-dimensional normed space are bounded: [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^prop-26-1|Prop. §26.1]]; all norms there are equivalent: [[All Norms on a Finite-Dimensional Space Are Equivalent]].
> - In infinite dimensions the two notions differ: [[§43 Weak and Weak-Star Convergence#^ex-43-1|Ex. §43.1]].

In a finite-dimensional space, testing with the $d$ coordinate functionals already controls the norm. In infinite dimensions no finite set of functionals does, and weak convergence is a new notion; the examples of the next subsection show sequences that converge weakly and not strongly.

## Examples

> [!example] Example §43.1: Weak but Not Strong Convergence in $\ell^2$
> In $\ell^2 = \{ a = (a_1, a_2, \ldots) : \sum_{j=1}^\infty |a_j|^2 < \infty \}$ let $e_n = (0, \ldots, 0, 1, 0, \ldots)$, with $1$ in the $n$-th place; $\|e_n\|_{\ell^2} = 1$. Claim: $e_n \rightharpoonup 0$ in $\ell^2$, but $\{e_n\}$ does not converge strongly.
>
> Indeed, $(\ell^2)' = \ell^2$: every $\ell \in (\ell^2)'$ is $\ell(x) = (x, a)$ for some $a = (a_1, a_2, \ldots) \in \ell^2$ ([[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|Riesz representation]], Theorem [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|§26.5]](2); see Example [[§31 Dual Spaces#^ex-31-1|§31.1]]). Then $(e_n, a) = \overline{a_n}$, and $\sum_n |a_n|^2 < \infty$ forces $a_n \to 0$ as $n \to \infty$ (the terms of a convergent series tend to $0$). So $\ell(e_n) \to 0 = \ell(0)$. If $\{e_n\}$ converged strongly to some $x$, then by Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]] it would also converge weakly to $x$, so $x = 0$ by uniqueness; but $\|e_n - 0\| = 1$ for all $n$.
>
> *Lax: Ch. 10, Example 1 (left as an exercise there)*

^ex-43-1

The same holds in any Hilbert space, by an abstract argument.

> [!theorem] Proposition §43.3: Orthonormal Sequences Converge Weakly to $0$
> Let $H$ be a Hilbert space and $\{e_n\}_{n=1}^\infty$ an orthonormal sequence in $H$ (not necessarily a basis). Then $e_n \rightharpoonup 0$ as $n \to \infty$.
>
> *Lax: Ch. 10, Example 2*

^prop-43-3

> [!proof]+ Proof
> By Bessel's inequality (Theorem [[§27 Orthonormal Sets and Bases#^thm-27-5|§27.5]]), for every $x \in H$
>
> $$
> \sum_{n=1}^\infty |(x, e_n)|^2 \le \|x\|^2 < \infty ,
> $$
>
> so $(x, e_n) \to 0$ as $n \to \infty$ for every $x \in H$. Since $H' = H$ (every $\ell \in H'$ is $\ell(y) = (y, x)$ for some $x \in H$, by Theorem [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|§26.5]](2), and $(e_n, x) = \overline{(x, e_n)}$), $\ell(e_n) \to 0$ for every $\ell \in H'$, i.e. $e_n \rightharpoonup 0$.

^pf-43-3

*Uses:* [[§27 Orthonormal Sets and Bases#^thm-27-5|§27.5]], [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^thm-26-5|§26.5]]

> [!example] Example §43.2: $\sin(mx) \rightharpoonup 0$ in $L^2[0, 2\pi]$
> In $L^2([0, 2\pi])$ the functions $f_m(x) = \frac{1}{\sqrt\pi} \sin(mx)$, $m = 1, 2, \ldots$, form an orthonormal set.
> (For $m, k \ge 1$, $\int_0^{2\pi} \sin(mx) \sin(kx)\, dx = \frac12 \int_0^{2\pi} \bigl( \cos((m-k)x) - \cos((m+k)x) \bigr) dx$, which is $0$ for $m \neq k$ and $\pi$ for $m = k$.) By Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-3|§43.3]], for every $g \in L^2([0, 2\pi])$
>
> $$
> \lim_{m \to \infty} \int_0^{2\pi} \sin(mx)\, g(x)\, dx = 0 ,
> $$
>
> i.e. $\sin(mx) \rightharpoonup 0$ in $L^2([0, 2\pi])$; the factor $\frac{1}{\sqrt\pi}$ does not matter for convergence to $0$. (Whether or not $g$ is conjugated in the integral makes no difference, since $g$ runs over all of $L^2$ exactly when $\bar g$ does.) The functions oscillate faster and faster without settling down, and $\|\sin(mx)\|_{L^2} = \sqrt\pi$ for every $m$, so there is no strong convergence; but against any fixed $g$ the positive and negative parts cancel more and more.

^ex-43-2

![[m556-43-1.svg]]

*The graph of $\sin(mx)$ for large $m$: it oscillates between $-1$ and $1$ faster and faster without settling down.*

![[m556-43-2.svg]]

Why $\sin(mx) \rightharpoonup 0$: the product $g(x) \sin(mx)$ for the test function $g(x) = \frac{x}{2\pi}$ (dashed: $\pm g$), with the positive part blue and the negative part red. As $m$ grows, each blue lobe is followed by a red lobe of almost the same area, and the integral, here exactly $-\frac1m$, tends to $0$; meanwhile $\|\sin(mx)\|_{L^2} = \sqrt\pi$ for every $m$.

![[m556-43-a1.gif|440]]

*(Not from lecture; animation added, vault only.)* The same test function $g(x) = \frac{x}{2\pi}$ against $\sin(mx)$ for $m = 1, 2, \ldots, 30$. Left: $g(x) \sin(mx)$ with its positive part blue and negative part red; right: the integral $\int_0^{2\pi} g(x) \sin(mx)\, dx = -\frac1m$, one dot per $m$. The oscillations do not shrink, but their net area does.

> [!theorem] Proposition §43.4: Weak Convergence in $C[a,b]$ Implies Pointwise Convergence
> Let $x_n, x \in C[a,b]$ for $n \in \mathbb{N}$, with the maximum norm, and assume $x_n \rightharpoonup x$ in $C[a,b]$. Then
>
> $$
> \lim_{n \to \infty} x_n(t) = x(t) \qquad \text{for every } t \in [a,b] .
> $$
>
> *Source: HW10, Problem 3 · filled in*

^prop-43-4

> [!proof]+ Proof
> Fix $t \in [a,b]$ and let $\delta_t : C[a,b] \to \mathbb{F}$, $\delta_t(y) = y(t)$, be the evaluation at $t$. It is linear, since $(c_1 y_1 + c_2 y_2)(t) = c_1 y_1(t) + c_2 y_2(t)$, and bounded, since
>
> $$
> |\delta_t(y)| = |y(t)| \le \max_{s \in [a,b]} |y(s)| = \|y\| \qquad \text{for all } y \in C[a,b] .
> $$
>
> So $\delta_t \in (C[a,b])'$, with $\|\delta_t\| \le 1$. By the definition of weak convergence (Definition [[§43 Weak and Weak-Star Convergence#^def-43-1|§43.1]]), applied to $\ell = \delta_t$, $x_n(t) = \delta_t(x_n) \to \delta_t(x) = x(t)$.

^pf-43-4

*Uses:* [[§43 Weak and Weak-Star Convergence#^def-43-1|Def. §43.1]]

Strong convergence in $C[a,b]$ is uniform convergence. Weak convergence lies between uniform and pointwise convergence: it implies pointwise convergence, with the evaluations $\delta_t$ as test functionals. The proposition can be used to show that a sequence has no weak limit.

> [!example] Example §43.3: The Powers $t^n$ Have No Weak Limit in $C[0,1]$
> Let $x_n(t) = t^n$ in $C[0,1]$. Then $\|x_n\| = 1$ for all $n$, and
>
> $$
> \lim_{n \to \infty} x_n(t) = \begin{cases} 0, & 0 \le t < 1, \\ 1, & t = 1 . \end{cases}
> $$
>
> If $x_n \rightharpoonup x$ for some $x \in C[0,1]$, then by Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-4|§43.4]] $x(t) = 0$ for $t < 1$ and $x(1) = 1$, which is not a continuous function. So $\{x_n\}$ does not converge weakly in $C[0,1]$. The same argument applies to every subsequence $\{t^{n_k}\}$, which has the same pointwise limit: the bounded sequence $\{t^n\}$ has no weakly convergent subsequence in $C[0,1]$.
>
> *Source: not from lecture · filled in*

^ex-43-3

> [!remark]- Connections
> - A bounded sequence without a weakly convergent subsequence: by [[Eberlein's Theorem]] this shows again that $C[0,1]$ is not reflexive, [[§37 Separable Duals and Reflexive Spaces#^ex-37-5|Ex. §37.5]].

## Criteria and the Norm of a Weak Limit

> [!theorem] Theorem §43.5: Criterion for Weak Convergence
> Let $X$ be a normed linear space, $\{x_n\}_{n=1}^\infty \subset X$ and $x_0 \in X$. Then $x_n \rightharpoonup x_0$ in $X$ if and only if
>
> 1. $\sup_n \|x_n\| < \infty$, and
> 2. $\lim_{n \to \infty} \ell(x_n) = \ell(x_0)$ for all $\ell \in D$, where $D$ is a dense subset of $X'$.
>
> *Lax: §10.1, Thm 1 (the direction $\Leftarrow$, Exercise 3) and Thm 4$'$ (weakly convergent sequences are bounded)*

^thm-43-5

> [!proof]+ Proof
> This is Banach–Steinhaus (Theorem [[§42 Uniform Boundedness and Approximation#^thm-42-7|§42.7]]). Think of $x_n$ not as an element of $X$ but as an element of the dual of $X'$: $x_n \in (X')' = \mathcal{L}(X', \mathbb{F})$, via $x_n(\ell) = \langle x_n, \ell \rangle = \ell(x_n)$. So $\{x_n\}$ is a sequence of bounded linear maps from $X'$ to $\mathbb{F}$, and
> $X'$ is a Banach space even if $X$ is not (Corollary [[§31 Dual Spaces#^cor-31-1|§31.1]]), while $\mathbb{F}$ is a normed space. The norm of $x_n$ as an element of $(X')'$ is $\|x_n\|$ (Proposition [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]]), and $x_0$ is the candidate limit map $A \in \mathcal{L}(X', \mathbb{F})$. Weak convergence says: for all $\ell \in X'$, $\ell(x_n) = \langle x_n, \ell \rangle \to \langle x_0, \ell \rangle$, i.e. the maps $x_n$ converge pointwise on $X'$ to $x_0$. Banach–Steinhaus says this happens if and only if (1) $\sup_n \|x_n\| < \infty$ and (2) the convergence holds for all $\ell$ in a dense subset $D \subset X'$.

^pf-43-5

*Uses:* [[§42 Uniform Boundedness and Approximation#^thm-42-7|§42.7]], [[§31 Dual Spaces#^cor-31-1|§31.1]], [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]]

> [!theorem] Theorem §43.6: The Norm of a Weak Limit
> Let $X$ be a normed linear space, $\{x_n\}_{n=1}^\infty \subset X$, $x_0 \in X$, and $x_n \rightharpoonup x_0$ in $X$. Then $\{x_n\}$ is a bounded sequence, and
>
> $$
> \|x_0\| \le \liminf_{n \to \infty} \|x_n\| .
> $$
>
> *Lax: §10.1, Thms 4$'$ and 5*

^thm-43-6

> [!proof]+ Proof
> *Bounded:* this is part (1) of Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-5|§43.5]], i.e. the uniform boundedness principle applied to the $x_n \in \mathcal{L}(X', \mathbb{F})$, which are pointwise bounded because each $\{\ell(x_n)\}$ converges. Just as every convergent sequence is bounded, every weakly convergent sequence is bounded.
>
> *The norm bound.* Since $x_n \rightharpoonup x_0$, for every $\ell \in X'$ we have $\ell(x_0) = \lim_n \ell(x_n)$, hence $|\ell(x_0)| = \lim_n |\ell(x_n)|$. Also $|\ell(x_n)| \le \|\ell\|\, \|x_n\|$. Take the $\liminf$ on both sides: the left side has a limit, equal to $|\ell(x_0)|$; the right side may not have a limit, but the $\liminf$ always makes sense. So
>
> $$
> |\ell(x_0)| = \lim_{n \to \infty} |\ell(x_n)| = \liminf_{n \to \infty} |\ell(x_n)| \le \|\ell\| \liminf_{n \to \infty} \|x_n\| .
> $$
>
> Now take the supremum over all $\ell \in X'$ with $\|\ell\| \le 1$: by Theorem [[§36 Duality in Normed Spaces#^thm-36-2|§36.2]] the left side becomes $\|x_0\|$, so
>
> $$
> \|x_0\| = \sup_{\ell \in X',\ \|\ell\| \le 1} |\ell(x_0)| \le \liminf_{n \to \infty} \|x_n\| .
> $$

^pf-43-6

*Uses:* [[§43 Weak and Weak-Star Convergence#^thm-43-5|§43.5]], [[§36 Duality in Normed Spaces#^thm-36-2|§36.2]]

In Example [[§43 Weak and Weak-Star Convergence#^ex-43-1|§43.1]], $\|e_n\| = 1$ for all $n$ while the weak limit $0$ has norm $0$: the inequality can be strict. Norm can be lost in a weak limit, but not gained.

> [!theorem] Proposition §43.7: Weak Convergence and Convergence of the Norms in a Hilbert Space
> Let $H$ be a Hilbert space, $\{x_n\}_{n=1}^\infty \subset H$ and $x_0 \in H$. Then $x_n \to x_0$ strongly if and only if
>
> $$
> \|x_n\| \to \|x_0\| \qquad \text{and} \qquad x_n \rightharpoonup x_0 \quad \text{in } H .
> $$
>
> *Source: HW10, Problem 5 · filled in*

^prop-43-7

> [!proof]+ Proof
> ($\Rightarrow$) Assume $\|x_n - x_0\| \to 0$. Then $x_n \rightharpoonup x_0$ by Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]](1), and by the reverse triangle inequality $\bigl| \|x_n\| - \|x_0\| \bigr| \le \|x_n - x_0\| \to 0$.
>
> ($\Leftarrow$) Assume $\|x_n\| \to \|x_0\|$ and $x_n \rightharpoonup x_0$. Expanding the square of the norm with the inner product,
>
> $$
> \|x_n - x_0\|^2 = (x_n - x_0, x_n - x_0) = \|x_n\|^2 - (x_n, x_0) - (x_0, x_n) + \|x_0\|^2 = \|x_n\|^2 - 2 \operatorname{Re} (x_n, x_0) + \|x_0\|^2 ,
> $$
>
> because $(x_0, x_n) = \overline{(x_n, x_0)}$. The map $\ell(x) = (x, x_0)$ is linear, since the inner product is linear in its first slot, and bounded, since $|(x, x_0)| \le \|x_0\|\, \|x\|$ by Cauchy–Schwarz (Theorem [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]). So $\ell \in H'$, and weak convergence gives
>
> $$
> (x_n, x_0) = \ell(x_n) \to \ell(x_0) = (x_0, x_0) = \|x_0\|^2 .
> $$
>
> Together with $\|x_n\|^2 \to \|x_0\|^2$,
>
> $$
> \|x_n - x_0\|^2 \to \|x_0\|^2 - 2 \|x_0\|^2 + \|x_0\|^2 = 0 .
> $$

^pf-43-7

*Uses:* [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]], [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]

> [!remark]- Connections
> - The functional $x \mapsto (x, x_0)$: [[Riesz Representation Theorem (Hilbert spaces)]].
> - The norm of a weak limit in general: [[§43 Weak and Weak-Star Convergence#^thm-43-6|Thm. §43.6]].

So in a Hilbert space the only thing that separates weak from strong convergence is a loss of norm in the limit: by Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-6|§43.6]], $\|x_0\| \le \liminf_n \|x_n\|$ always, and the convergence is strong exactly when no norm is lost, $\|x_n\| \to \|x_0\|$. For $e_n \rightharpoonup 0$ in $\ell^2$ the norms are $1$ and the norm of the limit is $0$. The proof does not use the completeness of $H$; it holds in every inner product space.

## Mazur's Theorem

The norm bound says how large the weak limit can be; Mazur's theorem says where it is. Its proof uses the hyperplane separation theorem of Chapter 2, in a form adapted to normed spaces, which comes first.

> [!theorem] Theorem §43.8: Hyperplane Separation in a Normed Space
> Let $X$ be a normed linear space over $\mathbb{R}$, $K$ a closed convex set in $X$, and $x_0 \notin K$. Then there exist $a \in \mathbb{R}$ and $\ell \in X'$ such that
>
> $$
> \ell(x_0) > a > \ell(x) \qquad \text{for all } x \in K .
> $$
>
> *Lax: §8.4, in the proof of Thm 17 (a ball about $x_0$ is separated from $K$ by the extended hyperplane separation theorem, Ch. 3 Thm 6)*

^thm-43-8

> [!proof]+ Proof
> (The proof was left to the class and then set as HW10, Problem 4; it is filled in here.) If $K = \varnothing$, take $\ell = 0$ and $a = -1$. Otherwise let $d = \inf_{y \in K} \|x_0 - y\|$; then $d > 0$, since otherwise there are $y_k \in K$ with $y_k \to x_0$, and $K$ closed would give $x_0 \in K$. Fix $0 < \varepsilon < d$ and let
>
> $$
> K_\varepsilon = \{ x \in X : \text{there is } y \in K \text{ with } \|x - y\| < \varepsilon \} .
> $$
>
> *$K_\varepsilon$ is convex.* If $x_1, x_2 \in K_\varepsilon$ with $\|x_i - y_i\| < \varepsilon$, $y_i \in K$, and $0 \le t \le 1$, then $y = t y_1 + (1-t) y_2 \in K$ and $\|t x_1 + (1-t) x_2 - y\| \le t\|x_1 - y_1\| + (1-t)\|x_2 - y_2\| < \varepsilon$.
>
> *Every point of $K_\varepsilon$ is interior.* If $\|x - y\| < \varepsilon$ with $y \in K$, put $\rho = \varepsilon - \|x - y\| > 0$; then $B(x, \rho) \subset K_\varepsilon$ by the triangle inequality, so $x$ is a metric interior point, hence an interior point (Proposition [[§11 Normed Linear Spaces#^prop-11-9|§11.9]]).
>
> *$x_0 \notin K_\varepsilon$,* since every point of $K_\varepsilon$ is within $\varepsilon < d$ of $K$.
>
> By Theorem [[§8 The Hyperplane Separation Theorem#^thm-8-1|§8.1]] there are a linear $\ell : X \to \mathbb{R}$ and $c_0$ with $\ell(x_0) = c_0$ and $\ell(x) < c_0$ for all $x \in K_\varepsilon$. Fix $y_1 \in K$. For $\|u\| < 1$, $y_1 + \varepsilon u \in K_\varepsilon$, so $\ell(y_1) + \varepsilon\, \ell(u) < c_0$, i.e. $\ell(u) < (c_0 - \ell(y_1))/\varepsilon =: C$ for all $\|u\| < 1$; applied to $-u$ as well, $|\ell(u)| \le C$ on the open unit ball, so $\ell$ is bounded, $\ell \in X'$. And $\ell \neq 0$, since $\ell(x_0) = c_0 > \ell(y_1)$. Now for $y \in K$ and $\|u\| < 1$, $y + \varepsilon u \in K_\varepsilon$, so $\ell(y) + \varepsilon\, \ell(u) < c_0$; taking the supremum over $\|u\| < 1$, $\ell(y) + \varepsilon \|\ell\| \le c_0$. Thus
>
> $$
> \ell(y) \le c_0 - \varepsilon \|\ell\| < c_0 - \tfrac{\varepsilon}{2} \|\ell\| =: a < c_0 = \ell(x_0) \qquad \text{for all } y \in K .
> $$

^pf-43-8

*Uses:* [[§11 Normed Linear Spaces#^prop-11-9|§11.9]], [[§8 The Hyperplane Separation Theorem#^thm-8-1|§8.1]]

It is important that $\ell$ is *bounded*, and that $K$ is *closed* and convex. The version proved in Chapter 2 (Theorem [[§8 The Hyperplane Separation Theorem#^thm-8-1|§8.1]]) was for a linear space without a norm, for a convex set $K$ consisting of interior points (“open”) with $y_0 \notin K$; it produced a linear functional, not necessarily bounded. The idea of the proof: since $K$ is closed and $x_0 \notin K$, the distance from $x_0$ to $K$ is positive, so $K$ can be made slightly bigger, to the set $K_\varepsilon$ of the proof, without reaching $x_0$. Every point of $K_\varepsilon$ is an interior point, $K_\varepsilon$ is convex, and Theorem [[§8 The Hyperplane Separation Theorem#^thm-8-1|§8.1]] applies; or redo its proof from scratch.

![[m556-43-3.svg]]

*The closed convex set $K$ (blue), its enlargement $K_\varepsilon$ (dashed red), which still misses $x_0$, and a separating hyperplane $\{\ell = a\}$ with $x_0$ strictly on one side and $K$ strictly on the other.*

> [!theorem] Corollary §43.9: Hyperplane Separation over $\mathbb{C}$
> Let $X$ be a normed linear space over $\mathbb{C}$, $K$ a closed convex set in $X$, and $x_0 \notin K$. Then there exist $a \in \mathbb{R}$ and $\ell \in X'$ such that
>
> $$
> \operatorname{Re} \ell(x_0) > a > \operatorname{Re} \ell(x) \qquad \text{for all } x \in K .
> $$
>
> *Source: posed in Lecture 20 · HW11, Problem 7 · filled in*

^cor-43-9

> [!proof]+ Proof
> Regard $X$ as a real normed space $X_{\mathbb{R}}$ (the same vectors and norm, with scalars restricted to $\mathbb{R}$). $K$ is still closed (the norm is the same) and convex (convexity only uses real coefficients $t \in [0,1]$), and $x_0 \notin K$. Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-8|§43.8]] gives $a \in \mathbb{R}$ and a real-linear bounded $\ell_r : X \to \mathbb{R}$ with $\ell_r(x_0) > a > \ell_r(x)$ for all $x \in K$. Define, as in the complex Hahn–Banach theorem (Theorem [[§9 The Complex Hahn–Banach Theorem#^thm-9-2|§9.2]]),
>
> $$
> \ell(x) = \ell_r(x) - i\, \ell_r(ix) .
> $$
>
> *$\ell$ is complex-linear.* It is additive and real-homogeneous because $\ell_r$ is, and $\ell(ix) = \ell_r(ix) - i\,\ell_r(-x) = \ell_r(ix) + i\,\ell_r(x) = i\bigl( \ell_r(x) - i\,\ell_r(ix) \bigr) = i\,\ell(x)$; together, $\ell((s + it)x) = s\,\ell(x) + t\,\ell(ix) = (s + it)\,\ell(x)$.
>
> *$\operatorname{Re} \ell = \ell_r$,* by construction.
>
> *$\ell$ is bounded.* Given $x$, write $\ell(x) = |\ell(x)|\, e^{i\varphi}$ and put $c = e^{-i\varphi}$. Then $\ell(cx) = |\ell(x)|$ is real, so $|\ell(x)| = \operatorname{Re} \ell(cx) = \ell_r(cx) \le \|\ell_r\|\, \|cx\| = \|\ell_r\|\, \|x\|$. Hence $\ell \in X'$.
>
> Finally $\operatorname{Re} \ell(x_0) = \ell_r(x_0) > a > \ell_r(x) = \operatorname{Re} \ell(x)$ for $x \in K$.

^pf-43-9

*Uses:* [[§43 Weak and Weak-Star Convergence#^thm-43-8|§43.8]], [[§9 The Complex Hahn–Banach Theorem#^thm-9-2|§9.2]]

Mazur's theorem below holds for real and complex scalars; for $\mathbb{F} = \mathbb{C}$ its proof uses this corollary in place of Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-8|§43.8]].

Mazur's theorem is about the closed convex hull of a sequence. Convex sets and the convex hull (Definitions [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-3|§3.3]] and [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-4|§3.4]]) are defined for real linear spaces. They use only real coefficients $a \in [0, 1]$, so they apply verbatim to a complex linear space regarded as a real one, and Proposition [[§3 Linear Maps, Convexity, and Linear Functionals#^prop-3-2|§3.2]] holds there unchanged. In this sense they are used below for $X$ over $\mathbb{F} = \mathbb{R}$ or $\mathbb{C}$.

> [!definition] Definition §43.2: Convex Combination
> Let $X$ be a linear space over $\mathbb{F}$ and $s_1, \ldots, s_j \in X$. A **convex combination** of $s_1, \ldots, s_j$ is a vector
>
> $$
> \sum_{k=1}^j \lambda_k s_k \qquad \text{with } \lambda_k \ge 0 \text{ for } k = 1, \ldots, j \text{ and } \sum_{k=1}^j \lambda_k = 1 .
> $$
>
> *Source: not from lecture*

^def-43-2

> [!theorem] Lemma §43.10: The Convex Hull Consists of the Finite Convex Combinations
> Let $X$ be a linear space over $\mathbb{F}$.
>
> 1. A convex set $K \subset X$ contains every convex combination of finitely many points of $K$.
> 2. For $S \subset X$, the convex hull of $S$ is the set of all convex combinations of finitely many points of $S$.
>
> *Source: not from lecture · filled in*

^lem-43-10

> [!proof]+ Proof
> (1) We show by induction on $j \ge 1$: every convex combination (Definition [[§43 Weak and Weak-Star Convergence#^def-43-2|§43.2]]) of $j$ points of $K$ lies in $K$. For $j = 1$ the only coefficient is $\lambda_1 = 1$, and the combination is the point $s_1 \in K$. Assume the claim for $j$, and let $z = \sum_{k=1}^{j+1} \lambda_k s_k$ with $s_k \in K$, $\lambda_k \ge 0$ and $\sum_{k=1}^{j+1} \lambda_k = 1$. If $\lambda_{j+1} = 1$, then $\lambda_1 = \cdots = \lambda_j = 0$ and $z = s_{j+1} \in K$. Otherwise $\mu = \sum_{k=1}^j \lambda_k = 1 - \lambda_{j+1}$ satisfies $0 < \mu \le 1$, and
>
> $$
> z = \mu\, w + (1 - \mu)\, s_{j+1} , \qquad w = \sum_{k=1}^j \frac{\lambda_k}{\mu}\, s_k .
> $$
>
> The coefficients $\lambda_k/\mu$ are $\ge 0$ and sum to $1$, so $w$ is a convex combination of $j$ points of $K$, and $w \in K$ by the induction hypothesis. Since $w, s_{j+1} \in K$ and $\mu \in [0, 1]$, Definition [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-3|§3.3]] gives $z \in K$.
>
> (2) Let $C$ be the convex hull of $S$ (Definition [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-4|§3.4]]) and $\Sigma$ the set of all convex combinations of finitely many points of $S$.
>
> *$\Sigma \subset C$.* $C$ is convex and contains $S$ (Proposition [[§3 Linear Maps, Convexity, and Linear Functionals#^prop-3-2|§3.2]]), so by (1), applied to $K = C$, it contains every convex combination of finitely many points of $S$.
>
> *$C \subset \Sigma$.* Every $s \in S$ is the convex combination $1 \cdot s$, so $S \subset \Sigma$. $\Sigma$ is convex: let $z = \sum_{k=1}^j \lambda_k s_k$ and $w = \sum_{m=1}^i \mu_m t_m$ be in $\Sigma$, with $s_k, t_m \in S$, and let $a \in [0, 1]$. Then
>
> $$
> a z + (1 - a) w = \sum_{k=1}^j a \lambda_k\, s_k + \sum_{m=1}^i (1 - a) \mu_m\, t_m ,
> $$
>
> whose $j + i$ coefficients are $\ge 0$ and sum to $a \cdot 1 + (1 - a) \cdot 1 = 1$; so $a z + (1 - a) w \in \Sigma$. By Proposition [[§3 Linear Maps, Convexity, and Linear Functionals#^prop-3-2|§3.2]], $C$ is the intersection of all convex sets containing $S$, and $\Sigma$ is one of them; so $C \subset \Sigma$.

^pf-43-10

*Uses:* [[§43 Weak and Weak-Star Convergence#^def-43-2|Def. §43.2]], [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-3|Def. §3.3]], [[§3 Linear Maps, Convexity, and Linear Functionals#^def-3-4|Def. §3.4]], [[§3 Linear Maps, Convexity, and Linear Functionals#^prop-3-2|§3.2]]

> [!definition] Definition §43.3: Closed Convex Hull
> Let $X$ be a normed linear space over $\mathbb{F}$ and $S \subset X$. The **closed convex hull** of $S$ is the closure (Definition [[§11 Normed Linear Spaces#^def-11-7|§11.7]]) of the convex hull of $S$.
>
> *Source: not from lecture*

^def-43-3

> [!theorem] Lemma §43.11: The Closed Convex Hull is the Smallest Closed Convex Set Containing $S$
> Let $X$ be a normed linear space over $\mathbb{F}$, $S \subset X$, and $K$ the closed convex hull of $S$.
>
> 1. $K$ is closed and convex, $S \subset K$, and $K \subset T$ for every closed convex set $T \subset X$ with $S \subset T$.
> 2. A point $x \in X$ lies in $K$ if and only if for every $\varepsilon > 0$ there is a convex combination $c$ of finitely many points of $S$ with $\|x - c\| < \varepsilon$.
>
> *Source: not from lecture · filled in*

^lem-43-11

> [!proof]+ Proof
> Let $C$ be the convex hull of $S$, so $K = \overline{C}$ (Definition [[§43 Weak and Weak-Star Convergence#^def-43-3|§43.3]]).
>
> (1) *Closed, and contains $S$.* $S \subset C$ by Proposition [[§3 Linear Maps, Convexity, and Linear Functionals#^prop-3-2|§3.2]], and $C \subset \overline{C}$ with $\overline{C}$ closed by Proposition [[§11 Normed Linear Spaces#^prop-11-7|§11.7]](a).
>
> *Convex.* Let $z, w \in K$ and $a \in [0, 1]$. By Definition [[§11 Normed Linear Spaces#^def-11-7|§11.7]] there are $z_k, w_k \in C$ with $z_k \to z$ and $w_k \to w$. $C$ is convex (Proposition [[§3 Linear Maps, Convexity, and Linear Functionals#^prop-3-2|§3.2]]), so $a z_k + (1 - a) w_k \in C$, and
>
> $$
> \bigl\| \bigl( a z_k + (1 - a) w_k \bigr) - \bigl( a z + (1 - a) w \bigr) \bigr\| \le a\, \|z_k - z\| + (1 - a)\, \|w_k - w\| \to 0 \qquad (k \to \infty) .
> $$
>
> So $a z + (1 - a) w$ is the limit of a sequence in $C$, and lies in $K$ by Definition [[§11 Normed Linear Spaces#^def-11-7|§11.7]].
>
> *Smallest.* Let $T$ be closed and convex with $S \subset T$. By Proposition [[§3 Linear Maps, Convexity, and Linear Functionals#^prop-3-2|§3.2]], $C$ is the intersection of all convex sets containing $S$, so $C \subset T$. By Proposition [[§11 Normed Linear Spaces#^prop-11-7|§11.7]](c), $K = \overline{C} \subset T$.
>
> (2) By Lemma [[§43 Weak and Weak-Star Convergence#^lem-43-10|§43.10]](2), $C$ is the set of convex combinations of finitely many points of $S$. If $x \in K$, then $x = \lim_k c_k$ with $c_k \in C$ (Definition [[§11 Normed Linear Spaces#^def-11-7|§11.7]]), so for every $\varepsilon > 0$ some $c_k$ has $\|x - c_k\| < \varepsilon$. Conversely, if the condition holds, choose for each $k \in \mathbb{N}$ some $c_k \in C$ with $\|x - c_k\| < \frac1k$. Then $c_k \to x$, and $x \in \overline{C} = K$ by Definition [[§11 Normed Linear Spaces#^def-11-7|§11.7]].

^pf-43-11

*Uses:* [[§43 Weak and Weak-Star Convergence#^def-43-3|Def. §43.3]], [[§3 Linear Maps, Convexity, and Linear Functionals#^prop-3-2|§3.2]], [[§11 Normed Linear Spaces#^prop-11-7|§11.7]], [[§11 Normed Linear Spaces#^def-11-7|Def. §11.7]], [[§43 Weak and Weak-Star Convergence#^lem-43-10|§43.10]]

> [!theorem] Theorem §43.12: Mazur's Theorem
> Let $X$ be a normed linear space, $\{x_n\}_{n=1}^\infty \subset X$, $x_0 \in X$, and $x_n \rightharpoonup x_0$ in $X$. Then $x_0$ belongs to the closed convex hull of $\{x_n\}_{n=1}^\infty$. That is, for every $\varepsilon > 0$ there are finitely many terms $x_1, \ldots, x_j$ of the sequence and $\lambda_k \ge 0$, $k = 1, \ldots, j$, with $\sum_{k=1}^j \lambda_k = 1$, such that
>
> $$
> \Bigl\| x_0 - \sum_{k=1}^j \lambda_k x_k \Bigr\| < \varepsilon .
> $$
>
> *Lax: §10.1, Thm 6 (for a closed convex $K$ containing the $x_n$; proved with support functions, §8.4 Thm 17)*

^thm-43-12

> [!proof]+ Proof of Mazur's theorem
> Let $K$ be the closed convex hull of $\{x_n\}$ (Definition [[§43 Weak and Weak-Star Convergence#^def-43-3|§43.3]]). By Lemma [[§43 Weak and Weak-Star Convergence#^lem-43-11|§43.11]](1), $K$ is closed and convex and contains every $x_n$. Assume, to reach a contradiction, that $x_0 \notin K$. If $\mathbb{F} = \mathbb{R}$, the hyperplane separation theorem (Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-8|§43.8]]) gives $\ell \in X'$ and $a \in \mathbb{R}$ with $\ell(x_0) > a > \ell(x)$ for all $x \in K$; if $\mathbb{F} = \mathbb{C}$, Corollary [[§43 Weak and Weak-Star Convergence#^cor-43-9|§43.9]] gives the same with $\operatorname{Re} \ell$ in place of $\ell$. Since $\operatorname{Re} \ell = \ell$ when $\mathbb{F} = \mathbb{R}$, in both cases
>
> $$
> \operatorname{Re} \ell(x_0) > a \qquad \text{and} \qquad \operatorname{Re} \ell(x_n) < a \quad \text{for all } n ,
> $$
>
> since every $x_n \in K$. But $x_n \rightharpoonup x_0$ gives $\ell(x_n) \to \ell(x_0)$ (Definition [[§43 Weak and Weak-Star Convergence#^def-43-1|§43.1]]), hence $\operatorname{Re} \ell(x_n) \to \operatorname{Re} \ell(x_0)$, because $|\operatorname{Re} z - \operatorname{Re} w| \le |z - w|$ for complex numbers $z, w$. A sequence of real numbers all strictly less than $a$ cannot converge to a number strictly bigger than $a$: the limit would satisfy $\operatorname{Re} \ell(x_0) \le a$. This is a contradiction, so $x_0 \in K$.
>
> *The second formulation.* By Lemma [[§43 Weak and Weak-Star Convergence#^lem-43-11|§43.11]](2), $x_0 \in K$ means: for every $\varepsilon > 0$ there is a convex combination $\sum_{i=1}^m \mu_i x_{n_i}$ of finitely many terms of the sequence with $\bigl\| x_0 - \sum_{i=1}^m \mu_i x_{n_i} \bigr\| < \varepsilon$. Put $j = \max_i n_i$ and, for $k = 1, \ldots, j$, let $\lambda_k$ be the sum of the $\mu_i$ with $n_i = k$ ($\lambda_k = 0$ if there is none). Then $\lambda_k \ge 0$, $\sum_{k=1}^j \lambda_k = \sum_{i=1}^m \mu_i = 1$ and $\sum_{k=1}^j \lambda_k x_k = \sum_{i=1}^m \mu_i x_{n_i}$, which is the form in the statement.

^pf-43-12

*Uses:* [[§43 Weak and Weak-Star Convergence#^def-43-3|Def. §43.3]], [[§43 Weak and Weak-Star Convergence#^lem-43-11|§43.11]], [[§43 Weak and Weak-Star Convergence#^thm-43-8|§43.8]], [[§43 Weak and Weak-Star Convergence#^cor-43-9|§43.9]], [[§43 Weak and Weak-Star Convergence#^def-43-1|Def. §43.1]]

In other words, the weak limit can be approximated in norm by convex combinations of the terms of the sequence.
(By Lemma [[§43 Weak and Weak-Star Convergence#^lem-43-10|§43.10]](2) the convex hull of $\{x_n\}$ consists of the finite convex combinations of the $x_n$; part (1) of that lemma, proved by induction on the number of terms, says that a convex set contains every finite convex combination of its points. By Lemma [[§43 Weak and Weak-Star Convergence#^lem-43-11|§43.11]](2), $x_0$ lies in the closed convex hull exactly when every ball about $x_0$ contains such a combination.)

![[m556-43-4.svg]]

Mazur's theorem for $e_n \rightharpoonup 0$ in $\ell^2$ (Example [[§43 Weak and Weak-Star Convergence#^ex-43-1|§43.1]]): no $e_n$ comes near $0$, since $\|e_n\| = 1$, but the convex combinations $\frac1N (e_1 + \cdots + e_N)$, with $N$ entries $\frac1N$, have norm $\bigl( N \cdot \frac{1}{N^2} \bigr)^{1/2} = \frac{1}{\sqrt N} \to 0$. Spreading the mass over many orthogonal directions is what the weak limit sees; it also shows the strict inequality $\|0\| < \liminf \|e_n\| = 1$ of Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-6|§43.6]].

## $\sin(mx)$ in $L^p$

> [!example] Example §43.4: $\sin(mx) \rightharpoonup 0$ in $L^p[0, 2\pi]$ for $1 < p < \infty$
> We know $\sin(mx) \rightharpoonup 0$ in $L^2([0, 2\pi])$ (Example [[§43 Weak and Weak-Star Convergence#^ex-43-2|§43.2]]). Since $|\sin(mx)| \le 1$, also $\sin(mx) \in L^p([0, 2\pi])$ for $1 \le p < \infty$. In fact $\sin(mx) \rightharpoonup 0$ in $L^p([0, 2\pi])$ for every $1 < p < \infty$. (The case $p = 1$ needs a different argument and is Example [[§43 Weak and Weak-Star Convergence#^ex-43-5|§43.5]].)
>
> Recall $(L^p)' = L^{p'}$ with $\frac1p + \frac1{p'} = 1$, so $1 < p' < \infty$ (Theorem [[§31 Dual Spaces#^thm-31-4|§31.4]]). We check the two conditions of Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-5|§43.5]].
>
> 1. *Bounded:* $\sup_m \|\sin(mx)\|_{L^p([0, 2\pi])} \le \bigl( \int_0^{2\pi} 1\, dx \bigr)^{1/p} = (2\pi)^{1/p} < \infty$.
> 2. *Convergence on a dense set:* for every $g \in L^2([0, 2\pi])$, $\int_0^{2\pi} g(x) \sin(mx)\, dx \to 0$ as $m \to \infty$. Continuous functions are in $L^2$, so for all $g \in C[0, 2\pi]$, $\int_0^{2\pi} g(x) \sin(mx)\, dx \to 0$. And $C[0, 2\pi]$ is dense in $L^{p'}([0, 2\pi])$, because $p' < \infty$: it contains $C_c^\infty((0, 2\pi))$, which is dense by Theorem [[§19 The Function Spaces Lᵖ(Ω)#^thm-19-4|§19.4]] (the endpoints have measure zero, so $L^{p'}([0, 2\pi]) = L^{p'}((0, 2\pi))$).
>
> By Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-5|§43.5]], $\sin(mx) \rightharpoonup 0$ in $L^p([0, 2\pi])$.

^ex-43-4

> [!example] Example §43.5: $\sin(mx) \rightharpoonup 0$ in $L^1[0, 2\pi]$
> Also $\sin(mx) \rightharpoonup 0$ in $L^1([0, 2\pi])$. Here $(L^1)' = L^\infty$, and continuous functions are not dense in $L^\infty$ (Proposition [[§19 The Function Spaces Lᵖ(Ω)#^prop-19-5|§19.5]]), so the argument of Example [[§43 Weak and Weak-Star Convergence#^ex-43-4|§43.4]] does not apply; one has to test against $L^\infty$ functions.
>
> Let $\ell \in (L^1([0, 2\pi]))'$. By Theorem [[§31 Dual Spaces#^thm-31-4|§31.4]] with $p = 1$ there is $g \in L^\infty([0, 2\pi])$ with $\ell(f) = \int_0^{2\pi} f(x)\, g(x)\, dx$ for all $f \in L^1([0, 2\pi])$. Since $|g(x)| \le \|g\|_{L^\infty}$ for almost every $x$ and the interval has finite length,
>
> $$
> \int_0^{2\pi} |g(x)|^2\, dx \le 2\pi\, \|g\|_{L^\infty}^2 < \infty ,
> $$
>
> so $g \in L^2([0, 2\pi])$. By Example [[§43 Weak and Weak-Star Convergence#^ex-43-2|§43.2]],
>
> $$
> \ell(\sin(mx)) = \int_0^{2\pi} \sin(mx)\, g(x)\, dx \longrightarrow 0 = \ell(0) \qquad (m \to \infty) .
> $$
>
> As $\ell \in (L^1([0, 2\pi]))'$ is arbitrary, $\sin(mx) \rightharpoonup 0$ in $L^1([0, 2\pi])$. No dense subset is needed: on a bounded interval every $L^\infty$ function already lies in $L^2$, where the convergence is known.
>
> *Source: question in class · filled in*

^ex-43-5

> [!example] Example §43.6: Weak Limits Do Not Respect Products
> Let $\{f_n\} \subset L^{p_1}([a,b])$ and $\{g_n\} \subset L^{p_2}([a,b])$, where $\frac1{p_1} + \frac1{p_2} \le 1$, and define $p \ge 1$ by $\frac1p = \frac1{p_1} + \frac1{p_2}$. Then Hölder gives $f_n g_n \in L^p([a,b])$ (apply Theorem [[§19 The Function Spaces Lᵖ(Ω)#^thm-19-1|§19.1]] to $|f_n|^p$ and $|g_n|^p$ with the conjugate exponents $\frac{p_1}{p}$ and $\frac{p_2}{p}$). Assume $f_n \rightharpoonup f_0$ in $L^{p_1}$ and $g_n \rightharpoonup g_0$ in $L^{p_2}$. Then $f_n g_n \rightharpoonup f_0 g_0$ in $L^p$ can fail: weak limits are not closed under nonlinearity; for instance $f_n \rightharpoonup f$ does not imply $f_n^2 \rightharpoonup f^2$.
>
> *The example.* Take $[a, b] = [0, 2\pi]$, $p_1 = p_2 = 2$, so $p = 1$, and $f_n(x) = g_n(x) = \sin(nx)$. By Example [[§43 Weak and Weak-Star Convergence#^ex-43-2|§43.2]], $f_n \rightharpoonup 0$ and $g_n \rightharpoonup 0$ in $L^2([0, 2\pi])$, so $f_0 = g_0 = 0$ and $f_0 g_0 = 0$. The product is
>
> $$
> f_n(x)\, g_n(x) = \sin^2(nx) = \tfrac12 - \tfrac12 \cos(2nx) .
> $$
>
> *Claim: $\sin^2(nx) \rightharpoonup \frac12$ in $L^1([0, 2\pi])$,* where $\frac12$ is the constant function. Let $\ell \in (L^1([0, 2\pi]))'$. As in Example [[§43 Weak and Weak-Star Convergence#^ex-43-5|§43.5]], $\ell(f) = \int_0^{2\pi} f(x)\, g(x)\, dx$ for some $g \in L^\infty([0, 2\pi]) \subset L^2([0, 2\pi])$. The functions $\frac{1}{\sqrt\pi} \cos(kx)$, $k = 1, 2, \ldots$, form an orthonormal set in $L^2([0, 2\pi])$: for $k, j \ge 1$, $\int_0^{2\pi} \cos(kx) \cos(jx)\, dx = \frac12 \int_0^{2\pi} \bigl( \cos((k-j)x) + \cos((k+j)x) \bigr) dx$, which is $0$ for $k \neq j$ and $\pi$ for $k = j$. By Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-3|§43.3]], applied as in Example [[§43 Weak and Weak-Star Convergence#^ex-43-2|§43.2]], $\int_0^{2\pi} \cos(kx)\, g(x)\, dx \to 0$ as $k \to \infty$, in particular along $k = 2n$. Hence
>
> $$
> \ell(\sin^2(nx)) = \tfrac12 \int_0^{2\pi} g(x)\, dx - \tfrac12 \int_0^{2\pi} \cos(2nx)\, g(x)\, dx \longrightarrow \tfrac12 \int_0^{2\pi} g(x)\, dx = \ell\bigl(\tfrac12\bigr) \qquad (n \to \infty) .
> $$
>
> As $\ell$ is arbitrary, the claim follows.
>
> *Conclusion.* The constant function $\frac12$ is not the zero element of $L^1([0, 2\pi])$, and weak limits are unique (Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]](2)). So $f_n g_n$ does not converge weakly to $f_0 g_0 = 0$ in $L^1([0, 2\pi])$, although $f_n \rightharpoonup f_0$ and $g_n \rightharpoonup g_0$ in $L^2([0, 2\pi])$. The same computation shows that $f_n \rightharpoonup 0$ does not imply $f_n^2 \rightharpoonup 0^2$.
>
> *Source: question in class · HW10, Problem 2 · filled in*

^ex-43-6

Weak limits are useful but limited. A bounded sequence in infinite dimensions need not have a convergent subsequence; under certain circumstances it will have a weakly convergent one, but weak convergence does not commute with nonlinear operations.

## Weak-$\ast$ Convergence

A bounded sequence need not have a weakly convergent subsequence (Example [[§43 Weak and Weak-Star Convergence#^ex-43-3|§43.3]]); [[§44 Weak Sequential Compactness|§44]] shows that it has one in a reflexive space. The way there goes through a still weaker notion of convergence, on dual spaces.

> [!definition] Definition §43.4: Weak-$\ast$ Convergence
> Let $X$ be a normed linear space and let $\{\ell_n\}_{n=1}^\infty$ and $\ell_0$ be in $X'$. We say $\ell_n$ **converges to $\ell_0$ in the weak-$\ast$ sense**, and write $\mathop{\mathrm{w}^{\ast}\text{-}\mathrm{lim}}_{n \to \infty} \ell_n = \ell_0$ or $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$, if for every $x \in X$
>
> $$
> \lim_{n \to \infty} \ell_n(x) = \ell_0(x) .
> $$
>
> *Lax: §10.3, definition (there $X$ is a Banach space)*

^def-43-4

On $X'$ two notions are available: weak convergence ($X'$ is a normed space, test against $(X')' = X''$) and weak-$\ast$ convergence (test against $X$).

> [!theorem] Proposition §43.13: Weak Implies Weak-$\ast$
> Let $X$ be a normed linear space, and $\{\ell_n\}_{n=1}^\infty$, $\ell_0$ in $X'$.
>
> 1. If $\ell_n \rightharpoonup \ell_0$ in $X'$, then $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$ in $X'$. So weak-$\ast$ is the weaker notion.
> 2. *(Not from lecture.)* If $X$ is reflexive (Definition [[§37 Separable Duals and Reflexive Spaces#^def-37-1|§37.1]]), the two notions coincide.
>
> *Lax: §10.3, Remark 1 (part (2))*

^prop-43-13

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

^pf-43-13

*Uses:* [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]], [[§37 Separable Duals and Reflexive Spaces#^def-37-1|Def. §37.1]]

> [!example] Example §43.7: Weak-$\ast$ but Not Weak
> $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$ does not imply $\ell_n \rightharpoonup \ell_0$. Let $\ell^\infty_0 = c_0 = \{ (a_1, a_2, \ldots) : \lim_n a_n = 0 \}$ (Definition [[§29 Sequence and Function Spaces#^def-29-1|§29.1]]). Then $(c_0)' = \ell^1$ (Proposition [[§36 Duality in Normed Spaces#^prop-36-8|§36.8]]) and $(\ell^1)' = \ell^\infty$ (Theorem [[§36 Duality in Normed Spaces#^thm-36-4|§36.4]]). Consider $e_n = (0, \ldots, 0, 1, 0, \ldots) \in \ell^1$.
> - $e_n \overset{\ast}{\rightharpoonup} 0$ in $\ell^1 = (c_0)'$: for every $a = (a_1, a_2, \ldots) \in c_0$, $\langle a, e_n \rangle = a_n \to 0$.
> - $e_n \not\rightharpoonup 0$ in $\ell^1$: for $a = (a_1, a_2, \ldots) \in \ell^\infty = (\ell^1)'$, $\langle e_n, a \rangle = a_n$, which need not converge, since $a$ is only bounded.
>
> For instance $a = (1, 1, 1, \ldots)$ gives $\langle e_n, a \rangle = 1 \not\to 0$, and $a = (1, -1, 1, -1, \ldots)$ gives a sequence with no limit at all, so $\{e_n\}$ has no weak limit in $\ell^1$ (any weak limit would also be a weak-$\ast$ limit by Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-13|§43.13]], hence $0$, since a weak-$\ast$ limit is a pointwise limit and therefore unique). (The pairings are the bar-free ones, $\langle x, b \rangle = \sum_j x_j b_j$, of Corollary [[§36 Duality in Normed Spaces#^cor-36-5|§36.5]].)
>
> *(Not from lecture.)* Lax's example (§10.3, Example 5) is of the same kind. Let $X = C[-1, 1]$, real-valued, with the maximum norm, and for $h \in X$ let
>
> $$
> m_n(h) = \frac{n}{2} \int_{-1/n}^{1/n} h(t)\, dt , \qquad \delta_0(h) = h(0) .
> $$
>
> Then $|m_n(h)| \le \frac{n}{2} \cdot \frac{2}{n}\, \|h\| = \|h\|$, so $m_n \in X'$; and $|m_n(h) - h(0)| = \bigl| \frac{n}{2} \int_{-1/n}^{1/n} \bigl( h(t) - h(0) \bigr)\, dt \bigr| \le \max_{|t| \le 1/n} |h(t) - h(0)| \to 0$ by the continuity of $h$ at $0$. So $m_n \overset{\ast}{\rightharpoonup} \delta_0$. But $\{m_n\}$ has no weak limit in $X'$. A weak limit would also be a weak-$\ast$ limit (Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-13|§43.13]](1)), hence equal to $\delta_0$, and then Mazur's theorem (Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-12|§43.12]], in the normed space $X'$) would give a convex combination $c = \sum_{k=1}^N \lambda_k m_k$ with $\|\delta_0 - c\| < \frac34$. No such $c$ exists: given $N$ and $c$, the tent function $h(t) = \max\{0, 1 - 2N|t|\}$ lies in $X$, has $\|h\| = h(0) = 1$, satisfies $0 \le h \le 1$, and vanishes outside $[-\frac{1}{2N}, \frac{1}{2N}]$, with $\int_{-1}^1 h(t)\, dt = \frac{1}{2N}$. So $0 \le m_k(h) \le \frac{k}{2} \cdot \frac{1}{2N} \le \frac14$ for $k \le N$, hence $0 \le c(h) \le \frac14$, and
>
> $$
> \|\delta_0 - c\| \ge |\delta_0(h) - c(h)| = 1 - c(h) \ge \tfrac34 .
> $$
>
> Lax argues instead with a bounded discontinuous test function $g$, which acts on $X'$, the signed Borel measures on $[-1, 1]$ (Lax, Ch. 8, Thm 14, not proved in these notes), by $\mu \mapsto \int g\, d\mu$. A jump of $g$ at $0$ is not enough, since $m_n(g) \to \frac12 \bigl( g(0^+) + g(0^-) \bigr)$: for $g(t) = \operatorname{sign} t$, with $g(0) = 0$, $m_n(g) = 0 = g(0)$ for every $n$. The function $g = \chi_{(0, 1]}$ works: $m_n(g) = \frac12$ for every $n$, while $g(0) = 0$.

^ex-43-7

![[m556-43-5.svg]]

The same sequence $e_n \in \ell^1$ seen by two families of test vectors. Weak-$\ast$ convergence tests only against $c_0$ (left): the pairings are the entries $a_n$ of a null sequence, so they tend to $0$. Weak convergence must also pass the tests by $\ell^\infty = (\ell^1)'$ (right), and a bounded sequence that does not converge defeats it.

As for weak convergence, Banach–Steinhaus gives a criterion, and the norm of the limit is controlled.

> [!theorem] Theorem §43.14: Criterion for Weak-$\ast$ Convergence
> Let $X$ be a Banach space, $\{\ell_n\}_{n=1}^\infty \subset X'$ and $\ell_0 \in X'$. Then $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$ in $X'$ if and only if
>
> 1. $\sup_n \|\ell_n\| < \infty$, and
> 2. $\lim_{n \to \infty} \ell_n(x) = \ell_0(x)$ for all $x \in D$, where $D$ is a dense subset of $X$.

^thm-43-14

> [!proof]+ Proof
> Banach–Steinhaus (Theorem [[§42 Uniform Boundedness and Approximation#^thm-42-7|§42.7]]) for the bounded linear maps $\ell_n, \ell_0 : X \to \mathbb{F}$: pointwise convergence on $X$ holds if and only if the $\ell_n$ are uniformly bounded and converge on a dense subset.

^pf-43-14

*Uses:* [[§42 Uniform Boundedness and Approximation#^thm-42-7|§42.7]]

> [!remark] Remark: The Weak-$\ast$ Criteria Need $X$ Complete
> In the lecture the theorem above, and the next one, were stated for a normed linear space $X$; Lax (§10.3) assumes $X$ Banach from the start. Banach–Steinhaus, however, needs the domain of the maps to be complete, and here the domain is $X$ (in Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-5|§43.5]] the domain was $X'$, which is always complete). The direction ($\Leftarrow$) holds for any normed $X$ (the $\varepsilon/2$ argument does not use completeness), but ($\Rightarrow$), weak-$\ast$ convergent implies bounded, can fail (Example [[§43 Weak and Weak-Star Convergence#^ex-43-8|§43.8]]). So in both theorems $X$ is assumed to be a Banach space; the bound $\|\ell_0\| \le \liminf \|\ell_n\|$ holds for any normed $X$.

^rem-43-1

> [!example] Example §43.8: An Unbounded Weak-$\ast$ Null Sequence on $c_{00}$
> Let $X = c_{00}$, the finitely supported sequences with the maximum norm (not complete, Example [[§42 Uniform Boundedness and Approximation#^ex-42-2|§42.2]]), and $\ell_n(x) = n\, x_n$. These are the functionals $A_n$ of Example [[§42 Uniform Boundedness and Approximation#^ex-42-2|§42.2]], so $\ell_n \in X'$ with $\|\ell_n\| = n$.
>
> 1. *$\ell_n \overset{\ast}{\rightharpoonup} 0$.* For each $x \in c_{00}$, $\ell_n(x) = 0$ once $n$ exceeds the support of $x$, so $\ell_n(x) \to 0$.
> 2. *Not bounded.* $\sup_n \|\ell_n\| = \sup_n n = \infty$.
>
> So for the normed space $c_{00}$ the direction ($\Rightarrow$) of Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-14|§43.14]] fails, and so does the boundedness in Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-15|§43.15]].
>
> *Source: not from lecture*

^ex-43-8

> [!theorem] Theorem §43.15: The Norm of a Weak-$\ast$ Limit
> Let $X$ be a Banach space, $\{\ell_n\}_{n=1}^\infty \subset X'$, $\ell_0 \in X'$, and assume $\ell_n \overset{\ast}{\rightharpoonup} \ell_0$ in $X'$. Then $\sup_n \|\ell_n\| < \infty$, and
>
> $$
> \|\ell_0\| \le \liminf_{n \to \infty} \|\ell_n\| .
> $$
>
> *Lax: §10.3, Thm 11 (bounded) and Exercise 6 (the norm bound)*

^thm-43-15

> [!proof]+ Proof
> *Bounded:* for each $x \in X$ the sequence $\{\ell_n(x)\}$ converges, so it is bounded: $\sup_n |\ell_n(x)| < \infty$. Since $X$ is a Banach space, the uniform boundedness principle (Theorem [[§42 Uniform Boundedness and Approximation#^thm-42-6|§42.6]]), applied to the family $\{\ell_n\} \subset \mathcal{L}(X, \mathbb{F})$, gives $\sup_n \|\ell_n\| < \infty$.
>
> *The norm bound.* The proof is almost the same as that of Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-6|§43.6]], but now the norm of $\ell_0$ is computed by its definition, without Hahn–Banach:
>
> $$
> \|\ell_0\| = \sup_{x \in X,\ \|x\| \le 1} |\ell_0(x)| , \qquad \ell_0(x) = \lim_{n \to \infty} \ell_n(x) .
> $$
>
> For $\|x\| \le 1$, $|\ell_0(x)| = \lim_n |\ell_n(x)| = \liminf_n |\ell_n(x)| \le \liminf_n \|\ell_n\|\, \|x\| \le \liminf_n \|\ell_n\|$. Take the supremum over $\|x\| \le 1$.

^pf-43-15

*Uses:* [[§42 Uniform Boundedness and Approximation#^thm-42-6|§42.6]], [[§43 Weak and Weak-Star Convergence#^thm-43-6|§43.6]]

The remaining question is under what conditions a bounded sequence has a weak-$\ast$ convergent subsequence; it is taken up in [[§44 Weak Sequential Compactness|§44]].
