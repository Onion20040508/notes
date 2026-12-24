---
type: section
subject: "[[Functional Analysis]]"
chapter: 10
section: 57
tags: [functional-analysis, math556]
---
← [[§56 The Spectrum of the Transpose]] · ↑ [[· 10 Compact Operators]] · [[§58 The Spectrum of a Compact Operator]] →

*Stage: maps — Thread: compactness $\times$ invertibility. If $K$ is compact, the equation $(I - K)x = y$ behaves like a square system of linear equations: one-to-one and onto are the same, and $y$ only has to satisfy finitely many linear conditions.*

*Lectures 26 (Tue Dec 8) and 27 (Thu Dec 10), first half. Source: photographs of the board; there is no recording. The steps that the board leaves out, and the items marked as such, are filled in. The section was checked against Lax §21.1 and §21.2. In the lecture the theorem is stated first and proved through seven lemmas; here the lemmas come first and the theorem collects them.*

## The Question, and the Answer for Square Matrices

The question is which $y$ make the equation $Tx = y$ solvable, that is, what the range $R(T)$ is. For a square matrix linear algebra gives a complete answer.

> [!theorem] Proposition §57.1: Solvability for a Square Matrix
> Let $T : \mathbb{R}^n \to \mathbb{R}^n$ be linear, with transpose $T'$. Then
>
> 1. $R(T) = {}^\perp N(T')$;
> 2. $N(T) = \{0\}$ if and only if $R(T) = \mathbb{R}^n$;
> 3. $\dim N(T) = \dim N(T')$.
>
> *Source: Lecture 26*

^prop-57-1

> [!proof]+ Proof
> (1) $R(T)^\perp = N(T')$ (Theorem [[§47 The Transpose#^thm-47-9|§47.9]](2)), and $R(T)$ is closed, being finite-dimensional (Corollary [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]]). So $R(T) = {}^\perp\bigl( R(T)^\perp \bigr) = {}^\perp N(T')$ (Corollary [[§47 The Transpose#^cor-47-10|§47.10]](1)).
>
> (2) By Theorem [[§2 Quotient Spaces and Complements#^thm-2-7|§2.7]] and Theorem [[§39 Solving Mx = y#^thm-39-1|§39.1]](2), $n = \dim N(T) + \dim \bigl( \mathbb{R}^n / N(T) \bigr) = \dim N(T) + \dim R(T)$. So $\dim N(T) = 0$ exactly when $\dim R(T) = n$, that is, when $R(T) = \mathbb{R}^n$.
>
> (3) Let $r = \dim R(T)$, let $f_1, \ldots, f_r$ be a basis of $R(T)$, and extend it to a basis $f_1, \ldots, f_n$ of $\mathbb{R}^n$. A functional $\ell = \sum_k c_k \varepsilon_k$, written in the coordinate functionals $\varepsilon_k$ of this basis, vanishes on $R(T)$ exactly when $c_1 = \cdots = c_r = 0$. So $\dim N(T') = \dim R(T)^\perp = n - r$, which is $\dim N(T)$ by the count in (2).

^pf-57-1

*Uses:* [[§47 The Transpose#^thm-47-9|§47.9]], [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]], [[§47 The Transpose#^cor-47-10|§47.10]], [[§2 Quotient Spaces and Complements#^thm-2-7|§2.7]], [[§39 Solving Mx = y#^thm-39-1|§39.1]]

> [!remark]- Connections
> - In linear algebra: [[Injectivity is equivalent to surjectivity (if dim V = dim W ＜ ∞)]] (2); null space and range of the dual map: [[§12 Duality#^ladr-3-128|LADR 3.128]], [[§12 Duality#^ladr-3-130|LADR 3.130]].
> - The version for $I - K$ in a Banach space: [[§57 The Fredholm Alternative#^thm-57-13|Thm. §57.13]].

In an infinite-dimensional space all three can fail for a bounded operator: (1) when the range is not closed, (2) and (3) for the shifts on $\ell^2$ (Example [[§57 The Fredholm Alternative#^ex-57-1|§57.1]] below). The goal of this section is Theorem [[§57 The Fredholm Alternative#^thm-57-13|§57.13]]: they hold for $T = I - K$ with $K$ compact. Throughout the section, $X$ is a Banach space, $K \in \mathcal{C}(X, X)$ is a compact operator (Definition [[§52 Compact Operators#^def-52-2|§52.2]]), and $T = I - K$.

## The Null Space and the Range of $I - K$

> [!theorem] Lemma §57.2: The Null Space of $I - K$ is Finite-Dimensional
> Let $X$ be a Banach space, $K \in \mathcal{C}(X, X)$ and $T = I - K$. Then $\dim N(T) < \infty$.
>
> *Source: Lecture 26*
>
> *Lax: §21.1, Thm 4(i)*

^lem-57-2

> [!proof]+ Proof
> $N(T)$ is a closed subspace of $X$ (Theorem [[§39 Solving Mx = y#^thm-39-1|§39.1]](1)), hence a Banach space. Suppose $\dim N(T) = \infty$. Then the unit ball of $N(T)$ is not precompact (Example [[§52 Compact Operators#^ex-52-1|§52.1]](2)): there is a sequence $\{x_n\}_{n=1}^\infty$ in $N(T)$ with $\|x_n\| < 1$ and no convergent subsequence. Since $T x_n = 0$,
>
> $$
> x_n = K x_n \qquad \text{for all } n .
> $$
>
> But $K$ is compact and $\{x_n\}$ is bounded, so $\{K x_n\}$ has a convergent subsequence (Definition [[§52 Compact Operators#^def-52-2|§52.2]]), and $\{K x_n\} = \{x_n\}$: a contradiction.

^pf-57-2

*Uses:* [[§39 Solving Mx = y#^thm-39-1|§39.1]], [[§52 Compact Operators#^ex-52-1|Ex. §52.1]], [[§52 Compact Operators#^def-52-2|Def. §52.2]]

> [!remark]- Connections
> - [[The Unit Ball of an Infinite-Dimensional Space Is Not Compact]]; on $N(T)$ the operator $K$ is the identity, and the identity is compact only in finite dimensions.
> - The same for $\lambda I - K$, $\lambda \neq 0$: [[§58 The Spectrum of a Compact Operator#^thm-58-2|Thm. §58.2]](2).

> [!theorem] Lemma §57.3: A Lower Bound for $I - K$ Modulo its Null Space
> Let $X$ be a Banach space, $K \in \mathcal{C}(X, X)$ and $T = I - K$. There is a constant $a > 0$ such that for all $x \in X$
>
> $$
> \|Tx\| \ge a \inf_{z \in N(T)} \|x - z\| = a\, \bigl\| [x] \bigr\| , \qquad [x] \in X / N(T) ,
> $$
>
> with the quotient norm of Theorem [[§14 New Normed Spaces from Old#^thm-14-9|§14.9]].
>
> *Source: Lecture 26*
>
> *Lax: §21.1, in the proof of Thm 4(iii)*

^lem-57-3

> [!proof]+ Proof
> Suppose not. Then for every $n$ the constant $a = \frac1n$ fails: there is $x_n \in X$ with $\|T x_n\| < \frac1n \|[x_n]\|$. In particular $\|[x_n]\| > 0$, and dividing $x_n$ by $\|[x_n]\|$ we may assume
>
> $$
> \bigl\| [x_n] \bigr\| = \inf_{z \in N(T)} \|x_n - z\| = 1 , \qquad \|T x_n\| < \tfrac1n .
> $$
>
> *Bounded representatives.* By the definition of the infimum there is $x_n' \in [x_n]$ with $\|x_n'\| \le 2$. Since $x_n' - x_n \in N(T)$, $T x_n' = T x_n$, so $\|T x_n'\| < \frac1n$.
>
> *A convergent subsequence.* $\{x_n'\}$ is bounded and $K$ is compact, so there is a subsequence with $K x_{n_j}' \to z_0$ for some $z_0 \in X$. Since $T = I - K$,
>
> $$
> x_{n_j}' = T x_{n_j}' + K x_{n_j}' \longrightarrow 0 + z_0 = z_0 \qquad (j \to \infty) .
> $$
>
> $K$ is continuous, so $K x_{n_j}' \to K z_0$ as well, and by uniqueness of limits $K z_0 = z_0$, that is, $z_0 \in N(T)$.
>
> *Contradiction.* As $z_0 \in N(T)$ and $[x_{n_j}'] = [x_{n_j}]$,
>
> $$
> \|x_{n_j}' - z_0\| \ge \inf_{z \in N(T)} \|x_{n_j}' - z\| = \bigl\| [x_{n_j}] \bigr\| = 1 \qquad \text{for every } j ,
> $$
>
> while the left side tends to $0$.

^pf-57-3

> [!remark]- Connections
> - The bound is the hypothesis of [[Banach's Inverse Mapping Theorem]] read backwards: see the remark that follows.

> [!remark] Remark: The Lower Bound and the Induced Map
> Let $T_0 : X / N(T) \to R(T)$, $T_0 [x] = Tx$, be the induced map of Theorem [[§39 Solving Mx = y#^thm-39-1|§39.1]], which is one-to-one and onto. The lemma says $\|T_0 [x]\| \ge a \|[x]\|$: the inverse $T_0^{-1} : R(T) \to X/N(T)$ is bounded, with norm at most $\frac1a$. If $R(T)$ were already known to be closed, hence a Banach space, this would follow from Banach's inverse mapping theorem (Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]). Here the order is reversed: compactness gives the bound, and the bound gives that $R(T)$ is closed.

^rem-57-1

> [!theorem] Lemma §57.4: The Quotient of a Banach Space is a Banach Space
> Let $X$ be a Banach space and $Y$ a closed linear subspace. Then $X/Y$ with the quotient norm (Theorem [[§14 New Normed Spaces from Old#^thm-14-9|§14.9]]) is a Banach space.
>
> *Source: not from lecture · filled in*

^lem-57-4

> [!proof]+ Proof
> Let $\{[x_n]\}$ be a Cauchy sequence in $X/Y$. Choose a subsequence with $\|[x_{n_{k+1}}] - [x_{n_k}]\| < 2^{-k}$ for $k = 1, 2, \ldots$. We choose $u_k \in [x_{n_k}]$ with $\|u_{k+1} - u_k\| < 2^{-k}$, one after the other: let $u_1 = x_{n_1}$; given $u_k$, the class $[x_{n_{k+1}}] - [u_k]$ has norm less than $2^{-k}$, so by the definition of the quotient norm it contains a vector $v$ with $\|v\| < 2^{-k}$, and $u_{k+1} = u_k + v \in [x_{n_{k+1}}]$. For $m > k$, $\|u_m - u_k\| \le \sum_{i=k}^{m-1} 2^{-i} < 2^{1-k}$, so $\{u_k\}$ is Cauchy in $X$ and converges to some $u \in X$. Then
>
> $$
> \bigl\| [x_{n_k}] - [u] \bigr\| = \bigl\| [u_k - u] \bigr\| \le \|u_k - u\| \to 0 .
> $$
>
> So the Cauchy sequence $\{[x_n]\}$ has a subsequence converging to $[u]$, and therefore converges to $[u]$ itself.

^pf-57-4

> [!remark]- Connections
> - [[Quotient Norm]]; used in [[§57 The Fredholm Alternative#^lem-57-5|Lem. §57.5]].

> [!theorem] Lemma §57.5: The Range of $I - K$ is Closed
> Let $X$ be a Banach space, $K \in \mathcal{C}(X, X)$ and $T = I - K$. Then $R(T)$ is closed.
>
> *Source: Lecture 26*
>
> *Lax: §21.1, Thm 4(iii)*

^lem-57-5

> [!proof]+ Proof
> Let $x_n \in X$ with $T x_n \to y$ in $X$. *What has to be shown:* $y = T x_0$ for some $x_0 \in X$.
>
> **Step 1: $\{[x_n]\}$ is Cauchy in $X/N(T)$.** By Lemma [[§57 The Fredholm Alternative#^lem-57-3|§57.3]], applied to $x_n - x_m$,
>
> $$
> \|T x_n - T x_m\| \ge a\, \bigl\| [x_n] - [x_m] \bigr\| .
> $$
>
> $\{T x_n\}$ converges, so it is Cauchy, and hence so is $\{[x_n]\}$.
>
> **Step 2: the limit.** $N(T)$ is closed, so $X/N(T)$ is a Banach space (Lemma [[§57 The Fredholm Alternative#^lem-57-4|§57.4]]), and there is $x_0 \in X$ with $[x_n] \to [x_0]$. The induced map $T_0 [x] = Tx$ is well defined and bounded, with $\|T_0\| = \|T\|$ (Theorem [[§39 Solving Mx = y#^thm-39-1|§39.1]](2)). So $T x_n = T_0 [x_n] \to T_0 [x_0] = T x_0$, and by uniqueness of limits $y = T x_0 \in R(T)$.

^pf-57-5

*Uses:* [[§57 The Fredholm Alternative#^lem-57-3|§57.3]], [[§57 The Fredholm Alternative#^lem-57-4|§57.4]], [[§39 Solving Mx = y#^thm-39-1|§39.1]]

## One-to-One Implies Onto

> [!theorem] Lemma §57.6: If $I - K$ is One-to-One, it is Onto
> Let $X$ be a Banach space, $K \in \mathcal{C}(X, X)$ and $T = I - K$. If $N(T) = \{0\}$, then $R(T) = X$.
>
> *Source: Lecture 26*
>
> *Lax: §21.1, Thm 5 (the case $\dim N_T = 0$)*

^lem-57-6

> [!proof]+ Proof
> Suppose $N(T) = \{0\}$ but $R(T) \subsetneq X$. Write $T^0 = I$, so $R(T^0) = X$.
>
> **Claim 1: $R(T^{n+1}) \subsetneq R(T^n)$ for every $n \ge 0$.** The inclusion holds because $T^{n+1} x = T^n (Tx)$. Suppose $R(T^{n+1}) = R(T^n)$ for some $n$, and let $z \in X$. Then $T^n z \in R(T^{n+1})$: there is $x \in X$ with $T^{n+1} x = T^n z$, that is, $T^n (Tx - z) = 0$. Since $T$ is one-to-one, so is $T^n$, and $z = Tx$. As $z \in X$ was arbitrary, $R(T) = X$, contrary to the assumption.
>
> **Claim 2: $R(T^n)$ is closed for every $n$.** For $n \ge 1$, by the binomial theorem,
>
> $$
> T^n = (I - K)^n = I + \sum_{j=1}^n \binom{n}{j} (-1)^j K^j = I - K_n , \qquad K_n = - \sum_{j=1}^n \binom{n}{j} (-1)^j K^j .
> $$
>
> Each $K^j$ is compact (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](4)), so $K_n$ is compact (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](2)), and Lemma [[§57 The Fredholm Alternative#^lem-57-5|§57.5]], with $K_n$ in place of $K$, says that $R(T^n)$ is closed.
>
> **The contradiction.** We have a strictly decreasing chain of closed subspaces
>
> $$
> X \supsetneq R(T) \supsetneq R(T^2) \supsetneq \cdots \supsetneq R(T^n) \supsetneq R(T^{n+1}) \supsetneq \cdots .
> $$
>
> For each $n \ge 1$ apply Riesz's lemma (Lemma [[§20 Compactness and the Unit Ball#^lem-20-2|§20.2]]) in the normed space $R(T^n)$ to its closed proper subspace $R(T^{n+1})$: there is
>
> $$
> y_n \in R(T^n) , \qquad \|y_n\| = 1 , \qquad \operatorname{dist}\bigl( y_n, R(T^{n+1}) \bigr) \ge \tfrac12 .
> $$
>
> Let $n < m$. Since $K = I - T$,
>
> $$
> K y_n - K y_m = y_n - \underbrace{\bigl( y_m + T y_n - T y_m \bigr)}_{\in R(T^{n+1})} .
> $$
>
> Indeed $y_m \in R(T^m) \subset R(T^{n+1})$, because $m \ge n + 1$; $T y_n \in R(T^{n+1})$; and $T y_m \in R(T^{m+1}) \subset R(T^{n+1})$. Hence
>
> $$
> \|K y_n - K y_m\| \ge \operatorname{dist}\bigl( y_n, R(T^{n+1}) \bigr) \ge \tfrac12 \qquad \text{for all } n < m .
> $$
>
> So $\{K y_n\}$ has no convergent subsequence, although $\|y_n\| = 1$. This contradicts the compactness of $K$, and $R(T) = X$.

^pf-57-6

*Uses:* [[§52 Compact Operators#^prop-52-5|§52.5]], [[§57 The Fredholm Alternative#^lem-57-5|§57.5]], [[§20 Compactness and the Unit Ball#^lem-20-2|§20.2]]

> [!remark]- Connections
> - [[Riesz's Lemma]], [[Properties of Compact Operators]]; method: [[Functional Analysis Problem-Solving Techniques#^rem-t43|Technique 43]].
> - The same argument with an increasing chain: [[§58 The Spectrum of a Compact Operator#^thm-58-2|Thm. §58.2]](3). In finite dimensions the chain of ranges must stop: [[Injectivity is equivalent to surjectivity (if dim V = dim W ＜ ∞)]].

![[m556-57-1.svg]]

The proof of Lemma [[§57 The Fredholm Alternative#^lem-57-6|§57.6]]. Left: if $T$ is one-to-one and not onto, the ranges of its powers form a chain that never stops, and Riesz's lemma picks a unit vector $y_n$ in each range that stays at distance at least $\frac12$ from the next one. Right: for $m > n$, $K y_n - K y_m$ joins $y_n$ to a point of $R(T^{n+1})$, so its norm is at least $\frac12$. (Not from lecture; figure added.)

> [!example] Example §57.1: The Shifts are Not of the Form $I - K$
> On $\ell^2$ the right shift $S$ is one-to-one and not onto, and the left shift $L$ is onto and not one-to-one (Example [[§50 Elementary Spectral Theory#^ex-50-1|§50.1]]). So for a general bounded operator neither implication of Proposition [[§57 The Fredholm Alternative#^prop-57-1|§57.1]](2) holds. Moreover $I - S$ and $I - L$ are not compact.
>
> *Source: not from lecture · filled in*

^ex-57-1

> [!proof]+ Proof
> $S = I - (I - S)$ is one-to-one. If $I - S$ were compact, Lemma [[§57 The Fredholm Alternative#^lem-57-6|§57.6]] with $K = I - S$ would give $R(S) = \ell^2$, but $R(S)$ consists of the sequences with first entry $0$. For $L = I - (I - L)$, Theorem [[§57 The Fredholm Alternative#^thm-57-13|§57.13]](2) below, with $K = I - L$, would give $N(L) = \{0\}$ from $R(L) = \ell^2$, but $L e_1 = 0$.

^pf-ex-57-1

*Uses:* [[§57 The Fredholm Alternative#^lem-57-6|§57.6]], [[§57 The Fredholm Alternative#^thm-57-13|§57.13]]

> [!remark]- Connections
> - The spectra of the shifts: [[§51 The Spectral Radius#^ex-51-2|Ex. §51.2]], [[§56 The Spectrum of the Transpose#^ex-56-1|Ex. §56.1]].

## Codimension and Complements

> [!definition] Definition §57.1: Codimension
> Let $X$ be a linear space and $Y$ a linear subspace of $X$. The **codimension** of $Y$ in $X$ is
>
> $$
> \operatorname{codim} Y = \dim (X / Y) .
> $$
>
> *Source: Lecture 26*

^def-57-1

> [!theorem] Lemma §57.7: A Finite-Dimensional Subspace Has a Closed Complement
> Let $X$ be a normed linear space and $N$ a finite-dimensional linear subspace of $X$ with basis $e_1, \ldots, e_n$.
>
> 1. There are $\ell_1, \ldots, \ell_n \in X'$ with $\ell_i(e_j) = 1$ for $i = j$ and $\ell_i(e_j) = 0$ for $i \neq j$.
> 2. $X_1 = {}^\perp \operatorname{span}\{\ell_1, \ldots, \ell_n\} = \{ x \in X : \ell_1(x) = \cdots = \ell_n(x) = 0 \}$ is a closed linear subspace of $X$, and $X = N \oplus X_1$: every $x \in X$ is $x = \sum_{i=1}^n \ell_i(x)\, e_i + x_1$ with a unique $x_1 \in X_1$.
>
> *Source: Lecture 26*

^lem-57-7

> [!proof]+ Proof
> (1) On $N$ let $\varepsilon_i\bigl( \sum_j a_j e_j \bigr) = a_i$. This is a linear functional on a finite-dimensional normed space, hence bounded (Proposition [[§30 Boundedness and Continuity#^prop-30-7|§30.7]]), and by Hahn–Banach (Theorem [[§36 Duality in Normed Spaces#^thm-36-1|§36.1]]) it extends to some $\ell_i \in X'$.
>
> (2) $X_1$ is a closed linear subspace (Lemma [[§47 The Transpose#^lem-47-8|§47.8]]). *$X = N + X_1$.* For $x \in X$ let
>
> $$
> n_x = \sum_{i=1}^n \ell_i(x)\, e_i \in N , \qquad x_1 = x - n_x .
> $$
>
> Then $\ell_j(x_1) = \ell_j(x) - \sum_{i=1}^n \ell_i(x)\, \ell_j(e_i) = \ell_j(x) - \ell_j(x) = 0$ for $j = 1, \ldots, n$, so $x_1 \in X_1$. *Uniqueness.* If $x = \sum_j a_j e_j \in N \cap X_1$, then $a_i = \ell_i(x) = 0$ for all $i$, so $x = 0$; hence the decomposition $x = n_x + x_1$ is unique.

^pf-57-7

*Uses:* [[§30 Boundedness and Continuity#^prop-30-7|§30.7]], [[§36 Duality in Normed Spaces#^thm-36-1|§36.1]], [[§47 The Transpose#^lem-47-8|§47.8]]

> [!remark]- Connections
> - [[Every Subspace Has a Complement]] (algebraic); [[Hahn–Banach Theorem for Normed Spaces]]. In a Hilbert space every closed subspace has a closed complement: [[Orthogonal Decomposition Theorem]].

> [!theorem] Lemma §57.8: A Subspace of Finite Codimension Has a Finite-Dimensional Complement
> Let $X$ be a linear space and $R$ a linear subspace of $X$ with $\operatorname{codim} R = n < \infty$. Then there is a linear subspace $R_1$ of $X$ with $\dim R_1 = n$ and $X = R \oplus R_1$.
>
> *Source: Lecture 26*

^lem-57-8

> [!proof]+ Proof
> Let $[e_1], \ldots, [e_n]$ be a basis of $X/R$, and let $R_1 = \operatorname{span}\{e_1, \ldots, e_n\}$.
>
> *$X = R + R_1$.* Let $x \in X$. Then $[x] = \sum_{j=1}^n a_j [e_j]$ for some $a_j \in \mathbb{F}$, that is, $x - \sum_j a_j e_j \in R$, and
>
> $$
> x = \underbrace{\sum_{j=1}^n a_j e_j}_{\in R_1} + \underbrace{\Bigl( x - \sum_{j=1}^n a_j e_j \Bigr)}_{\in R} .
> $$
>
> *$R \cap R_1 = \{0\}$ and $\dim R_1 = n$.* Let $x = \sum_{j=1}^n a_j e_j \in R_1$ with $x \in R$. Then $\sum_j a_j [e_j] = [x] = [0]$, and since the $[e_j]$ form a basis, $a_j = 0$ for all $j$. So $x = 0$, which gives $R \cap R_1 = \{0\}$, and the case $x = 0$ shows that $e_1, \ldots, e_n$ are linearly independent.

^pf-57-8

The algebraic part of both lemmas is the existence of a complement (Proposition [[§2 Quotient Spaces and Complements#^prop-2-4|§2.4]], Corollary [[§2 Quotient Spaces and Complements#^cor-2-8|§2.8]]); what the first lemma adds is that the complement of a finite-dimensional subspace can be chosen *closed*, by bounded functionals.

## Null Spaces and Codimension

> [!theorem] Lemma §57.9: A Normed Space and its Dual Have the Same Finite Dimension
> Let $Z$ be a normed linear space. If one of $Z$ and $Z'$ is finite-dimensional, then so is the other, and $\dim Z = \dim Z'$.
>
> *Source: Lecture 27 · filled in*

^lem-57-9

> [!proof]+ Proof
> *$\dim Z = n < \infty$.* Let $e_1, \ldots, e_n$ be a basis of $Z$. As in the proof of Lemma [[§37 Separable Duals and Reflexive Spaces#^lem-37-8|§37.8]], the coordinate functionals $\varepsilon_1, \ldots, \varepsilon_n$ form a basis of $Z'$: they are bounded (Proposition [[§30 Boundedness and Continuity#^prop-30-7|§30.7]]), $\ell = \sum_k \ell(e_k)\, \varepsilon_k$ for every $\ell \in Z'$, and evaluating $\sum_k c_k \varepsilon_k = 0$ at $e_i$ gives $c_i = 0$. So $\dim Z' = n$.
>
> *$\dim Z' < \infty$.* By the first part, applied to $Z'$, $\dim Z'' = \dim Z' < \infty$. The canonical embedding $i : Z \to Z''$ is linear and one-to-one (Proposition [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]]), so $\dim Z \le \dim Z'' < \infty$. Now the first part applies to $Z$: $\dim Z = \dim Z'$.

^pf-57-9

*Uses:* [[§37 Separable Duals and Reflexive Spaces#^lem-37-8|§37.8]], [[§30 Boundedness and Continuity#^prop-30-7|§30.7]], [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]]

> [!remark]- Connections
> - In linear algebra: [[§12 Duality#^ladr-3-111|LADR 3.111]].

> [!theorem] Lemma §57.10: The Codimension of the Range is the Dimension of $N(T')$
> Let $X$ be a Banach space, $K \in \mathcal{C}(X, X)$ and $T = I - K$. Then
>
> $$
> \operatorname{codim} R(T) = \dim N(T') < \infty .
> $$
>
> *Source: Lecture 27*

^lem-57-10

> [!proof]+ Proof
> *$\dim N(T') < \infty$.* $T' = I - K'$ (Lemma [[§56 The Spectrum of the Transpose#^lem-56-3|§56.3]] with $\lambda = 1$), and $K' \in \mathcal{C}(X', X')$ by Schauder's theorem (Theorem [[§54 Schauder's Theorem#^thm-54-4|§54.4]]). So Lemma [[§57 The Fredholm Alternative#^lem-57-2|§57.2]] applies to $K'$ on the Banach space $X'$.
>
> *The dimensions agree.* $N(T') = R(T)^\perp$ (Theorem [[§47 The Transpose#^thm-47-9|§47.9]](2)). $R(T)$ is closed (Lemma [[§57 The Fredholm Alternative#^lem-57-5|§57.5]]), so $\bigl( X / R(T) \bigr)' \cong R(T)^\perp$ (Theorem [[§36 Duality in Normed Spaces#^thm-36-13|§36.13]]), and
>
> $$
> \dim \bigl( X/R(T) \bigr)' = \dim R(T)^\perp = \dim N(T') < \infty .
> $$
>
> By Lemma [[§57 The Fredholm Alternative#^lem-57-9|§57.9]] with $Z = X/R(T)$, $\operatorname{codim} R(T) = \dim X/R(T) = \dim \bigl( X/R(T) \bigr)' = \dim N(T')$.

^pf-57-10

*Uses:* [[§56 The Spectrum of the Transpose#^lem-56-3|§56.3]], [[§54 Schauder's Theorem#^thm-54-4|§54.4]], [[§57 The Fredholm Alternative#^lem-57-2|§57.2]], [[§47 The Transpose#^thm-47-9|§47.9]], [[§57 The Fredholm Alternative#^lem-57-5|§57.5]], [[§36 Duality in Normed Spaces#^thm-36-13|§36.13]], [[§57 The Fredholm Alternative#^lem-57-9|§57.9]]

> [!remark]- Connections
> - [[Schauder's Theorem]], [[Null Spaces and Ranges of a Map and its Transpose]].

On the board of Lecture 26 the dualities of a closed subspace $Y$ are listed as “$X/Y \cong {}^\perp Y'$” and “$X'/Y' \cong Y^\perp$”. The statements that hold, and that the proof uses, are $(X/Y)' \cong Y^\perp$, as written in Lecture 27 (Theorem [[§36 Duality in Normed Spaces#^thm-36-13|§36.13]]), and $X'/Y^\perp \cong Y'$ (Corollary [[§37 Separable Duals and Reflexive Spaces#^cor-37-13|§37.13]]).

> [!theorem] Lemma §57.11: The Codimension of the Range is at Most the Dimension of the Null Space
> Let $X$ be a Banach space, $K \in \mathcal{C}(X, X)$ and $T = I - K$. Then $\operatorname{codim} R(T) \le \dim N(T)$.
>
> *Source: Lectures 26–27*

^lem-57-11

> [!proof]+ Proof
> *Idea.* The result to use is Lemma [[§57 The Fredholm Alternative#^lem-57-6|§57.6]], for an operator that is one-to-one. $T$ carries $X/N(T)$ one-to-one onto $R(T)$. If $N(T)$ had a smaller dimension than $X/R(T)$, a map $V$ could carry $N(T)$ one-to-one into a complement of $R(T)$ without filling it; then $T + V$ would be one-to-one and not onto.
>
> *The assumption.* Suppose $n = \dim N(T) < m = \operatorname{codim} R(T)$; here $n$ and $m$ are finite by Lemmas [[§57 The Fredholm Alternative#^lem-57-2|§57.2]] and [[§57 The Fredholm Alternative#^lem-57-10|§57.10]]. By Lemmas [[§57 The Fredholm Alternative#^lem-57-7|§57.7]] and [[§57 The Fredholm Alternative#^lem-57-8|§57.8]] there are subspaces $X_1$ and $R_1$ with
>
> $$
> X = N(T) \oplus X_1 , \qquad X = R(T) \oplus R_1 , \qquad \dim R_1 = m .
> $$
>
> Let $e_1, \ldots, e_n$ be a basis of $N(T)$, with the functionals $\ell_1, \ldots, \ell_n \in X'$ of Lemma [[§57 The Fredholm Alternative#^lem-57-7|§57.7]], so that $X_1 = \{ x : \ell_1(x) = \cdots = \ell_n(x) = 0 \}$, and let $x_1, \ldots, x_m$ be a basis of $R_1$.
>
> *The operator $V$.* Let $V e_i = x_i$ for $i = 1, \ldots, n$, let $Vx = 0$ for $x \in X_1$, and extend $V$ linearly to $X = N(T) \oplus X_1$. Explicitly,
>
> $$
> Vx = \sum_{i=1}^n \ell_i(x)\, x_i , \qquad x \in X .
> $$
>
> So $V$ is bounded, $\|Vx\| \le \bigl( \sum_i \|\ell_i\|\, \|x_i\| \bigr) \|x\|$, and $R(V) = \operatorname{span}\{x_1, \ldots, x_n\} \subset R_1$ is finite-dimensional. So $V$ is of finite rank, and compact (Proposition [[§52 Compact Operators#^prop-52-6|§52.6]]).
>
> *The operator $T_1 = T + V$.* $T_1 = I - (K - V)$, and $K - V$ is compact (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](2)).
>
> *$N(T_1) = \{0\}$.* Let $T_1 x = 0$. Then
>
> $$
> Tx = -Vx \in R(T) \cap R_1 = \{0\} ,
> $$
>
> so $Tx = 0$ and $Vx = 0$. From $Vx = \sum_{i=1}^n \ell_i(x)\, x_i = 0$ and the linear independence of the $x_i$, $\ell_i(x) = 0$ for $i = 1, \ldots, n$, that is, $x \in X_1$. So $x \in N(T) \cap X_1 = \{0\}$.
>
> *$R(T_1) \neq X$.* The basis vector $x_m$ of $R_1$ is not in $R(T_1)$: if $x_m = T_1 x = Tx + Vx$, then $Tx = x_m - Vx \in R(T) \cap R_1 = \{0\}$, so $x_m = Vx \in \operatorname{span}\{x_1, \ldots, x_n\}$, which is impossible since $n < m$ and $x_1, \ldots, x_m$ are linearly independent.
>
> This contradicts Lemma [[§57 The Fredholm Alternative#^lem-57-6|§57.6]], applied to $T_1 = I - (K - V)$: $N(T_1) = \{0\}$ implies $R(T_1) = X$. So $m \le n$.

^pf-57-11

*Uses:* [[§57 The Fredholm Alternative#^lem-57-6|§57.6]], [[§57 The Fredholm Alternative#^lem-57-2|§57.2]], [[§57 The Fredholm Alternative#^lem-57-10|§57.10]], [[§57 The Fredholm Alternative#^lem-57-7|§57.7]], [[§57 The Fredholm Alternative#^lem-57-8|§57.8]], [[§52 Compact Operators#^prop-52-6|§52.6]], [[§52 Compact Operators#^prop-52-5|§52.5]]

> [!remark]- Connections
> - Method: [[Functional Analysis Problem-Solving Techniques#^rem-t44|Technique 44]].

![[m556-57-2.svg]]

The board's picture of the idea: $X$ split along $T$, above, and along its range, below. $T$ maps the second summand one-to-one onto the second; $V$ is added to map the first into the first. If the first summand above is smaller than the one below, $T + V$ is one-to-one but not onto.

> [!remark] Remark: Finite-Dimensional Range and Boundedness
> The board obtains the boundedness of $V$ from its finite-dimensional range. A linear map with finite-dimensional range need not be bounded: an unbounded linear functional is an example. Here $V$ is bounded because its coefficients $\ell_i$ are bounded functionals, which is the same as saying that the complement $X_1$ of $N(T)$ was chosen closed.

^rem-57-2

> [!theorem] Lemma §57.12: The Null Space of $T$ is No Larger than that of $T'$
> Let $X$ be a Banach space, $K \in \mathcal{C}(X, X)$ and $T = I - K$. Then $\dim N(T) \le \dim N(T')$.
>
> *Source: Lecture 27*

^lem-57-12

> [!proof]+ Proof
> $T' = I - K'$ with $K' \in \mathcal{C}(X', X')$, as in the proof of Lemma [[§57 The Fredholm Alternative#^lem-57-10|§57.10]]. Lemmas [[§57 The Fredholm Alternative#^lem-57-10|§57.10]] and [[§57 The Fredholm Alternative#^lem-57-11|§57.11]], applied to $K'$ on the Banach space $X'$, give
>
> $$
> \dim N(T'') = \operatorname{codim} R(T') \le \dim N(T') .
> $$
>
> Let $i : X \to X''$ be the isometric embedding. By Proposition [[§54 Schauder's Theorem#^prop-54-2|§54.2]], $T''(i(x)) = i(Tx)$ for all $x \in X$; so $Tx = 0$ implies $T''(i(x)) = 0$, that is, $i(N(T)) \subset N(T'')$. Since $i$ is linear and one-to-one, $\dim N(T) = \dim i(N(T)) \le \dim N(T'')$, and $\dim N(T'') \le \dim N(T')$ by the first step.

^pf-57-12

*Uses:* [[§57 The Fredholm Alternative#^lem-57-10|§57.10]], [[§57 The Fredholm Alternative#^lem-57-11|§57.11]], [[§54 Schauder's Theorem#^prop-54-2|§54.2]]

> [!remark]- Connections
> - Method: [[Functional Analysis Problem-Solving Techniques#^rem-t41|Technique 41]].

## The Theorem

> [!theorem] Theorem §57.13: The Fredholm Alternative
> Let $X$ be a Banach space, $K : X \to X$ a compact operator and $T = I - K$. Then
>
> 1. $R(T) = {}^\perp N(T')$;
> 2. $N(T) = \{0\}$ if and only if $R(T) = X$;
> 3. $\dim N(T) = \dim N(T') < \infty$.
>
> *Source: Lectures 26–27*
>
> *Lax: §21.2, Thm 8; §21.1, Thm 5*

^thm-57-13

> [!proof]+ Proof
> (1) $R(T)$ is closed (Lemma [[§57 The Fredholm Alternative#^lem-57-5|§57.5]]), and $\overline{R(T)} = {}^\perp N(T')$ (Corollary [[§47 The Transpose#^cor-47-10|§47.10]](1)).
>
> (3) By Lemmas [[§57 The Fredholm Alternative#^lem-57-10|§57.10]] and [[§57 The Fredholm Alternative#^lem-57-11|§57.11]], $\dim N(T') = \operatorname{codim} R(T) \le \dim N(T)$, and $\dim N(T) \le \dim N(T')$ by Lemma [[§57 The Fredholm Alternative#^lem-57-12|§57.12]]. Both are finite (Lemma [[§57 The Fredholm Alternative#^lem-57-2|§57.2]]).
>
> (2) ($\Rightarrow$) is Lemma [[§57 The Fredholm Alternative#^lem-57-6|§57.6]]. ($\Leftarrow$) If $R(T) = X$, then $N(T') = R(T)^\perp = \{0\}$ (Theorem [[§47 The Transpose#^thm-47-9|§47.9]](2)), so $\dim N(T) = \dim N(T') = 0$ by (3).

^pf-57-13

*Uses:* [[§57 The Fredholm Alternative#^lem-57-5|§57.5]], [[§47 The Transpose#^cor-47-10|§47.10]], [[§57 The Fredholm Alternative#^lem-57-10|§57.10]], [[§57 The Fredholm Alternative#^lem-57-11|§57.11]], [[§57 The Fredholm Alternative#^lem-57-12|§57.12]], [[§57 The Fredholm Alternative#^lem-57-2|§57.2]], [[§57 The Fredholm Alternative#^lem-57-6|§57.6]], [[§47 The Transpose#^thm-47-9|§47.9]]

> [!remark]- Connections
> - Consequence for the spectrum of $K$: [[The Riesz–Schauder Theorem]].
> - Boundary value problems, where the same alternative appears for differential equations: [[§7★ Green's Functions#^thm-7-3|Thm. §7.3]], [[§7★ Green's Functions#^cor-7-4|Cor. §7.4]].

The name comes from reading the theorem as a statement about the equation $x - Kx = y$.

> [!theorem] Corollary §57.14: Either Unique Solvability or Finitely Many Conditions
> Let $X$ be a Banach space and $K \in \mathcal{C}(X, X)$. Exactly one of the following holds:
>
> 1. for every $y \in X$ the equation $x - Kx = y$ has exactly one solution, and $(I - K)^{-1} \in \mathcal{L}(X, X)$;
> 2. the equation $x - Kx = 0$ has a nonzero solution. Then its solutions form a space of finite dimension $n \ge 1$, the equation $\ell - K'\ell = 0$ in $X'$ has exactly $n$ linearly independent solutions $\ell_1, \ldots, \ell_n$, and $x - Kx = y$ has a solution if and only if $\ell_1(y) = \cdots = \ell_n(y) = 0$.
>
> *Source: not from lecture · filled in*

^cor-57-14

> [!proof]+ Proof
> Let $T = I - K$. If $N(T) = \{0\}$, then $R(T) = X$ (Theorem [[§57 The Fredholm Alternative#^thm-57-13|§57.13]](2)), so $T$ is one-to-one and onto, and its inverse is bounded (Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]): this is (1). If $N(T) \neq \{0\}$, then (1) fails, since $0$ has more than one preimage. By Theorem [[§57 The Fredholm Alternative#^thm-57-13|§57.13]](3), $n = \dim N(T) = \dim N(T')$ is finite; let $\ell_1, \ldots, \ell_n$ be a basis of $N(T')$, where $T' = I - K'$ (Lemma [[§56 The Spectrum of the Transpose#^lem-56-3|§56.3]]). By Theorem [[§57 The Fredholm Alternative#^thm-57-13|§57.13]](1), $y \in R(T)$ if and only if every element of $N(T')$, equivalently every $\ell_i$, vanishes at $y$.

^pf-57-14

*Uses:* [[§57 The Fredholm Alternative#^thm-57-13|§57.13]], [[§39 Solving Mx = y#^thm-39-2|§39.2]], [[§56 The Spectrum of the Transpose#^lem-56-3|§56.3]]

> [!example] Example §57.2: An Integral Equation of the Second Kind
> Let $\mu \in \mathbb{F}$ and $g \in C[0,1]$, and consider the equation
>
> $$
> f(x) - \mu \int_0^1 x\, y\, f(y)\, dy = g(x) , \qquad f \in C[0,1] .
> $$
>
> 1. If $\mu \neq 3$, there is exactly one solution, $f(x) = g(x) + \dfrac{3 \mu}{3 - \mu}\, x \displaystyle\int_0^1 y\, g(y)\, dy$.
> 2. If $\mu = 3$, the equation is solvable if and only if $\displaystyle\int_0^1 y\, g(y)\, dy = 0$, and then the solutions are $f(x) = g(x) + c\, x$, $c \in \mathbb{F}$.
>
> *Source: not from lecture · filled in*

^ex-57-2

> [!proof]+ Proof
> The equation is $f - Kf = g$ with $Kf(x) = \mu \int_0^1 xy f(y)\, dy$, which is compact on $C[0,1]$ (Example [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^ex-53-2|§53.2]]; it also has rank at most $1$). Let $\ell(f) = \int_0^1 y f(y)\, dy$, a bounded functional on $C[0,1]$; then $Kf(x) = \mu\, \ell(f)\, x$, and $\ell(x) = \int_0^1 y^2\, dy = \frac13$ for the function $f(x) = x$. If $f - Kf = g$, then $f(x) = g(x) + \mu\, \ell(f)\, x$; applying $\ell$,
>
> $$
> \ell(f) = \ell(g) + \tfrac{\mu}{3}\, \ell(f) , \qquad \text{that is,} \qquad \bigl( 1 - \tfrac{\mu}{3} \bigr)\, \ell(f) = \ell(g) . \tag{$\ast$}
> $$
>
> (1) If $\mu \neq 3$, then $\ell(f) = \frac{3}{3 - \mu}\, \ell(g)$, and $f$ must be the function stated. Conversely, for this $f$, $\ell(f) = \ell(g) + \frac{3\mu}{3 - \mu} \cdot \frac13\, \ell(g) = \frac{3}{3 - \mu}\, \ell(g)$, so $f(x) - \mu\, \ell(f)\, x = g(x)$.
>
> (2) If $\mu = 3$, ($\ast$) forces $\ell(g) = 0$. If $\ell(g) = 0$ and $f(x) = g(x) + c\,x$, then $\ell(f) = \frac{c}{3}$ and $f(x) - 3\, \ell(f)\, x = g(x)$; and every solution has this form, with $c = 3\, \ell(f)$.
>
> In the language of the theorem, for $\mu = 3$ the null space of $T = I - K$ is spanned by the function $x$, and $N(T')$ by $\ell$: $(T'\ell)(f) = \ell(f - Kf) = \ell(f) - 3\, \ell(f) \cdot \frac13 = 0$. Both have dimension $1$, and the condition on $g$ is $\ell(g) = 0$.

^pf-ex-57-2

*Uses:* [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^ex-53-2|Ex. §53.2]]

> [!remark]- Connections
> - Integral operators with continuous kernel: [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^ex-53-2|Ex. §53.2]].

