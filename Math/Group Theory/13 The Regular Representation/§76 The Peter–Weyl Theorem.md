---
type: section
subject: "[[Group Theory]]"
chapter: 13
section: 76
tags: [group-theory, math493]
---
← [[§75 The Regular Representation and Its Decomposition]] · ↑ [[· 13 The Regular Representation]] · [[§77 Frobenius's Group Determinant]] →

*Source: Worksheet 19 (Mon Nov 30, Wed Dec 2), from the printed sheet; for WS 19.5–19.6 and the two board examples, the lecture of Wed Dec 2 (board page and transcript). The class's solution of the last problem, WS 19.6(2), given in the lecture of Fri Dec 4, is Proposition [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]] with the second proof of Lemma [[§76 The Peter–Weyl Theorem#^lem-76-6|§76.6]].*

Throughout this section the field is $\mathbb{C}$, $G$ is a finite group, and $S_1, \ldots, S_r$ are its simple representations, each isomorphism class listed once. To make more progress, Worksheet 19 regards $\mathbb{C}G$ as a representation of $G \times G$, not only of $G$.

## The Two-Sided Action and the Peter–Weyl Map

> [!theorem] Lemma §76.1: $G \times G$ Acts on $G$ by Multiplication on Both Sides
> Let $G$ be a group. The rule
>
> $$
> (h_1, h_2) \star g = h_1\,g\,h_2^{-1}
> $$
>
> is an action (Definition [[§25 Actions#^def-25-1|§25.1]]) of the direct product $G \times G$ (Definition [[§3 Basic Examples of Groups#^def-3-2|§3.2]]) on the set $G$.
>
> *Source: WS 19*

^lem-76-1

> [!proof]+ Proof
> *(The check is not on the worksheet; filled in.)* The identity of $G \times G$ is $(e, e)$, and $(e, e) \star g = e\,g\,e^{-1} = g$. For $(h_1, h_2), (k_1, k_2) \in G \times G$,
>
> $$
> (h_1, h_2) \star \big((k_1, k_2) \star g\big) = h_1k_1\,g\,k_2^{-1}h_2^{-1} = (h_1k_1)\,g\,(h_2k_2)^{-1} = \big((h_1, h_2)(k_1, k_2)\big) \star g,
> $$
>
> since $(h_2k_2)^{-1} = k_2^{-1}h_2^{-1}$ and the product in $G \times G$ is taken componentwise.

^pf-76-1

> [!definition] Definition §76.1: $\mathbb{C}G$ as a Representation of $G \times G$
> Let $G$ be a finite group. The permutation representation (Definition [[§61 Representations and Subrepresentations#^def-61-2|§61.2]]) of the action of Lemma [[§76 The Peter–Weyl Theorem#^lem-76-1|§76.1]] is again written $\mathbb{C}G$:
>
> $$
> (h_1, h_2) \star \sum_{g \in G} a_g e_g = \sum_{g \in G} a_g e_{h_1gh_2^{-1}}.
> $$
>
> *Source: WS 19*

^def-76-1

The elements $(h, e)$ act by $e_g \mapsto e_{hg}$, so on $G \times \{e\}$ this is the regular representation of Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]].

> [!definition] Definition §76.2: The Map $\phi_V$
> Let $V$ be a representation of a finite group $G$ over $\mathbb{C}$. The linear map $\phi_V: \mathbb{C}G \to \operatorname{Hom}(V, V)$ is
>
> $$
> \phi_V\Big(\sum_{g \in G} a_g e_g\Big) = \sum_{g \in G} a_g\,\rho_V(g).
> $$
>
> *Source: WS 19*

^def-76-2

> [!definition] Definition §76.3: $\operatorname{Hom}(V, V)$ as a Representation of $G \times G$
> Let $V$ be a representation of a group $G$. Worksheet 19 lets $G \times G$ act on $\operatorname{Hom}(V, V)$ by
>
> $$
> (h_1, h_2) \ast \alpha = \rho_V(h_1) \circ \alpha \circ \rho_V(h_2)^{-1}.
> $$
>
> *Source: WS 19*

^def-76-3

**Transcription note (WS 19.5).** The worksheet “recalls” this action from Problem 10.3. There (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-3|§70.3]], with $W = V$ and $H = G$) the first factor acts on the source and the second on the target, $(g, h) \ast \alpha = \rho_V(h) \circ \alpha \circ \rho_V(g^{-1})$. So the worksheet's $(h_1, h_2)$ is $(h_2, h_1)$ there. These notes use the worksheet's convention from here on.

> [!theorem] Corollary §76.2: The Representation $\operatorname{Hom}(V, V)$ of $G \times G$ and Its Character
> Let $G$ be a group and $V$ a finite-dimensional representation of $G$. The rule of Definition [[§76 The Peter–Weyl Theorem#^def-76-3|§76.3]] makes $\operatorname{Hom}(V, V)$ a representation of $G \times G$, with character
>
> $$
> \chi_{\operatorname{Hom}(V, V)}(h_1, h_2) = \chi_V(h_1)\,\chi_V(h_2^{-1}).
> $$
>
> *Source: not from class*

^cor-76-2

> [!proof]+ Proof
> Let $\sigma: G \times G \to G \times G$, $\sigma(h_1, h_2) = (h_2, h_1)$. It is a homomorphism, since the product in $G \times G$ is componentwise (Definition [[§3 Basic Examples of Groups#^def-3-2|§3.2]]). With the action of Definition [[§70 Schur's Lemma and Multiplicities#^def-70-3|§70.3]] for $W = V$ and $H = G$, which makes $\operatorname{Hom}(V, V)$ a representation $\rho$ of $G \times G$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-14|§70.14]]), the worksheet's rule is $(h_1, h_2) \ast \alpha = \rho_V(h_1) \circ \alpha \circ \rho_V(h_2^{-1}) = \rho\big(\sigma(h_1, h_2)\big)(\alpha)$. A composite of homomorphisms $\rho \circ \sigma: G \times G \to GL\big(\operatorname{Hom}(V, V)\big)$ is a homomorphism, so this is a representation (Proposition [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]]). Its character at $(h_1, h_2)$ is the character of $\rho$ at $(h_2, h_1)$, which is $\chi_V(h_2^{-1})\,\chi_V(h_1)$ by Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-15|§70.15]].

^pf-76-2

*Uses:* [[§3 Basic Examples of Groups#^def-3-2|Def. §3.2]], [[§70 Schur's Lemma and Multiplicities#^def-70-3|Def. §70.3]], [[§70 Schur's Lemma and Multiplicities#^prop-70-14|§70.14]], [[§61 Representations and Subrepresentations#^prop-61-1|§61.1]], [[§70 Schur's Lemma and Multiplicities#^prop-70-15|§70.15]]

> [!definition] Definition §76.4: The Peter–Weyl Map
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. The **Peter–Weyl map** is
>
> $$
> \mathrm{PW}: \mathbb{C}G \to \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i), \qquad \mathrm{PW}(x) = \big(\phi_{S_1}(x), \phi_{S_2}(x), \ldots, \phi_{S_r}(x)\big),
> $$
>
> with $\phi_{S_i}$ as in Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]]. The target is the external direct sum (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]]) of the representations $\operatorname{Hom}(S_i, S_i)$ of $G \times G$. The name is the worksheet's; it is not a standard one.
>
> *Source: WS 19*

^def-76-4

## The Goal and the Plan

The goal of Worksheet 19, in the form the lecture of 12/2 gave it, is

$$
\mathbb{C}G \cong \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i) \qquad \text{as representations of } G \times G,
$$

through the map $\mathrm{PW}$ (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]). This is a sharper form of WS 19.3 (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]]), which only sees $G$ acting on the left (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-9|§76.9]]).

