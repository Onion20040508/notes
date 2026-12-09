---
type: section
subject: "[[Functional Analysis]]"
chapter: 10
section: 52
tags: [functional-analysis, math556]
---
← [[§51 Compact Operators]] · ↑ [[· 10 Compact Operators]] · [[§53 Approximation by Operators of Finite Rank]] →

*Stage: maps — Thread: compactness $\times$ functionals. $A$ is compact if and only if its transpose $A'$ is compact. One direction is the Arzelà–Ascoli theorem for functionals on the compact set $\overline{A(\overline{B(0,1)})}$; the other goes up to the second transpose, which extends $A$.*

*Lecture 25 (Thu Dec 3), first part. Source: handwritten notes of the lecture; there is no recording. The steps that the notes leave out, and the items marked as such, are filled in. The section was checked against Lax §21.1, §21.2 and §22.1. In the lecture the theorem is stated first and the proposition and the lemma are proved between the two steps of its proof; here they come first.*

For a matrix $A$, the transpose $A^T$ has the same rank, so the two are of finite rank together. Compact operators are limits of operators of finite rank in many spaces ([[§53 Approximation by Operators of Finite Rank|§53]]), and the question is whether compactness, too, passes between an operator $A \in \mathcal{L}(X, Y)$ and its transpose $A' \in \mathcal{L}(Y', X')$ (Definition [[§46 The Transpose#^def-46-1|§46.1]]). It does, in both directions. The norm of $A'\ell$ only sees the values of $\ell$ on the image of the unit ball, which is precompact when $A$ is compact; on a compact set a bounded sequence of functionals has a uniformly convergent subsequence. For the way back, the second transpose $A''$ is compact and extends $A$.

## Two Tools

