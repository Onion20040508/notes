---
type: section
subject: "[[Group Theory]]"
chapter: 13
section: 79
tags: [group-theory, math493]
---
← [[§78 Characters Separate Conjugacy Classes]] · ↑ [[· 13 The Regular Representation]]

*Stage: characters — Comparing invariants of the diagonal subgroup on both sides of Peter–Weyl shows again that the number of simple representations equals the number of conjugacy classes. It also gives column orthogonality: $\sum_i \chi_{S_i}(h_1)\overline{\chi_{S_i}(h_2)}$ is $|C_G(h_1)|$ or $0$.*

*Source: Worksheet 20, the last worksheet (printed sheet). Problem 20.1 was done in class in Lecture 39, in the worksheet session and then on the board (board page and transcript). Problems 20.2–20.3 were not done in class (the last two classes were review); their proofs are written out here, not from class.*

Throughout this section the field is $\mathbb{C}$, $G$ is a finite group, and $S_1, \ldots, S_r$ are its simple representations, each isomorphism class listed once; $\sum_S$ denotes the sum over $S = S_1, \ldots, S_r$. The Peter–Weyl theorem (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]) is an isomorphism

$$
\mathbb{C}G \cong \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i)
$$

of representations of $G \times G$, where $G \times G$ acts on $G$ by $(h_1, h_2) \star g = h_1gh_2^{-1}$ (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-1|§76.1]], Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]) and on $\operatorname{Hom}(S, S)$ by $(h_1, h_2) \ast \alpha = \rho_S(h_1) \circ \alpha \circ \rho_S(h_2^{-1})$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-3|§76.3]]). Worksheet 20 takes invariants and characters of both sides. Invariants under the diagonal copy of $G$ count the simple representations: the character table is square. This is the proof given in class (Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](4)); [[§78 Characters Separate Conjugacy Classes|§78]] proved the same statement from Problem 11.3 (Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-8|§78.8]]). Characters give the orthogonality of the columns of the character table, a sum over the simple representations, where row orthogonality (Proposition [[§71 The Character Table#^prop-71-7|§71.7]]) is a sum over the group.

## Counting Simple Representations

> [!definition] Definition §79.1: The Diagonal Subgroup
> Let $G$ be a group. The **diagonal subgroup** of $G \times G$ is
>
> $$
> \Delta = \{(g, g) : g \in G\} \subseteq G \times G.
> $$
>
> It is a subgroup isomorphic to $G$, through $g \mapsto (g, g)$: $(g, g)(h, h) = (gh, gh)$ and $(g, g)^{-1} = (g^{-1}, g^{-1})$ in the direct product (Definition [[§3 Basic Examples of Groups#^def-3-2|§3.2]]).
>
> *Source: WS 20.1 · Lecture 39*

^def-79-1

> [!definition] Definition §79.2: Invariant Vectors of a Subgroup
> Let $W$ be a representation of a group $\Gamma$, and let $H \subseteq \Gamma$ be a subgroup. Then $W$ is also a representation of $H$, in which only the elements of $H$ act: it is the pullback of $W$ along the inclusion $H \to \Gamma$ (Definition [[§73 The Character Table of S₄#^def-73-1|§73.1]]). Its invariant vectors (Definition [[§66 Invariant Vectors#^def-66-3|§66.3]]) are written
>
> $$
> W^H = \{w \in W : \rho_W(h)(w) = w \text{ for all } h \in H\}.
> $$
>
> *Source: Lecture 39*

^def-79-2

In this section $\Gamma = G \times G$ and $H = \Delta$. The first lemma was written on the board; the second was used there without comment, in the step $(\mathbb{C}G)^\Delta \cong \big(\bigoplus_i \operatorname{Hom}(S_i, S_i)\big)^\Delta$.

> [!theorem] Lemma §79.1: Invariants of a Direct Sum
> Let $H$ be a group and $V_1, \ldots, V_n$ representations of $H$ over the same field. In the direct sum $V_1 \oplus \cdots \oplus V_n$ (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]]),
>
> $$
> (V_1 \oplus V_2 \oplus \cdots \oplus V_n)^H = V_1^H \oplus V_2^H \oplus \cdots \oplus V_n^H,
> $$
>
> the subspace of the tuples $(v_1, \ldots, v_n)$ with $v_j \in V_j^H$ for every $j$. If the $V_j$ are finite-dimensional, then $\dim\,(V_1 \oplus \cdots \oplus V_n)^H = \dim V_1^H + \cdots + \dim V_n^H$.
>
> *Source: Lecture 39, board*

^lem-79-1

> [!proof]+ Proof
> *(The proof is filled in.)* $H$ acts on each coordinate, $h\,(v_1, \ldots, v_n) = (hv_1, \ldots, hv_n)$ (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]]). Two tuples are equal exactly when all their coordinates are equal, so $(v_1, \ldots, v_n)$ is fixed by $h$ if and only if $hv_j = v_j$ for every $j$. This holds for all $h \in H$ if and only if $v_j \in V_j^H$ for every $j$. The dimension of a direct sum is the sum of the dimensions of the summands.

^pf-79-1

*Uses:* [[§70 Schur's Lemma and Multiplicities#^def-70-1|Def. §70.1]]

> [!theorem] Lemma §79.2: Homomorphisms of Representations Preserve Invariant Vectors
> Let $H$ be a group and $T: V \to W$ a homomorphism of representations of $H$ (Definition [[§61 Representations and Subrepresentations#^def-61-4|§61.4]]).
>
> 1. $T(V^H) \subseteq W^H$.
> 2. If $T$ is an isomorphism of representations (Definition [[§61 Representations and Subrepresentations#^def-61-5|§61.5]]), then $T$ restricts to an isomorphism of vector spaces $V^H \to W^H$. In particular $\dim V^H = \dim W^H$ when these are finite.
>
> *Source: used on the Lecture 39, board · statement and proof not from lecture*

^lem-79-2

> [!proof]+ Proof
> **(1)** Let $v \in V^H$ and $h \in H$. Then $h\,T(v) = T(hv) = T(v)$, the first equality because $T$ is a homomorphism of representations and the second because $hv = v$. So $T(v) \in W^H$.
>
> **(2)** The inverse $T^{-1}: W \to V$ is linear, and it is a homomorphism of representations: for $w \in W$, applying $T$ to $h\,T^{-1}(w)$ gives $h\,T(T^{-1}(w)) = hw$, and applying $T$ to $T^{-1}(hw)$ gives $hw$ as well; $T$ is injective, so $T^{-1}(hw) = h\,T^{-1}(w)$. By (1) for $T$ and for $T^{-1}$, $T(V^H) \subseteq W^H$ and $T^{-1}(W^H) \subseteq V^H$. So the restrictions $V^H \to W^H$ of $T$ and $W^H \to V^H$ of $T^{-1}$ are linear maps inverse to each other.

^pf-79-2

> [!definition] Definition §79.3: Class Sums
> Let $G$ be a finite group and $C \subseteq G$ a conjugacy class (Definition [[§33 Conjugacy Classes#^def-33-1|§33.1]]). The **class sum** of $C$ is the element
>
> $$
> e_C = \sum_{x \in C} e_x
> $$
>
> of $\mathbb{C}G$.
>
> *Source: Lecture 39 · the name is not from lecture*

^def-79-3

> [!theorem] Proposition §79.3: Invariants of the Diagonal Subgroup
> Let $G$ be a finite group with $c$ conjugacy classes and with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. Let $\Delta$ be the diagonal subgroup (Definition [[§79 Consequences of the Peter–Weyl Theorem#^def-79-1|§79.1]]), and take the invariant vectors of $\Delta$ (Definition [[§79 Consequences of the Peter–Weyl Theorem#^def-79-2|§79.2]]) in the representations $\mathbb{C}G$ and $\operatorname{Hom}(S, S)$ of $G \times G$.
>
> 1. For each simple representation $S$, $\operatorname{Hom}(S, S)^\Delta = \operatorname{Hom}_G(S, S)$, as subspaces of $\operatorname{Hom}(S, S)$.
> 2. $\operatorname{Hom}(S, S)^\Delta = \mathbb{C}\,\mathrm{Id}_S$, so $\dim \operatorname{Hom}(S, S)^\Delta = 1$.
> 3. An element $\sum_x a_xe_x$ of $\mathbb{C}G$ lies in $(\mathbb{C}G)^\Delta$ if and only if $a_{hxh^{-1}} = a_x$ for all $x, h \in G$, that is, if and only if $x \mapsto a_x$ is constant on conjugacy classes. The class sums (Definition [[§79 Consequences of the Peter–Weyl Theorem#^def-79-3|§79.3]]) form a basis of $(\mathbb{C}G)^\Delta$, so $\dim (\mathbb{C}G)^\Delta = c$.
> 4. The Peter–Weyl map restricts to an isomorphism of vector spaces $(\mathbb{C}G)^\Delta \to \bigoplus_{i=1}^r \mathbb{C}\,\mathrm{Id}_{S_i}$, so $\dim (\mathbb{C}G)^\Delta = r$. Hence $r = c$: over $\mathbb{C}$, the number of isomorphism classes of simple representations of $G$ equals the number of conjugacy classes of $G$.
>
> *Source: WS 20.1 · Lecture 39*

^prop-79-3

> [!proof]+ Proof
> *Idea:* compute $\dim (\mathbb{C}G)^\Delta$ in two ways, in $\mathbb{C}G$ itself and on the other side of the Peter–Weyl isomorphism.
>
> *(The linear independence of the class sums is filled in.)* **(1)** By Definition [[§76 The Peter–Weyl Theorem#^def-76-3|§76.3]] with $h_1 = h_2 = g$, the element $(g, g)$ acts on $\operatorname{Hom}(S, S)$ by
>
> $$
> (g, g) \ast \alpha = \rho_S(g) \circ \alpha \circ \rho_S(g)^{-1},
> $$
>
> which is the action $g \ast \alpha$ of $g$ on the representation $\operatorname{Hom}(S, S)$ of $G$ (Definition [[§68 Homomorphisms Between Representations#^def-68-1|§68.1]] with $V = W = S$). So $\operatorname{Hom}(S, S)^\Delta = \operatorname{Hom}(S, S)^G$, and this is $\operatorname{Hom}_G(S, S)$ (WS 16.1, Proposition [[§68 Homomorphisms Between Representations#^prop-68-2|§68.2]](2)): $\rho_S(g) \circ \alpha \circ \rho_S(g)^{-1} = \alpha$ rearranges to $\rho_S(g) \circ \alpha = \alpha \circ \rho_S(g)$. The worksheet asks for an isomorphism; the two subspaces are equal.
>
> **(2)** By Schur's Lemma over $\mathbb{C}$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]]), $\operatorname{Hom}_G(S, S) = \mathbb{C}\,\mathrm{Id}_S$, of dimension $1$. Now use (1).
>
> **(3)** The element $(h, h)$ acts on the set $G$ by $(h, h) \star x = hxh^{-1}$ (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-1|§76.1]]), so $\Delta$ acts on $G$ by conjugation, and its orbits are the conjugacy classes. On $\mathbb{C}G$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]), substituting $y = hxh^{-1}$,
>
> $$
> (h, h) \star \sum_{x \in G} a_xe_x = \sum_{x \in G} a_x\,e_{hxh^{-1}} = \sum_{y \in G} a_{h^{-1}yh}\,e_y.
> $$
>
> This equals $\sum_y a_ye_y$ if and only if $a_{h^{-1}yh} = a_y$ for all $y$. So $\sum_x a_xe_x$ is fixed by every element of $\Delta$ if and only if $a_{h^{-1}yh} = a_y$ for all $y, h \in G$; replacing $h$ by $h^{-1}$, if and only if $a_{hyh^{-1}} = a_y$ for all $y, h$, that is, if and only if two conjugate elements always have the same coefficient. Such an element is $\sum_C a_C\,e_C$, the sum over the conjugacy classes $C$ with $a_C$ the common coefficient on $C$: one coefficient is chosen for each class. So the class sums span $(\mathbb{C}G)^\Delta$. Each class sum is $\Delta$-invariant, by the criterion just proved. They are linearly independent, because distinct conjugacy classes are disjoint, so distinct class sums involve disjoint sets of the basis vectors $e_x$, and no class is empty. This is the case $X = G$, with $\Delta \cong G$ acting by conjugation, of Corollary [[§66 Invariant Vectors#^cor-66-15|§66.15]](1): the invariant vectors of a permutation representation have the orbit sums as a basis.
>
> **(4)** $\mathrm{PW}$ is an isomorphism of representations of $G \times G$ (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]). The condition of Definition [[§61 Representations and Subrepresentations#^def-61-4|§61.4]] then holds for every element of $G \times G$, in particular for the elements of $\Delta$, so $\mathrm{PW}$ is an isomorphism of representations of $\Delta$. By Lemma [[§79 Consequences of the Peter–Weyl Theorem#^lem-79-2|§79.2]](2) it restricts to an isomorphism of vector spaces
>
> $$
> (\mathbb{C}G)^\Delta \to \Big(\bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i)\Big)^\Delta = \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i)^\Delta = \bigoplus_{i=1}^r \mathbb{C}\,\mathrm{Id}_{S_i},
> $$
>
> the first equality by Lemma [[§79 Consequences of the Peter–Weyl Theorem#^lem-79-1|§79.1]] and the second by (2). Each summand has dimension $1$, so
>
> $$
> \dim (\mathbb{C}G)^\Delta = \sum_{i=1}^r \dim \operatorname{Hom}(S_i, S_i)^\Delta = \sum_{i=1}^r 1 = r.
> $$
>
> By (3) the same dimension is $c$. So $r = c$.

^pf-79-3

*Uses:* [[§76 The Peter–Weyl Theorem#^def-76-3|Def. §76.3]], [[§68 Homomorphisms Between Representations#^def-68-1|Def. §68.1]], [[§68 Homomorphisms Between Representations#^prop-68-2|§68.2]], [[§70 Schur's Lemma and Multiplicities#^prop-70-9|§70.9]], [[§76 The Peter–Weyl Theorem#^lem-76-1|§76.1]], [[§76 The Peter–Weyl Theorem#^def-76-1|Def. §76.1]], [[§66 Invariant Vectors#^cor-66-15|§66.15]], [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]], [[§61 Representations and Subrepresentations#^def-61-4|Def. §61.4]], [[§79 Consequences of the Peter–Weyl Theorem#^lem-79-2|§79.2]], [[§79 Consequences of the Peter–Weyl Theorem#^lem-79-1|§79.1]]

Part (4) is the proof given in class that the character table is square. [[§78 Characters Separate Conjugacy Classes|§78]] proved $r = c$ from Problem 11.3, without the Peter–Weyl theorem (Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-8|§78.8]](2)). Part (1) of that theorem follows again from $r = c$: the characters $\chi_{S_1}, \ldots, \chi_{S_r}$ are linearly independent (Proposition [[§71 The Character Table#^prop-71-8|§71.8]]) in the space of class functions, which has dimension $c = r$ (Proposition [[§71 The Character Table#^prop-71-1|§71.1]]), so they form a basis of it.

![[m493-79-2.svg]]

*(Not from lecture; figure added.)* The diagonal subgroup acts on $S_3$ by conjugation, and its orbits are the three conjugacy classes. An element of $\mathbb{C}S_3$ is fixed by $\Delta$ exactly when its coefficients are constant on each class, so $(\mathbb{C}S_3)^\Delta$ has the three class sums as a basis.

> [!theorem] Proposition §79.4: The Peter–Weyl Map on Class Sums
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. Let $C_1, \ldots, C_r$ be the conjugacy classes of $G$, of which there are $r$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](4), and choose $g_j \in C_j$.
>
> 1. An element $x \in \mathbb{C}G$ lies in $(\mathbb{C}G)^\Delta$ if and only if $\phi_{S_i}(x)$ is a scalar multiple of $\mathrm{Id}_{S_i}$ for every $i$.
> 2. For all $i$ and $j$,
>
> $$
> \phi_{S_i}(e_{C_j}) = M_{ij}\,\mathrm{Id}_{S_i} \qquad\text{with}\qquad M_{ij} = \frac{|C_j|\,\chi_{S_i}(g_j)}{\dim S_i}.
> $$
>
> 3. The $r \times r$ matrix $M = (M_{ij})$ is invertible, and so is the character table (Definition [[§67 Characters of Representations#^def-67-2|§67.2]]) $X = \big(\chi_{S_i}(g_j)\big)_{i, j}$.
> 4. For each $i$ there is exactly one $\varepsilon_i \in (\mathbb{C}G)^\Delta$ with $\phi_{S_j}(\varepsilon_i) = \delta_{ij}\,\mathrm{Id}_{S_j}$ for all $j$, and $\varepsilon_1, \ldots, \varepsilon_r$ is a basis of $(\mathbb{C}G)^\Delta$.
>
> *Source: Lecture 39 (parts (1) and (4), and that the character table is a change of basis) · formula and proofs not from lecture*

^prop-79-4

> [!proof]+ Proof
> *Idea:* a class sum acts on a simple representation by a scalar, and the trace finds the scalar.
>
> **(1)** If $x \in (\mathbb{C}G)^\Delta$, then $\mathrm{PW}(x) = \big(\phi_{S_1}(x), \ldots, \phi_{S_r}(x)\big)$ lies in $\bigoplus_i \mathbb{C}\,\mathrm{Id}_{S_i}$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](4). Conversely, let every $\phi_{S_i}(x)$ be a scalar multiple of $\mathrm{Id}_{S_i}$. Then $\mathrm{PW}(x) \in \bigoplus_i \mathbb{C}\,\mathrm{Id}_{S_i}$, which is the image of $(\mathbb{C}G)^\Delta$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](4). So $\mathrm{PW}(x) = \mathrm{PW}(x')$ for some $x' \in (\mathbb{C}G)^\Delta$, and $x = x'$ because $\mathrm{PW}$ is injective (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]).
>
> **(2)** The class sum $e_{C_j}$ lies in $(\mathbb{C}G)^\Delta$ (Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](3)), so by (1) $\phi_{S_i}(e_{C_j}) = \lambda\,\mathrm{Id}_{S_i}$ for a scalar $\lambda$. By Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]], $\phi_{S_i}(e_{C_j}) = \sum_{x \in C_j} \rho_{S_i}(x)$. Taking the trace of both expressions,
>
> $$
> \lambda \dim S_i = \sum_{x \in C_j} \chi_{S_i}(x) = |C_j|\,\chi_{S_i}(g_j),
> $$
>
> because a character is constant on a conjugacy class (WS 18.1, Proposition [[§67 Characters of Representations#^prop-67-1|§67.1]](2)). A simple representation is not zero, so $\dim S_i \neq 0$ and $\lambda = M_{ij}$.
>
> **(3)** Let $\iota_i = (0, \ldots, 0, \mathrm{Id}_{S_i}, 0, \ldots, 0)$, with $\mathrm{Id}_{S_i}$ in the $i$-th place; $\iota_1, \ldots, \iota_r$ is a basis of $\bigoplus_i \mathbb{C}\,\mathrm{Id}_{S_i}$. By (2),
>
> $$
> \mathrm{PW}(e_{C_j}) = \big(M_{1j}\,\mathrm{Id}_{S_1}, \ldots, M_{rj}\,\mathrm{Id}_{S_r}\big) = \sum_{i=1}^r M_{ij}\,\iota_i.
> $$
>
> So $M$ is the matrix of the restriction of $\mathrm{PW}$ to $(\mathbb{C}G)^\Delta$, in the basis of the class sums (Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](3)) and the basis $\iota_1, \ldots, \iota_r$. The restriction is an isomorphism (Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](4)), so $M$ is invertible. Finally $M = DXE$ with the diagonal matrices $D = \operatorname{diag}(1/\dim S_i)$ and $E = \operatorname{diag}(|C_j|)$, which are invertible, so $X = D^{-1}ME^{-1}$ is invertible.
>
> **(4)** By Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]](4), $\mathrm{PW}$ restricts to an isomorphism of vector spaces $(\mathbb{C}G)^\Delta \to \bigoplus_j \mathbb{C}\,\mathrm{Id}_{S_j}$. The elements $\iota_1, \ldots, \iota_r$ of (3) form a basis of the target, and $\varepsilon_i$ is the preimage of $\iota_i$, which is exactly the element with $\phi_{S_j}(\varepsilon_i) = \delta_{ij}\,\mathrm{Id}_{S_j}$. The preimages of a basis under an isomorphism form a basis.

^pf-79-4

*Uses:* [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]], [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]], [[§76 The Peter–Weyl Theorem#^def-76-2|Def. §76.2]], [[§67 Characters of Representations#^prop-67-1|§67.1]]

> [!remark] Remark: Two Bases of the $\Delta$-Invariants
> The proof that $r = c$ describes the one space $(\mathbb{C}G)^\Delta$ in two ways. In the coordinates of $\mathbb{C}G$ it consists of the combinations of class sums. In terms of the simple representations it consists of the elements that act on every $S_i$ by a scalar, with the basis $\varepsilon_1, \ldots, \varepsilon_r$ of elements that act by $1$ on one $S_i$ and by $0$ on the others (Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-4|§79.4]](1), (4)). The two bases are of very different kinds, and the theorem says that they have the same number of elements. The character table is the change of basis between them, up to the factors $|C_j|$ and $1/\dim S_i$ (Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-4|§79.4]](2)–(3)).
>
> *Source: Lecture 39*

^rem-79-1

> [!example] Example §79.1: The Two Bases of $(\mathbb{C}S_3)^\Delta$
> $S_3$ has the conjugacy classes $\{e\}$, the three transpositions $T$ and the two $3$-cycles $R$, and the simple representations trivial, sign and $U$, with characters $(1, 1, 1)$, $(1, -1, 1)$ and $(2, 0, -1)$ on these classes (Example [[§70 Schur's Lemma and Multiplicities#^ex-70-1|§70.1]]).
>
> 1. *The matrix $M$.* With the rows trivial, sign, $U$ and the columns $e_{\{e\}} = e_e$, $e_T$, $e_R$, Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-4|§79.4]](2) gives
>
> $$
> M = \begin{pmatrix} \frac{1 \cdot 1}{1} & \frac{3 \cdot 1}{1} & \frac{2 \cdot 1}{1} \\[3pt] \frac{1 \cdot 1}{1} & \frac{3 \cdot (-1)}{1} & \frac{2 \cdot 1}{1} \\[3pt] \frac{1 \cdot 2}{2} & \frac{3 \cdot 0}{2} & \frac{2 \cdot (-1)}{2} \end{pmatrix} = \begin{pmatrix} 1 & 3 & 2 \\ 1 & -3 & 2 \\ 1 & 0 & -1 \end{pmatrix}.
> $$
>
> So the sum of the three transpositions acts by $3$ on the trivial representation, by $-3$ on the sign representation and by $0$ on $U$; the sum of the two $3$-cycles acts by $2$, $2$ and $-1$.
>
> 2. *A direct check on $U$.* For $v = (x_1, x_2, x_3) \in U$, every coordinate of $v + (1\,2\,3)v + (1\,3\,2)v$ is $x_1 + x_2 + x_3 = 0$, so $e_R$ acts on $U$ by $v \mapsto (1\,2\,3)v + (1\,3\,2)v = -v$.
> 3. *$M$ is invertible.* Expanding along the first row, $\det M = 1 \cdot (3 - 0) - 3 \cdot (-1 - 2) + 2 \cdot (0 + 3) = 18$.
> 4. *The second basis* (Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-4|§79.4]](4)). The elements
>
> $$
> \varepsilon_{\mathrm{triv}} = \tfrac{1}{6}(e_e + e_T + e_R), \qquad \varepsilon_{\mathrm{sign}} = \tfrac{1}{6}(e_e - e_T + e_R), \qquad \varepsilon_U = \tfrac{1}{3}(2e_e - e_R)
> $$
>
> act by $1$ on the representation named and by $0$ on the other two: by the rows of $M$, $\varepsilon_{\mathrm{triv}}$ acts by $\tfrac{1}{6}(1 + 3 + 2) = 1$, $\tfrac{1}{6}(1 - 3 + 2) = 0$, $\tfrac{1}{6}(1 + 0 - 1) = 0$; $\varepsilon_{\mathrm{sign}}$ by $\tfrac{1}{6}(1 - 3 + 2) = 0$, $\tfrac{1}{6}(1 + 3 + 2) = 1$, $\tfrac{1}{6}(1 - 0 - 1) = 0$; $\varepsilon_U$ by $\tfrac{1}{3}(2 - 2) = 0$, $\tfrac{1}{3}(2 - 2) = 0$, $\tfrac{1}{3}(2 + 1) = 1$. Their sum is $e_e$, which acts as the identity on every representation.
>
> *$S_3$ thread:* previous Example [[§78 Characters Separate Conjugacy Classes#^ex-78-1|§78.1]]; next Example [[§79 Consequences of the Peter–Weyl Theorem#^ex-79-2|§79.2]].
>
> *Source: not from lecture*

^ex-79-1

![[m493-79-3.svg]]

*(Not from lecture; figure added.)* The two descriptions of $(\mathbb{C}S_3)^\Delta$. On the left, an element of $\mathbb{C}S_3$ with coefficients constant on the conjugacy classes; on the right, its image under the Peter–Weyl map, a scalar on each simple representation. The matrix that takes the three coefficients to the three scalars is the character table with the column of a class multiplied by its size and the row of a representation divided by its dimension.

## Column Orthogonality

> [!theorem] Proposition §79.5: Column Orthogonality for Non-Conjugate Elements
> Let $G$ be a finite group and $h_1, h_2 \in G$ elements which are *not* conjugate.
>
> 1. The character of the representation $\mathbb{C}G$ of $G \times G$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]) satisfies $\chi_{\mathbb{C}G}(h_1, h_2) = 0$.
> 2. For every simple representation $S$, the character of the representation $\operatorname{Hom}(S, S)$ of $G \times G$ is $\chi_{\operatorname{Hom}(S, S)}(h_1, h_2) = \chi_S(h_1)\,\chi_S(h_2^{-1})$.
> 3. $\displaystyle\sum_S \chi_S(h_1)\,\chi_S(h_2^{-1}) = 0$.
> 4. Equivalently, $\sum_S \chi_S(h_1)\,\overline{\chi_S(h_2)} = 0$: in the character table, the columns of $h_1$ and of $h_2$ are orthogonal vectors of $\mathbb{C}^r$ for the standard Hermitian product. This is why (3) is called column orthogonality.
>
> *Source: WS 20.2 · proofs not from lecture*

^prop-79-5

> [!proof]+ Proof
> *Idea:* take characters of both sides of the Peter–Weyl isomorphism at $(h_1, h_2)$; on the left, count the fixed points of the two-sided action.
>
> *(Worksheet 20.2 was not done in class; the proof is written out here.)* **(1)** $\mathbb{C}G$ is the permutation representation of $G \times G$ acting on the set $G$ by $(h_1, h_2) \star g = h_1gh_2^{-1}$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]), so $\chi_{\mathbb{C}G}(h_1, h_2)$ is the number of $g \in G$ fixed by $(h_1, h_2)$ (Lemma [[§66 Invariant Vectors#^lem-66-14|§66.14]]). Now
>
> $$
> h_1gh_2^{-1} = g \iff h_1g = gh_2 \iff h_1 = gh_2g^{-1},
> $$
>
> so a fixed point $g$ would conjugate $h_2$ to $h_1$. As $h_1$ and $h_2$ are not conjugate, there is none, and $\chi_{\mathbb{C}G}(h_1, h_2) = 0$.
>
> **(2)** This is Corollary [[§76 The Peter–Weyl Theorem#^cor-76-2|§76.2]] for $V = S$.
>
> **(3)** By the Peter–Weyl theorem (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]), $\mathbb{C}G \cong \bigoplus_S \operatorname{Hom}(S, S)$ as representations of $G \times G$. Isomorphic representations have the same character (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]), and the character of an external direct sum is the sum of the characters (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]](2)). So
>
> $$
> \chi_{\mathbb{C}G}(h_1, h_2) = \sum_S \chi_{\operatorname{Hom}(S, S)}(h_1, h_2) = \sum_S \chi_S(h_1)\,\chi_S(h_2^{-1})
> $$
>
> by (2), and the left side is $0$ by (1).
>
> **(4)** Over $\mathbb{C}$, $\chi_S(h_2^{-1}) = \overline{\chi_S(h_2)}$ (Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]]), so (3) says $\sum_{i=1}^r \chi_{S_i}(h_1)\,\overline{\chi_{S_i}(h_2)} = 0$. The vector $(\chi_{S_1}(h), \ldots, \chi_{S_r}(h))$ is the column of $h$ in the character table (Definition [[§67 Characters of Representations#^def-67-2|§67.2]]), and the sum is the standard Hermitian product of the columns of $h_1$ and $h_2$. The rows are orthogonal too (Proposition [[§71 The Character Table#^prop-71-7|§71.7]]), but for the pairing weighted by the class sizes; the columns need no weights.

^pf-79-5

*Uses:* [[§76 The Peter–Weyl Theorem#^def-76-1|Def. §76.1]], [[§66 Invariant Vectors#^lem-66-14|§66.14]], [[§76 The Peter–Weyl Theorem#^cor-76-2|§76.2]], [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]], [[§67 Characters of Representations#^lem-67-5|§67.5]], [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]], [[§67 Characters of Representations#^cor-67-7|§67.7]], [[§67 Characters of Representations#^def-67-2|Def. §67.2]], [[§71 The Character Table#^prop-71-7|§71.7]]

The worksheet's hint for (1) is to compute the character of a permutation representation by counting fixed points (Lemma [[§66 Invariant Vectors#^lem-66-14|§66.14]]). Part (2) does not use that $h_1$ and $h_2$ are not conjugate.

> [!theorem] Proposition §79.6: Column Orthogonality for Conjugate Elements
> Let $G$ be a finite group, $h_1, h_2 \in G$ conjugate elements, $C$ the conjugacy class of $h_1$ (and so of $h_2$), and $C_G(h_1)$ the centralizer of $h_1$ (Definition [[§34 Conjugation as an Action and the Class Equation#^def-34-1|§34.1]]).
>
> 1. $|C| = |G|/|C_G(h_1)|$.
> 2. $\chi_{\mathbb{C}G}(h_1, h_2) = |C_G(h_1)|$.
> 3. $\displaystyle\sum_S \chi_S(h_1)\,\chi_S(h_2^{-1}) = \frac{|G|}{|C|}$.
>
> *Source: WS 20.3 · proofs not from lecture*

^prop-79-6

> [!proof]+ Proof
> *Idea:* the fixed points of $(h_1, h_2)$ on $G$ are the $g$ with $gh_2g^{-1} = h_1$, a coset of the centralizer of $h_2$.
>
> *(Worksheet 20.3 was not done in class; the proof is written out here.)* **(1)** This is Corollary [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]]: $|\operatorname{Conj}(h_1)| \cdot |C_G(h_1)| = |G|$, and $\operatorname{Conj}(h_1) = C$.
>
> **(2)** As in the proof of Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]](1), $\chi_{\mathbb{C}G}(h_1, h_2)$ is the number of $g \in G$ with $gh_2g^{-1} = h_1$. Since $h_1$ and $h_2$ are conjugate, there is a $g_0$ with $g_0h_2g_0^{-1} = h_1$. For $g \in G$,
>
> $$
> gh_2g^{-1} = h_1 = g_0h_2g_0^{-1} \iff (g_0^{-1}g)\,h_2\,(g_0^{-1}g)^{-1} = h_2 \iff g_0^{-1}g \in C_G(h_2) \iff g \in g_0\,C_G(h_2).
> $$
>
> So the fixed points form the coset $g_0C_G(h_2)$, which has $|C_G(h_2)|$ elements. By (1) for $h_2$, which also has the conjugacy class $C$, $|C_G(h_2)| = |G|/|C| = |C_G(h_1)|$.
>
> **(3)** As in the proof of Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]](3), $\sum_S \chi_S(h_1)\,\chi_S(h_2^{-1}) = \chi_{\mathbb{C}G}(h_1, h_2)$, which is $|C_G(h_1)| = |G|/|C|$ by (2) and (1).

^pf-79-6

*Uses:* [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]], [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]]

The worksheet's hint for (1), “think back to early in the course”, points to orbit–stabilizer for the conjugation action (Problem Set 3).

**Transcription note.** Worksheet 20 writes $N(h_1) = \{g \in h_1 : gh_1g^{-1} = h_1\}$; read $g \in G$. This is the centralizer, written $C_G(h_1)$ in these notes; the letter $N$ is not the normalizer here.

> [!theorem] Theorem §79.7: Column Orthogonality
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once, and let $h_1, h_2 \in G$. Then
>
> $$
> \sum_{i=1}^r \chi_{S_i}(h_1)\,\overline{\chi_{S_i}(h_2)} = \begin{cases} |C_G(h_1)| & \text{if } h_1 \text{ and } h_2 \text{ are conjugate,} \\ 0 & \text{otherwise.} \end{cases}
> $$
>
> *Source: WS 20.2–20.3 · combined form not from lecture*

^thm-79-7

> [!proof]+ Proof
> *(Assembles WS 20.2–20.3, Propositions [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]] and [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-6|§79.6]].)* By Complex Characters under Inversion (WS 16.5, Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]]), $\chi_{S_i}(h_2^{-1}) = \overline{\chi_{S_i}(h_2)}$, so the left side is $\sum_S \chi_S(h_1)\chi_S(h_2^{-1})$. If $h_1$ and $h_2$ are not conjugate, this is $0$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]](3). If they are conjugate, it is $|G|/|C|$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-6|§79.6]](3), and $|G|/|C| = |C_G(h_1)|$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-6|§79.6]](1).

^pf-79-7

*Uses:* [[§67 Characters of Representations#^cor-67-7|§67.7]], [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]], [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-6|§79.6]]

> [!proof]+ Second proof (independent of Worksheet 20)
> *(Not from class.)* Let $g_1, \ldots, g_c$ represent the conjugacy classes $C_1, \ldots, C_c$. By Theorem [[§78 Characters Separate Conjugacy Classes#^thm-78-8|§78.8]], $r = c$, so $X = \big(\chi_{S_i}(g_j)\big)_{i, j}$ is a square $c \times c$ matrix. Let $D$ be the diagonal matrix with entries $D_{jj} = |C_j|/|G|$. By the orthogonality of the rows over $\mathbb{C}$ (Proposition [[§71 The Character Table#^prop-71-7|§71.7]](2)) and $\chi(g^{-1}) = \overline{\chi(g)}$ (Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]]),
>
> $$
> \sum_{j=1}^c \overline{X_{ij}}\,D_{jj}\,X_{kj} = \frac{1}{|G|}\sum_{j=1}^c |C_j|\,\chi_{S_i}(g_j^{-1})\,\chi_{S_k}(g_j) = \langle \chi_{S_i}, \chi_{S_k} \rangle = \begin{cases} 1 & i = k, \\ 0 & i \neq k, \end{cases}
> $$
>
> that is, $\overline{X}\,(DX^T) = I$. For square matrices a one-sided inverse is a two-sided inverse, so also $(DX^T)\,\overline{X} = I$:
>
> $$
> \sum_{i=1}^c D_{jj}\,X_{ij}\,\overline{X_{il}} = \begin{cases} 1 & j = l, \\ 0 & j \neq l, \end{cases} \qquad\text{that is,}\qquad \sum_{i=1}^c \chi_{S_i}(g_j)\,\overline{\chi_{S_i}(g_l)} = \begin{cases} |G|/|C_j| & j = l, \\ 0 & j \neq l. \end{cases}
> $$
>
> Characters are class functions, so for $h_1 \in C_j$ and $h_2 \in C_l$ the left side is the sum in the theorem. Finally $|G|/|C_j| = |C_G(h_1)|$ (Corollary [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]]).

^pf-79-7-2

*Uses:* [[§78 Characters Separate Conjugacy Classes#^thm-78-8|§78.8]], [[§71 The Character Table#^prop-71-7|§71.7]], [[§67 Characters of Representations#^cor-67-7|§67.7]], [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]]

> [!example] Example §79.2: Column Orthogonality for $S_3$
> The character table of $S_3$ (Example [[§70 Schur's Lemma and Multiplicities#^ex-70-1|§70.1]]) has the rows trivial $(1, 1, 1)$, sign $(1, -1, 1)$ and $U$ $(2, 0, -1)$ on the classes of $e$, of the transpositions and of the $3$-cycles. The columns are
>
> $$
> c_e = (1, 1, 2), \qquad c_{(1\,2)} = (1, -1, 0), \qquad c_{(1\,2\,3)} = (1, 1, -1).
> $$
>
> All values are real, so the complex conjugate in Theorem [[§79 Consequences of the Peter–Weyl Theorem#^thm-79-7|§79.7]] has no effect.
>
> 1. *Different columns.* $c_e \cdot c_{(1\,2)} = 1 - 1 + 0 = 0$, $c_e \cdot c_{(1\,2\,3)} = 1 + 1 - 2 = 0$, $c_{(1\,2)} \cdot c_{(1\,2\,3)} = 1 - 1 + 0 = 0$.
> 2. *A column with itself.* $c_e \cdot c_e = 1 + 1 + 4 = 6 = |C_{S_3}(e)|$; $c_{(1\,2)} \cdot c_{(1\,2)} = 1 + 1 + 0 = 2 = |C_{S_3}((1\,2))|$, the centralizer being $\{e, (1\,2)\}$; $c_{(1\,2\,3)} \cdot c_{(1\,2\,3)} = 1 + 1 + 1 = 3 = |C_{S_3}((1\,2\,3))|$, the centralizer being $\{e, (1\,2\,3), (1\,3\,2)\}$.
>
> The class sizes $1$, $3$, $2$ are $6/6$, $6/2$, $6/3$, as Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-6|§79.6]](1) says. The plain dot product of columns works here; for the rows, the orthogonality relation (Proposition [[§71 The Character Table#^prop-71-7|§71.7]]) needs the class sizes as weights.
> *$S_3$ thread:* previous Example [[§79 Consequences of the Peter–Weyl Theorem#^ex-79-1|§79.1]].
>
> *Source: not from lecture*

^ex-79-2

![[m493-79-1.svg]]

*(Not from lecture; figure added.)* Rows and columns of the character table of $S_3$. Row orthogonality sums over the group, so each column is weighted by its class size; column orthogonality sums over the simple representations, with no weights, and a column paired with itself gives the order of the centralizer, $|G|/|C|$.
