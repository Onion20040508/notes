---
type: section
subject: "[[Differentiable Manifolds]]"
chapter: 8
section: 61
tags: [differentiable-manifolds, math591]
---
← [[§60 Lie Groups and Left-Invariant Vector Fields]] · ↑ [[· 8 Vector Fields and Lie Groups]] · [[§62 Sets of Measure Zero]] →

*Stage: symmetry — Maps of Lie groups induce maps of Lie algebras that preserve brackets; for a linear group the bracket is the matrix commutator.*

*Lecture 18. Lie group morphisms and the Lie algebra, which the identification $\mathfrak{g} \cong T_eG$ now puts within reach.*

> [!remark] Remark: Recap: $\mathfrak{g}$ Is $T_eG$
> A recap: Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]], Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-10|§60.10]] and [[§60 Lie Groups and Left-Invariant Vector Fields|§60]] already work on $T_eG$ and write its elements with capital letters. The Lie algebra is identified with the tangent space at the identity, $\mathfrak{g} \cong T_eG$ by $\mathrm{ev}$ (Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-9|§60.9]]), as vector spaces, keeping in mind that the Lie bracket comes from commuting left-invariant fields. That is Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-4|§60.4]] read through Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]]: to compute the bracket of $A, B \in T_eG$,
>
> 1. extend $A$ and $B$ to the left-invariant fields $\mathbf{X}^A$, $\mathbf{X}^B$, their left-invariant extensions (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-5|§60.5]]; they lie in $\mathfrak{g}$ by Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-8|§60.8]]);
> 2. take the commutator $[\mathbf{X}^A, \mathbf{X}^B]$ of vector fields;
> 3. evaluate it at the identity: $[A, B] = [\mathbf{X}^A, \mathbf{X}^B]_e$.
>
> This is the definition. Elements of $T_eG$ are written with capital letters, since they are thought of as matrices.
>
> *Source: Lecture 18*

^rem-61-1

