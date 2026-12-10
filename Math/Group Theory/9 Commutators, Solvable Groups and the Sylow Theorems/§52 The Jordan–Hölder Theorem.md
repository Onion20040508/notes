---
type: section
subject: "[[Group Theory]]"
chapter: 9
section: 52
tags: [group-theory, math493]
---
← [[§51 The Grid of Intersections]] · ↑ [[· 9 Commutators, Solvable Groups and the Sylow Theorems]] · [[§53 S₃, S₄, Aₙ and GLₙ]] →

*Stage: structure — Any two composition series of a group have the same composition factors, up to order and isomorphism. A finite group is solvable exactly when all its composition factors are cyclic of prime order; examples include $S_4$ and $A_5$.*

*Source: Lecture and Worksheet 12 (Lecture 24, the statement); Lecture 25, which finished the proof (WS 12.6). The proof uses the grid of [[§51 The Grid of Intersections|§51]].*

> [!theorem] Theorem §52.1: Jordan–Hölder Theorem
> Let $G$ be any group, and let
>
> $$
> \{e\} = X_0 \trianglelefteq X_1 \trianglelefteq \cdots \trianglelefteq X_m = G \quad\text{and}\quad \{e\} = Y_0 \trianglelefteq Y_1 \trianglelefteq \cdots \trianglelefteq Y_n = G
> $$
>
> be two composition series, with quotients $S_i = X_i/X_{i-1}$ and $T_j = Y_j/Y_{j-1}$. Then $m = n$, and there is a permutation $\sigma \in S_n$ with $S_i \cong T_{\sigma(i)}$ for $1 \leq i \leq m$.
>
> *Source: Lectures 24, 25 · WS 12*

^thm-52-1

