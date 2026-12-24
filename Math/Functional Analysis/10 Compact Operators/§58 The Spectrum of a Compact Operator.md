---
type: section
subject: "[[Functional Analysis]]"
chapter: 10
section: 58
tags: [functional-analysis, math556]
---
← [[§57 The Fredholm Alternative]] · ↑ [[· 10 Compact Operators]] · [[§59 Bras, Kets, and the Riesz Map]] →

*Stage: maps — Thread: compactness $\times$ invertibility. Away from $0$ the spectrum of a compact operator looks like that of a matrix: eigenvalues with finite-dimensional eigenspaces, only finitely many outside any disk about $0$.*

*Lecture 27 (Thu Dec 10), second half; the last lecture of the course. Source: photographs of the board; there is no recording. The steps that the board leaves out, and the items marked as such, are filled in. The section was checked against Lax §21.2, §20.3 and the opening of Ch. 28.*

## The Riesz–Schauder Theorem

The second half of the proof below uses a fact of linear algebra, which holds in any linear space.

> [!theorem] Lemma §58.1: Eigenvectors for Distinct Eigenvalues are Linearly Independent
> Let $X$ be a linear space over $\mathbb{F}$, $K : X \to X$ a linear map, and $\lambda_1, \ldots, \lambda_n \in \mathbb{F}$ distinct. If $K x_j = \lambda_j x_j$ with $x_j \neq 0$ for $j = 1, \ldots, n$, then $x_1, \ldots, x_n$ are linearly independent.
>
> *Source: Lecture 27*

^lem-58-1

> [!proof]+ Proof
> By induction on $n$. For $n = 1$ the claim is $x_1 \neq 0$. Let $n \ge 2$, assume that $x_1, \ldots, x_{n-1}$ are linearly independent, and let $\sum_{j=1}^n a_j x_j = 0$ with $a_j \in \mathbb{F}$. Applying $K$,
>
> $$
> 0 = K \Bigl( \sum_{j=1}^n a_j x_j \Bigr) = \sum_{j=1}^n a_j \lambda_j x_j .
> $$
>
> Subtracting this from $\lambda_n \sum_{j=1}^n a_j x_j = 0$, the term with $j = n$ cancels:
>
> $$
> 0 = \lambda_n \sum_{j=1}^n a_j x_j - \sum_{j=1}^n a_j \lambda_j x_j = \sum_{j=1}^{n-1} (\lambda_n - \lambda_j)\, a_j x_j .
> $$
>
> By the induction hypothesis $(\lambda_n - \lambda_j)\, a_j = 0$ for $j = 1, \ldots, n-1$, and $\lambda_n \neq \lambda_j$ gives $a_j = 0$. What is left is $a_n x_n = 0$ with $x_n \neq 0$, so $a_n = 0$.

^pf-58-1

> [!remark]- Connections
> - [[Linearly independent eigenvectors]] (LADR 5.11), stated there on a finite-dimensional space.

> [!theorem] Theorem §58.2: The Riesz–Schauder Theorem
> Let $X$ be a Banach space over $\mathbb{C}$ and $K \in \mathcal{C}(X, X)$. Then
>
> 1. $0 \in \sigma(K)$ if $\dim X = \infty$;
> 2. $\sigma(K) \setminus \{0\} = \sigma_p(K) \setminus \{0\}$, and $\dim N(\lambda I - K) < \infty$ for every $\lambda \in \sigma_p(K) \setminus \{0\}$;
> 3. for every $a > 0$ the set $\sigma(K) \cap \{ \lambda : |\lambda| \ge a \}$ is finite. Hence $\sigma(K)$ is countable, and its only possible accumulation point is $0$.
>
> *Source: Lecture 27*
>
> *Lax: §21.2, Thm 6(i)–(ii)*

^thm-58-2

