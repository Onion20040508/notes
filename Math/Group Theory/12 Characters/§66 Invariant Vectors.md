---
type: section
subject: "[[Group Theory]]"
chapter: 12
section: 66
tags: [group-theory, math493]
---
← [[§65 Simple Representations]] · ↑ [[· 12 Characters]] · [[§67 Characters of Representations]] →

*Stage: characters — The trace and the invariant vectors $V^G$: averaging over $G$ is an idempotent onto $V^G$, so $\dim V^G$ is the average of $\operatorname{Tr}\rho_V(g)$ over $G$. For permutation representations this recovers Burnside's lemma.*

*Source: Lecture 29 and Worksheet 15; Problem Set 8, Problem 8.5 (submitted Thu Nov 5) for the trace; Lecture 30 for two more descriptions of the trace. Reference: Axler, *Linear Algebra Done Right* (projections, trace).*

A representation always contains the vectors that no element of $G$ moves. For a finite group with $|G| \neq 0$ in the field, averaging over $G$ is an idempotent onto these vectors. So they split off as a direct summand, and the dimension of that summand is the average of the traces of the matrices $\rho_V(g)$. Worksheet 15 opens with the linear algebra: idempotents (Definition [[§62 Direct Sums and Maschke's Theorem#^def-62-2|§62.2]]) and WS 15.1, that an idempotent splits $V$ as kernel $\oplus$ image (Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-6|§62.6]]). Both are in [[§62 Direct Sums and Maschke's Theorem|§62]], with the proof from Problem Set 9 and the lecture's remark on what needs a basis. This section starts with the trace: of a matrix (Problem Set 8, Problem 8.5), of a linear map and of an idempotent, and two further descriptions of it from Lecture 30.

## The Trace

> [!definition] Definition §66.1: Trace of a Matrix
> Let $M$ be a square $n \times n$ matrix with entries in a field $k$. The **trace** of $M$ is the sum of its diagonal entries,
>
> $$
> \operatorname{Tr}(M) = \sum_{i=1}^n M_{ii}.
> $$
>
> *Source: PS 8.5*

^def-66-1

> [!remark]- Connections
> - Linear Algebra: [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-47|LADR 8.47]].

> [!theorem] Proposition §66.1: The Trace of a Product in Either Order
> Let $A$ be an $m \times n$ matrix and let $B$ be an $n \times m$ matrix. Then $\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$.
>
> *Source: PS 8.5(1)*

^prop-66-1

> [!proof]+ Proof
> *Idea:* Both traces are the sum of the products $A_{ik}B_{ki}$ over all pairs $(i, k)$.
>
> *(As submitted.)* The product $AB$ is an $m \times m$ matrix with $(AB)_{ii} = \sum_{k=1}^n A_{ik}B_{ki}$, and $BA$ is an $n \times n$ matrix with $(BA)_{kk} = \sum_{i=1}^m B_{ki}A_{ik}$. Exchanging the two finite sums and using $A_{ik}B_{ki} = B_{ki}A_{ik}$,
>
> $$
> \operatorname{Tr}(AB) = \sum_{i=1}^m (AB)_{ii} = \sum_{i=1}^m \sum_{k=1}^n A_{ik}B_{ki} = \sum_{k=1}^n \sum_{i=1}^m B_{ki}A_{ik} = \sum_{k=1}^n (BA)_{kk} = \operatorname{Tr}(BA).
> $$

^pf-66-1

> [!remark]- Connections
> - Linear Algebra: [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-49|LADR 8.49]].

