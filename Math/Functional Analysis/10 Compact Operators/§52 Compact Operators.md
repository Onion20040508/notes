---
type: section
subject: "[[Functional Analysis]]"
chapter: 10
section: 52
tags: [functional-analysis, math556]
---
← [[§51 The Spectral Radius]] · ↑ [[· 10 Compact Operators]] · [[§53 Integral Operators, Weak Convergence and Compact Embeddings]] →

*Stage: maps — Thread: compactness. A compact operator maps bounded sets to precompact sets: bounded sequences get convergent subsequences after the operator is applied. Operators of finite rank and their limits in the operator norm are compact; on an infinite-dimensional space a compact operator is not invertible.*

*Lecture 24 (Tue Dec 1). Source: handwritten notes of the lecture from classmates; there is no recording. The steps that the notes leave out, and the items marked as such, are filled in. The section was checked against Lax Ch. 21, §22.1 and §22.2. In the lecture the criteria for precompactness and the two reformulations of the definition of a compact operator are remarks; here they are propositions with proofs.*

In an infinite-dimensional space a bounded sequence need not have a convergent subsequence (Theorem [[§20 Compactness and the Unit Ball#^thm-20-5|§20.5]]). Chapter [[· 8 Weak Convergence|Chapter 8]] recovered a convergent subsequence by weakening the notion of convergence. This section keeps convergence in the norm and restricts the operators instead: a compact operator is one that sends every bounded sequence to a sequence with a convergent subsequence. Such operators are the closest relatives of matrices among the operators on a Banach space.

## Precompact Sets

> [!definition] Definition §52.1: Precompact Set
> Let $(X, d)$ be a complete metric space and $S \subset X$. The set $S$ is **precompact** if every sequence $\{x_n\}_{n=1}^\infty$ in $S$ has a subsequence $\{x_{n_k}\}_{k=1}^\infty$ which converges to a point in $X$.
>
> *Lax: Ch. 21, opening, criterion (a) (there ``precompact'' is defined by: the closure is compact)*

^def-52-1

> [!remark]- Connections
> - Compact and sequentially compact sets: [[§20 Compactness and the Unit Ball#^def-20-1|Def. §20.1]], [[§20 Compactness and the Unit Ball#^def-20-4|Def. §20.4]]; they agree in metric spaces, [[§20 Compactness and the Unit Ball#^thm-20-1|Thm. §20.1]].
> - In $\mathbb{R}^n$: closed and bounded sets are compact, [[Heine–Borel Theorem]]; bounded sequences have convergent subsequences, [[Bolzano–Weierstrass Theorem]].

The limit is required to lie in $X$, not in $S$: this is the difference from a sequentially compact set (Definition [[§20 Compactness and the Unit Ball#^def-20-1|§20.1]]). Every subset of a precompact set is precompact.

> [!theorem] Proposition §52.1: Criteria for Precompactness
> Let $(X, d)$ be a complete metric space and $S \subset X$. The following are equivalent:
>
> 1. $S$ is precompact;
> 2. the closure $\overline{S}$ is compact, that is, sequentially compact (Definition [[§20 Compactness and the Unit Ball#^def-20-1|§20.1]]); by Theorem [[§20 Compactness and the Unit Ball#^thm-20-1|§20.1]] this is the same as compactness by open covers;
> 3. for every $\varepsilon > 0$ there are finitely many balls $B(y_1, \varepsilon), \ldots, B(y_N, \varepsilon)$ such that $S \subset \bigcup_{i=1}^N B(y_i, \varepsilon)$.
>
> *Lax: Ch. 21, opening, criteria (a) and (b)*

^prop-52-1

> [!proof]+ Proof
> If $S = \varnothing$ all three statements hold; let $S \neq \varnothing$.
>
> (1) $\Rightarrow$ (2). Let $\{x_n\}$ be a sequence in $\overline{S}$. For each $n$ choose $s_n \in S$ with $d(s_n, x_n) < \frac1n$. By (1) a subsequence $\{s_{n_k}\}$ converges to some $x \in X$. Then $d(x_{n_k}, x) \le d(x_{n_k}, s_{n_k}) + d(s_{n_k}, x) \to 0$, and $x \in \overline{S}$ because $\overline{S}$ is closed. So $\overline{S}$ is sequentially compact (Definition [[§20 Compactness and the Unit Ball#^def-20-1|§20.1]]).
>
> (2) $\Rightarrow$ (1). A sequence in $S$ is a sequence in the sequentially compact set $\overline{S}$, so it has a subsequence converging to a point of $\overline{S} \subset X$ (Definition [[§20 Compactness and the Unit Ball#^def-20-1|§20.1]]).
>
> (1) $\Rightarrow$ (3). Suppose (3) fails: there is $\varepsilon_0 > 0$ such that no finite number of balls of radius $\varepsilon_0$ covers $S$. Take $y_1 \in S$. Then $B(y_1, \varepsilon_0) \not\supset S$, so take $y_2 \in S \setminus B(y_1, \varepsilon_0)$. Again $B(y_1, \varepsilon_0) \cup B(y_2, \varepsilon_0) \not\supset S$. Continuing, when $y_1, \ldots, y_n$ are chosen, $B(y_1, \varepsilon_0) \cup \cdots \cup B(y_n, \varepsilon_0) \not\supset S$, and we take
>
> $$
> y_{n+1} \in S \setminus \bigcup_{i=1}^n B(y_i, \varepsilon_0) .
> $$
>
> Then $d(y_i, y_j) \ge \varepsilon_0$ for all $i \neq j$. No subsequence of $\{y_n\}$ is a Cauchy sequence, so none converges, and $S$ is not precompact.
>
> (3) $\Rightarrow$ (1). Let $\{x_n\}$ be a sequence in $S$. Cover $S$ by finitely many balls of radius $1$; one of them contains $x_n$ for infinitely many $n$, which gives a subsequence $\{x^{(1)}_n\}$ lying in one ball of radius $1$. Cover $S$ by finitely many balls of radius $\frac12$; one of them contains infinitely many terms of $\{x^{(1)}_n\}$, which gives a subsequence $\{x^{(2)}_n\}$ of $\{x^{(1)}_n\}$ lying in one ball of radius $\frac12$. Continuing, for every $k$ there is a subsequence $\{x^{(k)}_n\}$ of $\{x^{(k-1)}_n\}$ lying in one ball of radius $\frac1k$. Let $z_k = x^{(k)}_k$ be the diagonal sequence; it is a subsequence of $\{x_n\}$, and for $j, m \ge k$ both $z_j$ and $z_m$ are terms of $\{x^{(k)}_n\}$, so $d(z_j, z_m) < \frac2k$. Thus $\{z_k\}$ is a Cauchy sequence, and it converges to a point of $X$ because $X$ is complete.

^pf-52-1

*Uses:* [[§20 Compactness and the Unit Ball#^def-20-1|Def. §20.1]]

> [!remark]- Connections
> - The diagonal subsequence: [[Functional Analysis Problem-Solving Techniques#^rem-t31|Technique 31]]; finite nets: [[Functional Analysis Problem-Solving Techniques#^rem-t39|Technique 39]].

![[m556-51-1.svg]]

Left: criterion (3), a finite cover by balls of radius $\varepsilon$, for every $\varepsilon > 0$. Right: if some $\varepsilon_0$ admits no finite cover, the construction in the proof gives points $y_1, y_2, \ldots$ of $S$ (the rectangle) at mutual distance at least $\varepsilon_0$. Dashed: the balls $B(y_i, \varepsilon_0)$; each new point lies outside all earlier balls. (Not from lecture; figure added.)

> [!theorem] Lemma §52.2: Precompact Sets are Bounded
> Let $X$ be a Banach space and $S \subset X$ precompact. Then $S$ is bounded: there is $M < \infty$ with $\|x\| \le M$ for all $x \in S$.

^lem-52-2

> [!proof]+ Proof
> Choose $\varepsilon = 1$ in Proposition [[§52 Compact Operators#^prop-52-1|§52.1]](3): there are finitely many balls such that
>
> $$
> S \subset \bigcup_{i=1}^N B(y_i, 1) .
> $$
>
> For $x \in S$ there is $y_i$ with $\|x - y_i\| < 1$, so
>
> $$
> \|x\| \le \|x - y_i\| + \|y_i\| \le 1 + \|y_i\| \le 1 + \max_{1 \le i \le N} \|y_i\| .
> $$
>
> Choose $M := 1 + \max_{1 \le i \le N} \|y_i\| < \infty$. Then $\|x\| \le M$ for all $x \in S$.

^pf-52-2

*Uses:* [[§52 Compact Operators#^prop-52-1|§52.1]]

> [!theorem] Lemma §52.3: Bounded Sets in Finite Dimensions are Precompact
> Let $Y$ be a Banach space, $F \subset Y$ a finite-dimensional linear subspace, and $S \subset F$ a bounded set. Then $S$ is precompact in $Y$.
>
> *Source: filled in*

^lem-52-3

> [!proof]+ Proof
> If $F = \{0\}$ there is nothing to prove. Otherwise let $e_1, \ldots, e_d$ be a basis of $F$ and write $x = \sum_{i=1}^d a_i(x)\, e_i$ for $x \in F$. On the finite-dimensional space $F$ the norm of $Y$ is equivalent to $\|x\|_1 = \sum_{i=1}^d |a_i(x)|$ (Theorem [[§14 New Normed Spaces from Old#^thm-14-4|§14.4]]): there are $c, C > 0$ with $c\, \|x\|_1 \le \|x\| \le C\, \|x\|_1$ for $x \in F$. Let $\{x_n\}$ be a sequence in $S$, with $\|x_n\| \le R$ for all $n$. Then $|a_i(x_n)| \le \|x_n\|_1 \le \frac{R}{c}$ for every $i$ and $n$: the $d$ coordinate sequences are bounded sequences of numbers. Applying the [[Bolzano–Weierstrass Theorem|Bolzano–Weierstrass theorem]] $d$ times, each time to a subsequence of the previous one, gives a subsequence $\{x_{n_k}\}$ whose coordinates converge, $a_i(x_{n_k}) \to \alpha_i$ for $i = 1, \ldots, d$. With $x_0 = \sum_i \alpha_i e_i \in F \subset Y$,
>
> $$
> \|x_{n_k} - x_0\| \le C\, \|x_{n_k} - x_0\|_1 = C \sum_{i=1}^d |a_i(x_{n_k}) - \alpha_i| \to 0 .
> $$
>
> So every sequence in $S$ has a subsequence that converges to a point of $Y$.

^pf-52-3

*Uses:* [[§14 New Normed Spaces from Old#^thm-14-4|§14.4]]

> [!example] Example §52.1: The Unit Ball: Precompact Only in Finite Dimensions
> Let $X$ be a Banach space and $B(0,1) = \{ x \in X : \|x\| < 1 \}$.
>
> 1. If $\dim X < \infty$, then $B(0,1)$ is precompact, by Lemma [[§52 Compact Operators#^lem-52-3|§52.3]] with $F = X$.
> 2. If $\dim X = \infty$, then $B(0,1)$ is bounded and not precompact. Indeed, the closure of $B(0,1)$ is the closed unit ball $\{ x : \|x\| \le 1 \}$: the closed unit ball is closed because the norm is continuous (Proposition [[§11 Normed Linear Spaces#^prop-11-4|§11.4]]), and a point $x$ with $\|x\| = 1$ is the limit of $(1 - \frac1n)\, x \in B(0,1)$. The closed unit ball is not sequentially compact: the proof of Theorem [[§20 Compactness and the Unit Ball#^thm-20-5|§20.5]] gives a sequence in it with no convergent subsequence. So (2) of Proposition [[§52 Compact Operators#^prop-52-1|§52.1]] fails, and by (1) $\Rightarrow$ (2) there, $B(0,1)$ is not precompact.
>
> So the converse of Lemma [[§52 Compact Operators#^lem-52-2|§52.2]] holds exactly in finite dimensions. In $\ell^2$ the unit vectors $e_n$ make this concrete: $\|e_n - e_m\| = \sqrt2$ for $n \neq m$, so $\{e_n\}$ is a bounded sequence without a convergent subsequence.
>
> *Source: not from lecture · filled in*

^ex-52-1

> [!remark]- Connections
> - [[The Unit Ball of an Infinite-Dimensional Space Is Not Compact]]; in finite dimensions, [[All Norms on a Finite-Dimensional Space Are Equivalent]].

## Compact Operators

> [!definition] Definition §52.2: Compact Operator
> Let $X, Y$ be Banach spaces and $A : X \to Y$ a linear operator. $A$ is a **compact operator** if for every bounded sequence $\{x_n\}_{n=1}^\infty \subset X$ there is a subsequence $\{x_{n_k}\}_{k=1}^\infty$ such that the sequence of images $\{A x_{n_k}\}_{k=1}^\infty$ converges in $Y$. We write $A \in \mathcal{C}(X, Y)$.
>
> *Lax: §21.1, Definition (there: the image of the unit ball is precompact)*

^def-52-2

> [!remark]- Connections
> - The other way to recover convergent subsequences, by weakening convergence: [[§43 Weak Convergence|§43]], [[Eberlein's Theorem]].
> - In finite dimensions every linear map is compact ([[§52 Compact Operators#^prop-52-6|Prop. §52.6]]).

> [!theorem] Proposition §52.4: Compactness through the Image of the Unit Ball
> Let $X, Y$ be Banach spaces and $A : X \to Y$ a linear operator. The following are equivalent:
>
> 1. $A$ is compact;
> 2. $A(B(0,1))$ is precompact in $Y$, where $B(0,1) = \{ x \in X : \|x\| < 1 \}$;
> 3. for every bounded set $B \subset X$, $A(B)$ is precompact in $Y$.
>
> *Lax: §21.1, Definition*

^prop-52-4

> [!proof]+ Proof
> (1) $\Rightarrow$ (3). Let $B \subset X$ be bounded and $\{y_n\}$ a sequence in $A(B)$, say $y_n = A x_n$ with $x_n \in B$. The sequence $\{x_n\}$ is bounded, so by (1) a subsequence $\{A x_{n_k}\} = \{y_{n_k}\}$ converges in $Y$. So $A(B)$ is precompact (Definition [[§52 Compact Operators#^def-52-1|§52.1]]).
>
> (3) $\Rightarrow$ (2). The ball $B(0,1)$ is a bounded set.
>
> (2) $\Rightarrow$ (1). Let $\{x_n\}$ be a bounded sequence in $X$, $\|x_n\| \le R$ with $R > 0$. Then $u_n = \frac{1}{2R}\, x_n \in B(0,1)$, so $\{A u_n\}$ is a sequence in the precompact set $A(B(0,1))$, and a subsequence $\{A u_{n_k}\}$ converges in $Y$, to $y$ say. By linearity $A x_{n_k} = 2R\, A u_{n_k} \to 2R\, y$.

^pf-52-4

*Uses:* [[§52 Compact Operators#^def-52-1|Def. §52.1]]

> [!theorem] Proposition §52.5: Properties of Compact Operators
> Assume $X, Y$ are Banach spaces over $\mathbb{F}$ ($\mathbb{F} = \mathbb{C}$ or $\mathbb{R}$).
>
> 1. If $A \in \mathcal{C}(X, Y)$, then $A \in \mathcal{L}(X, Y)$.
> 2. If $A_1, A_2 \in \mathcal{C}(X, Y)$ and $c_1, c_2 \in \mathbb{F}$, then $c_1 A_1 + c_2 A_2 \in \mathcal{C}(X, Y)$.
> 3. $\mathcal{C}(X, Y)$ is a closed subset of $\mathcal{L}(X, Y)$: if $A_n \in \mathcal{C}(X, Y)$, $A \in \mathcal{L}(X, Y)$ and $\lim_{n \to \infty} \|A_n - A\| = 0$, then $A \in \mathcal{C}(X, Y)$.
> 4. Let $Z$ be a Banach space. If $A \in \mathcal{C}(X, Y)$ and $M \in \mathcal{L}(Y, Z)$, then $MA \in \mathcal{C}(X, Z)$. If $A \in \mathcal{C}(X, Y)$ and $T \in \mathcal{L}(Z, X)$, then $AT \in \mathcal{C}(Z, Y)$.
>
> *Lax: §21.1, Thm 1*

^prop-52-5

> [!proof]+ Proof
> (1) Let $A \in \mathcal{C}(X, Y)$. The closed unit ball $\overline{B(0,1)}$ is a bounded set, so $A(\overline{B(0,1)})$ is precompact (Proposition [[§52 Compact Operators#^prop-52-4|§52.4]](3)), and a precompact set is bounded (Lemma [[§52 Compact Operators#^lem-52-2|§52.2]]):
>
> $$
> C := \sup_{\|x\| \le 1} \|Ax\| = \sup_{y \in A(\overline{B(0,1)})} \|y\| < \infty .
> $$
>
> For $x \neq 0$ the vector $x / \|x\|$ has norm $1$, so by linearity $\|Ax\| = \|x\|\, \bigl\| A\bigl( x / \|x\| \bigr) \bigr\| \le C\, \|x\|$; for $x = 0$ this holds as well. So $A$ is bounded (Definition [[§30 Boundedness and Continuity#^def-30-2|§30.2]]), that is, $A \in \mathcal{L}(X, Y)$, and $\|A\| \le C$ (Definition [[§30 Boundedness and Continuity#^def-30-3|§30.3]]).
>
> (2) Let $\{x_n\}$ be a bounded sequence in $X$. Since $A_1$ is compact, there is a subsequence $\{x_{n_k}\}$ with $A_1 x_{n_k} \to y_1$ in $Y$. The sequence $\{x_{n_k}\}$ is still bounded, and $A_2$ is compact, so there is a further subsequence $\{x_{n_{k_j}}\}$ with $A_2 x_{n_{k_j}} \to y_2$. Along this subsequence $A_1 x_{n_{k_j}} \to y_1$ as well, so $(c_1 A_1 + c_2 A_2) x_{n_{k_j}} \to c_1 y_1 + c_2 y_2$. The operator $c_1 A_1 + c_2 A_2$ is linear, so it is compact.
>
> (3) Let $A_n \in \mathcal{C}(X, Y)$ and $A \in \mathcal{L}(X, Y)$, and assume $\lim_{n \to \infty} \|A_n - A\|_{\mathcal{L}(X, Y)} = 0$. *What has to be shown:* $A \in \mathcal{C}(X, Y)$, that is, $A(B(0,1))$ is precompact (Proposition [[§52 Compact Operators#^prop-52-4|§52.4]](2)); by Proposition [[§52 Compact Operators#^prop-52-1|§52.1]](3) it suffices to show that for every $\varepsilon > 0$ there are finitely many balls with $A(B(0,1)) \subset \bigcup_{i=1}^N B(y_i, \varepsilon)$.
>
> Let $\varepsilon > 0$ be given. There is $A_k$ such that
>
> $$
> \sup_{\|x\| \le 1} \|A_k x - A x\| = \|A_k - A\|_{\mathcal{L}(X, Y)} < \frac{\varepsilon}{2} .
> $$
>
> Since $A_k$ is compact, $A_k(B(0,1))$ is precompact (Proposition [[§52 Compact Operators#^prop-52-4|§52.4]](2)), so by Proposition [[§52 Compact Operators#^prop-52-1|§52.1]], (1) $\Rightarrow$ (3), applied with the radius $\frac{\varepsilon}{2}$, there are $y_1, \ldots, y_N \in Y$ with
>
> $$
> A_k(B(0,1)) \subset \bigcup_{i=1}^N B\bigl( y_i, \tfrac{\varepsilon}{2} \bigr) .
> $$
>
> Now let $x \in B(0,1)$. Then $\|Ax - A_k x\| < \frac{\varepsilon}{2}$, and $A_k x$ lies in the cover, so there is $y_j$ with $\|A_k x - y_j\| < \frac{\varepsilon}{2}$. By the triangle inequality
>
> $$
> \|Ax - y_j\| \le \|Ax - A_k x\| + \|A_k x - y_j\| < \varepsilon .
> $$
>
> So for any $x \in B(0,1)$ we can choose some $y_j \in \{ y_1, \ldots, y_N \}$ with $\|Ax - y_j\| < \varepsilon$, that is,
>
> $$
> A(B(0,1)) \subset \bigcup_{i=1}^N B(y_i, \varepsilon) .
> $$
>
> (4) *$MA$.* Let $\{x_n\}$ be a bounded sequence in $X$. There is a subsequence with $A x_{n_k} \to y$ in $Y$, and $M$ is continuous, so $MA x_{n_k} \to My$ in $Z$. *$AT$.* Let $\{z_n\}$ be a bounded sequence in $Z$, $\|z_n\| \le R$. Then $\|T z_n\| \le \|T\|\, R$, so $\{T z_n\}$ is a bounded sequence in $X$, and since $A$ is compact there is a subsequence with $A(T z_{n_k})$ convergent in $Y$. Both $MA$ and $AT$ are linear.

^pf-52-5

*Uses:* [[§52 Compact Operators#^prop-52-4|§52.4]], [[§52 Compact Operators#^lem-52-2|§52.2]], [[§30 Boundedness and Continuity#^def-30-2|Def. §30.2]], [[§30 Boundedness and Continuity#^def-30-3|Def. §30.3]], [[§52 Compact Operators#^prop-52-1|§52.1]]

> [!remark]- Connections
> - Operator norm and products: [[§30 Boundedness and Continuity#^prop-30-1|Prop. §30.1]], [[§47 The Transpose#^prop-47-13|Prop. §47.13]](1).
> - Consequence for the spectrum: a compact operator on an infinite-dimensional space is not invertible, so $0 \in \sigma(A)$ ([[§49 The Resolvent and the Spectrum#^def-49-3|Def. §49.3]]).

> [!remark] Remark: A Closed Ideal
> By (1)–(3), $\mathcal{C}(X, Y)$ is a closed linear subspace of the Banach space $\mathcal{L}(X, Y)$, hence itself a Banach space in the operator norm. For $Y = X$, part (4) says that the product of a compact operator with any bounded operator, on either side, is compact: in the language of algebra the compact operators form a closed two-sided ideal of $\mathcal{L}(X, X)$, as Lax remarks after his Theorem 1. In particular a compact operator on an infinite-dimensional space has no bounded inverse (Corollary [[§52 Compact Operators#^cor-52-8|§52.8]] below).

^rem-52-1

## Operators of Finite Rank

> [!definition] Definition §52.3: Operator of Finite Rank
> Let $X, Y$ be Banach spaces and $A \in \mathcal{L}(X, Y)$. If $\dim R(A) < \infty$, then $A$ is said to be of **finite rank**. We write $A \in \mathcal{F}(X, Y)$.
>
> *Lax: §21.1, Exercise 2 (there such a map is called degenerate)*

^def-52-3

> [!remark]- Connections
> - In finite dimensions: range and rank of a linear map, [[§8 Null Spaces and Ranges#^ladr-3-16|LADR 3.16]].

> [!theorem] Proposition §52.6: Operators of Finite Rank are Compact
> Let $X, Y$ be Banach spaces and $A \in \mathcal{L}(X, Y)$. If $\dim R(A) < \infty$, then $A \in \mathcal{C}(X, Y)$.
>
> *Lax: §21.1, Exercise 2*

^prop-52-6

> [!proof]+ Proof
> Assume $\dim R(A) = d < \infty$. For $\|x\| < 1$, $\|Ax\| \le \|A\|$, so $A(B(0,1))$ is a bounded set in the finite-dimensional space $R(A)$. A bounded set in a finite-dimensional subspace is precompact in $Y$ (Lemma [[§52 Compact Operators#^lem-52-3|§52.3]]). So $A(B(0,1))$ is precompact in $Y$, and $A$ is compact by Proposition [[§52 Compact Operators#^prop-52-4|§52.4]](2).

^pf-52-6

*Uses:* [[§52 Compact Operators#^lem-52-3|§52.3]], [[§52 Compact Operators#^prop-52-4|§52.4]]

The proof can also be read through criterion (2) of Proposition [[§52 Compact Operators#^prop-52-1|§52.1]]. The range $R(A)$ is a finite-dimensional subspace of $Y$, hence closed in $Y$ (Corollary [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]]), so the closure of $A(B(0,1))$ in $Y$ lies in $R(A)$. This closure is bounded: each of its points is a limit of points $Ax$ with $\|Ax\| \le \|A\|$, so it has norm at most $\|A\|$ (Proposition [[§11 Normed Linear Spaces#^prop-11-4|§11.4]]). By Lemma [[§52 Compact Operators#^lem-52-3|§52.3]], with $F = R(A)$, a sequence in the closure has a subsequence that converges in $Y$, and the limit lies in the closure because the closure is closed. So the closure of $A(B(0,1))$ is sequentially compact: in a finite-dimensional space a closed and bounded set is compact. In an infinite-dimensional space “closed and bounded” does not give compactness (Example [[§52 Compact Operators#^ex-52-1|§52.1]]).

> [!theorem] Corollary §52.7: Limits of Operators of Finite Rank are Compact
> Let $X, Y$ be Banach spaces, $A \in \mathcal{L}(X, Y)$, and $A_n \in \mathcal{F}(X, Y)$ with $\|A_n - A\| \to 0$. Then $A \in \mathcal{C}(X, Y)$.
>
> *Source: not from lecture · filled in*

^cor-52-7

> [!proof]+ Proof
> Each $A_n$ is compact (Proposition [[§52 Compact Operators#^prop-52-6|§52.6]]), and a limit in the operator norm of compact operators is compact (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](3)).

^pf-52-7

*Uses:* [[§52 Compact Operators#^prop-52-6|§52.6]], [[§52 Compact Operators#^prop-52-5|§52.5]]

> [!example] Example §52.2: The Identity is Compact Only in Finite Dimensions
> Let $X$ be a Banach space and $I : X \to X$ the identity. Then $I(B(0,1)) = B(0,1)$, so by Proposition [[§52 Compact Operators#^prop-52-4|§52.4]](2) $I$ is compact if and only if the unit ball is precompact, that is, if and only if $\dim X < \infty$ (Example [[§52 Compact Operators#^ex-52-1|§52.1]]). So on an infinite-dimensional space there are bounded operators that are not compact, and $\mathcal{C}(X, X) \neq \mathcal{L}(X, X)$.
>
> *Source: not from lecture · filled in*

^ex-52-2

> [!example] Example §52.3: A Diagonal Operator on $\ell^2$
> Let $d = (d_1, d_2, \ldots)$ be a bounded sequence of numbers and $D : \ell^2 \to \ell^2$, $D(a_1, a_2, \ldots) = (d_1 a_1, d_2 a_2, \ldots)$. Then $D \in \mathcal{L}(\ell^2, \ell^2)$ with $\|D\| = \sup_j |d_j|$: $D$ is linear, and for $a \in \ell^2$, $\|Da\|^2 = \sum_j |d_j|^2 |a_j|^2 \le \bigl( \sup_j |d_j| \bigr)^2 \|a\|^2$, so $Da \in \ell^2$ and $\|D\| \le \sup_j |d_j|$; and $\|D e_j\| = |d_j|$ for every $j$ gives $\|D\| \ge \sup_j |d_j|$. Moreover:
>
> 1. If $d_j \to 0$, then $D$ is compact. Let $D_N a = (d_1 a_1, \ldots, d_N a_N, 0, 0, \ldots)$. The range of $D_N$ lies in the span of $e_1, \ldots, e_N$, so $D_N$ is of finite rank, and
>
> $$
> \|(D - D_N) a\|^2 = \sum_{j > N} |d_j|^2 |a_j|^2 \le \Bigl( \sup_{j > N} |d_j| \Bigr)^2 \|a\|^2 , \qquad \text{so} \qquad \|D - D_N\| \le \sup_{j > N} |d_j| \to 0 .
> $$
>
> By Corollary [[§52 Compact Operators#^cor-52-7|§52.7]], $D$ is compact.
> 2. If $d_j \not\to 0$, then $D$ is not compact. There are $\delta > 0$ and indices $j_1 < j_2 < \cdots$ with $|d_{j_k}| \ge \delta$. The sequence $\{e_{j_k}\}$ is bounded, and $\|D e_{j_k} - D e_{j_m}\|^2 = |d_{j_k}|^2 + |d_{j_m}|^2 \ge 2\delta^2$ for $k \neq m$, so $\{D e_{j_k}\}$ has no convergent subsequence.
>
> For $d_j = \frac1j$ the image of the unit ball is squeezed more and more in the directions $e_j$ with large $j$; this is how a compact operator makes room for a finite cover by small balls.
>
> *Source: not from lecture · filled in*

^ex-52-3

![[m556-51-2.svg]]

A compact operator flattens the unit ball. For the diagonal operator of Example [[§52 Compact Operators#^ex-52-3|§52.3]] the image is thin in all but finitely many directions, so finitely many small balls cover it; the unit ball itself, round in infinitely many directions, has no such cover. (Not from lecture; figure added.)

> [!theorem] Corollary §52.8: A Compact Operator on an Infinite-Dimensional Space Has No Bounded Inverse
> Let $X$ be an infinite-dimensional Banach space and $K \in \mathcal{C}(X, X)$. Then there is no $B \in \mathcal{L}(X, X)$ with $BK = I$; in particular $K$ does not have a bounded inverse, and $K$ is not invertible. For $X$ over $\mathbb{C}$: $0 \in \sigma(K)$.
>
> *Source: HW13, Problem 1 · filled in*
>
> *Lax: §21.2, Exercise 5*

^cor-52-8

> [!proof]+ Proof
> Assume $B \in \mathcal{L}(X, X)$ and $BK = I$. By Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](4), the product of the compact $K$ with the bounded $B$ on the left is compact: $I = BK \in \mathcal{C}(X, X)$. This contradicts Example [[§52 Compact Operators#^ex-52-2|§52.2]], since $\dim X = \infty$. A bounded inverse $K^{-1}$ would be such a $B$. If $K$ were invertible (one-to-one and onto), its inverse would be bounded by Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]; so $K$ is not invertible, and $0 \in \sigma(K)$ by Definition [[§49 The Resolvent and the Spectrum#^def-49-3|§49.3]], as $0 \cdot I - K = -K$.

^pf-52-8

*Uses:* [[§52 Compact Operators#^prop-52-5|§52.5]], [[§52 Compact Operators#^ex-52-2|Ex. §52.2]], [[§39 Solving Mx = y#^thm-39-2|§39.2]], [[§49 The Resolvent and the Spectrum#^def-49-3|Def. §49.3]]

> [!theorem] Proposition §52.9: A Bounded Operator with Closed Infinite-Dimensional Range is Not Compact
> Let $X, U$ be Banach spaces and $M \in \mathcal{L}(X, U)$. If $R(M)$ is closed and $\dim R(M) = \infty$, then $M$ is not compact.
>
> *Source: HW13, Problem 2 · filled in*

^prop-52-9

> [!proof]+ Proof
> $R(M)$ is a closed linear subspace of the Banach space $U$, hence a Banach space $V$ (a Cauchy sequence in $V$ converges in $U$, and its limit lies in $V$). As a map $M : X \to V$, $M$ is bounded and onto, so by Theorem [[§41 The Open Mapping Theorem and Its Consequences#^thm-41-1|§41.1]] there is $\delta > 0$ with
>
> $$
> B_V(0, \delta) = \{ v \in V : \|v\| < \delta \} \subset M\bigl( B(0, 1) \bigr) .
> $$
>
> Assume $M$ is compact. Then $M(B(0,1))$ is precompact in $U$ (Proposition [[§52 Compact Operators#^prop-52-4|§52.4]](2)), so its subset $B_V(0, \delta)$ is precompact, and the limits of its convergent subsequences lie in the closed set $V$. Scaling by $\frac1\delta$ preserves this: every sequence $\{v_n\}$ in the open unit ball of $V$ has $\{\delta v_n\} \subset B_V(0, \delta)$, so a subsequence $\delta v_{n_k}$ converges, and so does $v_{n_k}$. So the unit ball of the Banach space $V$ is precompact, and $\dim V < \infty$ by Example [[§52 Compact Operators#^ex-52-1|§52.1]], contrary to the hypothesis.

^pf-52-9

*Uses:* [[§41 The Open Mapping Theorem and Its Consequences#^thm-41-1|§41.1]], [[§52 Compact Operators#^prop-52-4|§52.4]], [[§52 Compact Operators#^ex-52-1|Ex. §52.1]]

So the range of a compact operator is either finite-dimensional or not closed. Example: the range of the diagonal operator of Example [[§52 Compact Operators#^ex-52-3|§52.3]] with $d_j = \frac1j$ is dense in $\ell^2$ (it contains every $e_j$) but not all of $\ell^2$ (it misses $(1, \frac12, \frac13, \ldots)$), so it is not closed.

> [!example] Example §52.4: A Strong Limit of Compact Operators Need Not be Compact
> On $\ell^2$ let $P_n(x_1, x_2, \ldots) = (x_1, \ldots, x_n, 0, 0, \ldots)$. Then each $P_n$ is compact, $P_n \to I$ strongly, and $I$ is not compact. So $\mathcal{C}(\ell^2, \ell^2)$ is closed under limits in the operator norm (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](3)) but not under strong limits.
>
> *Source: HW13, Problem 4 · filled in*
>
> *Lax: §21.2, Exercise 8*

^ex-52-4

> [!proof]+ Proof
> $P_n$ is linear with $\|P_n x\| \le \|x\|$, and $R(P_n) = \operatorname{span}\{e_1, \ldots, e_n\}$ has dimension $n$; so $P_n$ is of finite rank and compact (Proposition [[§52 Compact Operators#^prop-52-6|§52.6]]). For $x \in \ell^2$, $\|P_n x - x\|^2 = \sum_{j > n} |x_j|^2 \to 0$, the tail of a convergent series; so $P_n x \to x$ for every $x$, i.e. $P_n \to I$ strongly (Definition [[§46 Convergence of Operators#^def-46-2|§46.2]]). $I$ is not compact on the infinite-dimensional space $\ell^2$ (Example [[§52 Compact Operators#^ex-52-2|§52.2]]). The convergence is not uniform: $\|(I - P_n) e_{n+1}\| = 1$, so $\|I - P_n\| = 1$ for every $n$.

^pf-ex-52-4

*Uses:* [[§52 Compact Operators#^prop-52-6|§52.6]], [[§46 Convergence of Operators#^def-46-2|Def. §46.2]], [[§52 Compact Operators#^ex-52-2|Ex. §52.2]]