The worksheet's plan. Both sides have dimension $|G|$, by WS 19.4 (Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]]). A linear map between spaces of the same finite dimension is bijective as soon as it is injective ([[§10 Invertibility and Isomorphisms#^ladr-3-65|Axler 3.65]]). So it is enough to show that $\mathrm{PW}$ is a homomorphism of representations of $G \times G$ (WS 19.5) and that it is injective (WS 19.6). The worksheet refers to the homework for a direct proof of surjectivity.

> [!theorem] Proposition §76.3: $\phi_V$ and the Peter–Weyl Map Commute with $G \times G$
> Let $G$ be a finite group.
>
> 1. For every representation $V$ of $G$ over $\mathbb{C}$, $\phi_V: \mathbb{C}G \to \operatorname{Hom}(V, V)$ is a homomorphism of representations of $G \times G$ (Definition [[§61 Representations and Subrepresentations#^def-61-4|§61.4]]).
> 2. $\mathrm{PW}: \mathbb{C}G \to \bigoplus_i \operatorname{Hom}(S_i, S_i)$ is a homomorphism of representations of $G \times G$.
>
> *Source: WS 19.5; worksheet session 12/2*

^prop-76-3

> [!proof]+ Proof
> *Idea:* $\rho_V$ is a homomorphism, so $\rho_V(h_1gh_2^{-1})$ is the product $\rho_V(h_1)\,\rho_V(g)\,\rho_V(h_2)^{-1}$.
>
> *(Written out.)* **(1)** $\phi_V$ is linear by Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]]. It remains to show that
>
> $$
> \phi_V\big((h_1, h_2) \star x\big) = (h_1, h_2) \ast \phi_V(x) \qquad \text{for all } (h_1, h_2) \in G \times G,\ x \in \mathbb{C}G,
> $$
>
> where $\star$ is the action on $\mathbb{C}G$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]) and $\ast$ the action on $\operatorname{Hom}(V, V)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-3|§76.3]]). Let $x = \sum_g a_ge_g$. Then $(h_1, h_2) \star x = \sum_g a_g e_{h_1gh_2^{-1}}$, and $\phi_V$ is linear with $\phi_V(e_k) = \rho_V(k)$ for every $k \in G$. So
>
> $$
> \begin{aligned} \phi_V\big((h_1, h_2) \star x\big) &= \sum_{g \in G} a_g\,\rho_V(h_1gh_2^{-1}) = \sum_{g \in G} a_g\,\rho_V(h_1)\,\rho_V(g)\,\rho_V(h_2)^{-1} \\ &= \rho_V(h_1) \circ \Big(\sum_{g \in G} a_g\,\rho_V(g)\Big) \circ \rho_V(h_2)^{-1}. \end{aligned}
> $$
>
> The second equality holds because $\rho_V$ is a homomorphism, so that $\rho_V(h_2^{-1}) = \rho_V(h_2)^{-1}$; the third because composition of linear maps is linear in each factor. The right side is $\rho_V(h_1) \circ \phi_V(x) \circ \rho_V(h_2)^{-1} = (h_1, h_2) \ast \phi_V(x)$.
>
> **(2)** $G \times G$ acts on the external direct sum $\bigoplus_i \operatorname{Hom}(S_i, S_i)$ on each coordinate (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]]), and the $i$-th coordinate of $\mathrm{PW}$ is $\phi_{S_i}$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-4|§76.4]]). $\mathrm{PW}$ is linear because every $\phi_{S_i}$ is, and by (1) with $V = S_i$,
>
> $$
> \mathrm{PW}\big((h_1, h_2) \star x\big) = \big(\phi_{S_i}((h_1, h_2) \star x)\big)_{i} = \big((h_1, h_2) \ast \phi_{S_i}(x)\big)_{i} = (h_1, h_2) \ast \mathrm{PW}(x).
> $$

