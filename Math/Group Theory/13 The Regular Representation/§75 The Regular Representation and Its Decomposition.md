---
type: section
subject: "[[Group Theory]]"
chapter: 13
section: 75
tags: [group-theory, math493]
---
← [[§74 The Groups Q₈ and A₄]] · ↑ [[· 13 The Regular Representation]] · [[§76 The Peter–Weyl Theorem]] →

*Stage: characters — The regular representation $\mathbb{C}G$ contains each simple representation with multiplicity equal to its dimension, so the squares of the dimensions of the simple representations add up to $|G|$. $S_3$ acting on a hexagon gives a concrete model.*

*Source: Lecture 36 and Worksheet 19: the recap, WS 19.1–19.4, and the hexagon example, from the board page, the printed worksheet and the two transcripts (beginning and end of the lecture).*

The lecture opened with a summary of what is known about representations of a finite group $G$ over a field of characteristic $0$, and of what is still missing.

> [!remark] Remark: What Is Known So Far
> Let $G$ be a finite group and $k$ a field containing $\mathbb{Q}$; representations are finite-dimensional.
>
> 1. Every representation is a direct sum of simple representations (Corollary [[§65 Simple Representations#^cor-65-4|§65.4]]), and with multiplicities, $W \cong \bigoplus_i S_i^{\oplus a_i}$: $a_1$ copies of $S_1$, then $a_2$ copies of $S_2$, and so on (Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]]).
> 2. The character $\chi_V(g) = \operatorname{Tr}\rho_V(g)$ is constant on conjugacy classes (Proposition [[§67 Characters of Representations#^prop-67-1|§67.1]]) and adds over direct sums (Proposition [[§67 Characters of Representations#^prop-67-4|§67.4]]). Further, $\chi_{\operatorname{Hom}(V, W)}(g) = \chi_V(g^{-1})\,\chi_W(g)$ (Proposition [[§68 Homomorphisms Between Representations#^prop-68-5|§68.5]]) and $\chi_{V^\vee}(g) = \chi_V(g^{-1})$ (Proposition [[§69 Dual Representations#^prop-69-5|§69.5]]).
> 3. $\dim\operatorname{Hom}_G(V, W) = \frac{1}{|G|}\sum_g \chi_V(g^{-1})\,\chi_W(g)$ (Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]). For non-isomorphic simple representations $S_i$, $S_j$, $\operatorname{Hom}_G(S_i, S_j) = 0$ (Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-7|§70.7]]); the lecture calls this row orthogonality (Proposition [[§71 The Character Table#^prop-71-7|§71.7]]).
> 4. Over $\mathbb{C}$, there are at most as many simple representations, up to isomorphism, as conjugacy classes (Corollary [[§71 The Character Table#^cor-71-9|§71.9]]), and $\dim\operatorname{Hom}_G(S, S) = 1$ for a simple $S$ (Schur's Lemma over $\mathbb{C}$, Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]]).
> 5. Over $\mathbb{C}$, if $S_1, S_2, \ldots$ are pairwise non-isomorphic simple representations and $W \cong \bigoplus_i S_i^{\oplus a_i}$, then
>
> $$
> a_i = \dim\operatorname{Hom}_G(S_i, W) = \frac{1}{|G|}\sum_{g \in G} \chi_{S_i}(g^{-1})\,\chi_W(g)
> $$
>
> (Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-10|§70.10]] and Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]; for any field containing $\mathbb{Q}$, Proposition [[§71 The Character Table#^prop-71-11|§71.11]]).
>
> *Source: Lecture 36*

^rem-75-1

> [!remark] Remark: Tensor Products and Characters
> On tensor products, which the course has met only in outline (see the remark *Tensor Products (Overview)* in [[§69 Dual Representations|§69]]), the lecture added $\chi_{V \otimes W}(g) = \chi_V(g)\,\chi_W(g)$ and explained the factor $\chi_V(g^{-1})$ in the character of $\operatorname{Hom}(V, W)$ by $\operatorname{Hom}(V, W) \cong V^\vee \otimes W$: the dual contributes the inverse, the tensor product the product. This is not proved in these notes; the product formula is proved for $\operatorname{Hom}(V^\vee, W)$ in place of $V \otimes W$ (Lemma [[§73 The Character Table of S₄#^lem-73-5|§73.5]]).
>
> *Source: Lecture 36*

^rem-75-2

> [!remark] Remark: The Two Facts Still Missing
> Over $\mathbb{C}$, two basic facts about the representations of a finite group had not yet been proved at this point, and the lecture called them the last two that one should know:
>
> 1. the number of simple representations, up to isomorphism, *equals* the number of conjugacy classes; this was seen for $\mathbb{Z}/N\mathbb{Z}$, $S_3$ and $S_4$ (Theorem [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]], Example [[§71 The Character Table#^ex-71-1|§71.1]], Theorem [[§73 The Character Table of S₄#^thm-73-9|§73.9]]);
> 2. the columns of the character table are orthogonal.
>
> This week's homework (Problem Set 11) gives a direct proof that two elements that are not conjugate are separated by the character of some representation (Problem 11.3, Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-6|§78.6]]), which the lecture described as essentially the first fact; the first fact is deduced from it in Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-8|§78.8]]. According to the lecture, both facts also follow from a more general statement, the Peter–Weyl theorem ([[§76 The Peter–Weyl Theorem|§76]]): the first was proved in this way in Lecture 39 (WS 20.1, Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](4)), and the second, WS 20.2–20.3, in the last lecture, Lecture 41 (Theorem [[§79 Consequences of the Peter–Weyl Theorem#^thm-79-8|§79.8]], which also has a proof independent of Worksheet 20). The main tool is the regular representation.
>
> *Source: Lecture 36*

^rem-75-3

The regular representation was defined at the end of Lecture 35 (Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]]); Worksheet 19 defines it again, over $\mathbb{C}$, and writes it $\mathbb{C}G$. On the board the general construction is recalled first (Definition [[§61 Representations and Subrepresentations#^def-61-2|§61.2]]): if $G$ acts on a set $X$ by $h \star x$, then $\mathbb{C}X$ has the basis $\{e_x : x \in X\}$, indexed by the set that is acted on, and $h \star \sum_x a_xe_x = \sum_x a_xe_{h \star x}$; the group moves the basis vectors, and the coefficients go along. For $X = G$ with $h \star g = hg$ this is

$$
h \star \sum_{g \in G} a_g e_g = \sum_{g \in G} a_g e_{hg}.
$$

This is confusing at first, because $G$ plays two roles: the group that acts and the set that is acted on.

Throughout the rest of this section the field is $\mathbb{C}$, and $S_1, \ldots, S_r$ is the list of finite-dimensional simple representations of $G$ (Definition [[§65 Simple Representations#^def-65-1|§65.1]]) with each isomorphism class listed once, as on Worksheet 19. The list is finite: $r$ is at most the number of conjugacy classes (Corollary [[§71 The Character Table#^cor-71-9|§71.9]]).

## The Character and the Decomposition

> [!theorem] Proposition §75.1: The Character of the Regular Representation
> Let $G$ be a finite group. The character (Definition [[§67 Characters of Representations#^def-67-1|§67.1]]) of the regular representation $\mathbb{C}G$ (Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]]) is
>
> $$
> \chi_{\mathbb{C}G}(h) = \begin{cases} |G| & \text{if } h = e, \\ 0 & \text{if } h \neq e. \end{cases}
> $$
>
> *Source: WS 19.1 · Lecture 36 (worksheet session)*

^prop-75-1

> [!proof]+ Proof
> *Idea:* the trace of a permutation matrix counts fixed points, and left multiplication by $h \neq e$ fixes no element.
>
> *(Written out.)* $\mathbb{C}G$ is the permutation representation of the action of $G$ on the finite set $G$ by left multiplication, so $\chi_{\mathbb{C}G}(h)$ is the number of $g \in G$ with $hg = g$ (Lemma [[§66 Invariant Vectors#^lem-66-14|§66.14]]). If $h = e$, every $g$ satisfies $eg = g$, and there are $|G|$ of them. If $hg = g$ for some $g$, then multiplying on the right by $g^{-1}$ gives $h = e$. So for $h \neq e$ there is no such $g$, and $\chi_{\mathbb{C}G}(h) = 0$.

^pf-75-1

*Uses:* [[§66 Invariant Vectors#^lem-66-14|§66.14]], [[§66 Invariant Vectors#^cor-66-15|§66.15]]

> [!remark]- Connections
> - Burnside's Lemma for the action of $G$ on itself by left multiplication: one orbit, and $\frac{1}{|G|}\sum_g |\operatorname{Fix}(g)| = \frac{1}{|G|}\,|G| = 1$ ([[§66 Invariant Vectors#^cor-66-15|Corollary §66.15]]).

> [!theorem] Proposition §75.2: Every Simple Representation Occurs in $\mathbb{C}G$
> Let $G$ be a finite group and $S$ a finite-dimensional simple complex representation of $G$. Then
>
> $$
> \dim\operatorname{Hom}_G(S, \mathbb{C}G) = \dim S.
> $$
>
> *Source: WS 19.2 · Lecture 36 (worksheet session)*

^prop-75-2

> [!proof]+ Proof
> *Idea:* in the dimension formula only the term $g = e$ survives.
>
> By the dimension formula (Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]) and Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-1|§75.1]], in which $\chi_{\mathbb{C}G}(g) = 0$ for $g \neq e$,
>
> $$
> \dim\operatorname{Hom}_G(S, \mathbb{C}G) = \frac{1}{|G|}\sum_{g \in G} \chi_S(g^{-1})\,\chi_{\mathbb{C}G}(g) = \frac{1}{|G|}\,\chi_S(e)\,|G| = \chi_S(e) = \dim S,
> $$
>
> since $\rho_S(e)$ is the identity of $S$, whose trace is $\dim S$.

^pf-75-2

*Uses:* [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]], [[§75 The Regular Representation and Its Decomposition#^prop-75-1|§75.1]]

> [!theorem] Corollary §75.3: Homomorphisms into the Regular Representation
> Let $G$ be a finite group and $V$ a finite-dimensional complex representation of $G$. Then $\dim\operatorname{Hom}_G(V, \mathbb{C}G) = \dim V$.
>
> *Source: not from lecture*

^cor-75-3

> [!proof]+ Proof
> The computation in the proof of Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-2|§75.2]] does not use that $S$ is simple: by the dimension formula (Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]) and Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-1|§75.1]],
>
> $$
> \dim\operatorname{Hom}_G(V, \mathbb{C}G) = \frac{1}{|G|}\sum_{g \in G} \chi_V(g^{-1})\,\chi_{\mathbb{C}G}(g) = \frac{1}{|G|}\,\chi_V(e)\,|G| = \dim V.
> $$

^pf-75-3

*Uses:* [[§75 The Regular Representation and Its Decomposition#^prop-75-2|§75.2]], [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]], [[§75 The Regular Representation and Its Decomposition#^prop-75-1|§75.1]]

> [!theorem] Proposition §75.4: Decomposition of the Regular Representation
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. Then
>
> $$
> \mathbb{C}G \cong \bigoplus_{i=1}^r S_i^{\oplus \dim S_i}
> $$
>
> (Definitions [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]] and [[§70 Schur's Lemma and Multiplicities#^def-70-2|§70.2]]). So every simple representation of $G$ occurs in $\mathbb{C}G$, with multiplicity equal to its dimension.
>
> *Source: WS 19.3 · Lecture 36 (worksheet session)*

^prop-75-4

> [!proof]+ Proof
> *Idea:* decompose $\mathbb{C}G$ into simple representations; the multiplicity of $S_i$ is then the number $\dim\operatorname{Hom}_G(S_i, \mathbb{C}G)$, which is $\dim S_i$.
>
> *(The bookkeeping is filled in.)* *A decomposition.* $|G| \neq 0$ in $\mathbb{C}$, so by Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]] $\mathbb{C}G$ is isomorphic to a direct sum of simple representations. Each summand is isomorphic to exactly one $S_i$, because the list contains each isomorphism class once; replacing every summand by that $S_i$ (Lemma [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]]) and listing the summands in the order $S_1, \ldots, S_r$ gives
>
> $$
> \mathbb{C}G \cong \bigoplus_{i=1}^r S_i^{\oplus a_i} \qquad \text{for integers } a_i \geq 0.
>
> Explicitly, write the original summands as $T_1,\ldots,T_n$. For each $j$ put $I_j=\{t:T_t\cong S_j\}$ and $a_j=|I_j|$. The sets $I_j$ partition $\{1,\ldots,n\}$, and an empty $I_j$ contributes the zero summand. At this point we still have to prove that every $S_j$ occurs.
> $$
>
> *The multiplicities.* Isomorphic representations have the same character (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]), and the dimension of $\operatorname{Hom}_G$ depends only on the characters (Theorem [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]]). So
>
> $$
> \dim\operatorname{Hom}_G(S_i, \mathbb{C}G) = \dim\operatorname{Hom}_G\Big(S_i, \bigoplus_{j=1}^r S_j^{\oplus a_j}\Big) = a_i,
> $$
>
> where the second equality is Multiplicities over $\mathbb{C}$ (WS 17.5, Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-10|§70.10]]), applied with one copy of $S_i$ in the first argument. Indeed, for fixed $i$ the first argument has multiplicity $b_j=\delta_{ij}$ at $S_j$, whereas the second has multiplicity $a_j$. Thus WS 17.5 gives
>
> $$
> \sum_{j=1}^r b_j a_j = \sum_{j=1}^r \delta_{ij}a_j = a_i.
> $$
>
> For instance, if $r=3$ and $i=2$, the multiplicity vectors are $(0,1,0)$ and $(a_1,a_2,a_3)$, whose dot product is $a_2$. By WS 19.2 (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-2|§75.2]]) the left side is $\dim S_i$. Hence $a_i = \dim S_i$, and $a_i \geq 1$ because a simple representation is not $\{0\}$.

^pf-75-4

*Uses:* [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]], [[§72 Representations of Cyclic Groups#^cor-72-6|§72.6]], [[§67 Characters of Representations#^lem-67-5|§67.5]], [[§68 Homomorphisms Between Representations#^thm-68-6|§68.6]], [[§70 Schur's Lemma and Multiplicities#^cor-70-10|§70.10]], [[§75 The Regular Representation and Its Decomposition#^prop-75-2|§75.2]], [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]]

Lecture 37 named the use of this result: simple representations are defined abstractly, and the regular representation is one concrete place in which all of them are found. If a simple representation of $G$ exists, it occurs inside $\mathbb{C}G$.

> [!theorem] Corollary §75.5: The Sum of the Squares of the Dimensions
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. Then
>
> $$
>
> |G| = \sum_{i=1}^r (\dim S_i)^2 = \sum_{i=1}^r \dim\operatorname{Hom}(S_i, S_i).
> $$
>
> *Source: WS 19.4 · Lecture 36 (worksheet session)*

^cor-75-5

> [!proof]+ Proof
> *(Written out.)* Compare dimensions in WS 19.3 (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]]). The left side $\mathbb{C}G$ has the basis $\{e_g : g \in G\}$, so its dimension is $|G|$. Isomorphic representations have the same dimension (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]). The dimension of an external direct sum is the sum of the dimensions of the summands: bases of the summands, placed in their own coordinates, together form a basis. So the right side has dimension $\sum_i \dim S_i \cdot \dim S_i$. Finally $\operatorname{Hom}(S_i, S_i)$ is the space of all linear maps $S_i \to S_i$, of dimension $(\dim S_i)^2$ ([[§68 Homomorphisms Between Representations|§68]]; [[§10 Invertibility and Isomorphisms#^ladr-3-72|Axler 3.72]]).

^pf-75-5

*Uses:* [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]], [[§67 Characters of Representations#^lem-67-5|§67.5]], [[§10 Invertibility and Isomorphisms#^ladr-3-72|§3.72]]

> [!example] Example §75.1: The Sum of Squares for $\mathbb{Z}/4\mathbb{Z}$, $S_3$ and $S_4$
> The dimensions of the simple complex representations found so far satisfy WS 19.4 (Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]]):
>
> 1. $\mathbb{Z}/N\mathbb{Z}$ has $N$ simple representations, all one-dimensional (Theorem [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]]): $N = 1^2 + \cdots + 1^2$; for $N = 4$, $4 = 1^2 + 1^2 + 1^2 + 1^2$.
> 2. $S_3$ has the trivial, the sign and the two-dimensional representation $U$ (Example [[§71 The Character Table#^ex-71-1|§71.1]]): $6 = 1^2 + 1^2 + 2^2$.
> 3. $S_4$ has five, of dimensions $1$, $1$, $3$, $3$, $2$ (Theorem [[§73 The Character Table of S₄#^thm-73-9|§73.9]]): $24 = 1^2 + 1^2 + 3^2 + 3^2 + 2^2$.
>
> The formula also checks a table: had the computation for $S_4$ missed the two-dimensional row, the squares would add up to $20 < 24$. Conversely, it shows at once that a group of order $6$ cannot have a simple representation of dimension $3$, since $3^2 > 6$.
> *$S_3$ thread:* previous Example [[§71 The Character Table#^ex-71-1|§71.1]]; next Example [[§75 The Regular Representation and Its Decomposition#^ex-75-3|§75.3]].
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§72 Representations of Cyclic Groups#^ex-72-5|§72.5]]; next Example [[§75 The Regular Representation and Its Decomposition#^ex-75-4|§75.4]].
>
> *Source: Lecture 36, board (for $S_3$) · not from lecture*

^ex-75-1

![[m493-74-3.svg]]

*(Not from lecture; figure added.)* Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]] as areas. Each simple representation $S$ contributes a square of side $\dim S$, the dimension of $\operatorname{Hom}(S, S)$; the squares of one group have total area $|G|$. One-dimensional representations are blue, two-dimensional red, three-dimensional orange.

> [!example] Example §75.2: The Sum of Squares for $A_4$ and $Q_8$
> Two more instances of Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]], for the groups of Problem Set 11 ([[§74 The Groups Q₈ and A₄|§74]]).
>
> 1. *$A_4$.* The four simple representations have the dimensions $1$, $1$, $1$, $3$ (Corollary [[§74 The Groups Q₈ and A₄#^cor-74-11|§74.11]]), and $12 = 1^2 + 1^2 + 1^2 + 3^2$.
> 2. *$Q_8$.* The representation $W$ is simple of dimension $2$ (Proposition [[§74 The Groups Q₈ and A₄#^prop-74-3|§74.3]]) and the trivial representation is simple of dimension $1$. The squares of the dimensions of the remaining simple representations add up to $8 - 4 - 1 = 3$, and a square of a positive integer that is at most $3$ is $1$. So there are exactly three more simple representations, all one-dimensional: $Q_8$ has five simple complex representations, of dimensions $1$, $1$, $1$, $1$, $2$, and $W$ is its only simple representation of dimension greater than $1$.
>
> *Source: not from lecture*

^ex-75-2

## $S_3$ Acting on a Hexagon

To see the regular representation of $S_3$ geometrically, the lecture uses a set on which $S_3$ acts in the same way as on itself. The following lemma says which sets these are.

> [!theorem] Lemma §75.6: A Free and Transitive Action Gives the Regular Representation
> Let $G$ be a finite group acting on a finite set $X$ (Definition [[§25 Actions#^def-25-1|§25.1]]), and let $x_0 \in X$ be such that the map $G \to X$, $g \mapsto g \star x_0$, is bijective; this holds exactly when the action is transitive (Definition [[§27 Orbits#^def-27-3|§27.3]]) and $\operatorname{Stab}(x_0) = \{e\}$ (Definition [[§26 Stabilizers and Fixed Points#^def-26-1|§26.1]]). Then the linear map
>
> $$
> \beta: \mathbb{C}G \to \mathbb{C}X, \qquad \beta(e_g) = e_{g \star x_0},
> $$
>
> is an isomorphism of representations (Definition [[§61 Representations and Subrepresentations#^def-61-5|§61.5]]) from the regular representation to the permutation representation $\mathbb{C}X$ (Definition [[§61 Representations and Subrepresentations#^def-61-2|§61.2]]).
>
> *Source: not from lecture*

^lem-75-6

> [!proof]+ Proof
> *When the map is bijective.* It is surjective exactly when every $x \in X$ is of the form $g \star x_0$, that is, when the action is transitive. It is injective exactly when $g \star x_0 = g' \star x_0$ implies $g = g'$; since $g \star x_0 = g' \star x_0$ is equivalent to $g^{-1}g' \in \operatorname{Stab}(x_0)$, this holds exactly when $\operatorname{Stab}(x_0) = \{e\}$.
>
> *$\beta$ is a linear bijection.* $\beta$ maps the basis $\{e_g : g \in G\}$ of $\mathbb{C}G$ bijectively onto the basis $\{e_x : x \in X\}$ of $\mathbb{C}X$, because $g \mapsto g \star x_0$ is bijective.
>
> *$\beta$ commutes with $G$.* For $h, g \in G$,
>
> $$
> \beta(h \star e_g) = \beta(e_{hg}) = e_{(hg) \star x_0} = e_{h \star (g \star x_0)} = h \star e_{g \star x_0} = h \star \beta(e_g),
> $$
>
> using the compatibility axiom of the action. Both sides are linear in the vector, so $\beta(h \star v) = h \star \beta(v)$ for all $v \in \mathbb{C}G$.

^pf-75-6

> [!remark]- Connections
> - The faithful action of $G$ on itself by left multiplication is the one in Cayley's Theorem ([[§25 Actions#^thm-25-5|Theorem §25.5]]); here it is free and transitive.

> [!example] Example §75.3: The Regular Representation of $S_3$ on a Hexagon
> $S_3$ is the symmetry group of an equilateral triangle: the rotations by $0^\circ$, $120^\circ$, $240^\circ$ and three reflections. Numbering the vertices $1$, $2$, $3$ turns the action on the vertices into $S_3$ acting on $\{1, 2, 3\}$, the source of the representation $k\{1, 2, 3\}$ (Example [[§61 Representations and Subrepresentations#^ex-61-3|§61.3]]). For the regular representation the lecture uses instead a hexagon whose edges are alternately short and long (“a Superman hexagon”). It has the same six symmetries, rotations by multiples of $120^\circ$ and three reflections, so $S_3$ acts on its six vertices. Now the stabilizer of a vertex is trivial: a symmetry that fixes a vertex $P$ maps the short edge at $P$ to the short edge at $P$, so it also fixes the other end of that edge, and likewise the other end of the long edge at $P$; an isometry of the plane that fixes three points not on a line is the identity. By Lemma [[§75 The Regular Representation and Its Decomposition#^lem-75-6|§75.6]], $\mathbb{C}^{\text{vertices}}$ is the regular representation $\mathbb{C}S_3$. A vector in it is a complex number written at each vertex, and a symmetry moves the numbers along with the vertices. The board shows four subrepresentations.
>
> 1. *All six numbers equal.* Every symmetry fixes such a vector: this is the trivial representation.
> 2. *$1$ and $-1$ alternately around the hexagon.* A rotation by $120^\circ$ moves each vertex two places on, so it preserves the vector. A reflection exchanges the two ends of a short edge, the two ends of the opposite long edge, and the two remaining vertices, which are opposite; each pair lies an odd number of places apart and so carries opposite numbers, and the reflection negates the vector: this is the sign representation.
> 3. *Equal numbers at the two ends of each short edge*, say $a$, $b$, $c$ on the three short edges, with $a + b + c = 0$. A symmetry maps short edges to short edges, so it permutes $a$, $b$, $c$; and the six symmetries give the six permutations of the three short edges. So this is the two-dimensional simple representation $U$ of $S_3$, the vectors with coordinate sum $0$ in $k\{1, 2, 3\}$ (Example [[§70 Schur's Lemma and Multiplicities#^ex-70-2|§70.2]]).
> 4. *Equal numbers at the two ends of each long edge*, say $x$, $y$, $z$, with $x + y + z = 0$. This is a different subspace, but, by the same argument with long edges, another copy of $U$.
>
> The dimensions are $1 + 1 + 2 + 2 = 6$: the trivial and the sign representation occur once, and $U$ occurs twice, as WS 19.3 predicts for the dimensions $1$, $1$, $2$ (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]]). The board adds WS 19.4 for this example: $6 = 1^2 + 1^2 + 2^2$.
> *$S_3$ thread:* previous Example [[§75 The Regular Representation and Its Decomposition#^ex-75-1|§75.1]]; next Example [[§76 The Peter–Weyl Theorem#^ex-76-1|§76.1]].
>
> *Source: Lecture 36*

^ex-75-3

![[m493-74-1.svg]]

*(Lecture 36, board.)* The four subrepresentations of $\mathbb{C}S_3$ in Example [[§75 The Regular Representation and Its Decomposition#^ex-75-3|§75.3]], as numbers written at the vertices of the hexagon. The top edge of each hexagon is short.

*(Not from class.)* Why the hexagon is not regular: a regular hexagon has twelve symmetries, and its reflections in the lines through opposite vertices fix two vertices each. With short and long edges alternating, a reflection through a vertex would exchange a short and a long edge, so only six symmetries remain: the rotations by $0^\circ$, $120^\circ$, $240^\circ$ and the reflections in the lines through the midpoints of opposite edges. None of them except the identity fixes a vertex, so they act on the six vertices as $S_3$ acts on itself.

> [!theorem] Proposition §75.7: The Four Subrepresentations of the Hexagon Fill $\mathbb{C}S_3$
> In Example [[§75 The Regular Representation and Its Decomposition#^ex-75-3|§75.3]], let $L$ be the line of constant vectors, $\sigma$ the vector with $1$ and $-1$ alternately, $U_s$ the subrepresentation (3) and $U_\ell$ the subrepresentation (4). Then
>
> $$
> \mathbb{C}^{\text{vertices}} = L \oplus \mathbb{C}\sigma \oplus U_s \oplus U_\ell.
> $$
>
> *Source: not from lecture*

^prop-75-7

> [!proof]+ Proof
> Let $A$ be the space of vectors that are constant on each short edge and $B$ the space of vectors that are constant on each long edge; both have dimension $3$, and $A = L \oplus U_s$, $B = L \oplus U_\ell$, since a vector $(a, b, c)$ is the constant $\frac{a + b + c}{3}$ plus a vector with sum $0$ (Proposition [[§61 Representations and Subrepresentations#^prop-61-3|§61.3]], with $3 \neq 0$ in $\mathbb{C}$).
>
> *$A + B$ has dimension $5$.* A vector in $A \cap B$ is constant along every edge, hence along the whole hexagon, so $A \cap B = L$ and $\dim(A + B) = 3 + 3 - 1 = 5$ ([[§6 Dimension#^ladr-2-43|Axler 2.43]]). The subspaces $L$, $U_s$, $U_\ell$ span $A + B$, and their dimensions add up to $1 + 2 + 2 = 5$. A basis of $L$, one of $U_s$ and one of $U_\ell$ together form a spanning list of length $5$ of a $5$-dimensional space, hence a basis; so the sum $L + U_s + U_\ell$ is direct.
>
> *$\sigma \notin A + B$.* For a vector $v$ write $f(v) = \sum_P \sigma(P)\,v(P)$, the sum over the six vertices $P$. Each short edge and each long edge joins two vertices at which $\sigma$ has opposite signs. So if $v$ is constant on each short edge, the six terms cancel in pairs, and $f(v) = 0$; the same holds if $v$ is constant on each long edge. Since $f$ is linear, $f = 0$ on $A + B$. But $f(\sigma) = \sum_P \sigma(P)^2 = 6 \neq 0$.
>
> Hence $L + U_s + U_\ell + \mathbb{C}\sigma$ has dimension $5 + 1 = 6$, which is the dimension of $\mathbb{C}^{\text{vertices}}$, and the sum is direct.

^pf-75-7

*Uses:* [[§61 Representations and Subrepresentations#^prop-61-3|§61.3]], [[§6 Dimension#^ladr-2-43|§2.43]]

![[m493-74-2.svg]]

*(Not from lecture; figure added.)* Lemma [[§75 The Regular Representation and Its Decomposition#^lem-75-6|§75.6]] for the hexagon of Example [[§75 The Regular Representation and Its Decomposition#^ex-75-3|§75.3]]. Let $r$ be the rotation by $120^\circ$ and $s$ the reflection in the vertical axis; on the triangle they are a $3$-cycle and a transposition. Choose the upper left vertex as $x_0$ and write $g$ at the vertex $g \star x_0$. Then the six vertices carry the six elements $e, r, r^2, s, rs, r^2s$, and the symmetry $h$ moves the vertex labelled $g$ to the vertex labelled $hg$: left multiplication by $r$ (left) and by $s$ (right). No vertex is fixed by $h \neq e$, which is Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-1|§75.1]] for $S_3$: every $h \neq e$ has trace $0$ on $\mathbb{C}S_3$.

## The Regular Representation over Other Fields

*Source: Problem Set 12, Problem 12.2 (submitted). In the submitted proofs, (12.2.1)–(12.2.3) are the numbered equations of the submission.*

Over $\mathbb{C}$ every simple representation $S$ occurs in the regular representation $\dim S$ times (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]]). Over another field containing $\mathbb{Q}$ the multiplicity is divided by $\dim\operatorname{Hom}_G(S, S)$, which over $\mathbb{R}$ can be larger than $1$: it is $2$ for the rotation representation of $\mathbb{Z}/4\mathbb{Z}$ (Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]]).

> [!theorem] Proposition §75.8: The Regular Representation over a Field Containing $\mathbb{Q}$
> Let $G$ be a finite group, $k$ a field with $\mathbb{Q} \subseteq k$, and $kG$ the regular representation (Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]]; $G$ acting by left multiplication). Then
>
> $$
> kG \cong \bigoplus_S S^{\oplus(\dim S / \dim\operatorname{Hom}_G(S, S))},
> $$
>
> where $S$ runs over the simple representations of $G$ over $k$, one from each isomorphism class. In particular every simple representation occurs in $kG$, and $\dim\operatorname{Hom}_G(S, S)$ divides $\dim S$.
>
> *Source: PS 12.2(1) · Lecture 40, board*

^prop-75-8

> [!proof]+ Proof
> \setlength{\emergencystretch}{2em}*Idea:* as over $\mathbb{C}$, $\dim\operatorname{Hom}_G(S, kG) = \dim S$; but a summand $S^{\oplus a}$ contributes $a\dim\operatorname{Hom}_G(S, S)$, not $a$.
>
> *(As submitted.)* **Decomposing $kG$.** Since $k \supseteq \mathbb{Q}$, $|G| = 1 + \dots + 1 \neq 0$ in $k$, and $kG$ is finite-dimensional. By Maschke's theorem and its corollary on decomposition into simple representations (Lecture 32), there are simple representations $S_1, \dots, S_r$ of $G$ over $k$, with $S_i \not\cong S_j$ for $i \neq j$, and integers $a_1, \dots, a_r \geq 1$ such that
>
> $$
> kG \cong S_1^{\oplus a_1} \oplus \dots \oplus S_r^{\oplus a_r} . \tag{12.2.1}
> $$
>
> For each $i$ let $d_i = \dim \operatorname{Hom}_G(S_i, S_i)$. Since $\mathrm{Id}_{S_i} \in \operatorname{Hom}_G(S_i, S_i)$ and $S_i \neq \{0\}$, $d_i \geq 1$.
>
> **Two facts on characters.** (i) If $\beta \colon V \to V'$ is an isomorphism of representations, then $\rho_{V'}(g) = \beta\, \rho_V(g)\, \beta^{-1}$ for all $g \in G$, and conjugate linear maps have the same trace, so $\chi_{V'} = \chi_V$. (ii) $kG$ is the permutation representation of $G$ acting on itself by left multiplication, so $\chi_{kG}(g)$ is the number of $h \in G$ with $gh = h$ (WS 19.1). Since $gh = h$ if and only if $g = e$,
>
> $$
> \chi_{kG}(e) = |G| , \qquad \chi_{kG}(g) = 0 \quad (g \neq e) .
> $$
>
> **$\dim \operatorname{Hom}_G(S, kG) = \dim S$.** Let $S$ be any finite-dimensional representation of $G$ over $k$. By the dimension formula (Worksheet 16, theorem), valid since $k \supseteq \mathbb{Q}$, and by (ii), only the term $g = e$ survives:
>
> $$
> \dim \operatorname{Hom}_G(S, kG) = \frac{1}{|G|} \sum_{g \in G} \chi_S(g^{-1})\, \chi_{kG}(g) = \frac{1}{|G|}\, \chi_S(e)\, |G| = \dim S , \tag{12.2.2}
> $$
>
> since $\rho_S(e) = \mathrm{Id}_S$ has trace $\dim S$. This is the computation of WS 19.2, carried out over $k$.
>
> **The same dimension from the decomposition.** The dimension formula shows that $\dim \operatorname{Hom}_G(S, W)$ depends only on the characters of $S$ and $W$; by (i) and (12.2.1), $kG$ and $\bigoplus_j S_j^{\oplus a_j}$ have the same character. Fix $i$, and write $S_i = \bigoplus_j S_j^{\oplus b_j}$ with $b_i = 1$ and $b_j = 0$ for $j \neq i$. Then WS 17.3 gives
>
> $$
> \dim \operatorname{Hom}_G(S_i, kG) = \dim \operatorname{Hom}_G\Big(S_i, \bigoplus_{j=1}^r S_j^{\oplus a_j}\Big) = \sum_{j=1}^r b_j\, a_j\, d_j = a_i\, d_i . \tag{12.2.3}
> $$
>
> **The multiplicities.** By (12.2.2) with $S = S_i$ and by (12.2.3), $a_i d_i = \dim S_i$. Since $d_i \geq 1$,
>
> $$
> a_i = \frac{\dim S_i}{d_i} = \frac{\dim S_i}{\dim \operatorname{Hom}_G(S_i, S_i)} .
> $$
>
> **Every simple representation occurs.** Let $S$ be a simple representation of $G$ over $k$, and suppose $S \not\cong S_i$ for all $i$. Then $S, S_1, \dots, S_r$ are pairwise non-isomorphic simple representations. Writing $S = S^{\oplus 1} \oplus \bigoplus_j S_j^{\oplus 0}$ and $\bigoplus_j S_j^{\oplus a_j} = S^{\oplus 0} \oplus \bigoplus_j S_j^{\oplus a_j}$, the dimension formula, (i), and WS 17.3 give
>
> $$
> \dim \operatorname{Hom}_G(S, kG) = \dim \operatorname{Hom}_G\Big(S, \bigoplus_{j=1}^r S_j^{\oplus a_j}\Big) = 1 \cdot 0 \cdot \dim \operatorname{Hom}_G(S, S) + \sum_{j=1}^r 0 \cdot a_j\, d_j = 0 .
> $$
>
> But by (12.2.2), $\dim \operatorname{Hom}_G(S, kG) = \dim S \geq 1$, since a simple representation is nonzero. This contradiction shows that every simple representation is isomorphic to some $S_i$. As the $S_i$ are pairwise non-isomorphic, $S_1, \dots, S_r$ lists each isomorphism class of simple representations exactly once.
>
> **Conclusion.** By (12.2.1) and the two preceding paragraphs, as $G$-representations,
>
> $$
> kG \cong \bigoplus_S S^{\oplus (\dim S / \dim \operatorname{Hom}_G(S, S))} ,
> $$
>
> where $S$ runs over the isomorphism classes of simple representations, each listed once.

^pf-75-8

The divisibility is the equation $a_id_i = \dim S_i$ of the proof. Over $\mathbb{C}$, $\dim\operatorname{Hom}_G(S, S) = 1$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]]) and the proposition is Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]].

> [!example] Example §75.4: $\mathbb{R}[\mathbb{Z}/4\mathbb{Z}]$, Explicitly
> Let $G = \mathbb{Z}/4\mathbb{Z}$ and $\mathbb{R}G$ the real regular representation, with basis $e_0, e_1, e_2, e_3$ and $h \cdot e_j = e_{h+j}$. Then
>
> $$
> \mathbb{R}G = U_+ \oplus U_- \oplus W, \quad U_\pm = \mathbb{R}(e_0 \pm e_1 + e_2 \pm e_3), \quad W = \operatorname{span}(e_0 - e_2,\ e_1 - e_3),
> $$
>
> with $G$ acting trivially on $U_+$, by $j \mapsto (-1)^j$ on $U_-$, and with $1$ acting on $W$ by the rotation by $\pi/2$ in the basis $(e_0 - e_2, e_1 - e_3)$; all three are simple.
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§75 The Regular Representation and Its Decomposition#^ex-75-1|§75.1]]; next Example [[§76 The Peter–Weyl Theorem#^ex-76-2|§76.2]].
>
> *Source: PS 12.2(2) · Lecture 40, board*

^ex-75-4

> [!proof]+ Proof
> *(As submitted.)* **The representation $\mathbb{R} G$.** Write $G = \mathbb{Z}/4\mathbb{Z} = \{0, 1, 2, 3\}$. Then $\mathbb{R} G$ is the real vector space with basis $e_0, e_1, e_2, e_3$, and $h \in G$ acts by $\rho(h) e_j = e_{h + j}$, indices taken mod $4$. Let $P = \rho(1)$. Then
>
> $$
> P e_0 = e_1 , \quad P e_1 = e_2 , \quad P e_2 = e_3 , \quad P e_3 = e_0 ,
> $$
>
> so in the basis $(e_0, e_1, e_2, e_3)$,
>
> $$
> P = \begin{pmatrix} 0 & 0 & 0 & 1 \\ 1 & 0 & 0 & 0 \\ 0 & 1 & 0 & 0 \\ 0 & 0 & 1 & 0 \end{pmatrix} .
> $$
>
> Since $\rho$ is a homomorphism and $h = 1 + \dots + 1$ ($h$ times) in $\mathbb{Z}/4\mathbb{Z}$,
>
> $$
> \rho(h) = \rho(1)^h = P^h \qquad (h = 0, 1, 2, 3) .
> $$
>
> **Subrepresentations.** A subspace $U \subseteq \mathbb{R} G$ is a subrepresentation if and only if $PU \subseteq U$. Indeed, if $U$ is a subrepresentation, then $PU = \rho(1) U \subseteq U$. Conversely, if $PU \subseteq U$, then by induction $P^h U \subseteq U$ for all $h \geq 0$, so $\rho(h) U = P^h U \subseteq U$ for every $h \in G$.
>
> **The one-dimensional subrepresentations.** By the criterion above, a line $\mathbb{R} v$ ($v \neq 0$) is a subrepresentation if and only if $Pv = \lambda v$ for some $\lambda \in \mathbb{R}$. In that case $v = P^4 v = \lambda^4 v$, so $\lambda^4 = 1$ and $\lambda = \pm 1$. For $v = c_0 e_0 + c_1 e_1 + c_2 e_2 + c_3 e_3$,
>
> $$
> Pv = c_3 e_0 + c_0 e_1 + c_1 e_2 + c_2 e_3 .
> $$
>
> If $Pv = v$, comparing coefficients gives $c_3 = c_0$, $c_0 = c_1$, $c_1 = c_2$, $c_2 = c_3$, so all $c_j$ are equal and $v$ is a multiple of
>
> $$
> v_+ = e_0 + e_1 + e_2 + e_3 .
> $$
>
> If $Pv = -v$, comparing coefficients gives $c_3 = -c_0$, $c_0 = -c_1$, $c_1 = -c_2$, $c_2 = -c_3$; hence $c_1 = -c_0$, $c_2 = -c_1 = c_0$, $c_3 = -c_2 = -c_0$, and $v$ is a multiple of
>
> $$
> v_- = e_0 - e_1 + e_2 - e_3 .
> $$
>
> Conversely $P v_+ = v_+$ and $P v_- = -v_-$. Let $U_+ = \mathbb{R} v_+$ and $U_- = \mathbb{R} v_-$. These are subrepresentations, simple since they are one-dimensional, on which $h \in G$ acts by $1$ and by $(-1)^h$ respectively. They are not isomorphic, since $\rho(1)$ acts on them by the different scalars $1$ and $-1$. Moreover, every nonzero $v \in \mathbb{R} G$ with $Pv = \lambda v$ for some $\lambda \in \mathbb{R}$ lies in $U_+ \cup U_-$.
>
> **The two-dimensional subrepresentation.** Let
>
> $$
> w_1 = e_0 - e_2 , \qquad w_2 = e_1 - e_3 , \qquad W = \operatorname{span}(w_1, w_2) .
> $$
>
> Then
>
> $$
> P w_1 = e_1 - e_3 = w_2 , \qquad P w_2 = e_2 - e_0 = -w_1 ,
> $$
>
> so $PW \subseteq W$ and $W$ is a subrepresentation; in the basis $(w_1, w_2)$, $\rho(1)$ acts on $W$ by the rotation $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.
>
> **$W$ is simple.** With respect to the standard inner product on $\mathbb{R} G = \mathbb{R}^4$, the vectors $v_+, v_-, w_1, w_2$ are nonzero and pairwise orthogonal. Hence $W \cap U_+ = W \cap U_- = \{0\}$. Since $\dim W = 2$, a nonzero proper subrepresentation of $W$ would be a line $\mathbb{R} v \subseteq W$ with $v \neq 0$ and $Pv = \lambda v$, $\lambda \in \mathbb{R}$; by the previous paragraph $v \in U_+ \cup U_-$, so $v \in W \cap (U_+ \cup U_-) = \{0\}$, a contradiction. Hence $W$ is simple. It is not isomorphic to $U_+$ or $U_-$, having a different dimension.
>
> **The decomposition.** The four pairwise orthogonal nonzero vectors $v_+, v_-, w_1, w_2$ are linearly independent, hence a basis of $\mathbb{R} G$. Therefore
>
> $$
> \mathbb{R} G = U_+ \oplus U_- \oplus W ,
> $$
>
> where $U_+ = \mathbb{R}(e_0 + e_1 + e_2 + e_3)$ is the trivial representation, $U_- = \mathbb{R}(e_0 - e_1 + e_2 - e_3)$ is the one-dimensional representation on which $1 \in \mathbb{Z}/4\mathbb{Z}$ acts by $-1$, and $W = \operatorname{span}(e_0 - e_2, e_1 - e_3)$ is the two-dimensional simple representation on which $1$ acts by rotation by $\pi/2$.

^pf-ex-75-4

These are the three simple real representations of $\mathbb{Z}/4\mathbb{Z}$ (Proposition [[§72 Representations of Cyclic Groups#^prop-72-10|§72.10]]), each once. That matches Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-8|§75.8]]: the rotation representation $W$ has $\dim\operatorname{Hom}_G(W, W) = 2$ (Example [[§72 Representations of Cyclic Groups#^ex-72-4|§72.4]]), so its multiplicity is $2/2 = 1$, while the one-dimensional ones have $1/1 = 1$.

**A second proof that there are no other simple real representations (Lecture 40, board).** Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-8|§75.8]] also gives the list of Proposition [[§72 Representations of Cyclic Groups#^prop-72-10|§72.10]] without the case analysis of its proof. Write $\mathbb{R}G \cong \bigoplus_S S^{\oplus a_S}$ as there, with every simple real representation $S$ occurring, $a_S \geq 1$. The three simple representations $U_+$, $U_-$, $W$ are pairwise non-isomorphic (their characters differ, Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]), so they contribute at least $1 + 1 + 2 = 4 = \dim \mathbb{R}G$ to the dimension. A fourth simple representation $S$, isomorphic to none of them, would add at least $\dim S \geq 1$, which is too much. So every simple real representation of $\mathbb{Z}/4\mathbb{Z}$ is isomorphic to $U_+$, $U_-$ or $W$.
