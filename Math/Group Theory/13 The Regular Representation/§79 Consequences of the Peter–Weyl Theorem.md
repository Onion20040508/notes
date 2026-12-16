---
type: section
subject: "[[Group Theory]]"
chapter: 13
section: 79
tags: [group-theory, math493]
---
← [[§78 Characters Separate Conjugacy Classes]] · ↑ [[· 13 The Regular Representation]]

*Stage: characters — Comparing invariants of the diagonal subgroup on both sides of Peter–Weyl shows again that the number of simple representations equals the number of conjugacy classes. It also gives column orthogonality: $\sum_i \chi_{S_i}(h_1)\overline{\chi_{S_i}(h_2)}$ is $|C_G(h_1)|$ or $0$. The section ends with the matrix entries of the simple representations as a basis of functions on $G$, and with Fourier series as the character theory of the circle.*

*Source: Worksheet 20, the last worksheet (printed sheet). Problem 20.1 was done in class in Lecture 39, in the worksheet session and then on the board (board page and transcript). Problems 20.2–20.3 were done in the last lecture, Lecture 41, together with the examples of $S_3$ and $\mathbb{Z}/4\mathbb{Z}$; that lecture ended with matrix entries as a basis of functions on $G$, the circle and the orthogonal group $O(2)$ (the last subsection).*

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

> [!remark] Remark: Computing Both Sides of Peter–Weyl
> The Peter–Weyl isomorphism $\mathbb{C}G \cong \bigoplus_i \operatorname{Hom}(S_i, S_i)$ of representations of $G \times G$ (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]) lets anything computed from a representation be computed on both sides and compared:
>
> 1. *dimensions*: $|G| = \sum_i (\dim S_i)^2$ (WS 19.4, Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]]);
> 2. *invariants of the diagonal subgroup $\Delta$*: the number of conjugacy classes equals the number of simple representations (WS 20.1, Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-3|§79.3]]);
> 3. *characters*: column orthogonality (WS 20.2–20.3, this subsection).
>
> *Source: Lecture 41*

^rem-79-2

> [!theorem] Proposition §79.5: Column Orthogonality for Non-Conjugate Elements
> Let $G$ be a finite group and $h_1, h_2 \in G$ elements which are *not* conjugate.
>
> 1. The character of the representation $\mathbb{C}G$ of $G \times G$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]) satisfies $\chi_{\mathbb{C}G}(h_1, h_2) = 0$.
> 2. For every simple representation $S$, the character of the representation $\operatorname{Hom}(S, S)$ of $G \times G$ is $\chi_{\operatorname{Hom}(S, S)}(h_1, h_2) = \chi_S(h_1)\,\chi_S(h_2^{-1})$.
> 3. $\displaystyle\sum_S \chi_S(h_1)\,\chi_S(h_2^{-1}) = 0$.
> 4. Equivalently, $\sum_S \chi_S(h_1)\,\overline{\chi_S(h_2)} = 0$: in the character table, the columns of $h_1$ and of $h_2$ are orthogonal vectors of $\mathbb{C}^r$ for the standard Hermitian product. This is why (3) is called column orthogonality.
>
> *Source: WS 20.2 · Lecture 41, board*

^prop-79-5

