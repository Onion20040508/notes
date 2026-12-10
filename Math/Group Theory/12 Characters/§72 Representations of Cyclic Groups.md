---
type: section
subject: "[[Group Theory]]"
chapter: 12
section: 72
tags: [group-theory, math493]
---
← [[§71 The Character Table]] · ↑ [[· 12 Characters]] · [[§73 The Character Table of S₄]] →

*Stage: characters — A representation of $\mathbb{Z}/N\mathbb{Z}$ is one matrix $g$ with $g^N = \mathrm{Id}$. Over $\mathbb{C}$ the simple ones are the $N$ one-dimensional representations given by $N$-th roots of unity; over $\mathbb{R}$, rotation by $90^\circ$ is a two-dimensional simple representation of $\mathbb{Z}/4\mathbb{Z}$.*

*Source: Lecture 34, from a handwritten page of the board; there was no worksheet. The real representations of $\mathbb{Z}/4\mathbb{Z}$ are from the board of Lecture 33; Problem Set 10, Problem 10.4 (submitted).*

The cyclic group $\mathbb{Z}/N\mathbb{Z}$ is the first group for which all simple complex representations are found. A representation of $\mathbb{Z}/N\mathbb{Z}$ is one matrix $g$ with $g^N = \mathrm{Id}$. Over $\mathbb{C}$ there are $N$ one-dimensional representations, one for each $N$-th root of unity, and $\mathbb{Z}/N\mathbb{Z}$ has $N$ conjugacy classes. So by WS 18.4(2) (Corollary [[§71 The Character Table#^cor-71-9|§71.9]]) there are no further simple representations, and every complex representation is a direct sum of one-dimensional ones. In matrices: every complex matrix with $g^N = \mathrm{Id}$ is diagonalizable. This is WS 16.4 (Proposition [[§67 Characters of Representations#^prop-67-6|§67.6]]), here obtained by counting simple representations, and it gives $\operatorname{Tr}(g^{-1}) = \overline{\operatorname{Tr}(g)}$. The section ends with two other fields: over $\mathbb{R}$ the group $\mathbb{Z}/4\mathbb{Z}$ has only three simple representations, and in characteristic $p$ a matrix with $g^p = \mathrm{Id}$ need not be diagonalizable.

Throughout, $N \geq 1$ is an integer, and the elements of $\mathbb{Z}/N\mathbb{Z}$ are written $j = 0, 1, \ldots, N - 1$, with addition modulo $N$.

## A Representation of $\mathbb{Z}/N\mathbb{Z}$ Is One Matrix

> [!theorem] Proposition §72.1: A Representation of $\mathbb{Z}/N\mathbb{Z}$ Is a Matrix $g$ with $g^N = \mathrm{Id}$
> Let $k$ be a field and $n \geq 1$.
>
> 1. If $\rho: \mathbb{Z}/N\mathbb{Z} \to GL_n(k)$ is a representation of $\mathbb{Z}/N\mathbb{Z}$ on $k^n$ (Proposition [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]) and $g = \rho(1)$, then $g^N = \mathrm{Id}$ and $\rho(j) = g^j$ for every $j$.
> 2. If $g$ is an $n \times n$ matrix over $k$ with $g^N = \mathrm{Id}$, then $g$ is invertible, and $\rho(j) = g^j$ is a well defined representation of $\mathbb{Z}/N\mathbb{Z}$ on $k^n$ with $\rho(1) = g$.
>
> So the representations of $\mathbb{Z}/N\mathbb{Z}$ on $k^n$ correspond one to one to the $n \times n$ matrices $g$ with $g^N = \mathrm{Id}$. The same holds for a representation on any vector space $V$, with a linear map $g: V \to V$ in place of the matrix.
>
> *Source: Lecture 34*

^prop-72-1

> [!proof]+ Proof
> *Idea:* $1$ generates $\mathbb{Z}/N\mathbb{Z}$, so $\rho(1)$ determines $\rho$; and $N = 0$ in $\mathbb{Z}/N\mathbb{Z}$ forces $\rho(1)^N = \mathrm{Id}$.
>
> *(Lecture 34, board.)* **(1)** A representation on $k^n$ is a homomorphism $\rho: \mathbb{Z}/N\mathbb{Z} \to GL_n(k)$ (Proposition [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]). So
>
> $$
> \rho(2) = \rho(1 + 1) = \rho(1)^2 = g^2, \qquad \rho(3) = \rho(1 + 1 + 1) = \rho(1)^3 = g^3, \qquad \ldots, \qquad \rho(j) = g^j,
> $$
>
> by induction on $j$, with $\rho(j + 1) = \rho(j)\rho(1) = g^jg$. Since $N = 0$ in $\mathbb{Z}/N\mathbb{Z}$, $g^N = \rho(N) = \rho(0) = \mathrm{Id}$. The board also notes why every $\rho(h)$ must be invertible: $\rho(h)\rho(h^{-1}) = \rho(hh^{-1}) = \rho(e) = \mathrm{Id}$.
>
> **(2)** $g \cdot g^{N-1} = g^N = \mathrm{Id}$, so $g$ is invertible with inverse $g^{N-1}$, and $g \in GL_n(k)$. The map $\varphi: \mathbb{Z} \to GL_n(k)$, $\varphi(j) = g^j$, is a homomorphism by the Exponent Laws (Lemma [[§4 Subgroups#^lem-4-4|§4.4]]), and $\varphi(N) = g^N = \mathrm{Id}$. By Descending a Homomorphism to $\mathbb{Z}/n\mathbb{Z}$ (Lemma [[§17 Cyclic Groups#^lem-17-1|§17.1]]) it descends to a homomorphism $\rho: \mathbb{Z}/N\mathbb{Z} \to GL_n(k)$ with $\rho(j) = g^j$. Explicitly, $g^{j + mN} = g^j(g^N)^m = g^j$, so $g^j$ depends only on $j$ modulo $N$. A homomorphism to $GL_n(k)$ is a representation on $k^n$ (Proposition [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]).
>
> *One to one.* The two constructions are inverse to each other: starting from $g$, the representation $j \mapsto g^j$ has $\rho(1) = g$; starting from $\rho$, the matrix $g = \rho(1)$ gives back $j \mapsto g^j = \rho(j)$ by (1). The same proof works for linear maps $g: V \to V$ and homomorphisms to $GL(V)$.

^pf-72-1

*Uses:* [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]], [[§4 Subgroups#^lem-4-4|§4.4]], [[§7 The Group ℤ∕nℤ#^lem-7-2|§7.2]], [[§17 Cyclic Groups#^lem-17-1|§17.1]]

> [!theorem] Lemma §72.2: Subrepresentations and Homomorphisms for $\mathbb{Z}/N\mathbb{Z}$
> Let $V$ and $W$ be representations of $\mathbb{Z}/N\mathbb{Z}$ over a field $k$, and let $g = \rho_V(1)$ and $h = \rho_W(1)$, so that $\rho_V(j) = g^j$ and $\rho_W(j) = h^j$ (Proposition [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]]).
>
> 1. A subspace $U \subseteq V$ is a subrepresentation (Definition [[§61 Representations and Subrepresentations#^def-61-3|§61.3]]) if and only if $gU \subseteq U$. In particular, for $v \neq 0$ the line $kv$ is a subrepresentation if and only if $v$ is an eigenvector of $g$.
> 2. A linear map $\alpha: V \to W$ is a homomorphism of representations (Definition [[§61 Representations and Subrepresentations#^def-61-4|§61.4]]) if and only if $\alpha g = h\alpha$.
> 3. For $V = W = k^n$, with matrices $g$ and $h$: the two representations are isomorphic (Definition [[§61 Representations and Subrepresentations#^def-61-5|§61.5]]) if and only if $h = SgS^{-1}$ for an invertible matrix $S$.
>
> *Source: Lecture 34 uses it without comment · not from lecture*

^lem-72-2

> [!proof]+ Proof
> **(1)** If $U$ is a subrepresentation, then $\rho_V(1)U \subseteq U$, which is $gU \subseteq U$. Conversely, if $gU \subseteq U$, then $g^jU \subseteq U$ for all $j \geq 0$ by induction, since $g^{j+1}U = g(g^jU) \subseteq gU \subseteq U$; so $U$ is preserved by every $\rho_V(j) = g^j$. For a line: $g(kv) \subseteq kv$ if and only if $gv = \lambda v$ for some $\lambda \in k$.
>
> **(2)** $\alpha$ is a homomorphism of representations if and only if $\alpha g^j = h^j\alpha$ for all $j$. The case $j = 1$ is $\alpha g = h\alpha$. Conversely, if $\alpha g = h\alpha$, then by induction $\alpha g^{j+1} = (\alpha g^j)g = h^j\alpha g = h^jh\alpha = h^{j+1}\alpha$.
>
> **(3)** An isomorphism from the representation given by $g$ to the one given by $h$ is an invertible matrix $S$ that is a homomorphism of representations. By (2) this means $Sg = hS$, which for invertible $S$ is $h = SgS^{-1}$.

^pf-72-2

## Roots of Unity and the One-Dimensional Complex Representations

From here on the field is $\mathbb{C}$, until the last subsection. The letter $k$ no longer denotes the field; as on the board, it is an index.

> [!definition] Definition §72.1: Root of Unity
> Let $N \geq 1$. A complex number $\zeta$ is an **$N$-th root of unity** if $\zeta^N = 1$.
>
> *Source: Lecture 34, board*

^def-72-1

> [!theorem] Lemma §72.3: The $N$-th Roots of Unity
> Let $N \geq 1$.
>
> 1. The $N$-th roots of unity (Definition [[§72 Representations of Cyclic Groups#^def-72-1|§72.1]]) are exactly the $N$ numbers $e^{2\pi ik/N} = \cos\frac{2\pi k}{N} + i\sin\frac{2\pi k}{N}$ with $0 \leq k \leq N - 1$, and these are pairwise distinct. They are the powers $1, \omega, \omega^2, \ldots, \omega^{N-1}$ of $\omega = e^{2\pi i/N}$.
> 2. Every $N$-th root of unity $\zeta$ satisfies $|\zeta| = 1$ and $\zeta^{-1} = \overline{\zeta}$.
>
> *Source: Lecture 34, board*

^lem-72-3

> [!proof]+ Proof
> *(On the board: part (1), stated, with the picture for $N = 5$; part (2) is used on the board for the trace of $g^{-1}$; the proofs are not from class.)* **(1)** Each of the numbers is an $N$-th root of unity: $\big(e^{2\pi ik/N}\big)^N = e^{2\pi ik} = 1$. They are pairwise distinct: $e^{i\theta} = \cos\theta + i\sin\theta$ is the point of the unit circle at the angle $\theta$, and the angles $2\pi k/N$ for $0 \leq k \leq N - 1$ are $N$ different angles in $[0, 2\pi)$. There are no others: the $N$-th roots of unity are the zeros of the polynomial $z^N - 1$ of degree $N$, which has at most $N$ zeros ([[§13 Polynomials#^ladr-4-8|Axler 4.8]]). Finally $e^{2\pi ik/N} = \big(e^{2\pi i/N}\big)^k = \omega^k$.
>
> **(2)** $|\zeta|^N = |\zeta^N| = 1$, and $|\zeta|$ is a nonnegative real number, so $|\zeta| = 1$. Then $\zeta\overline{\zeta} = |\zeta|^2 = 1$, so $\zeta^{-1} = \overline{\zeta}$.

^pf-72-3

*Uses:* [[§13 Polynomials#^ladr-4-8|§4.8]]

> [!remark]- Connections
> - Complex Variables: the $n$th roots of any nonzero complex number, [[§10 Roots of Complex Numbers#^thm-10-2|342 Theorem §10.2]]; the $n$th roots of unity as the vertices of a regular polygon, [[§11 Examples (Roots of Complex Numbers)#^ex-11-2|342 Example §11.2]].

![[m493-72-1.svg]]

*(Lecture 34, board.)* The five $5$-th roots of unity: five points equally spaced on the unit circle, starting at $1$.

> [!theorem] Proposition §72.4: The One-Dimensional Complex Representations of $\mathbb{Z}/N\mathbb{Z}$
> For $0 \leq k \leq N - 1$ let
>
> $$
> \rho_k: \mathbb{Z}/N\mathbb{Z} \to GL_1(\mathbb{C}), \qquad \rho_k(j) = \big[e^{2\pi ijk/N}\big].
> $$
>
> Write $\mathbb{C}_k$ for the vector space $\mathbb{C}$ with this action, so that $j$ multiplies every vector of $\mathbb{C}_k$ by $e^{2\pi ijk/N}$.
>
> 1. $\mathbb{C}_k$ is a representation of $\mathbb{Z}/N\mathbb{Z}$, with character (Definition [[§67 Characters of Representations#^def-67-1|§67.1]]) $\chi_k(j) = e^{2\pi ijk/N}$.
> 2. $\mathbb{C}_k$ is simple (Definition [[§65 Simple Representations#^def-65-1|§65.1]]).
> 3. $\mathbb{C}_k \not\cong \mathbb{C}_l$ for $k \neq l$.
> 4. Every representation of $\mathbb{Z}/N\mathbb{Z}$ on $\mathbb{C}^1$ is equal to exactly one of $\rho_0, \ldots, \rho_{N-1}$.
>
> *Source: Lecture 34*

^prop-72-4

> [!proof]+ Proof
> *(In the lecture: for each $N$-th root of unity $\zeta$ there is a one-dimensional representation $\rho(j) = [\zeta^j]$; parts (2)–(4) are spelled out, and the details are filled in.)* **(1)** The number $\zeta = e^{2\pi ik/N}$ is an $N$-th root of unity (Lemma [[§72 Representations of Cyclic Groups#^lem-72-3|§72.3]](1)). So the $1 \times 1$ matrix $g = [\zeta]$ satisfies $g^N = [\zeta^N] = [1]$, and by Proposition [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]](2) the rule
>
> $$
> \rho(j) = g^j = [\zeta^j] = \big[e^{2\pi ijk/N}\big]
> $$
>
> is a representation. The trace of a $1 \times 1$ matrix is its entry.
>
> **(2)** $\mathbb{C}_k$ is one-dimensional, so its only subspaces are $\{0\}$ and $\mathbb{C}_k$, and these are different. So it has exactly two subrepresentations.
>
> **(3)** Isomorphic representations have the same character (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]). For $k \neq l$, $\chi_k(1) = e^{2\pi ik/N} \neq e^{2\pi il/N} = \chi_l(1)$ by Lemma [[§72 Representations of Cyclic Groups#^lem-72-3|§72.3]](1).
>
> **(4)** By Proposition [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]](1), a representation $\rho$ on $\mathbb{C}^1$ is $\rho(j) = g^j$ for a $1 \times 1$ matrix $g = [\zeta]$ with $\zeta^N = 1$. By Lemma [[§72 Representations of Cyclic Groups#^lem-72-3|§72.3]](1), $\zeta = e^{2\pi ik/N}$ for exactly one $k$ with $0 \leq k \leq N - 1$, and then $\rho = \rho_k$.

^pf-72-4

*Uses:* [[§72 Representations of Cyclic Groups#^lem-72-3|§72.3]], [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]], [[§67 Characters of Representations#^lem-67-5|§67.5]]

## All Simple Complex Representations of $\mathbb{Z}/N\mathbb{Z}$

> [!theorem] Theorem §72.5: The Simple Complex Representations of $\mathbb{Z}/N\mathbb{Z}$
> Every finite-dimensional simple (Definition [[§65 Simple Representations#^def-65-1|§65.1]]) complex representation of $\mathbb{Z}/N\mathbb{Z}$ is isomorphic to exactly one of $\mathbb{C}_0, \mathbb{C}_1, \ldots, \mathbb{C}_{N-1}$ (Proposition [[§72 Representations of Cyclic Groups#^prop-72-4|§72.4]]). So, up to isomorphism, $\mathbb{Z}/N\mathbb{Z}$ has exactly $N$ finite-dimensional simple complex representations, as many as conjugacy classes (Definition [[§33 Conjugacy Classes#^def-33-1|§33.1]]), and all of them are one-dimensional.
>
> *Source: Lecture 34*

^thm-72-5

> [!proof]+ Proof
> *Idea:* there are at most as many simple representations as conjugacy classes, and $N$ have been found.
>
> *(Lecture 34, board: “we just found $N = \#\operatorname{Conj}(\mathbb{Z}/N\mathbb{Z})$ non-isomorphic simple representations of $\mathbb{Z}/N\mathbb{Z}$”.)* $\mathbb{Z}/N\mathbb{Z}$ is abelian, so each of its conjugacy classes is a single element (Proposition [[§33 Conjugacy Classes#^prop-33-5|§33.5]]), and it has $c = N$ conjugacy classes. By Proposition [[§72 Representations of Cyclic Groups#^prop-72-4|§72.4]], $\mathbb{C}_0, \ldots, \mathbb{C}_{N-1}$ are $N$ pairwise non-isomorphic simple representations.
>
> So every finite-dimensional simple complex representation is isomorphic to exactly one $\mathbb{C}_k$, by A Complete List of Simple Representations (Corollary [[§71 The Character Table#^cor-71-10|§71.10]]), which rests on WS 18.4(2) (Corollary [[§71 The Character Table#^cor-71-9|§71.9]]).

^pf-72-5

*Uses:* [[§33 Conjugacy Classes#^prop-33-5|§33.5]], [[§72 Representations of Cyclic Groups#^prop-72-4|§72.4]], [[§71 The Character Table#^cor-71-10|§71.10]], [[§71 The Character Table#^cor-71-9|§71.9]], [[§61 Representations and Subrepresentations#^lem-61-6|§61.6]]

For $\mathbb{Z}/N\mathbb{Z}$ over $\mathbb{C}$ the inequality of Corollary [[§71 The Character Table#^cor-71-9|§71.9]] is therefore an equality: the number of simple representations equals the number of conjugacy classes.

> [!example] Example §72.1: The Tables for $N = 5$ and $N = 4$
> $\mathbb{Z}/N\mathbb{Z}$ is abelian, so every element is central and every conjugacy class is a single element (Proposition [[§33 Conjugacy Classes#^prop-33-5|§33.5]]). The table of the characters $\chi_0, \ldots, \chi_{N-1}$ has one column for each $j \in \mathbb{Z}/N\mathbb{Z}$, and the entry in the row of $\chi_k$ is $e^{2\pi ijk/N}$.
>
> For $N = 5$ put $\alpha = e^{2\pi i/5}$, so that $\chi_k(j) = \alpha^{jk}$ and $\alpha^5 = 1$:
>
> | $N = 5$ | $0$ | $1$ | $2$ | $3$ | $4$ |
> |---|---|---|---|---|---|
> | $\chi_0(j) = 1$ | $1$ | $1$ | $1$ | $1$ | $1$ |
> | $\chi_1(j) = \alpha^{j}$ | $1$ | $\alpha$ | $\alpha^2$ | $\alpha^3$ | $\alpha^4$ |
> | $\chi_2(j) = \alpha^{2j}$ | $1$ | $\alpha^2$ | $\alpha^4$ | $\alpha$ | $\alpha^3$ |
> | $\chi_3(j) = \alpha^{3j}$ | $1$ | $\alpha^3$ | $\alpha$ | $\alpha^4$ | $\alpha^2$ |
> | $\chi_4(j) = \alpha^{4j}$ | $1$ | $\alpha^4$ | $\alpha^3$ | $\alpha^2$ | $\alpha$ |
>
> For $N = 4$, $e^{2\pi i/4} = i$:
>
> | $N = 4$ | $0$ | $1$ | $2$ | $3$ |
> |---|---|---|---|---|
> | $\chi_0(j) = 1$ (trivial) | $1$ | $1$ | $1$ | $1$ |
> | $\chi_1(j) = i^{j}$ | $1$ | $i$ | $-1$ | $-i$ |
> | $\chi_2(j) = (-1)^{j}$ | $1$ | $-1$ | $1$ | $-1$ |
> | $\chi_3(j) = (-i)^{j}$ | $1$ | $-i$ | $-1$ | $i$ |
>
> 1. *The entries for $N = 5$.* Exponents are reduced modulo $5$: for instance $\chi_2(3) = \alpha^6 = \alpha$ and $\chi_2(4) = \alpha^8 = \alpha^3$. The board fills in the first three rows; the last two are computed in the same way.
> 2. *Compared with the lecture of 11/18.* The rows $\chi_0$ and $\chi_2$ for $N = 4$ are the trivial representation and the representation $(-1)^j$ of Example [[§72 Representations of Cyclic Groups#^ex-72-5|§72.5]]. The rows $\chi_1$ and $\chi_3$ are the further representations over $\mathbb{C}$ announced there. They are not defined over $\mathbb{R}$, since their values are not real.
> 3. *These are complete character tables.* By Proposition [[§72 Representations of Cyclic Groups#^prop-72-4|§72.4]] the rows belong to $N$ pairwise non-isomorphic simple representations, and by Theorem [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]] there are no others. So each table is the character table of $\mathbb{Z}/N\mathbb{Z}$ over $\mathbb{C}$ in the sense of Definition [[§67 Characters of Representations#^def-67-2|§67.2]].
>
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§69 Dual Representations#^ex-69-5|§69.5]]; next Example [[§72 Representations of Cyclic Groups#^ex-72-2|§72.2]].
>
> *Source: board 11/20*

^ex-72-1

**Transcription note (Lecture 34, board).** The board labels the rows of the table for $N = 5$ by $1$, $\alpha^k$, $\alpha^{2k}$, $\alpha^{3k}$, $\alpha^{4k}$ and the rows of the table for $N = 4$ by $1$, $i^k$, $(-1)^k$, $(-i)^k$, with $k$ for the group element. These notes write $j$ for the group element and keep $k$ for the number of the row, as in the board's formula $e^{2\pi ik/N}$.

![[m493-72-2.svg]]

*(Not from lecture; figure added.)* Two rows of the table for $N = 5$, with $\alpha = e^{2\pi i/5}$. The point marked $j$ is the value $\chi_k(j)$ on the unit circle. For $\chi_1$ each step from $j$ to $j + 1$ turns by $72^\circ$, for $\chi_2$ by $144^\circ$. Both walks visit the same five points, in different orders; this is why each row of the table is a rearrangement of $1, \alpha, \alpha^2, \alpha^3, \alpha^4$.

> [!theorem] Corollary §72.6: Every Complex Representation of $\mathbb{Z}/N\mathbb{Z}$ Is a Direct Sum of One-Dimensional Representations
> Let $V$ be a finite-dimensional complex representation of $\mathbb{Z}/N\mathbb{Z}$. Then there are integers $a_0, a_1, \ldots, a_{N-1} \geq 0$ with
>
> $$
> V \cong \mathbb{C}_0^{\oplus a_0} \oplus \mathbb{C}_1^{\oplus a_1} \oplus \cdots \oplus \mathbb{C}_{N-1}^{\oplus a_{N-1}}
> $$
>
> (external direct sum, Definitions [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]] and [[§70 Schur's Lemma and Multiplicities#^def-70-2|§70.2]]). For these integers,
>
> $$
> \chi_V = \sum_{k=0}^{N-1} a_k\,\chi_k, \qquad \dim V = \sum_{k=0}^{N-1} a_k.
> $$
>
> *Source: Lecture 34*

^cor-72-6

> [!proof]+ Proof
> *(In the lecture: “so every representation must be a direct sum of these”, for complex finite-dimensional representations; the details are filled in.)* $|\mathbb{Z}/N\mathbb{Z}| = N \neq 0$ in $\mathbb{C}$, so by Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]] there are pairwise non-isomorphic simple representations $S_1, \ldots, S_r$ and positive integers $b_1, \ldots, b_r$ with $V \cong S_1^{\oplus b_1} \oplus \cdots \oplus S_r^{\oplus b_r}$. By Theorem [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]], each $S_i$ is isomorphic to $\mathbb{C}_{k(i)}$ for exactly one $k(i)$, and the numbers $k(1), \ldots, k(r)$ are different because the $S_i$ are pairwise non-isomorphic. By Replacing Summands by Isomorphic Ones (Lemma [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]]), $\bigoplus_i \mathbb{C}_{k(i)}^{\oplus b_i} \cong \bigoplus_i S_i^{\oplus b_i}$, so $V \cong \bigoplus_i \mathbb{C}_{k(i)}^{\oplus b_i}$ (Lemma [[§61 Representations and Subrepresentations#^lem-61-6|§61.6]](3)). Put $a_{k(i)} = b_i$ and $a_k = 0$ for the other $k$.
>
> Isomorphic representations have the same character (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]), and the character of an external direct sum is the sum of the characters (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]]); this gives $\chi_V = \sum_k a_k\chi_k$. At $j = 0$ this reads $\dim V = \chi_V(0) = \sum_k a_k\chi_k(0) = \sum_k a_k$.

^pf-72-6

*Uses:* [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]], [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]], [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]], [[§61 Representations and Subrepresentations#^lem-61-6|§61.6]], [[§67 Characters of Representations#^lem-67-5|§67.5]], [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]]

> [!theorem] Proposition §72.7: The Multiplicities $a_k$ from the Character
> In Corollary [[§72 Representations of Cyclic Groups#^cor-72-6|§72.6]], for $0 \leq k \leq N - 1$,
>
> $$
> a_k = \langle \chi_V, \chi_k \rangle = \frac{1}{N}\sum_{j=0}^{N-1} \chi_V(j)\,e^{-2\pi ijk/N},
> $$
>
> with the pairing of Definition [[§71 The Character Table#^def-71-2|§71.2]]. In particular the integers $a_k$ are determined by $V$, and two finite-dimensional complex representations of $\mathbb{Z}/N\mathbb{Z}$ with the same character are isomorphic. This is the case $G = \mathbb{Z}/N\mathbb{Z}$ of Proposition [[§71 The Character Table#^prop-71-11|§71.11]] and Corollary [[§71 The Character Table#^cor-71-12|§71.12]], with an explicit formula.
>
> *Source: not from lecture*

^prop-72-7

> [!proof]+ Proof
> The pairing is linear in the first entry (Proposition [[§71 The Character Table#^prop-71-4|§71.4]](1)), and the characters of the pairwise non-isomorphic simple complex representations $\mathbb{C}_l$ satisfy $\langle \chi_l, \chi_k \rangle = 1$ for $l = k$ and $0$ for $l \neq k$ (WS 18.3, Proposition [[§71 The Character Table#^prop-71-7|§71.7]](2)). So
>
> $$
> \langle \chi_V, \chi_k \rangle = \Big\langle \sum_{l=0}^{N-1} a_l\chi_l,\ \chi_k \Big\rangle = \sum_{l=0}^{N-1} a_l\,\langle \chi_l, \chi_k \rangle = a_k.
> $$
>
> *The formula.* Every conjugacy class of $\mathbb{Z}/N\mathbb{Z}$ has one element, and the inverse of $j$ is $-j$. So the pairing is $\langle \chi_V, \chi_k \rangle = \frac{1}{N}\sum_j \chi_V(-j)\chi_k(j)$. Replacing $j$ by $-j$, which runs through $\mathbb{Z}/N\mathbb{Z}$ as $j$ does, this is $\frac{1}{N}\sum_j \chi_V(j)\chi_k(-j) = \frac{1}{N}\sum_j \chi_V(j)\,e^{-2\pi ijk/N}$.
>
> *Same character.* If $\chi_V = \chi_W$, the formula gives the same integers $a_k$ for $V$ and for $W$, so both are isomorphic to $\bigoplus_k \mathbb{C}_k^{\oplus a_k}$, and $V \cong W$ (Lemma [[§61 Representations and Subrepresentations#^lem-61-6|§61.6]](3)).

^pf-72-7

*Uses:* [[§71 The Character Table#^prop-71-4|§71.4]], [[§71 The Character Table#^prop-71-7|§71.7]], [[§61 Representations and Subrepresentations#^lem-61-6|§61.6]]

> [!theorem] Corollary §72.8: A Complex Matrix with $g^N = \mathrm{Id}$ Is Diagonalizable
> Let $g$ be an $n \times n$ complex matrix with $g^N = \mathrm{Id}_n$. Then there is an invertible matrix $S$ such that $SgS^{-1}$ is diagonal, and the diagonal entries are $N$-th roots of unity (Definition [[§72 Representations of Cyclic Groups#^def-72-1|§72.1]]). The root $e^{2\pi ik/N}$ occurs $a_k$ times, where the $a_k$ are the integers of Corollary [[§72 Representations of Cyclic Groups#^cor-72-6|§72.6]] for the representation $j \mapsto g^j$ on $\mathbb{C}^n$.
>
> *Source: Lecture 34 · WS 16.4(1)*

^cor-72-8

> [!proof]+ Proof
> *(This is WS 16.4(1), Proposition [[§67 Characters of Representations#^prop-67-6|§67.6]](1).)* *Idea:* a decomposition of $\mathbb{C}^n$ into one-dimensional representations is a basis of eigenvectors of $g$.
>
> *(Lecture 34, board: “so if $g^N = \mathrm{Id}_n$ there is a change of basis matrix $S$” with $SgS^{-1}$ diagonal, $N$-th roots of unity on the diagonal. The passage from the direct sum to $S$ is filled in.)* By Proposition [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]](2), $\rho(j) = g^j$ is a representation of $\mathbb{Z}/N\mathbb{Z}$ on $\mathbb{C}^n$. By Corollary [[§72 Representations of Cyclic Groups#^cor-72-6|§72.6]] there is an isomorphism of representations
>
> $$
> P: E = \mathbb{C}_0^{\oplus a_0} \oplus \cdots \oplus \mathbb{C}_{N-1}^{\oplus a_{N-1}} \to \mathbb{C}^n.
> $$
>
> The elements of $E$ are tuples of $\sum_k a_k = n$ complex numbers, so $E = \mathbb{C}^n$ as a vector space and $P$ is an invertible $n \times n$ matrix. The group acts on $E$ coordinate by coordinate (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]]): the element $1$ multiplies a coordinate that belongs to $\mathbb{C}_k$ by $e^{2\pi ik/N}$. So $1$ acts on $E$ by a diagonal matrix $D$, in which $e^{2\pi ik/N}$ occurs $a_k$ times. By Lemma [[§72 Representations of Cyclic Groups#^lem-72-2|§72.2]](3), applied to the isomorphism $P$ from the representation given by $D$ to the one given by $g$, $g = PDP^{-1}$. With $S = P^{-1}$, $SgS^{-1} = D$.

^pf-72-8

*Uses:* [[§67 Characters of Representations#^prop-67-6|§67.6]], [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]], [[§72 Representations of Cyclic Groups#^cor-72-6|§72.6]], [[§70 Schur's Lemma and Multiplicities#^def-70-1|Def. §70.1]], [[§72 Representations of Cyclic Groups#^lem-72-2|§72.2]]

> [!remark]- Connections
> - Linear Algebra: diagonalizable means a basis of eigenvectors, [[§17 Diagonalizable Operators#^ladr-5-55|LADR 5.55]]; the minimal-polynomial criterion used in the second proof, [[§17 Diagonalizable Operators#^ladr-5-62|LADR 5.62]].
> - The same statement with its other proofs: WS 16.4, [[§67 Characters of Representations#^prop-67-6|Proposition §67.6]], and PS 10.1, [[§67 Characters of Representations#^prop-67-9|Proposition §67.9]].

> [!proof]+ Second proof (minimal polynomial)
> *(Not from class. This is the argument of Problem 10.1, written out in the proof of Proposition [[§67 Characters of Representations#^prop-67-9|§67.9]](2).)* The polynomial $x^N - 1$ annihilates $g$, and it has $N$ distinct roots in $\mathbb{C}$ (Lemma [[§72 Representations of Cyclic Groups#^lem-72-3|§72.3]](1); alternatively, it has no root in common with its derivative $Nx^{N-1}$, whose only root $0$ is not a root of $x^N - 1$). The minimal polynomial of $g$ divides $x^N - 1$ ([[§15 The Minimal Polynomial#^ladr-5-29|Axler 5.29]]), so it is a product of distinct linear factors, and $g$ is diagonalizable ([[§17 Diagonalizable Operators#^ladr-5-62|Axler 5.62]]). The eigenvalues of $g$ are roots of its minimal polynomial ([[§15 The Minimal Polynomial#^ladr-5-27|Axler 5.27]]), hence roots of $x^N - 1$.

^pf-72-8-2

*Uses:* [[§67 Characters of Representations#^prop-67-9|§67.9]], [[§72 Representations of Cyclic Groups#^lem-72-3|§72.3]], [[§15 The Minimal Polynomial#^ladr-5-29|§5.29]], [[§17 Diagonalizable Operators#^ladr-5-62|§5.62]], [[§15 The Minimal Polynomial#^ladr-5-27|§5.27]]

These notes now contain three proofs that a complex matrix with $g^N = \mathrm{Id}$ is diagonalizable: by splitting off one eigenvector at a time with Maschke's theorem (the filled-in proof of Proposition [[§67 Characters of Representations#^prop-67-6|§67.6]](1)), by the minimal polynomial (Problem 10.1, Proposition [[§67 Characters of Representations#^prop-67-9|§67.9]](2)), and the lecture's, by counting the simple representations of $\mathbb{Z}/N\mathbb{Z}$. The lecture's proof does not use the other two: Corollary [[§71 The Character Table#^cor-71-9|§71.9]] rests on the orthogonality of the rows (Proposition [[§71 The Character Table#^prop-71-7|§71.7]](1)) and on Schur's Lemma, not on diagonalizing a matrix.

**The trace of the inverse (Lecture 34, board).** Let $g^N = \mathrm{Id}_n$, and let $\lambda_1, \ldots, \lambda_n$ be the eigenvalues of $g$, the diagonal entries of $SgS^{-1}$. They are roots of unity, so $\lambda_j^{-1} = \overline{\lambda_j}$ (Lemma [[§72 Representations of Cyclic Groups#^lem-72-3|§72.3]](2)), and the board concludes

$$
\operatorname{Tr}(g) = \sum_j \lambda_j, \qquad \operatorname{Tr}(g^{-1}) = \sum_j \lambda_j^{-1} = \sum_j \overline{\lambda_j} = \overline{\operatorname{Tr}(g)}.
$$

This is WS 16.4(2) (Proposition [[§67 Characters of Representations#^prop-67-6|§67.6]](2), where the steps are written out). Applied to $g = \rho_V(x)$ for an element $x$ of a finite group $G$, for which $\rho_V(x)^{|G|} = \mathrm{Id}$, it gives $\chi_V(x^{-1}) = \overline{\chi_V(x)}$, which is WS 16.5 (Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]]).

> [!example] Example §72.2: Rotation by $90^\circ$, Complexified
> Let $\mathbb{Z}/4\mathbb{Z}$ act on $\mathbb{R}^2$ by $j \mapsto J^j$ with $J = \left(\begin{smallmatrix} 0 & -1 \\ 1 & 0 \end{smallmatrix}\right)$, the rotation representation $R$ of Example [[§69 Dual Representations#^ex-69-5|§69.5]] (studied over $\mathbb{R}$ in Examples [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]] and [[§72 Representations of Cyclic Groups#^ex-72-5|§72.5]] below, where it is shown to be simple over $\mathbb{R}$). The same matrices act on $\mathbb{C}^2$, and $J^4 = \mathrm{Id}$, so Corollaries [[§72 Representations of Cyclic Groups#^cor-72-6|§72.6]] and [[§72 Representations of Cyclic Groups#^cor-72-8|§72.8]] apply with $N = 4$.
>
> 1. *The decomposition* (board). The vectors $\left(\begin{smallmatrix} 1 \\ i \end{smallmatrix}\right)$ and $\left(\begin{smallmatrix} 1 \\ -i \end{smallmatrix}\right)$ are eigenvectors of $J$, for the eigenvalues $-i$ and $i$: the board computes the first, and in the same way $J\left(\begin{smallmatrix} 1 \\ -i \end{smallmatrix}\right) = \left(\begin{smallmatrix} i \\ 1 \end{smallmatrix}\right) = i\left(\begin{smallmatrix} 1 \\ -i \end{smallmatrix}\right)$. So the two lines they span are subrepresentations (Lemma [[§72 Representations of Cyclic Groups#^lem-72-2|§72.2]](1)); they are the lines $L'$ and $L$ of Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]]. On the board:
>
> $$
> \mathbb{C}^2 = \mathbb{C}\begin{pmatrix} 1 \\ i \end{pmatrix} \oplus \mathbb{C}\begin{pmatrix} 1 \\ -i \end{pmatrix}, \qquad \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 \\ i \end{pmatrix} = \begin{pmatrix} -i \\ 1 \end{pmatrix} = (-i)\begin{pmatrix} 1 \\ i \end{pmatrix}.
> $$
>
> 2. *Which one-dimensional representations.* On $\mathbb{C}\left(\begin{smallmatrix} 1 \\ -i \end{smallmatrix}\right)$ the element $j$ acts by $i^j$, so this line is isomorphic to $\mathbb{C}_1$. On $\mathbb{C}\left(\begin{smallmatrix} 1 \\ i \end{smallmatrix}\right)$ it acts by $(-i)^j = i^{3j}$, so this line is isomorphic to $\mathbb{C}_3$. Hence $\mathbb{C}^2 \cong \mathbb{C}_1 \oplus \mathbb{C}_3$: the multiplicities are $a_0 = 0$, $a_1 = 1$, $a_2 = 0$, $a_3 = 1$.
> 3. *The characters* (board). The character of $J^j$ is the sum of two rows of the table for $N = 4$ (Example [[§72 Representations of Cyclic Groups#^ex-72-1|§72.1]]):
>
> $$
> (2, 0, -2, 0) = (1, -i, -1, i) + (1, i, -1, -i), \qquad \text{that is,} \quad \chi_R = \chi_3 + \chi_1.
> $$
>
> 4. *The multiplicities from the character* (check, not from class). By Proposition [[§72 Representations of Cyclic Groups#^prop-72-7|§72.7]], with $\chi_R = (2, 0, -2, 0)$,
>
> $$
> a_k = \tfrac14\big(2 \cdot 1 + 0 + (-2) \cdot i^{-2k} + 0\big) = \tfrac14\big(2 - 2(-1)^k\big) = \begin{cases} 0 & k = 0, 2, \\ 1 & k = 1, 3. \end{cases}
> $$
>
> 5. *The diagonal form* (not from class). With $P = \left(\begin{smallmatrix} 1 & 1 \\ -i & i \end{smallmatrix}\right)$, whose columns are the two eigenvectors, $P^{-1}JP = \left(\begin{smallmatrix} i & 0 \\ 0 & -i \end{smallmatrix}\right)$. So $S = P^{-1}$ in Corollary [[§72 Representations of Cyclic Groups#^cor-72-8|§72.8]].
>
> So a representation that is simple over $\mathbb{R}$ can split over $\mathbb{C}$.
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§72 Representations of Cyclic Groups#^ex-72-1|§72.1]]; next Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]].
>
> *Source: Lecture 34 · parts (2), (4) and (5) not from lecture*

^ex-72-2

![[m493-72-3.svg]]

*(Not from lecture; figure added.)* Part (3) of Example [[§72 Representations of Cyclic Groups#^ex-72-2|§72.2]], value by value. For each $j$ the blue arrow is $\chi_1(j) = i^j$ and the red arrow, drawn from its tip, is $\chi_3(j) = (-i)^j$, the complex conjugate. Their sum (orange dot) is real: $2$, $0$, $-2$, $0$. This is the character of the rotation representation $R$.

> [!theorem] Lemma §72.9: The Sum of the Powers of a Root of Unity
> Let $\zeta$ be an $N$-th root of unity (Definition [[§72 Representations of Cyclic Groups#^def-72-1|§72.1]]). Then
>
> $$
> \sum_{j=0}^{N-1} \zeta^j = \begin{cases} N & \text{if } \zeta = 1, \\ 0 & \text{if } \zeta \neq 1. \end{cases}
> $$
>
> *Source: not from lecture*

^lem-72-9

> [!proof]+ Proof
> If $\zeta = 1$, every term is $1$. In general
>
> $$
> (\zeta - 1)\sum_{j=0}^{N-1} \zeta^j = \sum_{j=1}^{N} \zeta^j - \sum_{j=0}^{N-1} \zeta^j = \zeta^N - 1 = 0,
> $$
>
> so if $\zeta \neq 1$ the sum is $0$.

^pf-72-9

> [!remark]- Connections
> - Complex Variables: the same sum, $1 + c + \cdots + c^{n-1} = 0$ for an $n$th root of unity $c \neq 1$, [[§11 Examples (Roots of Complex Numbers)#^ex-11-2|342 Example §11.2]].

> [!example] Example §72.3: The Rows of the Table of $\mathbb{Z}/N\mathbb{Z}$ Are Orthonormal: a Direct Check
> By WS 18.3 over $\mathbb{C}$ (Proposition [[§71 The Character Table#^prop-71-7|§71.7]](2)), $\langle \chi_k, \chi_l \rangle$ is $1$ for $k = l$ and $0$ for $k \neq l$. For $\mathbb{Z}/N\mathbb{Z}$ this can be checked directly. The inverse of $j$ is $-j$, so
>
> $$
> \langle \chi_k, \chi_l \rangle = \frac{1}{N}\sum_{j=0}^{N-1} \chi_k(-j)\,\chi_l(j) = \frac{1}{N}\sum_{j=0}^{N-1} e^{2\pi ij(l - k)/N} = \frac{1}{N}\sum_{j=0}^{N-1} \zeta^j, \qquad \zeta = e^{2\pi i(l - k)/N}.
> $$
>
> Here $\zeta$ is an $N$-th root of unity, and $\zeta = 1$ exactly when $N$ divides $l - k$, that is, when $k = l$, since $|l - k| < N$. By Lemma [[§72 Representations of Cyclic Groups#^lem-72-9|§72.9]] the sum is $N$ for $k = l$ and $0$ for $k \neq l$. For $N = 5$, $k = 0$ and $l = 1$ this is $1 + \alpha + \alpha^2 + \alpha^3 + \alpha^4 = 0$: the entries of the row $\chi_1$ add up to zero, and so do the entries of every row except $\chi_0$.
>
> *Source: not from lecture*

^ex-72-3

![[m493-72-4.svg]]

*(Not from lecture; figure added.)* Lemma [[§72 Representations of Cyclic Groups#^lem-72-9|§72.9]] for $N = 5$, with $\alpha = e^{2\pi i/5}$. The powers of $\zeta$ are drawn head to tail, starting at $0$. Each arrow has length $1$ and is turned against the previous one by the angle of $\zeta$ ($72^\circ$ on the left, $144^\circ$ on the right). After five steps the path closes, so the sum is $0$.

## Other Fields: $\mathbb{R}$ and Characteristic $p$

Theorem [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]] is a statement about $\mathbb{C}$. The board of Lecture 33 announced what happens for $\mathbb{Z}/4\mathbb{Z}$ over $\mathbb{R}$ (Example [[§72 Representations of Cyclic Groups#^ex-72-5|§72.5]](3)), and Lecture 34 ended with an example in characteristic $p$.

> [!example] Example §72.4: The Rotation Representation of $\mathbb{Z}/4\mathbb{Z}$, Worked Out
> Let $\mathbb{Z}/4\mathbb{Z}$ act on $\mathbb{R}^2$, and by the same formula on $\mathbb{C}^2$, by $\rho(k) = J^k$ with $J = \left(\begin{smallmatrix} 0 & -1 \\ 1 & 0 \end{smallmatrix}\right)$, the rotation by $90^\circ$ (Example [[§69 Dual Representations#^ex-69-5|§69.5]]).
>
> 1. $\mathbb{R}^2$ is a simple representation of $\mathbb{Z}/4\mathbb{Z}$.
> 2. $\operatorname{Hom}_{\mathbb{Z}/4\mathbb{Z}}(\mathbb{R}^2, \mathbb{R}^2) = \left\{ \left(\begin{smallmatrix} a & b \\ -b & a \end{smallmatrix}\right) : a, b \in \mathbb{R} \right\}$. It is $2$-dimensional, with basis $I$, $J$.
> 3. $\mathbb{C}^2$ is not simple: $L = \operatorname{span}_{\mathbb{C}}\left\{\left(\begin{smallmatrix} 1 \\ -i \end{smallmatrix}\right)\right\}$ is a subrepresentation with $L \neq \{0\}$ and $L \neq \mathbb{C}^2$.
>
> The splitting $\mathbb{C}^2 = L \oplus L'$, with $L' = \operatorname{span}_{\mathbb{C}}\{(1, i)\}$ the eigenline for $-i$, is Example [[§72 Representations of Cyclic Groups#^ex-72-2|§72.2]].
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§72 Representations of Cyclic Groups#^ex-72-2|§72.2]]; next Example [[§72 Representations of Cyclic Groups#^ex-72-5|§72.5]].
>
> *Source: PS 10.4(1)–(3)*

^ex-72-4

> [!proof]+ Proof
> *(As submitted.)*
>
> **(1)** Write $J = \rho(1) = \left(\begin{smallmatrix} 0 & -1 \\ 1 & 0 \end{smallmatrix}\right)$, so that $J(a, b) = (-b, a)$.
>
> **Candidates for subrepresentations.** First, $\mathbb{R}^2 \neq 0$. A subspace of $\mathbb{R}^2$ other than $0$ and $\mathbb{R}^2$ has dimension $1$, so it is a line $L = \operatorname{span}\{(a, b)\}$ with $(a, b) \neq (0, 0)$.
>
> **A stable line gives a real eigenvector.** Suppose such an $L$ is a subrepresentation. A subrepresentation is stable under every $\rho(k)$, in particular under $\rho(1) = J$. Hence $J(a, b) \in L$, i.e. $J(a, b) = \lambda\,(a, b)$ for some $\lambda \in \mathbb{R}$. Since $(a, b) \neq (0, 0)$, $\lambda$ is a real eigenvalue of $J$.
>
> **$J$ has no real eigenvalue.** A number $\lambda \in \mathbb{R}$ is an eigenvalue of $J$ if and only if $\lambda I - J$ is not injective, if and only if $\det(\lambda I - J) = 0$. The characteristic polynomial is
>
> $$
> \det(zI - J) = \det\begin{pmatrix} z & 1 \\ -1 & z \end{pmatrix} = z^2 + 1 ,
> $$
>
> and for $z \in \mathbb{R}$, $z^2 + 1 \geq 1 > 0$. So $J$ has no real eigenvalue, contradicting the previous step.
>
> Therefore $\mathbb{R}^2$ has no subrepresentation other than $0$ and $\mathbb{R}^2$, and $\mathbb{R}^2$ is a simple representation of $\mathbb{Z}/4\mathbb{Z}$.
>
> **(2)** **The condition.** Here both representations are $\mathbb{R}^2$ with $\rho(k) = J^k$, with $J$ as in (1). By the definition of $\operatorname{Hom}_G(V, W)$ (Definition [[§68 Homomorphisms Between Representations#^def-68-2|§68.2]]), a linear map $\alpha \colon \mathbb{R}^2 \to \mathbb{R}^2$ lies in $\operatorname{Hom}_{\mathbb{Z}/4\mathbb{Z}}(\mathbb{R}^2, \mathbb{R}^2)$ if and only if
>
> $$
> \alpha\big(J^k v\big) = J^k\big(\alpha(v)\big) \qquad \text{for all } k \in \mathbb{Z}/4\mathbb{Z},\ v \in \mathbb{R}^2 ,
> $$
>
> i.e. $\alpha J^k = J^k \alpha$ for $k = 0, 1, 2, 3$.
>
> **The powers of $J$.** We have
>
> $$
> J^0 = I, \qquad J^1 = J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad J^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix} = -I, \qquad J^3 = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix} = -J .
> $$
>
> **Reducing to one condition.** For $k = 0, 2$, $\alpha(\pm I) = \pm\alpha = (\pm I)\alpha$ holds for every $\alpha$. For $k = 1, 3$, the condition $\alpha(-J) = (-J)\alpha$ is equivalent to $\alpha J = J\alpha$. Hence
>
> $$
> \alpha \in \operatorname{Hom}_{\mathbb{Z}/4\mathbb{Z}}(\mathbb{R}^2, \mathbb{R}^2) \iff \alpha J = J\alpha .
> $$
>
> **Solving the condition.** Write $\alpha = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ with $a, b, c, d \in \mathbb{R}$. Then
>
> $$
> \alpha J = \begin{pmatrix} b & -a \\ d & -c \end{pmatrix}, \qquad J\alpha = \begin{pmatrix} -c & -d \\ a & b \end{pmatrix} .
> $$
>
> Comparing entries, $\alpha J = J\alpha$ if and only if $b = -c$, $-a = -d$, $d = a$ and $-c = b$, i.e. if and only if $a = d$ and $b = -c$. With $a$ and $b$ as free parameters,
>
> $$
> \operatorname{Hom}_{\mathbb{Z}/4\mathbb{Z}}(\mathbb{R}^2, \mathbb{R}^2) = \left\{ \begin{pmatrix} a & b \\ -b & a \end{pmatrix} : a, b \in \mathbb{R} \right\}, \qquad \begin{pmatrix} a & b \\ -b & a \end{pmatrix} = a\,I - b\,J .
> $$
>
> **A basis.** We claim $\{I, J\}$ is a basis of $\operatorname{Hom}_{\mathbb{Z}/4\mathbb{Z}}(\mathbb{R}^2, \mathbb{R}^2)$.
> - *Membership.* $I$ (with $a = 1$, $b = 0$) and $J$ (with $a = 0$, $b = -1$) are of the form above.
> - *Spanning.* Every element of $\operatorname{Hom}_{\mathbb{Z}/4\mathbb{Z}}(\mathbb{R}^2, \mathbb{R}^2)$ equals $a\,I - b\,J$ for some $a, b \in \mathbb{R}$.
> - *Independence.* If $s\,I + t\,J = \begin{pmatrix} s & -t \\ t & s \end{pmatrix} = 0$ with $s, t \in \mathbb{R}$, then $s = t = 0$.
>
> Therefore $\{I, J\}$ is a basis, and $\dim \operatorname{Hom}_{\mathbb{Z}/4\mathbb{Z}}(\mathbb{R}^2, \mathbb{R}^2) = 2$.
>
> **(3)** Now $\mathbb{Z}/4\mathbb{Z}$ acts on $\mathbb{C}^2$ by $\rho(k) = J^k$, with $J(a, b) = (-b, a)$ for $a, b \in \mathbb{C}$.
>
> **Eigenvalues of $J$.** Over $\mathbb{C}$, the characteristic polynomial factors as
>
> $$
> \det(zI - J) = z^2 + 1 = (z - i)(z + i),
> $$
>
> so $J$ has the eigenvalues $i$ and $-i$.
>
> **An eigenvector for $i$.** For $(a, b) \in \mathbb{C}^2$, $J(a, b) = i\,(a, b)$ means $(-b, a) = (ia, ib)$, i.e. $b = -ia$ and $a = ib$; the second equation follows from the first, since $ib = -i^2 a = a$. Taking $a = 1$,
>
> $$
> v = \begin{pmatrix} 1 \\ -i \end{pmatrix}, \qquad Jv = \begin{pmatrix} i \\ 1 \end{pmatrix} = i \begin{pmatrix} 1 \\ -i \end{pmatrix} = i\,v .
> $$
>
> **The subrepresentation.** Let $L = \operatorname{span}_{\mathbb{C}}\{v\}$. For every $k \in \mathbb{Z}/4\mathbb{Z}$, $\rho(k)v = J^k v = i^k v \in L$, so $\rho(k)(cv) = c\,i^k v \in L$ for all $c \in \mathbb{C}$. Hence $L$ is stable under every $\rho(k)$, and $L$ is a subrepresentation of $\mathbb{C}^2$.
>
> **Nontrivial and proper.** Since $v \neq 0$, $\dim_\mathbb{C} L = 1$, so $L \neq 0$ and $L \neq \mathbb{C}^2$. Therefore
>
> $$
> L = \operatorname{span}_{\mathbb{C}}\left\{ \begin{pmatrix} 1 \\ -i \end{pmatrix} \right\}
> $$
>
> is a nontrivial proper subrepresentation of $\mathbb{C}^2$, and $\mathbb{C}^2$ is not simple.

^pf-ex-72-4

*Uses:* [[§68 Homomorphisms Between Representations#^def-68-2|Def. §68.2]]

![[m493-71-5.svg]]

*(Not from lecture; figure added.)* Part (1) of Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]] as a picture. $J$ turns the plane by $90^\circ$, so it maps every line through $0$ to the perpendicular line. No line is mapped to itself, which is the geometric content of “$J$ has no real eigenvalue”.

Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]] fits the results of [[§70 Schur's Lemma and Multiplicities|§70]]. Over $\mathbb{R}$ the representation is simple with $\dim\operatorname{Hom} = 2$, so the conclusion of Schur's Lemma over $\mathbb{C}$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]]) fails over $\mathbb{R}$, and the converse of the Simplicity Test (Lemma [[§70 Schur's Lemma and Multiplicities#^lem-70-12|§70.12]]) fails over $\mathbb{R}$ as well. Over $\mathbb{C}$ the same matrices give a sum of two non-isomorphic one-dimensional representations, with characters $i^k$ and $(-i)^k$ whose sum is the row $2$, $0$, $-2$, $0$, and $\dim\operatorname{Hom} = 1^2 + 1^2 = 2$ (Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-10|§70.10]]). The homomorphisms $k \mapsto i^k$ and $k \mapsto (-i)^k$ are the further representations over $\mathbb{C}$ mentioned on the board; Lecture 34 lists all four one-dimensional complex representations of $\mathbb{Z}/4\mathbb{Z}$ and shows that there are no other simple ones (Theorem [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]], Example [[§72 Representations of Cyclic Groups#^ex-72-1|§72.1]]). The problem set suggests, as an additional challenge, the same questions for $\mathbb{Z}/m\mathbb{Z}$ acting on $\mathbb{R}^2$ by rotations by $2\pi k/m$, $m \geq 3$; this is not worked out here.

> [!example] Example §72.5: $\mathbb{Z}/4\mathbb{Z}$ over $\mathbb{R}$ and over $\mathbb{C}$
> Let $G = \mathbb{Z}/4\mathbb{Z}$. It is abelian, so $hgh^{-1} = g$ and every conjugacy class has one element: there are $c = 4$ conjugacy classes, $\{0\}$, $\{1\}$, $\{2\}$, $\{3\}$. Let
>
> $$
> J = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \qquad J^2 = \begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}, \qquad J^4 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix},
> $$
>
> the rotation of the plane by $90^\circ$. Since $J^4 = I$, the rule $\rho_R(j) = J^j$ is well defined for $j \in \mathbb{Z}/4\mathbb{Z}$ and makes $R = \mathbb{R}^2$ a representation of $G$ (the representation of Example [[§69 Dual Representations#^ex-69-5|§69.5]]). The board lists three representations over $\mathbb{R}$: the trivial one; the one-dimensional representation in which $j$ acts by $(-1)^j$; and $R$.
> \begin{center}
> \renewcommand{\arraystretch}{1.3}
> \begin{tabular}{l|cccc}
> & $0$ & $1$ & $2$ & $3$ \ \hline
> trivial & $1$ & $1$ & $1$ & $1$ \\
> $(-1)^j$ & $1$ & $-1$ & $1$ & $-1$ \\
> $J^j$ & $2$ & $0$ & $-2$ & $0$
> \end{tabular}
> \end{center}
>
> 1. *The last row.* $\chi_R(j) = \operatorname{Tr}J^j$, and $J^0 = I$, $J$, $J^2 = -I$, $J^3 = -J$ have the traces $2$, $0$, $-2$, $0$.
> 2. *$\dim\operatorname{Hom}_G(R, R) = 2$* (board). The inverses of $0, 1, 2, 3$ are $0, 3, 2, 1$, and $\chi_R(3) = \chi_R(1)$, so by Corollary [[§71 The Character Table#^cor-71-5|§71.5]]
>
> $$
> \dim\operatorname{Hom}_G(R, R) = \langle \chi_R, \chi_R \rangle = \tfrac14\big(2^2 + 0^2 + (-2)^2 + 0^2\big) = 2.
> $$
>
> 3. *Over $\mathbb{R}$* (board): $R$ is simple (PS 10.4(1), Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]](1)), and the three rows are the only simple representations of $\mathbb{Z}/4\mathbb{Z}$ over $\mathbb{R}$ (announced on the board; Proposition [[§72 Representations of Cyclic Groups#^prop-72-10|§72.10]]). So in WS 18.3(1) (Proposition [[§71 The Character Table#^prop-71-7|§71.7]](1)) the value for $U = V = R$ is $\dim\operatorname{Hom}_G(R, R) = 2$, not $1$: this is the example announced in the remark *Over Other Fields the Weights Stay* in [[§70 Schur's Lemma and Multiplicities|§70]]. There are then three simple representations and four conjugacy classes, so the inequality of WS 18.4(2) (Corollary [[§71 The Character Table#^cor-71-9|§71.9]]) can be strict.
> 4. *Over $\mathbb{C}$* (board): the same three rules define representations over $\mathbb{C}$, with the same table. There are more representations than these, and $J^j$ acting on $\mathbb{C}^2$ is not simple; this is PS 10.4(3) (Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]](3)). The complete table over $\mathbb{C}$, with four rows, is in Example [[§72 Representations of Cyclic Groups#^ex-72-1|§72.1]] (lecture 11/20).
> 5. *The rows are orthogonal* (check, not from class): $\langle \chi_{\mathrm{triv}}, \chi_{(-1)^j} \rangle = \frac14(1 - 1 + 1 - 1) = 0$,  $\langle \chi_{\mathrm{triv}}, \chi_R \rangle = \frac14(2 + 0 - 2 + 0) = 0$,  $\langle \chi_{(-1)^j}, \chi_R \rangle = \frac14(2 - 0 - 2 - 0) = 0$, and $\langle \chi_{\mathrm{triv}}, \chi_{\mathrm{triv}} \rangle = \langle \chi_{(-1)^j}, \chi_{(-1)^j} \rangle = \frac14 \cdot 4 = 1$.
>
> The simplicity of $R$ over $\mathbb{R}$, a basis of $\operatorname{Hom}_G(R, R)$, and a subrepresentation of $\mathbb{C}^2$ are Problem 10.4 of Problem Set 10, worked out in Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]].
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]]; next Example [[§75 The Regular Representation and Its Decomposition#^ex-75-1|§75.1]].
>
> *Source: lecture 11/18; part (5) not from class*

^ex-72-5

![[m493-71-4.svg]]

*(Not from lecture; figure added.)* The representation $R$ of Example [[§72 Representations of Cyclic Groups#^ex-72-5|§72.5]]: $j \in \mathbb{Z}/4\mathbb{Z}$ acts on the plane by $J^j$, the rotation by $j \cdot 90^\circ$. The picture shows the images of $e_1$. The trace of the rotation by an angle $\theta$ is $2\cos\theta$, which gives the row $2$, $0$, $-2$, $0$ of the table.

> [!theorem] Proposition §72.10: The Simple Real Representations of $\mathbb{Z}/4\mathbb{Z}$
> Every finite-dimensional simple (Definition [[§65 Simple Representations#^def-65-1|§65.1]]) real representation of $\mathbb{Z}/4\mathbb{Z}$ is isomorphic to exactly one of the following three:
>
> 1. the trivial representation on $\mathbb{R}$ (Example [[§61 Representations and Subrepresentations#^ex-61-1|§61.1]]);
> 2. $\mathbb{R}$ with $j$ acting by $(-1)^j$;
> 3. $R = \mathbb{R}^2$ with $j$ acting by $J^j$, $J = \left(\begin{smallmatrix} 0 & -1 \\ 1 & 0 \end{smallmatrix}\right)$.
>
> *Source: Lecture 33, board · second proof Lecture 40, board*

^prop-72-10

> [!proof]+ Proof
> *(Announced on the board; the proof is not from class.)* *Idea:* $g = \rho_V(1)$ satisfies $(g^2)^2 = \mathrm{id}$, so $V$ splits into the parts where $g^2 = 1$ and where $g^2 = -1$; a simple $V$ is one of the two.
>
> *(Not from class.)* Let $V$ be a finite-dimensional simple real representation and $g = \rho_V(1): V \to V$, so $g^4 = \mathrm{id}_V$ and the subrepresentations of $V$ are the subspaces $U$ with $gU \subseteq U$ (Proposition [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]], Lemma [[§72 Representations of Cyclic Groups#^lem-72-2|§72.2]](1)).
>
> *Step 1: $g^2 = \mathrm{id}_V$ or $g^2 = -\mathrm{id}_V$.* Put $V_+ = \{v \in V : g^2v = v\}$ and $V_- = \{v \in V : g^2v = -v\}$. These are subspaces, and $g$ maps each of them into itself, because $g$ commutes with $g^2$: for $v \in V_\pm$, $g^2(gv) = g(g^2v) = \pm gv$. So both are subrepresentations. Every $v \in V$ is the sum
>
> $$
> v = \tfrac12(v + g^2v) + \tfrac12(v - g^2v),
> $$
>
> where the first term lies in $V_+$ and the second in $V_-$, since $g^2(v \pm g^2v) = g^2v \pm g^4v = g^2v \pm v$. So $V = V_+ + V_-$. As $V$ is simple, $V_+$ is $\{0\}$ or $V$. If $V_+ = V$, then $g^2 = \mathrm{id}_V$. If $V_+ = \{0\}$, then $V = V_-$ and $g^2 = -\mathrm{id}_V$.
>
> *Step 2: the case $g^2 = \mathrm{id}_V$.* The same argument with $g$ in place of $g^2$: the subspaces $\{v : gv = v\}$ and $\{v : gv = -v\}$ are subrepresentations, and every $v$ is $\frac12(v + gv) + \frac12(v - gv)$ with the first term in the first subspace and the second in the second. So $g = \mathrm{id}_V$ or $g = -\mathrm{id}_V$. In both cases every subspace of $V$ is mapped into itself by $g$, so every subspace is a subrepresentation. Choose $v \neq 0$ in $V$ (a simple representation is not $\{0\}$). The line $\mathbb{R}v$ is a nonzero subrepresentation, so $\mathbb{R}v = V$. The map $\mathbb{R} \to V$, $c \mapsto cv$, is linear and bijective, and it commutes with the action when $j$ acts on $\mathbb{R}$ by $1$ (if $g = \mathrm{id}_V$) or by $(-1)^j$ (if $g = -\mathrm{id}_V$). So $V$ is isomorphic to (1) or to (2).
>
> *Step 3: the case $g^2 = -\mathrm{id}_V$.* Choose $v \neq 0$ in $V$ and let $U = \operatorname{span}(v, gv)$. Then $g(v) = gv \in U$ and $g(gv) = -v \in U$, so $gU \subseteq U$: $U$ is a nonzero subrepresentation, and $U = V$. The vectors $v$, $gv$ are linearly independent. Otherwise $gv = \lambda v$ for some $\lambda \in \mathbb{R}$, since $v \neq 0$; then $-v = g^2v = \lambda^2v$, so $\lambda^2 = -1$, which no real number satisfies. So $(v, gv)$ is a basis of $V$. The linear map
>
> $$
> \beta: \mathbb{R}^2 \to V, \qquad \beta(x, y) = xv + y\,gv,
> $$
>
> is bijective, and it satisfies $\beta J = g\beta$: $\beta(J(x, y)) = \beta(-y, x) = -yv + x\,gv$ and $g\beta(x, y) = x\,gv + y\,g^2v = x\,gv - yv$. By Lemma [[§72 Representations of Cyclic Groups#^lem-72-2|§72.2]](2), $\beta$ is an isomorphism of representations $R \to V$. So $V$ is isomorphic to (3).
>
> *Exactly one.* The three representations are simple: (1) and (2) are one-dimensional, and $R$ is simple by Problem 10.4(1) (Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]](1)). Their characters are the three different rows $(1, 1, 1, 1)$, $(1, -1, 1, -1)$, $(2, 0, -2, 0)$ of Example [[§72 Representations of Cyclic Groups#^ex-72-5|§72.5]], so no two of them are isomorphic (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]).

^pf-72-10

*Uses:* [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]], [[§72 Representations of Cyclic Groups#^lem-72-2|§72.2]], [[§72 Representations of Cyclic Groups#^ex-72-4|Ex. §72.4]], [[§72 Representations of Cyclic Groups#^ex-72-5|Ex. §72.5]], [[§67 Characters of Representations#^lem-67-5|§67.5]]

> [!theorem] Corollary §72.11: Real Matrices with $A^4 = \mathrm{Id}$
> Let $A$ be a real $n \times n$ matrix with $A^4 = \mathrm{Id}$. Then there is an invertible real matrix $P$ such that $P^{-1}AP$ is block diagonal, and each diagonal block is $[\,1\,]$, $[\,-1\,]$, or $J = \left(\begin{smallmatrix} 0 & -1 \\ 1 & 0 \end{smallmatrix}\right)$, the rotation by $90^\circ$.
>
> *Source: Lecture 40, board*

^cor-72-11

> [!proof]+ Proof
> *Idea:* $A$ is a real representation of $\mathbb{Z}/4\mathbb{Z}$; split it into simple pieces and use the three simple pieces of Proposition [[§72 Representations of Cyclic Groups#^prop-72-10|§72.10]].
>
> By Proposition [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]](2), $\rho(j) = A^j$ is a representation of $\mathbb{Z}/4\mathbb{Z}$ on $V = \mathbb{R}^n$ with $\rho(1) = A$. Since $\mathbb{Z}/4\mathbb{Z}$ is finite, Corollary [[§65 Simple Representations#^cor-65-3|§65.3]] gives $V = V_1 \oplus \cdots \oplus V_r$ with simple subrepresentations $V_i$. By Proposition [[§72 Representations of Cyclic Groups#^prop-72-10|§72.10]], each $V_i$ is isomorphic to one of the three representations listed there: there is an isomorphism of representations $\beta_i: T_i \to V_i$ with $T_i$ the trivial representation $\mathbb{R}$, or $\mathbb{R}$ with $j$ acting by $(-1)^j$, or $R = \mathbb{R}^2$ with $1$ acting by $J$. Let $t_i = [\,1\,]$, $[\,-1\,]$ or $J$ be the matrix of $\rho_{T_i}(1)$ in the standard basis of $T_i$.
>
> Take as basis of $V_i$ the images under $\beta_i$ of the standard basis of $T_i$. Since $\beta_i$ commutes with the action, $A\,\beta_i = \beta_i\,\rho_{T_i}(1)$ on $T_i$, so in this basis the matrix of $A|_{V_i}$ is $t_i$. The bases of $V_1, \ldots, V_r$ together form a basis of $V$ (Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-1|§62.1]], applied $r - 1$ times). In it, $A$ maps each $V_i$ into itself, so its matrix is block diagonal with blocks $t_1, \ldots, t_r$ (Proposition [[§62 Direct Sums and Maschke's Theorem#^prop-62-2|§62.2]], applied $r - 1$ times). Let $P$ be the matrix whose columns are these basis vectors. Then $P$ is invertible and $P^{-1}AP$ is this block diagonal matrix.

^pf-72-11

*Uses:* [[§72 Representations of Cyclic Groups#^prop-72-10|§72.10]], [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]], [[§65 Simple Representations#^cor-65-3|§65.3]], [[§62 Direct Sums and Maschke's Theorem#^prop-62-1|§62.1]], [[§62 Direct Sums and Maschke's Theorem#^prop-62-2|§62.2]]

Over $\mathbb{C}$ one can go further: $J$ has the eigenvalues $i$ and $-i$, and $A$ is diagonalizable (Proposition [[§67 Characters of Representations#^prop-67-9|§67.9]]).

> [!remark] Remark: $\mathbb{Z}/4\mathbb{Z}$ over $\mathbb{R}$ and over $\mathbb{C}$
> $\mathbb{Z}/4\mathbb{Z}$ has four conjugacy classes. Over $\mathbb{C}$ it has four simple representations, $\mathbb{C}_0, \mathbb{C}_1, \mathbb{C}_2, \mathbb{C}_3$ (Theorem [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]]); over $\mathbb{R}$ it has three (Proposition [[§72 Representations of Cyclic Groups#^prop-72-10|§72.10]]), so the inequality of WS 18.4(2) (Corollary [[§71 The Character Table#^cor-71-9|§71.9]]) is strict over $\mathbb{R}$. The trivial representation and $(-1)^j$ are $\mathbb{C}_0$ and $\mathbb{C}_2$, whose characters are real. The characters $\chi_1$ and $\chi_3$ are not real, and they are complex conjugates of each other; neither $\mathbb{C}_1$ nor $\mathbb{C}_3$ is defined over $\mathbb{R}$, but their sum is, and it is the simple real representation $R$ (Example [[§72 Representations of Cyclic Groups#^ex-72-2|§72.2]]). The weights in WS 18.3 (Proposition [[§71 The Character Table#^prop-71-7|§71.7]](1)) record this: $\langle \chi_R, \chi_R \rangle = \dim\operatorname{Hom}_G(R, R) = 2 = 1^2 + 1^2$.
>
> *Source: not from lecture*

^rem-72-1

> [!remark] Remark: In Characteristic $p$ a Matrix with $g^p = \mathrm{Id}$ Need Not Be Diagonalizable
> The lecture ended with $k = \mathbb{Z}/p\mathbb{Z}$ and $G = \mathbb{Z}/p\mathbb{Z}$, acting on $k^2$ by $j \mapsto \left(\begin{smallmatrix} 1 & j \\ 0 & 1 \end{smallmatrix}\right)$. Here $g = \left(\begin{smallmatrix} 1 & 1 \\ 0 & 1 \end{smallmatrix}\right)$ satisfies $g^p = \left(\begin{smallmatrix} 1 & p \\ 0 & 1 \end{smallmatrix}\right) = \mathrm{Id}$, because $p = 0$ in $k$; so this is a representation by Proposition [[§72 Representations of Cyclic Groups#^prop-72-1|§72.1]](2). It is the representation of Problem 9.4(2) (Example [[§62 Direct Sums and Maschke's Theorem#^ex-62-4|§62.4]]): the line $ke_1$ is a subrepresentation without a complementary subrepresentation. In the terms of this section, $g^p = \mathrm{Id}$ but $g$ is not diagonalizable over $k$: its only eigenvalue is $1$, its eigenvectors are the multiples of $e_1$, and a basis of eigenvectors would contain a second invariant line (Lemma [[§72 Representations of Cyclic Groups#^lem-72-2|§72.2]](1)). So Corollary [[§72 Representations of Cyclic Groups#^cor-72-8|§72.8]] does not hold over $\mathbb{Z}/p\mathbb{Z}$. The hypotheses that fail are $|G| \neq 0$ in $k$ in Maschke's theorem (Theorem [[§62 Direct Sums and Maschke's Theorem#^thm-62-10|§62.10]]) and $\mathbb{Q} \subseteq k$ in Corollary [[§71 The Character Table#^cor-71-9|§71.9]]. The polynomial shows the difference: over $\mathbb{C}$, $x^N - 1$ has $N$ distinct roots, while over $\mathbb{Z}/p\mathbb{Z}$, $x^p - 1 = (x - 1)^p$ has the single root $1$.
>
> *Source: Lecture 34*

^rem-72-2

*Source note.* Lecture 34; the board page ends in the middle of this example, and the comparison with $\mathbb{C}$ is not from class.
