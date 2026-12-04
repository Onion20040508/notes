---
type: section
subject: "[[Group Theory]]"
chapter: 13
section: 78
tags: [group-theory, math493]
---
← [[§77 Characters Separate Conjugacy Classes]] · ↑ [[· 13 The Regular Representation]] · [[§79 Consequences of the Peter–Weyl Theorem]] →

*Source: Lecture (Fri Dec 4), from the board page, the transcript and the computer slides shown in class. The slides contained typos that the lecture did not resolve; the group matrix of $S_3$ and its factorization were recomputed for these notes and checked by computer.*

As in [[§76 The Peter–Weyl Theorem|§76]], the field is $\mathbb{C}$, $G$ is a finite group, and $S_1, \ldots, S_r$ are its simple representations, each isomorphism class listed once. The lecture first gave the class's solution of the last problem of Worksheet 19 ($\phi_{\mathbb{C}G}$ is injective) by writing out every entry of the matrix of $\phi_{\mathbb{C}G}(x)$. The determinant of that matrix, with the coefficients of $x$ treated as variables, is the group determinant of Frobenius, and its factorization is where representations were first found.

> [!remark] Remark: Recap: Extending a Representation Linearly
> A representation is a homomorphism $\rho_V: G \to GL(V)$ (Definition [[§61 Representations and Subrepresentations#^def-61-1|§61.1]]), and $GL(V) \subseteq \operatorname{Hom}(V, V)$, which in a basis is the space of $(\dim V) \times (\dim V)$ matrices. The map $\phi_V: \mathbb{C}G \to \operatorname{Hom}(V, V)$, $\sum_g a_ge_g \mapsto \sum_g a_g\rho_V(g)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]]), extends $\rho_V$ linearly: a linear combination of group elements goes to the same linear combination of matrices. For a general $V$ it can have a kernel. For the three-dimensional permutation representation of $S_3$ it is a linear map from a $6$-dimensional space to a $9$-dimensional one, and it is not injective (Example [[§76 The Peter–Weyl Theorem#^ex-76-2|§76.2]]). WS 19.6 says that what acts by $0$ on every simple representation acts by $0$ on every representation, and that only $0$ acts by $0$ on $\mathbb{C}G$ (Proposition [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]]).
>
> *Source: lecture 12/4*

^rem-78-1

> [!remark] Remark: $\mathbb{C}G$ versus Functions on $G$
> For finite $G$, an element $\sum_g a_ge_g$ of $\mathbb{C}G$ carries the same data as the function $G \to \mathbb{C}$, $g \mapsto a_g$, an element of $\mathbb{C}^G$ (Definition [[§77 Characters Separate Conjugacy Classes#^def-77-1|§77.1]]; as representations, $\mathbb{C}^G \cong \mathbb{C}G$ by Lemma [[§77 Characters Separate Conjugacy Classes#^lem-77-2|§77.2]]). For infinite $G$ the two differ: $\mathbb{C}G$ consists of the *finite* sums $\sum_g a_ge_g$, while $\mathbb{C}^G$ consists of all functions $G \to \mathbb{C}$. An infinite group usually carries more structure, such as a topology or the structure of a Lie group, and one then works with continuous or smooth functions on it. The notation $\mathbb{C}G$ keeps this distinction in view.
>
> *Source: lecture 12/4*

^rem-78-2

## The Matrix Entries of the Regular Representation

> [!theorem] Proposition §78.1: The Matrix Entries of $\phi_{\mathbb{C}G}(x)$
> Let $G$ be a finite group. Index the rows and columns of matrices of linear maps $\mathbb{C}G \to \mathbb{C}G$ by $G$, using the basis $\{e_g : g \in G\}$ (Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]]). Let $h \in G$ and $x = \sum_{h \in G} a_he_h \in \mathbb{C}G$.
>
> 1. The entry of $\rho_{\mathbb{C}G}(h)$ in row $g_1$ and column $g_2$ is
>
> $$
> \big[\rho_{\mathbb{C}G}(h)\big]_{g_1, g_2} = \begin{cases} 1 & \text{if } g_1g_2^{-1} = h, \\ 0 & \text{otherwise.} \end{cases}
> $$
>
> 2. The entry of $\phi_{\mathbb{C}G}(x) = \sum_h a_h\,\rho_{\mathbb{C}G}(h)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]]) in row $g_1$ and column $g_2$ is $a_{g_1g_2^{-1}}$.
> 3. In every row and in every column of $\phi_{\mathbb{C}G}(x)$, each coefficient $a_h$ occurs exactly once.
> 4. The $|G|$ matrices $\rho_{\mathbb{C}G}(h)$, $h \in G$, are linearly independent: if $\sum_h a_h\,\rho_{\mathbb{C}G}(h) = 0$, then $a_h = 0$ for all $h$. Equivalently, $\phi_{\mathbb{C}G}$ is injective (WS 19.6(2), Lemma [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]]).
>
> *Source: lecture 12/4*