> [!example] Example §66.1: Products of Different Sizes with the Same Trace
> Take $m = 1$ and $n = 2$, with
>
> $$
> A = \begin{pmatrix} 1 & 2 \end{pmatrix}, \qquad B = \begin{pmatrix} 3 \\ 4 \end{pmatrix}, \qquad AB = \begin{pmatrix} 11 \end{pmatrix}, \qquad BA = \begin{pmatrix} 3 & 6 \\ 4 & 8 \end{pmatrix}.
> $$
>
> The matrices $AB$ and $BA$ have different sizes, but $\operatorname{Tr}(AB) = 11 = 3 + 8 = \operatorname{Tr}(BA)$, as Proposition [[§66 Invariant Vectors#^prop-66-1|§66.1]] says.
>
> *Source: not from lecture*

^ex-66-1

> [!theorem] Corollary §66.2: Conjugate Matrices Have the Same Trace
> Let $M$ be an $n \times n$ matrix and let $S$ be an invertible $n \times n$ matrix. Then $\operatorname{Tr}(SMS^{-1}) = \operatorname{Tr}(M)$.
>
> *Source: PS 8.5(2)*

^cor-66-2

> [!proof]+ Proof
> *(As submitted.)* Applying (1) (Proposition [[§66 Invariant Vectors#^prop-66-1|§66.1]]) with the $n \times n$ matrices $A = S^{-1}$ and $B = SM$,
>
> $$
> \operatorname{Tr}(M) = \operatorname{Tr}(S^{-1}SM) = \operatorname{Tr}\big(S^{-1}(SM)\big) = \operatorname{Tr}\big((SM)S^{-1}\big) = \operatorname{Tr}(SMS^{-1}).
> $$

^pf-66-2

*Uses:* [[§66 Invariant Vectors#^prop-66-1|§66.1]]

> [!remark]- Connections
> - Linear Algebra: [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-50|LADR 8.50]], where it is used to show that the trace of an operator does not depend on the basis.

> [!theorem] Proposition §66.3: The Trace of a Diagonalizable Matrix
> Let $M$ be a diagonalizable $n \times n$ matrix with eigenvalues $\lambda_1, \lambda_2, \ldots, \lambda_n$, listed with multiplicity. Then
>
> $$
> \operatorname{Tr}(M) = \lambda_1 + \lambda_2 + \cdots + \lambda_n.
> $$
>
> *Source: PS 8.5(3)*

^prop-66-3

> [!proof]+ Proof
> *Idea:* $M$ is conjugate to the diagonal matrix of its eigenvalues, and conjugation does not change the trace.
>
> *(As submitted.)* Since $M$ is diagonalizable, there is an invertible $n \times n$ matrix $P$ with
>
> $$
> M = PDP^{-1}, \qquad D = \operatorname{diag}(\lambda_1, \lambda_2, \dots, \lambda_n),
> $$
>
> where the diagonal entries of $D$ are the eigenvalues of $M$, listed with multiplicity. By (2) (Corollary [[§66 Invariant Vectors#^cor-66-2|§66.2]]), applied with $S = P$ and the matrix $D$ in place of $M$,
>
> $$
> \operatorname{Tr}(M) = \operatorname{Tr}(PDP^{-1}) = \operatorname{Tr}(D) = \sum_{i=1}^n D_{ii} = \lambda_1 + \lambda_2 + \cdots + \lambda_n.
> $$

^pf-66-3

*Uses:* [[§66 Invariant Vectors#^cor-66-2|§66.2]]

> [!remark]- Connections
> - Linear Algebra: [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-52|LADR 8.52]] proves the same formula over $\mathbb{C}$ without assuming that the matrix is diagonalizable.

> [!definition] Definition §66.2: Trace of a Linear Map
> Let $V$ be a finite-dimensional vector space over $k$ and $T: V \to V$ linear. The **trace** $\operatorname{Tr}(T) \in k$ is the trace (Definition [[§66 Invariant Vectors#^def-66-1|§66.1]]) of the matrix of $T$ in a basis of $V$.
>
> *Source: not from lecture · used in WS 15*

^def-66-2

> [!remark]- Connections
> - Linear Algebra: [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-47|LADR 8.47]] (trace of a matrix), [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-51|LADR 8.51]] (trace of an operator); independence of the basis, [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-50|LADR 8.50]], from [[§33 Trace꞉ A Connection Between Matrices and Operators#^ladr-8-49|LADR 8.49]], $\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$.

> [!theorem] Lemma §66.4: The Trace of a Linear Map Is Well Defined and Linear
> Let $V$ be a finite-dimensional vector space over $k$.
>
> 1. The trace of a linear map $T: V \to V$ (Definition [[§66 Invariant Vectors#^def-66-2|§66.2]]) does not depend on the basis used to compute it.
> 2. $\operatorname{Tr}(aT + bT') = a\operatorname{Tr}(T) + b\operatorname{Tr}(T')$ for linear maps $T, T': V \to V$ and $a, b \in k$.
>
> *Source: not from lecture*

^lem-66-4

> [!proof]+ Proof
> **(1)** The matrices $M$, $M'$ of $T$ in two bases are conjugate, $M' = SMS^{-1}$ with $S$ the change-of-basis matrix, and $\operatorname{Tr}(SMS^{-1}) = \operatorname{Tr}(M)$ by Corollary [[§66 Invariant Vectors#^cor-66-2|§66.2]] (PS 8.5(2)). Compare the remark *Checking Answers in Different Bases* in [[§61 Representations and Subrepresentations|§61]].
>
> **(2)** In a fixed basis, the matrix of $aT + bT'$ is $a$ times the matrix of $T$ plus $b$ times the matrix of $T'$, entry by entry; so its diagonal entries, and their sum, are $a$ times those of $T$ plus $b$ times those of $T'$.

^pf-66-4

*Uses:* [[§66 Invariant Vectors#^cor-66-2|§66.2]]

> [!theorem] Proposition §66.5: The Trace of an Idempotent
> Let $V$ be a finite-dimensional vector space over $k$ and $\pi: V \to V$ idempotent (Definition [[§62 Direct Sums and Maschke's Theorem#^def-62-2|§62.2]]). Then
>
> $$
> \operatorname{Tr}(\pi) = (\dim \operatorname{Im}\pi) \cdot 1_k.
> $$
>
> In particular, if $\mathbb{Q} \subseteq k$, then $\operatorname{Tr}(\pi) = \dim \operatorname{Im}\pi$.
>
> *Source: WS 15.2 · Lecture 29 (worksheet session)*

^prop-66-5

> [!proof]+ Proof
> *Idea:* In a basis adapted to $V = \operatorname{Ker}\pi \oplus \operatorname{Im}\pi$, the matrix of $\pi$ is diagonal with entries $1, \ldots, 1, 0, \ldots, 0$.
>
> *(Uses WS 15.1.)* Every $y \in \operatorname{Im}(\pi)$ is $y = \pi(u)$, so $\pi(y) = \pi^2(u) = \pi(u) = y$: $\pi$ is the identity on its image (Lemma [[§62 Direct Sums and Maschke's Theorem#^lem-62-5|§62.5]]). Choose a basis $y_1, \ldots, y_r$ of $\operatorname{Im}(\pi)$ and $x_1, \ldots, x_s$ of $\operatorname{Ker}(\pi)$. By WS 15.1 (An Idempotent Splits the Space, Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-6|§62.6]]) and Bases of a Direct Sum (WS 14.1, Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-1|§62.1]]), together they form a basis of $V$. Since $\pi(y_i) = y_i$ and $\pi(x_j) = 0$, in this basis the matrix of $\pi$ is $\operatorname{diag}(1, \ldots, 1, 0, \ldots, 0)$ with $r$ ones, so
>
> $$
> \operatorname{Tr}(\pi) = \underbrace{1_k + \cdots + 1_k}_{r} = r \cdot 1_k, \qquad r = \dim \operatorname{Im}(\pi).
> $$
>
> The trace does not depend on the basis (Lemma [[§66 Invariant Vectors#^lem-66-4|§66.4]](1)). *(Not from class.)* If $\mathbb{Q} \subseteq k$, the element $r \cdot 1_k$ is the rational number $r$.

^pf-66-5

*Uses:* [[§62 Direct Sums and Maschke's Theorem#^lem-62-5|§62.5]], [[§62 Direct Sums and Maschke's Theorem#^prop-62-6|§62.6]], [[§62 Direct Sums and Maschke's Theorem#^prop-62-1|§62.1]], [[§66 Invariant Vectors#^lem-66-4|§66.4]], [[§66 Invariant Vectors#^def-66-2|Def. §66.2]]

> [!example] Example §66.2: The Trace Sees the Dimension Only Modulo $p$
> Over $\mathbb{F}_2$, the identity map of $\mathbb{F}_2^2$ is idempotent with image of dimension $2$, but its trace is $1 + 1 = 0$. In general, over a field of characteristic $p$, Proposition [[§66 Invariant Vectors#^prop-66-5|§66.5]] determines $\dim \operatorname{Im}\pi$ only modulo $p$. This is why Worksheet 15 assumes $\mathbb{Q} \subseteq k$: then $r \cdot 1_k = r$, and the trace recovers the dimension (the remark *Why the Field Should Contain $\mathbb{Q}$* below).
>
> *Source: not from lecture*

^ex-66-2

## Two More Descriptions of the Trace

The trace of a linear map $A: V \to V$ of a finite-dimensional vector space is $\sum_i A_{ii}$, computed in any basis of $V$, and $\operatorname{Tr}(SAS^{-1}) = \operatorname{Tr}(A)$ (Definition [[§66 Invariant Vectors#^def-66-2|§66.2]], Corollary [[§66 Invariant Vectors#^cor-66-2|§66.2]]). This definition does not depend on the basis, but it uses one. In answer to the question whether a basis is needed to make sense of the trace, Lecture 30 recalled the definition and stated two further descriptions of the trace, without proof. They are written here for $n \times n$ matrices over a field $k$; for a linear map, take its matrix in any basis.

> [!theorem] Proposition §66.6: The Trace Is the Coefficient of $t$ in $\det(I + tA)$
> Let $A$ be an $n \times n$ matrix over $k$. Then $\det(I + tA)$ is a polynomial in $t$ with constant term $1$, and its coefficient of $t$ is $\operatorname{Tr}(A)$:
>
> $$
> \det(I + tA) = 1 + t\operatorname{Tr}(A) + (\text{terms divisible by } t^2).
> $$
>
> Over $\mathbb{R}$, this says $\operatorname{Tr}(A) = \dfrac{d}{dt}\det(I + tA)\Big|_{t=0}$.
>
> *Source: Lecture 30 (stated)*

^prop-66-6

> [!proof]+ Proof
> *Idea:* In the permutation formula for the determinant, every permutation other than the identity uses at least two off-diagonal entries of $I + tA$, each of which is a multiple of $t$.
>
> *(Not from class; filled in.)* Write $B = I + tA$. Its entries are polynomials in $t$: $B_{ii} = 1 + tA_{ii}$, and $B_{ij} = tA_{ij}$ for $i \neq j$. By the permutation formula for the determinant (a standard fact of linear algebra; Axler, Ch. 9),
>
> $$
> \det B = \sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) \prod_{i=1}^n B_{i\sigma(i)}.
> $$
>
> *The terms with $\sigma \neq e$.* Such a $\sigma$ moves at least two indices: if $\sigma(i) = j \neq i$, then $\sigma(j) \neq j$, because $\sigma$ is injective and $j$ is already the image of $i$. So the product $\prod_i B_{i\sigma(i)}$ contains at least two off-diagonal entries, each a multiple of $t$, and the term is divisible by $t^2$.
>
> *The term with $\sigma = e$.* It is
>
> $$
> \prod_{i=1}^n (1 + tA_{ii}) = 1 + t\sum_{i=1}^n A_{ii} + (\text{terms divisible by } t^2).
> $$
>
> Adding up gives the formula. Over $\mathbb{R}$, the derivative at $t = 0$ of a polynomial $1 + c_1t + c_2t^2 + \cdots$ is $c_1$.

^pf-66-6

In physical terms: if a material is distorted so that the point at position $x$ moves to $x + tAx$, then $\operatorname{Tr}(A)$ is the rate at which volumes change at $t = 0$, because the linear map $I + tA$ multiplies volumes by $\det(I + tA)$ (for small $t$).

> [!remark]- Connections
> - Linear Algebra: the permutation formula for the determinant is [[§37 Determinants#^ladr-9-46|LADR 9.46]].
> - The same derivative at any invertible $g$, $\frac{d}{dt}\big|_{t=0}\det(g + tA) = \det(g)\operatorname{Tr}(g^{-1}A)$: [[§12 The Classical Groups Are Topological Manifolds#^prop-12-1|591 Prop. §12.1]].

![[m493-68-3.svg]]

*(Lecture 30 drew the unit square and its slightly distorted image, with $e_1$ moved to $e_1 + tAe_1$; the matrix, the numbers and the labels are added.)* Proposition [[§66 Invariant Vectors#^prop-66-6|§66.6]] for $n = 2$ over $\mathbb{R}$, where $\det(I + tA) = (1 + ta_{11})(1 + ta_{22}) - t^2a_{12}a_{21} = 1 + t\operatorname{Tr}A + t^2\det A$ is the area of the image of the unit square under $I + tA$ (for small $t$). To first order in $t$ the area changes only through the stretches $ta_{11}$ and $ta_{22}$ of the two sides; the off-diagonal entries tilt the sides and change the area only at order $t^2$. For the matrix shown and $t = \frac14$: $1 + 0.4 + 0.028125 = 1.428125$.

> [!theorem] Proposition §66.7: The Trace Is the Only Linear Function That Vanishes on All $AB - BA$
> Let $n \geq 1$, and let $E_{ij}$ be the $n \times n$ matrix with the entry $1$ in position $(i, j)$ and $0$ elsewhere (a *matrix unit*).
>
> 1. The trace is a linear function from the $n \times n$ matrices over $k$ to $k$ with $\operatorname{Tr}(AB - BA) = 0$ for all $A$, $B$, and $\operatorname{Tr}(E_{11}) = 1$.
> 2. It is the only one: if $f$ is a linear function from the $n \times n$ matrices to $k$ with $f(AB - BA) = 0$ for all $A$, $B$ and $f(E_{11}) = 1$, then $f = \operatorname{Tr}$.
> 3. The matrices $AB - BA$ span the space of $n \times n$ matrices of trace zero. This is a subspace of dimension $n^2 - 1$ of the $n^2$-dimensional space of all $n \times n$ matrices.
>
> *Source: Lecture 30 (stated)*

^prop-66-7

> [!proof]+ Proof
> *Idea:* Every off-diagonal matrix unit, and every difference $E_{ii} - E_{jj}$, is of the form $AB - BA$.
>
> *(Not from class; filled in.)* **(1)** The trace is linear, because the diagonal entries of $aA + bB$ are $aA_{ii} + bB_{ii}$. $\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$ is Proposition [[§66 Invariant Vectors#^prop-66-1|§66.1]], and $E_{11}$ has the single diagonal entry $1$.
>
> **(2)** The matrix units multiply by the rule $E_{ij}E_{kl} = E_{il}$ if $j = k$, and $E_{ij}E_{kl} = 0$ if $j \neq k$: the $(a, b)$ entry of the product is $\sum_c (E_{ij})_{ac}(E_{kl})_{cb}$, and the only possibly nonzero summand has $a = i$, $c = j = k$, $b = l$.
>
> *Off-diagonal units.* For $i \neq j$, $E_{ii}E_{ij} = E_{ij}$ and $E_{ij}E_{ii} = 0$, so $E_{ij} = E_{ii}E_{ij} - E_{ij}E_{ii}$ and $f(E_{ij}) = 0$.
>
> *Diagonal units.* For $i \neq j$, $E_{ij}E_{ji} = E_{ii}$ and $E_{ji}E_{ij} = E_{jj}$, so $E_{ii} - E_{jj} = E_{ij}E_{ji} - E_{ji}E_{ij}$ and $f(E_{ii}) = f(E_{jj})$. Hence $f(E_{ii}) = f(E_{11}) = 1$ for every $i$.
>
> *Conclusion.* Every matrix is $A = \sum_{i,j} A_{ij}E_{ij}$, so by linearity $f(A) = \sum_{i,j} A_{ij}f(E_{ij}) = \sum_i A_{ii} = \operatorname{Tr}(A)$.
>
> **(3)** Let $Z$ be the span of all matrices $AB - BA$. By (1), every matrix in $Z$ has trace zero. Conversely, let $C$ be a matrix of trace zero. Then
>
> $$
> C = \sum_{i \neq j} C_{ij}E_{ij} + \sum_{i=2}^n C_{ii}\,(E_{ii} - E_{11}),
> $$
>
> because the coefficient of $E_{11}$ on the right is $-\sum_{i \geq 2} C_{ii}$, which equals $C_{11}$ since $\operatorname{Tr}(C) = 0$. By the two steps of (2), every $E_{ij}$ with $i \neq j$ and every $E_{ii} - E_{11}$ is of the form $AB - BA$. So $C \in Z$.
>
> *The dimension.* By the display, the $n^2 - n$ matrices $E_{ij}$ with $i \neq j$ and the $n - 1$ matrices $E_{ii} - E_{11}$ with $i \geq 2$ span the matrices of trace zero. They are linearly independent: in a linear combination of them, the coefficient of $E_{ij}$ ($i \neq j$) and the coefficient of $E_{ii} - E_{11}$ ($i \geq 2$) are the $(i, j)$ entry and the $(i, i)$ entry of the resulting matrix, so all coefficients are zero if the matrix is zero. Their number is $(n^2 - n) + (n - 1) = n^2 - 1$.

^pf-66-7

*Uses:* [[§66 Invariant Vectors#^prop-66-1|§66.1]]

> [!remark] Remark: Commutators in a Group and in a Ring
> The abelianization of a group sets every commutator $ghg^{-1}h^{-1}$ equal to the identity (Definition [[§47 Commutators#^def-47-3|§47.3]]); this forces the multiplication to be commutative. For matrices, where there is an addition as well as a multiplication, the corresponding step is to set every $AB - BA$ equal to zero, that is, to pass to the quotient of the vector space of $n \times n$ matrices by the span of all $AB - BA$. By Proposition [[§66 Invariant Vectors#^prop-66-7|§66.7]](3) this span has codimension one, and it is the kernel of the trace.
>
> The condition $\operatorname{Tr}(E_{11}) = 1$ is a normalization: every multiple $c \cdot \operatorname{Tr}$ also vanishes on all $AB - BA$. A second normalization with the same effect is that the trace of an idempotent is the dimension of its image (Proposition [[§66 Invariant Vectors#^prop-66-5|§66.5]]); $E_{11}$ is an idempotent with a one-dimensional image. The identity $\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$ is the fundamental property of the trace: little can be done with the trace without it.
>
> *Source: Lecture 30*

^rem-66-1

## Invariant Vectors and Averaging

> [!definition] Definition §66.3: Invariant Vectors
> Let $G$ be a group and $V$ a representation of $G$. The **invariant vectors** of $V$ are
>
> $$
> V^G = \{v \in V : g(v) = v \text{ for all } g \in G\}.
> $$
>
> *Source: WS 15 · Lecture 29*

^def-66-3

> [!theorem] Lemma §66.8: $V^G$ Is a Subrepresentation
> $V^G$ is a subrepresentation of $V$, and every $g \in G$ acts on it as the identity.
>
> *Source: Lecture 29 (stated) · proof not from lecture*

^lem-66-8

> [!proof]+ Proof
> $0 \in V^G$, since $g0 = 0$ by linearity. If $v, w \in V^G$ and $a, b \in k$, then $g(av + bw) = a\,gv + b\,gw = av + bw$ for every $g$, so $V^G$ is a subspace. If $v \in V^G$, then $gv = v \in V^G$, so $V^G$ is $G$-stable, and $g$ acts on it as the identity.

^pf-66-8

> [!definition] Definition §66.4: The Averaging Operator
> Let $G$ be a finite group, $k$ a field in which $|G| \neq 0$, and $V$ a representation of $G$ over $k$. The **averaging operator** is
>
> $$
> \pi: V \to V, \qquad \pi(v) = \frac{1}{|G|}\sum_{g \in G} g(v).
> $$
>
> *Source: WS 15 · Lecture 29*

^def-66-4

$\pi$ is linear, being an average of linear maps. Worksheet 15 and the lecture assume from here on that $G$ is finite and that the field contains $\mathbb{Q}$, which forces $|G| \neq 0$. The remark *Only $|G|$ Was Inverted* below explains which steps need which hypothesis.

> [!theorem] Proposition §66.9: The Image of the Average Is the Invariants
> In the setting of Definition [[§66 Invariant Vectors#^def-66-4|§66.4]]:
>
> 1. $\pi(v) = v$ for every $v \in V^G$;
> 2. $\operatorname{Im}(\pi) = V^G$.
>
> *Source: WS 15.3 · Lecture 29, board*

^prop-66-9

> [!proof]+ Proof
> *Idea:* Applying $h$ to the average re-indexes the sum; on an invariant vector every term of the sum is $v$.
>
> *$\operatorname{Im}(\pi) \subseteq V^G$.* Let $v = \pi(u) = \frac{1}{|G|}\sum_g g(u)$, and let $h \in G$. By linearity and the action axiom,
>
> $$
> h(v) = \frac{1}{|G|} \sum_{g \in G} (hg)(u) = \frac{1}{|G|} \sum_{g' \in G} g'(u) = \pi(u) = v,
> $$
>
> because as $g$ runs over $G$, so does $g' = hg$: left multiplication by $h$ is a bijection of $G$, with inverse $g' \mapsto h^{-1}g'$. This is the averaging trick again, as in WS 14.8 ($G$ Preserves the Averaged Inner Product, Proposition [[§63 Invariant Inner Products and Maschke over ℝ#^prop-63-5|§63.5]]).
>
> *$V^G \subseteq \operatorname{Im}(\pi)$, and (1).* If $v \in V^G$, then every $g(v) = v$, so
>
> $$
> \pi(v) = \frac{1}{|G|}(v + \cdots + v) = \frac{1}{|G|}\,\big(|G| \cdot 1_k\big)\,v = v;
> $$
>
> hence $v = \pi(v) \in \operatorname{Im}(\pi)$.

^pf-66-9

*Uses:* [[§63 Invariant Inner Products and Maschke over ℝ#^prop-63-5|§63.5]]

> [!theorem] Proposition §66.10: The Average Is Idempotent
> In the setting of Definition [[§66 Invariant Vectors#^def-66-4|§66.4]], $\pi^2 = \pi$.
>
> *Source: WS 15.4 · Lecture 29, board*

^prop-66-10

> [!proof]+ Proof
> Let $v \in V$. Then $\pi(v) \in \operatorname{Im}(\pi) = V^G$ by WS 15.3 (Proposition [[§66 Invariant Vectors#^prop-66-9|§66.9]](2)), and the second half of that proof shows $\pi(w) = w$ for every $w \in V^G$ (part (1)). So $\pi(\pi(v)) = \pi(v)$.

^pf-66-10

*Uses:* [[§66 Invariant Vectors#^prop-66-9|§66.9]]

> [!proof]+ Second proof (double sum)
> *(The lecture mentioned this route as the more computational alternative; written out here.)* Expanding both averages and using $h(g(v)) = (hg)(v)$,
>
> $$
> \pi(\pi(v)) = \frac{1}{|G|}\sum_{h \in G} h\Big(\frac{1}{|G|}\sum_{g \in G} g(v)\Big) = \frac{1}{|G|^2}\sum_{h \in G}\,\sum_{g \in G} (hg)(v).
> $$
>
> For fixed $h$, as $g$ runs over $G$ so does $g' = hg$, so the inner sum is $\sum_{g' \in G} g'(v)$ for every $h$. Hence
>
> $$
> \pi(\pi(v)) = \frac{1}{|G|^2}\,\big(|G| \cdot 1_k\big) \sum_{g' \in G} g'(v) = \frac{1}{|G|}\sum_{g' \in G} g'(v) = \pi(v).
> $$

^pf-66-10-2

> [!theorem] Lemma §66.11: The Averaging Operator Is a Homomorphism of Representations
> In the setting of Definition [[§66 Invariant Vectors#^def-66-4|§66.4]], $\pi(gv) = g\,\pi(v)$ for all $g \in G$ and $v \in V$: $\pi$ is a homomorphism of representations (Definition [[§61 Representations and Subrepresentations#^def-61-4|§61.4]]). In particular $\operatorname{Ker}(\pi)$ is a subrepresentation of $V$.
>
> *Source: not from lecture*

^lem-66-11

> [!proof]+ Proof
> Let $g \in G$ and $v \in V$. Right multiplication $h \mapsto hg$ is a bijection $G \to G$, so
>
> $$
> \pi(gv) = \frac{1}{|G|}\sum_{h \in G} (hg)(v) = \frac{1}{|G|}\sum_{g' \in G} g'(v) = \pi(v).
> $$
>
> On the other hand $g\pi(v) = \pi(v)$, since $\pi(v) \in V^G$ (Proposition [[§66 Invariant Vectors#^prop-66-9|§66.9]](2)). So $\pi(gv) = g\pi(v)$. Hence $\operatorname{Ker}(\pi)$ is a subrepresentation (Kernels and Images Are Subrepresentations, Proposition [[§61 Representations and Subrepresentations#^prop-61-5|§61.5]](1)).

^pf-66-11

*Uses:* [[§66 Invariant Vectors#^prop-66-9|§66.9]], [[§61 Representations and Subrepresentations#^prop-61-5|§61.5]]

> [!theorem] Corollary §66.12: Invariants Split Off
> In the setting of Definition [[§66 Invariant Vectors#^def-66-4|§66.4]],
>
> $$
> V = V^G \oplus \operatorname{Ker}(\pi).
> $$
>
> Both summands are subrepresentations, so this is a decomposition of $V$ into two subrepresentations.
>
> *Source: WS 15.5 · Lecture 29, board · the second sentence not from lecture*

^cor-66-12

> [!proof]+ Proof
> $\pi$ is idempotent (WS 15.4, Proposition [[§66 Invariant Vectors#^prop-66-10|§66.10]]), so $V = \operatorname{Ker}(\pi) \oplus \operatorname{Im}(\pi)$ (WS 15.1, Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-6|§62.6]]), and $\operatorname{Im}(\pi) = V^G$ (WS 15.3, Proposition [[§66 Invariant Vectors#^prop-66-9|§66.9]](2)).
>
> *The summands are subrepresentations.* *(Not from class.)* $\operatorname{Ker}(\pi)$ is one by Lemma [[§66 Invariant Vectors#^lem-66-11|§66.11]], and $V^G$ by Lemma [[§66 Invariant Vectors#^lem-66-8|§66.8]].

^pf-66-12

*Uses:* [[§66 Invariant Vectors#^prop-66-10|§66.10]], [[§62 Direct Sums and Maschke's Theorem#^prop-62-6|§62.6]], [[§66 Invariant Vectors#^prop-66-9|§66.9]], [[§66 Invariant Vectors#^lem-66-11|§66.11]], [[§66 Invariant Vectors#^lem-66-8|§66.8]], [[§61 Representations and Subrepresentations#^prop-61-5|§61.5]]

> [!remark] Remark: Only $|G|$ Was Inverted
> So far the only integer divided by is $|G|$, so WS 15.3–15.5 hold whenever $|G| \neq 0$ in the field, exactly Maschke's hypothesis. Since $\operatorname{Ker}(\pi)$ is also a subrepresentation (Lemma [[§66 Invariant Vectors#^lem-66-11|§66.11]]), this is Maschke's theorem for the particular subrepresentation $V^G$, with an explicit complement and no choice of an auxiliary idempotent. Problem Set 9 (Problem 9.3) uses the same idea to split off any subrepresentation $U$: the proof of Maschke's theorem (Theorem [[§62 Direct Sums and Maschke's Theorem#^thm-62-10|§62.10]]) averages an arbitrary idempotent with image $U$, and [[§68 Homomorphisms Between Representations|§68]] shows that this averaged idempotent is the averaging operator of another representation, $\operatorname{Hom}(V, W)$ (Corollary [[§68 Homomorphisms Between Representations#^cor-68-3|§68.3]]).
>
> *Source: Lecture 29 · the subrepresentation $\operatorname{Ker}\pi$ and the last sentence not from lecture*

^rem-66-2

> [!theorem] Theorem §66.13: Dimension of the Invariants
> Let $G$ be a finite group, $k$ a field containing $\mathbb{Q}$, and $V$ a finite-dimensional representation of $G$ over $k$. Then
>
> $$
> \dim V^G = \frac{1}{|G|}\sum_{g \in G} \operatorname{Tr}\rho_V(g).
> $$
>
> *Source: WS 15.6 · Lecture 29, board*

^thm-66-13

> [!proof]+ Proof
> *Idea:* $\dim V^G$ is the trace of the averaging operator, and the trace is linear.
>
> Since $\mathbb{Q} \subseteq k$, $|G| \cdot 1_k$ is the nonzero rational number $|G|$, so $\pi$ is defined. Since $\pi$ is idempotent with image $V^G$ (WS 15.3–15.4, Propositions [[§66 Invariant Vectors#^prop-66-9|§66.9]] and [[§66 Invariant Vectors#^prop-66-10|§66.10]]), WS 15.2 (Proposition [[§66 Invariant Vectors#^prop-66-5|§66.5]], with $\mathbb{Q} \subseteq k$) gives $\dim V^G = \dim \operatorname{Im}(\pi) = \operatorname{Tr}(\pi)$. The trace is linear (adding matrices adds traces, scaling scales them), so
>
> $$
> \operatorname{Tr}(\pi) = \operatorname{Tr}\Big( \frac{1}{|G|} \sum_{g \in G} \rho_V(g) \Big) = \frac{1}{|G|} \sum_{g \in G} \operatorname{Tr} \rho_V(g).
> $$

^pf-66-13

*Uses:* [[§66 Invariant Vectors#^prop-66-9|§66.9]], [[§66 Invariant Vectors#^prop-66-10|§66.10]], [[§66 Invariant Vectors#^prop-66-5|§66.5]]

> [!remark] Remark: Why the Field Should Contain $\mathbb{Q}$
> If the field has characteristic $p$ with $p \nmid |G|$, every step above still works, but the conclusion is weaker than it looks. $\dim V^G$ is an integer, and the formula only says that its image in the field equals the average of the traces computed in the field, so it determines $\dim V^G$ modulo $p$ (Example [[§66 Invariant Vectors#^ex-66-2|§66.2]]). For a group of order $60$ over a field in which $7 = 0$, dividing by $60$ is fine, but one learns $\dim V^G$ only mod $7$. When the field contains $\mathbb{Q}$, distinct integers stay distinct, and the formula computes $\dim V^G$ exactly.
>
> *Source: Lecture 29*

^rem-66-3

> [!theorem] Lemma §66.14: The Trace of a Permutation Representation
> Let a group $G$ act on a finite set $X$, and let $kX$ be the permutation representation (Definition [[§61 Representations and Subrepresentations#^def-61-2|§61.2]]). Then for every $g \in G$
>
> $$
> \operatorname{Tr}\rho_{kX}(g) = |\operatorname{Fix}(g)| \cdot 1_k,
> $$
>
> where $|\operatorname{Fix}(g)|$ is the number of $x \in X$ with $gx = x$.
>
> *Source: not from lecture*

^lem-66-14

> [!proof]+ Proof
> In the basis $(e_x)_{x \in X}$, $g e_x = e_{gx}$, so the column of the matrix of $\rho_{kX}(g)$ indexed by $x$ has the entry $1$ in row $gx$ and $0$ elsewhere. Its diagonal entry in position $(x, x)$ is $1$ if $gx = x$ and $0$ otherwise. Adding the diagonal entries gives $|\operatorname{Fix}(g)| \cdot 1_k$.

^pf-66-14

The lecture remarked that the formula resembles Burnside's Lemma (Theorem [[§30 Orbit–Stabilizer#^thm-30-7|§30.7]], PS 3.3) and left the connection to think about. It is an instance:

> [!theorem] Corollary §66.15: Burnside's Lemma from the Trace Formula
> Let a finite group $G$ act on a finite set $X$, let $\mathbb{Q} \subseteq k$, and let $kX$ be the permutation representation (Definition [[§61 Representations and Subrepresentations#^def-61-2|§61.2]]).
>
> 1. The orbit sums $s_O = \sum_{x \in O} e_x$, one for each orbit $O$, form a basis of $(kX)^G$. So $\dim (kX)^G = |G \backslash X|$, the number of orbits.
> 2. Hence $|G \backslash X| = \frac{1}{|G|}\sum_{g \in G} |\operatorname{Fix}(g)|$, which is Burnside's Lemma (Theorem [[§30 Orbit–Stabilizer#^thm-30-7|§30.7]]).
>
> *Source: Lecture 29 · (1) over $\mathbb{C}$: PS 12.1(1)*

^cor-66-15

> [!proof]+ Proof
> *Idea:* Counting orbits is counting invariant vectors of a permutation representation.
>
> *(The connection was raised in Lecture 29; the proof is not from class.)* **(1)** Let $v = \sum_{x} a_x e_x$. Then, substituting $y = gx$,
>
> $$
> gv = \sum_{x \in X} a_x e_{gx} = \sum_{y \in X} a_{g^{-1}y}\, e_y.
> $$
>
> So $gv = v$ for all $g$ if and only if $a_{g^{-1}y} = a_y$ for all $g \in G$ and $y \in X$, that is, if and only if $x \mapsto a_x$ is constant on each orbit, since $x$ and $y$ lie in the same orbit exactly when $x = g^{-1}y$ for some $g$. Such a $v$ is $\sum_O a_O\, s_O$, with $a_O$ the common value on $O$. So the orbit sums span $(kX)^G$. Each $s_O$ is invariant, by the criterion just proved. They are linearly independent, because distinct orbits are disjoint, so distinct $s_O$ involve disjoint sets of basis vectors $e_x$, and each $s_O \neq 0$ since orbits are nonempty.
>
> **(2)** By Theorem [[§66 Invariant Vectors#^thm-66-13|§66.13]] with $V = kX$, using Lemma [[§66 Invariant Vectors#^lem-66-14|§66.14]] and (1),
>
> $$
>
> |G \backslash X| = \dim (kX)^G = \frac{1}{|G|}\sum_{g \in G} \operatorname{Tr}\rho_{kX}(g) = \frac{1}{|G|}\sum_{g \in G} |\operatorname{Fix}(g)|.
> $$
>
> Both sides are rational numbers, and $\mathbb{Q} \subseteq k$, so this is the equality of Burnside's Lemma.

^pf-66-15

*Uses:* [[§66 Invariant Vectors#^thm-66-13|§66.13]], [[§66 Invariant Vectors#^lem-66-14|§66.14]]

> [!proof]+ Second proof of (1), over $\mathbb{C}$
> *(As submitted, PS 12.1(1).)* **The action on coefficients.** $G$ acts on $\mathbb{C} X$ by $g \cdot e_x = e_{gx}$, extended linearly. For $v = \sum_{x \in X} a_x e_x$ and $g \in G$, substituting $y = gx$,
>
> $$
> g \cdot v = \sum_{x \in X} a_x e_{gx} = \sum_{y \in X} a_{g^{-1}y}\, e_y .
> $$
>
> Comparing coefficients of the basis vectors $e_y$, $v$ is $G$-invariant if and only if
>
> $$
> a_{g^{-1}y} = a_y \qquad \text{for all } g \in G,\ y \in X . \tag{12.1.1}
> $$
>
> **Invariant vectors are constant along orbits.** Suppose $v$ is $G$-invariant, and let $x, y \in X$ lie in the same orbit, say $y = gx$ with $g \in G$. Then $x = g^{-1}y$, and by (12.1.1), $a_x = a_{g^{-1}y} = a_y$. Thus, for each orbit $O$, $a_x$ takes the same value for all $x \in O$; this value depends on $v$ and may differ from orbit to orbit. Conversely, suppose that for each orbit $O$, $a_x$ takes the same value for all $x \in O$. Since $g^{-1}y$ lies in the orbit of $y$, $a_{g^{-1}y} = a_y$ for all $g, y$, so $v$ is $G$-invariant by (12.1.1). Hence
>
> $$
> (\mathbb{C} X)^G = \Big\{ \sum_{x \in X} a_x e_x \;:\; \text{for each orbit } O,\ a_x \text{ takes the same value for all } x \in O \Big\} .
> $$
>
> **Counting.** Let $O_1, \dots, O_k$ be the orbits of $G$ on $X$, and choose a representative $x_j \in O_j$ for each $j$. Define the linear map
>
> $$
> \Phi \colon (\mathbb{C} X)^G \to \mathbb{C}^k , \qquad \sum_{x \in X} a_x e_x \mapsto (a_{x_1}, \dots, a_{x_k}) .
> $$
>
> $\Phi$ is injective: if $\Phi(v) = 0$, then for each $j$, $a_x$ takes the same value $a_{x_j} = 0$ for all $x \in O_j$; as the orbits cover $X$, $v = 0$. $\Phi$ is surjective: given $(c_1, \dots, c_k) \in \mathbb{C}^k$, set $a_x = c_j$ for $x \in O_j$; this is well defined since the orbits are disjoint, and for each $j$ it takes the same value $c_j$ for all $x \in O_j$, so $v = \sum_x a_x e_x \in (\mathbb{C} X)^G$, and $\Phi(v) = (c_1, \dots, c_k)$. Hence $\Phi$ is a linear isomorphism, and
>
> $$
> \dim (\mathbb{C} X)^G = k ,
> $$
>
> the number of orbits of $G$ on $X$.

^pf-66-15-2

> [!remark]- Connections
> - The first proof of Burnside's Lemma counts the pairs $(g, x)$ with $gx = x$ by orbit–stabilizer: [[§30 Orbit–Stabilizer#^thm-30-7|Thm. §30.7]], from [[493 Problem Set 3#^hw-3-3|Problem Set 3, Problem 3.3]].

Worksheet 15's formula therefore generalizes Burnside's Lemma from permutation representations to all finite-dimensional representations, with the number of fixed points replaced by the trace.

## Examples

> [!example] Example §66.3: The Trivial and the Sign Representation
> Let $\mathbb{Q} \subseteq k$.
>
> 1. If $G$ acts trivially on a finite-dimensional $V$ (Example [[§61 Representations and Subrepresentations#^ex-61-1|§61.1]]), then $V^G = V$ and $\operatorname{Tr}\rho_V(g) = \operatorname{Tr}(\mathrm{id}_V) = \dim V$ for every $g$, so Theorem [[§66 Invariant Vectors#^thm-66-13|§66.13]] reads $\dim V = \frac{1}{|G|} \cdot |G| \dim V$.
> 2. Let $n \geq 2$ and let $S_n$ act on $k$ by $\sigma \cdot c = \operatorname{sgn}(\sigma)\,c$, the sign representation (Example [[§61 Representations and Subrepresentations#^ex-61-2|§61.2]]). An invariant $c$ satisfies $-c = (1\,2) \cdot c = c$, so $2c = 0$ and $c = 0$: $k^{S_n} = \{0\}$. On the other side $\operatorname{Tr}\rho(\sigma) = \operatorname{sgn}(\sigma)$, and $\sum_{\sigma \in S_n} \operatorname{sgn}(\sigma) = 0$, since the even permutations $A_n$ and the [[§21 The Sign Homomorphism and the Alternating Group#^def-21-2|odd permutations]], the other coset of $A_n$, have $n!/2$ elements each. So both sides of the theorem are $0$.
>
> *Source: not from lecture*

^ex-66-3

> [!example] Example §66.4: $S_3$ on $k^3$ and on the Plane $x + y + z = 0$
> Let $\mathbb{Q} \subseteq k$, let $S_3$ permute the coordinates of $k^3 = k\{1,2,3\}$, and let $U_1 = k(1,1,1)$ and $U_2 = \{x + y + z = 0\}$ be the subrepresentations of Example [[§61 Representations and Subrepresentations#^ex-61-3|§61.3]].
>
> 1. *Invariant vectors.* If $(x, y, z)$ is invariant, then $(1\,2)$ gives $x = y$ and $(2\,3)$ gives $y = z$; conversely the constant vectors are fixed by every permutation. So $(k^3)^{S_3} = U_1$.
> 2. *The averaging operator.* As $\sigma$ runs over $S_3$, $\sigma(i)$ takes each value $j$ exactly twice: the $\sigma$ with $\sigma(i) = j$ form a coset of the stabilizer of $i$, which has $2$ elements. So
>
> $$
> \pi(e_i) = \frac16 \sum_{\sigma \in S_3} e_{\sigma(i)} = \frac{2}{6}(e_1 + e_2 + e_3), \qquad \pi(x, y, z) = \frac{x + y + z}{3}\,(1, 1, 1).
> $$
>
> Its matrix is $\frac13$ times the all-ones matrix, $\operatorname{Ker}\pi = U_2$, and Corollary [[§66 Invariant Vectors#^cor-66-12|§66.12]] is the decomposition $k^3 = U_1 \oplus U_2$ of When $k\{1,2,3\} = U_1 \oplus U_2$ (Proposition [[§61 Representations and Subrepresentations#^prop-61-3|§61.3]]).
> 3. *The count.* $\rho(\sigma)$ is a permutation matrix, so its trace is the number of [[§26 Stabilizers and Fixed Points#^def-26-2|fixed points]] of $\sigma$ (Lemma [[§66 Invariant Vectors#^lem-66-14|§66.14]]): $3$ for $e$, $1$ for each of the three transpositions, $0$ for each of the two $3$-cycles. So
>
> $$
> \frac16\big(3 + 3 \cdot 1 + 2 \cdot 0\big) = 1 = \dim U_1.
> $$
>
> 4. *The plane.* In a basis $(1,1,1), b_1, b_2$ with $b_1, b_2$ a basis of $U_2$, every $\rho(\sigma)$ is block diagonal (Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-2|§62.2]]) with blocks $[\,1\,]$ and $\rho_{U_2}(\sigma)$. So $\operatorname{Tr}\rho_{U_2}(\sigma) = \operatorname{Tr}\rho(\sigma) - 1$, which is $2$, $0$ (transpositions) and $-1$ ($3$-cycles). Then
>
> $$
> \frac16\big(2 + 3 \cdot 0 + 2 \cdot (-1)\big) = 0 = \dim U_2^{S_3},
> $$
>
> as it must be: $U_2^{S_3} = U_2 \cap U_1 = \{0\}$, since $3 \neq 0$ in $k$.
>
> *$S_3$ thread:* previous Example [[§65 Simple Representations#^ex-65-1|§65.1]]; next Example [[§67 Characters of Representations#^ex-67-1|§67.1]].
>
> *Source: not from lecture*

^ex-66-4

![[m493-63-1.svg]]

*(Not from lecture; figure added.)* The averaging operator of Example [[§66 Invariant Vectors#^ex-66-4|§66.4]] over $k = \mathbb{R}$, for $v = (1.5, 0.35, -0.65)$. Permuting the coordinates of $v$ gives six points (blue), its orbit. All of them have coordinate sum $1.2$, so they lie in the plane $x + y + z = 1.2$, where they form a hexagon. $\pi(v)$, the average of the six, is the centre of mass of the hexagon (red, $(0.4, 0.4, 0.4)$), and it lies on the line $U_1 = \mathbb{R}(1,1,1)$ of invariant vectors. The orange arrow $\pi(v) - v$ is parallel to the plane $x + y + z = 0$, so $v - \pi(v) \in U_2 = \operatorname{Ker}\pi$: this is the decomposition $v = \pi(v) + (v - \pi(v))$ of $\mathbb{R}^3 = U_1 \oplus U_2$.
