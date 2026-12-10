---
type: section
subject: "[[Group Theory]]"
chapter: 1
section: 2
tags: [group-theory, math493]
---
← [[§1 The Definition of a Group]] · ↑ [[· 1 Groups and Subgroups]] · [[§3 Basic Examples of Groups]] →

*Stage: groups — What the axioms alone give: cancellation, a unique identity and unique inverses, $(gh)^{-1} = h^{-1}g^{-1}$, one-sided inverses being enough, and unique solutions of $ax = b$, so every row and column of a group table is a permutation.*

*Source: WS 1.1–1.4*

*Reference: Pinter Ch. 4, Thms. 1–3.*

> [!theorem] Proposition §2.1: Cancellation, and What the Mixed Hypothesis Really Gives
> Let $g, h_1, h_2 \in G$.
> 1. **(Left cancellation)** If $g h_1 = g h_2$, then $h_1 = h_2$. (Likewise, $h_1 g = h_2 g$ implies $h_1 = h_2$: **right cancellation**.)
> 2. **(Mixed hypothesis — the worksheet's second part)** If $g h_1 = h_2 g$, then $h_2 = g h_1 g^{-1}$. In general this does *not* force $h_1 = h_2$ (see the example [[§2 First Consequences of the Axioms#^ex-2-1|The Mixed Hypothesis Does Not Cancel]], below); rather, $h_1 = h_2$ holds if and only if $g h_1 = h_1 g$, i.e. iff $g$ and $h_1$ commute.
>
> *Source: WS 1.1*
>
> *Pinter: Chapter 4, Theorem 1 (part 1)*

^prop-2-1

> [!proof]+ Proof
> *Idea:* Multiply by $g^{-1}$ on the same side; on opposite sides it conjugates instead of cancelling.
>
> **(1)** Suppose $g h_1 = g h_2$. Multiply both sides on the left by $g^{-1}$, which exists by axiom (2):
>
> $$ g^{-1} (g h_1) = g^{-1} (g h_2). $$
>
> By associativity (axiom (3)), $(g^{-1} g) h_1 = (g^{-1} g) h_2$, so by axiom (2), $e \cdot h_1 = e \cdot h_2$, and by axiom (1), $h_1 = h_2$.
>
> For right cancellation, suppose $h_1 g = h_2 g$. Multiplying both sides on the *right* by $g^{-1}$ and applying axioms (3), (2), (1) in the same order:
>
> $$ h_1 = h_1 (g g^{-1}) = (h_1 g) g^{-1} = (h_2 g) g^{-1} = h_2 (g g^{-1}) = h_2. $$
>
> **(2)** Suppose $g h_1 = h_2 g$. Multiplying both sides on the *right* by $g^{-1}$:
>
> $$ g h_1 g^{-1} = h_2 (g g^{-1}) = h_2. $$
>
> Now, if $h_1 = h_2$, substituting into the hypothesis gives $g h_1 = h_1 g$. Conversely, if $g h_1 = h_1 g$, then $h_2 = g h_1 g^{-1} = h_1 (g g^{-1}) = h_1$. So under the mixed hypothesis, $h_1 = h_2 \iff g h_1 = h_1 g$.

^pf-2-1

*Uses:* [[§1 The Definition of a Group#^def-1-1|Def. §1.1]]

> [!example] Example §2.1: The Mixed Hypothesis Does Not Cancel
> In $S_3$, take $g = (1\,2)$, $h_1 = (2\,3)$, $h_2 = (1\,3)$. Computing (right factor first):
>
> $$ g h_1 = (1\,2)(2\,3) = (1\,2\,3), \qquad h_2 g = (1\,3)(1\,2) = (1\,2\,3), $$
>
> so $g h_1 = h_2 g$ — yet $h_1 = (2\,3) \neq (1\,3) = h_2$. Consistently with [[§2 First Consequences of the Axioms#^prop-2-1|part (2)]], $h_2 = g h_1 g^{-1}$: conjugating the swap $2 \leftrightarrow 3$ by the relabeling $1 \leftrightarrow 2$ produces the swap $1 \leftrightarrow 3$.
>
> *(Not from lecture; from the student's worksheet solutions.)* The same failure occurs in the [[§3 Basic Examples of Groups#^def-3-6|general linear group]] $GL_2(\mathbb{R})$: take $g = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $h_1 = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$, $h_2 = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix}$, invertible with determinants $1$, $2$, $2$. Then
>
> $$ g h_1 = \begin{pmatrix} 1 & 2 \\ 0 & 2 \end{pmatrix} = h_2 g, $$
>
> yet $h_1 \neq h_2$, since their $(1,2)$ entries are $0$ and $1$. Again $h_2 = g h_1 g^{-1}$, as [[§2 First Consequences of the Axioms#^prop-2-1|part (2)]] predicts.
>
> *Source: WS 1.1*

^ex-2-1

![[m493-2-1.svg]]
*Conjugation relabels. The top row is $h_1 = (2\,3)$ (blue); the gray arrows are the relabeling $g = (1\,2)$. Carried along $g$, the swap $2 \leftrightarrow 3$ becomes the swap of $g(2) = 1$ and $g(3) = 3$, i.e. $h_2 = g h_1 g^{-1} = (1\,3)$ (red). Across-then-down equals down-then-across, which is $g h_1 = h_2 g$ — and still $h_1 \neq h_2$.*

> [!remark]- Connections
> - Revisited with cycle notation: [[§13 Subgroups of S₃#^ex-13-1|The Mixed Hypothesis of WS 1.1, Revisited]]; the general rule: [[§12 Multiplying and Conjugating Cycles#^prop-12-1|Conjugation Relabels a Cycle]].

> [!remark] Remark: Left vs. Right; Conjugation
> The moral of [[§2 First Consequences of the Axioms#^prop-2-1|part (2)]]: in a non-abelian group, “multiply both sides by $g^{-1}$” is only valid on the *same side* of both expressions; multiplying on opposite sides transports an element to its *conjugate* $g h g^{-1}$ instead of cancelling it. In an abelian group the mixed hypothesis *does* give $h_1 = h_2$. Conjugation — and the way conjugating a permutation “relabels” the objects it moves, as in [[§2 First Consequences of the Axioms#^ex-2-1|The Mixed Hypothesis Does Not Cancel]] — will become a central tool later ([[§38 Normal Subgroups#^def-38-1|normal subgroups]], [[§33 Conjugacy Classes#^def-33-1|conjugacy classes]]).
>
> *Source: WS 1.1*

^rem-2-1

> [!theorem] Proposition §2.2: Uniqueness of the Identity
> $G$ contains exactly one element $e$ obeying condition (1) of the [[§1 The Definition of a Group#^def-1-1|definition of a group]].
>
> *Source: WS 1.2*
>
> *Pinter: Chapter 4*

^prop-2-2

> [!proof]+ Proof
> *Idea:* Evaluate the single product $e \ast e'$ in two ways.
>
> Suppose $e$ and $e'$ both obey condition (1). Evaluate the single product $e * e'$ in two ways. Since $e'$ satisfies (1) (with $g = e$): $e * e' = e$. Since $e$ satisfies (1) (with $g = e'$): $e * e' = e'$. Hence $e = e * e' = e'$.

^pf-2-2

*Uses:* [[§1 The Definition of a Group#^def-1-1|Def. §1.1]]

> [!remark]- Connections
> - Same argument for the zero vector: [[§2 Definition of Vector Space#^ladr-1-26|LADR 1.26]]; for additive inverses, [[§2 Definition of Vector Space#^ladr-1-27|LADR 1.27]].

> [!theorem] Proposition §2.3: Uniqueness of Inverses
> For each $g \in G$, there is exactly one element $g^{-1} \in G$ obeying condition (2) of the [[§1 The Definition of a Group#^def-1-1|definition of a group]].
>
> *Source: WS 1.3*
>
> *Pinter: Chapter 4*

^prop-2-3

> [!proof]+ Proof
> *Idea:* Two inverses $h, h'$ of $g$ satisfy $gh = gh'$; cancel $g$.
>
> Suppose $h$ and $h'$ both obey condition (2) for $g$, i.e. $g h = h g = e$ and $g h' = h' g = e$. Then $g h = e = g h'$, so by left cancellation ([[§2 First Consequences of the Axioms#^prop-2-1|Cancellation, §2.1]]), $h = h'$.
>
> *Alternative direct computation (avoiding [[§2 First Consequences of the Axioms#^prop-2-1|WS 1.1]]):*
>
> $$ h = h \cdot e = h (g h') = (h g) h' = e \cdot h' = h'. $$

^pf-2-3

*Uses:* [[§2 First Consequences of the Axioms#^prop-2-1|§2.1]], [[§1 The Definition of a Group#^def-1-1|Def. §1.1]]

> [!remark]- Connections
> - Both uniqueness facts (§2.2, §2.3) appear in MATH 590 as a single remark: [[§26 Algebra Prerequisites꞉ Groups#^rem-26-2|Uniqueness of Identity and Inverses]]; the linear-algebra version: [[§10 Invertibility and Isomorphisms#^ladr-3-60|Inverse is unique]].

> [!remark] Remark: The Uniqueness Technique
> [[§2 First Consequences of the Axioms#^prop-2-3|WS 1.3]] gives the standard technique for computing inverses: since the inverse of $x$ is *unique*, to prove $y = x^{-1}$ it suffices to verify that $y$ satisfies the defining property $x y = y x = e$. [[§2 First Consequences of the Axioms#^prop-2-4|WS 1.4]] and [[§4 Subgroups#^prop-4-5|1.5]] below, and the identity $(AB)^{-1} = B^{-1} A^{-1}$ for [[§10 Invertibility and Isomorphisms#^ladr-3-80|matrices]], are all proved this way. (Compare the [[§26 Algebra Prerequisites꞉ Groups#^prop-26-4|590 notes]], where the same pattern proves bijectivity via a two-sided inverse.)
>
> *Source: WS 1.3*

^rem-2-2

> [!theorem] Proposition §2.4: Inverse of a Product
> For all $g, h \in G$:  $(gh)^{-1} = h^{-1} g^{-1}$.
>
> *Source: WS 1.4*
>
> *Pinter: Chapter 4, Theorem 3(i)*

^prop-2-4

> [!proof]+ Proof
> *Idea:* Check that $h^{-1}g^{-1}$ has the defining property of $(gh)^{-1}$; inverses are unique.
>
> By [[§2 First Consequences of the Axioms#^prop-2-3|WS 1.3]], it suffices to verify that $h^{-1} g^{-1}$ satisfies the defining property of the inverse of $gh$:
>
> $$ (gh)(h^{-1} g^{-1}) = g (h h^{-1}) g^{-1} = g \cdot e \cdot g^{-1} = g g^{-1} = e, $$
>
> $$ (h^{-1} g^{-1})(gh) = h^{-1} (g^{-1} g) h = h^{-1} \cdot e \cdot h = h^{-1} h = e. $$
>
> Since the inverse of $gh$ is unique and $h^{-1}g^{-1}$ satisfies its defining property, $(gh)^{-1} = h^{-1} g^{-1}$.

^pf-2-4

*Uses:* [[§2 First Consequences of the Axioms#^prop-2-3|§2.3]], [[§1 The Definition of a Group#^def-1-1|Def. §1.1]]

> [!remark]- Connections
> - The matrix case $(AC)^{-1} = C^{-1}A^{-1}$, proved the same way: [[§10 Invertibility and Isomorphisms#^ladr-3-80|LADR 3.80]].

> [!theorem] Corollary §2.5: Inverse of a Product of $n$ Elements
> For $g_1, \ldots, g_n \in G$:  $(g_1 g_2 \cdots g_n)^{-1} = g_n^{-1} \cdots g_2^{-1} g_1^{-1}$.
>
> *Source: WS 1.4 · the n-fold case not from lecture*
>
> *Pinter: Chapter 4*

^cor-2-5

> [!proof]+ Proof
> Induct on $n$, the case $n = 2$ being [[§2 First Consequences of the Axioms#^prop-2-4|the proposition]]: $(g_1 \cdots g_n)^{-1} = \big((g_1 \cdots g_{n-1})g_n\big)^{-1} = g_n^{-1}(g_1 \cdots g_{n-1})^{-1} = g_n^{-1}g_{n-1}^{-1} \cdots g_1^{-1}$.

^pf-2-5

*Uses:* [[§2 First Consequences of the Axioms#^prop-2-4|§2.4]], [[§1 The Definition of a Group#^prop-1-1|§1.1]], [[§1 The Set ℕ of Natural Numbers#^thm-1-1|451 §1.1]]

> [!remark] Remark: Socks and Shoes
> The order reversal is forced in non-abelian groups: to undo “put on socks, then shoes,” remove shoes first.
>
> *Source: not from lecture*

^rem-2-3

> [!theorem] Proposition §2.6: One-Sided Inverses Suffice
> Let $a, b \in G$.
> 1. If $ab = e$, then $b = a^{-1}$ and $a = b^{-1}$. Consequently $ab = e$ implies $ba = e$.
> 2. $(a^{-1})^{-1} = a$.
>
> *Pinter: Chapter 4, Theorem 2, Theorem 3(ii) and Exercise D1*

^prop-2-6

> [!proof]+ Proof
> **(1)** If $ab = e$, then $ab = a a^{-1}$, so $b = a^{-1}$ by left cancellation ([[§2 First Consequences of the Axioms#^prop-2-1|Cancellation, §2.1]]). Likewise $ab = e = b^{-1} b$ gives $a = b^{-1}$ by right cancellation. Then $ba = a^{-1} a = e$.
>
> **(2)** The element $a$ satisfies $a^{-1} a = a a^{-1} = e$, which is the defining property of the inverse of $a^{-1}$; by uniqueness of inverses ([[§2 First Consequences of the Axioms#^prop-2-3|Uniqueness of Inverses, §2.3]]), $(a^{-1})^{-1} = a$.

^pf-2-6

*Uses:* [[§2 First Consequences of the Axioms#^prop-2-1|§2.1]], [[§2 First Consequences of the Axioms#^prop-2-3|§2.3]]

> [!remark] Remark: Why One-Sided Suffices Here but Not in General
> In a group, checking $ab = e$ alone certifies $b = a^{-1}$; the other equation $ba = e$ comes free. This is special to groups (it uses that $a$ already *has* a two-sided inverse). In monoids — e.g. functions $X \to X$ under composition for infinite $X$ — a one-sided inverse need not be two-sided (Example [[§2 First Consequences of the Axioms#^ex-2-2|§2.2]]).
>
> *Source: not from lecture*

^rem-2-4

> [!example] Example §2.2: The Shift on $\mathbb{N}$: a One-Sided Inverse That Is Not Two-Sided
> Functions $\mathbb{N} \to \mathbb{N}$ under composition form a monoid (composition is associative, with identity $\operatorname{id}_{\mathbb{N}}$), not a group. In it, the shift $s(n) = n + 1$ has a left inverse but no right inverse.
>
> Let $n_0$ be the least element of $\mathbb{N}$ (whichever convention is used for $\mathbb{N}$). Note that $s(n) = n + 1 > n \geq n_0$, so $n_0$ is not a value of $s$.
>
> **A left inverse.** Define $t \colon \mathbb{N} \to \mathbb{N}$ by $t(n_0) = n_0$ and $t(n) = n - 1$ for $n > n_0$ (then $n - 1 \geq n_0$, so $t(n) \in \mathbb{N}$). For every $n \in \mathbb{N}$, $s(n) = n + 1 > n_0$, hence $t(s(n)) = (n + 1) - 1 = n$. So $t \circ s = \operatorname{id}_{\mathbb{N}}$.
>
> **No right inverse.** Suppose $r \colon \mathbb{N} \to \mathbb{N}$ satisfied $s \circ r = \operatorname{id}_{\mathbb{N}}$. Then $n_0 = s(r(n_0)) = r(n_0) + 1 \geq n_0 + 1$, a contradiction. In particular the left inverse $t$ is not two-sided: $s(t(n_0)) = n_0 + 1 \neq n_0$, so $s \circ t \neq \operatorname{id}_{\mathbb{N}}$.
>
> *Source: not from lecture*

^ex-2-2

*Uses:* [[§2 First Consequences of the Axioms#^prop-2-1|§2.1]], [[§2 First Consequences of the Axioms#^prop-2-3|§2.3]]

> [!remark]- Connections
> - For linear maps between spaces of the same finite dimension one-sided also suffices, for a different reason (dimension): [[§10 Invertibility and Isomorphisms#^ladr-3-68|ST = I ⟺ TS = I]]; the infinite-dimensional shifts on $\mathbb{F}^\infty$ fail it exactly like the shift on $\mathbb{N}$ ([[§10 Invertibility and Isomorphisms#^ladr-3-65|LADR 3.65]]).
> - Functions: a left inverse gives injectivity, a right inverse surjectivity: [[§26 Algebra Prerequisites꞉ Groups#^prop-26-4|Bijectivity via Two-Sided Inverse]].
> - See also: the matrix case in 591, where $gg^\ast = I$ already gives $g^\ast g = I$ (by determinants), so U(n) is cut out by one equation: [[§23 The Orthogonal and Unitary Groups as Smooth Manifolds#^lem-23-4|591 Lemma §23.4]].

> [!theorem] Proposition §2.7: Unique Solvability of Linear Equations
> Let $a, b \in G$. The equation $ax = b$ has exactly one solution $x \in G$, namely $x = a^{-1} b$; and $xa = b$ has exactly one solution, namely $x = b a^{-1}$.
>
> *Pinter: Chapter 4, Theorem 1 and Exercise B6*

^prop-2-7

> [!proof]+ Proof
> **Existence:** $a(a^{-1} b) = (a a^{-1}) b = b$. **Uniqueness:** if $ax = b = ax'$, then $x = x'$ by left cancellation. The equation $xa = b$ is handled symmetrically with right cancellation.

^pf-2-7

*Uses:* [[§1 The Definition of a Group#^def-1-1|Def. §1.1]], [[§2 First Consequences of the Axioms#^prop-2-1|§2.1]]

> [!theorem] Corollary §2.8: Latin Square Property
> In the multiplication table of a finite group, every element appears exactly once in each row and exactly once in each column; that is, the table is a *Latin square*.
>
> *Source: not from lecture · attribution uncertain*
>
> *Pinter: Chapter 4, Exercise F2 (rows)*

^cor-2-8

> [!proof]+ Proof
> In the row of $a$, the element $b$ appears in column $x$ iff $ax = b$, and by [[§2 First Consequences of the Axioms#^prop-2-7|Unique Solvability]] this has exactly one solution: existence gives “at least once,” uniqueness (cancellation) “at most once.” Columns are handled the same way with $xa = b$.

^pf-2-8

*Uses:* [[§2 First Consequences of the Axioms#^prop-2-7|§2.7]]

The Latin square property is visible in the $S_3$ table ([[§10 Cycle Notation and the Group S₃|§10]]). Its converse fails:

> [!example] Example §2.3: A Latin Square That Is Not a Group Table
> A Latin square need not be a group table, since associativity is not encoded row by row. On the set $\{0, 1, 2\}$ define an operation $\ast$ by the table (entry in row $x$, column $y$ is $x \ast y$; it records $x - y$, brought into $\{0, 1, 2\}$ by adding $3$ if negative):
>
> | $\ast$ | $0$ | $1$ | $2$ |
> |---|---|---|---|
> | $0$ | $0$ | $2$ | $1$ |
> | $1$ | $1$ | $0$ | $2$ |
> | $2$ | $2$ | $1$ | $0$ |
>
> **It is a Latin square:** the rows read $0, 2, 1$; $\ 1, 0, 2$; $\ 2, 1, 0$, and the columns read $0, 1, 2$; $\ 2, 0, 1$; $\ 1, 2, 0$, so each of $0, 1, 2$ appears exactly once in every row and every column.
>
> **It is not a group table:** the operation is not associative, since
>
> $$
> (0 \ast 1) \ast 1 = 2 \ast 1 = 1, \qquad 0 \ast (1 \ast 1) = 0 \ast 0 = 0.
> $$
>
> (It has no identity element either: an identity $e$ would need row $e$ to read $0, 1, 2$, and no row does.) So no group has this table, although the table has the property of Corollary [[§2 First Consequences of the Axioms#^cor-2-8|§2.8]].
>
> *Source: not from lecture*

^ex-2-3

*Uses:* [[§2 First Consequences of the Axioms#^prop-2-7|§2.7]]

> [!remark]- Connections
> - Multiplication tables are defined and computed in [[§14 Multiplication Tables#^def-14-1|Multiplication Table]]; the unit-group analogue (finiteness plus cancellation): [[§8 Invertibility and Unit Groups#^prop-8-4|Multiplication by a Nonzero Class Permutes the Nonzero Classes]].
