---
type: section
subject: "[[Functional Analysis]]"
chapter: 10
section: 53
tags: [functional-analysis, math556]
---
← [[§52 Compact Operators]] · ↑ [[· 10 Compact Operators]] · [[§54 Schauder's Theorem]] →

*Stage: maps — Thread: compactness. The Arzelà–Ascoli theorem makes integral operators with continuous kernel and the inclusion $C^1 \subset C$ compact; a compact operator turns weak convergence into strong convergence, which on a reflexive space characterizes compactness; a compact embedding gives Ehrling's inequality.*

*Lecture 24 (Tue Dec 1), second part, with homework 13 and examples added later; the sources are those of [[§52 Compact Operators|§52]].*

## An Integral Operator with Continuous Kernel

> [!definition] Definition §53.1: Equicontinuous Sequence
> Let $\Omega \subset \mathbb{R}^n$ and let $\{g_n\}$ be a sequence of functions on $\Omega$. The sequence is **equicontinuous** if for every $\varepsilon > 0$ there is $\delta > 0$, independent of $n$, such that for all $x, y \in \Omega$ and all $n$,
>
> $$
> |x - y| < \delta \quad \Longrightarrow \quad |g_n(x) - g_n(y)| < \varepsilon .
> $$
>
> *Lax: §22.1, Definition (for a collection of functions on a Hausdorff space, point by point)*

^def-53-1

A single continuous function on a compact set satisfies this condition with a $\delta$ of its own. For an equicontinuous sequence one $\delta$ serves all the functions: they are continuous in an equal way.

> [!theorem] Theorem §53.1: Arzelà–Ascoli Theorem
> Let $\Omega$ be a compact subset of $\mathbb{R}^n$ and assume $\{g_n\}$ is a sequence in $C(\Omega)$ such that
>
> 1. (uniformly bounded) $\sup_n \|g_n\|_{C(\Omega)} < \infty$, where $\|g\|_{C(\Omega)} = \max_{x \in \Omega} |g(x)|$;
> 2. (equicontinuous) $\{g_n\}$ is equicontinuous (Definition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^def-53-1|§53.1]]).
>
> Then there is a subsequence $\{g_{n_k}\}_{k=1}^\infty$ that converges in $C(\Omega)$.
>
> *Lax: §22.1, Thm 1 (for a compact Hausdorff space; no proof there either)*

^thm-53-1

> [!remark]- Connections
> - The proof uses the same diagonal process as [[Helly's Theorem]] ([[Functional Analysis Problem-Solving Techniques#^rem-t31|Technique 31]]).
> - Uniform continuity on compact sets: [[§19 Uniform Continuity]] (Single Variable Analysis).

> [!proof]+ Proof (not given in this course)
> The theorem was quoted in the lecture. A proof takes a countable dense subset of $\Omega$, extracts by a diagonal process a subsequence that converges at each of its points, and uses equicontinuity to show that this subsequence is uniformly Cauchy; see a text on real analysis.

^pf-53-1

In the language of this section the theorem says: a uniformly bounded, equicontinuous set of functions is precompact in $C(\Omega)$.

![[m556-51-3.svg]]

Left: an equicontinuous family, with slopes bounded by one constant. Right: the functions $\sin(mx)$ on $[0, 2\pi]$ are bounded by $1$ but oscillate faster and faster, so no $\delta$ serves all of them; uniform boundedness alone is not enough (Example [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^ex-53-1|§53.1]]). (Not from lecture; figure added.)

> [!example] Example §53.1: Uniformly Bounded but Not Equicontinuous: $\sin(mx)$
> On $[0, 2\pi]$ let $g_m(x) = \sin(mx)$, $m = 1, 2, \ldots$. Then $\{g_m\}$ is uniformly bounded in $C[0, 2\pi]$, it is not equicontinuous, and no subsequence of it converges in $C[0, 2\pi]$. So condition (2) of Theorem [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^thm-53-1|§53.1]] cannot be dropped.
>
> *Source: not from lecture · filled in*

^ex-53-1