The proof of Step 1 below applies the Arzelà–Ascoli theorem on a compact subset of a Banach space, not of $\mathbb{R}^n$ as in Theorem [[§51 Compact Operators#^thm-51-10|§51.10]].

> [!theorem] Theorem §52.1: Arzelà–Ascoli Theorem on a Compact Metric Space
> Let $(K, d)$ be a compact metric space and $\{g_n\}$ a sequence of continuous functions $g_n : K \to \mathbb{F}$ such that
>
> 1. (uniformly bounded) $\sup_n \max_{y \in K} |g_n(y)| < \infty$;
> 2. (equicontinuous) for every $\varepsilon > 0$ there is $\delta > 0$, independent of $n$, such that $|g_n(y_1) - g_n(y_2)| < \varepsilon$ for all $n$ whenever $d(y_1, y_2) < \delta$ (Definition [[§51 Compact Operators#^def-51-4|§51.4]], with $d(y_1, y_2)$ in place of $|x - y|$).
>
> Then there is a subsequence $\{g_{n_k}\}_{k=1}^\infty$ that converges uniformly on $K$; in particular, for every $\varepsilon > 0$ there is $N$ with $\max_{y \in K} |g_{n_j}(y) - g_{n_k}(y)| < \varepsilon$ for all $j, k > N$.
>
> *Source: not from lecture · stated, not proved*
>
> *Lax: §22.1, Thm 1 (for a compact Hausdorff space)*

^thm-52-1

> [!remark]- Connections
> - The version for a compact subset of $\mathbb{R}^n$: [[§51 Compact Operators#^thm-51-10|Thm. §51.10]], [[Arzelà–Ascoli Theorem]].
> - Finite nets in a compact metric space: [[§51 Compact Operators#^prop-51-1|Prop. §51.1]].

> [!proof]+ Proof (not given in this course)
> The proof sketched for Theorem [[§51 Compact Operators#^thm-51-10|§51.10]] uses of $\Omega \subset \mathbb{R}^n$ only that it is a compact metric space with a countable dense subset. A compact metric space $K$ has one. For each $k$ the open balls $B(y, \frac1k)$, $y \in K$, form an open cover of $K$ (Definition [[§20 Compactness and the Unit Ball#^def-20-3|§20.3]]; each ball is open, since for $z \in B(y, \frac1k)$ the ball $B(z, \frac1k - d(y, z))$ lies in $B(y, \frac1k)$, by the triangle inequality). By the definition of compactness (Definition [[§20 Compactness and the Unit Ball#^def-20-4|§20.4]]), finitely many of them, with centres in $K$, cover $K$. The centres of all these balls, $k = 1, 2, \ldots$, form a countable set, and it is dense: for $z \in K$ and $\varepsilon > 0$ take $k$ with $\frac1k < \varepsilon$; $z$ lies in one of the balls $B(y, \frac1k)$ chosen for this $k$, so $d(z, y) < \varepsilon$.

^pf-52-1

*Uses:* [[§51 Compact Operators#^thm-51-10|§51.10]], [[§20 Compactness and the Unit Ball#^def-20-3|Def. §20.3]], [[§20 Compactness and the Unit Ball#^def-20-4|Def. §20.4]]

> [!theorem] Lemma §52.2: The Canonical Image of a Banach Space is Closed
> Let $X$ be a Banach space and $i : X \to X''$ the isometric embedding of Proposition [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]]. Then $i(X)$ is a closed linear subspace of $X''$, and it is a Banach space with the norm of $X''$.
>
> *Source: not from lecture · filled in*

^lem-52-2

> [!proof]+ Proof
> $i$ is linear, so $i(X)$ is a linear subspace of $X''$. *$i(X)$ is complete.* Let $\{i(x_n)\}$ be a Cauchy sequence in $i(X)$. Since $i$ is an isometry, $\|x_n - x_m\| = \|i(x_n) - i(x_m)\|$, so $\{x_n\}$ is Cauchy in $X$, and $x_n \to x$ for some $x \in X$, as $X$ is complete. Then $\|i(x_n) - i(x)\| = \|x_n - x\| \to 0$, so $i(x_n) \to i(x) \in i(X)$. *$i(X)$ is closed:* a complete subset of a normed linear space is closed (Lemma [[§12 Completeness#^lem-12-2|§12.2]]). (The same argument is Step 2 of the proof of Theorem [[§37 Separable Duals and Reflexive Spaces#^thm-37-9|§37.9]].)

^pf-52-2

*Uses:* [[§12 Completeness#^lem-12-2|§12.2]], [[§37 Separable Duals and Reflexive Spaces#^thm-37-9|§37.9]]

> [!remark]- Connections
> - The same argument is Step 2 of the proof that $X$ is reflexive if and only if $X'$ is: [[§37 Separable Duals and Reflexive Spaces#^thm-37-9|Thm. §37.9]].

## The Second Transpose Extends the Operator

The plan for the converse direction of Schauder's theorem (Step 2 below) is to apply the first direction to $A'$:

$$
A' \in \mathcal{C}(Y', X') \implies A'' \in \mathcal{C}(X'', Y'') \overset{?}{\implies} A \in \mathcal{C}(X, Y) .
$$

The question mark is answered by regarding $A''$ as an extension of $A$.

> [!theorem] Proposition §52.3: The Second Transpose Extends the Operator
> Let $X, Y$ be normed linear spaces, $T \in \mathcal{L}(X, Y)$, and let $i : X \to X''$ and $j : Y \to Y''$ be the isometric embeddings (Proposition [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]]). Then
>
> $$
> j(Tx) = T''(i(x)) \qquad \text{for all } x \in X ,
> $$
>
> that is, $T''$ can be regarded as an extension of $T$ from $X$ to $X''$.
>
> *Source: Lecture 25*

^prop-52-3

> [!proof]+ Proof
> *The pairings.* For $u \in X$ and $m \in X'$ write $\langle u, m \rangle = m(u)$, and for $m \in X'$ and $\eta \in X''$ write $\langle m, \eta \rangle = \eta(m)$; likewise for $Y$. By the definition of $i$ (Proposition [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]]),
>
> $$
> \langle u, m \rangle = m(u) = i(u)(m) = \langle m, i(u) \rangle \qquad \text{for } u \in X,\ m \in X' ,
> $$
>
> and in the same way $\langle v, \ell \rangle = \langle \ell, j(v) \rangle$ for $v \in Y$, $\ell \in Y'$.
>
> Let $x \in X$ and $\ell \in Y'$. By the definition of the transpose (Definition [[§46 The Transpose#^def-46-1|§46.1]]), $\langle Tx, \ell \rangle = \langle x, T'\ell \rangle$. Rewrite both sides with the identity just shown: on the left with $v = Tx \in Y$, on the right with $u = x$ and $m = T'\ell \in X'$:
>
> $$
> \langle Tx, \ell \rangle = \langle \ell, j(Tx) \rangle , \qquad \langle x, T'\ell \rangle = \langle T'\ell, i(x) \rangle .
> $$
>
> The transpose of $T' \in \mathcal{L}(Y', X')$ is $T'' \in \mathcal{L}(X'', Y'')$, defined by $\langle T'\ell, \eta \rangle = \langle \ell, T''\eta \rangle$ for $\ell \in Y'$, $\eta \in X''$. With $\eta = i(x)$,
>
> $$
> \langle \ell, j(Tx) \rangle = \langle T'\ell, i(x) \rangle = \langle \ell, T''(i(x)) \rangle \qquad \text{for all } \ell \in Y',\ x \in X .
> $$
>
> So the two elements $j(Tx)$ and $T''(i(x))$ of $Y'' = (Y')'$ take the same value at every $\ell \in Y'$; they are the same functional: $j(Tx) = T''(i(x))$.

^pf-52-3

*Uses:* [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|§37.5]], [[§46 The Transpose#^def-46-1|Def. §46.1]]

> [!remark]- Connections
> - Transpose and canonical embedding: [[§46 The Transpose#^def-46-1|Def. §46.1]], [[§37 Separable Duals and Reflexive Spaces#^prop-37-5|Prop. §37.5]].
> - Used again for the spectrum of the transpose: [[§54 The Spectrum of the Transpose#^prop-54-2|Prop. §54.2]]; method: [[Functional Analysis Problem-Solving Techniques#^rem-t41|Technique 41]].

![[m556-52-1.svg]]

Left: Proposition [[§52 Schauder's Theorem#^prop-52-3|§52.3]] as a commuting square: going right then down equals going down then right. Right: $X$ sits in $X''$ as the closed subspace $i(X)$ (Lemma [[§52 Schauder's Theorem#^lem-52-2|§52.2]]), and $T''$ restricted to it is $T$, read through $i$ and $j$. (Not from lecture; figure added.)

> [!theorem] Lemma §52.4: Restriction of a Compact Operator
> Let $X, Y$ be Banach spaces and $X_0$ a closed linear subspace of $X$. If $A \in \mathcal{C}(X, Y)$, then the restriction $A|_{X_0} : X_0 \to Y$ is compact.
>
> *Source: Lecture 25*
>
> *Lax: §21.1, Thm 2(i)*

^lem-52-4

> [!proof]+ Proof
> $X_0$ is a Banach space: a Cauchy sequence in $X_0$ converges in $X$, and its limit lies in $X_0$ because $X_0$ is closed. So Definition [[§51 Compact Operators#^def-51-2|§51.2]] applies to $A|_{X_0}$. Let $\{x_n\}$ be a bounded sequence in $X_0$. It is a bounded sequence in $X$, so, $A$ being compact, there is a subsequence $\{x_{n_k}\}$ such that $\{A x_{n_k}\} = \{A|_{X_0} x_{n_k}\}$ converges in $Y$. So $A|_{X_0}$ is compact.

^pf-52-4

*Uses:* [[§51 Compact Operators#^def-51-2|Def. §51.2]]

## Schauder's Theorem

> [!theorem] Theorem §52.5: Schauder's Theorem
> Let $X, Y$ be Banach spaces and $A \in \mathcal{L}(X, Y)$. Then $A \in \mathcal{C}(X, Y)$ if and only if $A' \in \mathcal{C}(Y', X')$.
>
> *Source: Lecture 25*
>
> *Lax: §21.2, Thm 7*

^thm-52-5

> [!proof]+ Proof
> $X'$ and $Y'$ are Banach spaces (Corollary [[§31 Dual Spaces#^cor-31-1|§31.1]]), so Definition [[§51 Compact Operators#^def-51-2|§51.2]] applies to $A' \in \mathcal{L}(Y', X')$ (Proposition [[§46 The Transpose#^prop-46-7|§46.7]](1)).
>
> **Step 1: $A \in \mathcal{C}(X, Y) \Rightarrow A' \in \mathcal{C}(Y', X')$.**
>
> *Idea.* Let $\{\ell_n\}$ be a sequence in $Y'$ with $\|\ell_n\| \le 1$. What has to be shown is that some subsequence $\{A'\ell_{n_j}\}_{j=1}^\infty$ converges in $X'$; since $X'$ is complete, it is enough that $\{A'\ell_{n_j}\}$ is Cauchy in $X'$. By the definition of the norm of $X'$ (Proposition [[§30 Boundedness and Continuity#^prop-30-1|§30.1]](a); the supremum over $\|x\| \le 1$ is the same as over $\|x\| = 1$, since $m(0) = 0$ and $|m(x)| = \|x\|\, |m(x/\|x\|)| \le |m(x/\|x\|)|$ for $0 < \|x\| \le 1$) and of $A'$ (Definition [[§46 The Transpose#^def-46-1|§46.1]]),
>
> $$
> \|A'\ell_n - A'\ell_m\| = \sup_{\substack{x \in X \\ \|x\| \le 1}} \bigl| (A'\ell_n - A'\ell_m)(x) \bigr| = \sup_{\substack{x \in X \\ \|x\| \le 1}} |\ell_n(Ax) - \ell_m(Ax)| = \sup_{y \in A(\overline{B(0,1)})} |\ell_n(y) - \ell_m(y)| .
> $$
>
> So what is needed is that the $\ell_n$ converge uniformly on the set $A(\overline{B(0,1)})$, along a subsequence: a job for the Arzelà–Ascoli theorem.
>
> *Proof.* Since $A \in \mathcal{C}(X, Y)$, the set $A(\overline{B(0,1)})$ is precompact in $Y$ (Proposition [[§51 Compact Operators#^prop-51-4|§51.4]](3); the closed unit ball is bounded).
> Let $K = \overline{A(\overline{B(0,1)})}$; it is compact (Proposition [[§51 Compact Operators#^prop-51-1|§51.1]], (1) $\Rightarrow$ (2)), a compact metric space with the distance $\|y_1 - y_2\|$ of $Y$. Let $\{\ell_n\}_{n=1}^\infty$ be a bounded sequence in $Y'$. Without loss of generality $\|\ell_n\| \le 1$ for all $n$ (if $c = \sup_n \|\ell_n\| > 0$, replace $\ell_n$ by $\ell_n / c$; a subsequence along which $A'(\ell_n / c)$ converges is one along which $A'\ell_n$ converges; if $c = 0$, all $\ell_n = 0$). Each $\ell_n$, restricted to $K$, is a continuous function on $K$. What has to be shown is that the sequence $\{\ell_n\}$ is uniformly bounded and equicontinuous on $K$.
>
> *Uniformly bounded.* For $y \in K$, $|\ell_n(y)| \le \|\ell_n\|\, \|y\| \le \|y\|$, so
>
> $$
> \sup_{y \in K} |\ell_n(y)| \le \sup_{y \in K} \|y\| < \infty \qquad \text{for all } n ,
> $$
>
> since the compact set $K$ is bounded (Lemma [[§51 Compact Operators#^lem-51-2|§51.2]]). So $\{\ell_n\}$ is uniformly bounded on $K$.
>
> *Equicontinuous.* Let $\varepsilon > 0$. For all $y_1, y_2 \in K$ and all $n$,
>
> $$
> |\ell_n(y_1) - \ell_n(y_2)| = |\ell_n(y_1 - y_2)| \le \|\ell_n\|\, \|y_1 - y_2\| \le \|y_1 - y_2\| < \varepsilon \qquad \text{provided } \|y_1 - y_2\| < \varepsilon ,
> $$
>
> so $\delta = \varepsilon$ works, independently of $n$.
>
> By the Arzelà–Ascoli theorem (Theorem [[§52 Schauder's Theorem#^thm-52-1|§52.1]]) there is a subsequence $\{\ell_{n_j}\}$ which is Cauchy in $C(K)$: for every $\varepsilon > 0$ there is $N > 0$ such that for all $j, k > N$,
>
> $$
> \sup_{y \in K} |\ell_{n_j}(y) - \ell_{n_k}(y)| < \varepsilon .
> $$
>
> Since $A(\overline{B(0,1)}) \subset K$, the identity of the Idea gives, for $j, k > N$,
>
> $$
> \|A'\ell_{n_j} - A'\ell_{n_k}\| = \sup_{\substack{x \in X \\ \|x\| \le 1}} |\ell_{n_j}(Ax) - \ell_{n_k}(Ax)| = \sup_{y \in A(\overline{B(0,1)})} |\ell_{n_j}(y) - \ell_{n_k}(y)| \le \sup_{y \in K} |\ell_{n_j}(y) - \ell_{n_k}(y)| < \varepsilon .
> $$
>
> So $\{A'\ell_{n_j}\}$ is Cauchy in $X'$, and it converges since $X'$ is complete. Every bounded sequence $\{\ell_n\}$ in $Y'$ thus has a subsequence whose image under $A'$ converges: $A' \in \mathcal{C}(Y', X')$ (Definition [[§51 Compact Operators#^def-51-2|§51.2]]).
>
> **Step 2: $A' \in \mathcal{C}(Y', X') \Rightarrow A \in \mathcal{C}(X, Y)$.** Step 1, applied to the operator $A' \in \mathcal{C}(Y', X')$ between the Banach spaces $Y'$ and $X'$, gives $A'' = (A')' \in \mathcal{C}(X'', Y'')$. By Lemma [[§52 Schauder's Theorem#^lem-52-2|§52.2]], $i(X)$ is a closed linear subspace of $X''$, so by Lemma [[§52 Schauder's Theorem#^lem-52-4|§52.4]] the restriction $A''|_{i(X)} : i(X) \to Y''$ is compact. By Proposition [[§52 Schauder's Theorem#^prop-52-3|§52.3]] this restriction is $A$, read through $i$ and $j$: $A''(i(x)) = j(Ax)$. Hence $A \in \mathcal{C}(X, Y)$.
> In detail: let $\{x_n\}$ be a bounded sequence in $X$. Since $\|i(x_n)\| = \|x_n\|$, $\{i(x_n)\}$ is a bounded sequence in $i(X)$, so a subsequence $\{A''(i(x_{n_k}))\} = \{j(A x_{n_k})\}$ converges in $Y''$, and is Cauchy there. As $j$ is an isometry, $\|A x_{n_k} - A x_{n_l}\| = \|j(A x_{n_k}) - j(A x_{n_l})\|$, so $\{A x_{n_k}\}$ is Cauchy in $Y$, and it converges since $Y$ is complete.

^pf-52-5

*Uses:* [[§31 Dual Spaces#^cor-31-1|§31.1]], [[§51 Compact Operators#^def-51-2|Def. §51.2]], [[§46 The Transpose#^prop-46-7|§46.7]], [[§30 Boundedness and Continuity#^prop-30-1|§30.1]], [[§46 The Transpose#^def-46-1|Def. §46.1]], [[§51 Compact Operators#^prop-51-4|§51.4]], [[§51 Compact Operators#^prop-51-1|§51.1]], [[§51 Compact Operators#^lem-51-2|§51.2]], [[§52 Schauder's Theorem#^thm-52-1|§52.1]], [[§52 Schauder's Theorem#^lem-52-2|§52.2]], [[§52 Schauder's Theorem#^lem-52-4|§52.4]], [[§52 Schauder's Theorem#^prop-52-3|§52.3]]

> [!remark]- Connections
> - Methods: [[Functional Analysis Problem-Solving Techniques#^rem-t40|Technique 40]] (Step 1), [[Functional Analysis Problem-Solving Techniques#^rem-t41|Technique 41]] (Step 2).
> - Precompact sets and their closures: [[§51 Compact Operators#^prop-51-1|Prop. §51.1]]; compactness through the unit ball: [[§51 Compact Operators#^prop-51-4|Prop. §51.4]].
> - Next: an operator and its transpose have the same spectrum, [[§54 The Spectrum of the Transpose#^thm-54-4|Thm. §54.4]].

![[m556-52-2.svg]]

Step 1 of the proof of Schauder's theorem. A compact $A$ maps the closed unit ball to a set with compact closure $K$. On $K$ the functionals $\ell_n$, $\|\ell_n\| \le 1$, are functions that are bounded by $\max_K \|y\|$ and have slopes at most $1$ (drawn schematically over a line); by the Arzelà–Ascoli theorem a subsequence converges uniformly on $K$, and uniform convergence on $K$ is convergence of $A'\ell_n$ in the norm of $X'$. (Not from lecture; figure added.)

> [!example] Example §52.1: The Transpose of an Operator of Finite Rank Has the Same Rank
> Let $X, Y$ be normed linear spaces and $A \in \mathcal{L}(X, Y)$ with $\dim R(A) = r < \infty$ (for Banach spaces $X, Y$: $A \in \mathcal{F}(X, Y)$, Definition [[§51 Compact Operators#^def-51-3|§51.3]]). Then $\dim R(A') = r$. Since $Y'$ and $X'$ are Banach spaces (Corollary [[§31 Dual Spaces#^cor-31-1|§31.1]]), $A' \in \mathcal{F}(Y', X') \subset \mathcal{C}(Y', X')$, in agreement with Schauder's theorem.
>
> *Source: not from lecture · filled in*

^ex-52-1

> [!proof]+ Proof
> For $\ell \in Y'$ and $x \in X$, $(A'\ell)(x) = \ell(Ax)$ depends only on the values of $\ell$ on $R(A)$. Let $e_1, \ldots, e_r$ be a basis of $R(A)$ and write $Ax = \sum_{k=1}^r c_k(x)\, e_k$; the coefficients $c_k(x)$ are uniquely determined, and $x \mapsto c_k(x)$ is linear. Then
>
> $$
> (A'\ell)(x) = \ell\Bigl( \sum_{k=1}^r c_k(x)\, e_k \Bigr) = \sum_{k=1}^r \ell(e_k)\, c_k(x) ,
> $$
>
> so $A'\ell = \sum_{k=1}^r \ell(e_k)\, c_k$ for every $\ell \in Y'$: $R(A') \subset \operatorname{span}\{c_1, \ldots, c_r\}$. (If $r = 0$, then $A = 0$, $A' = 0$ and there is nothing more to show; let $r \ge 1$.)
>
> *Each $c_k$ lies in $R(A')$.* The coordinate functional $\varphi_k\bigl( \sum_{m=1}^r a_m e_m \bigr) = a_k$ is linear on the finite-dimensional normed space $R(A)$, hence bounded (Proposition [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^prop-26-1|§26.1]]). By Hahn–Banach (Theorem [[§36 Duality in Normed Spaces#^thm-36-1|§36.1]]) it extends to some $\ell_k \in Y'$, so $\ell_k(e_m) = \delta_{km}$. By the display, $A'\ell_k = \sum_{m=1}^r \ell_k(e_m)\, c_m = c_k$. So $c_k \in X'$ and $c_k \in R(A')$, and with the inclusion above, $R(A') = \operatorname{span}\{c_1, \ldots, c_r\}$.
>
> *The $c_k$ are linearly independent.* Since $e_m \in R(A)$, there is $x_m \in X$ with $Ax_m = e_m$; by the uniqueness of the coefficients, $c_k(x_m) = \delta_{km}$. If $\sum_{k=1}^r b_k c_k = 0$, evaluating at $x_m$ gives $b_m = 0$, for $m = 1, \ldots, r$. Hence $\dim R(A') = r$.
>
> $X'$ and $Y'$ are Banach spaces (Corollary [[§31 Dual Spaces#^cor-31-1|§31.1]]), so $A' \in \mathcal{F}(Y', X')$ (Definition [[§51 Compact Operators#^def-51-3|§51.3]]), and $A'$ is compact by Proposition [[§51 Compact Operators#^prop-51-6|§51.6]].

^pf-ex-52-1

*Uses:* [[§26 Bounded Linear Functionals and the Riesz Representation Theorem#^prop-26-1|§26.1]], [[§36 Duality in Normed Spaces#^thm-36-1|§36.1]], [[§31 Dual Spaces#^cor-31-1|§31.1]], [[§51 Compact Operators#^def-51-3|Def. §51.3]], [[§51 Compact Operators#^prop-51-6|§51.6]]

> [!remark]- Connections
> - Operators of finite rank are compact: [[§51 Compact Operators#^prop-51-6|Prop. §51.6]]; [[All Norms on a Finite-Dimensional Space Are Equivalent]].

