---
type: section
subject: "[[Group Theory]]"
chapter: 12
section: 68
tags: [group-theory, math493]
---
← [[§67 Characters of Representations]] · ↑ [[· 12 Characters]] · [[§69 Dual Representations]] →

*Stage: characters — $\operatorname{Hom}(V, W)$ is a representation whose invariants are the homomorphisms of representations $\operatorname{Hom}_G(V, W)$. Its character gives $\dim\operatorname{Hom}_G(V, W)$ as the average of $\chi_V(g^{-1})\chi_W(g)$ over $G$.*

*Source: Lecture and Worksheet 16, *Actions on matrix spaces* (Lecture 30): WS 16.1, WS 16.2 and the worksheet's theorem. WS 16.3–16.5 (characters at $g^{-1}$ over $\mathbb{R}$ and $\mathbb{C}$) are in the last subsection of [[§67 Characters of Representations|§67]], with Problem 10.1 (Proposition [[§67 Characters of Representations#^prop-67-9|§67.9]]). Reference: Axler, *Linear Algebra Done Right* (matrices of linear maps, eigenvalues, trace).*

Theorem [[§66 Invariant Vectors#^thm-66-13|§66.13]] computes the dimension of the invariant vectors of any representation from its character. This section applies it to the representation $\operatorname{Hom}(V, W)$, whose invariant vectors are the homomorphisms of representations $V \to W$. The result is a formula for the number of independent homomorphisms between two representations in terms of their characters. Over $\mathbb{R}$ and $\mathbb{C}$ the formula simplifies, because there $\chi_V(g^{-1})$ is $\chi_V(g)$ or its complex conjugate.

## The Representation $\operatorname{Hom}(V, W)$

> [!definition] Definition §68.1: The Representation $\operatorname{Hom}(V, W)$
> Let $V$ and $W$ be vector spaces over the same field $k$, and let $\operatorname{Hom}(V, W)$ be the vector space of linear maps $\alpha: V \to W$. If $V$ and $W$ are representations of a group $G$, set, for $g \in G$ and $\alpha \in \operatorname{Hom}(V, W)$,
>
> $$
> g \ast \alpha = \rho_W(g) \circ \alpha \circ \rho_V(g^{-1}).
> $$
>
> *Source: WS 16 · Lecture 30*

^def-68-1

> [!theorem] Lemma §68.1: The Dimension of $\operatorname{Hom}(V, W)$
> If $V$ and $W$ are finite-dimensional vector spaces over $k$, then $\dim\operatorname{Hom}(V, W) = \dim V \cdot \dim W$.
>
> *Source: Lecture 30, board*

^lem-68-1

> [!proof]+ Proof
> *(Filled in.)* Choose bases $v_1, \ldots, v_n$ of $V$ and $w_1, \ldots, w_m$ of $W$. A linear map $\alpha: V \to W$ is determined by the images $\alpha(v_j) = \sum_i A_{ij}w_i$, and every $m \times n$ matrix $A$ arises from exactly one $\alpha$. The map $\alpha \mapsto A$ is linear, so it is an isomorphism from $\operatorname{Hom}(V, W)$ to the space of $m \times n$ matrices, which has the basis of matrices with a single entry $1$, of size $mn$.

^pf-68-1

For $n = \dim V$ and $m = \dim W$, the rule $g \ast \alpha = \rho_W(g) \circ \alpha \circ \rho_V(g^{-1})$ is the product of an $m \times m$ matrix, an $m \times n$ matrix and an $n \times n$ matrix *(Lecture 31, board)*.

**Transcription note.** Worksheet 16 prints $g \ast \alpha = \rho_V(g) \circ \alpha \circ \rho_W(g^{-1})$. For $\alpha: V \to W$ these maps cannot be composed unless $V = W$: $\rho_W(g^{-1})$ acts on $W$, but $\alpha$ is defined on $V$. With $V$ and $W$ exchanged, as in Definition [[§68 Homomorphisms Between Representations#^def-68-1|§68.1]], the composition makes sense, and the invariant maps are the $\alpha$ with $\alpha \circ \rho_V = \rho_W \circ \alpha$, as the worksheet says next and as the board of Lecture 30 has it. The exchange also affects WS 16.2 (Proposition [[§68 Homomorphisms Between Representations#^prop-68-5|§68.5]]) but not the worksheet's theorem (Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]). The handwritten notes of Lecture 30 write $\operatorname{Hom}_G(V, W) = \{\alpha: U \to V \mid \ldots\}$; $\alpha: V \to W$ is meant.

> [!definition] Definition §68.2: $\operatorname{Hom}_G(V, W)$
> Let $V$ and $W$ be representations of $G$. The set of homomorphisms of $G$-representations $V \to W$ (Definition [[§61 Representations and Subrepresentations#^def-61-4|§61.4]]), that is, of linear maps $\alpha: V \to W$ with
>
> $$
> \alpha\big(\rho_V(g)(v)\big) = \rho_W(g)\big(\alpha(v)\big) \qquad \text{for all } g \in G \text{ and } v \in V,
> $$
>
> is written $\operatorname{Hom}_G(V, W)$.
>
> *Source: WS 16 · Lecture 30, board*

^def-68-2

![[m493-68-1.svg]]

*(Lecture 30, board.)* The condition of Definition [[§68 Homomorphisms Between Representations#^def-68-2|§68.2]]: for every $g \in G$ the square commutes, that is, applying $g$ and then $\alpha$ gives the same as applying $\alpha$ and then $g$.

> [!theorem] Proposition §68.2: $\operatorname{Hom}(V, W)$ Is a Representation; Its Invariants
> Let $V$ and $W$ be representations of $G$.
>
> 1. The rule of Definition [[§68 Homomorphisms Between Representations#^def-68-1|§68.1]] is an action of $G$ on $\operatorname{Hom}(V, W)$ by linear maps. So $\operatorname{Hom}(V, W)$ is a representation of $G$.
> 2. Its invariant vectors are exactly the homomorphisms of $G$-representations: $\operatorname{Hom}(V, W)^G = \operatorname{Hom}_G(V, W)$.
>
> *Source: WS 16.1 · Lecture 30 (worksheet session) · Lecture 40 (review)*

^prop-68-2

> [!proof]+ Proof
> *Idea:* The action axioms hold because $\rho_V$ and $\rho_W$ are homomorphisms; and $g \ast \alpha = \alpha$ rearranges to $\rho_W(g) \circ \alpha = \alpha \circ \rho_V(g)$.
>
> **(1)** Since $\rho_V(e) = \mathrm{id}_V$ and $\rho_W(e) = \mathrm{id}_W$, $e \ast \alpha = \mathrm{id}_W \circ \alpha \circ \mathrm{id}_V = \alpha$. Since $\rho_V$ and $\rho_W$ are homomorphisms (Proposition [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]) and $(gh)^{-1} = h^{-1}g^{-1}$,
>
> $$
> (gh) \ast \alpha = \rho_W(g)\,\rho_W(h) \circ \alpha \circ \rho_V(h^{-1})\,\rho_V(g^{-1}) = g \ast (h \ast \alpha).
> $$
>
> Each map $\alpha \mapsto g \ast \alpha$ is linear, because composition is linear in the middle factor.
>
> **(2)** Since $\rho_V(g^{-1}) = \rho_V(g)^{-1}$, the equation $g \ast \alpha = \alpha$ reads $\rho_W(g) \circ \alpha \circ \rho_V(g)^{-1} = \alpha$. Composing on the right with $\rho_V(g)$, it is equivalent to $\rho_W(g) \circ \alpha = \alpha \circ \rho_V(g)$. This holds for all $g \in G$ exactly when $\alpha \in \operatorname{Hom}_G(V, W)$ (Definition [[§68 Homomorphisms Between Representations#^def-68-2|§68.2]]).

^pf-68-2

*Uses:* [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]], [[§68 Homomorphisms Between Representations#^def-68-2|Def. §68.2]]

*(Lecture 40, board.)* So for $\alpha \in \operatorname{Hom}(V, W)$ and $g \in G$, the following four conditions are equivalent:

1. $\alpha(gv) = g\,\alpha(v)$ for all $v \in V$;
2. $\alpha \circ \rho_V(g) = \rho_W(g) \circ \alpha$;
3. $\alpha = \rho_W(g) \circ \alpha \circ \rho_V(g)^{-1}$;
4. $g \ast \alpha = \alpha$, that is, $g$ fixes $\alpha$.

(1) is (2) evaluated at $v$; (2) and (3) differ by composing with $\rho_V(g)^{-1}$ on the right; (3) is (4) by Definition [[§68 Homomorphisms Between Representations#^def-68-1|§68.1]]. In words: moving a vector and then mapping it gives the same as mapping it and then moving it. Requiring this for every $g \in G$ gives $\operatorname{Hom}_G(V, W) = \operatorname{Hom}(V, W)^G$, part (2) of the proposition.

In particular $\operatorname{Hom}_G(V, W)$ is a subspace of $\operatorname{Hom}(V, W)$ (Lemma [[§66 Invariant Vectors#^lem-66-8|§66.8]]).

> [!theorem] Corollary §68.3: Maschke's Averaged Map Is an Average in $\operatorname{Hom}(V, W)$
> Let $G$ be a finite group, $k$ a field in which $|G| \neq 0$, $V$ and $W$ representations of $G$ over $k$, and $P: V \to W$ a linear map. The averaging operator (Definition [[§66 Invariant Vectors#^def-66-4|§66.4]]) of the representation $\operatorname{Hom}(V, W)$ sends $P$ to
>
> $$
> \pi = \frac{1}{|G|}\sum_{g \in G} \rho_W(g) \circ P \circ \rho_V(g^{-1}),
> $$
>
> the map of Averaging a Linear Map over $G$ (Lemma [[§62 Direct Sums and Maschke's Theorem#^lem-62-9|§62.9]], with $W$, $W'$ there written $V$, $W$ here). So that lemma is Proposition [[§66 Invariant Vectors#^prop-66-9|§66.9]] for the representation $\operatorname{Hom}(V, W)$: $\pi$ is a homomorphism of representations, and $\pi = P$ when $P$ already is one.
>
> *Source: not from lecture*

^cor-68-3

> [!proof]+ Proof
> By Definition [[§66 Invariant Vectors#^def-66-4|§66.4]] for the representation $\operatorname{Hom}(V, W)$ (Proposition [[§68 Homomorphisms Between Representations#^prop-68-2|§68.2]](1)), the average of $P$ is $\frac{1}{|G|}\sum_g g \ast P$, and $g \ast P = \rho_W(g) \circ P \circ \rho_V(g^{-1})$ (Definition [[§68 Homomorphisms Between Representations#^def-68-1|§68.1]]). Evaluated at $v \in V$ and with $h = g^{-1}$, which runs through $G$ as $g$ does,
>
> $$
> \pi(v) = \frac{1}{|G|}\sum_{g \in G} g\,P(g^{-1}v) = \frac{1}{|G|}\sum_{h \in G} h^{-1}P(hv),
> $$
>
> which is the formula of Lemma [[§62 Direct Sums and Maschke's Theorem#^lem-62-9|§62.9]]. By Proposition [[§66 Invariant Vectors#^prop-66-9|§66.9]], $\pi$ lies in $\operatorname{Hom}(V, W)^G$, and $\pi = P$ if $P \in \operatorname{Hom}(V, W)^G$; by Proposition [[§68 Homomorphisms Between Representations#^prop-68-2|§68.2]](2), $\operatorname{Hom}(V, W)^G = \operatorname{Hom}_G(V, W)$. In the proof of Maschke's theorem (Theorem [[§62 Direct Sums and Maschke's Theorem#^thm-62-10|§62.10]]), $\pi$ is the average of an idempotent $P$ in this sense.

^pf-68-3

*Uses:* [[§66 Invariant Vectors#^def-66-4|Def. §66.4]], [[§68 Homomorphisms Between Representations#^prop-68-2|§68.2]], [[§68 Homomorphisms Between Representations#^def-68-1|Def. §68.1]], [[§62 Direct Sums and Maschke's Theorem#^lem-62-9|§62.9]], [[§66 Invariant Vectors#^prop-66-9|§66.9]], [[§62 Direct Sums and Maschke's Theorem#^thm-62-10|§62.10]]

> [!remark] Remark: The Side of the Inverse
> In $g \ast \alpha = \rho_W(g) \circ \alpha \circ \rho_V(g^{-1})$ the factor without an inverse has to be the one on the left, for the rule to be a left action: in the computation of $(gh) \ast \alpha$ in the proof of Proposition [[§68 Homomorphisms Between Representations#^prop-68-2|§68.2]](1), the factors on the left appear in the order $\rho_W(g)\,\rho_W(h)$, and the inverses restore this order on the right. That the factor on the left belongs to $W$ and not to $V$ is a consequence of the convention of writing a function to the left of its argument, $\alpha(v)$: the map that is applied last is written first.
>
> More generally, if $G$ acts on $V$ and a second group $H$ acts on $W$, then $G \times H$ acts on $\operatorname{Hom}(V, W)$. This is Problem 10.3 of Problem Set 10; it is worked out in the last subsection of [[§70 Schur's Lemma and Multiplicities|§70]] (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-3|§70.3]]). The inverse on the side of $V$ is explained by the dual representation ([[§69 Dual Representations|§69]]).
>
> *Source: Lecture 31*

^rem-68-1

## The Character of $\operatorname{Hom}(V, W)$ and the Dimension Formula

> [!theorem] Lemma §68.4: The Trace of $X \mapsto RXS$
> Let $R$ be an $m \times m$ matrix and $S$ an $n \times n$ matrix over $k$, and let
>
> $$
> L(X) = RXS
> $$
>
> on the space of $m \times n$ matrices $X$ over $k$. Then $L$ is linear, and $\operatorname{Tr}(L) = \operatorname{Tr}(R)\operatorname{Tr}(S)$.
>
> *Source: WS 16.2, the computation · Lecture 30, board*

^lem-68-4

> [!proof]+ Proof
> *Idea:* With the entries of $X$ as coordinates, the matrix of $L$ has the entry $R_{i'i}S_{jj'}$ in row $(i', j')$ and column $(i, j)$; its diagonal entries $R_{ii}S_{jj}$ add up to a product of two sums.
>
> *(Following the worksheet's hint to name the matrices.)* $L$ is linear, because the matrix product is linear in the middle factor. The entries of $RXS$ are
>
> $$
> (RXS)_{i'j'} = \sum_{i=1}^m \sum_{j=1}^n R_{i'i}\,X_{ij}\,S_{jj'}.
> $$
>
> A basis of the $m \times n$ matrices is given by the matrix units $E_{ij}$, $1 \leq i \leq m$, $1 \leq j \leq n$ (the entry $1$ in position $(i, j)$ and $0$ elsewhere). Since $X = \sum_{i,j} X_{ij}E_{ij}$, the coordinates of $X$ in this basis are its $mn$ entries, written as a column $X_{11}, X_{12}, \ldots, X_{mn}$. In these coordinates the displayed formula says that the matrix of $L$, an $mn \times mn$ matrix, has the entry
>
> $$
> R_{i'i}\,S_{jj'} \qquad \text{in row (output) } (i', j') \text{ and column (input) } (i, j).
> $$
>
> A check by counting: $R$ has $m^2$ entries and $S$ has $n^2$, so there are $m^2n^2$ products $R_{i'i}S_{jj'}$; an $mn \times mn$ matrix has $m^2n^2$ entries, one place for each product. The diagonal entries of this matrix are those with $(i', j') = (i, j)$, namely $R_{ii}S_{jj}$. The trace of $L$ is their sum (Definition [[§66 Invariant Vectors#^def-66-2|§66.2]]):
>
> $$
> \operatorname{Tr}(L) = \sum_{i=1}^m \sum_{j=1}^n R_{ii}S_{jj} = \Big(\sum_{i=1}^m R_{ii}\Big)\Big(\sum_{j=1}^n S_{jj}\Big) = \operatorname{Tr}(R)\operatorname{Tr}(S).
> $$

^pf-68-4

*Uses:* [[§66 Invariant Vectors#^def-66-2|Def. §66.2]]

> [!example] Example §68.1: The Case $m = 2$ and $n = 3$
> The board's example:
>
> $$
> \begin{pmatrix} R_{11} & R_{12} \\ R_{21} & R_{22} \end{pmatrix} \begin{pmatrix} X_{11} & X_{12} & X_{13} \\ X_{21} & X_{22} & X_{23} \end{pmatrix} \begin{pmatrix} S_{11} & S_{12} & S_{13} \\ S_{21} & S_{22} & S_{23} \\ S_{31} & S_{32} & S_{33} \end{pmatrix}.
> $$
>
> With $X$ written as the column $(X_{11}, X_{12}, X_{13}, X_{21}, X_{22}, X_{23})$, the map $X \mapsto RXS$ is a $6 \times 6$ matrix. Its first row gives the entry $(RXS)_{11}$:
>
> $$
> (RXS)_{11} = R_{11}S_{11}X_{11} + R_{11}S_{21}X_{12} + R_{11}S_{31}X_{13} + R_{12}S_{11}X_{21} + R_{12}S_{21}X_{22} + R_{12}S_{31}X_{23}.
> $$
>
> The six diagonal entries are $R_{11}S_{11}$, $R_{11}S_{22}$, $R_{11}S_{33}$, $R_{22}S_{11}$, $R_{22}S_{22}$, $R_{22}S_{33}$, with sum $(R_{11} + R_{22})(S_{11} + S_{22} + S_{33})$.
>
> *Source: Lecture 30, board*

^ex-68-1

![[m493-68-2.svg]]

*(Not from lecture; figure added. The board wrote the first row.)* The whole $6 \times 6$ matrix of $X \mapsto RXS$ in Example [[§68 Homomorphisms Between Representations#^ex-68-1|§68.1]]. Columns are indexed by the entries of $X$ (inputs), rows by the entries of $RXS$ (outputs). The matrix consists of four $3 \times 3$ blocks $R_{i'i}\,S^T$, one for each entry of $R$. The diagonal entries (red) are the products $R_{ii}S_{jj}$.

> [!remark] Remark: Matrices of Compositions
> The bookkeeping in Lemma [[§68 Homomorphisms Between Representations#^lem-68-4|§68.4]] uses the convention that the matrix of a linear map has one row for each output coordinate and one column for each input coordinate. The rows and columns need not be numbered $1, 2, \ldots$: they can be indexed by any finite sets. For finite sets $I$, $J$, $K$ and linear maps $\mathbb{R}^I \xrightarrow{A} \mathbb{R}^J \xrightarrow{B} \mathbb{R}^K$ the composite has the entries
>
> $$
> (B \circ A)_{ki} = \sum_{j \in J} B_{kj}A_{ji} \qquad (k \in K,\ i \in I),
> $$
>
> a sum over the index in the middle. The entry formula for $RXS$ is this rule applied twice.
>
> So the entries of $X$ need not be arranged into a column: the coordinates of $X$ are indexed by the set of pairs $(i, j)$. The trace of a linear map $\mathbb{R}^I \to \mathbb{R}^I$ with matrix $A$ is $\sum_{i \in I} A_{ii}$, the sum over $i$ of the coefficient with which the $i$-th coordinate of the input enters the $i$-th coordinate of the output. It does not depend on the order in which the elements of $I$ are listed. In Example [[§68 Homomorphisms Between Representations#^ex-68-1|§68.1]] the entries are listed row by row only in order to write down a $6 \times 6$ matrix.
>
> *Source: Lecture 30*

^rem-68-2

> [!remark] Remark: The Summation Convention
> In the notation of physics the summation signs are omitted: an index that occurs twice in a product is summed over. The three formulas of this subsection become
>
> $$
> (B \circ A)_{ki} = B_{kj}A_{ji}, \qquad (RXS)_{i'j'} = R_{i'i}X_{ij}S_{jj'}, \qquad \operatorname{Tr}(X \mapsto RXS) = R_{ii}S_{jj}.
> $$
>
> The notation gives a check of index computations: every index that is summed occurs exactly twice, and the remaining indices are the same on both sides of an equation.
>
> *Source: Lecture 30*

^rem-68-3

> [!remark]- Connections
> - Relativity: the convention with upper and lower indices, where a summed index occurs once upstairs and once downstairs, is [[§B1.1 The Metric and Index Notation#^def-b1-1-2|Relativity Def. §B1.1.2]]. Here all indices are written downstairs.

> [!theorem] Proposition §68.5: The Character of $\operatorname{Hom}(V, W)$
> Let $V$ and $W$ be finite-dimensional representations of $G$ over $k$. Then for every $g \in G$
>
> $$
> \chi_{\operatorname{Hom}(V, W)}(g) = \operatorname{Tr}\rho_{\operatorname{Hom}(V, W)}(g) = \big(\operatorname{Tr}\rho_W(g)\big)\big(\operatorname{Tr}\rho_V(g^{-1})\big) = \chi_W(g)\,\chi_V(g^{-1}).
> $$
>
> *Source: WS 16.2 · Lecture 30, board · Lecture 40 (review)*

^prop-68-5

> [!proof]+ Proof
> *(With $V$ and $W$ exchanged; see the transcription note above.)* Choose a basis of $V$ and a basis of $W$, and let $n = \dim V$, $m = \dim W$. Then a linear map $\alpha: V \to W$ is an $m \times n$ matrix $X$, and composition of maps is the product of matrices (the remark *Matrices of Compositions*). So $g \ast \alpha = \rho_W(g) \circ \alpha \circ \rho_V(g^{-1})$ is the matrix $RXS$, with $R$ the matrix of $\rho_W(g)$ and $S$ the matrix of $\rho_V(g^{-1})$. By Lemma [[§68 Homomorphisms Between Representations#^lem-68-4|§68.4]], the trace of $\alpha \mapsto g \ast \alpha$ is $\operatorname{Tr}(R)\operatorname{Tr}(S) = \chi_W(g)\,\chi_V(g^{-1})$ (Definition [[§67 Characters of Representations#^def-67-1|§67.1]]).

^pf-68-5

*Uses:* [[§68 Homomorphisms Between Representations#^lem-68-4|§68.4]], [[§67 Characters of Representations#^def-67-1|Def. §67.1]]

Worksheet 16.2 prints $\operatorname{Tr}\rho_{\operatorname{Hom}(V, W)}(g) = (\operatorname{Tr}\rho_V(g))(\operatorname{Tr}\rho_W(g^{-1}))$, which is the formula for the action as the worksheet prints it. The two versions differ by replacing $g$ with $g^{-1}$, and they have the same sum over $G$. So the theorem holds as printed.

> [!theorem] Theorem §68.6: Dimension of $\operatorname{Hom}_G(V, W)$
> Let $k$ be a field containing $\mathbb{Q}$, let $G$ be a finite group, and let $V$ and $W$ be finite-dimensional representations of $G$ over $k$, with characters $\chi_V$ and $\chi_W$. Then
>
> $$
> \dim \operatorname{Hom}_G(V, W) = \frac{1}{|G|}\sum_{g \in G} \chi_V(g^{-1})\,\chi_W(g) = \frac{1}{|G|}\sum_{g \in G} \chi_V(g)\,\chi_W(g^{-1}).
> $$
>
> The first form is the board's, the second the worksheet's.
>
> *Source: WS 16, theorem · Lecture 30 · Lecture 40 (review)*

^thm-68-6

> [!proof]+ Proof
> *Idea:* $\operatorname{Hom}_G(V, W)$ is the space of invariant vectors of $\operatorname{Hom}(V, W)$, whose dimension is the average of the character of $\operatorname{Hom}(V, W)$.
>
> *(The last step written out.)* $\operatorname{Hom}(V, W)$ is a representation of $G$ of finite dimension $\dim V \cdot \dim W$, and $\operatorname{Hom}_G(V, W) = \operatorname{Hom}(V, W)^G$ (WS 16.1, Proposition [[§68 Homomorphisms Between Representations#^prop-68-2|§68.2]]). By Dimension of the Invariants (WS 15.6, Theorem [[§66 Invariant Vectors#^thm-66-13|§66.13]]) and WS 16.2 (Proposition [[§68 Homomorphisms Between Representations#^prop-68-5|§68.5]]),
>
> $$
> \dim \operatorname{Hom}_G(V, W) = \frac{1}{|G|}\sum_{g \in G} \chi_{\operatorname{Hom}(V, W)}(g) = \frac{1}{|G|}\sum_{g \in G} \chi_W(g)\,\chi_V(g^{-1}),
> $$
>
> which is the first form. Inversion $g \mapsto g^{-1}$ is a bijection of $G$, so the sum does not change when $g$ is replaced by $g^{-1}$ in every term; this gives the second form.

^pf-68-6

*Uses:* [[§68 Homomorphisms Between Representations#^prop-68-2|§68.2]], [[§66 Invariant Vectors#^thm-66-13|§66.13]], [[§68 Homomorphisms Between Representations#^prop-68-5|§68.5]]

> [!theorem] Corollary §68.7: Homomorphisms in Both Directions
> In the setting of Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]], $\dim \operatorname{Hom}_G(V, W) = \dim \operatorname{Hom}_G(W, V)$.
>
> *Source: not from lecture*

^cor-68-7

> [!proof]+ Proof
> By the first form of Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]] for the pair $(W, V)$, $\dim \operatorname{Hom}_G(W, V) = \frac{1}{|G|}\sum_{g} \chi_W(g^{-1})\,\chi_V(g)$. This is the second form of $\dim \operatorname{Hom}_G(V, W)$.

^pf-68-7

*Uses:* [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]

> [!example] Example §68.2: $\operatorname{Hom}_G$ for $S_3$
> Over $\mathbb{R}$, take the characters of $S_3$ from Example [[§67 Characters of Representations#^ex-67-1|§67.1]], as values on the classes of $e$, $(1\,2)$, $(1\,2\,3)$, of sizes $1$, $3$, $2$: trivial $(1, 1, 1)$, sign $(1, -1, 1)$, $U = (1,1,1)^\perp$ with $(2, 0, -1)$, and $\mathbb{R}^3$ with $(3, 1, 0)$. In $S_3$ the inverse $g^{-1}$ has the same [[§33 Conjugacy Classes#^def-33-2|cycle type]] as $g$, so it is conjugate to $g$ (Theorem [[§33 Conjugacy Classes#^thm-33-3|§33.3]]), and $\chi(g^{-1}) = \chi(g)$ for every character (Corollary [[§67 Characters of Representations#^cor-67-2|§67.2]]). A sum over $G$ of a function that is constant on [[§33 Conjugacy Classes#^def-33-1|conjugacy classes]] is the sum over the classes of (class size) $\times$ (value). So Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]] gives $\dim\operatorname{Hom}_{S_3}(V, W) = \frac16\big(\chi_V(e)\chi_W(e) + 3\,\chi_V((1\,2))\chi_W((1\,2)) + 2\,\chi_V((1\,2\,3))\chi_W((1\,2\,3))\big)$:
>
> | $\dim\operatorname{Hom}_{S_3}(V, W)$ | triv | sign | $U$ | $\mathbb{R}^3$ |
> |---|---|---|---|---|
> | triv | $1$ | $0$ | $0$ | $1$ |
> | sign | $0$ | $1$ | $0$ | $0$ |
> | $U$ | $0$ | $0$ | $1$ | $1$ |
> | $\mathbb{R}^3$ | $1$ | $0$ | $1$ | $2$ |
>
> 1. $\dim \operatorname{Hom}_{S_3}(U, U) = \frac16(2 \cdot 2 + 3 \cdot 0 \cdot 0 + 2 \cdot (-1)(-1)) = 1$. The homomorphisms $U \to U$ are the multiples of the identity.
> 2. $\dim \operatorname{Hom}_{S_3}(\mathrm{triv}, U) = \frac16(1 \cdot 2 + 3 \cdot 1 \cdot 0 + 2 \cdot 1 \cdot (-1)) = 0$, and $\dim \operatorname{Hom}_{S_3}(\mathrm{triv}, \mathrm{sign}) = \frac16(1 - 3 + 2) = 0$: the only homomorphism is $0$.
> 3. $\dim \operatorname{Hom}_{S_3}(\mathbb{R}^3, \mathbb{R}^3) = \frac16(3 \cdot 3 + 3 \cdot 1 \cdot 1 + 2 \cdot 0 \cdot 0) = 2$. Two independent homomorphisms are the identity and the averaging operator $\pi$ of Example [[§66 Invariant Vectors#^ex-66-4|§66.4]], whose matrix is $\frac13$ times the all-ones matrix; $\pi$ commutes with every $\rho(g)$ (Lemma [[§66 Invariant Vectors#^lem-66-11|§66.11]]) and is not a multiple of the identity.
> 4. The row of $\mathbb{R}^3$ is the sum of the rows of triv and $U$, because $\chi_{\mathbb{R}^3} = \chi_{\mathrm{triv}} + \chi_U$ (Proposition [[§67 Characters of Representations#^prop-67-4|§67.4]]) and the formula is additive in $\chi_V$.
>
> *$S_3$ thread:* previous Example [[§67 Characters of Representations#^ex-67-1|§67.1]]; next Example [[§69 Dual Representations#^ex-69-4|§69.4]].
>
> *Source: not from lecture · the table checked by computer*

^ex-68-2

> [!theorem] Corollary §68.8: Dimension of $\operatorname{Hom}_G(V, W)$ over $\mathbb{R}$ and $\mathbb{C}$
> Let $G$ be a finite group and let $V$, $W$ be finite-dimensional representations of $G$ over $k$.
>
> 1. If $k = \mathbb{R}$, then $\dim \operatorname{Hom}_G(V, W) = \dfrac{1}{|G|}\displaystyle\sum_{g \in G} \chi_V(g)\,\chi_W(g)$.
> 2. If $k = \mathbb{C}$, then $\dim \operatorname{Hom}_G(V, W) = \dfrac{1}{|G|}\displaystyle\sum_{g \in G} \chi_V(g)\,\overline{\chi_W(g)} = \dfrac{1}{|G|}\displaystyle\sum_{g \in G} \overline{\chi_V(g)}\,\chi_W(g)$.
>
> *Source: WS 16 · WS 17*

^cor-68-8

> [!proof]+ Proof
> *(The simplification announced before WS 16.3; the formulas are printed in the recap at the top of Worksheet 17, over $\mathbb{C}$ in the second form; the proof is filled in.)* Both fields contain $\mathbb{Q}$, so Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]] applies. In the second form of the theorem, $\frac{1}{|G|}\sum_g \chi_V(g)\,\chi_W(g^{-1})$, substitute $\chi_W(g^{-1}) = \chi_W(g)$ over $\mathbb{R}$ (Proposition [[§67 Characters of Representations#^prop-67-8|§67.8]]) and $\chi_W(g^{-1}) = \overline{\chi_W(g)}$ over $\mathbb{C}$ (Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]]). The second form over $\mathbb{C}$ comes in the same way from the first form of the theorem, $\frac{1}{|G|}\sum_g \chi_V(g^{-1})\,\chi_W(g)$, with $\chi_V(g^{-1}) = \overline{\chi_V(g)}$.

^pf-68-8

*Uses:* [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]], [[§67 Characters of Representations#^prop-67-8|§67.8]], [[§67 Characters of Representations#^cor-67-7|§67.7]]