The question of Lecture 17, restated: for a matrix group (a linear group, Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-4|§61.4]] below), can the bracket be identified directly on the tangent space at the identity? The answer is the matrix commutator (Theorem [[§61 Lie Group Morphisms and Linear Groups#^thm-61-8|§61.8]] below; its base cases are $\mathrm{GL}(d, \mathbb{R})$, Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-10|§60.10]], and $\mathrm{GL}(d, \mathbb{C})$, Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-7|§61.7]]); to get there, the course uses the general idea below, Lie group morphisms.

> [!definition] Definition §61.1: Lie Group Morphism
> Let $H$ and $G$ be [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-1|Lie groups]]. A **Lie group morphism** (homomorphism) $F : H \to G$ is a map that is both [[§19 Smooth Functions and Smooth Maps#^def-19-3|smooth]] and a [[§15 Homomorphisms#^def-15-1|group morphism]]: $F(gh) = F(g)F(h)$ for all $g, h \in H$.
>
> *Lee: Ch. 7, Lie Group Homomorphisms*

^def-61-1

A Lie group is a manifold and a group whose group operations are smooth, so a morphism preserves both structures. In particular it preserves the identity:

> [!theorem] Lemma §61.1: A Lie Group Morphism Preserves the Identity
> If $F : H \to G$ is a Lie group morphism, then $F(e_H) = e_G$.
>
> *Source: Lecture 18 · filled in*

^lem-61-1

> [!proof]+ Proof
> $F(e_H) = F(e_He_H) = F(e_H)F(e_H)$; multiplying on the left by $F(e_H)^{-1}$ gives $e_G = F(e_H)$.

^pf-61-1

So $F$ has a differential at the identity,

$$
dF_e : T_{e}H \longrightarrow T_{e}G, \qquad \text{that is,} \qquad dF_e : \mathfrak{h} \longrightarrow \mathfrak{g},
$$

a linear map between the Lie algebras, and the natural question is whether this map preserves commutators.

A linear map between Lie algebras that preserves brackets is a Lie algebra morphism (Definition [[§58 Lie Bracket and Lie Algebra#^def-58-3|§58.3]]); so the question is whether $dF_e$ is one.

> [!theorem] Lemma §61.2: Left-Invariant Fields Related by a Morphism
> Let $F : H \to G$ be a Lie group morphism (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-1|§61.1]]) and $A \in T_eH$, and put $\tilde A = dF_e(A) \in T_eG$. Let $\mathbf{X}^A \in \mathfrak{X}(H)$ and $\mathbf{Y}^{\tilde A} \in \mathfrak{X}(G)$ be the left-invariant extensions of $A$ and of $\tilde A$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-5|§60.5]]; smooth by Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-8|§60.8]]). Here the letter $\mathbf{Y}$ only marks a field on $G$: $\mathbf{Y}^{\tilde A}$ is the left-invariant extension of $\tilde A$, not its right-invariant extension of Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-9|§60.9]]. Then $\mathbf{X}^A$ and $\mathbf{Y}^{\tilde A}$ are $F$-related (Definition [[§59 Related Vector Fields#^def-59-2|§59.2]]):
>
> $$
> dF_h\big(\mathbf{X}^A_h\big) = \mathbf{Y}^{\tilde A}_{F(h)} \in T_{F(h)}G \qquad \text{for every } h \in H .
> $$
>
> *Lee: proof of Theorem 8.44*

^lem-61-2

> [!proof]+ Proof
> *(Lecture 18: the claim in the proof that Lie group morphisms preserve brackets. The final diagram chase, left to the class, is completed.)* Fix $h \in H$; the displayed equality is to be shown. *$F(e) = e$.* By Lemma [[§61 Lie Group Morphisms and Linear Groups#^lem-61-1|§61.1]], $F(e_H) = e_G$; so $dF_e$ maps $T_eH$ to $T_eG$, and $\tilde A \in T_eG$.
>
> *The square.* Here it is essential that $F$ is a group morphism. Consider the square
>
> $$
> F \circ L_h = L_{F(h)} \circ F : H \to G .
> $$
>
> It commutes: for $x \in H$, $F(L_h(x)) = F(hx) = F(h)F(x) = L_{F(h)}(F(x))$, where $L$ always denotes left multiplication in the corresponding group. Differentiate it at $e \in H$. Since $L_h(e) = h$ and $F(e) = e$, the chain rule (Theorem [[§28 Derivations and the Abstract Tangent Space#^thm-28-6|§28.6]]) gives the commutative square of differentials
>
> $$
> dF_h \circ d(L_h)_e = d\big(L_{F(h)}\big)_e \circ dF_e : T_eH \to T_{F(h)}G .
> $$
>
> *The chase.* *(Completed.)* Chase where $A$ goes under this diagram:
>
> $$
> \begin{aligned}
> &\text{along the bottom, then up:} && A \mapsto d(L_h)_e(A) = \mathbf{X}^A_h \mapsto dF_h(\mathbf{X}^A_h), \\
> &\text{up, then along the top:} && A \mapsto dF_e(A) = \tilde A \mapsto d(L_{F(h)})_e(\tilde A) = \mathbf{Y}^{\tilde A}_{F(h)},
> \end{aligned}
> $$
>
> both by Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-5|§60.5]], for $H$ at the point $h$ and for $G$ at the point $F(h)$. The square commutes, so $dF_h(\mathbf{X}^A_h) = \mathbf{Y}^{\tilde A}_{F(h)}$; as $h$ was arbitrary, this is the claim.

^pf-61-2

*Uses:* [[§28 Derivations and the Abstract Tangent Space#^thm-28-6|§28.6]], [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-5|Def. §60.5]], [[§61 Lie Group Morphisms and Linear Groups#^lem-61-1|§61.1]]

![[m591-56-1.svg]]

![[m591-56-2.svg]]

![[m591-56-3.svg]]

*Top left: the group square, which commutes because $F$ is a morphism. Top right: its differential at $e$, which commutes by the chain rule. Below: where $A$ goes. Both routes end at the same vector, which is the statement that $\mathbf{X}^A$ and $\mathbf{Y}^{\tilde A}$ are $F$-related.*

> [!theorem] Proposition §61.3: Lie Group Morphisms Preserve Brackets
> Let $F : H \to G$ be a [[§61 Lie Group Morphisms and Linear Groups#^def-61-1|Lie group morphism]]. For all $A, B \in T_eH$,
>
> $$
> dF_e\big([A, B]\big) = \big[dF_e(A), dF_e(B)\big] \in T_eG ,
> $$
>
> that is, $dF_e : \mathfrak{h} \to \mathfrak{g}$ is a Lie algebra morphism (Definition [[§58 Lie Bracket and Lie Algebra#^def-58-3|§58.3]]).
>
> *Lee: Theorem 8.44*

^prop-61-3

> [!proof]+ Proof
> *(Lecture 18, a soft proof.)* Since the bracket is defined in terms of vector fields, the proof passes to vector fields. Let $A, B \in T_eH$, put $\tilde A = dF_e(A)$ and $\tilde B = dF_e(B)$ in $T_eG$, and let $\mathbf{X}^A, \mathbf{X}^B \in \mathfrak{X}(H)$ and $\mathbf{Y}^{\tilde A}, \mathbf{Y}^{\tilde B} \in \mathfrak{X}(G)$ be the left-invariant extensions (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-5|§60.5]] and Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-8|§60.8]], applied to $H$ and to $G$). By Lemma [[§61 Lie Group Morphisms and Linear Groups#^lem-61-2|§61.2]], applied to $A$ and to $B$, $\mathbf{X}^A$ is $F$-related to $\mathbf{Y}^{\tilde A}$ and $\mathbf{X}^B$ to $\mathbf{Y}^{\tilde B}$ (Definition [[§59 Related Vector Fields#^def-59-2|§59.2]]), so by Proposition [[§59 Related Vector Fields#^prop-59-3|§59.3]], $[\mathbf{X}^A, \mathbf{X}^B]$ is $F$-related to $[\mathbf{Y}^{\tilde A}, \mathbf{Y}^{\tilde B}]$. Evaluate at $e \in H$, using $F(e) = e$:
>
> $$
> dF_e\big([\mathbf{X}^A, \mathbf{X}^B]_e\big) = [\mathbf{Y}^{\tilde A}, \mathbf{Y}^{\tilde B}]_{F(e)} = [\mathbf{Y}^{\tilde A}, \mathbf{Y}^{\tilde B}]_e .
> $$
>
> By Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]] the left side is $dF_e([A, B])$ and the right side is $[\tilde A, \tilde B] = [dF_e(A), dF_e(B)]$: that is exactly the proposition.

^pf-61-3

*Uses:* [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-5|Def. §60.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-8|§60.8]], [[§59 Related Vector Fields#^def-59-2|Def. §59.2]], [[§59 Related Vector Fields#^prop-59-3|§59.3]], [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|Def. §60.6]], [[§61 Lie Group Morphisms and Linear Groups#^lem-61-2|§61.2]]

The commutator for the general linear group $\mathrm{GL}(d, \mathbb{R})$ is Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-10|§60.10]]; next, the commutator for $\mathrm{GL}(d, \mathbb{C})$ (Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-7|§61.7]]) and for any linear group (Theorem [[§61 Lie Group Morphisms and Linear Groups#^thm-61-8|§61.8]]).

**Transcription note (Lecture 18).** Page 47 of the handwritten notes begins the proof with “take $A \in T_hH$”; $A \in T_eH$. Page 48 writes the second field as $\mathbf{Y}^{\hat B}$ in one place; it is $\mathbf{Y}^{\tilde B}$, with $\tilde B = dF_e(B)$.

## Lie Subgroups

*(Not from lecture. Lie subgroups are used in the lectures without a separate definition (Theorem [[§61 Lie Group Morphisms and Linear Groups#^thm-61-8|§61.8]], Lemma [[§71 The Exponential Map#^lem-71-8|§71.8]]). The definition below is Lee's, as quoted in the submitted solution of Assignment 8, Problem 2; Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-5|§61.5]] is the general form of the argument of Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1|§60.1]], which that solution carries out by hand for the Heisenberg group and for two subgroups of $\mathrm{SL}(2, \mathbb{R})$.)*

> [!theorem] Corollary §61.4: A Lie Group Morphism Has Constant Rank
> Let $F : H \to G$ be a Lie group morphism (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-1|§61.1]]). For every $h \in H$,
>
> $$
> dF_h = d\big(L_{F(h)}\big)_e \circ dF_e \circ \big( d(L_h)_e \big)^{-1} ,
> $$
>
> where $d(L_h)_e : T_eH \to T_hH$ and $d(L_{F(h)})_e : T_eG \to T_{F(h)}G$ are isomorphisms. So $dF_h$ has the same rank as $dF_e$ for every $h$. In particular, if $dF_e$ is injective, then $F$ is an immersion.
>
> *Lee: Theorem 7.5*

^cor-61-4

> [!proof]+ Proof
> *(Not from lecture; filled in.)* The proof of Lemma [[§61 Lie Group Morphisms and Linear Groups#^lem-61-2|§61.2]] differentiates the square $F \circ L_h = L_{F(h)} \circ F$ at $e$ and obtains
>
> $$
> dF_h \circ d(L_h)_e = d\big(L_{F(h)}\big)_e \circ dF_e : T_eH \to T_{F(h)}G .
> $$
>
> Left translations are diffeomorphisms (Lemma [[§60 Lie Groups and Left-Invariant Vector Fields#^lem-60-4|§60.4]]), so their differentials are isomorphisms (Corollary [[§28 Derivations and the Abstract Tangent Space#^cor-28-7|§28.7]]); composing on the right with $(d(L_h)_e)^{-1}$ gives the formula. Composing a linear map with isomorphisms changes neither its rank nor whether it is injective. So if $dF_e$ is injective, every $dF_h$ is, and $F$ is an immersion (Definition [[§36 Submersions#^def-36-2|§36.2]]).

^pf-61-4

*Uses:* [[§61 Lie Group Morphisms and Linear Groups#^lem-61-2|§61.2]], [[§60 Lie Groups and Left-Invariant Vector Fields#^lem-60-4|§60.4]], [[§28 Derivations and the Abstract Tangent Space#^cor-28-7|§28.7]], [[§36 Submersions#^def-36-2|Def. §36.2]]

For groups of matrices this formula is Lemma [[§44 SU(2) → SO(3)꞉ The Double Cover#^lem-44-4|§44.4]].

> [!definition] Definition §61.2: Lie Subgroup
> Let $G$ be a Lie group. A **Lie subgroup** of $G$ is a subgroup $H \subseteq G$ endowed with a topology and a smooth structure that make $H$ a Lie group (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-1|§60.1]]) and the inclusion $\iota : H \hookrightarrow G$ an immersion (Definition [[§36 Submersions#^def-36-2|§36.2]]). The inclusion is a group morphism, so by Corollary [[§61 Lie Group Morphisms and Linear Groups#^cor-61-4|§61.4]] it is the same to require that $H$ be a Lie group, $\iota$ be smooth, and $d\iota_e$ be injective. The topology of $H$ is part of the data; it need not be the subspace topology of $G$.
>
> *Lee: Ch. 7, Lie Subgroups*

^def-61-2

> [!remark]- Connections
> - The physicists' matrix Lie groups, closed subgroups of $\mathrm{GL}(n,\mathbb{C})$: [[§CB.1 Matrix Lie Groups, the Exponential Map and Lie Algebras#^def-cb-1-3|QFT Def. §CB.1.3]].
> - Subgroups of $GL_2(\mathbb{R})$ and $GL_3(\mathbb{R})$ as abstract groups: [[§5 A Zoo of Subgroups#^ex-5-5|493 Ex. §5.5]].
> - Where the hypothesis is used: [[§61 Lie Group Morphisms and Linear Groups#^thm-61-8|§61.8]], [[§71 The Exponential Map#^lem-71-8|§71.8]], [[§71 The Exponential Map#^thm-71-12|§71.12]]; examples: [[§71 The Exponential Map#^ex-71-3|Ex. §71.3]], [[§71 The Exponential Map#^ex-71-5|Ex. §71.5]].

> [!definition] Definition §61.3: Embedded Lie Subgroup
> A Lie subgroup $H$ of a Lie group $G$ (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-2|§61.2]]) is **embedded** if the inclusion $\iota : H \hookrightarrow G$ is an embedding (Definition [[§41 Embeddings#^def-41-1|§41.1]]). By Theorem [[§41 Embeddings#^thm-41-5|§41.5]] this means that $H$ is a regular submanifold of $G$ and carries its subspace topology and induced smooth structure.
>
> *Lee: Ch. 7, Lie Subgroups*

^def-61-3

> [!theorem] Proposition §61.5: A Subgroup That Is a Regular Submanifold Is an Embedded Lie Subgroup
> Let $G$ be a Lie group and $H \subseteq G$ a subgroup that is also a regular submanifold of $G$. Then $H$, with its subspace topology and induced smooth structure, is a Lie group, and an embedded Lie subgroup of $G$.
>
> *Lee: Proposition 7.11*

^prop-61-5

> [!proof]+ Proof
> *(Not from lecture: the argument of the proof of Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1|§60.1]], for any Lie group $G$.)* Let $\iota : H \to G$ be the inclusion, smooth by Lemma [[§37 Regular Submanifolds#^lem-37-5|§37.5]](1), and let $\mu : G \times G \to G$ and $j : G \to G$ be the multiplication and the inversion of $G$, smooth by Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-1|§60.1]].
>
> *Multiplication.* The map $\iota \times \iota : H \times H \to G \times G$, $(g, h) \mapsto (g, h)$, is smooth: its components are $\iota \circ \pi_1$ and $\iota \circ \pi_2$, smooth by Proposition [[§19 Smooth Functions and Smooth Maps#^prop-19-12|§19.12]] and Lemma [[§19 Smooth Functions and Smooth Maps#^lem-19-5|§19.5]], and a map into a product manifold is smooth when its components are, because in a product chart (Definition [[§19 Smooth Functions and Smooth Maps#^def-19-7|§19.7]]) its coordinate representation is the pair of the coordinate representations of its components. So $\mu \circ (\iota \times \iota) : H \times H \to G$, $(g, h) \mapsto gh$, is smooth. It has values in $H$, because $H$ is a subgroup; so it is smooth as a map into $H$ (Lemma [[§37 Regular Submanifolds#^lem-37-5|§37.5]](2)).
>
> *Inversion.* The map $j \circ \iota : H \to G$, $h \mapsto h^{-1}$, is smooth and has values in $H$; so it is smooth as a map into $H$.
>
> *Conclusion.* Smooth maps are continuous, so $H$ is a topological group (Definition [[§11 Topological Groups and Classical Matrix Groups#^def-11-1|§11.1]]) with smooth operations, a Lie group. The inclusion is an embedding (Corollary [[§37 Regular Submanifolds#^cor-37-10|§37.10]]), in particular an immersion; so $H$ is a Lie subgroup of $G$ (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-2|§61.2]]), and embedded (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-3|§61.3]]).

^pf-61-5

*Uses:* [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1|§60.1]], [[§37 Regular Submanifolds#^lem-37-5|§37.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-1|Def. §60.1]], [[§19 Smooth Functions and Smooth Maps#^prop-19-12|§19.12]], [[§19 Smooth Functions and Smooth Maps#^lem-19-5|§19.5]], [[§19 Smooth Functions and Smooth Maps#^def-19-7|Def. §19.7]], [[§11 Topological Groups and Classical Matrix Groups#^def-11-1|Def. §11.1]], [[§37 Regular Submanifolds#^cor-37-10|§37.10]], [[§61 Lie Group Morphisms and Linear Groups#^def-61-2|Def. §61.2]], [[§61 Lie Group Morphisms and Linear Groups#^def-61-3|Def. §61.3]]

For $G = \mathrm{GL}(n, \mathbb{R})$, an open subset of $\operatorname{Mat}(n, \mathbb{R})$: a subgroup of $\mathrm{GL}(n, \mathbb{R})$ that is a regular submanifold of $\operatorname{Mat}(n, \mathbb{R})$ is also a regular submanifold of $\mathrm{GL}(n, \mathbb{R})$, with the same structure (Corollary [[§41 Embeddings#^cor-41-8|§41.8]], with Proposition [[§37 Regular Submanifolds#^prop-37-4|§37.4]]), hence an embedded Lie subgroup of $\mathrm{GL}(n, \mathbb{R})$ by Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-5|§61.5]]. The same holds with $\mathbb{C}$ in place of $\mathbb{R}$.

> [!definition] Definition §61.4: Linear Group
> A **linear group**, or **matrix group**, is a Lie subgroup (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-2|§61.2]]) of $\mathrm{GL}(n,\mathbb{R})$ or of $\mathrm{GL}(n,\mathbb{C})$ for some $n$: a subgroup $G$ with a topology and a smooth structure that make $G$ a Lie group and its inclusion into $\mathrm{GL}(n,\mathbb{R})$, resp. $\mathrm{GL}(n,\mathbb{C})$, an immersion. Its group product is matrix multiplication.
>
> *Source: the Lie-subgroup condition filled in (Lee, Ch. 7)*
>
> *Lee: Ch. 7, Representations (before Example 7.36)*

^def-61-4

So every subgroup of $\mathrm{GL}(n, \mathbb{R})$ or $\mathrm{GL}(n, \mathbb{C})$ that is a regular submanifold of $\operatorname{Mat}(n, \mathbb{R})$, resp. $\operatorname{Mat}(n, \mathbb{C})$, is a linear group. This is how the hypotheses of Theorem [[§61 Lie Group Morphisms and Linear Groups#^thm-61-8|§61.8]] and Theorem [[§71 The Exponential Map#^thm-71-12|§71.12]] are met in the examples: for the classical groups, and for the Heisenberg group and the subgroups $A$ and $N$ of $\mathrm{SL}(2, \mathbb{R})$ (Example [[§71 The Exponential Map#^ex-71-3|§71.3]], Example [[§71 The Exponential Map#^ex-71-5|§71.5]]). A Lie subgroup that is not embedded is the irrational line on the torus: the image of the injective immersion $\gamma$ of Proposition [[§41 Embeddings#^prop-41-18|§41.18]], a group morphism $\mathbb{R} \to S^1 \times S^1$, with the topology and smooth structure carried over from $\mathbb{R}$ by $\gamma$.

> [!example] Example §61.1: The Universal Cover of $\mathrm{SL}({2,\mathbb{R}})$
> The universal cover $\widetilde G$ of $\mathrm{SL}(2,\mathbb{R})$ is a Lie group isomorphic to no group of matrices: it admits no injective Lie group morphism (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-1|§61.1]]) into any $\mathrm{GL}(n,\mathbb{C})$, hence none into $\mathrm{GL}(n,\mathbb{R}) \subseteq \mathrm{GL}(n,\mathbb{C})$. So not every Lie group is a linear group (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-4|§61.4]]).
>
> *Justification (a sketch: covering spaces and the passage from Lie algebra morphisms to Lie group morphisms are beyond these notes).* Let $G'$ be a linear group in $\mathrm{GL}(n,\mathbb{C})$ and $\Psi : \widetilde G \to G'$ an isomorphism of Lie groups (a bijective Lie group morphism whose inverse is a Lie group morphism). The inclusion $G' \hookrightarrow \mathrm{GL}(n,\mathbb{C})$ is smooth, being an immersion (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-2|§61.2]]), and a group morphism; so $\Psi$ followed by it is an injective Lie group morphism $\widetilde G \to \mathrm{GL}(n,\mathbb{C})$. For $G' \subseteq \mathrm{GL}(n,\mathbb{R})$, follow it further by the inclusion $\mathrm{GL}(n,\mathbb{R}) \hookrightarrow \mathrm{GL}(n,\mathbb{C})$, smooth as the restriction of the linear inclusion $\operatorname{Mat}(n,\mathbb{R}) \hookrightarrow \operatorname{Mat}(n,\mathbb{C})$. So it suffices to show that every Lie group morphism $\Phi : \widetilde G \to \mathrm{GL}(n,\mathbb{C})$ fails to be injective.
>
> 1. *The group.* By the polar decomposition, $\mathrm{SL}(2,\mathbb{R})$ is homeomorphic to $\mathrm{SO}(2) \times P$, where $P$, the positive definite symmetric $2 \times 2$ matrices of determinant $1$, is homeomorphic to $\mathbb{R}^2$; so $\pi_1(\mathrm{SL}(2,\mathbb{R})) \cong \pi_1(S^1) \cong \mathbb{Z}$. The universal covering map $p : \widetilde G \to \mathrm{SL}(2,\mathbb{R})$ of the connected Lie group $\mathrm{SL}(2,\mathbb{R})$ makes $\widetilde G$ a connected Lie group and $p$ a Lie group morphism, with $\ker p \cong \pi_1(\mathrm{SL}(2,\mathbb{R})) \cong \mathbb{Z}$, a nontrivial subgroup.
> 2. *Every $\Phi$ factors through $p$.* The covering map $p$ is a local diffeomorphism, so $dp_e : T_e\widetilde G \to \mathfrak{sl}(2,\mathbb{R})$ is a linear bijection; by Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-3|§61.3]] it is a Lie algebra morphism, so it identifies $T_e\widetilde G$ with $\mathfrak{sl}(2,\mathbb{R})$ as Lie algebras. By the same proposition $d\Phi_e$ is a Lie algebra morphism (Definition [[§58 Lie Bracket and Lie Algebra#^def-58-3|§58.3]]), and so is $d\Phi_e \circ (dp_e)^{-1} : \mathfrak{sl}(2,\mathbb{R}) \to \mathfrak{gl}(n,\mathbb{C})$; it extends complex-linearly to a Lie algebra morphism on $\mathfrak{sl}(2,\mathbb{C}) = \mathfrak{sl}(2,\mathbb{R}) \oplus i\,\mathfrak{sl}(2,\mathbb{R})$. Since $\mathrm{SL}(2,\mathbb{C})$ is simply connected, this extension is the differential of a Lie group morphism $\sigma : \mathrm{SL}(2,\mathbb{C}) \to \mathrm{GL}(n,\mathbb{C})$. With $\iota : \mathrm{SL}(2,\mathbb{R}) \hookrightarrow \mathrm{SL}(2,\mathbb{C})$ the inclusion, $\Phi$ and $\sigma \circ \iota \circ p$ are Lie group morphisms with the same differential $d\Phi_e$ at the identity, on the connected group $\widetilde G$; so they are equal.
> 3. *Conclusion.* Hence $\Phi = \sigma \circ \iota \circ p$ is trivial on $\ker p \neq \{e\}$, and $\Phi$ is not injective.
>
> *Source: not from lecture · filled in*

^ex-61-1

> [!remark] Remark: Nonlinear Groups
> Matrix groups are also called linear groups (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-4|§61.4]]). Not every Lie group is isomorphic to a matrix group: nonlinear groups arise naturally as covers of matrix groups, as Example [[§61 Lie Group Morphisms and Linear Groups#^ex-61-1|§61.1]] shows.

^rem-61-2

## The Bracket of a Matrix Group

*Lecture 19 began with a review: the Lie algebra $\mathfrak{g}$ of left-invariant fields, closed under commutators (Corollary [[§60 Lie Groups and Left-Invariant Vector Fields#^cor-60-6|§60.6]]); the isomorphism $\mathrm{ev} : \mathfrak{g} \to T_eG$ with inverse $A \mapsto \mathbf{X}^A$ (Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-9|§60.9]]), including the check that $\mathbf{X}^A$ is left-invariant (Lemma [[§60 Lie Groups and Left-Invariant Vector Fields#^lem-60-7|§60.7]](2)); and the bracket on $T_eG$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]]), defined so that $\mathrm{ev}$ is an isomorphism of Lie algebras (Definition [[§58 Lie Bracket and Lie Algebra#^def-58-4|§58.4]]).*

> [!remark] Remark: The Lie Algebra in Practice
> In practice, the Lie algebra of a group such as the orthogonal group is never described as a space of left-invariant fields; it is always the tangent space at the identity — with the bracket of Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]], which for matrix groups is the matrix commutator (Theorem [[§61 Lie Group Morphisms and Linear Groups#^thm-61-8|§61.8]] below). The notation $\mathfrak{gl}(d, \mathbb{R}) = T_I\mathrm{GL}(d,\mathbb{R}) = \operatorname{Mat}(d,\mathbb{R})$ is standard, and likewise $\mathfrak{gl}(d, \mathbb{C}) = T_I\mathrm{GL}(d,\mathbb{C}) = \operatorname{Mat}(d,\mathbb{C})$.

^rem-61-3

*(Not from lecture; filled in: Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-5|§61.5]], Lemma [[§61 Lie Group Morphisms and Linear Groups#^lem-61-6|§61.6]] and Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-7|§61.7]]. Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-4|§61.4]] allows subgroups of $\mathrm{GL}(n,\mathbb{C})$, while Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-10|§60.10]] computes the bracket of $\mathrm{GL}(d,\mathbb{R})$ only. The complex general linear group is brought back to the real one by writing a complex matrix as a real matrix of twice the size; no second index computation is needed.)*

> [!definition] Definition §61.5: Realification of a Complex Matrix
> Write $Z \in \operatorname{Mat}(n,\mathbb{C})$ as $Z = A + iB$, with $A, B \in \operatorname{Mat}(n,\mathbb{R})$ the matrices of the real parts and of the imaginary parts of the entries of $Z$. The **realification** of $Z$ is the real $2n \times 2n$ block matrix
>
> $$
> \rho(Z) = \begin{pmatrix} A & -B \\ B & A \end{pmatrix} \in \operatorname{Mat}(2n,\mathbb{R}) .
> $$

^def-61-5

The realification is the matrix of $z \mapsto Zz$ on $\mathbb{C}^n$ in real coordinates: for $z = x + iy$ with $x, y \in \mathbb{R}^n$, $(A + iB)(x + iy) = (Ax - By) + i\,(Bx + Ay)$, and $\rho(Z)$ takes the column $(x, y)$ to the column $(Ax - By,\ Bx + Ay)$.

> [!theorem] Lemma §61.6: Realification Is an Injective Lie Group Morphism
> Let $\rho : \operatorname{Mat}(n,\mathbb{C}) \to \operatorname{Mat}(2n,\mathbb{R})$ be the realification (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-5|§61.5]]), with $\operatorname{Mat}(n,\mathbb{C})$ regarded as a real vector space (Definition [[§11 Topological Groups and Classical Matrix Groups#^def-11-9|§11.9]]).
>
> 1. $\rho$ is $\mathbb{R}$-linear and injective.
> 2. $\rho(ZW) = \rho(Z)\,\rho(W)$ for all $Z, W \in \operatorname{Mat}(n,\mathbb{C})$, and $\rho(I_n) = I_{2n}$.
> 3. $\rho$ maps $\mathrm{GL}(n,\mathbb{C})$ into $\mathrm{GL}(2n,\mathbb{R})$, and its restriction $F : \mathrm{GL}(n,\mathbb{C}) \to \mathrm{GL}(2n,\mathbb{R})$, $F(Z) = \rho(Z)$, is an injective Lie group morphism (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-1|§61.1]]).
> 4. Under the identifications $T_I\mathrm{GL}(n,\mathbb{C}) = \operatorname{Mat}(n,\mathbb{C})$ and $T_I\mathrm{GL}(2n,\mathbb{R}) = \operatorname{Mat}(2n,\mathbb{R})$ (Lemma [[§28 Derivations and the Abstract Tangent Space#^lem-28-8|§28.8]] and Corollary [[§30 The Differential in Coordinates#^cor-30-6|§30.6]]), the differential of $F$ at the identity is $\rho$ itself: $dF_I(V) = \rho(V)$ for every $V \in \operatorname{Mat}(n,\mathbb{C})$. In particular $dF_I$ is injective.

^lem-61-6

> [!proof]+ Proof
> *(Not from lecture; filled in.)* Throughout, $Z = A + iB$ and $W = C + iD$ with $A, B, C, D \in \operatorname{Mat}(n,\mathbb{R})$.
>
> *(1)* Let $s, t \in \mathbb{R}$. Then $sZ + tW = (sA + tC) + i\,(sB + tD)$, and $sA + tC$ and $sB + tD$ are real matrices, so they are the real and the imaginary part of $sZ + tW$. By Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-5|§61.5]],
>
> $$
> \rho(sZ + tW) = \begin{pmatrix} sA + tC & -(sB + tD) \\ sB + tD & sA + tC \end{pmatrix} = s \begin{pmatrix} A & -B \\ B & A \end{pmatrix} + t \begin{pmatrix} C & -D \\ D & C \end{pmatrix} = s\,\rho(Z) + t\,\rho(W) .
> $$
>
> So $\rho$ is $\mathbb{R}$-linear. If $\rho(Z) = 0$, then its blocks $A$ and $B$ are zero, so $Z = A + iB = 0$; a linear map with zero kernel is injective.
>
> *(2)* Multiplying out, with $i^2 = -1$ and the scalar $i$ commuting with every matrix,
>
> $$
> ZW = (A + iB)(C + iD) = AC + i\,AD + i\,BC + i^2\,BD = (AC - BD) + i\,(AD + BC) ,
> $$
>
> and $AC - BD$ and $AD + BC$ are real matrices, so they are the real and the imaginary part of $ZW$. On the other side, by block multiplication,
>
> $$
> \rho(Z)\,\rho(W) = \begin{pmatrix} A & -B \\ B & A \end{pmatrix} \begin{pmatrix} C & -D \\ D & C \end{pmatrix} = \begin{pmatrix} AC - BD & -AD - BC \\ BC + AD & -BD + AC \end{pmatrix} = \begin{pmatrix} AC - BD & -(AD + BC) \\ AD + BC & AC - BD \end{pmatrix} = \rho(ZW) .
> $$
>
> For $Z = I_n$ the real part is $A = I_n$ and the imaginary part is $B = 0$, so $\rho(I_n)$ is the block matrix with diagonal blocks $I_n$ and zero off-diagonal blocks, which is $I_{2n}$.
>
> *(3)* Let $Z \in \mathrm{GL}(n,\mathbb{C})$. By (2), $\rho(Z)\,\rho(Z^{-1}) = \rho(ZZ^{-1}) = \rho(I_n) = I_{2n}$ and $\rho(Z^{-1})\,\rho(Z) = \rho(Z^{-1}Z) = I_{2n}$, so $\rho(Z)$ is invertible, with inverse $\rho(Z^{-1})$: $\rho(Z) \in \mathrm{GL}(2n,\mathbb{R})$. So $F$ is defined; it is a group morphism by (2) and injective by (1). It remains to see that $F$ is smooth. In the linear coordinates of $\operatorname{Mat}(n,\mathbb{C})$, the real and imaginary parts of the entries (Definition [[§11 Topological Groups and Classical Matrix Groups#^def-11-9|§11.9]]), and of $\operatorname{Mat}(2n,\mathbb{R})$, the entries, each entry of $\rho(Z)$ is an entry of $A$ or of $B$ or the negative of one, that is, plus or minus one of the coordinates of $Z$; so the coordinate representation of $\rho$ is a linear map $\mathbb{R}^{2n^2} \to \mathbb{R}^{4n^2}$, and $\rho$ is smooth. The inclusion $\iota : \mathrm{GL}(n,\mathbb{C}) \hookrightarrow \operatorname{Mat}(n,\mathbb{C})$ is smooth, so $\rho \circ \iota$ is smooth into $\operatorname{Mat}(2n,\mathbb{R})$ (Lemma [[§19 Smooth Functions and Smooth Maps#^lem-19-5|§19.5]]); it lands in the open subset $\mathrm{GL}(2n,\mathbb{R})$, so it is smooth as a map into $\mathrm{GL}(2n,\mathbb{R})$, whose chart is the restriction of the linear chart of $\operatorname{Mat}(2n,\mathbb{R})$ (both facts as in the setting of the proof of Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1|§60.1]]). This map is $F$.
>
> *(4)* This is the argument for $L_g$ in the proof of Example [[§60 Lie Groups and Left-Invariant Vector Fields#^ex-60-1|§60.1]]. Let $\iota : \mathrm{GL}(n,\mathbb{C}) \hookrightarrow \operatorname{Mat}(n,\mathbb{C})$ and $\iota' : \mathrm{GL}(2n,\mathbb{R}) \hookrightarrow \operatorname{Mat}(2n,\mathbb{R})$ be the inclusions of the open subsets. Then $\iota' \circ F = \rho \circ \iota$, so by the chain rule (Theorem [[§28 Derivations and the Abstract Tangent Space#^thm-28-6|§28.6]]), at the point $I = I_n$ with $F(I_n) = I_{2n}$,
>
> $$
> \iota'_{\ast I_{2n}} \circ dF_{I_n} = \rho_{\ast I_n} \circ \iota_{\ast I_n} .
> $$
>
> Here $\iota_{\ast I_n}$ and $\iota'_{\ast I_{2n}}$ are the identifications of Lemma [[§28 Derivations and the Abstract Tangent Space#^lem-28-8|§28.8]], and by Corollary [[§30 The Differential in Coordinates#^cor-30-6|§30.6]] for the linear map $\rho$, $\rho_{\ast I_n}(D_V|_{I_n}) = D_{\rho(V)}|_{\rho(I_n)} = D_{\rho(V)}|_{I_{2n}}$. So under the identifications $V \leftrightarrow D_V|_{I_n}$ and $\rho(V) \leftrightarrow D_{\rho(V)}|_{I_{2n}}$ of Corollary [[§30 The Differential in Coordinates#^cor-30-6|§30.6]], $dF_I(V) = \rho(V)$. It is injective by (1).

^pf-61-6

*Uses:* [[§61 Lie Group Morphisms and Linear Groups#^def-61-5|Def. §61.5]], [[§11 Topological Groups and Classical Matrix Groups#^def-11-9|Def. §11.9]], [[§19 Smooth Functions and Smooth Maps#^lem-19-5|§19.5]], [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1|§60.1]], [[§60 Lie Groups and Left-Invariant Vector Fields#^ex-60-1|Ex. §60.1]], [[§28 Derivations and the Abstract Tangent Space#^thm-28-6|§28.6]], [[§28 Derivations and the Abstract Tangent Space#^lem-28-8|§28.8]], [[§30 The Differential in Coordinates#^cor-30-6|§30.6]]

> [!theorem] Proposition §61.7: The Lie Algebra of $\mathrm{GL}({n,\mathbb{C}})$
> Let $G = \mathrm{GL}(n, \mathbb{C})$, an open subset of the real vector space $\operatorname{Mat}(n, \mathbb{C}) \cong \mathbb{R}^{2n^2}$ (Definition [[§11 Topological Groups and Classical Matrix Groups#^def-11-9|§11.9]]), so that $T_IG = \operatorname{Mat}(n,\mathbb{C})$. The Lie bracket on $T_IG$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]]) is the commutator of complex matrices
>
> $$
> [A, B] = AB - BA .
> $$

^prop-61-7

> [!proof]+ Proof
> *(Not from lecture; filled in.)* $G$ is a Lie group (Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1|§60.1]]), so $T_IG$ has the bracket of Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]]; write it $[A, B]_G$ until it is computed. Let $F : \mathrm{GL}(n,\mathbb{C}) \to \mathrm{GL}(2n,\mathbb{R})$ be the Lie group morphism of Lemma [[§61 Lie Group Morphisms and Linear Groups#^lem-61-6|§61.6]](3), with $dF_I = \rho$ (Lemma [[§61 Lie Group Morphisms and Linear Groups#^lem-61-6|§61.6]](4)), and let $A, B \in \operatorname{Mat}(n,\mathbb{C}) = T_IG$. By Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-3|§61.3]] applied to $F$,
>
> $$
> \rho\big([A, B]_G\big) = dF_I\big([A, B]_G\big) = \big[dF_I(A), dF_I(B)\big]_{\mathrm{GL}(2n,\mathbb{R})} = \big[\rho(A), \rho(B)\big]_{\mathrm{GL}(2n,\mathbb{R})} .
> $$
>
> By Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-10|§60.10]] with $d = 2n$, the bracket of $\mathrm{GL}(2n,\mathbb{R})$ is the commutator of real matrices; then by Lemma [[§61 Lie Group Morphisms and Linear Groups#^lem-61-6|§61.6]](2), which holds for all complex matrices, and the linearity of $\rho$ (Lemma [[§61 Lie Group Morphisms and Linear Groups#^lem-61-6|§61.6]](1)),
>
> $$
> \big[\rho(A), \rho(B)\big]_{\mathrm{GL}(2n,\mathbb{R})} = \rho(A)\,\rho(B) - \rho(B)\,\rho(A) = \rho(AB) - \rho(BA) = \rho(AB - BA) .
> $$
>
> So $\rho\big([A, B]_G\big) = \rho(AB - BA)$, and $\rho$ is injective (Lemma [[§61 Lie Group Morphisms and Linear Groups#^lem-61-6|§61.6]](1)); hence $[A, B]_G = AB - BA$.

^pf-61-7

*Uses:* [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1|§60.1]], [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|Def. §60.6]], [[§61 Lie Group Morphisms and Linear Groups#^lem-61-6|§61.6]], [[§61 Lie Group Morphisms and Linear Groups#^prop-61-3|§61.3]], [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-10|§60.10]]

> [!theorem] Theorem §61.8: The Bracket of a Linear Group
> Let $\mathbb{K}$ be $\mathbb{R}$ or $\mathbb{C}$, and let $G \subseteq \mathrm{GL}(d, \mathbb{K})$ be a linear group (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-4|§61.4]]), that is, a Lie subgroup of $\mathrm{GL}(d, \mathbb{K})$ (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-2|§61.2]]): the inclusion $i : G \hookrightarrow \mathrm{GL}(d, \mathbb{K})$ is smooth and $di_I$ is injective — for instance, $G$ a regular submanifold of $\operatorname{Mat}(d, \mathbb{K})$ (Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-5|§61.5]]), as are the classical groups (Proposition [[§60 Lie Groups and Left-Invariant Vector Fields#^prop-60-1|§60.1]]). Identify $T_IG$ with its image $di_I(T_IG) \subseteq \mathfrak{gl}(d,\mathbb{K}) = \operatorname{Mat}(d,\mathbb{K})$. Then the Lie bracket on $T_IG$ is
>
> $$
> [A, B] = AB - BA ,
> $$
>
> with matrix multiplication.
>
> *Lee: Proposition 8.41, Theorem 8.46*

^thm-61-8

> [!proof]+ Proof
> *(Lecture 19, for $\mathrm{GL}(d, \mathbb{R})$; the case of $\mathrm{GL}(d, \mathbb{C})$ is the same argument with Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-7|§61.7]] as the base case, filled in.)* By assumption, $G$ is included in some general linear group as a Lie subgroup, and the differential of the inclusion map at the identity is the inclusion $di_I : T_IG \hookrightarrow \mathfrak{gl}(d, \mathbb{K})$. The inclusion is a Lie group morphism (Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-1|§61.1]]): smooth by hypothesis, and a group morphism because the product on $G$ is matrix multiplication. So by Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-3|§61.3]], for $A, B \in T_IG$,
>
> $$
> di_I\big([A, B]_G\big) = \big[di_I(A), di_I(B)\big]_{\mathrm{GL}(d,\mathbb{K})} = di_I(A)\, di_I(B) - di_I(B)\, di_I(A),
> $$
>
> the last step by Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-10|§60.10]] for $\mathbb{K} = \mathbb{R}$ and by Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-7|§61.7]] for $\mathbb{K} = \mathbb{C}$. Under the identification of $T_IG$ with its image, which $di_I$ injective makes legitimate, this is $[A, B] = AB - BA$. So once the bracket of the general linear group is known to be the commutator, the bracket of every linear group in $\mathrm{GL}(d, \mathbb{K})$ is the commutator too, by algebra alone. *(Filled in: a regular submanifold qualifies, since $i$ is smooth by Lemma [[§37 Regular Submanifolds#^lem-37-5|§37.5]](1), with coordinate representation $r \mapsto (r, \vec 0)$ in an adapted chart, whose differential is injective.)*

^pf-61-8

*Uses:* [[§61 Lie Group Morphisms and Linear Groups#^def-61-1|Def. §61.1]], [[§61 Lie Group Morphisms and Linear Groups#^prop-61-3|§61.3]], [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-10|§60.10]], [[§37 Regular Submanifolds#^lem-37-5|§37.5]], [[§61 Lie Group Morphisms and Linear Groups#^prop-61-7|§61.7]]

In particular $di_I(T_IG)$ is closed under the matrix commutator, as the image of a bracket. Lecture 19 checked this directly in one case.

> [!example] Example §61.2: The Commutator of Skew-Symmetric Matrices
> $T_I\mathrm{O}(n) = \operatorname{Skew}(n, \mathbb{R}) = \{A : A^{\mathsf T} = -A\}$ (Theorem [[§25 The Geometric Tangent Space#^thm-25-5|§25.5]]). Written out, an element of $\operatorname{Skew}(n, \mathbb{R})$ has zero diagonal, and its entries below the diagonal are the negatives of those above:
>
> $$
> A = \begin{pmatrix}
> 0 & a_{12} & \cdots & a_{1n} \\
> -a_{12} & 0 & \cdots & a_{2n} \\
> \vdots & \vdots & \ddots & \vdots \\
> -a_{1n} & -a_{2n} & \cdots & 0
> \end{pmatrix} .
> $$
> If $A, B \in \operatorname{Skew}(n,\mathbb{R})$, then $[A, B] = AB - BA \in \operatorname{Skew}(n,\mathbb{R})$.

^ex-61-2

> [!proof]+ Proof
> *(Lecture 19.)* $[A, B]^{\mathsf T} = (AB - BA)^{\mathsf T} = B^{\mathsf T}A^{\mathsf T} - A^{\mathsf T}B^{\mathsf T} = (-B)(-A) - (-A)(-B) = BA - AB = -[A, B]$. The same computation works for the unitary group, with the conjugate transpose $^{\ast}$ in place of the transpose.

^pf-ex-61-2

**Transcription note (Lecture 19).** Page 49 of the handwritten notes writes the evaluation map as $\mathfrak{g} \to T_eM$ and its inverse from $T_eM$; the group is $G$, so $T_eG$. The definition of the bracket there reads “$[A, B] = [\mathbf{X}^A, \mathbf{X}^B]$”; the field bracket is evaluated at the identity, $[A, B] = [\mathbf{X}^A, \mathbf{X}^B]_e$ (Definition [[§60 Lie Groups and Left-Invariant Vector Fields#^def-60-6|§60.6]]), as stated in lecture.

*Assignment 6, Problem 3: linear vector fields on $\mathbb{R}^n$. Not from lecture. “This is a special case of a Lie group (in this case $\mathrm{GL}(n,\mathbb{R})$) acting on the right on a manifold, in this case $\mathbb{R}^n$. Such an action induces a Lie algebra homomorphism from the Lie algebra of the group to the Lie algebra of vector fields on the manifold.”*

> [!definition] Definition §61.6: Linear Vector Field
> For an $n \times n$ real matrix $A = (a_{ij})$, the **linear vector field** $\mathbf{X}^A$ on $\mathbb{R}^n$ is
>
> $$
> \mathbf{X}^A_p = pA \in T_p\mathbb{R}^n \cong \mathbb{R}^n ,
> $$
>
> where $p \in \mathbb{R}^n$ is a *row* vector and $T_p\mathbb{R}^n \cong \mathbb{R}^n$ by $v \leftrightarrow D_v|_p$ (Corollary [[§30 The Differential in Coordinates#^cor-30-6|§30.6]]).

^def-61-6

The letter is that of Example [[§60 Lie Groups and Left-Invariant Vector Fields#^ex-60-1|§60.1]] on purpose: the left-invariant field $g \mapsto gA$ on $\mathrm{GL}(n,\mathbb{R})$ is $\mathbf{X}^A$ acting on each row of $g$ (the remark *Linear Fields and the Bracket of* $\mathrm{GL}(n,\mathbb{R})$ below).

> [!theorem] Proposition §61.9: The Derivation of a Linear Field
> In the standard coordinates $p = (x^1, \ldots, x^n)$ of $\mathbb{R}^n$, with $\partial_j = \partial/\partial x^j$,
>
> $$
> \mathbf{X}^A = \sum_{j=1}^n \Big(\sum_{i=1}^n a_{ij}\,x^i\Big) \partial_j .
> $$
>
> The map $A \mapsto \mathbf{X}^A$ is linear: $\mathbf{X}^{A + B} = \mathbf{X}^A + \mathbf{X}^B$ and $\mathbf{X}^{cA} = c\,\mathbf{X}^A$ for $c \in \mathbb{R}$.

^prop-61-9

> [!proof]+ Proof
> *(Assignment 6, Problem 3; the submitted solution.)* The $j$-th entry of the row vector $pA$ is
>
> $$
> (pA)_j = \sum_{i=1}^n x^i a_{ij}.
> $$
>
> For $f \in C^\infty(\mathbb{R}^n)$, $\mathbf{X}^A f$ is the derivative of $f$ at $p$ in the direction $\mathbf{X}^A_p = pA$; by the chain rule,
>
> $$
> (\mathbf{X}^A f)(p) = \frac{d}{dt}\Big|_{t=0} f(p + t\,pA) = \sum_{j=1}^n (pA)_j\, \partial_j f(p).
> $$
>
> Hence $\mathbf{X}^A = \sum_j \big(\sum_i a_{ij}\,x^i\big) \partial_j$. The coefficients are linear in the entries of $A$, so $A \mapsto \mathbf{X}^A$ is linear.

^pf-61-9

> [!theorem] Proposition §61.10: Brackets of Linear Fields
> For any two $n \times n$ real matrices $A$, $B$,
>
> $$
> \big[\mathbf{X}^A, \mathbf{X}^B\big] = \mathbf{X}^{[A,B]}, \qquad [A, B] = AB - BA .
> $$
>
> So $A \mapsto \mathbf{X}^A$ is a Lie algebra morphism $\mathfrak{gl}(n,\mathbb{R}) \to \mathfrak{X}(\mathbb{R}^n)$ (Definition [[§58 Lie Bracket and Lie Algebra#^def-58-3|§58.3]]).

^prop-61-10

> [!proof]+ Proof
> *(Assignment 6, Problem 3, “show directly”; the submitted solution.)* *Computing $\mathbf{X}^A(\mathbf{X}^B f)$.* Let $f \in C^\infty(\mathbb{R}^n)$. We have $\mathbf{X}^B f = \sum_k (pB)_k\, \partial_k f$ with $(pB)_k = \sum_l b_{lk}x^l$. By the product rule,
>
> $$
> \mathbf{X}^A(\mathbf{X}^B f) = \sum_{j,k} (pA)_j\, \partial_j\big[(pB)_k\big]\, \partial_k f + \sum_{j,k} (pA)_j\,(pB)_k\, \partial_j\partial_k f.
> $$
>
> For the first sum, $\partial_j\big(\sum_l b_{lk}x^l\big) = \sum_l b_{lk}\,\delta_{jl} = b_{jk}$, so
>
> $$
> \sum_{j,k} \Big(\sum_i a_{ij}x^i\Big) b_{jk}\, \partial_k f = \sum_k \Big(\sum_i x^i \sum_j a_{ij}b_{jk}\Big) \partial_k f = \sum_k \Big(\sum_i (AB)_{ik}\,x^i\Big) \partial_k f = \mathbf{X}^{AB} f.
> $$
>
> Writing $S(A,B) = \sum_{j,k} (pA)_j\,(pB)_k\, \partial_j\partial_k f$, we get $\mathbf{X}^A(\mathbf{X}^B f) = \mathbf{X}^{AB}f + S(A,B)$, and in the same way, with $A$ and $B$ interchanged, $\mathbf{X}^B(\mathbf{X}^A f) = \mathbf{X}^{BA}f + S(B,A)$.
>
> *The second-order terms cancel.* Relabelling the summation indices $j \leftrightarrow k$, and using $\partial_k\partial_j f = \partial_j\partial_k f$ (symmetry of second derivatives, as $f$ is smooth),
>
> $$
> S(B,A) = \sum_{j,k} (pB)_j\,(pA)_k\, \partial_j\partial_k f = \sum_{j,k} (pB)_k\,(pA)_j\, \partial_k\partial_j f = \sum_{j,k} (pA)_j\,(pB)_k\, \partial_j\partial_k f = S(A,B).
> $$
>
> *Conclusion.* Therefore, using the linearity of $A \mapsto \mathbf{X}^A$ (Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-9|§61.9]]),
>
> $$
> [\mathbf{X}^A, \mathbf{X}^B]f = \mathbf{X}^A(\mathbf{X}^B f) - \mathbf{X}^B(\mathbf{X}^A f) = \mathbf{X}^{AB}f - \mathbf{X}^{BA}f = \mathbf{X}^{AB - BA}f = \mathbf{X}^{[A,B]}f.
> $$
>
> Since this holds for every $f \in C^\infty(\mathbb{R}^n)$, $[\mathbf{X}^A, \mathbf{X}^B] = \mathbf{X}^{[A,B]}$.
>
> *(Filled in.)* The last sentence of the statement: $A \mapsto \mathbf{X}^A$ is linear and carries the commutator to the bracket of vector fields, which is what Definition [[§58 Lie Bracket and Lie Algebra#^def-58-3|§58.3]] asks of a map between Lie algebras.

^pf-61-10

*Uses:* [[§61 Lie Group Morphisms and Linear Groups#^prop-61-9|§61.9]], [[§58 Lie Bracket and Lie Algebra#^def-58-3|Def. §58.3]]

The second-order terms cancel as they must (Lemma [[§58 Lie Bracket and Lie Algebra#^lem-58-1|§58.1]]); the shortcut of Proposition [[§58 Lie Bracket and Lie Algebra#^prop-58-2|§58.2]], which computes only the first-order part, gives the same coefficients $\sum_i (AB - BA)_{ik} x^i$ at once.

> [!remark] Remark: Linear Fields and the Bracket of $\mathrm{GL}({n,\mathbb{R}})$
> Write $g \in \operatorname{Mat}(n,\mathbb{R})$ by its rows $g_1, \ldots, g_n \in \mathbb{R}^n$. The $l$-th row of $gA$ is $g_lA$, so the left-invariant field $\mathbf{X}^A_g = gA$ of Example [[§60 Lie Groups and Left-Invariant Vector Fields#^ex-60-1|§60.1]] is the linear field $\mathbf{X}^A$ of Definition [[§61 Lie Group Morphisms and Linear Groups#^def-61-6|§61.6]] acting on each row separately, the $n$ rows being independent variables. Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-10|§61.10]], applied row by row, is therefore the computation of Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-10|§60.10]]: $[\mathbf{X}^A, \mathbf{X}^B] = \mathbf{X}^{AB - BA}$, the “coordinate-free” sentence after its proof.
>
> *Source: not from the assignment*

^rem-61-4

> [!theorem] Proposition §61.11: Fields of the Left Action on Column Vectors
> $\mathrm{GL}(n,\mathbb{R})$ acts on *column* vectors on the left, $g \cdot p = gp$. For $A = (a_{kj}) \in \operatorname{Mat}(n,\mathbb{R})$ let $\mathbf{Z}_A$ be the corresponding field on $\mathbb{R}^n$, $(\mathbf{Z}_A)_p = \frac{d}{dt}\big|_{t=0} (I + tA)\,p = Ap$, that is, $\mathbf{Z}_A = \sum_k \big(\sum_j a_{kj}x^j\big)\partial_k$. Then
>
> $$
> [\mathbf{Z}_A, \mathbf{Z}_B] = \mathbf{Z}_{BA - AB} = -\,\mathbf{Z}_{[A,B]} :
> $$
>
> $A \mapsto \mathbf{Z}_A$ is an anti-homomorphism.

^prop-61-11

> [!proof]+ Proof
> *(Not from the assignment; computed.)* Let $f \in C^\infty(\mathbb{R}^n)$. Write $(Bp)_k = \sum_l b_{kl}x^l$, so that $\mathbf{Z}_B f = \sum_k (Bp)_k\, \partial_k f$. By the product rule,
>
> $$
> \mathbf{Z}_A(\mathbf{Z}_B f) = \sum_{j,k} (Ap)_j\, \partial_j\big[(Bp)_k\big]\, \partial_k f + \sum_{j,k} (Ap)_j\,(Bp)_k\, \partial_j\partial_k f .
> $$
>
> *The first-order part.* $\partial_j\big(\sum_l b_{kl}x^l\big) = b_{kj}$, so the first sum is
>
> $$
> \sum_{k} \Big(\sum_j b_{kj}\, (Ap)_j\Big)\partial_k f = \sum_k (BAp)_k\, \partial_k f = \mathbf{Z}_{BA}f .
> $$
>
> *The second-order parts cancel.* The second sum, $T(A, B) = \sum_{j,k} (Ap)_j\,(Bp)_k\, \partial_j\partial_k f$, is symmetric in $A$ and $B$: relabel $j \leftrightarrow k$ and use $\partial_k\partial_j f = \partial_j\partial_k f$, as in Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-10|§61.10]].
>
> *Conclusion.* So $\mathbf{Z}_A(\mathbf{Z}_B f) = \mathbf{Z}_{BA}f + T(A, B)$ and $\mathbf{Z}_B(\mathbf{Z}_A f) = \mathbf{Z}_{AB}f + T(A, B)$, and since $A \mapsto \mathbf{Z}_A$ is linear ($Ap$ is linear in $A$),
>
> $$
> [\mathbf{Z}_A, \mathbf{Z}_B]f = \mathbf{Z}_{BA}f - \mathbf{Z}_{AB}f = \mathbf{Z}_{BA - AB}f = -\,\mathbf{Z}_{[A,B]}f .
> $$
>
> As $f$ was arbitrary, $[\mathbf{Z}_A, \mathbf{Z}_B] = -\,\mathbf{Z}_{[A,B]}$.

^pf-61-11

*Uses:* [[§61 Lie Group Morphisms and Linear Groups#^prop-61-10|§61.10]]

> [!remark] Remark: Left and Right Actions
> $\mathrm{GL}(n,\mathbb{R})$ acts on row vectors on the right, $p \cdot g = pg$, and $A \mapsto \mathbf{X}^A$, $\mathbf{X}^A_p = \frac{d}{dt}\big|_{t=0}\, p\,(I + tA)$, preserves brackets (Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-10|§61.10]]); the left action on column vectors gives an anti-homomorphism instead (Proposition [[§61 Lie Group Morphisms and Linear Groups#^prop-61-11|§61.11]]). This is the same sign as for right-invariant fields (Theorem [[§60 Lie Groups and Left-Invariant Vector Fields#^thm-60-19|§60.19]], Example [[§60 Lie Groups and Left-Invariant Vector Fields#^ex-60-5|§60.5]]): left multiplication $X \mapsto AX$ generates right-invariant fields, and right multiplication $X \mapsto XA$ left-invariant ones. It is the lecture's aside on writing $(x)f$ (the remark *Left or Right: The Sign of the Bracket*): with maps written on the right, the right action is the one whose composites read in order, and it is the one that preserves brackets.
>
> *Source: not from the assignment*

^rem-61-5
