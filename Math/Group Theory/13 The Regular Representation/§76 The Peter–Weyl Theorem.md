---
type: section
subject: "[[Group Theory]]"
chapter: 13
section: 76
tags: [group-theory, math493]
---
← [[§75 The Regular Representation and Its Decomposition]] · ↑ [[· 13 The Regular Representation]] · [[§77 Frobenius's Group Determinant]] →

*Stage: characters — The Peter–Weyl theorem for finite groups: the map sending $x \in \mathbb{C}G$ to its action on each simple $S_i$ is an isomorphism $\mathbb{C}G \cong \bigoplus_i \operatorname{Hom}(S_i, S_i)$ of representations of $G \times G$.*

*Source: Worksheet 19 (Lectures 36 and 37), from the printed sheet; for WS 19.5–19.6 and the two board examples, Lecture 37 (board page and transcript). The class's solution of the last problem, WS 19.6(2), given in Lecture 38, is Proposition [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]] with the second proof of Lemma [[§76 The Peter–Weyl Theorem#^lem-76-6|§76.6]].*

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

The group homomorphism $\rho_V$ sends each $g\in G$ to an invertible operator. Setting $\phi_V(e_g)=\rho_V(g)$ on the basis of $\mathbb{C}G$ determines a unique linear extension. Its values can be singular. For instance, take $G=\{e,a\}$ of order two and $\rho_V(a)=\operatorname{diag}(1,-1)$ on $\mathbb{C}^2$. Then

$$
\phi_V(3e_e+2e_a)=\operatorname{diag}(5,1),\qquad \phi_V(e_e+e_a)=\operatorname{diag}(2,0).
$$

To show that this linear map is a map of $G\times G$-representations, one must also check that it intertwines the two actions. On a basis vector this amounts to factoring $\rho_V(h_1gh_2^{-1})$ into three operators.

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
> *Source: not from lecture*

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

The goal of Worksheet 19, in the form Lecture 37 gave it, is

$$
\mathbb{C}G \cong \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i) \qquad \text{as representations of } G \times G,
$$

through the map $\mathrm{PW}$ (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]). This is a sharper form of WS 19.3 (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]]), which only sees $G$ acting on the left (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-9|§76.9]]).

The worksheet's plan. Both sides have dimension $|G|$, by WS 19.4 (Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]]). A linear map between spaces of the same finite dimension is bijective as soon as it is injective ([[§10 Invertibility and Isomorphisms#^ladr-3-65|Axler 3.65]]). So it is enough to show that $\mathrm{PW}$ is a homomorphism of representations of $G \times G$ (WS 19.5) and that it is injective (WS 19.6). The worksheet refers to the homework for a direct proof of surjectivity; that is Problem 12.4, Proposition [[§76 The Peter–Weyl Theorem#^prop-76-13|§76.13]] in [[§76 The Peter–Weyl Theorem|§76]].

