---
type: section
subject: "[[Group Theory]]"
chapter: 12
section: 67
tags: [group-theory, math493]
---
← [[§66 Invariant Vectors]] · ↑ [[· 12 Characters]] · [[§68 Homomorphisms Between Representations]] →

*Stage: characters — The character of a representation is $g \mapsto \operatorname{Tr}\rho_V(g)$. It is a class function, adds over direct sums, depends only on the isomorphism class, and over $\mathbb{C}$ satisfies $\chi_V(g^{-1}) = \overline{\chi_V(g)}$.*

*Source: Lecture 29. Last subsection: Worksheet 16.3–16.5 (Lecture 30; not done in class), the Lectures 31 and 34, and Problem Set 10, Problem 10.1.*

> [!definition] Definition §67.1: The Character of a Representation
> Let $V$ be a finite-dimensional representation of $G$ over $k$. The **character** of $V$ is the function
>
> $$
> \chi_V: G \to k, \qquad \chi_V(g) = \operatorname{Tr}\rho_V(g)
> $$
>
> (Definition [[§66 Invariant Vectors#^def-66-2|§66.2]]).
>
> *Source: WS 15 · Lecture 29*

^def-67-1

> [!remark]- Connections
> - Not the characters of [[§46 Characters#^def-46-1|Def. §46.1]] (homomorphisms to an abelian group), except in dimension $1$: see the remark *Two Meanings of “Character”* below.

In this language, WS 15.6 (Theorem [[§66 Invariant Vectors#^thm-66-13|§66.13]]) reads

$$
\dim V^G = \frac{1}{|G|}\sum_{g \in G} \chi_V(g).
$$

Many things in representation theory can be computed from characters, starting with this one.

> [!remark] Remark: Two Meanings of “Character”
> In [[§46 Characters|§46]] a character was a homomorphism from $G$ to an abelian group, most often $k^\times$ (Definition [[§46 Characters#^def-46-1|§46.1]]). A character with values in $k^\times$ is the special case of a one-dimensional representation (One-Dimensional Representations and Characters, Example [[§61 Representations and Subrepresentations#^ex-61-2|§61.2]]): for $V = k$, $\rho_V(g)$ is the $1 \times 1$ matrix $[\chi(g)]$, whose trace is $\chi(g)$, so $\chi_V = \chi$. In general $\chi_V$ is not a homomorphism (Example [[§67 Characters of Representations#^ex-67-2|§67.2]]).
>
> *Source: Lecture 29*

^rem-67-1

> [!theorem] Proposition §67.1: Characters Are Class Functions
> Let $V$ be a finite-dimensional representation of $G$. Then
>
> 1. $\chi_V(e) = (\dim V) \cdot 1_k$;
> 2. $\chi_V(hgh^{-1}) = \chi_V(g)$ for all $g, h \in G$: the character is constant on each conjugacy class.
>
> *Source: Lecture 29 · WS 18.1*

^prop-67-1

> [!proof]+ Proof
> *(Part (2) is also WS 18.1.)* **(1)** *(Not from class; filled in.)* $e$ acts as the identity (action axiom), whose matrix in any basis is the identity matrix, of trace $(\dim V) \cdot 1_k$.
>
> **(2)** *(Lecture 29, board.)* Since $\rho_V$ is a homomorphism (Representations Are Homomorphisms to $GL(V)$, Proposition [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]),
>
> $$
> \rho_V(hgh^{-1}) = \rho_V(h)\,\rho_V(g)\,\rho_V(h)^{-1},
> $$
>
> and $\operatorname{Tr}(SAS^{-1}) = \operatorname{Tr}(A)$ for invertible $S$ (Corollary [[§66 Invariant Vectors#^cor-66-2|§66.2]], from $\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$, Proposition [[§66 Invariant Vectors#^prop-66-1|§66.1]]). Hence $\chi_V(hgh^{-1}) = \operatorname{Tr}\rho_V(g) = \chi_V(g)$.

^pf-67-1

*Uses:* [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]], [[§66 Invariant Vectors#^cor-66-2|§66.2]], [[§66 Invariant Vectors#^prop-66-1|§66.1]]

> [!theorem] Corollary §67.2: Characters of Elements Conjugate to Their Inverses
> Let $V$ be a finite-dimensional representation of $G$ and $g \in G$. If $g$ is conjugate to $g^{-1}$, then $\chi_V(g^{-1}) = \chi_V(g)$. In particular this holds for every element of a symmetric group $S_n$, since $g$ and $g^{-1}$ have the same cycle type (Theorem [[§33 Conjugacy Classes#^thm-33-3|§33.3]]).
>
> *Source: not from lecture*

^cor-67-2

> [!proof]+ Proof
> If $g^{-1} = hgh^{-1}$, then $\chi_V(g^{-1}) = \chi_V(hgh^{-1}) = \chi_V(g)$ by Proposition [[§67 Characters of Representations#^prop-67-1|§67.1]](2). An element of $S_n$ and its inverse have the same cycle type: the inverse of a cycle $(a_1\,a_2\,\ldots\,a_m)$ is the cycle $(a_m\,\ldots\,a_2\,a_1)$ of the same length, and the inverse of a product of disjoint cycles is the product of their inverses. So they are conjugate by Theorem [[§33 Conjugacy Classes#^thm-33-3|§33.3]].

^pf-67-2

*Uses:* [[§67 Characters of Representations#^prop-67-1|§67.1]], [[§33 Conjugacy Classes#^thm-33-3|§33.3]]

So a character is determined by one value per conjugacy class, which is much less data than one value per element: groups usually have many fewer conjugacy classes than elements. This is the analogue of Characters Are Constant on Conjugacy Classes (Proposition [[§46 Characters#^prop-46-1|§46.1]]) for the new meaning of the word, with a different reason: the trace is invariant under conjugation, while a homomorphism to an abelian group is constant on conjugacy classes because the target is commutative.

> [!theorem] Lemma §67.3: The Trace of a Direct Sum of Maps
> Let $W = U \oplus V$ (Definition [[§62 Direct Sums and Maschke's Theorem#^def-62-1|§62.1]]) be finite-dimensional, let $A: U \to U$ and $B: V \to V$ be linear, and let $A \oplus B: W \to W$, $u + v \mapsto Au + Bv$. Then
>
> $$
> \operatorname{Tr}(A \oplus B) = \operatorname{Tr}(A) + \operatorname{Tr}(B).
> $$
>
> *Source: Lecture 29*

^lem-67-3

> [!proof]+ Proof
> *(Proposed in class and proved on the board in Lecture 29.)* By Bases of a Direct Sum (Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-1|§62.1]]), a basis $u_1, \ldots, u_m$ of $U$ and a basis $v_1, \ldots, v_n$ of $V$ together form a basis of $W$. In it the matrix of $A \oplus B$ is block diagonal, $\left(\begin{smallmatrix} A & 0 \\ 0 & B \end{smallmatrix}\right)$: $A$ uses nothing from $V$, and $B$ nothing from $U$. Its diagonal is that of $A$ followed by that of $B$, so the traces add.

^pf-67-3

*Uses:* [[§62 Direct Sums and Maschke's Theorem#^prop-62-1|§62.1]]

> [!theorem] Proposition §67.4: Characters Add over Direct Sums
> If $W = U \oplus V$ is a finite-dimensional representation of $G$ and $U$, $V$ are subrepresentations, then $\chi_W = \chi_U + \chi_V$. For external direct sums of several representations, see Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]].
>
> *Source: Lecture 29 · WS 18.2 · Lecture 33, board*

^prop-67-4

> [!proof]+ Proof
> *(WS 18.2 repeats it, with the block matrix on the board in Lecture 33.)* Here $\rho_W(g) = \rho_U(g) \oplus \rho_V(g)$, since $g(u + v) = gu + gv$ with $gu \in U$ and $gv \in V$ (WS 14.2, Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-2|§62.2]]). Taking traces, by Lemma [[§67 Characters of Representations#^lem-67-3|§67.3]], gives $\chi_W(g) = \chi_U(g) + \chi_V(g)$.

^pf-67-4

*Uses:* [[§62 Direct Sums and Maschke's Theorem#^prop-62-2|§62.2]], [[§67 Characters of Representations#^lem-67-3|§67.3]], [[§62 Direct Sums and Maschke's Theorem#^prop-62-1|§62.1]]

> [!theorem] Lemma §67.5: Isomorphic Representations Have the Same Character
> Let $V$ and $V'$ be finite-dimensional representations of $G$ and $\beta: V \to V'$ an isomorphism of $G$-representations (Definition [[§61 Representations and Subrepresentations#^def-61-5|§61.5]]). Then $\dim V = \dim V'$ and $\chi_V = \chi_{V'}$.
>
> *Source: not from lecture · used in [[§70 Schur's Lemma and Multiplicities|§70]]*

^lem-67-5

> [!proof]+ Proof
> Let $v_1, \ldots, v_n$ be a basis of $V$. Since $\beta$ is linear and bijective, $\beta(v_1), \ldots, \beta(v_n)$ is a basis of $V'$, so $\dim V' = n$. Let $g \in G$ and let $M$ be the matrix of $\rho_V(g)$ in the basis $v_1, \ldots, v_n$: $gv_j = \sum_i M_{ij}v_i$. Then
>
> $$
> g\,\beta(v_j) = \beta(gv_j) = \sum_i M_{ij}\,\beta(v_i),
> $$
>
> so $M$ is also the matrix of $\rho_{V'}(g)$ in the basis $\beta(v_1), \ldots, \beta(v_n)$. Hence $\chi_{V'}(g) = \operatorname{Tr}(M) = \chi_V(g)$.

^pf-67-5

> [!definition] Definition §67.2: Character Table
> The **character table** of $G$ has one column for each [[§33 Conjugacy Classes#^def-33-1|conjugacy class]] of $G$, headed by a representative of the class, and one row for each simple representation (Definition [[§65 Simple Representations#^def-65-1|§65.1]]) of $G$, up to [[§61 Representations and Subrepresentations#^def-61-5|isomorphism]]. The entry is the value of the character $\chi_S$ on the class. Characters of other representations are sometimes listed in further rows below a line, as in Example [[§67 Characters of Representations#^ex-67-1|§67.1]].
>
> *Source: Lecture 29 · WS 18, which fixes that only simple representations are listed, each isomorphism class once*

^def-67-2

> [!example] Example §67.1: Characters of $S_3$ over $\mathbb{R}$
> The conjugacy classes of $S_3$ are the cycle types (Conjugacy Classes in $S_n$ Are Cycle Types, Theorem [[§33 Conjugacy Classes#^thm-33-3|§33.3]]), with representatives $e$, $(1\,2)$, $(1\,2\,3)$ and sizes $1$, $3$, $2$.
>
> | | $e$ | $(1\,2)$ | $(1\,2\,3)$ |
> |---|:-:|:-:|:-:|
> | trivial, $\mathbb{R}(1,1,1)$ | $1$ | $1$ | $1$ |
> | sign | $1$ | $-1$ | $1$ |
> | $U = (1,1,1)^\perp$ | $2$ | $0$ | $-1$ |
> | permutation, $\mathbb{R}^3 = \mathbb{R}(1,1,1) \oplus U$ | $3$ | $1$ | $0$ |
>
> - *Trivial:* every $\rho(g)$ is the $1 \times 1$ matrix $[1]$.
> - *Permutation representation:* the trace of a permutation matrix counts the basis vectors $e_i$ sent to themselves, i.e. the [[§26 Stabilizers and Fixed Points#^def-26-2|fixed points]]: $3$ for $e$, $1$ for $(1\,2)$, whose matrix $\left(\begin{smallmatrix} 0&1&0\\1&0&0\\0&0&1 \end{smallmatrix}\right)$ has one $1$ on the diagonal, and $0$ for $(1\,2\,3)$. It is not simple.
> - *$U$:* by additivity (Proposition [[§67 Characters of Representations#^prop-67-4|§67.4]]), $\chi_U = \chi_{\mathbb{R}^3} - \chi_{\mathrm{triv}} = (2, 0, -1)$, matching the traces of the matrices $\rho_{U_2}(g)$ in Example [[§61 Representations and Subrepresentations#^ex-61-3|§61.3]], where $U$ is called $U_2$.
> - *Sign:* $\rho(g) = [\operatorname{sgn} g]$, so the values are those of $\operatorname{sgn}$: $1$, $-1$, and $1$ for the even permutation $(1\,2\,3)$.
>
> The three rows above the line are simple: the first two are one-dimensional, and $U$ is simple by Example [[§65 Simple Representations#^ex-65-1|§65.1]]. That they are all the simple representations of $S_3$ is shown later (Example [[§71 The Character Table#^ex-71-1|§71.1]]).
> *(Not from class.)* Checking WS 15.6 against the table, with class sizes $1, 3, 2$: $\frac{1}{6}(3 + 3 \cdot 1 + 2 \cdot 0) = 1 = \dim (\mathbb{R}^3)^{S_3}$, the line $\mathbb{R}(1,1,1)$; $\frac{1}{6}(2 + 0 - 2) = 0$ for $U$; and $\frac16(1 - 3 + 2) = 0$ for the sign representation, as in Examples [[§66 Invariant Vectors#^ex-66-3|§66.3]] and [[§66 Invariant Vectors#^ex-66-4|§66.4]].
> *$S_3$ thread:* previous Example [[§66 Invariant Vectors#^ex-66-4|§66.4]]; next Example [[§68 Homomorphisms Between Representations#^ex-68-2|§68.2]].
>
> *Source: Lecture 29 · the check not from lecture*

^ex-67-1

![[m493-64-1.svg]]

*(Not from lecture; figure added.)* Where the rows of the table come from. Left: $S_3$ permutes the basis vectors $e_1, e_2, e_3$, drawn as the corners of a triangle. The trace of a permutation matrix is the number of fixed corners: $3$ for $e$, $1$ for $(1\,2)$, which reflects in the dashed mirror and fixes only $e_3$ (circled), and $0$ for $(1\,2\,3)$, which turns the triangle by $120^\circ$. Right: on the plane $U = (1,1,1)^\perp$, with $\bar e_i$ the projections of the $e_i$, $(1\,2)$ is the reflection in the dashed line. It fixes the red vector on the mirror (eigenvalue $+1$) and reverses the perpendicular vector $x$ (eigenvalue $-1$), so its trace is $1 + (-1) = 0$. The $3$-cycle is the rotation by $120^\circ$, with matrix $\left(\begin{smallmatrix} \cos 120^\circ & -\sin 120^\circ \\ \sin 120^\circ & \cos 120^\circ \end{smallmatrix}\right)$ in an orthonormal basis and trace $2\cos 120^\circ = -1$.

> [!example] Example §67.2: The Character of $k\{1,2,3\}$ Is Not a Homomorphism
> The character of the permutation representation $k\{1,2,3\} = k^3$ of $S_3$ takes the values $3$, $1$, $0$ on the three conjugacy classes (Example [[§67 Characters of Representations#^ex-67-1|§67.1]]). The value $0$ at $(1\,2\,3)$ does not lie in $k^\times$, so $\chi$ is not a homomorphism $S_3 \to k^\times$. And $\chi(e) = 3 \neq 1$ whenever $2 \neq 0$ in $k$, while a homomorphism sends $e$ to $1$.
>
> *Source: not from lecture*

^ex-67-2

## Characters at $g^{-1}$ over $\mathbb{R}$ and $\mathbb{C}$

Over $\mathbb{R}$ and $\mathbb{C}$ the value of a character at $g^{-1}$ is determined by its value at $g$; this simplifies the dimension formula of [[§68 Homomorphisms Between Representations|§68]] (Corollary [[§68 Homomorphisms Between Representations#^cor-68-8|§68.8]]). The complex case comes first, because the second proof of the real case uses it. Worksheet 16.3–16.5 were not done in Lecture 30. Lecture 31 recalled the statements of WS 16.3 and WS 16.5 (for a finite group, $\chi(g^{-1}) = \chi(g)$ over $\mathbb{R}$ and $\chi(g^{-1}) = \overline{\chi(g)}$ over $\mathbb{C}$) without proof, and the complex case (WS 16.4–16.5) became Problem 10.1 of Problem Set 10, which is Proposition [[§67 Characters of Representations#^prop-67-9|§67.9]] with the submitted proof. Lecture 34 then proved the complex case: a complex matrix with $A^m = I$ is diagonalizable because all simple complex representations of $\mathbb{Z}/m\mathbb{Z}$ are one-dimensional (Corollary [[§72 Representations of Cyclic Groups#^cor-72-8|§72.8]]), and the eigenvalues give $\operatorname{Tr}(A^{-1}) = \overline{\operatorname{Tr}(A)}$. The proof of Proposition [[§67 Characters of Representations#^prop-67-8|§67.8]] and the proof of part (1) of Proposition [[§67 Characters of Representations#^prop-67-6|§67.6]] are filled in. In terms of the dual representation, the two statements say $\chi_{V^\vee} = \chi_V$ and $\chi_{V^\vee} = \overline{\chi_V}$ (Corollary [[§69 Dual Representations#^cor-69-6|§69.6]]).

> [!theorem] Proposition §67.6: Matrices of Finite Order
> Let $A$ be an $n \times n$ complex matrix with $A^m = I$ for some positive integer $m$.
>
> 1. $A$ is diagonalizable, and every eigenvalue $\lambda$ of $A$ satisfies $\lambda^m = 1$; in particular $|\lambda| = 1$.
> 2. $\operatorname{Tr}(A^{-1}) = \overline{\operatorname{Tr}(A)}$.
>
> *Source: WS 16.4 · Lecture 34*

^prop-67-6

> [!proof]+ Proof
> *Idea:* $A$ generates a representation of the finite group $\mathbb{Z}/m\mathbb{Z}$ on $\mathbb{C}^n$; Maschke's theorem splits off one eigenvector at a time. On the unit circle, $\lambda^{-1} = \bar\lambda$.
>
> *(Part (1) is filled in; Lecture 34 proved it in another way, by counting the simple representations of $\mathbb{Z}/m\mathbb{Z}$: Corollary [[§72 Representations of Cyclic Groups#^cor-72-8|§72.8]]. Part (2) is the argument of the board of Lecture 34, with the steps written out; the worksheet's hint for (2) is to use the eigenvalues.)* $A$ is invertible, with inverse $A^{m-1}$.
>
> **(1) Eigenvalues.** Let $Av = \lambda v$ with $v \neq 0$. Then $v = A^mv = \lambda^m v$, so $\lambda^m = 1$. Taking absolute values, $|\lambda|^m = 1$, and $|\lambda|$ is a nonnegative real number, so $|\lambda| = 1$.
>
> **(1) Diagonalizable.** We show by induction on $\dim U$ that every subspace $U \subseteq \mathbb{C}^n$ with $AU \subseteq U$ has a basis of eigenvectors of $A$; the case $U = \mathbb{C}^n$ is the claim. If $U = \{0\}$ there is nothing to show. Let $U \neq \{0\}$. The rule $j \mapsto (A|_U)^j$ is well defined on $j \bmod m$, because $A^m = I$, and it is a homomorphism $\mathbb{Z}/m\mathbb{Z} \to GL(U)$. So $U$ is a representation of the finite group $\mathbb{Z}/m\mathbb{Z}$ over $\mathbb{C}$ (Proposition [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]), and its subrepresentations are the subspaces $U' \subseteq U$ with $AU' \subseteq U'$ (such a subspace is preserved by every power of $A$). A linear map from a nonzero finite-dimensional complex vector space to itself has an eigenvector (Axler, Ch. 5); let $v \in U$ be an eigenvector of $A|_U$. The line $\mathbb{C}v$ is a subrepresentation. Since $|\mathbb{Z}/m\mathbb{Z}| = m \neq 0$ in $\mathbb{C}$, Maschke's theorem (Theorem [[§62 Direct Sums and Maschke's Theorem#^thm-62-10|§62.10]]) gives a subrepresentation $U'$ with $U = \mathbb{C}v \oplus U'$. Then $AU' \subseteq U'$ and $\dim U' = \dim U - 1$, so by induction $U'$ has a basis of eigenvectors of $A$. Together with $v$ it is a basis of $U$ (Bases of a Direct Sum, Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-1|§62.1]]).
>
> **(2)** By (1) there is an invertible matrix $P$ with $A = PDP^{-1}$, $D = \operatorname{diag}(\lambda_1, \ldots, \lambda_n)$, where the $\lambda_i$ are the eigenvalues of $A$ with multiplicity. Then $A^{-1} = PD^{-1}P^{-1}$ with $D^{-1} = \operatorname{diag}(\lambda_1^{-1}, \ldots, \lambda_n^{-1})$. Since $|\lambda_i| = 1$, $\lambda_i\overline{\lambda_i} = |\lambda_i|^2 = 1$, so $\lambda_i^{-1} = \overline{\lambda_i}$. By The Trace of a Diagonalizable Matrix (Proposition [[§66 Invariant Vectors#^prop-66-3|§66.3]], PS 8.5(3)), applied to $A^{-1}$ and to $A$,
>
> $$
> \operatorname{Tr}(A^{-1}) = \sum_{i=1}^n \lambda_i^{-1} = \sum_{i=1}^n \overline{\lambda_i} = \overline{\sum_{i=1}^n \lambda_i} = \overline{\operatorname{Tr}(A)}.
> $$

^pf-67-6

*Uses:* [[§72 Representations of Cyclic Groups#^cor-72-8|§72.8]], [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]], [[§62 Direct Sums and Maschke's Theorem#^thm-62-10|§62.10]], [[§62 Direct Sums and Maschke's Theorem#^prop-62-1|§62.1]], [[§66 Invariant Vectors#^prop-66-3|§66.3]]

> [!remark]- Connections
> - Linear Algebra: an operator on a nonzero finite-dimensional complex vector space has an eigenvalue (Axler, Ch. 5). A second route to (1) goes through the [[§15 The Minimal Polynomial#^ladr-5-24|minimal polynomial]] of $A$, which divides $x^m - 1$; it is carried out in [[§67 Characters of Representations#^prop-67-9|Proposition §67.9]] (PS 10.1). A third route is the lecture's: all simple complex representations of $\mathbb{Z}/m\mathbb{Z}$ are one-dimensional, [[§72 Representations of Cyclic Groups#^cor-72-8|Corollary §72.8]].

![[m493-66-1.svg]]

*(Not from lecture; figure added.)* Proposition [[§67 Characters of Representations#^prop-67-6|§67.6]] for $A = \operatorname{diag}(\lambda_1, \lambda_2)$ with $\lambda_1 = e^{2\pi i/6}$ and $\lambda_2 = e^{2\pi i \cdot 2/6}$, so that $A^6 = I$. The eigenvalues of a matrix with $A^6 = I$ are among the six marked points of the unit circle. Inverting a point of the unit circle reflects it in the real axis (dashed), which is complex conjugation. So the eigenvalues of $A^{-1}$ (red) are the conjugates of those of $A$ (blue), and the two traces are conjugate: $i\sqrt{3}$ and $-i\sqrt{3}$.

> [!theorem] Corollary §67.7: Complex Characters under Inversion
> Let $G$ be a finite group and $V$ a finite-dimensional complex representation of $G$. Then for every $g \in G$
>
> $$
> \chi_V(g^{-1}) = \overline{\chi_V(g)}.
> $$
>
> *Source: WS 16.5 · Lecture 34*

^cor-67-7

> [!proof]+ Proof
> *(In the lecture: the trace identity for a matrix of finite order, applied to $\rho_V(g)$; the details are filled in.)* Choose a basis of $V$ and let $A$ be the matrix of $\rho_V(g)$ in it. Let $m = |G|$. Then $g^m = e$ (Corollary [[§29 The Index and Lagrange's Theorem#^cor-29-3|§29.3]]), so $A^m$ is the matrix of $\rho_V(g)^m = \rho_V(g^m) = \rho_V(e)$, the identity matrix. The matrix of $\rho_V(g^{-1}) = \rho_V(g)^{-1}$ is $A^{-1}$. By Proposition [[§67 Characters of Representations#^prop-67-6|§67.6]](2),
>
> $$
> \chi_V(g^{-1}) = \operatorname{Tr}(A^{-1}) = \overline{\operatorname{Tr}(A)} = \overline{\chi_V(g)}.
> $$

^pf-67-7

*Uses:* [[§29 The Index and Lagrange's Theorem#^cor-29-3|§29.3]], [[§67 Characters of Representations#^prop-67-6|§67.6]]

> [!proof]+ Second proof (unitary matrices; outline)
> *(The route Worksheet 16 mentions for readers who know sesquilinear forms. It rests on the statement in the remark *Why Not Bilinear, and Unitary Matrices* in [[§64 Sesquilinear and Hermitian Forms|§64]], proved as Proposition [[§64 Sesquilinear and Hermitian Forms#^prop-64-5|§64.5]].)* A finite group acting on a finite-dimensional complex vector space preserves a positive definite Hermitian form, and in a basis that is orthonormal for it (Proposition [[§64 Sesquilinear and Hermitian Forms#^prop-64-4|§64.4]]) every $M = \rho_V(g)$ is unitary, $M^\dagger M = I$ (Definition [[§64 Sesquilinear and Hermitian Forms#^def-64-4|§64.4]]). Since $\rho_V$ is a homomorphism (Proposition [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]), $\rho_V(g^{-1}) = M^{-1} = M^\dagger$. The diagonal entries of $M^\dagger = \bar M^T$ are the conjugates of those of $M$, so $\chi_V(g^{-1}) = \operatorname{Tr}(M^\dagger) = \overline{\operatorname{Tr}(M)} = \overline{\chi_V(g)}$.

^pf-67-7-2

*Uses:* [[§64 Sesquilinear and Hermitian Forms#^prop-64-5|§64.5]], [[§64 Sesquilinear and Hermitian Forms#^prop-64-4|§64.4]], [[§64 Sesquilinear and Hermitian Forms#^def-64-4|Def. §64.4]], [[§67 Characters of Representations#^prop-67-8|§67.8]], [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]

> [!theorem] Proposition §67.8: Real Characters Are Invariant under Inversion
> Let $G$ be a finite group and $V$ a finite-dimensional representation of $G$ over $\mathbb{R}$. Choose a basis of $V$ in which $G$ acts by orthogonal matrices (Corollary [[§63 Invariant Inner Products and Maschke over ℝ#^cor-63-7|§63.7]]). In this basis, for every $g \in G$,
>
> $$
> \rho_V(g^{-1}) = \rho_V(g)^{-1} = \rho_V(g)^T.
> $$
>
> Consequently $\chi_V(g^{-1}) = \chi_V(g)$ for every $g \in G$.
>
> *Source: WS 16.3*

^prop-67-8

> [!proof]+ Proof
> *(Filled in.)* *Why such a basis exists.* This is Finite Groups Act by Orthogonal Matrices (Corollary [[§63 Invariant Inner Products and Maschke over ℝ#^cor-63-7|§63.7]]): $G$ preserves the averaged inner product (Proposition [[§63 Invariant Inner Products and Maschke over ℝ#^prop-63-5|§63.5]]), and in a basis that is orthonormal for it every $\rho_V(g)$ is an orthogonal matrix.
>
> *The two equalities.* Since $\rho_V$ is a homomorphism (Proposition [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]), $\rho_V(g^{-1})\rho_V(g) = \rho_V(e) = I$, so $\rho_V(g^{-1}) = \rho_V(g)^{-1}$. Write $M = \rho_V(g)$. It is orthogonal, $M^TM = I$, so $M^{-1} = M^T$.
>
> *The characters.* A matrix and its transpose have the same diagonal entries, so $\operatorname{Tr}(M^T) = \operatorname{Tr}(M)$ (Definition [[§66 Invariant Vectors#^def-66-1|§66.1]]). The trace of a linear map does not depend on the basis (Lemma [[§66 Invariant Vectors#^lem-66-4|§66.4]](1)), so it may be computed in this basis:
>
> $$
> \chi_V(g^{-1}) = \operatorname{Tr}\rho_V(g^{-1}) = \operatorname{Tr}(M^T) = \operatorname{Tr}(M) = \chi_V(g).
> $$

^pf-67-8

*Uses:* [[§63 Invariant Inner Products and Maschke over ℝ#^cor-63-7|§63.7]], [[§63 Invariant Inner Products and Maschke over ℝ#^prop-63-5|§63.5]], [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]], [[§66 Invariant Vectors#^def-66-1|Def. §66.1]], [[§66 Invariant Vectors#^cor-66-2|§66.2]], [[§66 Invariant Vectors#^lem-66-4|§66.4]]

> [!proof]+ Second proof of the equality of characters (from the complex case)
> *(Not from class. It uses WS 16.5, Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]].)* Choose any basis of $V$, and let $M_h$ be the real matrix of $\rho_V(h)$ for $h \in G$. A real invertible matrix is also a complex invertible matrix, so $h \mapsto M_h$ is a homomorphism $G \to GL_n(\mathbb{C})$, a complex representation of $G$ on $\mathbb{C}^n$ with the same traces: its character is $\chi_V$. By Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]], $\chi_V(g^{-1}) = \overline{\chi_V(g)}$. The number $\chi_V(g) = \operatorname{Tr}M_g$ is real, so $\overline{\chi_V(g)} = \chi_V(g)$. This proves $\chi_V(g^{-1}) = \chi_V(g)$, without the statement about orthogonal matrices.

^pf-67-8-2

*Uses:* [[§67 Characters of Representations#^cor-67-7|§67.7]]

> [!theorem] Proposition §67.9: Elements of a Finite Group Act Diagonalizably over $\mathbb{C}$
> Let $G$ be a finite group, $V$ a finite-dimensional representation of $G$ over $\mathbb{C}$, and $g \in G$.
>
> 1. There is a positive integer $N$ with $\rho_V(g)^N = \mathrm{id}_V$; the order of $g$ is such an $N$.
> 2. $\rho_V(g)$ is diagonalizable, and its eigenvalues are $N$-th roots of unity. In particular they are complex numbers of norm $1$.
> 3. In a basis of eigenvectors of $\rho_V(g)$, the matrix of $\rho_V(g^{-1})$ is the complex conjugate of the matrix of $\rho_V(g)$. Consequently $\chi_V(g^{-1}) = \overline{\chi_V(g)}$.
>
> *Source: PS 10.1 · WS 16.4–16.5 · Lecture 40 (review)*

^prop-67-9

> [!proof]+ Proof
> *(This takes up WS 16.4–16.5 for the linear map $\rho_V(g)$.)* *Idea:* the minimal polynomial of $\rho_V(g)$ divides $z^N - 1$, which has $N$ distinct roots, all of norm $1$; and for a number of norm $1$ the inverse is the complex conjugate.
>
> *(Problem Set 10, Problem 10.1, as submitted.)*
>
> **(1)** Since $G$ is finite, $g$ has finite order: the powers $g, g^2, g^3, \dots$ lie in the finite set $G$, so $g^a = g^b$ for some $1 \le a < b$, and then $g^{b-a} = e$. Let $N \ge 1$ be the order of $g$, so $g^N = e$. Since $\rho_V \colon G \to \mathrm{GL}(V)$ is a group homomorphism,
>
> $$
> \rho_V(g)^N = \rho_V(g^N) = \rho_V(e) = \mathrm{id}_V .
> $$
>
> **(2)** Let $T = \rho_V(g) \in \mathcal{L}(V)$ and let $N \ge 1$ be as in (1), so $T^N = \mathrm{id}_V$. Let $p$ be the minimal polynomial of $T$, the monic polynomial of smallest degree with $p(T) = 0$ ([[§15 The Minimal Polynomial#^ladr-5-24|Axler 5.24]]).
>
> **$p$ has distinct roots.** The polynomial $q(z) = z^N - 1$ satisfies $q(T) = T^N - \mathrm{id}_V = 0$, so $p$ divides $q$ ([[§15 The Minimal Polynomial#^ladr-5-29|Axler 5.29]]). The roots of $z^N - 1$ in $\mathbb{C}$ are the $N$-th roots of unity $\zeta_k = e^{2\pi i k/N}$, $k = 0, 1, \dots, N - 1$, which are $N$ distinct numbers; hence
>
> $$
> z^N - 1 = \prod_{k=0}^{N-1} (z - \zeta_k)
> $$
>
> with distinct $\zeta_k$. Since $p$ is a monic divisor of this product, by unique factorization of polynomials over $\mathbb{C}$, $p$ is a product of distinct factors $z - \zeta_k$:
>
> $$
> p(z) = (z - \lambda_1) \cdots (z - \lambda_m), \qquad \lambda_1, \dots, \lambda_m \in \{\zeta_0, \dots, \zeta_{N-1}\} \text{ distinct}.
> $$
>
> **$T$ is diagonalizable.** Since the minimal polynomial of $T$ is a product of distinct linear factors, $T$ is diagonalizable ([[§17 Diagonalizable Operators#^ladr-5-62|Axler 5.62]]).
>
> **The eigenvalues have norm $1$.** The eigenvalues of $T$ are the zeros of its minimal polynomial ([[§15 The Minimal Polynomial#^ladr-5-27|Axler 5.27]]), namely $\lambda_1, \dots, \lambda_m$. Each is an $N$-th root of unity $e^{2\pi i k/N}$, so $|\lambda_j| = 1$.
>
> **(3)** Let $n = \dim V$. By (2), $V$ has a basis $v_1, \dots, v_n$ of eigenvectors of $\rho_V(g)$, say $\rho_V(g) v_j = \mu_j v_j$, with $|\mu_j| = 1$ for each $j$.
>
> **$\rho_V(g^{-1})$ in this basis.** Since $\rho_V$ is a homomorphism, $\rho_V(g^{-1}) = \rho_V(g)^{-1}$. Applying $\rho_V(g)^{-1}$ to $\rho_V(g) v_j = \mu_j v_j$, and using $\mu_j \neq 0$, gives
>
> $$
> \rho_V(g^{-1}) v_j = \mu_j^{-1} v_j .
> $$
>
> Since $|\mu_j| = 1$, we have $\mu_j \overline{\mu_j} = |\mu_j|^2 = 1$, so $\mu_j^{-1} = \overline{\mu_j}$. Hence $v_1, \dots, v_n$ is also an eigenbasis of $\rho_V(g^{-1})$, with eigenvalues $\overline{\mu_1}, \dots, \overline{\mu_n}$.
>
> **The identity.** With respect to the basis $v_1, \dots, v_n$, the matrices of $\rho_V(g)$ and $\rho_V(g^{-1})$ are
>
> $$
> [\rho_V(g)] = \begin{pmatrix} \mu_1 & & \\ & \ddots & \\ & & \mu_n \end{pmatrix}, \qquad [\rho_V(g^{-1})] = \begin{pmatrix} \overline{\mu_1} & & \\ & \ddots & \\ & & \overline{\mu_n} \end{pmatrix} = \overline{[\rho_V(g)]} .
> $$
>
> Thus $\rho_V(g^{-1}) = \overline{\rho_V(g)}$, where matrices are taken with respect to an eigenbasis of $\rho_V(g)$. In particular, taking traces, which do not depend on the basis,
>
> $$
> \chi_V(g^{-1}) = \sum_{j=1}^n \overline{\mu_j} = \overline{\sum_{j=1}^n \mu_j} = \overline{\chi_V(g)} .
> $$

^pf-67-9

*Uses:* [[§15 The Minimal Polynomial#^ladr-5-24|§5.24]], [[§15 The Minimal Polynomial#^ladr-5-29|§5.29]], [[§17 Diagonalizable Operators#^ladr-5-62|§5.62]], [[§15 The Minimal Polynomial#^ladr-5-27|§5.27]]

> [!remark]- Connections
> - Linear Algebra: the minimal polynomial, [[§15 The Minimal Polynomial#^ladr-5-24|LADR 5.24]]; its zeros are the eigenvalues, [[§15 The Minimal Polynomial#^ladr-5-27|LADR 5.27]]; $q(T) = 0$ exactly when $q$ is a multiple of it, [[§15 The Minimal Polynomial#^ladr-5-29|LADR 5.29]]; diagonalizable exactly when it is a product of distinct linear factors, [[§17 Diagonalizable Operators#^ladr-5-62|LADR 5.62]].

**Transcription note (PS 10.1).** The problem set prints part (3) as $\rho_V(g^{-1}) = \overline{\rho_V(g)}$. The complex conjugate of a linear map is not defined without a basis, so the submitted solution proves the equation for the matrices in a basis of eigenvectors of $\rho_V(g)$ and deduces the statement about characters, which is WS 16.5 (Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]]). The problem set adds that the corresponding result for real representations is the one of WS 16.3 (Proposition [[§67 Characters of Representations#^prop-67-8|§67.8]]).

For the matrix $A$ of $\rho_V(g)$, parts (2) and (3) are a second proof of Matrices of Finite Order (WS 16.4, Proposition [[§67 Characters of Representations#^prop-67-6|§67.6]]), through the minimal polynomial instead of Maschke's theorem, and of Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]]. A third proof that $A$ is diagonalizable is the one of Lecture 34 (Corollary [[§72 Representations of Cyclic Groups#^cor-72-8|§72.8]]).
