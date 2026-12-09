---
type: section
subject: "[[Functional Analysis]]"
chapter: 10
section: 51
tags: [functional-analysis, math556]
---
← [[§50 The Spectral Radius]] · ↑ [[· 10 Compact Operators]] · [[§52 Schauder's Theorem]] →

*Stage: maps — Thread: compactness. A compact operator maps bounded sets to precompact sets: bounded sequences get convergent subsequences after the operator is applied. Operators of finite rank, their limits, and integral operators with continuous kernel are compact; a compact operator turns weak convergence into strong convergence.*

*Lecture 24 (Tue Dec 1). Source: handwritten notes of the lecture from classmates; there is no recording. The steps that the notes leave out, and the items marked as such, are filled in. The section was checked against Lax Ch. 21, §22.1 and §22.2. In the lecture the criteria for precompactness and the two reformulations of the definition of a compact operator are remarks; here they are propositions with proofs.*

In an infinite-dimensional space a bounded sequence need not have a convergent subsequence (Theorem [[§20 Compactness and the Unit Ball#^thm-20-5|§20.5]]). Chapter [[· 8 Weak Convergence|Chapter 8]] recovered a convergent subsequence by weakening the notion of convergence. This section keeps convergence in the norm and restricts the operators instead: a compact operator is one that sends every bounded sequence to a sequence with a convergent subsequence. Such operators are the closest relatives of matrices among the operators on a Banach space.

## Precompact Sets

> [!definition] Definition §51.1: Precompact Set
> Let $(X, d)$ be a complete metric space and $S \subset X$. The set $S$ is **precompact** if every sequence $\{x_n\}_{n=1}^\infty$ in $S$ has a subsequence $\{x_{n_k}\}_{k=1}^\infty$ which converges to a point in $X$.
>
> *Lax: Ch. 21, opening, criterion (a) (there ``precompact'' is defined by: the closure is compact)*

^def-51-1

> [!remark]- Connections
> - Compact and sequentially compact sets: [[§20 Compactness and the Unit Ball#^def-20-1|Def. §20.1]], [[§20 Compactness and the Unit Ball#^def-20-4|Def. §20.4]]; they agree in metric spaces, [[§20 Compactness and the Unit Ball#^thm-20-1|Thm. §20.1]].
> - In $\mathbb{R}^n$: closed and bounded sets are compact, [[Heine–Borel Theorem]]; bounded sequences have convergent subsequences, [[Bolzano–Weierstrass Theorem]].

The limit is required to lie in $X$, not in $S$: this is the difference from a sequentially compact set (Definition [[§20 Compactness and the Unit Ball#^def-20-1|§20.1]]). Every subset of a precompact set is precompact.

> [!theorem] Proposition §51.1: Criteria for Precompactness
> Let $(X, d)$ be a complete metric space and $S \subset X$. The following are equivalent:
>
> 1. $S$ is precompact;
> 2. the closure $\overline{S}$ is compact, that is, sequentially compact (Definition [[§20 Compactness and the Unit Ball#^def-20-1|§20.1]]); by Theorem [[§20 Compactness and the Unit Ball#^thm-20-1|§20.1]] this is the same as compactness by open covers;
> 3. for every $\varepsilon > 0$ there are finitely many balls $B(y_1, \varepsilon), \ldots, B(y_N, \varepsilon)$ such that $S \subset \bigcup_{i=1}^N B(y_i, \varepsilon)$.
>
> *Lax: Ch. 21, opening, criteria (a) and (b)*

^prop-51-1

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

^pf-51-1

*Uses:* [[§20 Compactness and the Unit Ball#^def-20-1|Def. §20.1]]

> [!remark]- Connections
> - The diagonal subsequence: [[Functional Analysis Problem-Solving Techniques#^rem-t31|Technique 31]]; finite nets: [[Functional Analysis Problem-Solving Techniques#^rem-t39|Technique 39]].

![[m556-51-1.svg]]

Left: criterion (3), a finite cover by balls of radius $\varepsilon$, for every $\varepsilon > 0$. Right: if some $\varepsilon_0$ admits no finite cover, the construction in the proof gives points $y_1, y_2, \ldots$ of $S$ (the rectangle) at mutual distance at least $\varepsilon_0$. Dashed: the balls $B(y_i, \varepsilon_0)$; each new point lies outside all earlier balls. (Not from lecture; figure added.)

> [!theorem] Lemma §51.2: Precompact Sets are Bounded
> Let $X$ be a Banach space and $S \subset X$ precompact. Then $S$ is bounded: there is $M < \infty$ with $\|x\| \le M$ for all $x \in S$.

^lem-51-2

> [!proof]+ Proof
> Choose $\varepsilon = 1$ in Proposition [[§51 Compact Operators#^prop-51-1|§51.1]](3): there are finitely many balls such that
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

^pf-51-2

*Uses:* [[§51 Compact Operators#^prop-51-1|§51.1]]

> [!theorem] Lemma §51.3: Bounded Sets in Finite Dimensions are Precompact
> Let $Y$ be a Banach space, $F \subset Y$ a finite-dimensional linear subspace, and $S \subset F$ a bounded set. Then $S$ is precompact in $Y$.
>
> *Source: filled in*

^lem-51-3

> [!proof]+ Proof
> If $F = \{0\}$ there is nothing to prove. Otherwise let $e_1, \ldots, e_d$ be a basis of $F$ and write $x = \sum_{i=1}^d a_i(x)\, e_i$ for $x \in F$. On the finite-dimensional space $F$ the norm of $Y$ is equivalent to $\|x\|_1 = \sum_{i=1}^d |a_i(x)|$ (Theorem [[§14 New Normed Spaces from Old#^thm-14-4|§14.4]]): there are $c, C > 0$ with $c\, \|x\|_1 \le \|x\| \le C\, \|x\|_1$ for $x \in F$. Let $\{x_n\}$ be a sequence in $S$, with $\|x_n\| \le R$ for all $n$. Then $|a_i(x_n)| \le \|x_n\|_1 \le \frac{R}{c}$ for every $i$ and $n$: the $d$ coordinate sequences are bounded sequences of numbers. Applying the [[Bolzano–Weierstrass Theorem|Bolzano–Weierstrass theorem]] $d$ times, each time to a subsequence of the previous one, gives a subsequence $\{x_{n_k}\}$ whose coordinates converge, $a_i(x_{n_k}) \to \alpha_i$ for $i = 1, \ldots, d$. With $x_0 = \sum_i \alpha_i e_i \in F \subset Y$,
>
> $$
> \|x_{n_k} - x_0\| \le C\, \|x_{n_k} - x_0\|_1 = C \sum_{i=1}^d |a_i(x_{n_k}) - \alpha_i| \to 0 .
> $$
>
> So every sequence in $S$ has a subsequence that converges to a point of $Y$.

^pf-51-3

*Uses:* [[§14 New Normed Spaces from Old#^thm-14-4|§14.4]]

> [!example] Example §51.1: The Unit Ball: Precompact Only in Finite Dimensions
> Let $X$ be a Banach space and $B(0,1) = \{ x \in X : \|x\| < 1 \}$.
>
> 1. If $\dim X < \infty$, then $B(0,1)$ is precompact, by Lemma [[§51 Compact Operators#^lem-51-3|§51.3]] with $F = X$.
> 2. If $\dim X = \infty$, then $B(0,1)$ is bounded and not precompact. Indeed, the closure of $B(0,1)$ is the closed unit ball $\{ x : \|x\| \le 1 \}$: the closed unit ball is closed because the norm is continuous (Proposition [[§11 Normed Linear Spaces#^prop-11-4|§11.4]]), and a point $x$ with $\|x\| = 1$ is the limit of $(1 - \frac1n)\, x \in B(0,1)$. The closed unit ball is not sequentially compact: the proof of Theorem [[§20 Compactness and the Unit Ball#^thm-20-5|§20.5]] gives a sequence in it with no convergent subsequence. So (2) of Proposition [[§51 Compact Operators#^prop-51-1|§51.1]] fails, and by (1) $\Rightarrow$ (2) there, $B(0,1)$ is not precompact.
>
> So the converse of Lemma [[§51 Compact Operators#^lem-51-2|§51.2]] holds exactly in finite dimensions. In $\ell^2$ the unit vectors $e_n$ make this concrete: $\|e_n - e_m\| = \sqrt2$ for $n \neq m$, so $\{e_n\}$ is a bounded sequence without a convergent subsequence.
>
> *Source: not from lecture · filled in*

^ex-51-1

> [!remark]- Connections
> - [[The Unit Ball of an Infinite-Dimensional Space Is Not Compact]]; in finite dimensions, [[All Norms on a Finite-Dimensional Space Are Equivalent]].

## Compact Operators

> [!definition] Definition §51.2: Compact Operator
> Let $X, Y$ be Banach spaces and $A : X \to Y$ a linear operator. $A$ is a **compact operator** if for every bounded sequence $\{x_n\}_{n=1}^\infty \subset X$ there is a subsequence $\{x_{n_k}\}_{k=1}^\infty$ such that the sequence of images $\{A x_{n_k}\}_{k=1}^\infty$ converges in $Y$. We write $A \in \mathcal{C}(X, Y)$.
>
> *Lax: §21.1, Definition (there: the image of the unit ball is precompact)*

^def-51-2

> [!remark]- Connections
> - The other way to recover convergent subsequences, by weakening convergence: [[§43 Weak and Weak-Star Convergence|§43]], [[Eberlein's Theorem]].
> - In finite dimensions every linear map is compact ([[§51 Compact Operators#^prop-51-6|Prop. §51.6]]).

> [!theorem] Proposition §51.4: Compactness through the Image of the Unit Ball
> Let $X, Y$ be Banach spaces and $A : X \to Y$ a linear operator. The following are equivalent:
>
> 1. $A$ is compact;
> 2. $A(B(0,1))$ is precompact in $Y$, where $B(0,1) = \{ x \in X : \|x\| < 1 \}$;
> 3. for every bounded set $B \subset X$, $A(B)$ is precompact in $Y$.
>
> *Lax: §21.1, Definition*

^prop-51-4

> [!proof]+ Proof
> (1) $\Rightarrow$ (3). Let $B \subset X$ be bounded and $\{y_n\}$ a sequence in $A(B)$, say $y_n = A x_n$ with $x_n \in B$. The sequence $\{x_n\}$ is bounded, so by (1) a subsequence $\{A x_{n_k}\} = \{y_{n_k}\}$ converges in $Y$. So $A(B)$ is precompact (Definition [[§51 Compact Operators#^def-51-1|§51.1]]).
>
> (3) $\Rightarrow$ (2). The ball $B(0,1)$ is a bounded set.
>
> (2) $\Rightarrow$ (1). Let $\{x_n\}$ be a bounded sequence in $X$, $\|x_n\| \le R$ with $R > 0$. Then $u_n = \frac{1}{2R}\, x_n \in B(0,1)$, so $\{A u_n\}$ is a sequence in the precompact set $A(B(0,1))$, and a subsequence $\{A u_{n_k}\}$ converges in $Y$, to $y$ say. By linearity $A x_{n_k} = 2R\, A u_{n_k} \to 2R\, y$.

^pf-51-4

*Uses:* [[§51 Compact Operators#^def-51-1|Def. §51.1]]

> [!theorem] Proposition §51.5: Properties of Compact Operators
> Assume $X, Y$ are Banach spaces over $\mathbb{F}$ ($\mathbb{F} = \mathbb{C}$ or $\mathbb{R}$).
>
> 1. If $A \in \mathcal{C}(X, Y)$, then $A \in \mathcal{L}(X, Y)$.
> 2. If $A_1, A_2 \in \mathcal{C}(X, Y)$ and $c_1, c_2 \in \mathbb{F}$, then $c_1 A_1 + c_2 A_2 \in \mathcal{C}(X, Y)$.
> 3. $\mathcal{C}(X, Y)$ is a closed subset of $\mathcal{L}(X, Y)$: if $A_n \in \mathcal{C}(X, Y)$, $A \in \mathcal{L}(X, Y)$ and $\lim_{n \to \infty} \|A_n - A\| = 0$, then $A \in \mathcal{C}(X, Y)$.
> 4. Let $Z$ be a Banach space. If $A \in \mathcal{C}(X, Y)$ and $M \in \mathcal{L}(Y, Z)$, then $MA \in \mathcal{C}(X, Z)$. If $A \in \mathcal{C}(X, Y)$ and $T \in \mathcal{L}(Z, X)$, then $AT \in \mathcal{C}(Z, Y)$.
>
> *Lax: §21.1, Thm 1*

^prop-51-5

> [!proof]+ Proof
> (1) Let $A \in \mathcal{C}(X, Y)$. The closed unit ball $\overline{B(0,1)}$ is a bounded set, so $A(\overline{B(0,1)})$ is precompact (Proposition [[§51 Compact Operators#^prop-51-4|§51.4]](3)), and a precompact set is bounded (Lemma [[§51 Compact Operators#^lem-51-2|§51.2]]):
>
> $$
> C := \sup_{\|x\| \le 1} \|Ax\| = \sup_{y \in A(\overline{B(0,1)})} \|y\| < \infty .
> $$
>
> For $x \neq 0$ the vector $x / \|x\|$ has norm $1$, so by linearity $\|Ax\| = \|x\|\, \bigl\| A\bigl( x / \|x\| \bigr) \bigr\| \le C\, \|x\|$; for $x = 0$ this holds as well. So $A$ is bounded (Definition [[§30 Boundedness and Continuity#^def-30-2|§30.2]]), that is, $A \in \mathcal{L}(X, Y)$, and $\|A\| \le C$ (Definition [[§30 Boundedness and Continuity#^def-30-3|§30.3]]).
>
> (2) Let $\{x_n\}$ be a bounded sequence in $X$. Since $A_1$ is compact, there is a subsequence $\{x_{n_k}\}$ with $A_1 x_{n_k} \to y_1$ in $Y$. The sequence $\{x_{n_k}\}$ is still bounded, and $A_2$ is compact, so there is a further subsequence $\{x_{n_{k_j}}\}$ with $A_2 x_{n_{k_j}} \to y_2$. Along this subsequence $A_1 x_{n_{k_j}} \to y_1$ as well, so $(c_1 A_1 + c_2 A_2) x_{n_{k_j}} \to c_1 y_1 + c_2 y_2$. The operator $c_1 A_1 + c_2 A_2$ is linear, so it is compact.
>
> (3) Let $A_n \in \mathcal{C}(X, Y)$ and $A \in \mathcal{L}(X, Y)$, and assume $\lim_{n \to \infty} \|A_n - A\|_{\mathcal{L}(X, Y)} = 0$. *What has to be shown:* $A \in \mathcal{C}(X, Y)$, that is, $A(B(0,1))$ is precompact (Proposition [[§51 Compact Operators#^prop-51-4|§51.4]](2)); by Proposition [[§51 Compact Operators#^prop-51-1|§51.1]](3) it suffices to show that for every $\varepsilon > 0$ there are finitely many balls with $A(B(0,1)) \subset \bigcup_{i=1}^N B(y_i, \varepsilon)$.
>
> Let $\varepsilon > 0$ be given. There is $A_k$ such that
>
> $$
> \sup_{\|x\| \le 1} \|A_k x - A x\| = \|A_k - A\|_{\mathcal{L}(X, Y)} < \frac{\varepsilon}{2} .
> $$
>
> Since $A_k$ is compact, $A_k(B(0,1))$ is precompact (Proposition [[§51 Compact Operators#^prop-51-4|§51.4]](2)), so by Proposition [[§51 Compact Operators#^prop-51-1|§51.1]], (1) $\Rightarrow$ (3), applied with the radius $\frac{\varepsilon}{2}$, there are $y_1, \ldots, y_N \in Y$ with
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

^pf-51-5

*Uses:* [[§51 Compact Operators#^prop-51-4|§51.4]], [[§51 Compact Operators#^lem-51-2|§51.2]], [[§30 Boundedness and Continuity#^def-30-2|Def. §30.2]], [[§30 Boundedness and Continuity#^def-30-3|Def. §30.3]], [[§51 Compact Operators#^prop-51-1|§51.1]]

> [!remark]- Connections
> - Operator norm and products: [[§30 Boundedness and Continuity#^prop-30-1|Prop. §30.1]], [[§46 The Transpose#^prop-46-13|Prop. §46.13]](1).
> - Consequence for the spectrum: a compact operator on an infinite-dimensional space is not invertible, so $0 \in \sigma(A)$ ([[§48 The Resolvent and the Spectrum#^def-48-3|Def. §48.3]]).

> [!remark] Remark: A Closed Ideal
> By (1)–(3), $\mathcal{C}(X, Y)$ is a closed linear subspace of the Banach space $\mathcal{L}(X, Y)$, hence itself a Banach space in the operator norm. For $Y = X$, part (4) says that the product of a compact operator with any bounded operator, on either side, is compact: in the language of algebra the compact operators form a closed two-sided ideal of $\mathcal{L}(X, X)$, as Lax remarks after his Theorem 1. In particular a compact operator on an infinite-dimensional space has no bounded inverse (Corollary [[§51 Compact Operators#^cor-51-8|§51.8]] below).

^rem-51-1

## Operators of Finite Rank

> [!definition] Definition §51.3: Operator of Finite Rank
> Let $X, Y$ be Banach spaces and $A \in \mathcal{L}(X, Y)$. If $\dim R(A) < \infty$, then $A$ is said to be of **finite rank**. We write $A \in \mathcal{F}(X, Y)$.
>
> *Lax: §21.1, Exercise 2 (there such a map is called degenerate)*

^def-51-3

> [!remark]- Connections
> - In finite dimensions: range and rank of a linear map, [[§8 Null Spaces and Ranges#^ladr-3-16|LADR 3.16]].

> [!theorem] Proposition §51.6: Operators of Finite Rank are Compact
> Let $X, Y$ be Banach spaces and $A \in \mathcal{L}(X, Y)$. If $\dim R(A) < \infty$, then $A \in \mathcal{C}(X, Y)$.
>
> *Lax: §21.1, Exercise 2*

^prop-51-6

> [!proof]+ Proof
> Assume $\dim R(A) = d < \infty$. For $\|x\| < 1$, $\|Ax\| \le \|A\|$, so $A(B(0,1))$ is a bounded set in the finite-dimensional space $R(A)$. A bounded set in a finite-dimensional subspace is precompact in $Y$ (Lemma [[§51 Compact Operators#^lem-51-3|§51.3]]). So $A(B(0,1))$ is precompact in $Y$, and $A$ is compact by Proposition [[§51 Compact Operators#^prop-51-4|§51.4]](2).

^pf-51-6

*Uses:* [[§51 Compact Operators#^lem-51-3|§51.3]], [[§51 Compact Operators#^prop-51-4|§51.4]]

The proof can also be read through criterion (2) of Proposition [[§51 Compact Operators#^prop-51-1|§51.1]]. The range $R(A)$ is a finite-dimensional subspace of $Y$, hence closed in $Y$ (Corollary [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]]), so the closure of $A(B(0,1))$ in $Y$ lies in $R(A)$. This closure is bounded: each of its points is a limit of points $Ax$ with $\|Ax\| \le \|A\|$, so it has norm at most $\|A\|$ (Proposition [[§11 Normed Linear Spaces#^prop-11-4|§11.4]]). By Lemma [[§51 Compact Operators#^lem-51-3|§51.3]], with $F = R(A)$, a sequence in the closure has a subsequence that converges in $Y$, and the limit lies in the closure because the closure is closed. So the closure of $A(B(0,1))$ is sequentially compact: in a finite-dimensional space a closed and bounded set is compact. In an infinite-dimensional space “closed and bounded” does not give compactness (Example [[§51 Compact Operators#^ex-51-1|§51.1]]).

> [!theorem] Corollary §51.7: Limits of Operators of Finite Rank are Compact
> Let $X, Y$ be Banach spaces, $A \in \mathcal{L}(X, Y)$, and $A_n \in \mathcal{F}(X, Y)$ with $\|A_n - A\| \to 0$. Then $A \in \mathcal{C}(X, Y)$.
>
> *Source: not from lecture · filled in*

^cor-51-7

> [!proof]+ Proof
> Each $A_n$ is compact (Proposition [[§51 Compact Operators#^prop-51-6|§51.6]]), and a limit in the operator norm of compact operators is compact (Proposition [[§51 Compact Operators#^prop-51-5|§51.5]](3)).

^pf-51-7

*Uses:* [[§51 Compact Operators#^prop-51-6|§51.6]], [[§51 Compact Operators#^prop-51-5|§51.5]]

> [!example] Example §51.2: The Identity is Compact Only in Finite Dimensions
> Let $X$ be a Banach space and $I : X \to X$ the identity. Then $I(B(0,1)) = B(0,1)$, so by Proposition [[§51 Compact Operators#^prop-51-4|§51.4]](2) $I$ is compact if and only if the unit ball is precompact, that is, if and only if $\dim X < \infty$ (Example [[§51 Compact Operators#^ex-51-1|§51.1]]). So on an infinite-dimensional space there are bounded operators that are not compact, and $\mathcal{C}(X, X) \neq \mathcal{L}(X, X)$.
>
> *Source: not from lecture · filled in*

^ex-51-2

> [!example] Example §51.3: A Diagonal Operator on $\ell^2$
> Let $d = (d_1, d_2, \ldots)$ be a bounded sequence of numbers and $D : \ell^2 \to \ell^2$, $D(a_1, a_2, \ldots) = (d_1 a_1, d_2 a_2, \ldots)$. Then $D \in \mathcal{L}(\ell^2, \ell^2)$ with $\|D\| = \sup_j |d_j|$: $D$ is linear, and for $a \in \ell^2$, $\|Da\|^2 = \sum_j |d_j|^2 |a_j|^2 \le \bigl( \sup_j |d_j| \bigr)^2 \|a\|^2$, so $Da \in \ell^2$ and $\|D\| \le \sup_j |d_j|$; and $\|D e_j\| = |d_j|$ for every $j$ gives $\|D\| \ge \sup_j |d_j|$. Moreover:
>
> 1. If $d_j \to 0$, then $D$ is compact. Let $D_N a = (d_1 a_1, \ldots, d_N a_N, 0, 0, \ldots)$. The range of $D_N$ lies in the span of $e_1, \ldots, e_N$, so $D_N$ is of finite rank, and
>
> $$
> \|(D - D_N) a\|^2 = \sum_{j > N} |d_j|^2 |a_j|^2 \le \Bigl( \sup_{j > N} |d_j| \Bigr)^2 \|a\|^2 , \qquad \text{so} \qquad \|D - D_N\| \le \sup_{j > N} |d_j| \to 0 .
> $$
>
> By Corollary [[§51 Compact Operators#^cor-51-7|§51.7]], $D$ is compact.
> 2. If $d_j \not\to 0$, then $D$ is not compact. There are $\delta > 0$ and indices $j_1 < j_2 < \cdots$ with $|d_{j_k}| \ge \delta$. The sequence $\{e_{j_k}\}$ is bounded, and $\|D e_{j_k} - D e_{j_m}\|^2 = |d_{j_k}|^2 + |d_{j_m}|^2 \ge 2\delta^2$ for $k \neq m$, so $\{D e_{j_k}\}$ has no convergent subsequence.
>
> For $d_j = \frac1j$ the image of the unit ball is squeezed more and more in the directions $e_j$ with large $j$; this is how a compact operator makes room for a finite cover by small balls.
>
> *Source: not from lecture · filled in*

^ex-51-3

![[m556-51-2.svg]]

A compact operator flattens the unit ball. For the diagonal operator of Example [[§51 Compact Operators#^ex-51-3|§51.3]] the image is thin in all but finitely many directions, so finitely many small balls cover it; the unit ball itself, round in infinitely many directions, has no such cover. (Not from lecture; figure added.)

> [!theorem] Corollary §51.8: A Compact Operator on an Infinite-Dimensional Space Has No Bounded Inverse
> Let $X$ be an infinite-dimensional Banach space and $K \in \mathcal{C}(X, X)$. Then there is no $B \in \mathcal{L}(X, X)$ with $BK = I$; in particular $K$ does not have a bounded inverse, and $K$ is not invertible. For $X$ over $\mathbb{C}$: $0 \in \sigma(K)$.
>
> *Source: HW13, Problem 1 · filled in*
>
> *Lax: §21.2, Exercise 5*

^cor-51-8

> [!proof]+ Proof
> Assume $B \in \mathcal{L}(X, X)$ and $BK = I$. By Proposition [[§51 Compact Operators#^prop-51-5|§51.5]](4), the product of the compact $K$ with the bounded $B$ on the left is compact: $I = BK \in \mathcal{C}(X, X)$. This contradicts Example [[§51 Compact Operators#^ex-51-2|§51.2]], since $\dim X = \infty$. A bounded inverse $K^{-1}$ would be such a $B$. If $K$ were invertible (one-to-one and onto), its inverse would be bounded by Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]; so $K$ is not invertible, and $0 \in \sigma(K)$ by Definition [[§48 The Resolvent and the Spectrum#^def-48-3|§48.3]], as $0 \cdot I - K = -K$.

^pf-51-8

*Uses:* [[§51 Compact Operators#^prop-51-5|§51.5]], [[§51 Compact Operators#^ex-51-2|Ex. §51.2]], [[§39 Solving Mx = y#^thm-39-2|§39.2]], [[§48 The Resolvent and the Spectrum#^def-48-3|Def. §48.3]]

> [!theorem] Proposition §51.9: A Bounded Operator with Closed Infinite-Dimensional Range is Not Compact
> Let $X, U$ be Banach spaces and $M \in \mathcal{L}(X, U)$. If $R(M)$ is closed and $\dim R(M) = \infty$, then $M$ is not compact.
>
> *Source: HW13, Problem 2 · filled in*

^prop-51-9

> [!proof]+ Proof
> $R(M)$ is a closed linear subspace of the Banach space $U$, hence a Banach space $V$ (a Cauchy sequence in $V$ converges in $U$, and its limit lies in $V$). As a map $M : X \to V$, $M$ is bounded and onto, so by Theorem [[§41 The Open Mapping Theorem and Its Consequences#^thm-41-1|§41.1]] there is $\delta > 0$ with
>
> $$
> B_V(0, \delta) = \{ v \in V : \|v\| < \delta \} \subset M\bigl( B(0, 1) \bigr) .
> $$
>
> Assume $M$ is compact. Then $M(B(0,1))$ is precompact in $U$ (Proposition [[§51 Compact Operators#^prop-51-4|§51.4]](2)), so its subset $B_V(0, \delta)$ is precompact, and the limits of its convergent subsequences lie in the closed set $V$. Scaling by $\frac1\delta$ preserves this: every sequence $\{v_n\}$ in the open unit ball of $V$ has $\{\delta v_n\} \subset B_V(0, \delta)$, so a subsequence $\delta v_{n_k}$ converges, and so does $v_{n_k}$. So the unit ball of the Banach space $V$ is precompact, and $\dim V < \infty$ by Example [[§51 Compact Operators#^ex-51-1|§51.1]], contrary to the hypothesis.

^pf-51-9

*Uses:* [[§41 The Open Mapping Theorem and Its Consequences#^thm-41-1|§41.1]], [[§51 Compact Operators#^prop-51-4|§51.4]], [[§51 Compact Operators#^ex-51-1|Ex. §51.1]]

So the range of a compact operator is either finite-dimensional or not closed. Example: the range of the diagonal operator of Example [[§51 Compact Operators#^ex-51-3|§51.3]] with $d_j = \frac1j$ is dense in $\ell^2$ (it contains every $e_j$) but not all of $\ell^2$ (it misses $(1, \frac12, \frac13, \ldots)$), so it is not closed.

> [!example] Example §51.4: A Strong Limit of Compact Operators Need Not be Compact
> On $\ell^2$ let $P_n(x_1, x_2, \ldots) = (x_1, \ldots, x_n, 0, 0, \ldots)$. Then each $P_n$ is compact, $P_n \to I$ strongly, and $I$ is not compact. So $\mathcal{C}(\ell^2, \ell^2)$ is closed under limits in the operator norm (Proposition [[§51 Compact Operators#^prop-51-5|§51.5]](3)) but not under strong limits.
>
> *Source: HW13, Problem 4 · filled in*
>
> *Lax: §21.2, Exercise 8*

^ex-51-4

> [!proof]+ Proof
> $P_n$ is linear with $\|P_n x\| \le \|x\|$, and $R(P_n) = \operatorname{span}\{e_1, \ldots, e_n\}$ has dimension $n$; so $P_n$ is of finite rank and compact (Proposition [[§51 Compact Operators#^prop-51-6|§51.6]]). For $x \in \ell^2$, $\|P_n x - x\|^2 = \sum_{j > n} |x_j|^2 \to 0$, the tail of a convergent series; so $P_n x \to x$ for every $x$, i.e. $P_n \to I$ strongly (Definition [[§45 Convergence of Operators#^def-45-2|§45.2]]). $I$ is not compact on the infinite-dimensional space $\ell^2$ (Example [[§51 Compact Operators#^ex-51-2|§51.2]]). The convergence is not uniform: $\|(I - P_n) e_{n+1}\| = 1$, so $\|I - P_n\| = 1$ for every $n$.

^pf-ex-51-4

*Uses:* [[§51 Compact Operators#^prop-51-6|§51.6]], [[§45 Convergence of Operators#^def-45-2|Def. §45.2]], [[§51 Compact Operators#^ex-51-2|Ex. §51.2]]

## An Integral Operator with Continuous Kernel

> [!definition] Definition §51.4: Equicontinuous Sequence
> Let $\Omega \subset \mathbb{R}^n$ and let $\{g_n\}$ be a sequence of functions on $\Omega$. The sequence is **equicontinuous** if for every $\varepsilon > 0$ there is $\delta > 0$, independent of $n$, such that for all $x, y \in \Omega$ and all $n$,
>
> $$
> |x - y| < \delta \quad \Longrightarrow \quad |g_n(x) - g_n(y)| < \varepsilon .
> $$
>
> *Lax: §22.1, Definition (for a collection of functions on a Hausdorff space, point by point)*

^def-51-4

A single continuous function on a compact set satisfies this condition with a $\delta$ of its own. For an equicontinuous sequence one $\delta$ serves all the functions: they are continuous in an equal way.

> [!theorem] Theorem §51.10: Arzelà–Ascoli Theorem
> Let $\Omega$ be a compact subset of $\mathbb{R}^n$ and assume $\{g_n\}$ is a sequence in $C(\Omega)$ such that
>
> 1. (uniformly bounded) $\sup_n \|g_n\|_{C(\Omega)} < \infty$, where $\|g\|_{C(\Omega)} = \max_{x \in \Omega} |g(x)|$;
> 2. (equicontinuous) $\{g_n\}$ is equicontinuous (Definition [[§51 Compact Operators#^def-51-4|§51.4]]).
>
> Then there is a subsequence $\{g_{n_k}\}_{k=1}^\infty$ that converges in $C(\Omega)$.
>
> *Lax: §22.1, Thm 1 (for a compact Hausdorff space; no proof there either)*

^thm-51-10

> [!remark]- Connections
> - The proof uses the same diagonal process as [[Helly's Theorem]] ([[Functional Analysis Problem-Solving Techniques#^rem-t31|Technique 31]]).
> - Uniform continuity on compact sets: [[§19 Uniform Continuity]] (Single Variable Analysis).

> [!proof]+ Proof (not given in this course)
> The theorem was quoted in the lecture. A proof takes a countable dense subset of $\Omega$, extracts by a diagonal process a subsequence that converges at each of its points, and uses equicontinuity to show that this subsequence is uniformly Cauchy; see a text on real analysis.

^pf-51-10

In the language of this section the theorem says: a uniformly bounded, equicontinuous set of functions is precompact in $C(\Omega)$.

![[m556-51-3.svg]]

Left: an equicontinuous family, with slopes bounded by one constant. Right: the functions $\sin(mx)$ on $[0, 2\pi]$ are bounded by $1$ but oscillate faster and faster, so no $\delta$ serves all of them; uniform boundedness alone is not enough (Example [[§51 Compact Operators#^ex-51-5|§51.5]]). (Not from lecture; figure added.)

> [!example] Example §51.5: Uniformly Bounded but Not Equicontinuous: $\sin(mx)$
> On $[0, 2\pi]$ let $g_m(x) = \sin(mx)$, $m = 1, 2, \ldots$. Then $\{g_m\}$ is uniformly bounded in $C[0, 2\pi]$, it is not equicontinuous, and no subsequence of it converges in $C[0, 2\pi]$. So condition (2) of Theorem [[§51 Compact Operators#^thm-51-10|§51.10]] cannot be dropped.
>
> *Source: not from lecture · filled in*

^ex-51-5

> [!proof]+ Proof
> *Uniformly bounded.* $|g_m(x)| \le 1$ for all $m$ and all $x$.
>
> *Not equicontinuous.* Take $\varepsilon = 1$ in Definition [[§51 Compact Operators#^def-51-4|§51.4]] and let $\delta > 0$. Choose $m$ with $\frac{\pi}{2m} < \delta$. The points $x = 0$ and $y = \frac{\pi}{2m}$ lie in $[0, 2\pi]$ and $|x - y| < \delta$, but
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
> Strong convergence implies weak convergence (Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]](1)), so $g_{m_k} \rightharpoonup g$ in $L^2[0, 2\pi]$. By Example [[§43 Weak and Weak-Star Convergence#^ex-43-2|§43.2]], $\ell(g_m) \to 0$ for every $\ell \in (L^2[0, 2\pi])'$, hence also $\ell(g_{m_k}) \to 0$ along the subsequence: $g_{m_k} \rightharpoonup 0$. Weak limits are unique (Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]](2)), so $g = 0$ in $L^2$, that is, $\int_0^{2\pi} |g|^2\, dx = 0$. Since $g$ is continuous, $g(x) = 0$ for every $x$: if $g(x_0) \neq 0$, then $|g| \ge \frac12 |g(x_0)|$ on an interval of positive length $\lambda$ in $[0, 2\pi]$ around $x_0$, and $\int_0^{2\pi} |g|^2\, dx \ge \frac14 \lambda\, |g(x_0)|^2 > 0$. So $\max |g_{m_k}| = \max |g_{m_k} - g| \to 0$. But $\max_{[0, 2\pi]} |g_m| = |g_m(\frac{\pi}{2m})| = 1$ for every $m$, a contradiction.

^pf-ex-51-5

*Uses:* [[§51 Compact Operators#^def-51-4|Def. §51.4]], [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]], [[§43 Weak and Weak-Star Convergence#^ex-43-2|Ex. §43.2]]

> [!example] Example §51.6: An Integral Operator with Continuous Kernel is Compact
> Let $\Omega \subset \mathbb{R}^n$ be a compact subset and $K \in C(\Omega \times \Omega)$. Define
>
> $$
> A f(x) = \int_\Omega K(x, y)\, f(y)\, dy \qquad \text{for all } f \in C(\Omega) .
> $$
>
> Then $A \in \mathcal{C}\bigl( C(\Omega), C(\Omega) \bigr)$.
>
> *Lax: §22.2, Thms 3 and 3$'$*

^ex-51-6

> [!proof]+ Proof
> $C(\Omega)$ with the norm $\|f\|_{C(\Omega)} = \max_{x \in \Omega} |f(x)|$ is a Banach space, as Definition [[§51 Compact Operators#^def-51-2|§51.2]] requires: the proof of Theorem [[§12 Completeness#^thm-12-1|§12.1]] applies word for word with $[a,b]$ replaced by $\Omega$, the maximum being attained because a continuous function on the compact set $\Omega$ attains its maximum. Write $\|K\| = \max_{\Omega \times \Omega} |K|$, which exists because $K$ is continuous on the compact set $\Omega \times \Omega$, and $|\Omega| = \int_\Omega dy$ for the volume of $\Omega$, which is finite because $\Omega$ is bounded. Since $K$ is continuous on the compact set $\Omega \times \Omega \subset \mathbb{R}^n \times \mathbb{R}^n$, it is uniformly continuous: for every $\varepsilon > 0$ there is $\delta > 0$ such that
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
> *What has to be shown:* $\{A f_n\}$ has a convergent subsequence in $C(\Omega)$. By the Arzelà–Ascoli theorem (Theorem [[§51 Compact Operators#^thm-51-10|§51.10]]) it suffices to show that $\{A f_n\}$ is uniformly bounded and equicontinuous.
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
> for every $n$, with $\delta$ independent of $n$. So $\{A f_n\}$ is equicontinuous (Definition [[§51 Compact Operators#^def-51-4|§51.4]]).
>
> **Conclusion.** $\{A f_n\}$ is equicontinuous and uniformly bounded in $C(\Omega)$, so by the Arzelà–Ascoli theorem there is a subsequence $\{A f_{n_k}\}$ which converges in $C(\Omega)$. By Definition [[§51 Compact Operators#^def-51-2|§51.2]], $A$ is compact.

^pf-ex-51-6

*Uses:* [[§51 Compact Operators#^def-51-2|Def. §51.2]], [[§12 Completeness#^thm-12-1|§12.1]], [[§51 Compact Operators#^thm-51-10|§51.10]], [[§51 Compact Operators#^def-51-4|Def. §51.4]]

> [!remark] Remark: Why Integral Operators are Compact
> The proof uses nothing of $f_n$ except the bound $M$: the continuity of $A f_n$ comes entirely from the kernel. An integral operator with continuous kernel replaces a function by a weighted average, and averaging smooths; a bounded set of functions, however wildly oscillating, is mapped to functions that all vary at the same slow rate. The operators of this kind on $L^2$, with square integrable kernel, are the Hilbert–Schmidt operators (Definition [[§46 The Transpose#^def-46-4|§46.4]]); they are compact as well (Lax §22.2, Thm 4), which was not covered in the lecture. In contrast, multiplication by $t$ on $L^2[0,1]$ (Example [[§48 The Resolvent and the Spectrum#^ex-48-4|§48.4]]) does no averaging, and it is not compact (Example [[§51 Compact Operators#^ex-51-7|§51.7]] below): it shrinks the distances within an orthonormal sequence supported in $[\frac12, 1]$ at most by the factor $\frac12$.

^rem-51-2

> [!example] Example §51.7: Multiplication by $t$ on $L^2[0,1]$ is Not Compact
> The operator $M f(t) = t f(t)$ on $L^2[0,1]$ (Example [[§48 The Resolvent and the Spectrum#^ex-48-4|§48.4]]) is bounded and not compact.
>
> *Source: not from lecture · filled in*

^ex-51-7

> [!proof]+ Proof
> $M \in \mathcal{L}(L^2[0,1], L^2[0,1])$ by Example [[§48 The Resolvent and the Spectrum#^ex-48-4|§48.4]]. *What has to be shown:* there is a bounded sequence $\{f_n\}$ in $L^2[0,1]$ such that no subsequence of $\{M f_n\}$ converges (Definition [[§51 Compact Operators#^def-51-2|§51.2]]). For $n = 1, 2, \ldots$ let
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

^pf-ex-51-7

*Uses:* [[§48 The Resolvent and the Spectrum#^ex-48-4|Ex. §48.4]], [[§51 Compact Operators#^def-51-2|Def. §51.2]]

> [!remark]- Connections
> - The same kind of operator on $L^2$, with square integrable kernel: [[Hilbert–Schmidt Operators Are Bounded]], [[§46 The Transpose#^def-46-4|Def. §46.4]].
> - $C(\Omega)$ with the maximum norm: [[Continuous Functions with the Sup Norm Form a Banach Space]].

## Compact Operators and Weak Convergence

> [!theorem] Lemma §51.11: Bounded Operators Preserve Weak Convergence
> Let $X, Y$ be normed linear spaces, $A \in \mathcal{L}(X, Y)$, and $x_n \rightharpoonup x_0$ in $X$. Then $A x_n \rightharpoonup A x_0$ in $Y$.
>
> *Lax: §15.1, Exercise 2 (there with $U$ reflexive)*

^lem-51-11

> [!proof]+ Proof
> Let $\ell \in Y'$. *What has to be shown:* $\ell(A x_n) \to \ell(A x_0)$ in $\mathbb{F}$. With the transpose $A' \in \mathcal{L}(Y', X')$ (Definition [[§46 The Transpose#^def-46-1|§46.1]]),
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

^pf-51-11

*Uses:* [[§46 The Transpose#^def-46-1|Def. §46.1]]

> [!theorem] Proposition §51.12: Compact Operators Turn Weak Convergence into Strong Convergence
> Let $X, Y$ be Banach spaces and $A \in \mathcal{C}(X, Y)$. Assume $\{x_n\}_{n=1}^\infty \subset X$ and $x_n \rightharpoonup x_0$. Then $A x_n \to A x_0$ in $Y$.
>
> *Lax: §21.2, Thm 9 (its proof is Exercise 10(i))*

^prop-51-12

> [!proof]+ Proof
> **Step 1: $A x_n \rightharpoonup A x_0$ in $Y$.** A compact operator is bounded (Proposition [[§51 Compact Operators#^prop-51-5|§51.5]](1)), so this is Lemma [[§51 Compact Operators#^lem-51-11|§51.11]].
>
> **Step 2: strong convergence.** Since $x_n \rightharpoonup x_0$, $\{x_n\}$ is a bounded sequence in $X$ (Theorem [[§43 Weak and Weak-Star Convergence#^thm-43-6|§43.6]]). Hence $\{A x_n\}_{n=1}^\infty$ is precompact in $Y$ (Proposition [[§51 Compact Operators#^prop-51-4|§51.4]](3)), and so is every subsequence of it. So every subsequence of $\{A x_n\}$ has a subsequence that converges in $Y$, to $y$ say. Strong convergence implies weak convergence (Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]](1)), so that subsequence converges weakly to $y$; by Step 1 it also converges weakly to $A x_0$; and weak limits are unique (Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]](2)). So $y = A x_0$: strong and weak limits are the same. Thus every subsequence of $\{A x_n\}$ has a subsequence that converges to $A x_0$.
>
> It follows that $A x_n \to A x_0$ as $n \to \infty$ in $Y$. Otherwise there would be $\eta > 0$ and a subsequence with $\|A x_{n_k} - A x_0\| \ge \eta$ for all $k$; this subsequence would have no subsequence converging to $A x_0$.

^pf-51-12

*Uses:* [[§51 Compact Operators#^prop-51-5|§51.5]], [[§51 Compact Operators#^lem-51-11|§51.11]], [[§43 Weak and Weak-Star Convergence#^thm-43-6|§43.6]], [[§51 Compact Operators#^prop-51-4|§51.4]], [[§43 Weak and Weak-Star Convergence#^prop-43-1|§43.1]]

> [!remark]- Connections
> - Weakly convergent sequences are bounded: [[§43 Weak and Weak-Star Convergence#^thm-43-6|Thm. §43.6]]; weak limits are unique: [[§43 Weak and Weak-Star Convergence#^prop-43-1|Prop. §43.1]].
> - Method: [[Functional Analysis Problem-Solving Techniques#^rem-t38|Technique 38]] (a subsequence of every subsequence).

> [!theorem] Proposition §51.13: The Converse in a Reflexive Space
> Let $X$ be a reflexive Banach space, $Y$ a Banach space, and $A : X \to Y$ a linear operator such that $A x_n \to A x_0$ in $Y$ whenever $x_n \rightharpoonup x_0$ in $X$. Then $A$ is compact.
>
> *Source: not from lecture · filled in*
>
> *Lax: §21.2, Exercise 10(ii) (the question of the converse)*

^prop-51-13

> [!proof]+ Proof
> Let $\{x_n\}$ be a bounded sequence in $X$. Since $X$ is reflexive, a subsequence converges weakly, $x_{n_k} \rightharpoonup x_0$ for some $x_0 \in X$ (Theorem [[§44 Weak Sequential Compactness#^thm-44-4|§44.4]]). By assumption $A x_{n_k} \to A x_0$ in $Y$. So $A$ is compact (Definition [[§51 Compact Operators#^def-51-2|§51.2]]).

^pf-51-13

*Uses:* [[§44 Weak Sequential Compactness#^thm-44-4|§44.4]], [[§51 Compact Operators#^def-51-2|Def. §51.2]]

> [!remark]- Connections
> - [[Eberlein's Theorem]]: bounded sequences in a reflexive space have weakly convergent subsequences.

> [!theorem] Lemma §51.14: Orthonormal Sequences Converge Weakly to $0$
> Let $H$ be a Hilbert space and $\{e_n\}_{n=1}^\infty$ an orthonormal sequence in $H$. Then $e_n \rightharpoonup 0$. The same statement is Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-3|§43.3]].
>
> *Source: not from lecture · filled in*

^lem-51-14

> [!proof]+ Proof
> Let $\ell \in H'$. By the Riesz representation theorem (Theorem [[§31 Dual Spaces#^thm-31-2|§31.2]]) there is $a \in H$ with $\ell(x) = (x, a)$ for all $x$, so $\ell(e_n) = (e_n, a) = \overline{(a, e_n)}$. By Bessel's inequality (Theorem [[§27 Orthonormal Sets and Bases#^thm-27-5|§27.5]]), $\sum_n |(a, e_n)|^2 \le \|a\|^2 < \infty$, so the terms $(a, e_n)$ tend to $0$. Hence $\ell(e_n) \to 0 = \ell(0)$ for every $\ell \in H'$.

^pf-51-14

*Uses:* [[§31 Dual Spaces#^thm-31-2|§31.2]], [[§27 Orthonormal Sets and Bases#^thm-27-5|§27.5]]

> [!theorem] Corollary §51.15: Diagonal Entries of a Compact Operator Tend to $0$
> Let $H$ be a Hilbert space, $\{e_n\}_{n=1}^\infty$ an orthonormal sequence in $H$, and $K \in \mathcal{C}(H, H)$. Then
>
> $$
> \lim_{n \to \infty} \|K e_n\| = 0 , \qquad \text{hence} \qquad \lim_{n \to \infty} (K e_n, e_n) = 0 .
> $$
>
> *Source: HW13, Problem 5 · filled in*

^cor-51-15

> [!proof]+ Proof
> By Proposition [[§43 Weak and Weak-Star Convergence#^prop-43-3|§43.3]], $e_n \rightharpoonup 0$, so $K e_n \to K0 = 0$ in norm by Proposition [[§51 Compact Operators#^prop-51-12|§51.12]]. By Cauchy–Schwarz (Theorem [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]), $|(K e_n, e_n)| \le \|K e_n\|\, \|e_n\| = \|K e_n\| \to 0$.

^pf-51-15

*Uses:* [[§43 Weak and Weak-Star Convergence#^prop-43-3|§43.3]], [[§51 Compact Operators#^prop-51-12|§51.12]], [[§23 Cauchy–Schwarz and the Induced Norm#^thm-23-1|§23.1]]

The identity shows that compactness is needed: $(I e_n, e_n) = 1$ for every $n$.

> [!example] Example §51.8: Weak to Strong: The Unit Vectors of $\ell^2$
> In $\ell^2$ the unit vectors satisfy $e_n \rightharpoonup 0$ and $\|e_n\| = 1$ (Example [[§43 Weak and Weak-Star Convergence#^ex-43-1|§43.1]]).
>
> 1. For the diagonal operator $D$ with $d_j \to 0$ (Example [[§51 Compact Operators#^ex-51-3|§51.3]]), $D e_n = d_n e_n$ and $\|D e_n\| = |d_n| \to 0$: the compact operator $D$ maps the weakly convergent sequence $\{e_n\}$ to a strongly convergent one, as Proposition [[§51 Compact Operators#^prop-51-12|§51.12]] says.
> 2. For the identity, $I e_n = e_n$ does not converge strongly. By Proposition [[§51 Compact Operators#^prop-51-12|§51.12]] this shows once more that the identity of $\ell^2$ is not compact (Example [[§51 Compact Operators#^ex-51-2|§51.2]]).
> 3. For the right shift $S$ (Example [[§45 Convergence of Operators#^ex-45-2|§45.2]]), $S e_n = e_{n+1}$ does not converge strongly to $S0 = 0$, since $\|e_{n+1}\| = 1$; so $S$ is not compact. For the left shift $T$ (Example [[§45 Convergence of Operators#^ex-45-1|§45.1]]), $e_{n+1} \rightharpoonup 0$, but $T e_{n+1} = e_n$ has norm $1$ and does not converge to $T0 = 0$; so $T$ is not compact either.
>
> *Source: not from lecture · filled in*

^ex-51-8

![[m556-51-a1.gif|460]]

*(Not from lecture; animation added, vault only.)* Parts (1) and (2) of the example for $d_j = \frac1j$ and $n = 1, \ldots, 18$. Top: $e_n$ (blue), a unit bar that moves out to the $n$-th place; its norm stays $1$, so it converges only weakly. Bottom: $D e_n = \frac1n e_n$ (red), the same bar scaled by $d_n$. Right: $\|e_n\| = 1$ and $\|D e_n\| = \frac1n \to 0$: the compact operator turns the weakly convergent sequence into one that converges in norm.

> [!remark] Remark: A Test for Compactness
> Proposition [[§51 Compact Operators#^prop-51-12|§51.12]] is the usual way to show that an operator is *not* compact: exhibit a weakly convergent sequence whose images do not converge in norm. On a reflexive space, in particular on a Hilbert space (Example [[§37 Separable Duals and Reflexive Spaces#^ex-37-3|§37.3]]), the two properties are equivalent (Proposition [[§51 Compact Operators#^prop-51-13|§51.13]]). An operator that maps weakly convergent sequences to strongly convergent ones is called completely continuous; this was the older name for compact operators, which Lax records in the note at the end of his Chapter 21. Without reflexivity the converse can fail; the standard example is the identity of $\ell^1$, by a theorem of Schur that is not part of these notes.

^rem-51-3

## Compact Embeddings

> [!example] Example §51.9: The Inclusion $C^1[0,1] \hookrightarrow C[0,1]$ is Compact
> Let $C^1[0,1]$ carry the norm $\|x\|_{C^1} = \max |x| + \max |x'|$, in which it is a Banach space (Part 2 of the proof of Proposition [[§13 The Completion of a Normed Space#^prop-13-5|§13.5]]), and let $C[0,1]$ carry the maximum norm (Theorem [[§12 Completeness#^thm-12-1|§12.1]]). Then the inclusion $i : C^1[0,1] \to C[0,1]$, $i x = x$, is compact.
>
> *Source: not from lecture · filled in*

^ex-51-9

> [!proof]+ Proof
> The map $i$ is linear. Let $\{x_n\}$ be a bounded sequence in $C^1[0,1]$, $\|x_n\|_{C^1} \le R$ for all $n$, with $R > 0$. *What has to be shown:* a subsequence of $\{x_n\}$ converges in $C[0,1]$ (Definition [[§51 Compact Operators#^def-51-2|§51.2]]). By the Arzelà–Ascoli theorem (Theorem [[§51 Compact Operators#^thm-51-10|§51.10]]) with $\Omega = [0,1]$ it suffices to show that $\{x_n\}$ is uniformly bounded and equicontinuous.
>
> **Uniformly bounded.** $\max |x_n| \le \|x_n\|_{C^1} \le R$ for all $n$.
>
> **Equicontinuous.** For $s, t \in [0,1]$, by the fundamental theorem of calculus ($x_n'$ is continuous),
>
> $$
> |x_n(s) - x_n(t)| = \Bigl| \int_t^s x_n'(\tau)\, d\tau \Bigr| \le |s - t| \max |x_n'| \le R\, |s - t| .
> $$
>
> Given $\varepsilon > 0$, let $\delta = \varepsilon / R$. Then $|s - t| < \delta$ gives $|x_n(s) - x_n(t)| \le R\, |s - t| < R \delta = \varepsilon$ for all $n$ (Definition [[§51 Compact Operators#^def-51-4|§51.4]]).
>
> So a subsequence $\{x_{n_k}\}$ converges in $C[0,1]$, and $i$ is compact.

^pf-ex-51-9

*Uses:* [[§51 Compact Operators#^def-51-2|Def. §51.2]], [[§51 Compact Operators#^thm-51-10|§51.10]], [[§51 Compact Operators#^def-51-4|Def. §51.4]]

> [!theorem] Proposition §51.16: An Interpolation Inequality for a Compact Embedding
> Let $X, Y, Z$ be Banach spaces with $X \subset Y \subset Z$ as linear subspaces, each with its own norm. Assume the inclusion $i : X \hookrightarrow Y$ is compact and the inclusion $j : Y \hookrightarrow Z$ is bounded. Then for every $\varepsilon > 0$ there is $c(\varepsilon) > 0$ such that
>
> $$
> \|x\|_Y \le \varepsilon\, \|x\|_X + c(\varepsilon)\, \|x\|_Z \qquad \text{for all } x \in X .
> $$
>
> *Source: HW13, Problem 3 · filled in*

^prop-51-16

> [!proof]+ Proof
> Assume not. Then there is $\varepsilon_0 > 0$ such that no constant works: for every $n \in \mathbb{N}$ there is $x_n \in X$ with
>
> $$
> \|x_n\|_Y > \varepsilon_0\, \|x_n\|_X + n\, \|x_n\|_Z .
> $$
>
> Then $x_n \neq 0$, and both sides are homogeneous of degree $1$ in $x_n$, so dividing $x_n$ by $\|x_n\|_X$ we may assume $\|x_n\|_X = 1$.
>
> *Bounds.* $i$ is compact, hence bounded (Proposition [[§51 Compact Operators#^prop-51-5|§51.5]](1)): $\|x_n\|_Y = \|i x_n\|_Y \le \|i\|$. So $\varepsilon_0 < \|x_n\|_Y \le \|i\|$, and $n\, \|x_n\|_Z < \|x_n\|_Y \le \|i\|$ gives $\|x_n\|_Z < \frac{\|i\|}{n} \to 0$.
>
> *A limit in $Y$.* $\{x_n\}$ is bounded in $X$ and $i$ is compact, so a subsequence converges in $Y$: $x_{n_k} \to y$ in $Y$. Since $j$ is bounded, $\|x_{n_k} - y\|_Z = \|j(x_{n_k} - y)\|_Z \le \|j\|\, \|x_{n_k} - y\|_Y \to 0$: $x_{n_k} \to y$ in $Z$ as well. But $x_{n_k} \to 0$ in $Z$, and limits are unique, so $y = 0$ (as a vector of $Z$, hence of $Y \subset Z$).
>
> *Contradiction.* Then $\|x_{n_k}\|_Y = \|x_{n_k} - y\|_Y \to 0$, against $\|x_{n_k}\|_Y > \varepsilon_0$ for all $k$.

^pf-51-16

*Uses:* [[§51 Compact Operators#^prop-51-5|§51.5]]

> [!remark] Remark: Where the Inequality is Used
> The result is known as Ehrling's lemma. A typical triple is $X = C^1[0,1] \subset Y = C[0,1] \subset Z = L^1(0,1)$: the inclusion $C^1 \hookrightarrow C$ is compact (Example [[§51 Compact Operators#^ex-51-9|§51.9]]), and $C \hookrightarrow L^1$ is bounded because $\int_0^1 |x| \le \max |x|$; so $\max |x| \le \varepsilon \|x\|_{C^1} + c(\varepsilon) \int_0^1 |x|$. In partial differential equations the same lemma, for Sobolev spaces ([[§33 Sobolev Spaces and Weak Derivatives|§33]]), bounds lower-order norms by a small multiple of the highest-order norm plus a weak norm. The constant $c(\varepsilon)$ comes from a contradiction argument and is not explicit.

^rem-51-4