> [!proof]+ Proof
> *Idea:* take characters of both sides of the Peter–Weyl isomorphism at $(h_1, h_2)$; on the left, count the fixed points of the two-sided action.
>
> *(Lecture 41, board.)* **(1)** $\mathbb{C}G$ is the permutation representation of $G \times G$ acting on the set $G$ by $(h_1, h_2) \star g = h_1gh_2^{-1}$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]), so $\chi_{\mathbb{C}G}(h_1, h_2)$ is the number of $g \in G$ fixed by $(h_1, h_2)$ (Lemma [[§66 Invariant Vectors#^lem-66-14|§66.14]]). Now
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

> [!theorem] Lemma §79.6: Elements Carrying One Point to Another
> Let a group $G$ act on a set $X$ (Definition [[§25 Actions#^def-25-1|§25.1]]), and let $x, y \in X$.
>
> 1. If $y$ is not in the orbit of $x$, no $h \in G$ satisfies $h \star x = y$.
> 2. If $h_0 \star x = y$, then
>
> $$
> \{h \in G : h \star x = y\} = h_0\operatorname{Stab}(x) = \operatorname{Stab}(y)\,h_0,
> $$
>
> so, for finite $G$, the number of such $h$ is $|\operatorname{Stab}(x)| = |\operatorname{Stab}(y)|$.
>
> *Source: Lecture 41, board*

^lem-79-6

> [!proof]+ Proof
> *Idea:* to carry $x$ to $y$, first fix $x$ and then move it with $h_0$, or first move it with $h_0$ and then fix $y$.
>
> *(Lecture 41, board.)* **(1)** If $h \star x = y$, then $y$ lies in the orbit $Gx$ (Definition [[§27 Orbits#^def-27-1|§27.1]]).
>
> **(2)** For $h \in G$, using the action axioms,
>
> $$
> h \star x = y = h_0 \star x \iff (h_0^{-1}h) \star x = x \iff h_0^{-1}h \in \operatorname{Stab}(x) \iff h \in h_0\operatorname{Stab}(x),
> $$
>
> and
>
> $$
> h \star x = y \iff (hh_0^{-1}) \star y = h \star (h_0^{-1} \star y) = h \star x = y \iff hh_0^{-1} \in \operatorname{Stab}(y) \iff h \in \operatorname{Stab}(y)\,h_0,
> $$
>
> where $h_0^{-1} \star y = x$ because $h_0 \star x = y$. Left multiplication by $h_0$ is a bijection $\operatorname{Stab}(x) \to h_0\operatorname{Stab}(x)$, and right multiplication by $h_0$ a bijection $\operatorname{Stab}(y) \to \operatorname{Stab}(y)\,h_0$; so all three sets have $|\operatorname{Stab}(x)| = |\operatorname{Stab}(y)|$ elements.

^pf-79-6

*Uses:* [[§27 Orbits#^def-27-1|Def. §27.1]]

![[m493-79-4.svg]]

*(Not from lecture; figure added.)* The map $h \mapsto h \star x$ from $G$ onto the orbit of $x$. Its fibres are the left cosets of $\operatorname{Stab}(x)$, one over each point of the orbit; the fibre over $y = h_0 \star x$ is $h_0\operatorname{Stab}(x)$, so every point of the orbit is reached by exactly $|\operatorname{Stab}(x)|$ elements. This is orbit–stabilizer (Theorem [[§30 Orbit–Stabilizer#^thm-30-3|§30.3]]) read one fibre at a time.

> [!theorem] Proposition §79.7: Column Orthogonality for Conjugate Elements
> Let $G$ be a finite group, $h_1, h_2 \in G$ conjugate elements, $C$ the conjugacy class of $h_1$ (and so of $h_2$), and $C_G(h_1)$ the centralizer of $h_1$ (Definition [[§34 Conjugation as an Action and the Class Equation#^def-34-1|§34.1]]).
>
> 1. $|C| = |G|/|C_G(h_1)|$.
> 2. $\chi_{\mathbb{C}G}(h_1, h_2) = |C_G(h_1)|$.
> 3. $\displaystyle\sum_S \chi_S(h_1)\,\chi_S(h_2^{-1}) = \frac{|G|}{|C|}$.
>
> *Source: WS 20.3 · Lecture 41, board*

^prop-79-7

> [!proof]+ Proof
> *Idea:* the fixed points of $(h_1, h_2)$ on $G$ are the $g$ with $gh_2g^{-1} = h_1$, a coset of the centralizer of $h_2$.
>
> *(Lecture 41, board.)* **(1)** This is Corollary [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]]: $|\operatorname{Conj}(h_1)| \cdot |C_G(h_1)| = |G|$, and $\operatorname{Conj}(h_1) = C$.
>
> **(2)** As in the proof of Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]](1), $\chi_{\mathbb{C}G}(h_1, h_2)$ is the number of $g \in G$ with $gh_2g^{-1} = h_1$. Since $h_1$ and $h_2$ are conjugate, there is a $g_0$ with $g_0h_2g_0^{-1} = h_1$. For $g \in G$,
>
> $$
> gh_2g^{-1} = h_1 = g_0h_2g_0^{-1} \iff (g_0^{-1}g)\,h_2\,(g_0^{-1}g)^{-1} = h_2 \iff g_0^{-1}g \in C_G(h_2) \iff g \in g_0\,C_G(h_2).
> $$
>
> So the fixed points form the coset $g_0C_G(h_2)$, which has $|C_G(h_2)|$ elements. This is Lemma [[§79 Consequences of the Peter–Weyl Theorem#^lem-79-6|§79.6]] for the conjugation action $g \star x = gxg^{-1}$ of $G$ on itself, with $x = h_2$, $y = h_1$ and $\operatorname{Stab}(h_2) = C_G(h_2)$. By (1) for $h_2$, which also has the conjugacy class $C$, $|C_G(h_2)| = |G|/|C| = |C_G(h_1)|$.
>
> Equivalently, substitute $h_2=g_0^{-1}h_1g_0$ to count with the centralizer of $h_1$ directly. Then
>
> $$
> gh_2g^{-1}=h_1 \iff (gg_0^{-1})h_1(gg_0^{-1})^{-1}=h_1 \iff gg_0^{-1}\in C_G(h_1).
> $$
>
> Thus the same set is the right coset $C_G(h_1)g_0$. Choosing $g_0$ singles out one conjugating element, and left multiplication by elements of $C_G(h_1)$ produces all of them exactly once.
>
> **(3)** As in the proof of Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]](3), $\sum_S \chi_S(h_1)\,\chi_S(h_2^{-1}) = \chi_{\mathbb{C}G}(h_1, h_2)$, which is $|C_G(h_1)| = |G|/|C|$ by (2) and (1).

^pf-79-7

*Uses:* [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]], [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]], [[§79 Consequences of the Peter–Weyl Theorem#^lem-79-6|§79.6]]

The worksheet's hint for (1), “think back to early in the course”, points to orbit–stabilizer for the conjugation action (Problem Set 3).

**Transcription note.** Worksheet 20 writes $N(h_1) = \{g \in h_1 : gh_1g^{-1} = h_1\}$; read $g \in G$. This is the centralizer, written $C_G(h_1)$ in these notes; the letter $N$ is not the normalizer here.

> [!theorem] Theorem §79.8: Column Orthogonality
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once, and let $h_1, h_2 \in G$. Then
>
> $$
> \sum_{i=1}^r \chi_{S_i}(h_1)\,\overline{\chi_{S_i}(h_2)} = \begin{cases} |C_G(h_1)| & \text{if } h_1 \text{ and } h_2 \text{ are conjugate,} \\ 0 & \text{otherwise.} \end{cases}
> $$
>
> *Source: WS 20.2–20.3 · Lecture 41*

^thm-79-8

> [!proof]+ Proof
> *(Assembles WS 20.2–20.3, Propositions [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]] and [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-7|§79.7]].)* By Complex Characters under Inversion (WS 16.5, Corollary [[§67 Characters of Representations#^cor-67-7|§67.7]]), $\chi_{S_i}(h_2^{-1}) = \overline{\chi_{S_i}(h_2)}$, so the left side is $\sum_S \chi_S(h_1)\chi_S(h_2^{-1})$. If $h_1$ and $h_2$ are not conjugate, this is $0$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]](3). If they are conjugate, it is $|G|/|C|$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-7|§79.7]](3), and $|G|/|C| = |C_G(h_1)|$ by Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-7|§79.7]](1).

^pf-79-8

*Uses:* [[§67 Characters of Representations#^cor-67-7|§67.7]], [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-5|§79.5]], [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-7|§79.7]]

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

^pf-79-8-2

*Uses:* [[§78 Characters Separate Conjugacy Classes#^thm-78-8|§78.8]], [[§71 The Character Table#^prop-71-7|§71.7]], [[§67 Characters of Representations#^cor-67-7|§67.7]], [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]]

> [!example] Example §79.2: Column Orthogonality for $S_3$
> The character table of $S_3$ (Example [[§70 Schur's Lemma and Multiplicities#^ex-70-1|§70.1]]) has the rows trivial $(1, 1, 1)$, sign $(1, -1, 1)$ and $U$ $(2, 0, -1)$ on the classes of $e$, of the transpositions and of the $3$-cycles. The columns are
>
> $$
> c_e = (1, 1, 2), \qquad c_{(1\,2)} = (1, -1, 0), \qquad c_{(1\,2\,3)} = (1, 1, -1).
> $$
>
> All values are real, so the complex conjugate in Theorem [[§79 Consequences of the Peter–Weyl Theorem#^thm-79-8|§79.8]] has no effect.
>
> 1. *Different columns.* $c_e \cdot c_{(1\,2)} = 1 - 1 + 0 = 0$, $c_e \cdot c_{(1\,2\,3)} = 1 + 1 - 2 = 0$, $c_{(1\,2)} \cdot c_{(1\,2\,3)} = 1 - 1 + 0 = 0$.
> 2. *A column with itself.* $c_e \cdot c_e = 1 + 1 + 4 = 6 = |C_{S_3}(e)|$; $c_{(1\,2)} \cdot c_{(1\,2)} = 1 + 1 + 0 = 2 = |C_{S_3}((1\,2))|$, the centralizer being $\{e, (1\,2)\}$; $c_{(1\,2\,3)} \cdot c_{(1\,2\,3)} = 1 + 1 + 1 = 3 = |C_{S_3}((1\,2\,3))|$, the centralizer being $\{e, (1\,2\,3), (1\,3\,2)\}$.
>
> The class sizes $1$, $3$, $2$ are $6/6$, $6/2$, $6/3$, as Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-7|§79.7]](1) says. The plain dot product of columns works here; for the rows, the orthogonality relation (Proposition [[§71 The Character Table#^prop-71-7|§71.7]]) needs the class sizes as weights.
>
> For example, the trivial and sign rows have ordinary dot product $1-1+1=1$. Summing over all six group elements instead counts each transposition and each three-cycle separately, giving $(1-3+2)/6=0$ after normalization. For the character table $X$ in the column order $e,(1\,2),(1\,2\,3)$, the two computations read
>
> $$
> X\operatorname{diag}(1,3,2)X^*=6I_3,\qquad X^*X=\operatorname{diag}(6,2,3).
> $$
>
> *$S_3$ thread:* previous Example [[§79 Consequences of the Peter–Weyl Theorem#^ex-79-1|§79.1]].
>
> *Source: Lecture 41, board*

^ex-79-2

![[m493-79-1.svg]]

*(Not from lecture; figure added.)* Rows and columns of the character table of $S_3$. Row orthogonality sums over the group, so each column is weighted by its class size; column orthogonality sums over the simple representations, with no weights, and a column paired with itself gives the order of the centralizer, $|G|/|C|$.

> [!example] Example §79.3: Column Orthogonality for $\mathbb{Z}/4\mathbb{Z}$
> The character table of $\mathbb{Z}/4\mathbb{Z}$ over $\mathbb{C}$ (Example [[§72 Representations of Cyclic Groups#^ex-72-1|§72.1]]) has the rows $\chi_k(j) = i^{jk}$, $k = 0, 1, 2, 3$. The group is abelian, so every conjugacy class is a single element and $C_G(j) = G$ has $4$ elements for every $j$.
>
> 1. *A column with itself.* The column of $1$ is $(\chi_0(1), \chi_1(1), \chi_2(1), \chi_3(1)) = (1, i, -1, -i)$, and
>
> $$
> \sum_{k=0}^{3} \chi_k(1)\,\overline{\chi_k(1)} = 1 + i \cdot (-i) + (-1)(-1) + (-i) \cdot i = 4 = |C_G(1)|.
> $$
>
> Without the complex conjugate the sum would be $1 + i^2 + 1 + (-i)^2 = 1 - 1 + 1 - 1 = 0$.
> 2. *Different columns.* The column of $0$ is $(1, 1, 1, 1)$, and $\sum_k \chi_k(1)\,\overline{\chi_k(0)} = 1 + i - 1 - i = 0$.
>
> So for complex characters the conjugate in Theorem [[§79 Consequences of the Peter–Weyl Theorem#^thm-79-8|§79.8]] matters; in $S_3$ (Example [[§79 Consequences of the Peter–Weyl Theorem#^ex-79-2|§79.2]]) every value is real and it has no effect.
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§78 Characters Separate Conjugacy Classes#^ex-78-2|§78.2]].
>
> *Source: Lecture 41, board*

^ex-79-3

## Matrix Entries and Fourier Analysis

> [!theorem] Proposition §79.9: Matrix Entries Form a Basis of Functions on $G$
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. Choose a basis of each $S_i$, and write $\rho_i(g)_{ab}$ for the $(a, b)$ entry of the matrix of $\rho_{S_i}(g)$ in it. Then the **matrix entries**
>
> $$
> m^i_{ab}: G \to \mathbb{C}, \qquad m^i_{ab}(g) = \rho_i(g)_{ab} \qquad (1 \leq i \leq r,\ 1 \leq a, b \leq \dim S_i),
> $$
>
> form a basis of the space $\mathbb{C}^G$ of functions $G \to \mathbb{C}$ (Definition [[§78 Characters Separate Conjugacy Classes#^def-78-1|§78.1]]). There are $\sum_i (\dim S_i)^2 = |G|$ of them.
>
> *Source: Lecture 41 (stated) · proof not from lecture*

^prop-79-9

> [!proof]+ Proof
> *Idea:* a function on $G$ is a linear functional on $\mathbb{C}G$; the Peter–Weyl isomorphism carries the coordinate functionals of $\bigoplus_i \operatorname{Hom}(S_i, S_i)$, the matrix entries, to a basis of these functionals.
>
> *(Not from lecture.)* *Functions as functionals.* For $f \in \mathbb{C}^G$ let $\Phi(f): \mathbb{C}G \to \mathbb{C}$ be the linear map with $\Phi(f)\big(\sum_g a_ge_g\big) = \sum_g a_gf(g)$. A linear functional on $\mathbb{C}G$ is determined by its values on the basis $(e_g)_{g \in G}$, and $\Phi(f)(e_g) = f(g)$; so $\Phi: \mathbb{C}^G \to (\mathbb{C}G)^\vee$ is a linear bijection, with inverse $\lambda \mapsto (g \mapsto \lambda(e_g))$.
>
> *Coordinates on the other side.* Let $E = \bigoplus_i \operatorname{Hom}(S_i, S_i)$. In the chosen bases, an element $(\alpha_1, \ldots, \alpha_r)$ of $E$ is a list of square matrices, and the functionals $\varepsilon^i_{ab}(\alpha_1, \ldots, \alpha_r) = (a, b)$ entry of the matrix of $\alpha_i$ are the dual basis of $E^\vee$ (Definition [[§69 Dual Representations#^def-69-2|§69.2]]) to the basis of $E$ made of matrix units.
>
> *Pulling back.* The Peter–Weyl map $\mathrm{PW}: \mathbb{C}G \to E$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-4|§76.4]]) is a linear isomorphism (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]). So $\lambda \mapsto \lambda \circ \mathrm{PW}$ is a linear isomorphism $E^\vee \to (\mathbb{C}G)^\vee$, its inverse being $\mu \mapsto \mu \circ \mathrm{PW}^{-1}$, and it carries the basis $(\varepsilon^i_{ab})$ to a basis $(\varepsilon^i_{ab} \circ \mathrm{PW})$ of $(\mathbb{C}G)^\vee$. Since $\mathrm{PW}(e_g) = \big(\phi_{S_1}(e_g), \ldots, \phi_{S_r}(e_g)\big) = \big(\rho_{S_1}(g), \ldots, \rho_{S_r}(g)\big)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]]),
>
> $$
> (\varepsilon^i_{ab} \circ \mathrm{PW})(e_g) = \rho_i(g)_{ab} = m^i_{ab}(g) = \Phi(m^i_{ab})(e_g) \qquad (g \in G),
> $$
>
> so $\varepsilon^i_{ab} \circ \mathrm{PW} = \Phi(m^i_{ab})$. Applying the isomorphism $\Phi^{-1}$, the functions $m^i_{ab}$ form a basis of $\mathbb{C}^G$. Their number is $\sum_i (\dim S_i)^2 = |G|$ (Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]]).

^pf-79-9

*Uses:* [[§69 Dual Representations#^def-69-2|Def. §69.2]], [[§76 The Peter–Weyl Theorem#^def-76-4|Def. §76.4]], [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]], [[§76 The Peter–Weyl Theorem#^def-76-2|Def. §76.2]], [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]]

> [!remark] Remark: Two Bases for Functions on $G$
> The lecture presented the Peter–Weyl theorem as a relation between two bases of $\mathbb{C}^G$: the indicator functions $\delta_g$ of the elements of $G$ ($|G|$ of them), and the matrix entries $m^i_{ab}$ of Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-9|§79.9]] ($\sum_i (\dim S_i)^2 = |G|$ of them). Characters are the most important combinations of matrix entries, $\chi_{S_i} = \sum_a m^i_{aa}$, the sums of the diagonal ones. Both bases are especially convenient when every $\rho_{S_i}$ is given by unitary matrices, which a suitable basis always achieves (Proposition [[§64 Sesquilinear and Hermitian Forms#^prop-64-5|§64.5]]): then both are orthogonal bases for $\langle f_1, f_2 \rangle = \sum_g \overline{f_1(g)}\,f_2(g)$. This was stated in the lecture without proof, and the course did not work out the norms of the individual matrix entries.
>
> *Source: Lecture 41*

^rem-79-3

> [!remark] Remark: Outlook: Fourier Series as Character Theory of the Circle
> The same picture holds for some infinite groups. The circle $\mathbb{R}/\mathbb{Z}$, the interval $[0, 1]$ with its ends glued together, is a group isomorphic to $SO(2)$, the rotations of the plane. Its continuous simple complex representations are one-dimensional,
>
> $$
> \theta \mapsto \big[e^{2\pi ik\theta}\big], \qquad k \in \mathbb{Z},
> $$
>
> one for each integer; this was stated in the lecture, and its proof needs analysis beyond the course. Their characters are the functions $e^{2\pi ik\theta}$, and Fourier analysis is the change of basis between describing a function $f$ by its values $f(\theta)$ and by its coefficients in these characters. The orthogonality $\int_0^1 e^{2\pi ik\theta}\,\overline{e^{2\pi il\theta}}\,d\theta = 0$ for $k \neq l$ is row orthogonality (Proposition [[§71 The Character Table#^prop-71-7|§71.7]]) with the average over the group replaced by an integral. The one-dimensional representations $j \mapsto e^{2\pi ikj/n}$ of $\mathbb{Z}/n\mathbb{Z}$ (Proposition [[§72 Representations of Cyclic Groups#^prop-72-4|§72.4]]) are the finite analogue. For a non-abelian group the matrix entries of the simple representations play the role of the exponentials (Proposition [[§79 Consequences of the Peter–Weyl Theorem#^prop-79-9|§79.9]]), and the change of basis is a non-abelian Fourier transform; for rotation groups such as $SO(3)$ this is one reason representation theory is used throughout physics.
>
> *Source: Lecture 41 · stated, not proved*

^rem-79-4

> [!example] Example §79.4: The Orthogonal Group $O(2)$
> $O(2)$ consists of the rotations and the reflections of the plane,
>
> $$
> r(\theta) = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}, \qquad s(\varphi) = \begin{pmatrix} \cos\varphi & \sin\varphi \\ \sin\varphi & -\cos\varphi \end{pmatrix} \qquad (\theta, \varphi \in \mathbb{R}/2\pi\mathbb{Z}).
> $$
>
> 1. *Products.* $r(\theta)r(\theta') = r(\theta + \theta')$, $r(\theta)s(\varphi) = s(\varphi + \theta)$, $s(\varphi)r(\theta) = s(\varphi - \theta)$ and $s(\varphi)s(\psi) = r(\varphi - \psi)$.
> 2. *Structure.* $SO(2) = \{r(\theta)\}$ is a normal subgroup, $\{\mathrm{Id}, s(0)\}$ is a complement, and $O(2)$ is their internal semidirect product (Definition [[§58 Semidirect Products#^def-58-1|§58.1]]).
> 3. *Simple representations.* The trivial representation; $\det$, sending rotations to $1$ and reflections to $-1$; and, for each integer $k \geq 1$, the two-dimensional representation $\rho_k$ with
>
> $$
> \rho_k(r(\theta)) = \begin{pmatrix} e^{ik\theta} & 0 \\ 0 & e^{-ik\theta} \end{pmatrix}, \qquad \rho_k(s(\varphi)) = \begin{pmatrix} 0 & e^{ik\varphi} \\ e^{-ik\varphi} & 0 \end{pmatrix}.
> $$
>
> The angles are in radians, so no $2\pi$ appears in the exponents. That these are all the continuous simple complex representations was stated in the lecture without proof. The $\rho_k$ are the representations *induced* from the representation $e^{ik\theta}$ of $SO(2)$, a construction not covered in the course.
> 4. *Conjugacy classes.* The rotation classes are the pairs $\{r(\theta), r(-\theta)\}$, parametrized by $\theta \in [0, \pi]$: a rotation seen in a mirror turns the other way. All reflections form one class.
> 5. *Characters.* $1$; $\det$; and $\chi_{\rho_k}(r(\theta)) = e^{ik\theta} + e^{-ik\theta} = 2\cos k\theta$, $\chi_{\rho_k}(s(\varphi)) = 0$.
>
> *Source: Lecture 41 · the verifications not from lecture*

^ex-79-4

> [!proof]+ Proof
> *(Not from lecture: the lecture stated (1)–(5).)* **(1)** By the addition formulas for $\cos$ and $\sin$,
>
> $$
> \begin{aligned}r(\theta)s(\varphi) &= \begin{pmatrix} \cos\theta\cos\varphi - \sin\theta\sin\varphi & \cos\theta\sin\varphi + \sin\theta\cos\varphi \\ \sin\theta\cos\varphi + \cos\theta\sin\varphi & \sin\theta\sin\varphi - \cos\theta\cos\varphi \end{pmatrix} = s(\varphi + \theta), \\
> s(\varphi)r(\theta) &= \begin{pmatrix} \cos\varphi\cos\theta + \sin\varphi\sin\theta & -\cos\varphi\sin\theta + \sin\varphi\cos\theta \\ \sin\varphi\cos\theta - \cos\varphi\sin\theta & -\sin\varphi\sin\theta - \cos\varphi\cos\theta \end{pmatrix} = s(\varphi - \theta), \\
> s(\varphi)s(\psi) &= \begin{pmatrix} \cos\varphi\cos\psi + \sin\varphi\sin\psi & \cos\varphi\sin\psi - \sin\varphi\cos\psi \\ \sin\varphi\cos\psi - \cos\varphi\sin\psi & \sin\varphi\sin\psi + \cos\varphi\cos\psi \end{pmatrix} = r(\varphi - \psi),\end{aligned}
> $$
>
> and $r(\theta)r(\theta') = r(\theta + \theta')$ in the same way.
>
> **(2)** $\det r(\theta) = 1$ and $\det s(\varphi) = -1$, so $SO(2)$ is the kernel of $\det: O(2) \to \{\pm 1\}$, hence normal (Proposition [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]]). By (1), $s(0)s(0) = r(0) = \mathrm{Id}$, so $S = \{\mathrm{Id}, s(0)\}$ is a subgroup; $SO(2) \cap S = \{\mathrm{Id}\}$; and $s(\varphi) = r(\varphi)s(0)$ by (1), so every element is a rotation times an element of $S$.
>
> **(3)** $\rho_k$ is well defined because $k$ is an integer, so $e^{ik(\theta + 2\pi)} = e^{ik\theta}$. Write $R(\theta)$ and $S(\varphi)$ for the two matrices. Then
>
> $$
> R(\theta)R(\theta') = R(\theta + \theta'), \quad R(\theta)S(\varphi) = S(\varphi + \theta), \quad S(\varphi)R(\theta) = S(\varphi - \theta), \quad S(\varphi)S(\psi) = R(\varphi - \psi),
> $$
>
> for instance $S(\varphi)S(\psi) = \mathrm{diag}(e^{ik\varphi}e^{-ik\psi}, e^{-ik\varphi}e^{ik\psi}) = R(\varphi - \psi)$. These are the rules of (1), and every element of $O(2)$ is exactly one $r(\theta)$ or $s(\varphi)$, so $\rho_k(xy) = \rho_k(x)\rho_k(y)$ for all $x, y$: $\rho_k$ is a representation. It is simple: a one-dimensional subrepresentation would be a line fixed by every $\rho_k(x)$. For $\theta = \pi/(2k)$, $R(\theta) = \mathrm{diag}(i, -i)$ has two different eigenvalues, so the only lines it fixes are $\mathbb{C}e_1$ and $\mathbb{C}e_2$, and $S(0)$ exchanges these two. $\det$ is a homomorphism, so it is a one-dimensional representation. For $k \neq l$ the characters $2\cos k\theta$ and $2\cos l\theta$ differ, so the $\rho_k$ are pairwise non-isomorphic (Lemma [[§67 Characters of Representations#^lem-67-5|§67.5]]).
>
> **(4)** Rotations commute with each other. For a reflection, $s(\varphi)^{-1} = s(\varphi)$ by (1), and
> $$
> s(\varphi)\,r(\theta)\,s(\varphi)^{-1} = s(\varphi - \theta)\,s(\varphi) = r(-\theta).
> $$
> So the class of $r(\theta)$ is $\{r(\theta), r(-\theta)\}$, and $\theta$ can be taken in $[0, \pi]$. For reflections,
> $$
> r(\theta)\,s(\varphi)\,r(\theta)^{-1} = s(\varphi + \theta)\,r(-\theta) = s(\varphi + 2\theta),
> $$
> and $\theta = (\psi - \varphi)/2$ carries $s(\varphi)$ to $s(\psi)$.
>
> **(5)** The traces of $R(\theta)$ and $S(\varphi)$.

^pf-ex-79-4

*Uses:* [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]], [[§67 Characters of Representations#^lem-67-5|§67.5]]

![[m493-79-5.svg]]

*(Not from lecture; figure added.)* The conjugacy classes of $O(2)$, part (4) of Example [[§79 Consequences of the Peter–Weyl Theorem#^ex-79-4|§79.4]]. Conjugating by a reflection sends $r(\theta)$ to $r(-\theta)$, so the circle of rotations folds onto the interval $[0, \pi]$; all reflections form one more class. The space of classes is an interval plus a point.

![[m493-79-6.svg]]

*(Not from lecture; figure added.)* The characters of $O(2)$ on the rotation classes $\theta \in [0, \pi]$. Apart from the constant $1$, they are $2\cos k\theta$: the cosine basis of functions on a half interval, so expanding a class function of $O(2)$ in characters is a Fourier cosine series.

\appendix