> [!proof]+ Proof
> *Idea:* each column and each row changes exactly once; the impossible squares force every column changeover to be a row changeover, so the changeovers form a permutation, and at each of them the crossing square gives $S_i \cong T_j$.
>
> *(WS 12.6; Lecture 25.)*
>
> **Step 1: each column changes once.** Fix a column $i \in \{1, \ldots, m\}$. By Proposition [[§51 The Grid of Intersections#^prop-51-4|§51.4]](3) there is $j_0$ with $H_{ij}$ trivial for $j < j_0$ and $H_{ij} \cong S_i$ for $j \geq j_0$. Since $H_{i0} = \{e\}$ and $H_{in} = S_i \neq \{e\}$, we have $1 \leq j_0 \leq n$. Put $\tau(i) = j_0$. Then the square of column $i$ between rows $\tau(i) - 1$ and $\tau(i)$ has bottom edge “$=$” and top edge $S_i$, and it is the only square of the column with this property. This defines a map $\tau : \{1, \ldots, m\} \to \{1, \ldots, n\}$.
>
> **Step 2: each row changes once.** In the same way (the statement for the $V_{ij}$ in Proposition [[§51 The Grid of Intersections#^prop-51-4|§51.4]]), for each row $j \in \{1, \ldots, n\}$ there is exactly one $\rho(j) \in \{1, \ldots, m\}$ such that the square of row $j$ between columns $\rho(j) - 1$ and $\rho(j)$ has left edge “$=$” and right edge $T_j$.
>
> **Step 3: a column changeover is a row changeover.** Take the changeover square of column $i$ from Step 1: bottom “$=$”, top $S_i$. Among the nine kinds of square, those with this bottom and top are (a), (c) and the crossing square (v). By Proposition [[§51 The Grid of Intersections#^prop-51-5|§51.5]], (a) and (c) do not occur, so it is the crossing square: its left edge is “$=$” and its right edge is $T_{\tau(i)}$. It lies in row $\tau(i)$, between columns $i - 1$ and $i$, so by Step 2 it is the changeover square of row $\tau(i)$: $\rho(\tau(i)) = i$.
>
> **Step 4: a row changeover is a column changeover.** Symmetrically, the changeover square of row $j$ has left edge “$=$” and right edge $T_j$. The squares with these vertical edges are (b), (d) and (v), and (b), (d) do not occur. So it is the crossing square: bottom “$=$”, top $S_{\rho(j)}$, the changeover square of column $\rho(j)$. Hence $\tau(\rho(j)) = j$.
>
> **Step 5: $m = n$.** By Steps 3 and 4, $\tau$ and $\rho$ are inverse maps, so $\tau$ is a bijection from $\{1, \ldots, m\}$ to $\{1, \ldots, n\}$. Hence $m = n$, and $\sigma := \tau$ is a permutation in $S_n$.
>
> **Step 6: the isomorphisms.** For each $i$, the changeover square of column $i$ is a crossing square with top edge $S_i$ and right edge $T_{\sigma(i)}$. By Proposition [[§51 The Grid of Intersections#^prop-51-6|§51.6]], $S_i \cong T_{\sigma(i)}$.

^pf-52-1

*Uses:* [[§51 The Grid of Intersections#^prop-51-4|§51.4]], [[§51 The Grid of Intersections#^prop-51-5|§51.5]], [[§51 The Grid of Intersections#^prop-51-6|§51.6]]

> [!remark] Remark: Changeover Squares and Pipes
> By Proposition [[§51 The Grid of Intersections#^prop-51-4|§51.4]](3), the horizontal edges of column $i$ read, from the bottom up,
>
> $$
> =,\ \ldots,\ =,\ S_i,\ \ldots,\ S_i :
> $$
>
> the column starts with $H_{i0} = \{e\}$, ends with $H_{in} = S_i$ on the top row, and changes exactly once. The square where it changes is the **changeover square** of column $i$: its bottom edge is “$=$” and its top edge $S_i$. Likewise the vertical edges of row $j$ read $=, \ldots, =, T_j, \ldots, T_j$ from left to right, and row $j$ has one changeover square, with left edge “$=$” and right edge $T_j$. The impossible squares say that the changeover square of a column is the changeover square of a row, and conversely: the changeovers line up. The lecture records this with **pipes**. Along each column a pipe runs through its $S_i$ edges, from $S_i$ on the top row down to the changeover square; along each row a pipe runs through its $T_j$ edges, from $T_j$ on the right column back to the changeover square. The two meet in a crossing square, so each pipe joins one $S_i$ (top) to one $T_j$ (right), and carries a single simple group along its whole length. The figure below builds this in three steps; it is the proof above, as a picture.
>
> *Source: Lecture 25 · WS 12*

^rem-52-1

![[m493-50-3.svg]]

*(Figure after the board, in three steps.)* The case $m = n = 3$; the top row of the grid is the $X$-series and the right column the $Y$-series. (a) The horizontal edges: in each column, “$=$” (dashed) up to the changeover, then $S_i$. (b) The vertical edges: in each row, “$=$” up to the changeover, then $T_j$. (c) The changeover squares (shaded) coincide; they are crossing squares, one in each row and each column, like the $1$s of a permutation matrix. Each pipe comes down from $S_i$ and turns right to $T_{\sigma(i)}$; here $S_1 \cong T_2$, $S_2 \cong T_3$, $S_3 \cong T_1$, the matching drawn on the board. Where two pipes cross (a square of type (i)), nothing happens.

> [!remark] Remark: Peeling Off Atoms
> Read a composition series from the top: $G = G_N \trianglerighteq G_{N-1} \trianglerighteq \cdots \trianglerighteq G_0 = \{e\}$ peels off one simple quotient $G_N/G_{N-1}$ at a time, each step passing to a smaller [[§38 Normal Subgroups#^def-38-1|normal subgroup]]. The theorem says that in whatever order the pieces are peeled off, the same atoms come off, with the same multiplicities. This is the lecture's justification for treating simple groups as the right objects to understand first.
>
> *Source: Lecture 25*

^rem-52-2

> [!example] Example §52.1: The Order of the Factors Is Not Arbitrary
> Is every ordering of the composition factors realized by some composition series? In $(\mathbb{Z}/p\mathbb{Z})^n$ every matching between two composition series occurs (Example [[§52 The Jordan–Hölder Theorem#^ex-52-2|§52.2]], Lecture 25), but there all factors are the same. When the factors differ, the answer is no in general (not from class). $S_3$ has the composition series $\{e\} \trianglelefteq A_3 \trianglelefteq S_3$, with factors $\mathbb{Z}/3, \mathbb{Z}/2$ in that order, and no composition series with the factors in the order $\mathbb{Z}/2, \mathbb{Z}/3$.
>
> *Source: Lecture 24 · Lecture 25*

^ex-52-1

> [!proof]+ Proof
> *($S_3$ not from class.)* A composition series with first factor $\mathbb{Z}/2$ and second $\mathbb{Z}/3$ would be $\{e\} \trianglelefteq G_1 \trianglelefteq S_3$ with $|G_1| = 2$ and $G_1$ normal in $S_3$. But the subgroups of order $2$ of $S_3$ are the $\langle (i\,j) \rangle$, and none is normal: $(1\,3)(1\,2)(1\,3) = (2\,3)$.

^pf-ex-52-1

> [!example] Example §52.2: Flags in $(\mathbb{Z}/p\mathbb{Z})^n$
> Let $G = (\mathbb{Z}/p\mathbb{Z})^n$, an $n$-dimensional vector space over $\mathbb{F}_p$, with standard basis $e_1, \ldots, e_n$. Every subgroup is normal ($G$ is abelian), and a chain of subspaces increasing one dimension at a time is a composition series, with every factor $\cong \mathbb{Z}/p\mathbb{Z}$. For a permutation $\sigma \in S_n$ take
>
> $$
> X_i = \langle e_1, \ldots, e_i \rangle, \qquad Y_j = \langle e_{\sigma(1)}, \ldots, e_{\sigma(j)} \rangle .
> $$
>
> Then $Y_j$ is spanned by the $e_k$ with $\sigma^{-1}(k) \leq j$, so $Z_{ij} = X_i \cap Y_j$ is spanned by the $e_k$ with $k \leq i$ and $\sigma^{-1}(k) \leq j$. Hence $H_{ij} = Z_{ij}/Z_{(i-1)j}$ is nontrivial exactly when $e_i \in Z_{ij}$, that is, when $j \geq \sigma^{-1}(i)$. The changeover of column $i$ is at row $\tau(i) = \sigma^{-1}(i)$: the pipes recover the permutation that defined the second flag (an exercise from lecture; with these conventions it comes out as $\sigma^{-1}$). So in this group every matching of the factors occurs.
>
> *Source: Lecture 25 · the computation not from lecture*

^ex-52-2

> [!theorem] Proposition §52.2: Solvable Groups and Composition Factors of Prime Order
> Let $G$ be a finite group.
>
> 1. If $G$ has a composition series all of whose factors are cyclic of prime order, then $G$ is solvable.
> 2. If $G$ is solvable, then $G$ has such a composition series.
> 3. Hence $G$ is solvable if and only if all of its composition factors are cyclic of prime order.
>
> *Source: not from lecture*

^prop-52-2

> [!proof]+ Proof
> *Idea:* cyclic factors are abelian; conversely, refine each abelian quotient by a composition series of it and pull back; Jordan–Hölder makes “the” composition factors well defined.
>
> **(1)** Each $\mathbb{Z}/p\mathbb{Z}$ is abelian, so such a composition series is a chain as in Definition [[§48 Solvable Groups#^def-48-1|§48.1]].
>
> **(2)** Let $\{e\} = G_0 \trianglelefteq \cdots \trianglelefteq G_N = G$ have abelian quotients. Fix $j$. The finite group $G_j/G_{j-1}$ has a composition series $\{e\} = Q_0 \trianglelefteq \cdots \trianglelefteq Q_b = G_j/G_{j-1}$ (Finite Groups Have Composition Series, Lemma [[§50 Composition Series#^lem-50-3|§50.3]]). With $\pi_j: G_j \to G_j/G_{j-1}$ the projection, the argument in the proof of that lemma shows that
>
> $$
> G_{j-1} = \pi_j^{-1}(Q_0) \trianglelefteq \pi_j^{-1}(Q_1) \trianglelefteq \cdots \trianglelefteq \pi_j^{-1}(Q_b) = G_j
> $$
>
> is a chain with quotients $\pi_j^{-1}(Q_i)/\pi_j^{-1}(Q_{i-1}) \cong Q_i/Q_{i-1}$. Each $Q_i/Q_{i-1}$ is simple, and abelian, being a quotient of a subgroup of the abelian group $G_j/G_{j-1}$; so it is $\cong \mathbb{Z}/p\mathbb{Z}$ for a prime $p$ (Abelian Simple Groups, Theorem [[§43 Simple Groups#^thm-43-1|§43.1]]). Inserting these chains between $G_{j-1}$ and $G_j$ for every $j$ gives a composition series of $G$ all of whose factors are cyclic of prime order.
>
> **(3)** $G$ has a composition series (Lemma [[§50 Composition Series#^lem-50-3|§50.3]]), and by the Jordan–Hölder Theorem (Theorem [[§52 The Jordan–Hölder Theorem#^thm-52-1|§52.1]]) all of its composition series have the same factors up to isomorphism and order. If $G$ is solvable, the series from (2) has factors cyclic of prime order, hence so do all. Conversely, if the composition factors are cyclic of prime order, $G$ is solvable by (1).

^pf-52-2

*Uses:* [[§48 Solvable Groups#^def-48-1|Def. §48.1]], [[§50 Composition Series#^lem-50-3|§50.3]], [[§43 Simple Groups#^thm-43-1|§43.1]], [[§52 The Jordan–Hölder Theorem#^thm-52-1|§52.1]]

> [!example] Example §52.3: A Composition Series of $S_4$
> The chain $\{e\} \trianglelefteq \langle (1\,2)(3\,4) \rangle \trianglelefteq K \trianglelefteq A_4 \trianglelefteq S_4$, with $K$ the Klein four-group (Definition [[§39 Sources of Normal Subgroups#^def-39-1|§39.1]]), is a composition series with factors $\mathbb{Z}/2, \mathbb{Z}/2, \mathbb{Z}/3, \mathbb{Z}/2$.
> - *Normality.* $\langle (1\,2)(3\,4) \rangle = \{e, (1\,2)(3\,4)\}$ has index $2$ in $K$, and $A_4$ has index $2$ in $S_4$, so both are normal (Subgroups of Index $2$ Are Normal, Proposition [[§39 Sources of Normal Subgroups#^prop-39-1|§39.1]]); $K \trianglelefteq A_4$ by The Pair-Partition Homomorphism (Proposition [[§41 The First and Second Isomorphism Theorems#^prop-41-3|§41.3]]).
> - *Quotients.* By Lagrange (Theorem [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]]) the quotients have orders $2$, $4/2 = 2$, $12/4 = 3$ and $24/12 = 2$, all prime, so each is cyclic of prime order (Groups of Prime Order, Theorem [[§29 The Index and Lagrange's Theorem#^thm-29-7|§29.7]]), hence simple (Theorem [[§43 Simple Groups#^thm-43-1|§43.1]]).
>
> By Proposition [[§52 The Jordan–Hölder Theorem#^prop-52-2|§52.2]](1) this shows again that $S_4$ is solvable, and by the Jordan–Hölder theorem every composition series of $S_4$ has these factors.
>
> *Source: not from lecture*

^ex-52-3

> [!example] Example §52.4: The Composition Factor of $A_5$
> $A_5$ is simple (Theorem [[§43 Simple Groups#^thm-43-9|§43.9]]), so $\{e\} \trianglelefteq A_5$ is a composition series with the single factor $A_5$; by the Jordan–Hölder theorem every composition series of $A_5$ has exactly this one factor. $A_5$ has order $60$, which is not prime, so the factor is not cyclic of prime order, and by Proposition [[§52 The Jordan–Hölder Theorem#^prop-52-2|§52.2]](3) $A_5$ is not solvable, in agreement with Corollary [[§49 The Derived Series#^cor-49-2|§49.2]].
>
> *Source: not from lecture*

^ex-52-4

> [!remark]- Connections
> - The permutation relating two complete flags is their relative position in the Bruhat decomposition: [[§55 The Sylow Theorems#^rem-55-3|the remark Flags and Relative Position]] and Proposition [[§55 The Sylow Theorems#^prop-55-15|§55.15]] (§55, office hours 11/4).

![[m493-50-4.svg]]

*(Figure after the board's cube, with the grid added.)* The lecture's three-dimensional picture, $n = 3$ and $\sigma = (2\,3)$: the line $X_1 = Y_1 = \langle e_1 \rangle$ lies in two different planes, $X_2 = \langle e_1, e_2 \rangle$ and $Y_2 = \langle e_1, e_3 \rangle$. In the grid (right; $X$-series on the top row, $Y$-series on the right column) equalities appear inside the grid even though none occur along the top row or the right column (the two series): for instance $Z_{22} = X_2 \cap Y_2 = \langle e_1 \rangle = Z_{11}$. The column changeovers are at rows $\tau(1) = 1$, $\tau(2) = 3$, $\tau(3) = 2$, which is $\sigma^{-1} = (2\,3)$.
