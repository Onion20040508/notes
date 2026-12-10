---
type: section
subject: "[[Group Theory]]"
chapter: 7
section: 33
tags: [group-theory, math493]
---
← [[§32 Linear Groups, the Cube, S₃ and A₄]] · ↑ [[· 7 Conjugacy and the Center]] · [[§34 Conjugation as an Action and the Class Equation]] →

*Stage: actions — Conjugacy classes partition a group. In $S_n$ the classes are exactly the cycle types, and for matrices conjugacy is similarity. An element is central exactly when its conjugacy class is a single element.*

*Reference: Pinter Ch. 13, Ex. I.*

> [!definition] Definition §33.1: Conjugacy Class
> For $g \in G$, the **conjugacy class** of $g$ is the set
>
> $$
> \operatorname{Conj}(g) := \{ h g h^{-1} : h \in G \},
> $$
>
> the set of all conjugates of $g$ ([[§18 Conjugation, Products, and Pointwise Products#^def-18-3|Def. §18.3]], [[§18 Conjugation, Products, and Pointwise Products#^def-18-2|§18.2]]: $hgh^{-1} = c_h(g)$).
>
> *Source: WS 3*
>
> *Pinter: Chapter 13, Exercise I1*

^def-33-1

> [!remark]- Connections
> - Normal subgroups are exactly the subgroups that are unions of classes: [[§39 Sources of Normal Subgroups#^prop-39-7|§39.7]]; characters are constant on classes: [[§46 Characters#^prop-46-1|§46.1]].

> [!definition] Definition §33.2: Cycle Type
> Let $\sigma \in S_n$ have disjoint-cycle decomposition $\sigma = c_1 c_2 \cdots c_k$, where every element of $\{1, \ldots, n\}$ occurs in exactly one $c_i$ (so fixed points are written as $1$-cycles), and let $r_i$ be the length of $c_i$, indexed so that $r_1 \geq r_2 \geq \cdots \geq r_k$. The **cycle type** of $\sigma$ is the sequence
>
> $$
> \lambda(\sigma) = (r_1, r_2, \ldots, r_k), \qquad r_1 + r_2 + \cdots + r_k = n,
> $$
>
> a **partition** of $n$. For example, in $S_5$: $\lambda\big((1\,2\,3)(4\,5)\big) = (3, 2)$; $\lambda\big((1\,2)(3)(4)(5)\big) = (2,1,1,1)$, usually abbreviated $2\,1^3$; $\lambda(e) = (1,1,1,1,1) = 1^5$.
>
> *Source: Lecture 35 · attribution uncertain*

^def-33-2

> [!theorem] Lemma §33.1: Conjugation Relabels the Entries
> Let $\sigma \in S_n$. For any cycle,
>
> $$
> \sigma\,(a_1\ a_2\ \cdots\ a_r)\,\sigma^{-1} = \big(\sigma(a_1)\ \sigma(a_2)\ \cdots\ \sigma(a_r)\big).
> $$
>
> More generally, for a permutation written in disjoint-cycle notation ([[§11 Disjoint Cycle Decomposition#^thm-11-3|§11.3]]), conjugating by $\sigma$ applies $\sigma$ to every entry:
>
> $$
> \sigma\,(a_{1,1}\ \cdots\ a_{1,r_1}) \cdots (a_{k,1}\ \cdots\ a_{k,r_k})\,\sigma^{-1} = \big(\sigma(a_{1,1})\ \cdots\ \sigma(a_{1,r_1})\big) \cdots \big(\sigma(a_{k,1})\ \cdots\ \sigma(a_{k,r_k})\big),
> $$
>
> and the cycles on the right are again disjoint. In particular a permutation and its conjugate have the same cycle type ([[§33 Conjugacy Classes#^def-33-2|Def. §33.2]]).
>
> *Source: Lecture 13 (stated)*
>
> *Pinter: Chapter 8, Exercises E1 and E4*

^lem-33-1

> [!proof]+ Proof
> This is Conjugation Relabels a Cycle (Proposition [[§12 Multiplying and Conjugating Cycles#^prop-12-1|§12.1]], [[§12 Multiplying and Conjugating Cycles|§12]]), whose proof treats one cycle and then a product of disjoint cycles $c_1 \cdots c_k$ factor by factor: $\sigma c_1 \cdots c_k \sigma^{-1} = (\sigma c_1 \sigma^{-1}) \cdots (\sigma c_k \sigma^{-1})$, since the $\sigma^{-1}\sigma$ inserted between consecutive factors cancel, and the relabeled cycles are pairwise disjoint because $\sigma$ is injective. Each $\sigma c_i \sigma^{-1}$ is a cycle of the same length as $c_i$, so the cycle type is unchanged.

^pf-33-1

*Uses:* [[§12 Multiplying and Conjugating Cycles#^prop-12-1|§12.1]]

> [!theorem] Proposition §33.2: Conjugacy Class of $(1\,2)$ in $S_n$
> Let $n \geq 2$, and let $(1\,2) \in S_n$ be the permutation $1 \mapsto 2$, $2 \mapsto 1$, $j \mapsto j$ for $j \geq 3$. The conjugacy class of $(1\,2)$ in $S_n$ is the set of all transpositions:
>
> $$
> \operatorname{Conj}\big((1\,2)\big) = \{ (i\ j) : 1 \leq i < j \leq n \},
> $$
>
> a set of $\binom{n}{2}$ elements.
>
> *Source: WS 3.2*
>
> *Pinter: Chapter 8, Exercises E1–E2*

^prop-33-2

> [!proof]+ Proof
> *Idea:* $\tau(1\,2)\tau^{-1} = (\tau(1)\ \tau(2))$; choose $\tau$ with $\tau(1) = i$, $\tau(2) = j$.
>
> By [[§33 Conjugacy Classes#^lem-33-1|Conjugation Relabels the Entries, §33.1]], for any $\tau \in S_n$,
>
> $$
> \tau\,(1\,2)\,\tau^{-1} = \big(\tau(1)\ \ \tau(2)\big),
> $$
>
> a transposition. So every conjugate of $(1\,2)$ is a transposition. Conversely, given a transposition $(i\ j)$, choose any $\tau \in S_n$ with $\tau(1) = i$ and $\tau(2) = j$ (possible since $i \neq j$; e.g. extend arbitrarily to a bijection); then $\tau(1\,2)\tau^{-1} = (i\ j)$. Hence $\operatorname{Conj}((1\,2))$ is exactly the set of transpositions, of which there are $\binom{n}{2}$, one for each $2$-element subset of $\{1, \ldots, n\}$.

^pf-33-2

*Uses:* [[§33 Conjugacy Classes#^def-33-1|Def. §33.1]], [[§33 Conjugacy Classes#^lem-33-1|§33.1]]

> [!theorem] Theorem §33.3: Conjugacy Classes in $S_n$ Are Cycle Types
> For $\sigma, \sigma' \in S_n$: $\sigma$ and $\sigma'$ are conjugate in $S_n$ if and only if $\lambda(\sigma) = \lambda(\sigma')$. Hence the conjugacy classes of $S_n$ are in bijection with the partitions of $n$.
>
> *Source: Lecture 35 (stated) · attribution uncertain*

^thm-33-3

> [!proof]+ Proof
> *Idea:* Conjugation relabels entries; for equal cycle types, match the two decompositions entry by entry.
>
> ($\Rightarrow$) Let $\sigma = c_1 c_2 \cdots c_k$ with disjoint cycles of lengths $r_1, \ldots, r_k$, and let $\tau \in S_n$. By [[§33 Conjugacy Classes#^lem-33-1|Conjugation Relabels the Entries, §33.1]], $\tau\sigma\tau^{-1} = (\tau c_1 \tau^{-1}) \cdots (\tau c_k \tau^{-1})$ is a product of disjoint cycles of the same lengths $r_1, \ldots, r_k$; i.e. $\lambda(\tau\sigma\tau^{-1}) = \lambda(\sigma)$.
>
> ($\Leftarrow$) Suppose $\lambda(\sigma) = \lambda(\sigma') = (r_1, \ldots, r_k)$. Write both decompositions with their cycles in the same length order:
>
> $$
> \sigma = (a_{1,1}\ \cdots\ a_{1,r_1})(a_{2,1}\ \cdots\ a_{2,r_2}) \cdots (a_{k,1}\ \cdots\ a_{k,r_k}),
> $$
>
> $$
> \sigma' = (b_{1,1}\ \cdots\ b_{1,r_1})(b_{2,1}\ \cdots\ b_{2,r_2}) \cdots (b_{k,1}\ \cdots\ b_{k,r_k}).
> $$
>
> Since the cycles of each decomposition are disjoint and together use every element once, the list $a_{1,1}, \ldots, a_{1,r_1}$, $a_{2,1}, \ldots, a_{k,r_k}$ is an enumeration of $\{1, \ldots, n\}$ without repetition, and likewise for the $b$'s. Define $\tau \in S_n$ by
>
> $$
> \tau(a_{i,j}) = b_{i,j} \qquad (1 \leq i \leq k,\ 1 \leq j \leq r_i);
> $$
>
> this is a well-defined bijection, since it matches the two enumerations entry by entry. By [[§33 Conjugacy Classes#^lem-33-1|Conjugation Relabels the Entries]],
>
> $$
> \tau\sigma\tau^{-1} = \big(\tau(a_{1,1})\ \cdots\ \tau(a_{1,r_1})\big) \cdots \big(\tau(a_{k,1})\ \cdots\ \tau(a_{k,r_k})\big)
> $$
>
> $$
> = (b_{1,1}\ \cdots\ b_{1,r_1}) \cdots (b_{k,1}\ \cdots\ b_{k,r_k}) = \sigma'.
> $$
>
> Finally, every partition $(r_1, \ldots, r_k)$ of $n$ is the cycle type of some permutation, for example of
>
> $$
> (1\ \cdots\ r_1)(r_1{+}1\ \cdots\ r_1{+}r_2)\cdots.
> $$
>
> So, by the two directions, $\operatorname{Conj}(\sigma) \mapsto \lambda(\sigma)$ is a well-defined bijection from the conjugacy classes of $S_n$ onto the partitions of $n$.

^pf-33-3

*Uses:* [[§11 Disjoint Cycle Decomposition#^thm-11-3|§11.3]], [[§33 Conjugacy Classes#^def-33-2|Def. §33.2]], [[§33 Conjugacy Classes#^lem-33-1|§33.1]]

> [!remark]- Connections
> - In $A_n$ a class of $S_n$ can split: [[§43 Simple Groups#^ex-43-1|Ex. §43.1]]; for $3$-cycles and $n \geq 5$ it does not: [[§43 Simple Groups#^lem-43-8|§43.8]].

> [!example] Example §33.1: Conjugating One Permutation to Another
> In $S_5$, let $\sigma = (1\,2\,3)(4\,5)$ and $\sigma' = (2\,5\,1)(3\,4)$; both have cycle type $(3,2)$. Reading off the entries in order,
>
> $$
> \tau: 1 \mapsto 2,\quad 2 \mapsto 5,\quad 3 \mapsto 1,\quad 4 \mapsto 3,\quad 5 \mapsto 4,
> $$
>
> i.e. $\tau = (1\,2\,5\,4\,3)$, and then $\tau\sigma\tau^{-1} = (\tau(1)\ \tau(2)\ \tau(3))(\tau(4)\ \tau(5)) = (2\,5\,1)(3\,4) = \sigma'$. The conjugating element is not unique: one may start each cycle of $\sigma'$ at any of its entries, and permute cycles of equal length among themselves.
>
> *Source: not from lecture · attribution uncertain*

^ex-33-1

![[m493-31-1.svg]]
*Conjugation relabels: $\tau\sigma\tau^{-1}$ has the same arrow diagram as $\sigma$, with each point $i$ renamed $\tau(i)$. In particular it has the same cycle type.*

> [!example] Example §33.2: Conjugacy Classes of $S_3$ and $S_4$
> $S_3$ has three conjugacy classes, by cycle type: $\{e\}$; the three transpositions $\{(1\,2), (1\,3), (2\,3)\}$; the two $3$-cycles $\{(1\,2\,3), (1\,3\,2)\}$. Sizes $1 + 3 + 2 = 6$. In $S_4$ the cycle types are $1^4$, $2\,1^2$, $2^2$, $3\,1$, $4$, with classes of sizes $1, 6, 3, 8, 6$, summing to $24$. Note that the class sizes need not divide each other, but each divides $|S_n|$ — explained by the [[§30 Orbit–Stabilizer#^thm-30-3|orbit–stabilizer theorem]] in [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]].
>
> *Source: WS 3.2 · Lecture 35 · attribution uncertain*

^ex-33-2

![[m493-31-2.svg]]
*The $24$ elements of $S_4$ sorted into conjugacy classes, one box per cycle type ([[§33 Conjugacy Classes#^def-33-2|Def. §33.2]]); the class sizes $1, 3, 8, 6, 6$ (red) sum to $24$. Any two elements in one box are conjugate, and no element of one box is conjugate to an element of another ([[§33 Conjugacy Classes#^thm-33-3|Theorem §33.3]]).*

> [!definition] Definition §33.3: Similar Matrices
> Two matrices $X, Y \in \operatorname{Mat}_{n \times n}(\mathbb{C})$ are called **similar** if $X = SYS^{-1}$ for some $S \in GL_n(\mathbb{C})$. Thus for $Y \in GL_n(\mathbb{C})$, the conjugacy class of $Y$ in $GL_n(\mathbb{C})$ is exactly the set of invertible matrices similar to $Y$. Similar matrices have the same characteristic polynomial: $\det(xI - SYS^{-1}) = \det(S(xI - Y)S^{-1}) = \det(xI - Y)$.
>
> *Source: Lecture 4*

^def-33-3

*Uses:* [[§37 Determinants#^ladr-9-49|LADR 9.49]]

> [!remark]- Connections
> - The operator version: [[§37 Determinants#^ladr-9-52|LADR 9.52 (Determinant is a similarity invariant)]].
> - Computational version: [[§41 The Characteristic Equation#^def-41-3|235 Def. §41.3]] (similar matrices, similarity transformations) and [[§41 The Characteristic Equation#^thm-41-6|235 Thm. §41.6]] (similar matrices have the same characteristic polynomial, hence the same eigenvalues with multiplicities).

> [!theorem] Proposition §33.4: Conjugacy Class of a Diagonal Matrix
> Let $D = \begin{pmatrix} 3 & 0 \\ 0 & 4 \end{pmatrix} \in GL_2(\mathbb{C})$. The conjugacy class of $D$ in $GL_2(\mathbb{C})$ is the set of all $2 \times 2$ complex matrices with eigenvalues $3$ and $4$:
>
> $$
> \operatorname{Conj}(D) = \{ A \in GL_2(\mathbb{C}) : \det(xI - A) = (x - 3)(x - 4) \} = \{ A \in \operatorname{Mat}_{2 \times 2}(\mathbb{C}) : \operatorname{tr} A = 7,\ \det A = 12 \}.
> $$
>
> *Source: WS 3.3*

^prop-33-4

> [!proof]+ Proof
> *Idea:* Distinct eigenvalues give an eigenvector basis $S = [\,v_3 \mid v_4\,]$, and then $A = SDS^{-1}$.
>
> ($\subseteq$) If $A = SDS^{-1}$, then $A$ is similar to $D$, so $\det(xI - A) = \det(xI - D) = (x - 3)(x - 4)$.
>
> ($\supseteq$) Suppose $\det(xI - A) = (x - 3)(x - 4)$, so $A$ has the two distinct eigenvalues $3$ and $4$. Choose eigenvectors $v_3, v_4 \in \mathbb{C}^2$ with $Av_3 = 3v_3$, $Av_4 = 4v_4$. [[Linearly independent eigenvectors|Eigenvectors for distinct eigenvalues are linearly independent]] (if $av_3 + bv_4 = 0$, apply $A$ to get $3av_3 + 4bv_4 = 0$; subtracting $3$ times the first relation gives $bv_4 = 0$, so $b = 0$, then $a = 0$), so $S = [\,v_3 \mid v_4\,]$ is invertible. Then $AS = [\,3v_3 \mid 4v_4\,] = SD$, i.e. $A = SDS^{-1} \in \operatorname{Conj}(D)$. Finally, a $2 \times 2$ matrix has characteristic polynomial $x^2 - (\operatorname{tr} A)x + \det A$, so the condition is $\operatorname{tr} A = 7$, $\det A = 12$; such $A$ is automatically invertible since $\det A \neq 0$.

^pf-33-4

> [!remark] Remark: What the Argument Uses
> The direction ($\supseteq$) needed the eigenvalues to be *distinct*, which forced diagonalizability. For a repeated eigenvalue the characteristic polynomial no longer determines the conjugacy class: Examples [[§33 Conjugacy Classes#^ex-33-3|§33.3]] and [[§33 Conjugacy Classes#^ex-33-4|§33.4]]. Conjugacy classes in $GL_n(\mathbb{C})$ are classified in general by Jordan normal form, of which this problem is the diagonalizable case.
>
> *Source: WS 3.3 · attribution uncertain*

^rem-33-1

> [!example] Example §33.3: The Conjugacy Class of $3I$
> The diagonal matrix $3I = \begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix} \in GL_2(\mathbb{C})$, with the repeated eigenvalue $3$, has conjugacy class $\{3I\}$: for every $S \in GL_2(\mathbb{C})$, $S(3I)S^{-1} = 3\,SS^{-1} = 3I$, since the scalar $3$ can be pulled out of the matrix product. Equivalently, $3I$ commutes with every matrix, so it is [[§33 Conjugacy Classes#^def-33-4|central]] in $GL_2(\mathbb{C})$ (Definition [[§33 Conjugacy Classes#^def-33-4|§33.4]] below).
>
> *Source: Lecture 4 · attribution uncertain*

^ex-33-3

> [!example] Example §33.4: Same Characteristic Polynomial as $3I$, Not Similar to It
> Let $J = \begin{pmatrix} 3 & 1 \\ 0 & 3 \end{pmatrix}$. It is upper triangular, so $\det(xI - J) = (x - 3)^2 = \det(xI - 3I)$, and $\det J = 9 \neq 0$, so $J \in GL_2(\mathbb{C})$. But $J$ is not similar to $3I$: by Example [[§33 Conjugacy Classes#^ex-33-3|§33.3]] the only matrix similar to $3I$ is $3I$ itself, and $J \neq 3I$ (their $(1,2)$ entries are $1$ and $0$).
>
> *Source: Lecture 4 · attribution uncertain*

^ex-33-4

> [!remark]- Connections
> - Jordan normal form: [[§32 Consequences of Generalized Eigenspace Decomposition#^ladr-8-46|LADR 8.46 (Jordan form)]].

> [!definition] Definition §33.4: Central Elements
> Let $G$ be a group and $z \in G$. We say $z$ is **central** in $G$ if $zg = gz$ for all $g \in G$.
>
> *Source: WS 3*

^def-33-4

> [!definition] Definition §33.5: The Center $Z(G)$
> The set of all [[§33 Conjugacy Classes#^def-33-4|central elements]] in $G$ is called the **center** of $G$ and written $Z(G)$.
>
> *Source: WS 3*
>
> *Pinter: Chapter 5, Exercise D3*

^def-33-5

> [!theorem] Proposition §33.5: Central iff Singleton Conjugacy Class
> Let $G$ be a group and $z \in G$. Then $z$ is central in $G$ if and only if $\operatorname{Conj}(z) = \{z\}$.
>
> *Source: WS 3.5*
>
> *Pinter: Chapter 15, Exercise G1*

^prop-33-5

> [!proof]+ Proof
> *Idea:* $gzg^{-1} = z$ for all $g$ is the same as $gz = zg$ for all $g$.
>
> For any $z$, $z \in \operatorname{Conj}(z)$ (take $g = e$), so $\operatorname{Conj}(z) = \{z\}$ says exactly that $gzg^{-1} = z$ for every $g \in G$. Multiplying on the right by $g$, this holds iff $gz = zg$ for every $g$, i.e. iff $z$ is central.

^pf-33-5

*Uses:* [[§33 Conjugacy Classes#^def-33-1|Def. §33.1]], [[§33 Conjugacy Classes#^def-33-4|Def. §33.4]]