> [!proof]+ Proof
> **(1)** Let $\dim X = \infty$ and suppose $0 \in \rho(K)$. Then $K : X \to X$ is invertible with bounded inverse $K^{-1}$ (Theorem [[§39 Solving Mx = y#^thm-39-2|§39.2]]), and
>
> $$
> I = K K^{-1}
> $$
>
> is compact, as a product of a compact and a bounded operator (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](4)). So $I(B(0,1)) = B(0,1)$ is precompact (Proposition [[§52 Compact Operators#^prop-52-4|§52.4]]), which is false in infinite dimensions (Example [[§52 Compact Operators#^ex-52-1|§52.1]](2)). (This is Corollary [[§52 Compact Operators#^cor-52-8|§52.8]].)
>
> **(2)** Let $\lambda \neq 0$. Then
>
> $$
> \lambda I - K = \lambda \Bigl( I - \frac1\lambda K \Bigr) ,
> $$
>
> and $\frac1\lambda K$ is compact (Proposition [[§52 Compact Operators#^prop-52-5|§52.5]](2)). Multiplication by $\lambda \neq 0$ changes neither the null space nor the range, so the Fredholm alternative (Theorem [[§57 The Fredholm Alternative#^thm-57-13|§57.13]](2) and (3)) gives
>
> $$
> N(\lambda I - K) = \{0\} \iff R(\lambda I - K) = X , \qquad \dim N(\lambda I - K) < \infty .
> $$
>
> If $\lambda$ is not an eigenvalue, then $\lambda I - K$ is one-to-one, hence onto, and $\lambda \in \rho(K)$ (Definition [[§49 The Resolvent and the Spectrum#^def-49-1|§49.1]]). So every nonzero $\lambda \in \sigma(K)$ is an eigenvalue; conversely every eigenvalue lies in the spectrum.
>
> **(3)** Suppose the first claim fails: for some $a > 0$ the set $\sigma(K) \cap \{ |\lambda| \ge a \}$, which equals $\sigma_p(K) \cap \{ |\lambda| \ge a \}$ by (2), is infinite. Choose distinct $\lambda_1, \lambda_2, \ldots$ in it, and eigenvectors $x_j \neq 0$ with $K x_j = \lambda_j x_j$, $j = 1, 2, \ldots$
>
> *Step 1: a strictly increasing chain.* Let $X_n = \operatorname{span}\{x_1, \ldots, x_n\}$. By Lemma [[§58 The Spectrum of a Compact Operator#^lem-58-1|§58.1]], $x_1, \ldots, x_n$ are linearly independent for every $n$, so $X_1 \subsetneq X_2 \subsetneq X_3 \subsetneq \cdots$. Each $X_n$ is finite-dimensional, hence closed (Corollary [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]]). By Riesz's lemma (Lemma [[§20 Compactness and the Unit Ball#^lem-20-2|§20.2]]) in the space $X_n$, for each $n \ge 2$ there is
>
> $$
> y_n \in X_n , \qquad \|y_n\| = 1 , \qquad \operatorname{dist}(y_n, X_{n-1}) \ge \tfrac12 .
> $$
>
> *Step 2: $K y_n - \lambda_n y_n \in X_{n-1}$.* Write $y_n = \sum_{j=1}^n b_j x_j$. Then
>
> $$
> (K - \lambda_n I)\, y_n = \sum_{j=1}^n b_j (\lambda_j - \lambda_n)\, x_j = \sum_{j=1}^{n-1} b_j (\lambda_j - \lambda_n)\, x_j \in X_{n-1} ,
> $$
>
> and so $K \frac{y_n}{\lambda_n} - y_n = \frac{1}{\lambda_n} (K - \lambda_n I)\, y_n \in X_{n-1}$.
>
> *Step 3: the images are separated.* Let $n > m \ge 2$. Then
>
> $$
> K \frac{y_n}{\lambda_n} - K \frac{y_m}{\lambda_m} = y_n - \underbrace{\Bigl[ y_m - \Bigl( K \frac{y_n}{\lambda_n} - y_n \Bigr) + \Bigl( K \frac{y_m}{\lambda_m} - y_m \Bigr) \Bigr]}_{\in X_{n-1}} ,
> $$
>
> because $y_m \in X_m \subset X_{n-1}$, the first bracket lies in $X_{n-1}$ and the second in $X_{m-1} \subset X_{n-1}$, by Step 2. Hence
>
> $$
> \Bigl\| K \frac{y_n}{\lambda_n} - K \frac{y_m}{\lambda_m} \Bigr\| \ge \operatorname{dist}(y_n, X_{n-1}) \ge \tfrac12 \qquad \text{for all } n > m \ge 2 ,
> $$
>
> and $\bigl\{ K \frac{y_n}{\lambda_n} \bigr\}$ has no convergent subsequence. But $\bigl\{ \frac{y_n}{\lambda_n} \bigr\}$ is bounded,
>
> $$
> \Bigl\| \frac{y_n}{\lambda_n} \Bigr\| = \frac{1}{|\lambda_n|} \le \frac1a ,
> $$
>
> and $K$ is compact: a contradiction. So $\sigma(K) \cap \{ |\lambda| \ge a \}$ is finite.
>
> *Countable, accumulating only at $0$.* $\sigma(K) \setminus \{0\} = \bigcup_{k=1}^\infty \bigl( \sigma(K) \cap \{ |\lambda| \ge \frac1k \} \bigr)$ is a countable union of finite sets, so $\sigma(K)$ is countable. If $\mu \neq 0$, the disk $\{ |\lambda - \mu| < \frac{|\mu|}{2} \}$ lies in $\{ |\lambda| \ge \frac{|\mu|}{2} \}$ and so contains only finitely many points of $\sigma(K)$; $\mu$ is not an accumulation point.

^pf-58-2

*Uses:* [[§39 Solving Mx = y#^thm-39-2|§39.2]], [[§52 Compact Operators#^prop-52-5|§52.5]], [[§52 Compact Operators#^prop-52-4|§52.4]], [[§52 Compact Operators#^ex-52-1|Ex. §52.1]], [[§52 Compact Operators#^cor-52-8|§52.8]], [[§57 The Fredholm Alternative#^thm-57-13|§57.13]], [[§49 The Resolvent and the Spectrum#^def-49-1|Def. §49.1]], [[§58 The Spectrum of a Compact Operator#^lem-58-1|§58.1]], [[§14 New Normed Spaces from Old#^cor-14-6|§14.6]], [[§20 Compactness and the Unit Ball#^lem-20-2|§20.2]]

> [!remark]- Connections
> - [[The Fredholm Alternative]] (2), [[Riesz's Lemma]] (3); method: [[Functional Analysis Problem-Solving Techniques#^rem-t43|Technique 43]].
> - For bounded operators in general: [[The Spectrum Is Nonempty, Closed and Bounded]]; the parts of the spectrum: [[§49 The Resolvent and the Spectrum#^prop-49-4|Prop. §49.4]].

![[m556-58-1.svg]]

Left: the spectrum of a compact operator. Outside every disk about $0$ there are only finitely many points, all eigenvalues of finite multiplicity; infinitely many eigenvalues can only crowd at $0$. Right: without compactness the spectrum can be a whole disk, here for the left shift, every interior point an eigenvalue (Example [[§51 The Spectral Radius#^ex-51-2|§51.2]]). (Not from lecture; figure added.)

![[m556-58-a1.gif|560]]

*(Not from lecture; animation added, vault only.)* Theorem [[§58 The Spectrum of a Compact Operator#^thm-58-2|§58.2]](3) for a compact diagonal operator. As the radius $a$ of the disk decreases, more eigenvalues lie outside it, but only finitely many for each $a > 0$; their number, on the right, is unbounded as $a \to 0$.

In the board's formula for Step 3 the last bracket reads $K \frac{y_n}{\lambda_n} - y_m$; it is $K \frac{y_m}{\lambda_m} - y_m$ that lies in $X_{m-1}$.

> [!theorem] Corollary §58.3: Solvability of $\lambda x - Kx = y$ for $\lambda \neq 0$
> Let $X$ be a Banach space over $\mathbb{C}$, $K \in \mathcal{C}(X, X)$ and $\lambda \neq 0$. Then
>
> $$
> R(\lambda I - K) = {}^\perp N(\lambda I - K') \qquad \text{and} \qquad \dim N(\lambda I - K) = \dim N(\lambda I - K') < \infty .
> $$
>
> In particular $K$ and $K'$ have the same nonzero eigenvalues, with eigenspaces of the same dimension.
>
> *Source: not from lecture · filled in*

^cor-58-3

> [!proof]+ Proof
> Let $T = I - \frac1\lambda K$, so $\lambda I - K = \lambda T$, and $T' = I - \frac1\lambda K'$, $\lambda I - K' = \lambda T'$ (Proposition [[§47 The Transpose#^prop-47-7|§47.7]](2)–(4)). $\frac1\lambda K$ is compact, so Theorem [[§57 The Fredholm Alternative#^thm-57-13|§57.13]](1) and (3) apply to $T$; multiplication by $\lambda$ changes neither null spaces nor ranges. A number $\lambda \neq 0$ is an eigenvalue of $K$ or of $K'$ exactly when the corresponding null space is not $\{0\}$.

^pf-58-3

*Uses:* [[§47 The Transpose#^prop-47-7|§47.7]], [[§57 The Fredholm Alternative#^thm-57-13|§57.13]]

> [!remark]- Connections
> - [[An Operator and Its Transpose Have the Same Spectrum]]; for a compact operator the nonzero eigenvalues agree as well, unlike for the shifts, [[§56 The Spectrum of the Transpose#^ex-56-1|Ex. §56.1]].

## Examples

> [!example] Example §58.1: The Spectrum of a Compact Diagonal Operator
> Let $d_j \in \mathbb{C}$ with $d_j \to 0$, and let $D(a_1, a_2, \ldots) = (d_1 a_1, d_2 a_2, \ldots)$ on $\ell^2$, a compact operator (Example [[§52 Compact Operators#^ex-52-3|§52.3]]). Then
>
> $$
> \sigma(D) = \{ d_1, d_2, \ldots \} \cup \{0\} , \qquad \sigma_p(D) = \{ d_1, d_2, \ldots \} ,
> $$
>
> and for $\lambda \neq 0$, $\dim N(\lambda I - D)$ is the number of $j$ with $d_j = \lambda$. So every sequence tending to $0$ is the sequence of eigenvalues of a compact operator, and $0$ is an eigenvalue only if some $d_j = 0$.
>
> *Source: not from lecture · filled in*
>
> *Lax: §20.3, Example 1 and Exercise 4*

^ex-58-1

> [!proof]+ Proof
> $(\lambda I - D) a = 0$ means $(\lambda - d_j)\, a_j = 0$ for all $j$. So $N(\lambda I - D)$ consists of the $a \in \ell^2$ with $a_j = 0$ whenever $d_j \neq \lambda$: it is $\{0\}$ if $\lambda$ is none of the $d_j$, and otherwise it is spanned by the $e_j$ with $d_j = \lambda$, which are finitely many if $\lambda \neq 0$, since $d_j \to 0$. This gives $\sigma_p(D)$ and the dimensions. By Theorem [[§58 The Spectrum of a Compact Operator#^thm-58-2|§58.2]](1) and (2), $0 \in \sigma(D)$ and the nonzero points of $\sigma(D)$ are the nonzero eigenvalues.

^pf-ex-58-1

*Uses:* [[§58 The Spectrum of a Compact Operator#^thm-58-2|§58.2]]

> [!remark]- Connections
> - When a diagonal operator is compact: [[§52 Compact Operators#^ex-52-3|Ex. §52.3]].

> [!example] Example §58.2: The Volterra Operator: a Spectrum Without Eigenvalues
> On $C[0,1]$ let $Vf(x) = \displaystyle\int_0^x f(t)\, dt$. Then $V$ is compact, $V$ has no eigenvalues, and $\sigma(V) = \{0\}$.
>
> *Source: not from lecture · filled in*
>
> *Lax: §20.3, (15), Thm 5 (there by the spectral radius)*

^ex-58-2

> [!proof]+ Proof
> *$V$ is compact.* Let $\|f_n\| \le M$ in $C[0,1]$. Then $|V f_n(x)| \le M$, and $|V f_n(x) - V f_n(x')| = \bigl| \int_{x'}^x f_n(t)\, dt \bigr| \le M\, |x - x'|$, so $\{V f_n\}$ is uniformly bounded and equicontinuous (with $\delta = \varepsilon / (M + 1)$). By the Arzelà–Ascoli theorem (Theorem [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^thm-53-1|§53.1]]) a subsequence converges in $C[0,1]$.
>
> *No eigenvalues.* Let $Vf = \lambda f$. By the fundamental theorem of calculus $(Vf)' = f$ and $Vf(0) = 0$. If $\lambda = 0$, then $f = (Vf)' = 0$. If $\lambda \neq 0$, then $f = \frac1\lambda Vf$ is differentiable, $f' = \frac1\lambda f$ and $f(0) = 0$; so $\bigl( e^{-x/\lambda} f(x) \bigr)' = 0$, the function $e^{-x/\lambda} f(x)$ is constant, equal to its value $0$ at $x = 0$, and $f = 0$.
>
> *The spectrum.* By Theorem [[§58 The Spectrum of a Compact Operator#^thm-58-2|§58.2]](2) a nonzero point of $\sigma(V)$ would be an eigenvalue, so $\sigma(V) \subset \{0\}$; and $0 \in \sigma(V)$ by (1).

^pf-ex-58-2

*Uses:* [[§53 Integral Operators, Weak Convergence and Compact Embeddings#^thm-53-1|§53.1]], [[§58 The Spectrum of a Compact Operator#^thm-58-2|§58.2]]

> [!remark]- Connections
> - [[Arzelà–Ascoli Theorem]]; by the [[Spectral Radius Formula]], $\sigma(V) = \{0\}$ means $\|V^n\|^{1/n} \to 0$.

> [!remark] Remark: What Compactness Excludes
> Each part of the theorem fails for some bounded operator that is not compact. The identity of an infinite-dimensional space has $0 \in \rho(I)$ and an infinite-dimensional eigenspace for $\lambda = 1$. Multiplication by $t$ on $L^2[0,1]$ has the spectrum $[0,1]$ and no eigenvalues (Example [[§49 The Resolvent and the Spectrum#^ex-49-4|§49.4]]). The left shift on $\ell^2$ has every $\lambda$ with $|\lambda| < 1$ as an eigenvalue (Example [[§51 The Spectral Radius#^ex-51-2|§51.2]]). On the other side, the theorem says nothing about the kind of the point $0$: it is an eigenvalue of a diagonal operator with some $d_j = 0$, and not an eigenvalue of the Volterra operator.

^rem-58-1

## Symmetric Operators: the Next Topic

The lecture ends with a look ahead to Lax's Chapter 28, compact symmetric operators $A : H \to H$ on a Hilbert space, those with $(Ax, y) = (x, Ay)$ for all $x, y \in H$. This is the notion of Definition [[§47 The Transpose#^def-47-3|§47.3]]. The board reads it for matrices.

> [!example] Example §58.3: Symmetric Matrices over $\mathbb{C}$
> Let $H = \mathbb{C}^n$ with $(x, y) = \overline{y}^{\,T} x$, and let $A$ be an $n \times n$ matrix with complex entries. Then $(Ax, y) = (x, Ay)$ for all $x, y \in \mathbb{C}^n$ if and only if $A = \overline{A}^{\,T}$.
>
> *Source: Lecture 27*
>
> *Lax: Ch. 28, opening*

^ex-58-3

> [!proof]+ Proof
> For all $x, y \in \mathbb{C}^n$,
>
> $$
> (Ax, y) = \overline{y}^{\,T} A x , \qquad (x, Ay) = \overline{(Ay)}^{\,T} x = \overline{y}^{\,T}\, \overline{A}^{\,T} x .
> $$
>
> If $A = \overline{A}^{\,T}$, the two are equal. Conversely, if they are equal for all $x$ and $y$, take $x = e_k$ and $y = e_j$: the $(j, k)$ entries of $A$ and $\overline{A}^{\,T}$ agree.

^pf-ex-58-3

> [!remark]- Connections
> - Self-adjoint operators: [[§47 The Transpose#^def-47-3|Def. §47.3]]; in linear algebra [[§23 Self-Adjoint and Normal Operators#^ladr-7-10|LADR 7.10]], with the [[Complex spectral theorem]].

The spectral theorem for compact symmetric operators, that such an operator has an orthonormal basis of eigenvectors with real eigenvalues, is the generalization of the diagonalization of these matrices (Lax, Ch. 28). It was not reached in the course.