> [!proof]+ Proof
> *Uniformly bounded.* $|g_m(x)| \le 1$ for all $m$ and all $x$.
>
> *Not equicontinuous.* Take $\varepsilon = 1$ in Definition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^def-53-1|§53.1]] and let $\delta > 0$. Choose $m$ with $\frac{\pi}{2m} < \delta$. The points $x = 0$ and $y = \frac{\pi}{2m}$ lie in $[0, 2\pi]$ and $|x - y| < \delta$, but
>
> $$
> |g_m(y) - g_m(x)| = \bigl| \sin\tfrac{\pi}{2} - \sin 0 \bigr| = 1 ,
> $$
>
> which is not $< 1$. So no $\delta$ serves all $g_m$ for $\varepsilon = 1$.
>
> *No subsequence converges in $C[0, 2\pi]$.* Suppose $g_{m_k} \to g$ in $C[0, 2\pi]$, that is, uniformly. Then $g_{m_k} \to g$ in $L^2[0, 2\pi]$ as well, because
>
> $$
> \|g_{m_k} - g\|_{L^2}^2 = \int_0^{2\pi} |g_{m_k}(x) - g(x)|^2\, dx \le 2\pi\, \Bigl( \max_{[0, 2\pi]} |g_{m_k} - g| \Bigr)^2 \to 0 .
> $$
>
> Strong convergence implies weak convergence (Proposition [[§43 Weak Convergence#^prop-43-1|§43.1]](1)), so $g_{m_k} \rightharpoonup g$ in $L^2[0, 2\pi]$. By Example [[§43 Weak Convergence#^ex-43-2|§43.2]], $\ell(g_m) \to 0$ for every $\ell \in (L^2[0, 2\pi])'$, hence also $\ell(g_{m_k}) \to 0$ along the subsequence: $g_{m_k} \rightharpoonup 0$. Weak limits are unique (Proposition [[§43 Weak Convergence#^prop-43-1|§43.1]](2)), so $g = 0$ in $L^2$, that is, $\int_0^{2\pi} |g|^2\, dx = 0$. Since $g$ is continuous, $g(x) = 0$ for every $x$: if $g(x_0) \neq 0$, then $|g| \ge \frac12 |g(x_0)|$ on an interval of positive length $\lambda$ in $[0, 2\pi]$ around $x_0$, and $\int_0^{2\pi} |g|^2\, dx \ge \frac14 \lambda\, |g(x_0)|^2 > 0$. So $\max |g_{m_k}| = \max |g_{m_k} - g| \to 0$. But $\max_{[0, 2\pi]} |g_m| = |g_m(\frac{\pi}{2m})| = 1$ for every $m$, a contradiction.

^pf-ex-53-1

*Uses:* [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^def-53-1|Def. §53.1]], [[§43 Weak Convergence#^prop-43-1|§43.1]], [[§43 Weak Convergence#^ex-43-2|Ex. §43.2]]

> [!example] Example §53.2: An Integral Operator with Continuous Kernel is Compact
> Let $\Omega \subset \mathbb{R}^n$ be a compact subset and $K \in C(\Omega \times \Omega)$. Define
>
> $$
> A f(x) = \int_\Omega K(x, y)\, f(y)\, dy \qquad \text{for all } f \in C(\Omega) .
> $$
>
> Then $A \in \mathcal{C}\bigl( C(\Omega), C(\Omega) \bigr)$.
>
> *Lax: §22.2, Thms 3 and 3$'$*

^ex-53-2

> [!proof]+ Proof
> $C(\Omega)$ with the norm $\|f\|_{C(\Omega)} = \max_{x \in \Omega} |f(x)|$ is a Banach space, as Definition [[§52 Compact Operators#^def-52-2|§52.2]] requires: the proof of Theorem [[§12 Completeness#^thm-12-1|§12.1]] applies word for word with $[a,b]$ replaced by $\Omega$, the maximum being attained because a continuous function on the compact set $\Omega$ attains its maximum. Write $\|K\| = \max_{\Omega \times \Omega} |K|$, which exists because $K$ is continuous on the compact set $\Omega \times \Omega$, and $|\Omega| = \int_\Omega dy$ for the volume of $\Omega$, which is finite because $\Omega$ is bounded. Since $K$ is continuous on the compact set $\Omega \times \Omega \subset \mathbb{R}^n \times \mathbb{R}^n$, it is uniformly continuous: for every $\varepsilon > 0$ there is $\delta > 0$ such that
>
> $$
> |x_1 - x_2| < \delta \quad \Longrightarrow \quad |K(x_1, y) - K(x_2, y)| < \varepsilon \qquad \text{for all } y \in \Omega . \tag{$\ast$}
> $$
>
> *$A$ maps $C(\Omega)$ to $C(\Omega)$ and is linear.* Let $f \in C(\Omega)$ and $\eta > 0$, and take $\delta$ from $(\ast)$ for $\varepsilon = \eta / \bigl( |\Omega|\, \|f\|_{C(\Omega)} + 1 \bigr)$. For $|x_1 - x_2| < \delta$, by $(\ast)$,
>
> $$
> |A f(x_1) - A f(x_2)| = \Bigl| \int_\Omega \bigl( K(x_1, y) - K(x_2, y) \bigr) f(y)\, dy \Bigr| \le \varepsilon\, |\Omega|\, \|f\|_{C(\Omega)} < \eta ,
> $$
>
> so $Af$ is continuous (even uniformly continuous). Linearity of $A$ is linearity of the integral.
>
> Let $\{f_n\}_{n=1}^\infty$ be a bounded sequence in $C(\Omega)$, that is,
>
> $$
> M = \sup_n \|f_n\|_{C(\Omega)} = \sup_n \max_{x \in \Omega} |f_n(x)| < \infty .
> $$
>
> *What has to be shown:* $\{A f_n\}$ has a convergent subsequence in $C(\Omega)$. By the Arzelà–Ascoli theorem (Theorem [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^thm-53-1|§53.1]]) it suffices to show that $\{A f_n\}$ is uniformly bounded and equicontinuous.
>
> **Uniformly bounded.** Since $\max_{x \in \Omega} |f_n(x)| \le M$ for all $n$,
>
> $$
> |A f_n(x)| \le \int_\Omega |K(x, y)|\, |f_n(y)|\, dy \le M \int_\Omega |K(x, y)|\, dy \le M\, \|K\|\, |\Omega| .
> $$
>
> (The last step: $|K(x, y)| \le \|K\|$ for all $x, y$, and the integral of the constant $\|K\|$ over $\Omega$ is $\|K\|\, |\Omega|$.) Hence
>
> $$
> \max_{x \in \Omega} |A f_n(x)| \le M\, \|K\|_{C(\Omega \times \Omega)}\, |\Omega| < \infty \qquad \text{for all } n .
> $$
>
> **Equicontinuous.** For $x_1, x_2 \in \Omega$,
>
> $$
> |A f_n(x_1) - A f_n(x_2)| = \Bigl| \int_\Omega \bigl( K(x_1, y) - K(x_2, y) \bigr) f_n(y)\, dy \Bigr| \le M \int_\Omega |K(x_1, y) - K(x_2, y)|\, dy .
> $$
>
> Let $\eta > 0$, and take $\delta > 0$ as in $(\ast)$ for $\varepsilon = \eta / (M\, |\Omega| + 1)$. Then
>
> $$
> |A f_n(x_1) - A f_n(x_2)| \le M\, \varepsilon\, |\Omega| < \eta \qquad \text{provided } |x_1 - x_2| < \delta ,
> $$
>
> for every $n$, with $\delta$ independent of $n$. So $\{A f_n\}$ is equicontinuous (Definition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^def-53-1|§53.1]]).
>
> **Conclusion.** $\{A f_n\}$ is equicontinuous and uniformly bounded in $C(\Omega)$, so by the Arzelà–Ascoli theorem there is a subsequence $\{A f_{n_k}\}$ which converges in $C(\Omega)$. By Definition [[§52 Compact Operators#^def-52-2|§52.2]], $A$ is compact.

^pf-ex-53-2

*Uses:* [[§52 Compact Operators#^def-52-2|Def. §52.2]], [[§12 Completeness#^thm-12-1|§12.1]], [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^thm-53-1|§53.1]], [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^def-53-1|Def. §53.1]]

> [!remark] Remark: Why Integral Operators are Compact
> The proof uses nothing of $f_n$ except the bound $M$: the continuity of $A f_n$ comes entirely from the kernel. An integral operator with continuous kernel replaces a function by a weighted average, and averaging smooths; a bounded set of functions, however wildly oscillating, is mapped to functions that all vary at the same slow rate. The operators of this kind on $L^2$, with square integrable kernel, are the Hilbert–Schmidt operators (Definition [[§47 The Transpose#^def-47-4|§47.4]]); they are compact as well (Lax §22.2, Thm 4), which was not covered in the lecture. In contrast, multiplication by $t$ on $L^2[0,1]$ (Example [[§49 The Resolvent and the Spectrum#^ex-49-4|§49.4]]) does no averaging, and it is not compact (Example [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^ex-53-3|§53.3]] below): it shrinks the distances within an orthonormal sequence supported in $[\frac12, 1]$ at most by the factor $\frac12$.

^rem-53-1

> [!example] Example §53.3: Multiplication by $t$ on $L^2[0,1]$ is Not Compact
> The operator $M f(t) = t f(t)$ on $L^2[0,1]$ (Example [[§49 The Resolvent and the Spectrum#^ex-49-4|§49.4]]) is bounded and not compact.
>
> *Source: not from lecture · filled in*

^ex-53-3

> [!proof]+ Proof
> $M \in \mathcal{L}(L^2[0,1], L^2[0,1])$ by Example [[§49 The Resolvent and the Spectrum#^ex-49-4|§49.4]]. *What has to be shown:* there is a bounded sequence $\{f_n\}$ in $L^2[0,1]$ such that no subsequence of $\{M f_n\}$ converges (Definition [[§52 Compact Operators#^def-52-2|§52.2]]). For $n = 1, 2, \ldots$ let
>
> $$
> f_n(t) = \begin{cases} 0 , & 0 \le t < \frac12 , \\ 2 \sin\bigl( 2\pi n (2t - 1) \bigr) , & \frac12 \le t \le 1 . \end{cases}
> $$
>
> The functions are real. With the substitution $s = 2t - 1$, $dt = \frac12\, ds$, and $2 \sin a \sin b = \cos(a - b) - \cos(a + b)$,
>
> $$
> \begin{aligned}(f_n, f_m) &= \int_{1/2}^1 4 \sin\bigl( 2\pi n (2t - 1) \bigr) \sin\bigl( 2\pi m (2t - 1) \bigr)\, dt = 2 \int_0^1 \sin(2\pi n s) \sin(2\pi m s)\, ds \\
> &= \int_0^1 \bigl( \cos(2\pi (n - m) s) - \cos(2\pi (n + m) s) \bigr)\, ds ,\end{aligned}
> $$
>
> which is $1$ for $n = m$ and $0$ for $n \neq m$, because $\int_0^1 \cos(2\pi k s)\, ds = 0$ for every integer $k \neq 0$. So $\{f_n\}$ is orthonormal: $\|f_n\| = 1$, and for $n \neq m$
>
> $$
> \|f_n - f_m\|^2 = \|f_n\|^2 - 2 \operatorname{Re} (f_n, f_m) + \|f_m\|^2 = 2 .
> $$
>
> Since $f_n - f_m$ vanishes on $[0, \frac12)$ and $t^2 \ge \frac14$ on $[\frac12, 1]$,
>
> $$
> \|M f_n - M f_m\|^2 = \int_{1/2}^1 t^2\, |f_n(t) - f_m(t)|^2\, dt \ge \frac14 \int_{1/2}^1 |f_n(t) - f_m(t)|^2\, dt = \frac14\, \|f_n - f_m\|^2 = \frac12 .
> $$
>
> So $\|M f_n - M f_m\| \ge \frac{\sqrt2}{2}$ for $n \neq m$. No subsequence of $\{M f_n\}$ is a Cauchy sequence, so none converges, and $M$ is not compact.

^pf-ex-53-3

*Uses:* [[§49 The Resolvent and the Spectrum#^ex-49-4|Ex. §49.4]], [[§52 Compact Operators#^def-52-2|Def. §52.2]]

> [!remark]- Connections
> - The same kind of operator on $L^2$, with square integrable kernel: [[Hilbert–Schmidt Operators Are Bounded]], [[§47 The Transpose#^def-47-4|Def. §47.4]].
> - $C(\Omega)$ with the maximum norm: [[Continuous Functions with the Sup Norm Form a Banach Space]].

## Compact Operators and Weak Convergence

> [!theorem] Lemma §53.2: Bounded Operators Preserve Weak Convergence
> Let $X, Y$ be normed linear spaces, $A \in \mathcal{L}(X, Y)$, and $x_n \rightharpoonup x_0$ in $X$. Then $A x_n \rightharpoonup A x_0$ in $Y$.
>
> *Lax: §15.1, Exercise 2 (there with $U$ reflexive)*

^lem-53-2

> [!proof]+ Proof
> Let $\ell \in Y'$. *What has to be shown:* $\ell(A x_n) \to \ell(A x_0)$ in $\mathbb{F}$. With the transpose $A' \in \mathcal{L}(Y', X')$ (Definition [[§47 The Transpose#^def-47-1|§47.1]]),
>
> $$
> \ell(Ax) = \langle Ax, \ell \rangle = \langle x, A'\ell \rangle = (A'\ell)(x) \qquad \text{for all } x \in X ,
> $$
>
> and $\ell \in Y'$, $A' \in \mathcal{L}(Y', X')$ give $A'\ell \in X'$. Since $x_n \rightharpoonup x_0$, applying the functional $A'\ell \in X'$,
>
> $$
> (A'\ell)(x_n) \to (A'\ell)(x_0) \quad \text{in } \mathbb{F} , \qquad \text{that is,} \qquad \ell(A x_n) \to \ell(A x_0) .
> $$

^pf-53-2

*Uses:* [[§47 The Transpose#^def-47-1|Def. §47.1]]

> [!theorem] Proposition §53.3: Compact Operators Turn Weak Convergence into Strong Convergence
> Let $X, Y$ be Banach spaces and $A \in \mathcal{C}(X, Y)$. Assume $\{x_n\}_{n=1}^\infty \subset X$ and $x_n \rightharpoonup x_0$. Then $A x_n \to A x_0$ in $Y$.
>
> *Lax: §21.2, Thm 9 (its proof is Exercise 10(i))*

^prop-53-3

> [!proof]+ Proof
> **Step 1: $A x_n \rightharpoonup A x_0$ in $Y$.** A compact operator is bounded (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](1)), so this is Lemma [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^lem-53-2|§53.2]].
>
> **Step 2: strong convergence.** Since $x_n \rightharpoonup x_0$, $\{x_n\}$ is a bounded sequence in $X$ (Theorem [[§43 Weak Convergence#^thm-43-6|§43.6]]). Hence $\{A x_n\}_{n=1}^\infty$ is precompact in $Y$ (Proposition [[§52 Compact Operators#^prop-52-4|§52.4]](3)), and so is every subsequence of it. So every subsequence of $\{A x_n\}$ has a subsequence that converges in $Y$, to $y$ say. Strong convergence implies weak convergence (Proposition [[§43 Weak Convergence#^prop-43-1|§43.1]](1)), so that subsequence converges weakly to $y$; by Step 1 it also converges weakly to $A x_0$; and weak limits are unique (Proposition [[§43 Weak Convergence#^prop-43-1|§43.1]](2)). So $y = A x_0$: strong and weak limits are the same. Thus every subsequence of $\{A x_n\}$ has a subsequence that converges to $A x_0$.
>
> It follows that $A x_n \to A x_0$ as $n \to \infty$ in $Y$. Otherwise there would be $\eta > 0$ and a subsequence with $\|A x_{n_k} - A x_0\| \ge \eta$ for all $k$; this subsequence would have no subsequence converging to $A x_0$.

^pf-53-3

*Uses:* [[§52 Compact Operators#^prop-52-5|§52.5]], [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^lem-53-2|§53.2]], [[§43 Weak Convergence#^thm-43-6|§43.6]], [[§52 Compact Operators#^prop-52-4|§52.4]], [[§43 Weak Convergence#^prop-43-1|§43.1]]

> [!remark]- Connections
> - Weakly convergent sequences are bounded: [[§43 Weak Convergence#^thm-43-6|Thm. §43.6]]; weak limits are unique: [[§43 Weak Convergence#^prop-43-1|Prop. §43.1]].
> - Method: [[Functional Analysis Problem-Solving Techniques#^rem-t38|Technique 38]] (a subsequence of every subsequence).

> [!theorem] Proposition §53.4: The Converse in a Reflexive Space
> Let $X$ be a reflexive Banach space, $Y$ a Banach space, and $A : X \to Y$ a linear operator such that $A x_n \to A x_0$ in $Y$ whenever $x_n \rightharpoonup x_0$ in $X$. Then $A$ is compact.
>
> *Source: not from lecture · filled in*
>
> *Lax: §21.2, Exercise 10(ii) (the question of the converse)*

^prop-53-4

> [!proof]+ Proof
> Let $\{x_n\}$ be a bounded sequence in $X$. Since $X$ is reflexive, a subsequence converges weakly, $x_{n_k} \rightharpoonup x_0$ for some $x_0 \in X$ (Theorem [[§45 Weak Sequential Compactness#^thm-45-4|§45.4]]). By assumption $A x_{n_k} \to A x_0$ in $Y$. So $A$ is compact (Definition [[§52 Compact Operators#^def-52-2|§52.2]]).

^pf-53-4

*Uses:* [[§45 Weak Sequential Compactness#^thm-45-4|§45.4]], [[§52 Compact Operators#^def-52-2|Def. §52.2]]

> [!remark]- Connections
> - [[Eberlein's Theorem]]: bounded sequences in a reflexive space have weakly convergent subsequences.

> [!theorem] Corollary §53.5: Diagonal Entries of a Compact Operator Tend to $0$
> Let $H$ be a Hilbert space, $\{e_n\}_{n=1}^\infty$ an orthonormal sequence in $H$, and $K \in \mathcal{C}(H, H)$. Then
>
> $$
> \lim_{n \to \infty} \|K e_n\| = 0 , \qquad \text{hence} \qquad \lim_{n \to \infty} (K e_n, e_n) = 0 .
> $$
>
> *Source: HW13, Problem 5 · filled in*

^cor-53-5

> [!proof]+ Proof
> By Proposition [[§43 Weak Convergence#^prop-43-3|§43.3]], $e_n \rightharpoonup 0$, so $K e_n \to K0 = 0$ in norm by Proposition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-3|§53.3]]. By Cauchy–Schwarz (Theorem [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]), $|(K e_n, e_n)| \le \|K e_n\|\, \|e_n\| = \|K e_n\| \to 0$.

^pf-53-5

*Uses:* [[§43 Weak Convergence#^prop-43-3|§43.3]], [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-3|§53.3]], [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]

The identity shows that compactness is needed: $(I e_n, e_n) = 1$ for every $n$.

> [!example] Example §53.4: Weak to Strong: The Unit Vectors of $\ell^2$
> In $\ell^2$ the unit vectors satisfy $e_n \rightharpoonup 0$ and $\|e_n\| = 1$ (Example [[§43 Weak Convergence#^ex-43-1|§43.1]]).
>
> 1. For the diagonal operator $D$ with $d_j \to 0$ (Example [[§52 Compact Operators#^ex-52-3|§52.3]]), $D e_n = d_n e_n$ and $\|D e_n\| = |d_n| \to 0$: the compact operator $D$ maps the weakly convergent sequence $\{e_n\}$ to a strongly convergent one, as Proposition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-3|§53.3]] says.
> 2. For the identity, $I e_n = e_n$ does not converge strongly. By Proposition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-3|§53.3]] this shows once more that the identity of $\ell^2$ is not compact (Example [[§52 Compact Operators#^ex-52-2|§52.2]]).
> 3. For the right shift $S$ (Example [[§46 Convergence of Operators#^ex-46-2|§46.2]]), $S e_n = e_{n+1}$ does not converge strongly to $S0 = 0$, since $\|e_{n+1}\| = 1$; so $S$ is not compact. For the left shift $T$ (Example [[§46 Convergence of Operators#^ex-46-1|§46.1]]), $e_{n+1} \rightharpoonup 0$, but $T e_{n+1} = e_n$ has norm $1$ and does not converge to $T0 = 0$; so $T$ is not compact either.
>
> *Source: not from lecture · filled in*

^ex-53-4

![[m556-51-a1.gif|460]]

*(Not from lecture; animation added, vault only.)* Parts (1) and (2) of the example for $d_j = \frac1j$ and $n = 1, \ldots, 18$. Top: $e_n$ (blue), a unit bar that moves out to the $n$-th place; its norm stays $1$, so it converges only weakly. Bottom: $D e_n = \frac1n e_n$ (red), the same bar scaled by $d_n$. Right: $\|e_n\| = 1$ and $\|D e_n\| = \frac1n \to 0$: the compact operator turns the weakly convergent sequence into one that converges in norm.

> [!remark] Remark: A Test for Compactness
> Proposition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-3|§53.3]] is the usual way to show that an operator is *not* compact: exhibit a weakly convergent sequence whose images do not converge in norm. On a reflexive space, in particular on a Hilbert space (Example [[§37 Separable Duals and Reflexive Spaces#^ex-37-3|§37.3]]), the two properties are equivalent (Proposition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^prop-53-4|§53.4]]). An operator that maps weakly convergent sequences to strongly convergent ones is called completely continuous; this was the older name for compact operators, which Lax records in the note at the end of his Chapter 21. Without reflexivity the converse can fail; the standard example is the identity of $\ell^1$, by a theorem of Schur that is not part of these notes.

^rem-53-2

## Compact Embeddings

> [!example] Example §53.5: The Inclusion $C^1[0,1] \hookrightarrow C[0,1]$ is Compact
> Let $C^1[0,1]$ carry the norm $\|x\|_{C^1} = \max |x| + \max |x'|$, in which it is a Banach space (Part 2 of the proof of Proposition [[§13 The Completion of a Normed Space#^prop-13-5|§13.5]]), and let $C[0,1]$ carry the maximum norm (Theorem [[§12 Completeness#^thm-12-1|§12.1]]). Then the inclusion $i : C^1[0,1] \to C[0,1]$, $i x = x$, is compact.
>
> *Source: not from lecture · filled in*

^ex-53-5

> [!proof]+ Proof
> The map $i$ is linear. Let $\{x_n\}$ be a bounded sequence in $C^1[0,1]$, $\|x_n\|_{C^1} \le R$ for all $n$, with $R > 0$. *What has to be shown:* a subsequence of $\{x_n\}$ converges in $C[0,1]$ (Definition [[§52 Compact Operators#^def-52-2|§52.2]]). By the Arzelà–Ascoli theorem (Theorem [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^thm-53-1|§53.1]]) with $\Omega = [0,1]$ it suffices to show that $\{x_n\}$ is uniformly bounded and equicontinuous.
>
> **Uniformly bounded.** $\max |x_n| \le \|x_n\|_{C^1} \le R$ for all $n$.
>
> **Equicontinuous.** For $s, t \in [0,1]$, by the fundamental theorem of calculus ($x_n'$ is continuous),
>
> $$
> |x_n(s) - x_n(t)| = \Bigl| \int_t^s x_n'(\tau)\, d\tau \Bigr| \le |s - t| \max |x_n'| \le R\, |s - t| .
> $$
>
> Given $\varepsilon > 0$, let $\delta = \varepsilon / R$. Then $|s - t| < \delta$ gives $|x_n(s) - x_n(t)| \le R\, |s - t| < R \delta = \varepsilon$ for all $n$ (Definition [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^def-53-1|§53.1]]).
>
> So a subsequence $\{x_{n_k}\}$ converges in $C[0,1]$, and $i$ is compact.

^pf-ex-53-5

*Uses:* [[§52 Compact Operators#^def-52-2|Def. §52.2]], [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^thm-53-1|§53.1]], [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^def-53-1|Def. §53.1]]

> [!theorem] Proposition §53.6: An Interpolation Inequality for a Compact Embedding
> Let $X, Y, Z$ be Banach spaces with $X \subset Y \subset Z$ as linear subspaces, each with its own norm. Assume the inclusion $i : X \hookrightarrow Y$ is compact and the inclusion $j : Y \hookrightarrow Z$ is bounded. Then for every $\varepsilon > 0$ there is $c(\varepsilon) > 0$ such that
>
> $$
> \|x\|_Y \le \varepsilon\, \|x\|_X + c(\varepsilon)\, \|x\|_Z \qquad \text{for all } x \in X .
> $$
>
> *Source: HW13, Problem 3 · filled in*

^prop-53-6

> [!proof]+ Proof
> Assume not. Then there is $\varepsilon_0 > 0$ such that no constant works: for every $n \in \mathbb{N}$ there is $x_n \in X$ with
>
> $$
> \|x_n\|_Y > \varepsilon_0\, \|x_n\|_X + n\, \|x_n\|_Z .
> $$
>
> Then $x_n \neq 0$, and both sides are homogeneous of degree $1$ in $x_n$, so dividing $x_n$ by $\|x_n\|_X$ we may assume $\|x_n\|_X = 1$.
>
> *Bounds.* $i$ is compact, hence bounded (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](1)): $\|x_n\|_Y = \|i x_n\|_Y \le \|i\|$. So $\varepsilon_0 < \|x_n\|_Y \le \|i\|$, and $n\, \|x_n\|_Z < \|x_n\|_Y \le \|i\|$ gives $\|x_n\|_Z < \frac{\|i\|}{n} \to 0$.
>
> *A limit in $Y$.* $\{x_n\}$ is bounded in $X$ and $i$ is compact, so a subsequence converges in $Y$: $x_{n_k} \to y$ in $Y$. Since $j$ is bounded, $\|x_{n_k} - y\|_Z = \|j(x_{n_k} - y)\|_Z \le \|j\|\, \|x_{n_k} - y\|_Y \to 0$: $x_{n_k} \to y$ in $Z$ as well. But $x_{n_k} \to 0$ in $Z$, and limits are unique, so $y = 0$ (as a vector of $Z$, hence of $Y \subset Z$).
>
> *Contradiction.* Then $\|x_{n_k}\|_Y = \|x_{n_k} - y\|_Y \to 0$, against $\|x_{n_k}\|_Y > \varepsilon_0$ for all $k$.

^pf-53-6

*Uses:* [[§52 Compact Operators#^prop-52-5|§52.5]]

> [!remark] Remark: Where the Inequality is Used
> The result is known as Ehrling's lemma. A typical triple is $X = C^1[0,1] \subset Y = C[0,1] \subset Z = L^1(0,1)$: the inclusion $C^1 \hookrightarrow C$ is compact (Example [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^ex-53-5|§53.5]]), and $C \hookrightarrow L^1$ is bounded because $\int_0^1 |x| \le \max |x|$; so $\max |x| \le \varepsilon \|x\|_{C^1} + c(\varepsilon) \int_0^1 |x|$. In partial differential equations the same lemma, for Sobolev spaces ([[§33 Sobolev Spaces and Weak Derivatives|§33]]), bounds lower-order norms by a small multiple of the highest-order norm plus a weak norm. The constant $c(\varepsilon)$ comes from a contradiction argument and is not explicit.

^rem-53-3