^pf-76-3

*Uses:* [[§76 The Peter–Weyl Theorem#^def-76-2|Def. §76.2]], [[§76 The Peter–Weyl Theorem#^def-76-1|Def. §76.1]], [[§76 The Peter–Weyl Theorem#^def-76-3|Def. §76.3]], [[§70 Schur's Lemma and Multiplicities#^def-70-1|Def. §70.1]], [[§76 The Peter–Weyl Theorem#^def-76-4|Def. §76.4]]

## Injectivity

WS 19.6 shows that an element $x \in \mathbb{C}G$ with $\mathrm{PW}(x) = 0$ is zero. The lecture of 12/2 described the idea with two bases of one representation. In a basis adapted to a decomposition into simple representations, the matrix of $\phi_V(x)$ is block diagonal with blocks $\phi_{S_i}(x)$, so it vanishes when all $\phi_{S_i}(x)$ do; this holds for every $V$. For $V = \mathbb{C}G$ in its permutation basis, the same matrix shows the coefficients of $x$. The two lemmas below are these two steps.

> [!theorem] Lemma §76.4: $\phi_V$ under Isomorphisms and Direct Sums
> Let $G$ be a finite group, $x \in \mathbb{C}G$, and let $V$, $W$, $V_1, \ldots, V_m$ be finite-dimensional complex representations of $G$.
>
> 1. If $T: V \to W$ is an isomorphism of representations (Definition [[§61 Representations and Subrepresentations#^def-61-5|§61.5]]), then $\phi_W(x) = T \circ \phi_V(x) \circ T^{-1}$. In particular $\phi_V(x) = 0$ exactly when $\phi_W(x) = 0$.
> 2. Let $E = V_1 \oplus \cdots \oplus V_m$ be the external direct sum (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]]). Then $\phi_E(x)$ acts on each coordinate, $\phi_E(x)(v_1, \ldots, v_m) = \big(\phi_{V_1}(x)(v_1), \ldots, \phi_{V_m}(x)(v_m)\big)$, and in a basis of $E$ made from bases of $V_1, \ldots, V_m$ its matrix is block diagonal with the blocks $\phi_{V_1}(x), \ldots, \phi_{V_m}(x)$. In particular $\phi_E(x) = 0$ exactly when $\phi_{V_k}(x) = 0$ for all $k$.
>
> *Source: board 12/2*

^lem-76-4

> [!proof]+ Proof
> *(On the board: “any $V$ is $\cong \bigoplus S_i$, so $\phi_V$ is block diagonal with all blocks $\phi_{S_i}(x)$”; written out.)* Let $x = \sum_g a_ge_g$.
>
> **(1)** $T$ is a homomorphism of representations, so $T \circ \rho_V(g) = \rho_W(g) \circ T$, that is, $\rho_W(g) = T \circ \rho_V(g) \circ T^{-1}$ for every $g \in G$. Multiplying by $a_g$ and adding over $g$,
>
> $$
> \phi_W(x) = \sum_{g \in G} a_g\,T \circ \rho_V(g) \circ T^{-1} = T \circ \Big(\sum_{g \in G} a_g\,\rho_V(g)\Big) \circ T^{-1} = T \circ \phi_V(x) \circ T^{-1},
> $$
>
> since composition is linear in each factor. If $\phi_V(x) = 0$, the right side is $0$. Conversely $\phi_V(x) = T^{-1} \circ \phi_W(x) \circ T$, so $\phi_W(x) = 0$ gives $\phi_V(x) = 0$.
>
> **(2)** Every $g$ acts on $E$ on each coordinate: $\rho_E(g)(v_1, \ldots, v_m) = \big(\rho_{V_1}(g)(v_1), \ldots, \rho_{V_m}(g)(v_m)\big)$. Multiplying by $a_g$ and adding over $g$, coordinate by coordinate, gives the formula for $\phi_E(x)$. For the matrix, let $\iota_k(v) \in E$ be the tuple with $v \in V_k$ in position $k$ and $0$ elsewhere, and let $B_k$ be a basis of $V_k$; the tuples $\iota_k(b)$, $b \in B_k$, $1 \leq k \leq m$, form a basis of $E$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]](1) and its proof). By the formula, $\phi_E(x)\big(\iota_k(b)\big) = \iota_k\big(\phi_{V_k}(x)(b)\big)$, a combination of the $\iota_k(b')$, $b' \in B_k$, with the coefficients of the matrix of $\phi_{V_k}(x)$ in the basis $B_k$. So the matrix of $\phi_E(x)$ is block diagonal with these blocks. Finally, if every $\phi_{V_k}(x)$ is $0$, the formula gives $\phi_E(x) = 0$; and if $\phi_E(x) = 0$, then $\iota_k\big(\phi_{V_k}(x)(v)\big) = \phi_E(x)\big(\iota_k(v)\big) = 0$ for all $v \in V_k$, so $\phi_{V_k}(x) = 0$.

^pf-76-4

*Uses:* [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]]