> [!theorem] Proposition §76.3: $\phi_V$ and the Peter–Weyl Map Commute with $G \times G$
> Let $G$ be a finite group.
>
> 1. For every representation $V$ of $G$ over $\mathbb{C}$, $\phi_V: \mathbb{C}G \to \operatorname{Hom}(V, V)$ is a homomorphism of representations of $G \times G$ (Definition [[§61 Representations and Subrepresentations#^def-61-4|§61.4]]).
> 2. $\mathrm{PW}: \mathbb{C}G \to \bigoplus_i \operatorname{Hom}(S_i, S_i)$ is a homomorphism of representations of $G \times G$.
>
> *Source: WS 19.5 · Lecture 37 (worksheet session)*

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

WS 19.6 shows that an element $x \in \mathbb{C}G$ with $\mathrm{PW}(x) = 0$ is zero. Lecture 37 described the idea with two bases of one representation. In a basis adapted to a decomposition into simple representations, the matrix of $\phi_V(x)$ is block diagonal with blocks $\phi_{S_i}(x)$, so it vanishes when all $\phi_{S_i}(x)$ do; this holds for every $V$. For $V = \mathbb{C}G$ in its permutation basis, the same matrix shows the coefficients of $x$. The two lemmas below are these two steps.

> [!theorem] Lemma §76.4: $\phi_V$ under Isomorphisms and Direct Sums
> Let $G$ be a finite group, $x \in \mathbb{C}G$, and let $V$, $W$, $V_1, \ldots, V_m$ be finite-dimensional complex representations of $G$.
>
> 1. If $T: V \to W$ is an isomorphism of representations (Definition [[§61 Representations and Subrepresentations#^def-61-5|§61.5]]), then $\phi_W(x) = T \circ \phi_V(x) \circ T^{-1}$. In particular $\phi_V(x) = 0$ exactly when $\phi_W(x) = 0$.
> 2. Let $E = V_1 \oplus \cdots \oplus V_m$ be the external direct sum (Definition [[§70 Schur's Lemma and Multiplicities#^def-70-1|§70.1]]). Then $\phi_E(x)$ acts on each coordinate, $\phi_E(x)(v_1, \ldots, v_m) = \big(\phi_{V_1}(x)(v_1), \ldots, \phi_{V_m}(x)(v_m)\big)$, and in a basis of $E$ made from bases of $V_1, \ldots, V_m$ its matrix is block diagonal with the blocks $\phi_{V_1}(x), \ldots, \phi_{V_m}(x)$. In particular $\phi_E(x) = 0$ exactly when $\phi_{V_k}(x) = 0$ for all $k$.
>
> *Source: Lecture 37, board*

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
> *Source: Lecture 38*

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
> *Source: Lecture 38 (computer slides)*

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
> *Source: WS 19.6(2) · Lecture 37, board*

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
> *(Lecture 38, the class's solution of WS 19.6(2).)* Suppose $\phi_{\mathbb{C}G}(x) = \sum_h a_h\,\rho_{\mathbb{C}G}(h) = 0$, so every entry of this matrix is $0$. For $h \in G$, the entry in row $h$ and column $e$ is $a_{he^{-1}} = a_h$ (Proposition [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]](2)). Hence $a_h = 0$ for every $h$, and $x = 0$. Equivalently, the $|G|$ permutation matrices $\rho_{\mathbb{C}G}(h)$ are linearly independent.

^pf-76-6-2

*Uses:* [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]]

In matrices: the column of $\phi_{\mathbb{C}G}(x)$ that belongs to the basis vector $e_e$ lists the coefficients $a_g$ of $x$. This uses that $G$ acts on itself; for another permutation representation, $\phi_V$ can have a kernel (Example [[§76 The Peter–Weyl Theorem#^ex-76-3|§76.3]]). The class's solution (Lecture 38, the second proof) reads the same column inside the full pattern of Proposition [[§76 The Peter–Weyl Theorem#^prop-76-5|§76.5]], in which every coefficient occurs once in each row and each column.

> [!theorem] Proposition §76.7: The Peter–Weyl Map Is Injective
> Let $G$ be a finite group and $x = \sum_g a_ge_g \in \mathbb{C}G$ with $\mathrm{PW}(x) = 0$.
>
> 1. $\phi_V(x) = 0$ for every finite-dimensional complex representation $V$ of $G$.
> 2. $x = 0$.
>
> *Source: WS 19.6 · Lecture 37, board*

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
> *Source: WS 19 · Lecture 37*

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
> *Source: not from lecture*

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
> *Source: not from lecture*

^cor-76-10

> [!proof]+ Proof
> On the subgroup $G \times \{e\}$, identified with $G$ by $h \mapsto (h, e)$, the action on $\mathbb{C}G$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-1|§76.1]]) is $h \star e_g = e_{hg}$, the regular representation, and the action on $\operatorname{Hom}(S_i, S_i)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-3|§76.3]]) is $\alpha \mapsto \rho_{S_i}(h) \circ \alpha$. An isomorphism of representations of $G \times G$ commutes in particular with the elements $(h, e)$, so $\mathrm{PW}$ (Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]]) is an isomorphism of representations of $G$. The second isomorphism replaces each summand $\operatorname{Hom}(S_i, S_i)$ by $S_i^{\oplus \dim S_i}$ (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-9|§76.9]]), which is allowed by Lemma [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]].

^pf-76-10

*Uses:* [[§76 The Peter–Weyl Theorem#^def-76-1|Def. §76.1]], [[§76 The Peter–Weyl Theorem#^def-76-3|Def. §76.3]], [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]], [[§76 The Peter–Weyl Theorem#^lem-76-9|§76.9]], [[§70 Schur's Lemma and Multiplicities#^lem-70-2|§70.2]]

This is WS 19.3 (Proposition [[§75 The Regular Representation and Its Decomposition#^prop-75-4|§75.4]]); the theorem records in addition what multiplication on the right does. With the proof of the theorem given above it is not a second proof of WS 19.3, since that proof uses WS 19.4, which was deduced from WS 19.3; with the direct proof of surjectivity (Proposition [[§76 The Peter–Weyl Theorem#^prop-76-13|§76.13]]) in place of the count of dimensions, it is one.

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
> *$\mathbb{Z}/4\mathbb{Z}$ thread:* previous Example [[§75 The Regular Representation and Its Decomposition#^ex-75-4|§75.4]]; next Example [[§78 Characters Separate Conjugacy Classes#^ex-78-2|§78.2]].
>
> *Source: Lecture 37, board*

^ex-76-2

**Transcription note (board page of Lecture 37).** The handwritten page has $i$ and $-i$ as the last diagonal entries of $\rho(1)$ and $\rho(3)$, and $-a_3$ in the second entry of $\mathrm{PW}(x)$. The entries are $i^{jk}$, which gives $-i$, $i$ and $-ia_3$; the transcript of the lecture has “one, $i$, negative one, negative $i$” for $\rho(1)$, and the fourth entry on the page, $a_0 - ia_1 - a_2 + ia_3$, agrees with this.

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
> *Source: Lecture 37, board*

^ex-76-3

![[m493-76-2.svg]]

*(Not from lecture; figure added.)* Example [[§76 The Peter–Weyl Theorem#^ex-76-3|§76.3]] in blocks (Lemma [[§76 The Peter–Weyl Theorem#^lem-76-4|§76.4]]). Left: in a basis adapted to $\mathbb{C}S_3 \cong \mathrm{triv} \oplus \mathrm{sign} \oplus U \oplus U$, the matrix of $\phi_{\mathbb{C}S_3}(x)$ has four blocks, and every simple representation has a block. Right: on $V = \mathbb{C}\{1, 2, 3\}$ there are only the blocks of the trivial representation and of $U$. The element $x = \sum_g \operatorname{sgn}(g)\,e_g$ acts by $6$ on the sign representation and by $0$ on the other two, so it acts by $0$ on $V$ and not on $\mathbb{C}S_3$.

## A Direct Proof of Surjectivity

*Source: Problem Set 12, Problems 12.3 and 12.4 (submitted). In the submitted proofs, (12.3.1)–(12.3.3) are the numbered equations of the submission, “Problem 12.3(1)” is Lemma [[§76 The Peter–Weyl Theorem#^lem-76-11|§76.11]], and “Problem 10.3” is Proposition [[§70 Schur's Lemma and Multiplicities#^prop-70-17|§70.17]]; that proposition uses the other order of the factors (the transcription note after Definition [[§76 The Peter–Weyl Theorem#^def-76-3|§76.3]]), and a subspace is invariant under one of the two actions exactly when it is invariant under the other, so simplicity is the same for both.*

Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]] obtains surjectivity from injectivity and a count of dimensions. The problem set proves it directly: the image of $\mathrm{PW}$ is a subrepresentation of a sum of pairwise non-isomorphic simple representations of $G \times G$ that reaches every summand, and such a subrepresentation is everything.

> [!theorem] Lemma §76.11: Subrepresentations of a Sum of Non-Isomorphic Simple Representations
> Let $H$ be a finite group, $k$ a field with $\mathbb{Q} \subseteq k$, and $T_1, \ldots, T_r$ finite-dimensional simple representations of $H$ over $k$ with $T_i \not\cong T_j$ for $i \neq j$. Let $\pi_j: \bigoplus_i T_i \to T_j$ be the projections, and let $X \subseteq \bigoplus_i T_i$ be a subrepresentation with $\pi_j(X) \neq \{0\}$ for every $j$. Then $X = \bigoplus_i T_i$.
>
> *Source: PS 12.3(1)*

^lem-76-11

> [!proof]+ Proof
> *Idea:* every simple subrepresentation of $X$ maps isomorphically to one $T_j$ and to zero in the others, so it is a whole summand; all summands are reached.
>
> *(As submitted.)* Write $T = \bigoplus_{i=1}^r T_i$, whose elements are tuples $(t_1, \dots, t_r)$ with $t_i \in T_i$, and on which $H$ acts componentwise: $h \cdot (t_1, \dots, t_r) = (h t_1, \dots, h t_r)$.
>
> **The projections.** For each $j$, $\pi_j(t_1, \dots, t_r) = t_j$ is linear, and
>
> $$
> \pi_j\big(h \cdot (t_1, \dots, t_r)\big) = h t_j = h \cdot \pi_j(t_1, \dots, t_r) ,
> $$
>
> so $\pi_j \colon T \to T_j$ is a homomorphism of representations. Hence $\pi_j(X)$ is a subrepresentation of $T_j$: it is a subspace, and $h \cdot \pi_j(x) = \pi_j(h \cdot x) \in \pi_j(X)$ for $x \in X$, since $h \cdot x \in X$. By hypothesis $\pi_j(X) \neq 0$, and $T_j$ is simple, so
>
> $$
> \pi_j(X) = T_j \qquad (j = 1, \dots, r) . \tag{12.3.1}
> $$
>
> **Decomposing $X$.** $X$ is a subspace of the finite-dimensional space $T$, and it is a representation of $H$. Since $k \supseteq \mathbb{Q}$, $|H| \neq 0$ in $k$. By Maschke's theorem, applied repeatedly (by induction on dimension), $X$ is an internal direct sum
>
> $$
> X = X_1 \oplus \dots \oplus X_m \tag{12.3.2}
> $$
>
> of simple subrepresentations $X_1, \dots, X_m$.
>
> **Simple subrepresentations of $T$.** Let $S \subseteq T$ be a simple subrepresentation. Since $S \neq 0$, it contains some $(t_1, \dots, t_r) \neq 0$, and some component $t_j \neq 0$; thus $\pi_j|_S \colon S \to T_j$ is not the zero map. It is a homomorphism of representations between simple representations, so by Schur's lemma (WS 17.2) it is an isomorphism. Hence
>
> $$
> \text{every simple subrepresentation } S \subseteq T \text{ satisfies } S \cong T_j \text{ for some } j . \tag{12.3.3}
> $$
>
> In particular, each $X_k$ in (12.3.2) is isomorphic to some $T_j$.
>
> **Each $X_k$ is one of the summands.** For each $j$, let
>
> $$
> T_j' = \{(0, \dots, 0, t_j, 0, \dots, 0) : t_j \in T_j\} \subseteq T
> $$
>
> be the $j$-th summand, the set of tuples whose $i$-th entry is $0$ for all $i \neq j$; it is a subrepresentation of $T$, and $\pi_j|_{T_j'} \colon T_j' \to T_j$ is an isomorphism of representations, so $T_j'$ is simple. Fix $k$, and let $j$ be such that $X_k \cong T_j$, by (12.3.3). For $i \neq j$, $\pi_i|_{X_k} \colon X_k \to T_i$ is a homomorphism between simple representations, so by Schur's lemma (WS 17.2) it is either zero or an isomorphism. If it were an isomorphism, then $T_i \cong X_k \cong T_j$, contradicting $T_i \not\cong T_j$. Hence $\pi_i|_{X_k} = 0$ for all $i \neq j$, that is, every element of $X_k$ has $i$-th entry $0$ for all $i \neq j$, so $X_k \subseteq T_j'$. Since $X_k$ is a nonzero subrepresentation of the simple representation $T_j'$, $X_k = T_j'$. Thus for each $k$ there is an index $j(k)$ with
>
> $$
> X_k = T_{j(k)}' .
> $$
>
> **$X$ is a sum of summands.** If $k \neq l$ and $j(k) = j(l)$, then $X_k = X_l$; but the sum (12.3.2) is direct, so $X_k = X_k \cap X_l = \{0\}$, contradicting that $X_k$ is simple, hence nonzero. So $k \mapsto j(k)$ is injective, and with $J = \{j(1), \dots, j(m)\}$,
>
> $$
> X = \bigoplus_{j \in J} T_j' .
> $$
>
> **Every summand occurs.** If $j \notin J$, then every element of $X = \bigoplus_{i \in J} T_i'$ has $j$-th entry $0$, so $\pi_j(X) = 0$, contradicting (12.3.1). Hence $J = \{1, \dots, r\}$ and
>
> $$
> X = \bigoplus_{j=1}^r T_j' = \bigoplus_{i=1}^r T_i .
> $$

^pf-76-11

> [!example] Example §76.4: Isomorphic Summands Allow a Diagonal
> For the trivial group $H = \{e\}$ and $T = k$, the diagonal $X = \{(a, a) : a \in k\}$ is a subrepresentation of $T \oplus T$ with nonzero projections onto both summands, and $X \neq T \oplus T$. So Lemma [[§76 The Peter–Weyl Theorem#^lem-76-11|§76.11]] needs $T_i \not\cong T_j$.
>
> *Source: PS 12.3(2)*

^ex-76-4

> [!proof]+ Proof
> *(As submitted.)* Let $H = \{e\}$ be the trivial group, and let $T = k$ with $e$ acting as the identity. Since $T$ is one-dimensional, its only subspaces are $\{0\}$ and $T$, so $T$ is simple. Take $T_1 = T_2 = T$, so that $T \oplus T = k^2$, with summands the $x$-axis $\{(a, 0)\}$ and the $y$-axis $\{(0, b)\}$; here $T_1 \cong T_2$. Let
>
> $$
> X = \{(a, a) : a \in k\} \subseteq T \oplus T .
> $$
>
> **$X$ is a subrepresentation.** $X$ is a subspace, and the only element of $H$ acts as the identity, so $X$ is preserved by $H$.
>
> **Both projections are nonzero.** $(1, 1) \in X$, and $\pi_1(1, 1) = 1 \neq 0$, $\pi_2(1, 1) = 1 \neq 0$. Hence $\pi_1(X) \neq 0$ and $\pi_2(X) \neq 0$.
>
> **$X$ is proper.** $(1, 0) \in T \oplus T$ but $(1, 0) \notin X$, since its two entries differ. So $X \subsetneq T \oplus T$.
>
> Thus $X$ is a subrepresentation of $T \oplus T$ with nonzero projection onto both summands, yet $X \neq T \oplus T$. So the conclusion of (1) fails when $T_i \cong T_j$ for some $i \neq j$, and that assumption is necessary.

^pf-ex-76-4

> [!theorem] Lemma §76.12: The Representations $\operatorname{Hom}(S_i, S_i)$ of $G \times G$ Are Pairwise Non-Isomorphic
> Let $G$ be a finite group with simple complex representations $S_1, \ldots, S_r$, each isomorphism class listed once. For $i \neq j$, $\operatorname{Hom}(S_i, S_i) \not\cong \operatorname{Hom}(S_j, S_j)$ as representations of $G \times G$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-3|§76.3]]).
>
> *Source: PS 12.4(1)*

^lem-76-12

> [!proof]+ Proof
> *Idea:* restricted to $G \times \{e\}$, $\operatorname{Hom}(S_i, S_i) \cong S_i^{\oplus\dim S_i}$, and these are not isomorphic for different $i$.
>
> *(As submitted.)* Write $\rho_i = \rho_{S_i}$ and $d_i = \dim S_i \geq 1$; $S_i \neq 0$ since it is simple. Recall that $G \times G$ acts on $\operatorname{Hom}(S_i, S_i)$ by $(h_1, h_2) \ast \alpha = \rho_i(h_1) \circ \alpha \circ \rho_i(h_2^{-1})$.
>
> **Restricting to $G \times \{e\}$.** Taking $h_2 = e$, the rule $g \cdot \alpha = (g, e) \ast \alpha = \rho_i(g) \circ \alpha$ makes $\operatorname{Hom}(S_i, S_i)$ a representation of $G$. If $\beta \colon \operatorname{Hom}(S_i, S_i) \to \operatorname{Hom}(S_j, S_j)$ is an isomorphism of $(G \times G)$-representations, then in particular $\beta\big((g, e) \ast \alpha\big) = (g, e) \ast \beta(\alpha)$ for all $g \in G$, so $\beta$ is also an isomorphism of these $G$-representations.
>
> **$\operatorname{Hom}(S_i, S_i) \cong S_i^{\oplus d_i}$ as $G$-representations.** Fix a basis $f_1, \dots, f_{d_i}$ of $S_i$ and define
>
> $$
> \Theta \colon \operatorname{Hom}(S_i, S_i) \to S_i^{\oplus d_i} , \qquad \Theta(\alpha) = \big(\alpha(f_1), \dots, \alpha(f_{d_i})\big) .
> $$
>
> $\Theta$ is linear, and it is bijective since a linear map may be prescribed arbitrarily on a basis. For $g \in G$,
>
> $$
> \Theta\big(\rho_i(g) \circ \alpha\big) = \big(\rho_i(g)\, \alpha(f_1), \dots, \rho_i(g)\, \alpha(f_{d_i})\big) = g \cdot \Theta(\alpha) ,
> $$
>
> where $G$ acts on $S_i^{\oplus d_i}$ componentwise. Hence $\Theta$ is an isomorphism of $G$-representations.
>
> **$\operatorname{Hom}(S_i, S_i) \not\cong \operatorname{Hom}(S_j, S_j)$.** Let $i \neq j$ and suppose $\operatorname{Hom}(S_i, S_i) \cong \operatorname{Hom}(S_j, S_j)$ as $(G \times G)$-representations. By the two preceding paragraphs, there is an isomorphism of $G$-representations $\gamma \colon S_i^{\oplus d_i} \to S_j^{\oplus d_j}$. Then $\alpha \mapsto \gamma \circ \alpha$ is a linear isomorphism $\operatorname{Hom}_G(S_i, S_i^{\oplus d_i}) \to \operatorname{Hom}_G(S_i, S_j^{\oplus d_j})$, with inverse $\alpha \mapsto \gamma^{-1} \circ \alpha$, so
>
> $$
> \dim \operatorname{Hom}_G\big(S_i, S_i^{\oplus d_i}\big) = \dim \operatorname{Hom}_G\big(S_i, S_j^{\oplus d_j}\big) .
> $$
>
> Since $S_i \not\cong S_j$ are simple, WS 17.5 (applied to the list $S_i, S_j$) gives
>
> $$
> \dim \operatorname{Hom}_G\big(S_i, S_i^{\oplus d_i}\big) = 1 \cdot d_i = d_i , \qquad \dim \operatorname{Hom}_G\big(S_i, S_j^{\oplus d_j}\big) = 1 \cdot 0 + 0 \cdot d_j = 0 .
> $$
>
> Hence $d_i = 0$, contradicting $d_i \geq 1$. Therefore $\operatorname{Hom}(S_i, S_i) \not\cong \operatorname{Hom}(S_j, S_j)$ as $(G \times G)$-representations.

^pf-76-12

The isomorphism $\operatorname{Hom}(S_i, S_i) \cong S_i^{\oplus\dim S_i}$ of $G$-representations in this proof is Lemma [[§76 The Peter–Weyl Theorem#^lem-76-9|§76.9]].

> [!theorem] Proposition §76.13: The Peter–Weyl Map Is Surjective
> Let $G$ be a finite group. The Peter–Weyl map $\mathrm{PW}: \mathbb{C}G \to \bigoplus_i \operatorname{Hom}(S_i, S_i)$ (Definition [[§76 The Peter–Weyl Theorem#^def-76-4|§76.4]]) is surjective.
>
> *Source: PS 12.4(2)*

^prop-76-13

> [!proof]+ Proof
> *Idea:* Lemma [[§76 The Peter–Weyl Theorem#^lem-76-11|§76.11]] for $H = G \times G$ and $T_i = \operatorname{Hom}(S_i, S_i)$, applied to the image of $\mathrm{PW}$; it reaches every summand because $\phi_{S_i}(e_e) = \mathrm{Id}_{S_i}$.
>
> *(As submitted.)* Let $T = \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i)$, with projections $\pi_i \colon T \to \operatorname{Hom}(S_i, S_i)$, and let $X = \mathrm{PW}(\mathbb{C} G) \subseteq T$ be the image of $\mathrm{PW}$. We apply Problem 12.3(1) with $H = G \times G$, $k = \mathbb{C}$, and $T_i = \operatorname{Hom}(S_i, S_i)$.
>
> **The hypotheses on $H$ and the $T_i$.** $H = G \times G$ is finite, and $\mathbb{C} \supseteq \mathbb{Q}$. Each $T_i = \operatorname{Hom}(S_i, S_i)$ is a simple $(G \times G)$-representation by Problem 10.3, and $T_i \not\cong T_j$ for $i \neq j$ by (1).
>
> **$X$ is a subrepresentation.** $X$ is a subspace, being the image of a linear map. If $x = \mathrm{PW}(y) \in X$ with $y \in \mathbb{C} G$ and $(h_1, h_2) \in G \times G$, then since $\mathrm{PW}$ is a map of $(G \times G)$-representations,
>
> $$
> (h_1, h_2) \cdot x = (h_1, h_2) \cdot \mathrm{PW}(y) = \mathrm{PW}\big((h_1, h_2) \cdot y\big) \in X .
> $$
>
> **Each projection of $X$ is nonzero.** By the definition of $\mathrm{PW}$, $\pi_i \circ \mathrm{PW} = \phi_{S_i}$. For the identity $e \in G$,
>
> $$
> \pi_i\big(\mathrm{PW}(e_e)\big) = \phi_{S_i}(e_e) = \rho_{S_i}(e) = \mathrm{Id}_{S_i} \neq 0 ,
> $$
>
> since $S_i \neq 0$. Hence $\pi_i(X) \neq 0$ for each $i$.
>
> **Conclusion.** By Problem 12.3(1), $X = T$, i.e.,
>
> $$
> \mathrm{PW}(\mathbb{C} G) = \bigoplus_{i=1}^r \operatorname{Hom}(S_i, S_i) ,
> $$
>
> so $\mathrm{PW}$ is surjective.

^pf-76-13

*Uses:* [[§76 The Peter–Weyl Theorem#^lem-76-11|§76.11]]

With injectivity (WS 19.6, Proposition [[§76 The Peter–Weyl Theorem#^prop-76-7|§76.7]]) this proves Theorem [[§76 The Peter–Weyl Theorem#^thm-76-8|§76.8]] again without counting dimensions; read backwards, the count of dimensions then gives $|G| = \sum_i (\dim S_i)^2$ (Corollary [[§75 The Regular Representation and Its Decomposition#^cor-75-5|§75.5]]) once more.

> [!remark] Remark: Beyond Finite Groups
> According to the problem set, this proof adapts to every group $G$: for any finite list $S_1, \ldots, S_r$ of pairwise non-isomorphic simple complex representations, the map $\mathbb{C}G \to \bigoplus_i \operatorname{Hom}(S_i, S_i)$ is surjective. The adaptation (in particular of Problem 10.3) is not carried out there or in these notes.
>
> *Source: PS 12.4*

^rem-76-1