^prop-78-1

> [!proof]+ Proof
> *Idea:* the column of $\rho_{\mathbb{C}G}(h)$ for $g_2$ is the basis vector $e_{hg_2}$; so each position of the matrix is occupied by exactly one $h$.
>
> *(Lecture 12/4, the class's solution of the last problem of WS 19; (3) and the details written out.)* **(1)** The column of the matrix of a linear map indexed by $g_2$ lists the coordinates of the image of the basis vector $e_{g_2}$. In the regular representation $\rho_{\mathbb{C}G}(h)(e_{g_2}) = e_{hg_2}$ (Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]]). So the column $g_2$ of $\rho_{\mathbb{C}G}(h)$ has a single entry $1$, in row $g_1 = hg_2$, and $0$ elsewhere. Finally $g_1 = hg_2$ holds exactly when $g_1g_2^{-1} = h$ (multiply on the right by $g_2^{-1}$, respectively by $g_2$).
>
> **(2)** The entries of a linear combination of matrices are the same linear combination of the entries:
>
> $$
> \big[\phi_{\mathbb{C}G}(x)\big]_{g_1, g_2} = \sum_{h \in G} a_h\,\big[\rho_{\mathbb{C}G}(h)\big]_{g_1, g_2}.
> $$
>
> By (1), the term for $h$ is $a_h$ if $h = g_1g_2^{-1}$ and $0$ otherwise. Exactly one $h$, namely $h = g_1g_2^{-1}$, gives a nonzero term, so the sum is $a_{g_1g_2^{-1}}$.
>
> **(3)** Fix a row $g_1$. By (2), the entries of this row are $a_{g_1g_2^{-1}}$, $g_2 \in G$. The map $G \to G$, $g_2 \mapsto g_1g_2^{-1}$, is a bijection, with inverse $h \mapsto h^{-1}g_1$ (indeed $g_1(h^{-1}g_1)^{-1} = g_1g_1^{-1}h = h$, and $(g_1g_2^{-1})^{-1}g_1 = g_2g_1^{-1}g_1 = g_2$). So each $h$ occurs for exactly one $g_2$. For a column $g_2$, the map $g_1 \mapsto g_1g_2^{-1}$ is a bijection with inverse $h \mapsto hg_2$, and the same argument applies.
>
> **(4)** Suppose $\sum_h a_h\,\rho_{\mathbb{C}G}(h) = 0$, so every entry of this matrix is $0$. For $h \in G$, the entry in row $h$ and column $e$ is $a_{he^{-1}} = a_h$ by (2). Hence $a_h = 0$ for every $h$. The linear map $\phi_{\mathbb{C}G}$, $x \mapsto \sum_h a_h\,\rho_{\mathbb{C}G}(h)$, therefore has kernel $\{0\}$, so it is injective.

^pf-78-1

*Uses:* [[§73 The Character Table of S₄#^def-73-2|Def. §73.2]]

> [!remark] Remark: Two Proofs That $\phi_{\mathbb{C}G}$ Is Injective
> Lemma [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]] applies $\phi_{\mathbb{C}G}(x)$ to $e_e$; in matrices, it reads the single column $g_2 = e$ of the matrix above, whose entries are the coefficients $a_{g_1}$. The class's solution looks at all entries at once: every coefficient $a_h$ occurs in every row and every column exactly once. Part (4) of the proposition uses one column, as the lemma does; the full pattern of (3) is what the group determinant below is built from.

^rem-78-3

> [!example] Example §78.1: The Group Matrix of $S_3$
> Write $s_1 = (1\,2)$ and $s_2 = (2\,3)$, and list $S_3$ in the order
>
> $$
> e,\ s_1,\ s_2,\ s_1s_2 = (1\,2\,3),\ s_2s_1 = (1\,3\,2),\ s_1s_2s_1 = (1\,3).
> $$
>
> In $\mathbb{C}S_3$, $\rho(s_1)$ pairs the six basis vectors into three pairs and swaps each pair: $e_e \leftrightarrow e_{s_1}$, $e_{s_2} \leftrightarrow e_{s_1s_2}$, $e_{s_2s_1} \leftrightarrow e_{s_1s_2s_1}$; $\rho(s_2)$ pairs them differently. Since $\rho$ is a homomorphism, the matrices of the other four elements are products of these two (the slides computed them by computer). Name the coefficients $a$ (of $e$), $b_1, b_2, b_3$ (of the transpositions $s_1, s_2, s_1s_2s_1$) and $c_1, c_2$ (of the $3$-cycles $s_1s_2, s_2s_1$). By Proposition [[§78 Matrix Entries and Frobenius's Group Determinant#^prop-78-1|§78.1]](2), the matrix of $\phi_{\mathbb{C}S_3}(x)$ has the variable of $g_1g_2^{-1}$ in row $g_1$ and column $g_2$:
>
> $$
> \phi_{\mathbb{C}S_3}(x) = \begin{pmatrix}
> a & b_1 & b_2 & c_2 & c_1 & b_3 \\
> b_1 & a & c_1 & b_3 & b_2 & c_2 \\
> b_2 & c_2 & a & b_1 & b_3 & c_1 \\
> c_1 & b_3 & b_1 & a & c_2 & b_2 \\
> c_2 & b_2 & b_3 & c_1 & a & b_1 \\
> b_3 & c_1 & c_2 & b_2 & b_1 & a
> \end{pmatrix}.
> $$
>
> For instance, in row $s_1$ and column $s_2$ the entry belongs to $s_1s_2^{-1} = s_1s_2$, so it is $c_1$. The diagonal entries are all $a$, since $g_1g_1^{-1} = e$, and each variable occurs exactly once in every row and every column (Proposition [[§78 Matrix Entries and Frobenius's Group Determinant#^prop-78-1|§78.1]](3)). Reading the column $g_2$ as labelled by $g_2^{-1}$, this is the multiplication table of $S_3$ with each group element replaced by its variable.
>
> *Source: lecture 12/4 (computer slides)*

^ex-78-1

![[m493-78-1.svg]]

*(Not from lecture; figure added.)* The group matrix of $S_3$ as a coloured grid. The cell in row $g_1$, column $g_2$ carries the variable of $g_1g_2^{-1}$; the framed cells are the six $1$s of $\rho_{\mathbb{C}S_3}(s_1)$. The six permutation matrices $\rho_{\mathbb{C}S_3}(h)$ tile the grid, one variable each.

## Frobenius's Group Determinant

> [!definition] Definition §78.1: The Determinant Polynomial $\Phi_V$
> Let $G$ be a finite group and $V$ a complex representation of $G$ of finite dimension $n \geq 1$, with a basis $B$. Introduce one variable $a_g$ for each $g \in G$. The **determinant polynomial** of $V$ is
>
> $$
> \Phi_V = \det\Big(\sum_{g \in G} a_g\,[\rho_V(g)]_B\Big) \in \mathbb{C}[a_g : g \in G],
> $$
>
> the determinant of an $n \times n$ matrix whose entries are linear combinations of the variables. At a point $c = (c_g)_{g \in G}$ of $\mathbb{C}^G$, its value $\Phi_V(c)$ is $\det\phi_V(x)$ for $x = \sum_g c_ge_g$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]]). For $V = \mathbb{C}G$ with the basis $\{e_g\}$, $\Phi_{\mathbb{C}G}$ is called the **group determinant** of $G$; by Proposition [[§78 Matrix Entries and Frobenius's Group Determinant#^prop-78-1|§78.1]](2), it is the determinant of the $|G| \times |G|$ matrix with the variable $a_{g_1g_2^{-1}}$ in row $g_1$ and column $g_2$.
>
> *Source: lecture 12/4*

^def-78-1

> [!theorem] Lemma §78.2: Properties of $\Phi_V$
> Let $G$ be a finite group and $V$, $W$, $V_1, \ldots, V_m$ nonzero finite-dimensional complex representations of $G$.
>
> 1. $\Phi_V$ does not depend on the basis $B$, and $\Phi_V = \Phi_W$ when $V \cong W$.
> 2. $\Phi_V$ is a nonzero homogeneous polynomial of degree $\dim V$.
> 3. For the external direct sum $E = V_1 \oplus \cdots \oplus V_m$ (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]]), $\Phi_E = \Phi_{V_1}\Phi_{V_2}\cdots\Phi_{V_m}$.
>
> *Source: board 12/4; written out*

^lem-78-2

> [!proof]+ Proof
> *Idea:* compare values at every point of $\mathbb{C}^G$, where the polynomials become determinants of the maps $\phi_V(x)$, and use Lemma [[§76 The Peter–Weyl Theorem#^lem-76-3|§76.3]].
>
> *(Board 12/4: “each $S_i$ block contributes a factor of $\det\sum_g a_g\rho_{S_i}(g)$”, which “has degree $\dim S_i$ as a polynomial”; written out.)* Two standard facts are used. First, a polynomial in finitely many variables over $\mathbb{C}$ that vanishes at every point is the zero polynomial, because $\mathbb{C}$ is infinite; so two polynomials are equal as soon as they have the same value at every point $c \in \mathbb{C}^G$. Second, the determinant is a polynomial in the entries, so evaluating the entries at $c$ and then taking the determinant gives $\Phi_V(c) = \det\big[\phi_V(x_c)\big]_B$, where $x_c = \sum_g c_ge_g$. Fix $c$ and write $x = x_c$.
>
> **(1)** If $B'$ is another basis of $V$ and $P$ is the change-of-basis matrix, then $[A]_{B'} = P^{-1}[A]_BP$ for every linear map $A: V \to V$. So $\det[\phi_V(x)]_{B'} = \det(P^{-1})\det[\phi_V(x)]_B\det(P) = \det[\phi_V(x)]_B$: the two polynomials have the same value at every $c$, so they are equal. Now let $T: V \to W$ be an isomorphism of representations and give $W$ the basis $T(B)$. By Lemma [[§76 The Peter–Weyl Theorem#^lem-76-3|§76.3]](1), $\phi_W(x)\circ T = T \circ \phi_V(x)$. If $\phi_V(x)(b) = \sum_{b' \in B} M_{b'b}\,b'$, then
>
> $$
> \phi_W(x)\big(T(b)\big) = T\big(\phi_V(x)(b)\big) = \sum_{b' \in B} M_{b'b}\,T(b'),
> $$
>
> so $\phi_W(x)$ has the same matrix in the basis $T(B)$ as $\phi_V(x)$ in the basis $B$. The values of $\Phi_W$ and $\Phi_V$ agree at every $c$, and $\Phi_W = \Phi_V$.
>
> **(2)** Let $n = \dim V$ and $M = \sum_g a_g[\rho_V(g)]_B$. Each entry $M_{ij} = \sum_g [\rho_V(g)]_{ij}\,a_g$ is $0$ or homogeneous of degree $1$. By the permutation formula for the determinant (proof of Proposition [[§68 Homomorphisms Between Representations#^prop-68-1|§68.1]]),
>
> $$
> \Phi_V = \sum_{\sigma \in S_n}\operatorname{sgn}(\sigma)\prod_{i=1}^n M_{i\sigma(i)},
> $$
>
> and each product of $n$ entries is $0$ or homogeneous of degree $n$. So $\Phi_V$ is $0$ or homogeneous of degree $n$. It is not $0$: at the point with $c_e = 1$ and $c_g = 0$ for $g \neq e$, its value is $\det[\rho_V(e)]_B = \det\mathrm{Id} = 1$.
>
> **(3)** Give $E$ the basis made from bases of $V_1, \ldots, V_m$. By Lemma [[§76 The Peter–Weyl Theorem#^lem-76-3|§76.3]](2), the matrix of $\phi_E(x)$ is block diagonal with the blocks $[\phi_{V_1}(x)], \ldots, [\phi_{V_m}(x)]$. The determinant of a block diagonal matrix is the product of the determinants of the blocks. So $\Phi_E(c) = \Phi_{V_1}(c)\cdots\Phi_{V_m}(c)$ for every $c$, and $\Phi_E = \Phi_{V_1}\cdots\Phi_{V_m}$.

^pf-78-2

*Uses:* [[§76 The Peter–Weyl Theorem#^lem-76-3|§76.3]], [[§68 Homomorphisms Between Representations#^prop-68-1|§68.1]]

> [!remark]- Connections
> - Linear Algebra: the permutation formula for the determinant, [[§37 Determinants#^ladr-9-46|LADR 9.46]]; the determinant is multiplicative, [[§37 Determinants#^ladr-9-49|LADR 9.49]], and a similarity invariant, [[§37 Determinants#^ladr-9-52|LADR 9.52]].

> [!theorem] Theorem §78.3: Frobenius's Factorization of the Group Determinant
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. Then the group determinant (Definition [[§78 Matrix Entries and Frobenius's Group Determinant#^def-78-1|§78.1]]) factors as
>
> $$
> \Phi_{\mathbb{C}G} = \det\Big(\sum_{g \in G} a_g\,\rho_{\mathbb{C}G}(g)\Big) = \prod_{i=1}^r \Big(\det\sum_{g \in G} a_g\,\rho_{S_i}(g)\Big)^{\dim S_i} = \prod_{i=1}^r \Phi_{S_i}^{\,\dim S_i},
> $$
>
> and each factor $\Phi_{S_i}$ is a nonzero homogeneous polynomial of degree $\dim S_i$.
>
> *Source: lecture 12/4*

^thm-78-3

> [!proof]+ Proof
> *Idea:* in a basis adapted to $\mathbb{C}G \cong \bigoplus_i S_i^{\oplus\dim S_i}$, the matrix $\sum_g a_g\rho_{\mathbb{C}G}(g)$ is block diagonal, with $\dim S_i$ blocks $\sum_g a_g\rho_{S_i}(g)$ for each $i$.
>
> *(Lecture 12/4; written out with Lemma [[§78 Matrix Entries and Frobenius's Group Determinant#^lem-78-2|§78.2]].)* By WS 19.3 (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-3|§75.3]]), $\mathbb{C}G$ is isomorphic to the external direct sum $E = \bigoplus_{i=1}^r S_i^{\oplus\dim S_i}$, which has $\dim S_i$ summands equal to $S_i$ for each $i$. So
>
> $$
> \Phi_{\mathbb{C}G} = \Phi_E = \prod_{i=1}^r \underbrace{\Phi_{S_i}\cdots\Phi_{S_i}}_{\dim S_i} = \prod_{i=1}^r \Phi_{S_i}^{\,\dim S_i},
> $$
>
> by Lemma [[§78 Matrix Entries and Frobenius's Group Determinant#^lem-78-2|§78.2]](1) for the first equality and Lemma [[§78 Matrix Entries and Frobenius's Group Determinant#^lem-78-2|§78.2]](3) for the second. By Lemma [[§78 Matrix Entries and Frobenius's Group Determinant#^lem-78-2|§78.2]](2), $\Phi_{S_i}$ is nonzero and homogeneous of degree $\dim S_i$.

^pf-78-3

*Uses:* [[§78 Matrix Entries and Frobenius's Group Determinant#^lem-78-2|§78.2]], [[§75 The Regular Representation and Its Decomposition#^prop-75-3|§75.3]]

The degrees match: the left side has degree $|G|$, the right side $\sum_i \dim S_i \cdot \dim S_i$, and these are equal by Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-4|§75.4]].

![[m493-78-2.svg]]

*(Not from lecture; figure added.)* Frobenius's factorization for $S_3$. The change of basis $\mathbb{C}S_3 \cong \mathrm{triv} \oplus \mathrm{sign} \oplus U \oplus U$ is the same for all $g$, so it block-diagonalizes every linear combination $\sum_g a_g\rho_{\mathbb{C}S_3}(g)$ at once; the determinant splits into the determinants of the blocks, and the block of $U$ occurs $\dim U = 2$ times.

> [!remark] Remark: History: Where Representations Were First Found
> Representations first appeared in this form. In the nineteenth century, Frobenius took the square matrix whose entries are the multiplication table of a finite group, with each group element replaced by a variable, and took its determinant. A random polynomial of degree $|G|$ in $|G|$ variables has no reason to factor, but the group determinant factors as $\Phi_1^{d_1}\cdots\Phi_r^{d_r}$ with $\deg\Phi_i = d_i$. Frobenius did not have representations; the numbers $d_i$ are what are now called the dimensions of the simple representations. Frobenius also proved that the factors $\Phi_i$ are irreducible polynomials; that is not proved in these notes.
>
> *(Not from class.)* The question came from Dedekind, who had computed and factored group determinants of small groups and proposed the problem to Frobenius in 1896; Frobenius's papers of that year introduced characters to solve it.
>
> *Source: lecture 12/4; last paragraph not from class*

^rem-78-4

> [!example] Example §78.2: The Group Determinant of $S_3$
> For the matrix of Example [[§78 Matrix Entries and Frobenius's Group Determinant#^ex-78-1|§78.1]],
>
> $$
> \det\phi_{\mathbb{C}S_3}(x) = (a + b_1 + b_2 + b_3 + c_1 + c_2)\,(a - b_1 - b_2 - b_3 + c_1 + c_2)\,Q^2,
> $$
>
> $$
> Q = \big(a^2 + c_1^2 + c_2^2 - ac_1 - ac_2 - c_1c_2\big) - \big(b_1^2 + b_2^2 + b_3^2 - b_1b_2 - b_1b_3 - b_2b_3\big).
> $$
>
> This is linear times linear times a quadratic squared, of total degree $1 + 1 + 2 \cdot 2 = 6$, as Theorem [[§78 Matrix Entries and Frobenius's Group Determinant#^thm-78-3|§78.3]] predicts for the simple representations trivial, sign and $U$ of dimensions $1$, $1$, $2$ (Example [[§75 The Regular Representation and Its Decomposition#^ex-75-3|§75.3]]).
>
> 1. *The trivial factor.* Every group element acts by $1$ on the trivial representation, so its $1 \times 1$ block is the sum of all the variables: $\Phi_{\mathrm{triv}} = a + b_1 + b_2 + b_3 + c_1 + c_2$.
> 2. *The sign factor.* The even permutations $e$, $s_1s_2$, $s_2s_1$ (variables $a$, $c_1$, $c_2$) act by $1$, the transpositions by $-1$: $\Phi_{\mathrm{sign}} = \sum_g \operatorname{sgn}(g)\,a_g = a - b_1 - b_2 - b_3 + c_1 + c_2$.
> 3. *The quadratic factor.* $Q = \Phi_U = \det\sum_g a_g\rho_U(g)$, computed for these notes in the basis $e_1 - e_2$, $e_2 - e_3$ of $U \subseteq \mathbb{C}\{1, 2, 3\}$. It occurs squared because $U$ occurs twice in $\mathbb{C}S_3$.
>
> *Transcription note.* The slide shown in class contained typos (a student pointed out diagonal entries other than $a$), so its sign factor did not come out in this form; the lecture did not resolve this. The matrix and the factorization above were recomputed from Proposition [[§78 Matrix Entries and Frobenius's Group Determinant#^prop-78-1|§78.1]] and checked by computer.
>
> *Source: lecture 12/4 (computer slides; recomputed)*

^ex-78-2

## Characters inside the Factors

> [!theorem] Proposition §78.4: The Character Is a Coefficient of $\Phi_V$
> Let $G$ be a finite group and $V$ a complex representation of $G$ of finite dimension $d \geq 1$, with character $\chi_V$ (Definition [[§67 Characters of Representations#^def-67-1|§67.1]]).
>
> 1. The determinant polynomial (Definition [[§78 Matrix Entries and Frobenius's Group Determinant#^def-78-1|§78.1]]) is
>
> $$
> \Phi_V = a_e^{\,d} + a_e^{\,d-1}\sum_{g \neq e}\chi_V(g)\,a_g + R,
> $$
>
> where every term of $R$ has degree at most $d - 2$ in $a_e$. So $\dim V$ and the character of $V$ can be read off from $\Phi_V$.
> 2. Let $g \neq e$. Setting $a_e = a$, $a_g = b$ and all other variables to $0$ turns $\Phi_V$ into $\det\big(a\,\mathrm{Id} + b\,\rho_V(g)\big)$. Putting further $b = 1$ and $a = -\lambda$ gives the characteristic polynomial of $\rho_V(g)$:
>
> $$
> \det\big(\rho_V(g) - \lambda\,\mathrm{Id}\big) = (-1)^d\big(\lambda^d - \chi_V(g)\,\lambda^{d-1} + (\text{terms of degree} \leq d - 2 \text{ in } \lambda)\big).
> $$
>
> *Source: (2) lecture 12/4; (1) not from class*

^prop-78-4

> [!proof]+ Proof
> *Idea:* as for Proposition [[§68 Homomorphisms Between Representations#^prop-68-1|§68.1]]: in the permutation formula, only the product of the diagonal entries reaches degree $d - 1$ in $a_e$, and the sum of the diagonal entries is a trace.
>
> *((2) lecture 12/4, which used that the coefficient of $\lambda^{d-1}$ in a characteristic polynomial is $\pm$ the trace; (1) not from class.)* **(1)** Fix a basis of $V$. Since $\rho_V(e) = \mathrm{Id}$, the matrix in Definition [[§78 Matrix Entries and Frobenius's Group Determinant#^def-78-1|§78.1]] is $a_e\mathrm{Id} + M$ with $M = \sum_{g \neq e}a_g[\rho_V(g)]$, whose entries do not involve $a_e$. Its diagonal entries are $a_e + M_{ii}$, its off-diagonal entries $M_{ij}$ ($i \neq j$). In the permutation formula
>
> $$
> \Phi_V = \sum_{\sigma \in S_d}\operatorname{sgn}(\sigma)\prod_{i=1}^d (a_e\mathrm{Id} + M)_{i\sigma(i)},
> $$
>
> a permutation $\sigma \neq e$ moves at least two indices (proof of Proposition [[§68 Homomorphisms Between Representations#^prop-68-1|§68.1]]), so its product contains at most $d - 2$ diagonal entries, the only entries that involve $a_e$, each of degree $1$ in $a_e$; its term has degree at most $d - 2$ in $a_e$. The term of $\sigma = e$ is
>
> $$
> \prod_{i=1}^d (a_e + M_{ii}) = a_e^{\,d} + a_e^{\,d-1}\sum_{i=1}^d M_{ii} + (\text{terms of degree} \leq d - 2 \text{ in } a_e).
> $$
>
> Finally $\sum_i M_{ii} = \sum_{g \neq e}a_g\sum_i[\rho_V(g)]_{ii} = \sum_{g \neq e}\chi_V(g)\,a_g$, because the trace of $\rho_V(g)$ is $\chi_V(g)$ (Definitions [[§66 Invariant Vectors#^def-66-2|§66.2]] and [[§67 Characters of Representations#^def-67-1|§67.1]]). The degree of $\Phi_V$ is $d = \dim V$ (Lemma [[§78 Matrix Entries and Frobenius's Group Determinant#^lem-78-2|§78.2]](2)), and $\chi_V(g)$ for $g \neq e$ is the coefficient of $a_e^{\,d-1}a_g$; also $\chi_V(e) = d$.
>
> **(2)** The substitution turns the matrix $\sum_h a_h[\rho_V(h)]$ into $a\,\mathrm{Id} + b\,[\rho_V(g)]$, so $\Phi_V$ becomes its determinant. In (1) the sum $\sum_{h \neq e}\chi_V(h)a_h$ becomes $\chi_V(g)\,b$, and the terms of $R$ become terms of degree at most $d - 2$ in $a$:
>
> $$
> \det\big(a\,\mathrm{Id} + b\,\rho_V(g)\big) = a^d + \chi_V(g)\,a^{d-1}b + (\text{terms of degree} \leq d - 2 \text{ in } a).
> $$
>
> With $b = 1$ and $a = -\lambda$ the left side is $\det(\rho_V(g) - \lambda\mathrm{Id})$, and the right side is $(-\lambda)^d + \chi_V(g)(-\lambda)^{d-1} + \cdots = (-1)^d\big(\lambda^d - \chi_V(g)\lambda^{d-1} + \cdots\big)$, since $(-1)^{d-1} = -(-1)^d$.

^pf-78-4

*Uses:* [[§68 Homomorphisms Between Representations#^prop-68-1|§68.1]], [[§78 Matrix Entries and Frobenius's Group Determinant#^def-78-1|Def. §78.1]], [[§66 Invariant Vectors#^def-66-2|Def. §66.2]], [[§67 Characters of Representations#^def-67-1|Def. §67.1]], [[§78 Matrix Entries and Frobenius's Group Determinant#^lem-78-2|§78.2]]

> [!remark]- Connections
> - Linear Algebra: the characteristic polynomial is $z^n - (\operatorname{tr}T)z^{n-1} + \cdots + (-1)^n\det T$, [[§37 Determinants#^ladr-9-65|LADR 9.65]].

> [!theorem] Corollary §78.5: The Factors of the Group Determinant Are Distinct
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. Then the polynomials $\Phi_{S_1}, \ldots, \Phi_{S_r}$ of Theorem [[§78 Matrix Entries and Frobenius's Group Determinant#^thm-78-3|§78.3]] are pairwise distinct.
>
> *Source: not from class*

^cor-78-5

> [!proof]+ Proof
> *(Not from class.)* Suppose $\Phi_{S_i} = \Phi_{S_j}$. Their degrees agree, so $\dim S_i = \dim S_j = d$ (Lemma [[§78 Matrix Entries and Frobenius's Group Determinant#^lem-78-2|§78.2]](2)), and the coefficients of $a_e^{\,d-1}a_g$ agree, so $\chi_{S_i}(g) = \chi_{S_j}(g)$ for $g \neq e$ (Proposition [[§78 Matrix Entries and Frobenius's Group Determinant#^prop-78-4|§78.4]](1)). Also $\chi_{S_i}(e) = d = \chi_{S_j}(e)$. So $S_i$ and $S_j$ have the same character, hence are isomorphic (Corollary [[§73 The Character Table of S₄#^cor-73-3|§73.3]]), and $i = j$ because each isomorphism class is listed once.

^pf-78-5

*Uses:* [[§78 Matrix Entries and Frobenius's Group Determinant#^lem-78-2|§78.2]], [[§78 Matrix Entries and Frobenius's Group Determinant#^prop-78-4|§78.4]], [[§73 The Character Table of S₄#^cor-73-3|§73.3]]

> [!example] Example §78.3: The Character Table of $S_3$ inside Its Group Determinant
> Read the factors of Example [[§78 Matrix Entries and Frobenius's Group Determinant#^ex-78-2|§78.2]] with Proposition [[§78 Matrix Entries and Frobenius's Group Determinant#^prop-78-4|§78.4]](1), where $a = a_e$.
>
> 1. $\Phi_{\mathrm{triv}}$ has degree $1$, and the coefficient of $a^0a_g$ is $1$ for every $g$: the trivial character.
> 2. $\Phi_{\mathrm{sign}}$ has degree $1$, and the coefficient of $a_g$ is $+1$ for $c_1$, $c_2$ and $-1$ for $b_1$, $b_2$, $b_3$: the sign character.
> 3. $Q = \Phi_U$ has degree $2$, and $Q = a^2 - ac_1 - ac_2 + (\text{terms without } a)$: the coefficient of $a\,c_j$ is $-1$ and that of $a\,b_j$ is $0$. So $\chi_U$ is $2$ at $e$, $-1$ on the $3$-cycles and $0$ on the transpositions.
>
> These are the three rows of the character table of $S_3$ (Example [[§70 Schur's Lemma and Multiplicities#^ex-70-1|§70.1]]). The exponent of each factor in the group determinant is its degree, $\dim S$, as Theorem [[§78 Matrix Entries and Frobenius's Group Determinant#^thm-78-3|§78.3]] says. So the group determinant of $S_3$ contains the whole character table.
>
> *Source: not from class*

^ex-78-3

> [!remark] Remark: Why This Coefficient?
> The characteristic polynomial of $\rho_V(g)$ has, after the leading term, two natural coefficients to look at. The constant term is $\det\rho_V(g)$; since $\rho_V(g)$ has finite order, its eigenvalues are roots of unity, and so is their product $\det\rho_V(g)$, which carries little information here. The coefficient of $\lambda^{d-1}$ is, up to sign, the trace, that is, the character. Why Frobenius, starting from a determinant, would single out this coefficient was posed in the lecture as an open question.
>
> *Source: lecture 12/4*

^rem-78-5

> [!remark] Remark: Looking Ahead: Worksheet 20
> Worksheet 20, the last worksheet ([[§79 Consequences of the Peter–Weyl Theorem|§79]]), derives consequences of the Peter–Weyl theorem (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-6|§76.6]]): the character table is square, that is, the number of simple representations up to isomorphism equals the number of conjugacy classes (proved in these notes from Problem 11.3 as Theorem [[§77 Characters Separate Conjugacy Classes#^thm-77-9|§77.9]]), and *column orthogonality* (Theorem [[§79 Consequences of the Peter–Weyl Theorem#^thm-79-4|§79.4]]), a sum over the simple representations, where row orthogonality (Proposition [[§71 The Character Table#^prop-71-5|§71.5]]) is a sum over the group. After that, the course plans to return to tensor products and to discuss matrix multiplication algorithms, which use tensors throughout and often representation theory. Induced representations will not be covered.
>
> *Source: lecture 12/4*

^rem-78-6