> [!theorem] Proposition §76.5: The Matrix Entries of $\phi_{\mathbb{C}G}(x)$
> Let $G$ be a finite group. Index the rows and columns of matrices of linear maps $\mathbb{C}G \to \mathbb{C}G$ by $G$, using the basis $\{e_g : g \in G\}$ (Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]]). Let $x = \sum_{h \in G} a_he_h \in \mathbb{C}G$.
>
> 1. For $h \in G$, the entry of $\rho_{\mathbb{C}G}(h)$ in row $g_1$ and column $g_2$ is
>
> $$
> \big[\rho_{\mathbb{C}G}(h)\big]_{g_1, g_2} = \begin{cases} 1 & \text{if } g_1g_2^{-1} = h, \\ 0 & \text{otherwise.} \end{cases}
> $$
>
> 2. The entry of $\phi_{\mathbb{C}G}(x) = \sum_h a_h\,\rho_{\mathbb{C}G}(h)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]]) in row $g_1$ and column $g_2$ is $a_{g_1g_2^{-1}}$.
> 3. In every row and in every column of $\phi_{\mathbb{C}G}(x)$, each coefficient $a_h$ occurs exactly once.
>
> *Source: lecture 12/4*

^prop-76-5

> [!proof]+ Proof
> *Idea:* the column of $\rho_{\mathbb{C}G}(h)$ for $g_2$ is the basis vector $e_{hg_2}$; so each position of the matrix is occupied by exactly one $h$.
>
> *((1) and (2) are the class's solution of the last problem of WS 19, completed in the second proof of Lemma [[§76 The Peter–Weyl Theorem#^lem-76-6|§76.6]]; (3) and the details are written out.)* **(1)** The column of the matrix of a linear map indexed by $g_2$ lists the coordinates of the image of the basis vector $e_{g_2}$. In the regular representation $\rho_{\mathbb{C}G}(h)(e_{g_2}) = e_{hg_2}$ (Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]]). So the column $g_2$ of $\rho_{\mathbb{C}G}(h)$ has a single entry $1$, in row $g_1 = hg_2$, and $0$ elsewhere. Finally $g_1 = hg_2$ holds exactly when $g_1g_2^{-1} = h$ (multiply on the right by $g_2^{-1}$, respectively by $g_2$).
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

^pf-76-5

*Uses:* [[§76 The Peter–Weyl Theorem#^lem-76-6|§76.6]], [[§73 The Character Table of S₄#^def-73-2|Def. §73.2]]

> [!example] Example §76.1: The Group Matrix of $S_3$
> Write $s_1 = (1\,2)$ and $s_2 = (2\,3)$, and list $S_3$ in the order
>
> $$
> e,\ s_1,\ s_2,\ s_1s_2 = (1\,2\,3),\ s_2s_1 = (1\,3\,2),\ s_1s_2s_1 = (1\,3).
> $$
>
> In $\mathbb{C}S_3$, $\rho(s_1)$ pairs the six basis vectors into three pairs and swaps each pair: $e_e \leftrightarrow e_{s_1}$, $e_{s_2} \leftrightarrow e_{s_1s_2}$, $e_{s_2s_1} \leftrightarrow e_{s_1s_2s_1}$; $\rho(s_2)$ pairs them differently. Since $\rho$ is a homomorphism, the matrices of the other four elements are products of these two (the slides computed them by computer). Name the coefficients $a$ (of $e$), $b_1, b_2, b_3$ (of the transpositions $s_1, s_2, s_1s_2s_1$) and $c_1, c_2$ (of the $3$-cycles $s_1s_2, s_2s_1$). By Proposition [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]](2), the matrix of $\phi_{\mathbb{C}S_3}(x)$ has the variable of $g_1g_2^{-1}$ in row $g_1$ and column $g_2$:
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
> For instance, in row $s_1$ and column $s_2$ the entry belongs to $s_1s_2^{-1} = s_1s_2$, so it is $c_1$. The diagonal entries are all $a$, since $g_1g_1^{-1} = e$, and each variable occurs exactly once in every row and every column (Proposition [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]](3)). Reading the column $g_2$ as labelled by $g_2^{-1}$, this is the multiplication table of $S_3$ with each group element replaced by its variable.
> *$S_3$ thread:* previous Example [[§75 The Regular Representation and Its Decomposition#^ex-75-3|§75.3]]; next Example [[§76 The Peter–Weyl Theorem#^ex-76-3|§76.3]].
>
> *Source: lecture 12/4 (computer slides)*

^ex-76-1

![[m493-78-1.svg]]

*(Not from lecture; figure added.)* The group matrix of $S_3$ as a coloured grid. The cell in row $g_1$, column $g_2$ carries the variable of $g_1g_2^{-1}$; the framed cells are the six $1$s of $\rho_{\mathbb{C}S_3}(s_1)$. The six permutation matrices $\rho_{\mathbb{C}S_3}(h)$ tile the grid, one variable each.

> [!theorem] Lemma §76.6: $x$ Is Recovered from Its Action on $\mathbb{C}G$
> Let $G$ be a finite group with identity $e$. For every $x \in \mathbb{C}G$,
>
> $$
> \phi_{\mathbb{C}G}(x)(e_e) = x.
> $$
>
> In particular the linear map $\phi_{\mathbb{C}G}: \mathbb{C}G \to \operatorname{Hom}(\mathbb{C}G, \mathbb{C}G)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-2|§76.2]]) is injective: an element of $\mathbb{C}G$ that acts by $0$ on the regular representation is $0$.
>
> *Source: WS 19.6(2); board 12/2*

