---
type: section
subject: "[[Group Theory]]"
chapter: 5
section: 21
tags: [group-theory, math493]
---
← [[§20 Polynomial Rings, Permutation Matrices, and Representations]] · ↑ [[· 5 Homomorphisms at Work꞉ Matrices, Signs, and Unit Groups]] · [[§22 The Structure of Uₙ]] →

*Stage: groups — The sign of a permutation, computed from inversions, from its action on $\Delta$ or as $\det M(\sigma)$, is a homomorphism $S_n \to \{\pm 1\}$. Its kernel is the alternating group $A_n$ of order $n!/2$; transpositions generate $S_n$ and $3$-cycles generate $A_n$.*

*Reference: Pinter Ch. 8 (even and odd permutations).*

*Source: [[493 Problem Set 1#^hw-1-5|PS 1.5]]; class discussion (Lecture 4).*

> [!definition] Definition §21.1: Inversions of a Permutation
> For $\sigma \in S_n$, an **inversion** of $\sigma$ is a pair $(i, j)$ with $1 \leq i < j \leq n$ and $\sigma(i) > \sigma(j)$: a pair whose order is reversed by $\sigma$. The number of inversions is written
>
> $$
> \operatorname{inv}(\sigma) = \#\{(i, j) : 1 \leq i < j \leq n,\ \sigma(i) > \sigma(j)\}.
> $$
>
> Equivalently, $\operatorname{inv}(\sigma)$ counts the pairs of entries in the sequence $(\sigma(1), \ldots, \sigma(n))$ that appear in decreasing order. An **adjacent inversion** is an index $k$ with $\sigma(k) > \sigma(k+1)$.
>
> *Source: PS 1.5(1)*

^def-21-1

> [!theorem] Lemma §21.1: Sorting by Adjacent Swaps
> Consider a sequence of $n$ distinct numbers, and let $\operatorname{inv}$ denote its number of inversions (pairs of positions $i < j$ whose entries are in decreasing order).
> 1. Swapping the two entries at an adjacent inversion decreases $\operatorname{inv}$ by exactly $1$.
> 2. The sequence has no adjacent inversion if and only if $\operatorname{inv} = 0$, i.e. it is sorted increasingly.
> 3. Consequently, repeatedly swapping at any adjacent inversion (*bubble sort*) terminates in the sorted sequence after exactly $\operatorname{inv}$ swaps.
> 4. If the sequence is $(\rho(1), \ldots, \rho(n))$ for $\rho \in S_n$, then swapping the entries at positions $k, k+1$ produces the sequence of $\rho \circ (k\ \ k{+}1)$.
>
> *Source: PS 1.5(1)*

^lem-21-1

> [!proof]+ Proof
> **(1)** For each value $v$ in the sequence, let $L(v)$ be the number of larger values appearing before $v$. Every inversion is counted exactly once, at its later (smaller) entry, so $\operatorname{inv} = \sum_v L(v)$. Let $p, q$ be adjacent with $p$ before $q$ and $p > q$, and swap them. $L(p)$ is unchanged ($q$ now precedes $p$, but $q < p$). $L(q)$ drops by exactly $1$ ($p$ no longer precedes $q$, and $p > q$ did count). For every other $v$, the set of values preceding $v$ is unchanged, since $p, q$ are both before $v$ or both after. So $\operatorname{inv}$ decreases by $1$.
>
> **(2)** If $\operatorname{inv} = 0$ there are no inversions at all. Conversely, with no adjacent inversion the entries strictly increase from each position to the next, hence (by transitivity) from any position to any later one, so $\operatorname{inv} = 0$.
>
> **(3)** By (1) and (2), a swap is available exactly when $\operatorname{inv} > 0$ and each swap lowers $\operatorname{inv}$ by $1$; so the process performs exactly $\operatorname{inv}$ swaps and stops at $\operatorname{inv} = 0$.
>
> **(4)** The new entry at position $k$ is $\rho(k+1) = (\rho \circ (k\ k{+}1))(k)$, at position $k+1$ it is $\rho(k) = (\rho \circ (k\ k{+}1))(k+1)$, and other positions are unchanged, as $(k\ k{+}1)$ fixes them.

^pf-21-1

*Uses:* [[§21 The Sign Homomorphism and the Alternating Group#^def-21-1|Def. §21.1]]

![[m493-20-1.svg]]
*Bubble sort on the sequence $(4, 3, 1, 2)$ of $\sigma = (1\,4\,2\,3)$ from [[§20 Polynomial Rings, Permutation Matrices, and Representations#^ex-20-4|Ex. §20.4]]. Each red crossing swaps an adjacent inversion and lowers $\operatorname{inv}$ by exactly one, so sorting takes $\operatorname{inv}(\sigma) = 5$ swaps and $\operatorname{sgn}(\sigma) = (-1)^5 = -1$. Two wires cross exactly when their values form an inversion ($1$ and $2$ never cross). Reading the swaps backwards gives [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-7|§21.7]] (1): $\sigma = t_5 t_4 t_3 t_2 t_1 = (2\,3)(1\,2)(3\,4)(2\,3)(1\,2)$.*

![[m493-20-a1.gif|460]]

*(Not from lecture; animation added, vault only.)* Bubble sort of $(4, 3, 1, 2)$, one adjacent swap at a time, with the inversion count. Each swap removes exactly one inversion, from $5$ to $0$, so the permutation is a product of $5$ adjacent transpositions and its sign is $(-1)^5 = -1$.

> [!remark]- Connections
> - Linear-algebra counterpart: [[§36 Alternating Multilinear Forms#^ladr-9-34|LADR 9.34]] (swapping two entries of a permutation changes the parity of the number of inversions).

> [!theorem] Theorem §21.2: Three Formulas for the Sign
> Let $\sigma \in S_n$, let $\Delta = \prod_{1 \leq i < j \leq n}(x_i - x_j) \in \mathbb{Q}[x_1, \ldots, x_n]$, and let $M(\sigma) \in GL_n(\mathbb{Q})$ be the [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-6|permutation matrix]]. Then
>
> $$
> \frac{\sigma \cdot \Delta}{\Delta} \;=\; (-1)^{\operatorname{inv}(\sigma)} \;=\; \det M(\sigma).
> $$
>
> *Source: PS 1.5(1)*

^thm-21-2

> [!proof]+ Proof
> *Idea:* Each inversion reverses one factor of $\Delta$; bubble sort swaps columns $\operatorname{inv}(\sigma)$ times.
>
> **First equality.** $\sigma \cdot \Delta = \prod_{i<j}(x_{\sigma(i)} - x_{\sigma(j)})$. Let $\mathcal{P}$ be the set of $2$-element subsets of $\{1, \ldots, n\}$; the factors of $\Delta$ correspond to $\mathcal{P}$, the subset $\{i, j\}$ ($i < j$) giving $x_i - x_j$ with the smaller index first. The map $\Sigma: \{i, j\} \mapsto \{\sigma(i), \sigma(j)\}$ is a bijection $\mathcal{P} \to \mathcal{P}$ (well-defined and lands in $\mathcal{P}$ by injectivity of $\sigma$; injective by applying $\sigma^{-1}$; surjective by surjectivity of $\sigma$). For a fixed pair $i < j$, the factor $x_{\sigma(i)} - x_{\sigma(j)}$ of $\sigma\cdot\Delta$ equals the $\Delta$-factor of $\Sigma(\{i,j\})$ if $\sigma(i) < \sigma(j)$, and equals *minus* it if $\sigma(i) > \sigma(j)$, i.e. exactly when $(i, j)$ is an inversion. Since multiplication of polynomials is commutative, the order of the factors is immaterial, and reindexing along $\Sigma$ gives
>
> $$
> \sigma \cdot \Delta = (-1)^{\operatorname{inv}(\sigma)} \prod_{\{i,j\} \in \mathcal{P}} (\Delta\text{-factor of } \Sigma\{i,j\}) = (-1)^{\operatorname{inv}(\sigma)}\, \Delta.
> $$
>
> As $\Delta$ is a product of nonzero polynomials it is nonzero, so $\sigma\cdot\Delta/\Delta = (-1)^{\operatorname{inv}(\sigma)}$.
>
> **Second equality.** The columns of $M(\sigma)$ are $e_{\sigma(1)}, \ldots, e_{\sigma(n)}$, so swapping entries at positions $k, k+1$ of the sequence $(\sigma(1), \ldots, \sigma(n))$ is exactly swapping columns $k, k+1$ of the matrix, which [[§37 Determinants#^ladr-9-57|multiplies the determinant by]] $-1$. Bubble sort ([[§21 The Sign Homomorphism and the Alternating Group#^lem-21-1|Lemma (3)]]) reaches the sequence $(1, \ldots, n)$, whose matrix is $I_n$, after exactly $\operatorname{inv}(\sigma)$ swaps. Hence $\det M(\sigma) = (-1)^{\operatorname{inv}(\sigma)} \det I_n = (-1)^{\operatorname{inv}(\sigma)}$.

^pf-21-2

*Uses:* [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-3|Def. §20.3]], and Representations#^prop-20-1|§20.1]], [[§21 The Sign Homomorphism and the Alternating Group#^def-21-1|Def. §21.1]], [[§21 The Sign Homomorphism and the Alternating Group#^lem-21-1|§21.1]], and Representations#^def-20-6|Def. §20.6]], [[§37 Determinants#^ladr-9-57|LADR 9.57]], [[§37 Determinants#^ladr-9-44|LADR 9.44]]

> [!remark]- Connections
> - Linear-algebra home of the determinant facts: column swaps change the sign, [[§37 Determinants#^ladr-9-57|LADR 9.57]] (b); $\det I = 1$, [[§37 Determinants#^ladr-9-44|LADR 9.44]].
> - The sign $(-1)^{\operatorname{inv}}$ is the one in the Leibniz formula for $\det$: [[§37 Determinants#^ladr-9-46|LADR 9.46]].
> - Computational version of the determinant facts: an interchange changes the sign, [[§25 Properties of Determinants#^thm-25-1|235 Thm. §25.1]](b); det I = 1, [[§24 Introduction to Determinants#^thm-24-2|235 Thm. §24.2]].

> [!definition] Definition §21.2: The Sign; Even and Odd Permutations
> The **sign** of $\sigma \in S_n$ is $\operatorname{sgn}(\sigma) := \det M(\sigma) = (-1)^{\operatorname{inv}(\sigma)} = \sigma\cdot\Delta/\Delta \in \{\pm 1\}$. A permutation is **even** if $\operatorname{sgn}(\sigma) = 1$ and **odd** if $\operatorname{sgn}(\sigma) = -1$. (The problem sets write $\varepsilon(\sigma)$; the lectures, and these notes, write $\operatorname{sgn}(\sigma)$.)
>
> *Source: PS 1.5(2) · Lecture 4*

^def-21-2

> [!remark]- Connections
> - Linear algebra defines the sign by inversions: [[§36 Alternating Multilinear Forms#^ladr-9-32|LADR 9.32]].
> - Restated in 591 for the Leibniz formula and continuity of the determinant: [[§11 Topological Groups and Classical Matrix Groups#^def-11-4|591 Def. §11.4]], properties in [[§11 Topological Groups and Classical Matrix Groups#^prop-11-2|591 Prop. §11.2]].

> [!theorem] Theorem §21.3: The Sign Is a Homomorphism
> $\operatorname{sgn}: S_n \to \{\pm 1\}$ is a group [[§15 Homomorphisms#^def-15-1|homomorphism]], where $\{\pm 1\}$ is a group under multiplication.
>
> *Source: PS 1.5(2) · Lecture 21 (second proof: review)*

^thm-21-3

> [!proof]+ Proof
> *Idea:* $\operatorname{sgn} = \det \circ M$ is a composite of two homomorphisms.
>
> By [[§20 Polynomial Rings, Permutation Matrices, and Representations#^prop-20-5|§20.5]], $M(\sigma\tau) = M(\sigma)M(\tau)$. Hence $\operatorname{sgn}(\sigma\tau) = \det(M(\sigma)M(\tau)) = \det M(\sigma)\det M(\tau) = \operatorname{sgn}(\sigma)\operatorname{sgn}(\tau)$, by [[§37 Determinants#^ladr-9-49|multiplicativity of the determinant]].

^pf-21-3

*Uses:* [[§20 Polynomial Rings, Permutation Matrices, and Representations#^prop-20-5|§20.5]], [[§21 The Sign Homomorphism and the Alternating Group#^def-21-2|Def. §21.2]], [[§15 Homomorphisms#^def-15-1|Def. §15.1]], [[§37 Determinants#^ladr-9-49|LADR 9.49]]

> [!proof]+ Second proof, via $\Delta$ (the review session (Lecture 21))
> *Idea:* $\Delta$ is a common eigenvector; compute $(\sigma\tau) \cdot \Delta$ in two ways.
>
> By [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-2|Three Formulas for the Sign]] and [[§21 The Sign Homomorphism and the Alternating Group#^def-21-2|the definition of the sign]], $\sigma \cdot \Delta = \operatorname{sgn}(\sigma)\,\Delta$ for every $\sigma \in S_n$. The action of $S_n$ on polynomials is compatible with composition and respects products ([[§20 Polynomial Rings, Permutation Matrices, and Representations#^prop-20-1|Compatibility of the Action with Composition]]); since a constant polynomial $c$ is fixed, $\sigma \cdot c = c$, this gives $\sigma \cdot (c f) = (\sigma \cdot c)(\sigma \cdot f) = c\,(\sigma \cdot f)$. Hence
>
> $$ (\sigma\tau) \cdot \Delta = \sigma \cdot (\tau \cdot \Delta) = \sigma \cdot \big(\operatorname{sgn}(\tau)\,\Delta\big) = \operatorname{sgn}(\tau)\,(\sigma \cdot \Delta) = \operatorname{sgn}(\tau)\operatorname{sgn}(\sigma)\,\Delta. $$
>
> The left side is also $\operatorname{sgn}(\sigma\tau)\,\Delta$, and $\Delta \neq 0$, so $\operatorname{sgn}(\sigma\tau) = \operatorname{sgn}(\sigma)\operatorname{sgn}(\tau)$. This is the argument of Theorem [[§46 Characters#^thm-46-3|§46.3]] (A Common Eigenvector Yields a Character), with the common eigenvector $\Delta$.

^pf-21-3-2

*Uses:* [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-2|§21.2]], [[§21 The Sign Homomorphism and the Alternating Group#^def-21-2|Def. §21.2]], [[§20 Polynomial Rings, Permutation Matrices, and Representations#^prop-20-1|§20.1]], [[§46 Characters#^thm-46-3|§46.3]]

![[m493-21-2.svg]]

*$\sigma \cdot \Delta = \prod_{i<j}(x_{\sigma(i)} - x_{\sigma(j)})$ for $n = 3$, a factor $x_a - x_b$ drawn as an arrow from $a$ to $b$. In $\Delta$ every arrow runs from the smaller to the larger number; each inversion of $\sigma$ reverses one arrow and contributes a factor $-1$. So $\sigma \cdot \Delta = (-1)^{\operatorname{inv}(\sigma)}\Delta = \operatorname{sgn}(\sigma)\,\Delta$, the identity behind the second proof. (Not from lecture; added.)*

> [!remark]- Connections
> - Linear-algebra home: [[§37 Determinants#^ladr-9-49|Determinant is multiplicative]] (LADR 9.49).
> - Computational version: [[§26 Transposes, Products, and Linearity of Determinants#^thm-26-4|235 Thm. §26.4]] (with a worked check).
> - Used in Quantum Mechanics: bosons and fermions: the only two ways for permutations to act on a state by a phase are the trivial one and the sign — [[§C12.1★ Permutation Symmetry and the Symmetrization Postulate#^thm-c12-1-5|QM Theorem §C12.1.5]].

> [!theorem] Corollary §21.4: Parity of a Permutation
> 1. Every transposition is odd: $\operatorname{sgn}((a\ b)) = -1$.
> 2. If $\sigma$ is a product of $m$ transpositions, then $\operatorname{sgn}(\sigma) = (-1)^m$. In particular, the parity of the number of transpositions in any factorization of $\sigma$ is the same for all factorizations, and equals the parity of $\operatorname{inv}(\sigma)$.
> 3. An $r$-cycle has sign $(-1)^{r-1}$; the sign of a product of disjoint cycles is the product of the signs.
>
> *Source: PS 1.5(4) · attribution uncertain*
>
> *Pinter: Chapter 8, Theorem 3 (part 2) and Exercise C3 (part 3)*

^cor-21-4

> [!proof]+ Proof
> (1) $M((a\ b))$ is $I_n$ with columns $a$ and $b$ exchanged, so its determinant is $-1$. (2) Apply the homomorphism property $m - 1$ times. Since $\operatorname{sgn}(\sigma)$ is defined independently of any factorization, two factorizations with $m$ and $m'$ transpositions give $(-1)^m = (-1)^{m'}$. (3) $(a_1 \cdots a_r) = (a_1\,a_r)(a_1\,a_{r-1})\cdots(a_1\,a_2)$ is a product of $r - 1$ transpositions ([[§12 Multiplying and Conjugating Cycles#^prop-12-2|§12.2]]); then apply (2) and the homomorphism property to disjoint factors.

^pf-21-4

*Uses:* [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-6|Def. §20.6]], [[§21 The Sign Homomorphism and the Alternating Group#^def-21-2|Def. §21.2]], [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-3|§21.3]], [[§12 Multiplying and Conjugating Cycles#^prop-12-2|§12.2]], [[§37 Determinants#^ladr-9-57|LADR 9.57]], [[§37 Determinants#^ladr-9-44|LADR 9.44]]

> [!remark] Remark: Parity, Settled
> [[§12 Multiplying and Conjugating Cycles#^rem-12-1|§12]] noted that factorizations into transpositions are far from unique and that “only the parity is an invariant” — deferred to this section. [[§21 The Sign Homomorphism and the Alternating Group#^cor-21-4|Corollary (2)]] is that statement, and the reason it holds is that parity is computed by a function $\operatorname{sgn}$ defined without reference to factorizations (via $\Delta$, inversions, or determinants) which happens to take the value $-1$ on every transposition.
>
> *Source: PS 1.5 · attribution uncertain*

^rem-21-1

> [!remark] Remark: The Sign as $\det \circ M$
> In class the sign is introduced as the composite
>
> $$
> S_n \xrightarrow{\ \sigma \mapsto M(\sigma)\ } GL_n(\mathbb{R}) \xrightarrow{\ \det\ } \mathbb{R}^\times
> $$
>
> (the first proof of Theorem [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-3|§21.3]]). For $n \geq 2$ its image is $\{\pm 1\} \cong \mathbb{Z}/2\mathbb{Z}$ (it takes both values, e.g. on $e$ and $(1\,2)$), and its kernel is the [[§21 The Sign Homomorphism and the Alternating Group#^def-21-3|alternating group]] $A_n$.
>
> *Source: Lecture 4*

^rem-21-2

> [!definition] Definition §21.3: The Alternating Group $A_n$
> The **alternating group** $A_n$ is the [[§15 Homomorphisms#^def-15-3|kernel]] of the sign homomorphism, $A_n := \operatorname{Ker}(\operatorname{sgn}) = \{\sigma \in S_n : \operatorname{sgn}(\sigma) = 1\}$, the subgroup of even permutations.
>
> *Source: PS 1.5*
>
> *Pinter: Chapter 8*

^def-21-3

> [!remark]- Connections
> - As a kernel, $A_n$ is normal: [[§39 Sources of Normal Subgroups#^prop-39-2|Kernels Are Normal]]; it is simple for $n \geq 5$: [[§43 Simple Groups#^thm-43-9|§43.9]].

> [!theorem] Proposition §21.5: Size of $A_n$
> For $n \geq 2$, $\operatorname{sgn}$ is surjective and $|A_n| = n!/2$: exactly half the permutations are even.
>
> *Source: PS 1.5 · attribution uncertain*
>
> *Pinter: Chapter 8, Exercise G3*

^prop-21-5

> [!proof]+ Proof
> $\operatorname{sgn}((1\,2)) = -1$, so $\operatorname{sgn}$ is surjective. The map $\sigma \mapsto (1\,2)\sigma$ sends even permutations to odd ones ($\operatorname{sgn}((1\,2)\sigma) = -\operatorname{sgn}(\sigma)$) and is its own inverse ($(1\,2)^2 = e$), hence is a bijection $A_n \to S_n \setminus A_n$. So the two sets have equal size, $n!/2$.

^pf-21-5

*Uses:* [[§21 The Sign Homomorphism and the Alternating Group#^cor-21-4|§21.4]], [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-3|§21.3]], [[§21 The Sign Homomorphism and the Alternating Group#^def-21-3|Def. §21.3]]

![[m493-20-2.svg]]
*The proof for $n = 3$: left multiplication by $(1\,2)$ flips the sign, so it exchanges the three even permutations, $A_3$ (blue), with the three odd ones (red). Being its own inverse it is a bijection, and $|A_3| = 3!/2 = 3$.*

> [!remark]- Connections
> - Later readings: $A_n$ has index $2$, hence is normal by [[§39 Sources of Normal Subgroups#^prop-39-1|Subgroups of Index 2 Are Normal]]; the count is an instance of [[§41 The First and Second Isomorphism Theorems#^cor-41-2|§41.2]].

> [!theorem] Lemma §21.6: Adjacent Transpositions from $(1\,j)$'s
> For $k \geq 2$, $\ (k\ \ k{+}1) = (1\,k)\,(1\ k{+}1)\,(1\,k)$; and $(1\,2)$ is itself of the form $(1\,j)$.
>
> *Source: PS 1.5(3)*

^lem-21-6

> [!proof]+ Proof
> Track elements through the three factors (right first): $1 \mapsto k \mapsto k \mapsto 1$; $k \mapsto 1 \mapsto k{+}1 \mapsto k{+}1$; $k{+}1 \mapsto k{+}1 \mapsto 1 \mapsto k$; all other elements are fixed by every factor. The product exchanges $k \leftrightarrow k{+}1$ and fixes everything else. (The word is a palindrome, so the result is the same under either composition convention; it is also the conjugation relabeling: with $\tau = (1\,k)$, $\tau(1\ k{+}1)\tau^{-1} = (\tau(1)\ \ \tau(k{+}1)) = (k\ \ k{+}1)$ of [[§12 Multiplying and Conjugating Cycles#^prop-12-1|§12.1]].)

^pf-21-6

*Uses:* [[§12 Multiplying and Conjugating Cycles#^ex-12-1|Ex. §12.1]], [[§12 Multiplying and Conjugating Cycles#^prop-12-1|§12.1]]

> [!theorem] Theorem §21.7: Generators of $S_n$
> 1. Every $\sigma \in S_n$ is a product of exactly $\operatorname{inv}(\sigma)$ adjacent transpositions $(k\ \ k{+}1)$.
> 2. $S_n$ is generated by the adjacent transpositions, and also by the transpositions $(1\,j)$, $2 \leq j \leq n$.
>
> *Source: PS 1.5(3)*
>
> *Pinter: Chapter 8, Exercise H2 (part 2)*

^thm-21-7

> [!proof]+ Proof
> *Idea:* Bubble-sort $\sigma$ to $e$ by adjacent swaps, then read the swaps backwards.
>
> **(1)** Bubble-sort the sequence $(\sigma(1), \ldots, \sigma(n))$; by the [[§21 The Sign Homomorphism and the Alternating Group#^lem-21-1|Sorting Lemma]] it performs $m = \operatorname{inv}(\sigma)$ swaps, at positions $(k_1, k_1{+}1), \ldots, (k_m, k_m{+}1)$ in that order, and ends at $(1, \ldots, n)$. By [[§21 The Sign Homomorphism and the Alternating Group#^lem-21-1|Lemma (4)]], with $t_i = (k_i\ \ k_i{+}1)$, the final sequence is that of $\sigma t_1 t_2 \cdots t_m$; a permutation is determined by its sequence of values, and $(1, \ldots, n)$ is the sequence of $e$, so $\sigma t_1 \cdots t_m = e$. Hence $\sigma = (t_1 \cdots t_m)^{-1} = t_m^{-1} \cdots t_1^{-1} = t_m \cdots t_1$, since each transposition is its own inverse.
>
> **(2)** By (1), the adjacent transpositions generate $S_n$. By Adjacent Transpositions from $(1\,j)$'s ([[§21 The Sign Homomorphism and the Alternating Group#^lem-21-6|§21.6]]), each adjacent transposition is a product of elements $(1\,j)$, so substituting expresses every $\sigma$ as a product of $(1\,j)$'s; each $(1\,j)$ is its own inverse, so no inverses are needed.

^pf-21-7

*Uses:* [[§21 The Sign Homomorphism and the Alternating Group#^lem-21-1|§21.1]], [[§21 The Sign Homomorphism and the Alternating Group#^lem-21-6|§21.6]], [[§2 First Consequences of the Axioms#^cor-2-5|§2.5]], [[§4 Subgroups#^def-4-5|Def. §4.5]]

> [!theorem] Lemma §21.8: Products of Two $(1\,j)$'s
> For $k \geq 3$: $\ (1\,k)(1\,2) = (1\,2\,k)$ and $(1\,2)(1\,k) = (1\,k\,2) = (1\,2\,k)^{-1}$. For distinct $j, k \geq 3$: $\ (1\,j)(1\,k) = (1\,2\,j)(1\,2\,k)^{-1}$.
>
> *Source: PS 1.5(4)*

^lem-21-8

> [!proof]+ Proof
> Tracking (right factor first): under $(1\,k)(1\,2)$, $1 \mapsto 2 \mapsto 2$, $2 \mapsto 1 \mapsto k$, $k \mapsto k \mapsto 1$, giving $(1\,2\,k)$; under $(1\,2)(1\,k)$, $1 \mapsto k \mapsto k$, $k \mapsto 1 \mapsto 2$, $2 \mapsto 2 \mapsto 1$, giving $(1\,k\,2)$, the reverse loop of $(1\,2\,k)$. For the last identity insert $(1\,2)(1\,2) = e$: $(1\,j)(1\,k) = (1\,j)(1\,2)\cdot(1\,2)(1\,k) = (1\,2\,j)(1\,2\,k)^{-1}$.

^pf-21-8

*Uses:* [[§12 Multiplying and Conjugating Cycles#^ex-12-1|Ex. §12.1]]

> [!theorem] Theorem §21.9: Generators of $A_n$
> For $n \geq 3$, the alternating group $A_n$ is generated by the $3$-cycles $(1\,2\,k)$, $3 \leq k \leq n$.
>
> *Source: PS 1.5(4)*
>
> *Pinter: Chapter 8, Exercise H4*

^thm-21-9

> [!proof]+ Proof
> *Idea:* Write $\sigma$ as an even number of $(1\,j)$'s and pair them into $3$-cycles.
>
> Let $C = \{(1\,2\,k) : 3 \leq k \leq n\}$.
>
> **$\langle C \rangle \subseteq A_n$:** $\operatorname{sgn}((1\,2\,k)) = \operatorname{sgn}((1\,k))\operatorname{sgn}((1\,2)) = (-1)(-1) = 1$, using the factorization from Products of Two $(1\,j)$'s ([[§21 The Sign Homomorphism and the Alternating Group#^lem-21-8|§21.8]]), [[§21 The Sign Homomorphism and the Alternating Group#^cor-21-4|Parity of a Permutation]] (1), and the [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-3|homomorphism property]]; so $C \subseteq A_n$; as $A_n$ is a subgroup ([[§15 Homomorphisms#^prop-15-2|a kernel]]), $\langle C \rangle \subseteq A_n$.
>
> **$A_n \subseteq \langle C \rangle$:** Let $\sigma \in A_n$. By the Generators of $S_n$ theorem ([[§21 The Sign Homomorphism and the Alternating Group#^thm-21-7|§21.7]]), $\sigma = t_m \cdots t_1$ with $m = \operatorname{inv}(\sigma)$ adjacent transpositions, and $m$ is even since $\operatorname{sgn}(\sigma) = (-1)^m = 1$. Each $t_i$ is a product of $1$ or $3$ elements $(1\,j)$ (an odd number), so $\sigma$ is a product of $N$ elements of the form $(1\,j)$ with $N \equiv m \equiv 0 \pmod 2$. Group these $N$ factors into $N/2$ consecutive pairs. Each pair $(1\,j)(1\,k)$ is: $e$ if $j = k$; $(1\,2\,k)^{-1}$ or $(1\,2\,j)$ if one of $j, k$ equals $2$; and $(1\,2\,j)(1\,2\,k)^{-1}$ if $j, k \geq 3$ are distinct — in every case an element of $\langle C \rangle$ (by Products of Two $(1\,j)$'s, [[§21 The Sign Homomorphism and the Alternating Group#^lem-21-8|§21.8]]). Hence $\sigma \in \langle C \rangle$. Since $(1\,2\,k)$ has order $3$ ([[§11 Disjoint Cycle Decomposition#^lem-11-1|§11.1]]), $(1\,2\,k)^{-1} = (1\,2\,k)^2$, so inverses are not even needed as separate generators.

^pf-21-9

*Uses:* [[§21 The Sign Homomorphism and the Alternating Group#^lem-21-8|§21.8]], [[§21 The Sign Homomorphism and the Alternating Group#^cor-21-4|§21.4]], [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-3|§21.3]], [[§15 Homomorphisms#^prop-15-2|§15.2]], [[§4 Subgroups#^prop-4-9|§4.9]], [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-7|§21.7]], [[§21 The Sign Homomorphism and the Alternating Group#^lem-21-6|§21.6]], [[§11 Disjoint Cycle Decomposition#^lem-11-1|§11.1]]

> [!remark]- Connections
> - 3-cycles drive the simplicity of $A_n$: [[§43 Simple Groups#^lem-43-8|§43.8]], [[§43 Simple Groups#^thm-43-9|§43.9]]; and they are commutators: [[§47 Commutators#^prop-47-2|§47.2]], [[§47 Commutators#^thm-47-5|The Commutator Subgroup and Characters of Sₙ]].

> [!definition] Definition §21.4: Alternating Polynomial
> A polynomial $f \in \mathbb{Q}[x_1, \ldots, x_n]$ is **alternating** if $\sigma \cdot f = \operatorname{sgn}(\sigma) f$ for every $\sigma \in S_n$: fixed by even permutations and negated by odd ones. (Compare *symmetric*, $\sigma \cdot f = f$ for all $\sigma$; [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-4|Def. §20.4]].) By the [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-2|Three Formulas for the Sign]], $\Delta$ is alternating.
>
> *Source: PS 1.5 · attribution uncertain*

^def-21-4

*Uses:* [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-2|§21.2]]

> [!theorem] Corollary §21.10: $A_n$ Is the Stabilizer of $\Delta$
> For $\sigma \in S_n$: $\ \sigma \cdot \Delta = \Delta$ if and only if $\sigma \in A_n$.
>
> *Source: PS 1.5 · attribution uncertain*

^cor-21-10

> [!proof]+ Proof
> $\sigma \cdot \Delta = \operatorname{sgn}(\sigma)\Delta$ and $\Delta \neq 0$. Over $\mathbb{Q}$, $-\Delta \neq \Delta$ (as $2\Delta \neq 0$), so $\operatorname{sgn}(\sigma)\Delta = \Delta$ iff $\operatorname{sgn}(\sigma) = 1$, i.e. iff $\sigma \in A_n$.

^pf-21-10

*Uses:* [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-2|§21.2]], [[§21 The Sign Homomorphism and the Alternating Group#^def-21-2|Def. §21.2]], [[§21 The Sign Homomorphism and the Alternating Group#^def-21-3|Def. §21.3]]

> [!remark]- Connections
> - In the language of actions: $A_n = \operatorname{Stab}(\Delta)$ ([[§26 Stabilizers and Fixed Points#^def-26-1|Def. §26.1]]); $\Delta$ as a common eigenvector giving the sign character: [[§46 Characters#^ex-46-3|Ex. §46.3]].

> [!remark] Remark: The Origin of the Names
> This is the historical origin of the names: the symmetric group is attached to the [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-4|symmetric polynomials]], and the alternating group is the stabilizer of the alternating polynomial $\Delta$ (whose square, the discriminant, is symmetric). The homomorphism $\operatorname{sgn}$ is also the first nontrivial [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-7|representation]] of $S_n$ into $GL_1 = \mathbb{Q}^\times$, alongside the [[§20 Polynomial Rings, Permutation Matrices, and Representations#^def-20-8|permutation representation]] $\sigma \mapsto M(\sigma)$ into $GL_n$.
>
> *Source: PS 1.5 · attribution uncertain*

^rem-21-3
