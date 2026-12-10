---
type: section
subject: "[[Group Theory]]"
chapter: 12
section: 71
tags: [group-theory, math493]
---
← [[§70 Schur's Lemma and Multiplicities]] · ↑ [[· 12 Characters]] · [[§72 Representations of Cyclic Groups]] →

*Stage: characters — Under a pairing of class functions the rows of the character table are orthogonal. So characters of distinct simple representations are linearly independent, there are at most as many simples as conjugacy classes, and a representation is determined by its character.*

*Source: Lecture and Worksheet 18, *The character table* (Lecture 33): WS 18.1–18.4, from handwritten notes of the board; Lecture 35 (Proposition [[§71 The Character Table#^prop-71-11|§71.11]]); Problem Set 12, Problem 12.1 (submitted), in the last subsection.*

Throughout this section $G$ is a finite group, $k$ is a field containing $\mathbb{Q}$, and all representations are finite-dimensional representations of $G$ over $k$. The first two problems of Worksheet 18 are results that are already proved, and each of them shortens the character table.

1. *WS 18.1: conjugate elements have the same character value.* If $g_1$ and $g_2$ are conjugate in $G$, then $\chi_V(g_1) = \chi_V(g_2)$ for every representation $V$. This is Characters Are Class Functions (Proposition [[§67 Characters of Representations#^prop-67-1|§67.1]](2)). So a character table lists each conjugacy class once. Fix representatives $g_1, g_2, \ldots, g_c$, one in each conjugacy class of $G$, and write $\operatorname{Conj}(g_i)$ for the conjugacy class of $g_i$ (Definition [[§33 Conjugacy Classes#^def-33-1|§33.1]]).
2. *WS 18.2: characters add over direct sums.* $\chi_{U \oplus V} = \chi_U + \chi_V$ (Proposition [[§67 Characters of Representations#^prop-67-4|§67.4]] for an internal direct sum, Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]] for an external one). On the board: in a basis of $U$ followed by a basis of $V$,

$$
\rho_{U \oplus V}(g) = \begin{pmatrix} \rho_U(g) & 0 \\ 0 & \rho_V(g) \end{pmatrix}.
$$

Every representation is isomorphic to a direct sum $\bigoplus_j S_j^{\oplus a_j}$ of simple representations (Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]]), and isomorphic representations have the same character (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]). So every character is a sum $\sum_j a_j\chi_{S_j}$ of characters of simple representations, and a character table lists only the simple representations, each isomorphism class once.

The result is the character table of Definition [[§67 Characters of Representations#^def-67-2|§67.2]]: one column for each conjugacy class and one row for each isomorphism class of simple representations.

![[m493-71-1.svg]]

*(Lecture 33, board.)* The shape of a character table.

Worksheet 18 prints the character table of $S_3$ as an example. It consists of the first three rows of the table in Example [[§67 Characters of Representations#^ex-67-1|§67.1]]; the worksheet writes $W$ for the representation $\{(x_1, x_2, x_3) : x_1 + x_2 + x_3 = 0\}$, which these notes call $U$.

## Class Functions and Their Pairing

> [!definition] Definition §71.1: Class Function
> Let $G$ be a group and $k$ a field. A function $\alpha: G \to k$ is a **class function** if it is constant on every [[§33 Conjugacy Classes#^def-33-1|conjugacy class]]:
>
> $$
> \alpha(hgh^{-1}) = \alpha(g) \qquad \text{for all } g, h \in G.
> $$
>
> The class functions form a vector space over $k$ with pointwise addition and scalar multiplication, written $\operatorname{Cl}(G)$.
>
> *Source: Lecture 33, board*

^def-71-1

*Source note.* Lecture 33, board, as the space $X$ of functions from the set of conjugacy classes of $G$ to $k$.

A class function is the same thing as a function on the set of conjugacy classes: its value on a class is its common value on the elements of the class. This is how the board describes the space. By WS 18.1 (Proposition [[§67 Characters of Representations#^prop-67-1|§67.1]](2)), the [[§67 Characters of Representations#^def-67-1|character]] $\chi_V$ of every representation is a class function.

**Transcription note (Lecture 33, board).** The board calls the space of class functions $X$. These notes write $\operatorname{Cl}(G)$, because $X$ already denotes a matrix or a linear map in [[§68 Homomorphisms Between Representations|§68]].

> [!theorem] Proposition §71.1: The Dimension of the Space of Class Functions
> Let $G$ be a finite group with [[§33 Conjugacy Classes#^def-33-1|conjugacy classes]] $\operatorname{Conj}(g_1), \ldots, \operatorname{Conj}(g_c)$. For $1 \leq i \leq c$ let $\delta_i: G \to k$ be the function with $\delta_i(g) = 1$ for $g \in \operatorname{Conj}(g_i)$ and $\delta_i(g) = 0$ otherwise. Then $\delta_1, \ldots, \delta_c$ is a basis of $\operatorname{Cl}(G)$ (Definition [[§71 The Character Table#^def-71-1|§71.1]]). In particular
>
> $$
> \dim\operatorname{Cl}(G) = c,
> $$
>
> the number of conjugacy classes of $G$.
>
> *Source: Lecture 33, board*

^prop-71-1

> [!proof]+ Proof
> *(Stated on the board; the proof is not from class.)* The conjugacy classes are the orbits of $G$ acting on itself by conjugation, so every element of $G$ lies in exactly one of them (Orbits Partition $X$, Proposition [[§27 Orbits#^prop-27-1|§27.1]]).
>
> *Each $\delta_i$ is a class function.* $hgh^{-1}$ lies in the same conjugacy class as $g$, so $\delta_i(hgh^{-1}) = \delta_i(g)$.
>
> *Spanning.* Let $\alpha \in \operatorname{Cl}(G)$. Then $\alpha = \sum_{i=1}^c \alpha(g_i)\,\delta_i$: at an element $g \in \operatorname{Conj}(g_j)$ the right side is $\alpha(g_j)$, and $\alpha(g) = \alpha(g_j)$ because $\alpha$ is constant on $\operatorname{Conj}(g_j)$.
>
> *Independence.* If $\sum_i c_i\delta_i = 0$, then evaluating at $g_j$ gives $c_j = 0$.

^pf-71-1

*Uses:* [[§27 Orbits#^prop-27-1|§27.1]]

> [!theorem] Lemma §71.2: Sums of Class Functions over $G$
> Let $G$ be a finite group with representatives $g_1, \ldots, g_c$ of its conjugacy classes.
>
> 1. If $f: G \to k$ is a [[§71 The Character Table#^def-71-1|class function]], then $\displaystyle\sum_{g \in G} f(g) = \sum_{i=1}^c |\operatorname{Conj}(g_i)|\,f(g_i)$.
> 2. If $\alpha$ and $\beta$ are class functions, then so is $g \mapsto \alpha(g^{-1})\,\beta(g)$.
>
> *Source: Lecture 33, board · WS 18.3*

^lem-71-2

> [!proof]+ Proof
> *(Used in WS 18.3; the proof is not from class.)* **(1)** $G$ is the disjoint union of the classes $\operatorname{Conj}(g_i)$ (Proposition [[§27 Orbits#^prop-27-1|§27.1]]), and $f$ takes the value $f(g_i)$ at each of the $|\operatorname{Conj}(g_i)|$ elements of $\operatorname{Conj}(g_i)$.
>
> **(2)** Since $(hgh^{-1})^{-1} = hg^{-1}h^{-1}$,
>
> $$
> \alpha\big((hgh^{-1})^{-1}\big)\,\beta(hgh^{-1}) = \alpha(hg^{-1}h^{-1})\,\beta(hgh^{-1}) = \alpha(g^{-1})\,\beta(g).
> $$

^pf-71-2

*Uses:* [[§27 Orbits#^prop-27-1|§27.1]]

> [!definition] Definition §71.2: The Pairing of Class Functions
> Let $G$ be a finite group with representatives $g_1, \ldots, g_c$ of its conjugacy classes, and $k$ a field in which $|G| \neq 0$. The **pairing of class functions** $\alpha, \beta \in \operatorname{Cl}(G)$ (Definition [[§71 The Character Table#^def-71-1|§71.1]]) is
>
> $$
> \langle \alpha, \beta \rangle = \frac{1}{|G|}\sum_{i=1}^c |\operatorname{Conj}(g_i)|\,\alpha(g_i^{-1})\,\beta(g_i) \in k.
> $$
>
> *Source: Lecture 33, board*

^def-71-2

> [!theorem] Lemma §71.3: The Pairing as a Sum over $G$
> For class functions $\alpha$, $\beta$ on a finite group $G$,
>
> $$
> \langle \alpha, \beta \rangle = \frac{1}{|G|}\sum_{g \in G} \alpha(g^{-1})\,\beta(g).
> $$
>
> In particular the pairing does not depend on the choice of the representatives $g_i$.
>
> *Source: Lecture 33, board*

^lem-71-3

> [!proof]+ Proof
> *(Filled in.)* Apply Lemma [[§71 The Character Table#^lem-71-2|§71.2]](1) to the function $f(g) = \alpha(g^{-1})\beta(g)$, which is a class function by Lemma [[§71 The Character Table#^lem-71-2|§71.2]](2): $\sum_{g \in G} f(g) = \sum_i |\operatorname{Conj}(g_i)|\,f(g_i)$. Divide by $|G|$. The right side of the formula does not mention representatives.

^pf-71-3

*Uses:* [[§71 The Character Table#^lem-71-2|§71.2]]

Worksheet 18 calls the pairing “the correct inner product” for the rows of the character table. It is the expression $B(\alpha, \beta)$ from the proof of Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-5|§70.5]], for class functions.

> [!theorem] Proposition §71.4: The Pairing Is Bilinear and Symmetric
> Let $G$ be a finite group and $k$ a field in which $|G| \neq 0$. For class functions $\alpha, \alpha', \beta \in \operatorname{Cl}(G)$ (Definition [[§71 The Character Table#^def-71-1|§71.1]]), the pairing of Definition [[§71 The Character Table#^def-71-2|§71.2]], and $c, c' \in k$:
>
> 1. $\langle c\alpha + c'\alpha', \beta \rangle = c\,\langle \alpha, \beta \rangle + c'\,\langle \alpha', \beta \rangle$ and $\langle \beta, c\alpha + c'\alpha' \rangle = c\,\langle \beta, \alpha \rangle + c'\,\langle \beta, \alpha' \rangle$;
> 2. $\langle \alpha, \beta \rangle = \langle \beta, \alpha \rangle$.
>
> *Source: Lecture 33, board*

^prop-71-4

> [!proof]+ Proof
> *(The board claimed the symmetry; part (1) is not from class.)* **(1)** Each term $\alpha(g^{-1})\beta(g)$ of the sum is a product of one value of the first function and one value of the second.
>
> **(2)** *(Lecture 33, board.)* Inversion $g \mapsto g^{-1}$ is a bijection of $G$. Substituting $h = g^{-1}$,
>
> $$
> \langle \alpha, \beta \rangle = \frac{1}{|G|}\sum_{g \in G} \alpha(g^{-1})\,\beta(g) = \frac{1}{|G|}\sum_{h \in G} \alpha(h)\,\beta(h^{-1}) = \langle \beta, \alpha \rangle.
> $$

^pf-71-4

> [!theorem] Corollary §71.5: The Dimension Formula as a Pairing
> Let $G$ be a finite group, $k$ a field containing $\mathbb{Q}$, and $V$, $W$ finite-dimensional representations of $G$ over $k$, with characters $\chi_V$, $\chi_W$ (Definition [[§67 Characters of Representations#^def-67-1|§67.1]]). Then
>
> $$
> \dim\operatorname{Hom}_G(V, W) = \langle \chi_V, \chi_W \rangle = \frac{1}{|G|}\sum_{i=1}^c |\operatorname{Conj}(g_i)|\,\chi_V(g_i^{-1})\,\chi_W(g_i),
> $$
>
> with the pairing of Definition [[§71 The Character Table#^def-71-2|§71.2]].
>
> *Source: Lecture 33, board, the first step of WS 18.3*

^cor-71-5

> [!proof]+ Proof
> By Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]], $\dim\operatorname{Hom}_G(V, W) = \frac{1}{|G|}\sum_{g \in G} \chi_V(g^{-1})\chi_W(g)$. The characters are class functions (Proposition [[§67 Characters of Representations#^prop-67-1|§67.1]](2)), so this sum over $G$ is the sum over the conjugacy classes in Definition [[§71 The Character Table#^def-71-2|§71.2]] (Lemma [[§71 The Character Table#^lem-71-2|§71.2]]).

^pf-71-5

*Uses:* [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]], [[§67 Characters of Representations#^prop-67-1|§67.1]], [[§71 The Character Table#^def-71-2|Def. §71.2]], [[§71 The Character Table#^lem-71-2|§71.2]]

![[m493-71-2.svg]]

*(Not from lecture; figure added.)* Lemma [[§71 The Character Table#^lem-71-2|§71.2]] for $S_3$ and the character of $U$. The six elements fall into three conjugacy classes of sizes $1$, $3$, $2$, and a class function has one value on each class. So a sum over the six elements is a sum over the three classes with the class sizes as weights. The second row gives $\langle \chi_U, \chi_U \rangle = \frac{6}{6} = 1 = \dim\operatorname{Hom}_{S_3}(U, U)$ (Corollary [[§71 The Character Table#^cor-71-5|§71.5]]).

> [!theorem] Corollary §71.6: Simplicity from the Character
> Let $G$ be a finite group and $V$ a finite-dimensional representation of $G$ over $\mathbb{C}$, with character $\chi_V$. Then the following are equivalent:
>
> 1. $V$ is simple (Definition [[§65 Simple Representations#^def-65-1|§65.1]]);
> 2. $\langle \chi_V, \chi_V \rangle = 1$ (Definition [[§71 The Character Table#^def-71-2|§71.2]]);
> 3. $\displaystyle\frac{1}{|G|}\sum_{g \in G} |\chi_V(g)|^2 = 1$.
>
> *Source: Lecture 40, board*

^cor-71-6

> [!proof]+ Proof
> *Idea:* the pairing $\langle \chi_V, \chi_V \rangle$ is $\dim\operatorname{Hom}_G(V, V)$, and over $\mathbb{C}$ that dimension is $1$ exactly for simple $V$.
>
> **(1) $\Leftrightarrow$ (2).** By Corollary [[§71 The Character Table#^cor-71-5|§71.5]] with $W = V$, $\langle \chi_V, \chi_V \rangle = \dim\operatorname{Hom}_G(V, V)$. By Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-13|§70.13]], $V$ is simple if and only if $\dim\operatorname{Hom}_G(V, V) = 1$.
>
> **(2) $\Leftrightarrow$ (3).** By Lemma [[§71 The Character Table#^lem-71-3|§71.3]], $\langle \chi_V, \chi_V \rangle = \frac{1}{|G|}\sum_{g \in G} \chi_V(g^{-1})\,\chi_V(g)$. Over $\mathbb{C}$, $\chi_V(g^{-1}) = \overline{\chi_V(g)}$ (Proposition [[§67 Characters of Representations#^prop-67-9|§67.9]](3)), so each term is $\overline{\chi_V(g)}\,\chi_V(g) = |\chi_V(g)|^2$. So (2) and (3) state the same equation.

^pf-71-6

*Uses:* [[§71 The Character Table#^cor-71-5|§71.5]], [[§70 Schur's Lemma and Multiplicities#^cor-70-13|§70.13]], [[§71 The Character Table#^lem-71-3|§71.3]], [[§67 Characters of Representations#^prop-67-9|§67.9]]

The direction (2) $\Rightarrow$ (1) holds over any field containing $\mathbb{Q}$, with the same proof, since it uses only the Simplicity Test (Lemma [[§70 Schur's Lemma and Multiplicities#^lem-70-12|§70.12]]); the direction (1) $\Rightarrow$ (2) needs Schur's Lemma over $\mathbb{C}$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]]). Over $\mathbb{R}$ it fails: the rotation representation of $\mathbb{Z}/4\mathbb{Z}$ is simple, and $\dim\operatorname{Hom}_G = 2$ (Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]]).

> [!remark] Remark: In What Sense the Pairing Is an Inner Product
> The pairing is bilinear and symmetric (Proposition [[§71 The Character Table#^prop-71-4|§71.4]]). Over a general field there is no notion of positivity, so it is not an inner product in the sense of Definition [[§63 Invariant Inner Products and Maschke over ℝ#^def-63-1|§63.1]]. For characters over $\mathbb{R}$ and $\mathbb{C}$ it becomes a familiar expression:
>
> 1. Over $\mathbb{R}$, $\chi_V(g^{-1}) = \chi_V(g)$ (Proposition [[§67 Characters of Representations#^prop-67-8|§67.8]]), so $\langle \chi_V, \chi_W \rangle = \frac{1}{|G|}\sum_i |\operatorname{Conj}(g_i)|\,\chi_V(g_i)\,\chi_W(g_i)$: the dot product of the two rows, with each column weighted by the size of its conjugacy class, divided by $|G|$. For $S_3$ the weights $1$, $3$, $2$ give the dot products of the element-by-element table of Example [[§70 Schur's Lemma and Multiplicities#^ex-70-1|§70.1]], divided by $6$.
> 2. Over $\mathbb{C}$, $\chi_V(g^{-1}) = \overline{\chi_V(g)}$ (Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]]), so $\langle \chi_V, \chi_W \rangle = \frac{1}{|G|}\sum_i |\operatorname{Conj}(g_i)|\,\overline{\chi_V(g_i)}\,\chi_W(g_i)$. On characters this agrees with a Hermitian form (Definition [[§64 Sesquilinear and Hermitian Forms#^def-64-2|§64.2]]), although the pairing itself is bilinear, with $g^{-1}$ in place of a complex conjugation.
>
> *Source: not from lecture*

^rem-71-1

## The Rows Are Orthogonal

The next result restates Character Sums for Simple Representations (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-11|§70.11]]) with the sum taken over the conjugacy classes.

> [!theorem] Proposition §71.7: The Rows of the Character Table Are Orthogonal
> Let $G$ be a finite group, $k$ a field containing $\mathbb{Q}$, and $U$, $V$ finite-dimensional simple representations of $G$ over $k$ (Definition [[§65 Simple Representations#^def-65-1|§65.1]]).
>
> 1. For the pairing of Definition [[§71 The Character Table#^def-71-2|§71.2]],
>
> $$
> \langle \chi_U, \chi_V \rangle = \frac{1}{|G|}\sum_{i=1}^c |\operatorname{Conj}(g_i)|\,\chi_U(g_i^{-1})\,\chi_V(g_i) = \begin{cases} \dim\operatorname{Hom}_G(U, U) & \text{if } U \cong V, \\ 0 & \text{if } U \not\cong V. \end{cases}
> $$
>
> 2. If $k = \mathbb{C}$, then
>
> $$
> \langle \chi_U, \chi_V \rangle = \begin{cases} 1 & \text{if } U \cong V, \\ 0 & \text{if } U \not\cong V. \end{cases}
> $$
>
> *Source: WS 18.3 · Lecture 33, board*

^prop-71-7

> [!proof]+ Proof
> By Corollary [[§71 The Character Table#^cor-71-5|§71.5]], $\langle \chi_U, \chi_V \rangle = \dim\operatorname{Hom}_G(U, V)$.
>
> **(1)** If $U \not\cong V$, then $\operatorname{Hom}_G(U, V) = \{0\}$ (Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-7|§70.7]]). If $U \cong V$, then $\chi_V = \chi_U$ (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]), so $\langle \chi_U, \chi_V \rangle = \langle \chi_U, \chi_U \rangle = \dim\operatorname{Hom}_G(U, U)$.
>
> **(2)** Over $\mathbb{C}$, $\dim\operatorname{Hom}_G(U, U) = 1$ by Schur's Lemma over $\mathbb{C}$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]]).

^pf-71-7

*Uses:* [[§71 The Character Table#^cor-71-5|§71.5]], [[§70 Schur's Lemma and Multiplicities#^cor-70-7|§70.7]], [[§67 Characters of Representations#^lem-67-5|§67.5]], [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]]

In the words of the worksheet: the rows of the character table are orthogonal with the correct inner product. Over $\mathbb{C}$ they are orthonormal.

**Transcription note (WS 18.3).** The worksheet says “irreducible representations”. Under the hypotheses of this section, irreducible and simple mean the same (Proposition [[§65 Simple Representations#^prop-65-2|§65.2]]), and these notes say simple.

## Linear Independence and the Number of Simple Representations

Orthogonality limits, for the first time, the number of simple representations of $G$.

> [!theorem] Proposition §71.8: Characters of Non-Isomorphic Simple Representations Are Linearly Independent
> Let $G$ be a finite group and $k$ a field containing $\mathbb{Q}$. Let $S_1, \ldots, S_r$ be finite-dimensional simple representations of $G$ over $k$ (Definition [[§65 Simple Representations#^def-65-1|§65.1]]) with $S_i \not\cong S_j$ for $i \neq j$, and let $\chi_{S_j}$ be their characters (Definition [[§67 Characters of Representations#^def-67-1|§67.1]]). If $a_1, \ldots, a_r \in k$ satisfy
>
> $$
> \sum_{j=1}^r a_j\,\chi_{S_j} = 0,
> $$
>
> then $a_1 = a_2 = \cdots = a_r = 0$. In other words, the rows of the [[§67 Characters of Representations#^def-67-2|character table]] are linearly independent.
>
> *Source: WS 18.4(1) · Lecture 33, board*

^prop-71-8

> [!proof]+ Proof
> *Idea:* pair the relation with $\chi_{S_i}$; by orthogonality only the term with $j = i$ remains.
>
> The characters $\chi_{S_j}$ lie in the space $\operatorname{Cl}(G)$ of class functions, which carries the pairing $\langle \cdot, \cdot \rangle$ (Definition [[§71 The Character Table#^def-71-2|§71.2]]). Fix $i$. Pairing both sides of $\sum_j a_j\chi_{S_j} = 0$ with $\chi_{S_i}$ and using bilinearity (Proposition [[§71 The Character Table#^prop-71-4|§71.4]](1)) and orthogonality (WS 18.3, Proposition [[§71 The Character Table#^prop-71-7|§71.7]](1)),
>
> $$
> 0 = \Big\langle \sum_{j=1}^r a_j\chi_{S_j},\ \chi_{S_i} \Big\rangle = \sum_{j=1}^r a_j\,\langle \chi_{S_j}, \chi_{S_i} \rangle = a_i \cdot \dim\operatorname{Hom}_G(S_i, S_i).
> $$
>
> The number $\dim\operatorname{Hom}_G(S_i, S_i)$ is a positive integer, since $\mathrm{Id}_{S_i} \neq 0$ lies in $\operatorname{Hom}_G(S_i, S_i)$, and a positive integer is not zero in $k$ because $k$ contains $\mathbb{Q}$. So $a_i = 0$.

^pf-71-8

*Uses:* [[§71 The Character Table#^def-71-2|Def. §71.2]], [[§71 The Character Table#^prop-71-4|§71.4]], [[§71 The Character Table#^prop-71-7|§71.7]]

**Transcription note (Lecture 33, board, WS 18.4).** The board writes the last step as $\langle \sum_j a_j\chi_{S_j}, \chi_{S_i} \rangle = a_i = 0$, which is the case $\dim\operatorname{Hom}_G(S_i, S_i) = 1$, for instance $k = \mathbb{C}$; in general the factor $\dim\operatorname{Hom}_G(S_i, S_i)$ appears, and it is not zero. Worksheet 18.4 says “nonisomorphic representations” in (1) and (2); simple representations are meant, as in the sentence before the problem. Without simplicity (1) is false: for $S_3$ the representations $\mathrm{triv}$, $U$ and $\mathbb{R}^3$ are pairwise non-isomorphic, and $\chi_{\mathbb{R}^3} - \chi_{\mathrm{triv}} - \chi_U = 0$ (Example [[§67 Characters of Representations#^ex-67-1|§67.1]]).

> [!theorem] Corollary §71.9: At Most as Many Simple Representations as Conjugacy Classes
> Let $G$ be a finite group with $c$ [[§33 Conjugacy Classes#^def-33-1|conjugacy classes]] and $k$ a field containing $\mathbb{Q}$. If $S_1, \ldots, S_r$ are finite-dimensional [[§65 Simple Representations#^def-65-1|simple]] representations of $G$ over $k$ with $S_i \not\cong S_j$ for $i \neq j$, then
>
> $$
> r \leq c.
> $$
>
> So, up to isomorphism, $G$ has at most $c$ finite-dimensional simple representations over $k$.
>
> *Source: WS 18.4(2) · Lecture 33, board*

^cor-71-9

> [!proof]+ Proof
> The characters $\chi_{S_1}, \ldots, \chi_{S_r}$ are $r$ linearly independent vectors (WS 18.4(1), Proposition [[§71 The Character Table#^prop-71-8|§71.8]]) in the space $\operatorname{Cl}(G)$, whose dimension is $c$ (Proposition [[§71 The Character Table#^prop-71-1|§71.1]]). A linearly independent list in a vector space of dimension $c$ has at most $c$ elements ([[§4 Span and Linear Independence#^ladr-2-22|Axler 2.22]]).

^pf-71-9

*Uses:* [[§71 The Character Table#^prop-71-8|§71.8]], [[§71 The Character Table#^prop-71-1|§71.1]], [[§4 Span and Linear Independence#^ladr-2-22|§2.22]]

> [!theorem] Corollary §71.10: A Complete List of Simple Representations
> Let $G$ be a finite group with $c$ conjugacy classes and $k$ a field containing $\mathbb{Q}$. If $S_1, \ldots, S_c$ are $c$ pairwise non-isomorphic simple representations of $G$ over $k$, then every finite-dimensional simple representation of $G$ over $k$ is isomorphic to exactly one $S_i$.
>
> *Source: not from lecture*

^cor-71-10

> [!proof]+ Proof
> Let $S$ be a finite-dimensional simple representation. If $S$ were isomorphic to no $S_i$, then $S_1, \ldots, S_c, S$ would be $c + 1$ pairwise non-isomorphic simple representations, which Corollary [[§71 The Character Table#^cor-71-9|§71.9]] excludes. If $S \cong S_i$ and $S \cong S_j$, then $S_i \cong S_j$ (Lemma [[§61 Representations and Subrepresentations#^lem-61-6|§61.6]](3)), so $i = j$.

^pf-71-10

*Uses:* [[§71 The Character Table#^cor-71-9|§71.9]], [[§61 Representations and Subrepresentations#^lem-61-6|§61.6]]

> [!theorem] Proposition §71.11: Multiplicities from the Character
> Let $G$ be a finite group and $k$ a field containing $\mathbb{Q}$. Let $S_1, \ldots, S_r$ be finite-dimensional simple representations of $G$ over $k$ (Definition [[§65 Simple Representations#^def-65-1|§65.1]]) with $S_i \not\cong S_j$ for $i \neq j$, let $a_1, \ldots, a_r \geq 0$ be integers, and let $V \cong S_1^{\oplus a_1} \oplus \cdots \oplus S_r^{\oplus a_r}$ (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-2|§70.2]]). Then, for the pairing of Definition [[§71 The Character Table#^def-71-2|§71.2]]:
>
> 1. $\chi_V = \sum_{i=1}^r a_i\,\chi_{S_i}$;
> 2. $\langle \chi_V, \chi_{S_i} \rangle = a_i\,\langle \chi_{S_i}, \chi_{S_i} \rangle$, and $\langle \chi_{S_i}, \chi_{S_i} \rangle = \dim\operatorname{Hom}_G(S_i, S_i)$ is a positive integer; so $a_i = \langle \chi_V, \chi_{S_i} \rangle / \langle \chi_{S_i}, \chi_{S_i} \rangle$;
> 3. $\langle \chi_V, \chi_V \rangle = \sum_{i=1}^r a_i^2\,\langle \chi_{S_i}, \chi_{S_i} \rangle$.
>
> *Source: Lecture 35*

^prop-71-11

> [!proof]+ Proof
> *Idea:* the characters of the $S_i$ are orthogonal, so pairing with $\chi_{S_i}$ picks out the term with $a_i$.
>
> *(For $S_4$; written out for a finite group.)* **(1)** Isomorphic representations have the same character (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]), and the character of an external direct sum is the sum of the characters (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]]).
>
> **(2)** The pairing is linear in the first entry (Proposition [[§71 The Character Table#^prop-71-4|§71.4]](1)). By WS 18.3 (Proposition [[§71 The Character Table#^prop-71-7|§71.7]](1)), $\langle \chi_{S_j}, \chi_{S_i} \rangle = 0$ for $j \neq i$ and $\langle \chi_{S_i}, \chi_{S_i} \rangle = \dim\operatorname{Hom}_G(S_i, S_i)$. So by (1)
>
> $$
> \langle \chi_V, \chi_{S_i} \rangle = \sum_{j=1}^r a_j\,\langle \chi_{S_j}, \chi_{S_i} \rangle = a_i\,\langle \chi_{S_i}, \chi_{S_i} \rangle.
> $$
>
> The number $\dim\operatorname{Hom}_G(S_i, S_i)$ is a positive integer, because $\mathrm{Id}_{S_i} \neq 0$ lies in $\operatorname{Hom}_G(S_i, S_i)$; it is not zero in $k$, so one may divide by it.
>
> **(3)** By (1) and linearity in the second entry, $\langle \chi_V, \chi_V \rangle = \sum_i a_i\,\langle \chi_V, \chi_{S_i} \rangle$, and by (2) this is $\sum_i a_i^2\,\langle \chi_{S_i}, \chi_{S_i} \rangle$.

^pf-71-11

*Uses:* [[§67 Characters of Representations#^lem-67-5|§67.5]], [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]], [[§71 The Character Table#^prop-71-4|§71.4]], [[§71 The Character Table#^prop-71-7|§71.7]]

> [!theorem] Corollary §71.12: Representations with the Same Character Are Isomorphic
> Let $G$ be a finite group and $k$ a field containing $\mathbb{Q}$. If $V$ and $W$ are finite-dimensional representations of $G$ over $k$ with $\chi_V = \chi_W$ (Definition [[§67 Characters of Representations#^def-67-1|§67.1]]), then $V \cong W$.
>
> *Source: not from lecture*

^cor-71-12

> [!proof]+ Proof
> By Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]], $V$ and $W$ are isomorphic to direct sums of simple representations. Choose simple representations $S_1, \ldots, S_r$, pairwise non-isomorphic, such that every simple summand of $V$ and every simple summand of $W$ is isomorphic to exactly one $S_i$. Replacing each summand by the $S_i$ isomorphic to it (Lemma [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]]) gives $V \cong \bigoplus_i S_i^{\oplus a_i}$ and $W \cong \bigoplus_i S_i^{\oplus b_i}$ with integers $a_i, b_i \geq 0$. By Proposition [[§71 The Character Table#^prop-71-11|§71.11]](2),
>
> $$
> a_i = \frac{\langle \chi_V, \chi_{S_i} \rangle}{\langle \chi_{S_i}, \chi_{S_i} \rangle} = \frac{\langle \chi_W, \chi_{S_i} \rangle}{\langle \chi_{S_i}, \chi_{S_i} \rangle} = b_i.
> $$
>
> So $V$ and $W$ are isomorphic to the same direct sum, and $V \cong W$ (Lemma [[§61 Representations and Subrepresentations#^lem-61-6|§61.6]](3)).

^pf-71-12

*Uses:* [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]], [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]], [[§71 The Character Table#^prop-71-11|§71.11]], [[§61 Representations and Subrepresentations#^lem-61-6|§61.6]]

> [!remark]- Connections
> - Linear Algebra: a linearly independent list is at most as long as a spanning list, [[§4 Span and Linear Independence#^ladr-2-22|LADR 2.22]].

![[m493-71-3.svg]]

*(Not from lecture; figure added.)* Corollary [[§71 The Character Table#^cor-71-9|§71.9]] for $S_3$ over $\mathbb{R}$. A class function $\alpha$ on $S_3$ has three values, and in the coordinates $y_i = \sqrt{|\operatorname{Conj}(g_i)|/6}\,\alpha(g_i)$ the pairing of two characters is the ordinary dot product in $\mathbb{R}^3$ (the remark [[§71 The Character Table#^rem-71-1|In What Sense the Pairing Is an Inner Product]], part (1)). The three characters $\chi_{\mathrm{triv}}$, $\chi_{\mathrm{sign}}$, $\chi_U$ become three perpendicular unit vectors. Three perpendicular nonzero vectors in $\mathbb{R}^3$ are linearly independent, and a fourth vector perpendicular to all three would be zero. So there is no fourth simple representation.

> [!example] Example §71.1: $S_3$ Has Exactly Three Simple Representations
> $S_3$ has $c = 3$ conjugacy classes, the [[§33 Conjugacy Classes#^def-33-2|cycle types]] (Theorem [[§33 Conjugacy Classes#^thm-33-3|§33.3]]). The [[§61 Representations and Subrepresentations#^ex-61-1|trivial representation]], the [[§66 Invariant Vectors#^ex-66-3|sign representation]] and $U$ are three pairwise non-isomorphic [[§65 Simple Representations#^def-65-1|simple]] representations, over every field $k$ containing $\mathbb{Q}$ (Example [[§70 Schur's Lemma and Multiplicities#^ex-70-2|§70.2]]). By WS 18.4(2) (Corollary [[§71 The Character Table#^cor-71-9|§71.9]]) there cannot be a fourth. This settles the question left open in Example [[§70 Schur's Lemma and Multiplicities#^ex-70-2|§70.2]].
>
> 1. *Every simple representation of $S_3$ over $k$ is isomorphic to exactly one of $\mathrm{triv}$, $\mathrm{sign}$, $U$* (Corollary [[§71 The Character Table#^cor-71-10|§71.10]]).
> 2. *Every finite-dimensional representation $V$ of $S_3$ over $k$ is isomorphic to $\mathrm{triv}^{\oplus a} \oplus \mathrm{sign}^{\oplus b} \oplus U^{\oplus m}$* for integers $a, b, m \geq 0$, by Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]] and (1). Then $\chi_V = a\,\chi_{\mathrm{triv}} + b\,\chi_{\mathrm{sign}} + m\,\chi_U$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]]). Each of the three has $\langle \chi_S, \chi_S \rangle = 1$ (Example [[§70 Schur's Lemma and Multiplicities#^ex-70-1|§70.1]]), so by orthogonality (Proposition [[§71 The Character Table#^prop-71-7|§71.7]])
>
> $$
> a = \langle \chi_V, \chi_{\mathrm{triv}} \rangle, \qquad b = \langle \chi_V, \chi_{\mathrm{sign}} \rangle, \qquad m = \langle \chi_V, \chi_U \rangle.
> $$
>
> 3. *A decomposition found from the character alone.* Let $V = \operatorname{Hom}(U, U)$ (Definition [[§68 Homomorphisms Between Representations#^def-68-1|§68.1]]), of dimension $4$. Its character is $\chi_U(g^{-1})\chi_U(g)$ (Proposition [[§68 Homomorphisms Between Representations#^prop-68-5|§68.5]]), with the values $4$, $0$, $1$ on the classes of $e$, $(1\,2)$, $(1\,2\,3)$, of sizes $1$, $3$, $2$. Every element of $S_3$ is conjugate to its inverse, so $\chi(g_i^{-1}) = \chi(g_i)$ in the pairing (Corollary [[§67 Characters of Representations#^cor-67-2|§67.2]]), and
>
> $$
> \begin{aligned} a &= \tfrac16\big(1 \cdot 4 \cdot 1 + 3 \cdot 0 \cdot 1 + 2 \cdot 1 \cdot 1\big) = 1, \\ b &= \tfrac16\big(1 \cdot 4 \cdot 1 + 3 \cdot 0 \cdot (-1) + 2 \cdot 1 \cdot 1\big) = 1, \\ m &= \tfrac16\big(1 \cdot 4 \cdot 2 + 3 \cdot 0 \cdot 0 + 2 \cdot 1 \cdot (-1)\big) = 1, \end{aligned}
> $$
>
> each term being (class size) $\cdot$ (value of $\chi_V$) $\cdot$ (value of the character of the simple representation).
> So $\operatorname{Hom}(U, U) \cong \mathrm{triv} \oplus \mathrm{sign} \oplus U$, and the dimensions agree: $4 = 1 + 1 + 2$. The multiplicity $a = 1$ of the trivial representation is $\dim\operatorname{Hom}(U, U)^{S_3} = \dim\operatorname{Hom}_{S_3}(U, U)$.
>
> *$S_3$ thread:* previous Example [[§70 Schur's Lemma and Multiplicities#^ex-70-3|§70.3]]; next Example [[§75 The Regular Representation and Its Decomposition#^ex-75-1|§75.1]].
>
> *Source: not from lecture*

^ex-71-1

## Permutation Representations and Pairs of Points

*Source: Problem Set 12, Problem 12.1 (submitted). In the submitted proofs, “part (1)” is Corollary [[§66 Invariant Vectors#^cor-66-15|§66.15]](1) over $\mathbb{C}$, “part (2)” is Proposition [[§71 The Character Table#^prop-71-13|§71.13]], and (12.1.1)–(12.1.5) are the numbered equations of the submission.*

Problem Set 12 counts the homomorphisms from a permutation representation to itself by the orbits on pairs of points, and uses the count to recognize simple representations: a permutation representation splits off the trivial representation, and the rest is simple when the group moves any pair of distinct points to any other. Throughout, the field is $\mathbb{C}$, $G$ is a finite group acting on a finite set $X$, and $\mathbb{C}X$ is the permutation representation (Definition [[§61 Representations and Subrepresentations#^def-61-2|§61.2]]), with basis $\{e_x : x \in X\}$ and $g \cdot e_x = e_{gx}$.

> [!definition] Definition §71.3: The Diagonal Action on Pairs
> Let a group $G$ act on a set $X$. The **diagonal action** of $G$ on $X \times X$ is
>
> $$
> g \cdot (y, x) = (gy, gx).
> $$
>
> It is an action: $e \cdot (y, x) = (y, x)$ and $g \cdot (h \cdot (y, x)) = (g(hy), g(hx)) = ((gh)y, (gh)x) = (gh) \cdot (y, x)$.
>
> *Source: PS 12.1(2)*

^def-71-3

> [!theorem] Proposition §71.13: $\dim\operatorname{Hom}_G(\mathbb{C}X, \mathbb{C}X)$ Counts the Orbits on Pairs
> Let $G$ be a finite group acting on a finite set $X$. Then $\dim\operatorname{Hom}_G(\mathbb{C}X, \mathbb{C}X)$ is the number of orbits of $G$ on $X \times X$ for the diagonal action (Definition [[§71 The Character Table#^def-71-3|§71.3]]).
>
> *Source: PS 12.1(2)*

^prop-71-13

> [!proof]+ Proof
> *Idea:* a linear map $\mathbb{C}X \to \mathbb{C}X$ is its matrix, a vector of $\mathbb{C}(X \times X)$, and $G$ acts on matrix entries by moving both indices; then count invariant vectors by orbits.
>
> *(As submitted.)* **Homomorphisms as invariant vectors.** Write $\rho$ for the representation $\mathbb{C} X$. By Worksheet 16 (WS 16.1), $\operatorname{Hom}(\mathbb{C} X, \mathbb{C} X)$ is a representation of $G$ under
>
> $$
> g \ast \alpha = \rho(g) \circ \alpha \circ \rho(g^{-1}) ,
> $$
>
> and its invariant vectors are exactly the homomorphisms of $G$-representations:
>
> $$
> \operatorname{Hom}_G(\mathbb{C} X, \mathbb{C} X) = \operatorname{Hom}(\mathbb{C} X, \mathbb{C} X)^G . \tag{12.1.2}
> $$
>
> **The permutation representation of $X \times X$.** $G$ acts on the finite set $X \times X$ diagonally, $g \cdot (y, x) = (gy, gx)$: indeed $e \cdot (y, x) = (y, x)$ and $g \cdot (h \cdot (y, x)) = (g(hy), g(hx)) = ((gh)y, (gh)x) = (gh) \cdot (y, x)$. Let $\mathbb{C}(X \times X)$ be the corresponding permutation representation, with basis $\{e_{(y,x)} : (y, x) \in X \times X\}$ and
>
> $$
> g \cdot e_{(y,x)} = e_{(gy,\, gx)} .
> $$
>
> Its invariant vectors $\mathbb{C}(X \times X)^G$ are the $w \in \mathbb{C}(X \times X)$ with $g \cdot w = w$ for all $g \in G$. By part (1) applied to the finite $G$-set $X \times X$,
>
> $$
> \dim \mathbb{C}(X \times X)^G = \#\{\text{orbits of } G \text{ on } X \times X\} . \tag{12.1.3}
> $$
>
> **Matrices as vectors.** A linear map $\alpha \colon \mathbb{C} X \to \mathbb{C} X$ is determined by its matrix, the numbers $A_{y,x}$ for $(y,x) \in X \times X$ defined by
>
> $$
> \alpha(e_x) = \sum_{y \in X} A_{y,x}\, e_y \qquad (x \in X) .
> $$
>
> Define
>
> $$
> \Psi \colon \operatorname{Hom}(\mathbb{C} X, \mathbb{C} X) \to \mathbb{C}(X \times X) , \qquad \Psi(\alpha) = \sum_{(y,x) \in X \times X} A_{y,x}\, e_{(y,x)} .
> $$
>
> $\Psi$ is linear, since the matrix of $\alpha + \beta$ is the sum of the matrices and the matrix of $\lambda\alpha$ is $\lambda$ times the matrix of $\alpha$. $\Psi$ is bijective: given any $\sum_{(y,x)} b_{(y,x)}\, e_{(y,x)} \in \mathbb{C}(X \times X)$, there is exactly one linear map $\alpha$ with $\alpha(e_x) = \sum_y b_{(y,x)}\, e_y$ for all $x$, since a linear map may be prescribed arbitrarily on a basis, and $\Psi(\alpha) = \sum b_{(y,x)}\, e_{(y,x)}$. So $\Psi$ is a linear isomorphism.
>
> **$\Psi$ commutes with $G$.** Let $g \in G$, $\alpha \in \operatorname{Hom}(\mathbb{C} X, \mathbb{C} X)$ with matrix $(A_{y,x})$, and $x \in X$. Since $\rho(g^{-1}) e_x = e_{g^{-1}x}$, $\rho(g) e_y = e_{gy}$, and $\rho(g)$ is linear, substituting $y' = gy$,
>
> $$
> (g \ast \alpha)(e_x) = \rho(g)\, \alpha\big(e_{g^{-1}x}\big) = \rho(g) \sum_{y \in X} A_{y,\, g^{-1}x}\, e_y = \sum_{y \in X} A_{y,\, g^{-1}x}\, e_{gy} = \sum_{y' \in X} A_{g^{-1}y',\, g^{-1}x}\, e_{y'} .
> $$
>
> So the matrix of $g \ast \alpha$ has $(y, x)$ entry $A_{g^{-1}y,\, g^{-1}x}$, and
>
> $$
> \Psi(g \ast \alpha) = \sum_{(y,x) \in X \times X} A_{g^{-1}y,\, g^{-1}x}\, e_{(y,x)} .
> $$
>
> On the other hand, substituting $(y, x) = (gy_0, gx_0)$, i.e. $(y_0, x_0) = (g^{-1}y, g^{-1}x)$, which is a bijection of $X \times X$,
>
> $$
> g \cdot \Psi(\alpha) = \sum_{(y_0, x_0) \in X \times X} A_{y_0, x_0}\, e_{(gy_0,\, gx_0)} = \sum_{(y,x) \in X \times X} A_{g^{-1}y,\, g^{-1}x}\, e_{(y,x)} .
> $$
>
> Hence $\Psi(g \ast \alpha) = g \cdot \Psi(\alpha)$ for all $g \in G$ and all $\alpha$.
>
> **Invariant vectors correspond.** If $\alpha \in \operatorname{Hom}(\mathbb{C} X, \mathbb{C} X)^G$, then for all $g \in G$, $g \cdot \Psi(\alpha) = \Psi(g \ast \alpha) = \Psi(\alpha)$, so $\Psi(\alpha) \in \mathbb{C}(X \times X)^G$. The inverse $\Psi^{-1}$ also commutes with $G$: for $w \in \mathbb{C}(X \times X)$, writing $\alpha = \Psi^{-1}(w)$,
>
> $$
> \Psi^{-1}(g \cdot w) = \Psi^{-1}\big(g \cdot \Psi(\alpha)\big) = \Psi^{-1}\big(\Psi(g \ast \alpha)\big) = g \ast \alpha = g \ast \Psi^{-1}(w) ,
> $$
>
> so by the same argument $\Psi^{-1}$ maps $\mathbb{C}(X \times X)^G$ into $\operatorname{Hom}(\mathbb{C} X, \mathbb{C} X)^G$. Hence $\Psi$ restricts to a linear isomorphism
>
> $$
> \operatorname{Hom}(\mathbb{C} X, \mathbb{C} X)^G \cong \mathbb{C}(X \times X)^G .
> $$
>
> **Conclusion.** By (12.1.2), this isomorphism, and (12.1.3),
>
> $$
> \dim \operatorname{Hom}_G(\mathbb{C} X, \mathbb{C} X) = \dim \operatorname{Hom}(\mathbb{C} X, \mathbb{C} X)^G = \dim \mathbb{C}(X \times X)^G = \#\{\text{orbits of } G \text{ on } X \times X\} .
> $$

^pf-71-13

> [!definition] Definition §71.4: The Sum-Zero Subrepresentation $V_X$
> Let a group $G$ act on a finite set $X$. In the permutation representation $\mathbb{C}X$,
>
> $$
> V_X = \Big\{\sum_{x \in X} a_xe_x : \sum_{x \in X} a_x = 0\Big\}.
> $$
>
> *Source: PS 12.1*

^def-71-4

> [!theorem] Lemma §71.14: $\mathbb{C}X$ Is the Trivial Line Plus $V_X$
> Let a group $G$ act on a finite nonempty set $X$, and let $u = \sum_{x \in X} e_x$. Then $\mathbb{C}u$ and $V_X$ (Definition [[§71 The Character Table#^def-71-4|§71.4]]) are subrepresentations of $\mathbb{C}X$, $G$ acts trivially on $\mathbb{C}u$, $\dim V_X = |X| - 1$, and
>
> $$
> \mathbb{C}X = \mathbb{C}u \oplus V_X.
> $$
>
> *Source: PS 12.1 (stated) · proof not from lecture*

^lem-71-14

> [!proof]+ Proof
> $g \cdot u = \sum_x e_{gx} = u$, since $x \mapsto gx$ is a bijection of $X$; so $\mathbb{C}u$ is a subrepresentation with trivial action. $V_X$ is the kernel of the linear map $s: \mathbb{C}X \to \mathbb{C}$, $s(\sum_x a_xe_x) = \sum_x a_x$, which is onto ($s(e_x) = 1$), so $V_X$ is a subspace of dimension $|X| - 1$. And $s(g \cdot v) = s(v)$, because $g$ only permutes the coefficients of $v$; so $V_X$ is $G$-stable. Finally $s(cu) = c|X|$ is $0$ only for $c = 0$, so $\mathbb{C}u \cap V_X = \{0\}$, and the dimensions $1 + (|X| - 1) = \dim\mathbb{C}X$ add up: $\mathbb{C}X = \mathbb{C}u \oplus V_X$.

^pf-71-14

> [!theorem] Proposition §71.15: One Orbit on Points and on Pairs of Distinct Points Makes $V_X$ Simple
> Let $G$ be a finite group acting on a finite set $X$, and let $X_2 = \{(x_1, x_2) \in X \times X : x_1 \neq x_2\}$. If $G$ has a single orbit on $X$ and a single orbit on $X_2$ (for the diagonal action), then $V_X$ (Definition [[§71 The Character Table#^def-71-4|§71.4]]) is a simple representation of $G$ over $\mathbb{C}$.
>
> *Source: PS 12.1(3)*

^prop-71-15

> [!proof]+ Proof
> *Idea:* two orbits on $X \times X$ give $\dim\operatorname{Hom}_G(\mathbb{C}X, \mathbb{C}X) = 2$; the trivial line takes $1$ of it, so $\dim\operatorname{Hom}_G(V_X, V_X) = 1$.
>
> *(As submitted.)* We prove that if $G$ has a single orbit on both $X$ and $X_2$, then $V_X$ is simple, and give a counterexample to the converse.
>
> **The decomposition $\mathbb{C} X = \mathbf 1 \oplus V_X$.** Let $u = \sum_{x \in X} e_x$ and $\mathbf 1 = \mathbb{C} u$. Since $g \cdot u = \sum_x e_{gx} = u$, $\mathbf 1$ is a subrepresentation on which $G$ acts trivially. The coefficients of $cu$ sum to $c|X|$, so $\mathbf 1 \cap V_X = 0$; as $\dim V_X = |X| - 1$, $\mathbb{C} X = \mathbf 1 \oplus V_X$.
>
> **Counting orbits on $X \times X$.** Assume that $G$ has a single orbit on $X$ and a single orbit on $X_2$. Let $\Delta = \{(x, x) : x \in X\}$. Then $X \times X = \Delta \sqcup X_2$, and both pieces are preserved by $G$, since $gx_1 = gx_2$ if and only if $x_1 = x_2$; so each orbit on $X \times X$ is an orbit on $\Delta$ or on $X_2$. The bijection $X \to \Delta$, $x \mapsto (x, x)$, satisfies $g \cdot (x, x) = (gx, gx)$, so it maps the orbit $G \cdot x$ onto the orbit $G \cdot (x, x)$; hence $G$ has as many orbits on $\Delta$ as on $X$, namely one. So $G$ has $1 + 1 = 2$ orbits on $X \times X$, and by part (2),
>
> $$
> \dim \operatorname{Hom}_G(\mathbb{C} X, \mathbb{C} X) = 2 . \tag{12.1.4}
> $$
>
> **The four blocks.** With respect to $\mathbb{C} X = \mathbf 1 \oplus V_X$, every linear map $\alpha \colon \mathbb{C} X \to \mathbb{C} X$ is a block matrix
>
> $$
> \alpha = \begin{pmatrix} \alpha_{11} & \alpha_{12} \\ \alpha_{21} & \alpha_{22} \end{pmatrix}
> $$
>
> with $\alpha_{11} \colon \mathbf 1 \to \mathbf 1$, $\alpha_{12} \colon V_X \to \mathbf 1$, $\alpha_{21} \colon \mathbf 1 \to V_X$, $\alpha_{22} \colon V_X \to V_X$; and since $G$ preserves both summands, $\alpha$ commutes with every $\rho(g)$ if and only if each block does. Hence
>
> $$
> \begin{aligned}
> \dim \operatorname{Hom}_G(\mathbb{C} X, \mathbb{C} X) &= \dim \operatorname{Hom}_G(\mathbf 1, \mathbf 1) + \dim \operatorname{Hom}_G(V_X, \mathbf 1) \\
> &\quad + \dim \operatorname{Hom}_G(\mathbf 1, V_X) + \dim \operatorname{Hom}_G(V_X, V_X) .
> \end{aligned} \tag{12.1.5}
> $$
>
> **The first three blocks.** (i) $\mathbf 1$ is one-dimensional with trivial action, so every linear map $\mathbf 1 \to \mathbf 1$ is a scalar and commutes with $G$: $\dim \operatorname{Hom}_G(\mathbf 1, \mathbf 1) = 1$.
>
> (ii) A $G$-map $\alpha \colon \mathbf 1 \to V_X$ is determined by $v = \alpha(u)$, and $g v = \alpha(gu) = \alpha(u) = v$, so $v \in V_X^G$; conversely each $v \in V_X^G$ defines such a map. So $\operatorname{Hom}_G(\mathbf 1, V_X) \cong V_X^G$. Since $G$ preserves both summands of $\mathbb{C} X = \mathbf 1 \oplus V_X$, a vector $w = w_1 + w_2$ ($w_1 \in \mathbf 1$, $w_2 \in V_X$) is invariant if and only if $w_1$ and $w_2$ are, so $(\mathbb{C} X)^G = \mathbf 1 \oplus V_X^G$. By part (1), $\dim (\mathbb{C} X)^G = 1$, the number of orbits on $X$, and $\dim \mathbf 1 = 1$; hence $V_X^G = 0$ and $\dim \operatorname{Hom}_G(\mathbf 1, V_X) = 0$.
>
> (iii) By the dimension formula (Worksheet 16), and substituting $g \mapsto g^{-1}$, which permutes $G$,
>
> $$
> \begin{aligned}\dim \operatorname{Hom}_G(V_X, \mathbf 1) &= \frac{1}{|G|} \sum_{g \in G} \chi_{V_X}(g^{-1})\, \chi_{\mathbf 1}(g) = \frac{1}{|G|} \sum_{g \in G} \chi_{\mathbf 1}(g^{-1})\, \chi_{V_X}(g) \\
> &= \dim \operatorname{Hom}_G(\mathbf 1, V_X) = 0 .\end{aligned}
> $$
>
> **$V_X$ is simple.** By (12.1.4), (12.1.5) and (i)–(iii),
>
> $$
> 2 = 1 + 0 + 0 + \dim \operatorname{Hom}_G(V_X, V_X) , \qquad \text{so} \qquad \dim \operatorname{Hom}_G(V_X, V_X) = 1 .
> $$
>
> By the simplicity test (a finite-dimensional representation $V$ over $\mathbb{C}$ with $\dim \operatorname{Hom}_G(V, V) = 1$ is simple), $V_X$ is simple.

^pf-71-15

Such actions are called *doubly transitive* (the name is not from class). The problem set asks for “if and only if”; the submission proves “if” and shows that “only if” fails as printed.

> [!example] Example §71.2: $V_X$ Simple without a Single Orbit on $X$
> For the trivial group acting on $X = \{1, 2\}$, $V_X = \mathbb{C}(e_1 - e_2)$ is simple, but $G$ has two orbits on $X$.
>
> *Source: PS 12.1(3)*

^ex-71-2

> [!proof]+ Proof
> *(As submitted.)* **The converse fails.** Let $G = \{e\}$ be the trivial group and $X = \{1, 2\}$. Then $V_X = \{a e_1 + b e_2 : a + b = 0\} = \mathbb{C}(e_1 - e_2)$ is one-dimensional, so its only subspaces are $0$ and $V_X$, and $V_X$ is simple. But the orbits of $G$ on $X$ are $\{1\}$ and $\{2\}$, so $G$ does not have a single orbit on $X$. Hence $V_X$ can be simple without $G$ having a single orbit on both $X$ and $X_2$.

^pf-ex-71-2

For a transitive action the converse holds.

> [!theorem] Corollary §71.16: For a Transitive Action, $V_X$ Is Simple Exactly When the Pairs Form One Orbit
> Let $G$ be a finite group acting transitively on a finite set $X$, and let $X_2$ be as in Proposition [[§71 The Character Table#^prop-71-15|§71.15]]. Then $V_X$ is simple if and only if $G$ has a single orbit on $X_2$.
>
> *Source: not from lecture*

^cor-71-16

> [!proof]+ Proof
> \setlength{\emergencystretch}{2em}*Idea:* the same count as in Proposition [[§71 The Character Table#^prop-71-15|§71.15]], run backwards.
>
> “If” is Proposition [[§71 The Character Table#^prop-71-15|§71.15]]. Conversely, let $V_X$ be simple. Then $V_X \neq \{0\}$, so $|X| \geq 2$ and $X_2 \neq \varnothing$.
>
> *Step 1: $\dim\operatorname{Hom}_G(\mathbb{C}X, \mathbb{C}X) = 2$.* Write $\mathbb{C}X = \mathbb{C}u \oplus V_X$ (Lemma [[§71 The Character Table#^lem-71-14|§71.14]]). $\dim\operatorname{Hom}_G$ is additive in each variable (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-5|§70.5]]), so $\dim\operatorname{Hom}_G(\mathbb{C}X, \mathbb{C}X)$ is the sum of the four numbers $\dim\operatorname{Hom}_G(A, B)$ with $A, B \in \{\mathbb{C}u, V_X\}$:
>
> 1. $\dim\operatorname{Hom}_G(\mathbb{C}u, \mathbb{C}u) = 1$: $G$ acts trivially on the line $\mathbb{C}u$, so every linear map $\mathbb{C}u \to \mathbb{C}u$ commutes with $G$.
> 2. $\dim\operatorname{Hom}_G(\mathbb{C}u, V_X) = 0$: a homomorphism $\alpha: \mathbb{C}u \to V_X$ is determined by $v = \alpha(u)$, and $gv = \alpha(gu) = \alpha(u) = v$, so $v \in V_X^G$. $G$ preserves both summands of $\mathbb{C}X = \mathbb{C}u \oplus V_X$, so $w_1 + w_2$ ($w_1 \in \mathbb{C}u$, $w_2 \in V_X$) is invariant exactly when $w_1$ and $w_2$ are, and $(\mathbb{C}X)^G = \mathbb{C}u \oplus V_X^G$; this has dimension $1$, the number of orbits on $X$ (Corollary [[§66 Invariant Vectors#^cor-66-15|§66.15]](1)). Hence $V_X^G = \{0\}$ and $\alpha = 0$.
> 3. $\dim\operatorname{Hom}_G(V_X, \mathbb{C}u) = 0$: by the dimension formula (Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]), $\dim\operatorname{Hom}_G(V_X, \mathbb{C}u) = \frac{1}{|G|}\sum_g \chi_{V_X}(g^{-1})$, and replacing $g$ by $g^{-1}$ turns this into $\frac{1}{|G|}\sum_g \chi_{V_X}(g) = \dim\operatorname{Hom}_G(\mathbb{C}u, V_X) = 0$, since the trivial character is $1$.
> 4. $\dim\operatorname{Hom}_G(V_X, V_X) = 1$: Schur's Lemma over $\mathbb{C}$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]]), as $V_X$ is simple.
>
> The sum is $1 + 0 + 0 + 1 = 2$.
>
> *Step 2: the orbits.* By Proposition [[§71 The Character Table#^prop-71-13|§71.13]], $G$ has exactly two orbits on $X \times X$. Now $X \times X = \{(x, x) : x \in X\} \sqcup X_2$, and both pieces are unions of orbits, since $gx_1 = gx_2$ if and only if $x_1 = x_2$. The diagonal $\{(x, x)\}$ is one orbit, because $G$ is transitive on $X$ and $g \cdot (x, x) = (gx, gx)$. So the nonempty set $X_2$ is the other orbit.

^pf-71-16

*Uses:* [[§71 The Character Table#^prop-71-15|§71.15]], [[§71 The Character Table#^lem-71-14|§71.14]], [[§70 Schur's Lemma and Multiplicities#^prop-70-5|§70.5]], [[§66 Invariant Vectors#^cor-66-15|§66.15]], [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]], [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]], [[§71 The Character Table#^prop-71-13|§71.13]]

> [!example] Example §71.3: Permutation Representations with Simple $V_X$, and One Without
> 1. *$S_n$ on $\{1, \ldots, n\}$, $n \geq 2$.* It is transitive, and transitive on $X_2$: for $(a, b), (c, d) \in X_2$ a permutation with $a \mapsto c$, $b \mapsto d$ exists. So $V_X = \{x \in \mathbb{C}^n : \sum x_i = 0\}$ is simple (Proposition [[§71 The Character Table#^prop-71-15|§71.15]]). For $n = 3$ this is the two-dimensional representation $U$ of $S_3$ (over $\mathbb{R}$: Example [[§65 Simple Representations#^ex-65-1|§65.1]]); for $n = 4$ it is the three-dimensional representation $V_2$ of $S_4$, with character $\chi_2$ (Theorem [[§73 The Character Table of S₄#^thm-73-9|§73.9]]).
> 2. *$A_4$ on $\{1, 2, 3, 4\}$.* Given $(a, b), (c, d) \in X_2$, choose $g \in A_4$ with $ga = c$ ($A_4$ is transitive, since it contains $(1\,2)(3\,4)$, $(1\,3)(2\,4)$, $(1\,4)(2\,3)$). The elements of $A_4$ fixing $c$ are the identity and the two $3$-cycles on the other three points, which move $gb \neq c$ to any of those points, in particular to $d$. So $V_X$ is simple: this is the three-dimensional simple representation of PS 11.2(3) (Proposition [[§74 The Groups Q₈ and A₄#^prop-74-10|§74.10]]).
> 3. *$\mathbb{Z}/3\mathbb{Z}$ on itself by addition.* It is transitive, but $X_2$ has the two orbits $\{(x, x + 1)\}$ and $\{(x, x + 2)\}$, of three pairs each. So $V_X$ is not simple (Corollary [[§71 The Character Table#^cor-71-16|§71.16]]); indeed it is the sum of the two lines on which $1$ acts by $e^{2\pi i/3}$ and by $e^{4\pi i/3}$ (Theorem [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]]).
>
> *Source: not from lecture*

^ex-71-3