^lem-76-6

> [!proof]+ Proof
> *(On the board for $\mathbb{Z}/4\mathbb{Z}$, Example [[§76 The Peter–Weyl Theorem#^ex-76-2|§76.2]]; the general case follows the worksheet's hint and is written out.)* Let $x = \sum_g a_ge_g$. In the regular representation $g$ sends the basis vector $e_e$ to $e_{ge} = e_g$ (Definition [[§73 The Character Table of S₄#^def-73-2|§73.2]]). So
>
> $$
> \phi_{\mathbb{C}G}(x)(e_e) = \sum_{g \in G} a_g\,\rho_{\mathbb{C}G}(g)(e_e) = \sum_{g \in G} a_g\,e_g = x.
> $$
>
> If $\phi_{\mathbb{C}G}(x) = 0$, the left side is $0$, so $x = 0$; a linear map with kernel $\{0\}$ is injective.

^pf-76-6

*Uses:* [[§76 The Peter–Weyl Theorem#^ex-76-2|Ex. §76.2]], [[§73 The Character Table of S₄#^def-73-2|Def. §73.2]]

> [!proof]+ Second proof of injectivity
> *(Lecture 12/4, the class's solution of WS 19.6(2).)* Suppose $\phi_{\mathbb{C}G}(x) = \sum_h a_h\,\rho_{\mathbb{C}G}(h) = 0$, so every entry of this matrix is $0$. For $h \in G$, the entry in row $h$ and column $e$ is $a_{he^{-1}} = a_h$ (Proposition [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]](2)). Hence $a_h = 0$ for every $h$, and $x = 0$. Equivalently, the $|G|$ permutation matrices $\rho_{\mathbb{C}G}(h)$ are linearly independent.

^pf-76-6-2

*Uses:* [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]]

In matrices: the column of $\phi_{\mathbb{C}G}(x)$ that belongs to the basis vector $e_e$ lists the coefficients $a_g$ of $x$. This uses that $G$ acts on itself; for another permutation representation, $\phi_V$ can have a kernel (Example [[§76 The Peter–Weyl Theorem#^ex-76-3|§76.3]]). The class's solution (lecture 12/4, the second proof) reads the same column inside the full pattern of Proposition [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]], in which every coefficient occurs once in each row and each column.

> [!theorem] Proposition §76.7: The Peter–Weyl Map Is Injective
> Let $G$ be a finite group and $x = \sum_g a_ge_g \in \mathbb{C}G$ with $\mathrm{PW}(x) = 0$.
>
> 1. $\phi_V(x) = 0$ for every finite-dimensional complex representation $V$ of $G$.
> 2. $x = 0$.
>
> *Source: WS 19.6; board 12/2*

^prop-76-7

> [!proof]+ Proof
> *Idea:* break $V$ into simple components (the worksheet's hint for (1)), then apply (1) to $V = \mathbb{C}G$ (its hint for (2)).
>
> *(Written out with Lemmas [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]] and [[§76 The Peter–Weyl Theorem#^lem-76-6|§76.6]].)* **(1)** $\mathrm{PW}(x) = 0$ means $\phi_{S_i}(x) = 0$ for every $i$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-4|§76.4]]). Since $|G| \neq 0$ in $\mathbb{C}$, $V$ is isomorphic to an external direct sum $E = W_1 \oplus \cdots \oplus W_m$ of simple representations (Corollary [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]], written out as a direct sum of $m = a_1 + \cdots + a_r$ simple summands; $m = 0$ and $E = \{0\}$ when $V = \{0\}$). Each $W_k$ is isomorphic to one of $S_1, \ldots, S_r$, because the list contains every isomorphism class of simple representations. So $\phi_{W_k}(x) = 0$ for every $k$ (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]](1)), hence $\phi_E(x) = 0$ (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]](2)), hence $\phi_V(x) = 0$ (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]](1) again).
>
> **(2)** $\mathbb{C}G$ is a finite-dimensional complex representation of $G$, so $\phi_{\mathbb{C}G}(x) = 0$ by (1). Then $x = 0$ by Lemma [[§76 The Peter–Weyl Theorem#^lem-76-6|§76.6]].

^pf-76-7

*Uses:* [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]], [[§76 The Peter–Weyl Theorem#^lem-76-6|§76.6]], [[§76 The Peter–Weyl Theorem#^def-76-4|Def. §76.4]], [[§70 Schur's Lemma and Multiplicities#^cor-70-4|§70.4]]

## The Theorem

> [!theorem] Theorem §76.8: The Peter–Weyl Theorem for Finite Groups
> Let $G$ be a finite group. The Peter–Weyl map $\mathrm{PW}: \mathbb{C}G \to \bigoplus_i \operatorname{Hom}(S_i, S_i)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-4|§76.4]]) is an isomorphism of representations of $G \times G$.
>
> *Source: WS 19; lecture 12/2*

^thm-76-8

> [!proof]+ Proof
> *Idea:* an injective linear map between spaces of the same finite dimension is bijective.
>
> *(Assembled from WS 19.4–19.6, following the worksheet's plan.)* $\mathrm{PW}$ is a homomorphism of representations of $G \times G$ (WS 19.5, Proposition [[§76 The Peter–Weyl Theorem#^prop-76-3|§76.3]](2)). Its kernel is $\{0\}$ (WS 19.6, Proposition [[§76 The Peter–Weyl Theorem#^prop-76-7|§76.7]](2)), so it is injective. Its domain $\mathbb{C}G$ has dimension $|G|$. Its target has dimension $\sum_i \dim\operatorname{Hom}(S_i, S_i)$ (Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]](1)), which is $|G|$ by WS 19.4 (Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]]). An injective linear map between spaces of the same finite dimension is bijective ([[§10 Invertibility and Isomorphisms#^ladr-3-65|Axler 3.65]]). So $\mathrm{PW}$ is an invertible homomorphism of representations of $G \times G$, that is, an isomorphism (Definition [[§61 Representations and Subrepresentations#^def-61-5|§61.5]]).

^pf-76-8

*Uses:* [[§76 The Peter–Weyl Theorem#^prop-76-3|§76.3]], [[§76 The Peter–Weyl Theorem#^prop-76-7|§76.7]], [[§70 Schur's Lemma and Multiplicities#^prop-70-3|§70.3]], [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]], [[§10 Invertibility and Isomorphisms#^ladr-3-65|§3.65]], [[§61 Representations and Subrepresentations#^def-61-5|Def. §61.5]]

By the theorem, every family of linear maps $\alpha_i: S_i \to S_i$, one for each $i$, is $\big(\phi_{S_1}(x), \ldots, \phi_{S_r}(x)\big)$ for exactly one $x \in \mathbb{C}G$.

The theorem contains WS 19.3. On the subgroup $G \times \{e\}$ the action on $\mathbb{C}G$ is the regular representation, and the action on $\operatorname{Hom}(S_i, S_i)$ is $\alpha \mapsto \rho_{S_i}(h) \circ \alpha$, which the next lemma identifies.

> [!theorem] Lemma §76.9: $\operatorname{Hom}(S, S)$ under Multiplication on the Left
> Let $S$ be a representation of a group $G$ of finite dimension $d$, and let $G$ act on $\operatorname{Hom}(S, S)$ by $h \ast \alpha = \rho_S(h) \circ \alpha$. With this action,
>
> $$
> \operatorname{Hom}(S, S) \cong S^{\oplus d}
> $$
>
> as representations of $G$ (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-2|§70.2]]).
>
> *Source: not from class*

^lem-76-9

> [!proof]+ Proof
> The rule is an action by linear maps: $e \ast \alpha = \alpha$, $h \ast (k \ast \alpha) = \rho_S(h) \circ \rho_S(k) \circ \alpha = (hk) \ast \alpha$, and $\alpha \mapsto \rho_S(h) \circ \alpha$ is linear. Choose a basis $v_1, \ldots, v_d$ of $S$ and put
>
> $$
> \Theta: \operatorname{Hom}(S, S) \to S^{\oplus d}, \qquad \Theta(\alpha) = \big(\alpha(v_1), \ldots, \alpha(v_d)\big).
> $$
>
> $\Theta$ is linear. It is bijective, because for every choice of $w_1, \ldots, w_d \in S$ there is exactly one linear map $\alpha$ with $\alpha(v_j) = w_j$ for all $j$ ([[§7 Vector Space of Linear Maps#^ladr-3-4|Axler 3.4]]). It commutes with $G$:
>
> $$
> \Theta(h \ast \alpha) = \big(\rho_S(h)(\alpha(v_1)), \ldots, \rho_S(h)(\alpha(v_d))\big) = h\,\Theta(\alpha),
> $$
>
> since $G$ acts on $S^{\oplus d}$ on each coordinate. In matrices, $\Theta$ lists the $d$ columns of $\alpha$, and multiplying on the left by $\rho_S(h)$ multiplies each column.

^pf-76-9

*Uses:* [[§7 Vector Space of Linear Maps#^ladr-3-4|§3.4]]

> [!theorem] Corollary §76.10: The Peter–Weyl Theorem Restricted to $G \times \{e\}$
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. As representations of $G$, acting on $\mathbb{C}G$ by left multiplication and on $\operatorname{Hom}(S_i, S_i)$ by $h \ast \alpha = \rho_{S_i}(h) \circ \alpha$,
>
> $$
> \mathbb{C}G \cong \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i) \cong \bigoplus_{i=1}^r S_i^{\oplus \dim S_i}.
> $$
>
> *Source: not from class*

^cor-76-10

> [!proof]+ Proof
> On the subgroup $G \times \{e\}$, identified with $G$ by $h \mapsto (h, e)$, the action on $\mathbb{C}G$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]) is $h \star e_g = e_{hg}$, the regular representation, and the action on $\operatorname{Hom}(S_i, S_i)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-3|§76.3]]) is $\alpha \mapsto \rho_{S_i}(h) \circ \alpha$. An isomorphism of representations of $G \times G$ commutes in particular with the elements $(h, e)$, so $\mathrm{PW}$ (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]) is an isomorphism of representations of $G$. The second isomorphism replaces each summand $\operatorname{Hom}(S_i, S_i)$ by $S_i^{\oplus \dim S_i}$ (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-9|§76.9]]), which is allowed by Lemma [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]].

^pf-76-10

*Uses:* [[§76 The Peter–Weyl Theorem#^def-76-1|Def. §76.1]], [[§76 The Peter–Weyl Theorem#^def-76-3|Def. §76.3]], [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]], [[§76 The Peter–Weyl Theorem#^lem-76-9|§76.9]], [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]]

This is WS 19.3 (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]]); the theorem records in addition what multiplication on the right does. It is not a second proof of WS 19.3: the proof of the theorem uses WS 19.4, which was deduced from WS 19.3.

![[m493-76-3.svg]]

*(Not from lecture; figure added.)* Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]] for $S_3$. The six basis vectors $e_g$ of $\mathbb{C}S_3$ on the left; on the right the target of $\mathrm{PW}$, three square matrices with $1 + 1 + 4 = 6$ entries in all, for the trivial representation, the sign representation and $U$ (Example [[§71 The Character Table#^ex-71-1|§71.1]]). The map $\mathrm{PW}$ is a linear bijection between the two six-dimensional spaces, and it turns multiplication of $g$ by $h_1$ on the left and by $h_2^{-1}$ on the right into multiplication of each matrix by $\rho(h_1)$ on the left and by $\rho(h_2)^{-1}$ on the right.

## Two Examples from the Board

> [!example] Example §76.2: Peter–Weyl for $\mathbb{Z}/4\mathbb{Z}$
> Let $G = \mathbb{Z}/4\mathbb{Z} = \{0, 1, 2, 3\}$; the identity is $0$. In the permutation basis $e_0, e_1, e_2, e_3$ of $\mathbb{C}G$, the element $j$ sends $e_k$ to $e_{j+k}$, so $\rho_{\mathbb{C}G}(0) = \mathrm{Id}$ and
>
> $$
> \rho_{\mathbb{C}G}(1) = \begin{pmatrix} 0&0&0&1 \\ 1&0&0&0 \\ 0&1&0&0 \\ 0&0&1&0 \end{pmatrix}, \quad \rho_{\mathbb{C}G}(2) = \begin{pmatrix} 0&0&1&0 \\ 0&0&0&1 \\ 1&0&0&0 \\ 0&1&0&0 \end{pmatrix}, \quad \rho_{\mathbb{C}G}(3) = \begin{pmatrix} 0&1&0&0 \\ 0&0&1&0 \\ 0&0&0&1 \\ 1&0&0&0 \end{pmatrix}.
> $$
>
> The simple representations are the four one-dimensional representations $S_k = \mathbb{C}_k$, $0 \leq k \leq 3$, with $\rho_k(j) = [i^{jk}]$ (Proposition [[§72 Representations of Cyclic Groups#^prop-72-4|§72.4]] for $N = 4$, where $e^{2\pi i/4} = i$; Theorem [[§72 Representations of Cyclic Groups#^thm-72-5|§72.5]]). Each occurs once in $\mathbb{C}G$ (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]]), so in a basis adapted to $\mathbb{C}G \cong S_0 \oplus S_1 \oplus S_2 \oplus S_3$ the same representation is diagonal:
>
> $$
> \rho(0) = \mathrm{Id}, \quad \rho(1) = \operatorname{diag}(1, i, -1, -i), \quad \rho(2) = \operatorname{diag}(1, -1, 1, -1), \quad \rho(3) = \operatorname{diag}(1, -i, -1, i).
> $$
>
> Such a basis is $f_k = \sum_{j=0}^{3} i^{-jk}e_j$, $0 \leq k \leq 3$: shifting the index, $\rho_{\mathbb{C}G}(1)(f_k) = \sum_j i^{-jk}e_{j+1} = i^k f_k$.
>
> *The map $\mathrm{PW}$.* Each $\operatorname{Hom}(S_k, S_k)$ consists of $1 \times 1$ matrices, and $\phi_{S_k}(x) = \big[\sum_j i^{jk}a_j\big]$. Reading off the diagonal entries above, for $x = a_0e_0 + a_1e_1 + a_2e_2 + a_3e_3$,
>
> $$
> \mathrm{PW}(x) = \big([a_0 + a_1 + a_2 + a_3],\ [a_0 + ia_1 - a_2 - ia_3],\ [a_0 - a_1 + a_2 - a_3],\ [a_0 - ia_1 - a_2 + ia_3]\big).
> $$
>
> *The matrix of $x$ on $\mathbb{C}G$.* In the permutation basis, adding up the four permutation matrices with the coefficients $a_j$,
>
> $$
> \phi_{\mathbb{C}G}(x) = \begin{pmatrix} a_0&a_3&a_2&a_1 \\ a_1&a_0&a_3&a_2 \\ a_2&a_1&a_0&a_3 \\ a_3&a_2&a_1&a_0 \end{pmatrix}.
> $$
>
> *WS 19.6 in this example.* Suppose the four entries of $\mathrm{PW}(x)$ vanish. In the adapted basis, $\phi_{\mathbb{C}G}(x)$ is the diagonal matrix with these four entries (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]]), so it is $0$; this is step (1). The matrix in the permutation basis is then $0$ as well, and its first column is $\phi_{\mathbb{C}G}(x)(e_0) = (a_0, a_1, a_2, a_3)$ (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-6|§76.6]]); so $x = 0$, which is step (2). The lecture chose an abelian group so that all blocks are $1 \times 1$; for $S_3$ the adapted basis gives blocks of sizes $1$, $1$, $2$, $2$ (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]], Example [[§75 The Regular Representation and Its Decomposition#^ex-75-3|§75.3]]).
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§75 The Regular Representation and Its Decomposition#^ex-75-1|§75.1]]; next Example [[§78 Characters Separate Conjugacy Classes#^ex-78-2|§78.2]].
>
> *Source: board 12/2*

^ex-76-2

**Transcription note (board page 12/2).** The handwritten page has $i$ and $-i$ as the last diagonal entries of $\rho(1)$ and $\rho(3)$, and $-a_3$ in the second entry of $\mathrm{PW}(x)$. The entries are $i^{jk}$, which gives $-i$, $i$ and $-ia_3$; the transcript of the lecture has “one, $i$, negative one, negative $i$” for $\rho(1)$, and the fourth entry on the page, $a_0 - ia_1 - a_2 + ia_3$, agrees with this.

*(Not from class.)* A direct check of injectivity in Example [[§76 The Peter–Weyl Theorem#^ex-76-2|§76.2]]: the four entries of $\mathrm{PW}(x)$ are the products of the rows of the matrix $(i^{jk})_{0 \leq k, j \leq 3}$ with $(a_0, a_1, a_2, a_3)$, and this matrix is invertible, because its rows $\chi_0, \ldots, \chi_3$ are orthogonal for $\langle \chi, \psi \rangle = \sum_j \chi(j)\,\overline{\psi(j)}$ (Lemma [[§72 Representations of Cyclic Groups#^lem-72-9|§72.9]]). The map $x \mapsto \mathrm{PW}(x)$ for a cyclic group is called the discrete Fourier transform.

![[m493-76-1.svg]]

*(Not from lecture; figure added.)* The two bases in Example [[§76 The Peter–Weyl Theorem#^ex-76-2|§76.2]]. Left: the matrix of $\phi_{\mathbb{C}G}(x)$ in the permutation basis; its first column (red) is $x$. Right: the same linear map in the basis adapted to the simple representations; its diagonal (blue) lists the four entries of $\mathrm{PW}(x)$. If the entries on the right vanish, the map is $0$, so the matrix on the left is $0$, and with it its first column.

> [!example] Example §76.3: $\phi_V$ Has a Kernel for $S_3$ Acting on $\{1, 2, 3\}$
> Step (2) of WS 19.6 uses that $G$ acts on itself (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-6|§76.6]]). For another permutation representation the statement fails. Let $S_3$ act on $\{1, 2, 3\}$, let $V = \mathbb{C}\{1, 2, 3\}$ (Definition [[§61 Representations and Subrepresentations#^def-61-2|§61.2]]), and let
>
> $$
> x = a\,e_{e} + b\,e_{(1\,2\,3)} + c\,e_{(1\,3\,2)} + d\,e_{(1\,2)} + e'\,e_{(2\,3)} + f\,e_{(1\,3)} \in \mathbb{C}S_3;
> $$
>
> on the board the coefficient of $e_{(2\,3)}$ is called $e$. Adding up the six permutation matrices with these coefficients,
>
> $$
> \phi_V(x) = \begin{pmatrix} a + e' & c + d & b + f \\ b + d & a + f & c + e' \\ c + f & b + e' & a + d \end{pmatrix}.
> $$
>
> For $a = b = c = 1$ and $d = e' = f = -1$ this is the zero matrix, although $x \neq 0$: the element $x = \sum_g \operatorname{sgn}(g)\,e_g$ is in the kernel of $\phi_V$.
>
> This does not contradict WS 19.6: $x$ is not in the kernel of $\mathrm{PW}$. On the sign representation (Example [[§61 Representations and Subrepresentations#^ex-61-2|§61.2]]) it acts by $\phi_{\mathrm{sign}}(x) = \big[\sum_g \operatorname{sgn}(g)^2\big] = [6]$. It is invisible in $V$ because $V$ is the direct sum of the trivial representation and $U$ (Proposition [[§61 Representations and Subrepresentations#^prop-61-3|§61.3]], Example [[§70 Schur's Lemma and Multiplicities#^ex-70-2|§70.2]]), in which the sign representation does not occur; and $\phi_{\mathrm{triv}}(x) = \big[\sum_g \operatorname{sgn}(g)\big] = [0]$ and $\phi_U(x) = 0$, because it is the restriction of $\phi_V(x) = 0$ to the subrepresentation $U$.
> *$S_3$ thread:* previous Example [[§76 The Peter–Weyl Theorem#^ex-76-1|§76.1]]; next Example [[§77 Frobenius's Group Determinant#^ex-77-1|§77.1]].
>
> *Source: board 12/2*

^ex-76-3

![[m493-76-2.svg]]

*(Not from lecture; figure added.)* Example [[§76 The Peter–Weyl Theorem#^ex-76-3|§76.3]] in blocks (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]]). Left: in a basis adapted to $\mathbb{C}S_3 \cong \mathrm{triv} \oplus \mathrm{sign} \oplus U \oplus U$, the matrix of $\phi_{\mathbb{C}S_3}(x)$ has four blocks, and every simple representation has a block. Right: on $V = \mathbb{C}\{1, 2, 3\}$ there are only the blocks of the trivial representation and of $U$. The element $x = \sum_g \operatorname{sgn}(g)\,e_g$ acts by $6$ on the sign representation and by $0$ on the other two, so it acts by $0$ on $V$ and not on $\mathbb{C}S_3$.
