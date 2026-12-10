---
type: section
subject: "[[Group Theory]]"
chapter: 8
section: 41
tags: [group-theory, math493]
---
← [[§40 Quotient Groups]] · ↑ [[· 8 Normal Subgroups and Quotient Groups]] · [[§42 The Correspondence and Third Isomorphism Theorems]] →

*Stage: quotients — The first isomorphism theorem: the image of a homomorphism is isomorphic to the quotient by its kernel, as for the map $S_4 \to S_3$ from pair partitions. The second: for $N$ normal and $H$ a subgroup, $H/(H \cap N) \cong HN/N$.*

*Reference: Pinter Ch. 16 (there called the Fundamental Homomorphism Theorem).*

> [!theorem] Theorem §41.1: First Isomorphism Theorem
> Let $\alpha: G \to H$ be a homomorphism, $N = \operatorname{Ker}\alpha$ (so $N \trianglelefteq G$), and $I = \operatorname{Im}\alpha$ (so $I \leq H$). Then
>
> $$ \beta: G/N \to I, \qquad \beta(gN) = \alpha(g), $$
>
> is a well-defined isomorphism. In particular $G/\operatorname{Ker}\alpha \cong \operatorname{Im}\alpha$.
>
> *Source: Lecture*
>
> *Pinter: Chapter 16, Theorem 2*

^thm-41-1

> [!proof]+ Proof
> *Idea:* $\alpha$ is constant on each coset of $N$ and takes different values on different cosets.
>
> **Well defined.** Suppose $gN = g'N$. Then $g = g'n$ for some $n \in N$, so $\alpha(g) = \alpha(g')\alpha(n) = \alpha(g')\,e_H = \alpha(g')$.
>
> **Injective.** Suppose $\beta(gN) = \beta(g'N)$, i.e. $\alpha(g) = \alpha(g')$. Let $h = g^{-1}g'$, so $gh = g'$. Then $\alpha(h) = \alpha(g)^{-1}\alpha(g') = e_H$, so $h \in N$, and $g'N = ghN = gN$.
>
> **Surjective.** If $x \in I$, then $x = \alpha(g)$ for some $g \in G$, so $x = \beta(gN)$.
>
> **Homomorphism.** $\beta\big((g_1N)(g_2N)\big) = \beta(g_1g_2N) = \alpha(g_1g_2) = \alpha(g_1)\alpha(g_2) = \beta(g_1N)\,\beta(g_2N)$.

^pf-41-1

*Uses:* [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]], [[§15 Homomorphisms#^prop-15-2|§15.2]], [[§15 Homomorphisms#^prop-15-1|§15.1]], [[§28 Left and Right Cosets#^prop-28-3|§28.3]], [[§40 Quotient Groups#^def-40-1|Def. §40.1]], [[§16 Isomorphisms#^def-16-1|Def. §16.1]]

![[m493-38-1.svg]]
*The First Isomorphism Theorem: every homomorphism factors as the projection $\pi$, the isomorphism $\beta$, and the inclusion of the image.*

> [!remark] Remark: Images Are Quotients
> Whenever $G$ is mapped into another group — into some $S_n$, some $GL_n(k)$, by various actions — the image looks like a quotient of $G$, determined entirely by what is sent to the identity. So understanding all possible images of $G$ amounts to understanding its normal subgroups. Note the asymmetry: kernels are always normal, but images are merely subgroups and need not be normal (Example [[§41 The First and Second Isomorphism Theorems#^ex-41-1|§41.1]]; [[§39 Sources of Normal Subgroups#^prop-39-3|WS 6.5]], [[§39 Sources of Normal Subgroups|§39]]). This is one way in which groups are harder than vector spaces.
>
> *Source: Lecture*

^rem-41-1

> [!example] Example §41.1: $\mathbb{Z}/2\mathbb{Z} \to S_3$, $a \mapsto (1\,2)^a$: a Non-Normal Image
> The map $\alpha: \mathbb{Z}/2\mathbb{Z} \to S_3$, $\alpha(a) = (1\,2)^a$, is a homomorphism whose image is not normal. It is well defined because $(1\,2)^2 = e$: if $a' = a + 2m$, then $(1\,2)^{a'} = (1\,2)^a\big((1\,2)^2\big)^m = (1\,2)^a$. It is a homomorphism by the [[§4 Subgroups#^lem-4-4|Exponent Laws]], $(1\,2)^{a + b} = (1\,2)^a(1\,2)^b$. Its image is $\{e, (1\,2)\} = \langle (1\,2) \rangle$, which is not normal in $S_3$: $(1\,3)(1\,2)(1\,3)^{-1} = (2\,3) \notin \langle (1\,2) \rangle$ (Images Need Not Be Normal, Proposition [[§39 Sources of Normal Subgroups#^prop-39-3|§39.3]]). Its kernel $\{0\}$ is, like every kernel, normal.
>
> *Source: Lecture*

^ex-41-1

> [!remark]- Connections
> - Vector-space version: [[First isomorphism theorem]] (LADR 3.107).
> - Used in 590 to present a group as $F/N$: [[§27 Free Groups and Presentations#^def-27-6|Group Presentation]].
> - Set-level version: [[§22 Partitions and Equivalence Relations#^prop-22-5|250 Prop. §22.5]] (a surjection induces a bijection on the quotient set).
> - Used in Quantum Mechanics: $SO(3) \cong SU(2)/\{\pm1\}$ — [[§C5.2 Spin One-Half, SU(2), SO(3) and Euler Rotations#^thm-c5-2-8|QM Theorem §C5.2.8]].
> - Used in Quantum Field Theory: $SO^+(1,3) \cong SL(2, \mathbb C)/\{\pm1\}$ — [[§CB.17 The Lorentz Case I꞉ Spin(1,3), SL(2,C) and the Double Cover#^thm-cb-17-9|QFT Theorem §CB.17.9]].

> [!theorem] Corollary §41.2: $|G| = |\operatorname{Ker}\alpha| \cdot |\operatorname{Im}\alpha|$
> Let $G$ be finite and $\alpha: G \to H$ a homomorphism. Then $|G| = |\operatorname{Ker}\alpha| \cdot |\operatorname{Im}\alpha|$.
>
> *Source: Lecture*

^cor-41-2

> [!proof]+ Proof
> $|\operatorname{Im}\alpha| = |G/\operatorname{Ker}\alpha| = |G|/|\operatorname{Ker}\alpha|$, by the [[§41 The First and Second Isomorphism Theorems#^thm-41-1|First Isomorphism Theorem]] and $G/N$ Is a Group ([[§40 Quotient Groups#^thm-40-1|§40.1]]).

^pf-41-2

*Uses:* [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]], [[§40 Quotient Groups#^thm-40-1|§40.1]]

> [!remark] Remark: Rank–Nullity
> The corollary is the group version of the [[§8 Null Spaces and Ranges#^ladr-3-21|rank–nullity theorem]]. For a linear map $\mathbb{F}_p^m \to \mathbb{F}_p^n$, the kernel is $\cong \mathbb{F}_p^{\text{nullity}}$ and the image is $\cong \mathbb{F}_p^{\text{rank}}$, so the corollary reads $p^m = p^{\text{nullity}} \cdot p^{\text{rank}}$. Rank–nullity has a plus where the corollary has a times because sizes of $\mathbb{F}_p$-spaces are powers of $p$, and multiplying powers adds exponents: $m = \text{nullity} + \text{rank}$.
>
> *Source: Lecture*

^rem-41-2

> [!example] Example §41.2: The First Isomorphism Theorem in Action
> 1. $\operatorname{sgn}: S_n \to \{\pm 1\}$ is surjective for $n \geq 2$, with kernel $A_n$; so $S_n/A_n \cong \{\pm 1\}$ and $|A_n| = n!/2$.
> 2. $\det: GL_n(k) \to k^\times$ is surjective ($\det \operatorname{diag}(a, 1, \ldots, 1) = a$), with kernel $SL_n(k)$; so $GL_n(k)/SL_n(k) \cong k^\times$.
> 3. $\mathbb{Z}/6\mathbb{Z} \to U_7$, $k \mapsto 2^k$ has kernel $\{[0], [3]\}$ and image $\{1, 2, 4\}$ ([[§15 Homomorphisms#^ex-15-2|Ex. §15.2]]); indeed $6 = 2 \cdot 3$, and $(\mathbb{Z}/6\mathbb{Z})/\{[0],[3]\} \cong \{1, 2, 4\} \cong \mathbb{Z}/3\mathbb{Z}$.
> 4. In [[§39 Sources of Normal Subgroups#^thm-39-5|PS 3.2]] (§39), $G/N \cong \varphi(G) \leq S_{G/H}$, so $[G : N] = |\varphi(G)|$ divides $n!$ by [[§29 The Index and Lagrange's Theorem#^thm-29-2|Lagrange]] — part (3) of [[§39 Sources of Normal Subgroups#^prop-39-6|The Normal Core]], recorded there.
> 5. The conjugation homomorphism $G \to \operatorname{Aut}(G)$, $a \mapsto c_a$, has kernel $Z(G)$ and image the inner automorphisms ([[§18 Conjugation, Products, and Pointwise Products#^prop-18-1|PS 1.2]], §18); so $G/Z(G) \cong \operatorname{Inn}(G)$, the group of inner automorphisms.
>
> *Source: not from lecture · attribution uncertain*

^ex-41-2

![[m493-38-2.svg]]
*Part 3 of the example, $\alpha: \mathbb{Z}/6\mathbb{Z} \to U_7$, $k \mapsto 2^k$. The kernel $N = \{[0], [3]\}$ (red) and its cosets are exactly the fibres of $\alpha$: each coset goes to a single element of the image $I = \{1, 2, 4\}$ (blue). So $\beta(gN) = \alpha(g)$ is well defined and bijective, $(\mathbb{Z}/6\mathbb{Z})/N \cong I$, and $6 = 2 \cdot 3$.*

![[m493-38-a1.gif|420]]

*(Not from lecture; animation added, vault only.)* The six elements of $\mathbb{Z}/6\mathbb{Z}$, coloured by their value $2^k$, slide onto the image $I = \{1, 2, 4\}$. The points that merge are exactly the cosets $N = \{[0], [3]\}$ (red), $[1] + N$ and $[2] + N$: each coset collapses to one point, which is the bijection $\beta(gN) = \alpha(g)$.

> [!remark]- Connections
> - The homomorphism in (2): [[§37 Determinants#^ladr-9-49|Determinant is multiplicative]] (LADR 9.49).

> [!remark] Remark: PS 3.1 and PS 3.2 as Instances
> Both problems of Problem Set 3 that build a homomorphism into a symmetric group are special cases of the theorem.
>
> **[[§25 Actions#^thm-25-5|PS 3.1]] (Cayley).** Left multiplication gives $\varphi: G \to S_G$ with $\operatorname{Ker}\varphi = \{e\}$. For a trivial kernel the theorem reads
>
> $$ G \cong G/\{e\} \cong \operatorname{Im}\varphi \leq S_G: $$
>
> an injective homomorphism is an isomorphism onto its image, which is exactly the step used in the proof of [[§25 Actions#^thm-25-5|Cayley's Theorem]] (§25).
>
> **[[§39 Sources of Normal Subgroups#^thm-39-5|PS 3.2]] (a normal subgroup inside $H$).** The proof defines $\bar\varphi: G/N \to S_{G/H}$, $\bar\varphi(gN) = \varphi(g)$, for $N = \operatorname{Ker}\varphi$, and checks that it is well defined ($g' = gk$ with $k \in N$ gives $\varphi(g') = \varphi(g)$) and injective ($\varphi(g) = \varphi(g')$ gives $g^{-1}g' \in N$). These are the first two steps of the proof of the First Isomorphism Theorem, carried out before the theorem was available, when $G/N$ was only a set of cosets and injectivity gave $[G:N] \leq n!$ by counting. Now that $G/N$ is a group, $\bar\varphi$ is the isomorphism $\beta$ of the theorem onto $\varphi(G) \leq S_{G/H}$, so $[G:N] = |\varphi(G)|$ divides $n!$ by Lagrange.
>
> *Source: PS 3.1 · PS 3.2*

^rem-41-3

> [!theorem] Proposition §41.3: The Pair-Partition Homomorphism $S_4 \to S_3$
> Let $S_4$ act on the three ways of splitting $\{1, 2, 3, 4\}$ into two pairs,
>
> $$ P = \big\{\, \{\{1,2\},\{3,4\}\},\ \{\{1,3\},\{2,4\}\},\ \{\{1,4\},\{2,3\}\} \,\big\}, $$
>
> and let $\alpha: S_4 \to S_P \cong S_3$ be the associated homomorphism. Then $\alpha$ is surjective and $\operatorname{Ker}\alpha = K = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}$. Consequently $K$ is normal in $S_4$ and in $A_4$, and
>
> $$ S_4/K \cong S_3, \qquad A_4/K \cong A_3 \cong \mathbb{Z}/3\mathbb{Z}. $$
>
> *Source: Lecture 13*

^prop-41-3

> [!proof]+ Proof
> *Idea:* $\alpha$ is onto, so $|\operatorname{Ker}\alpha| = 4$; double transpositions fix every splitting, so $\operatorname{Ker}\alpha = K$.
>
> A permutation carries a splitting into pairs to another such splitting, so this is an action, and it gives $\alpha$ (Actions Are Homomorphisms to $S_X$, [[§25 Actions#^thm-25-3|§25.3]]). *Surjective:* the transposition $(3\,4)$ fixes $\{\{1,2\},\{3,4\}\}$ and swaps $\{\{1,3\},\{2,4\}\} \leftrightarrow \{\{1,4\},\{2,3\}\}$; in the same way each transposition $(a\,b)$ fixes the splitting containing $\{a, b\}$ and swaps the other two. So the image contains all three transpositions of $S_P$, which generate it. *Kernel:* $|\operatorname{Ker}\alpha| = 24/6 = 4$ ($|G| = |\operatorname{Ker}\alpha| \cdot |\operatorname{Im}\alpha|$, Corollary [[§41 The First and Second Isomorphism Theorems#^cor-41-2|§41.2]]). Each double transposition preserves every splitting, e.g. $(1\,2)(3\,4)$ swaps $\{1,3\} \leftrightarrow \{2,4\}$ and $\{1,4\} \leftrightarrow \{2,3\}$. So $K \subseteq \operatorname{Ker}\alpha$, and as both have $4$ elements, $\operatorname{Ker}\alpha = K$.
>
> [[§39 Sources of Normal Subgroups#^prop-39-2|Kernels are normal]], so $K \trianglelefteq S_4$, and $K \trianglelefteq A_4$ because $K \subseteq A_4$. The [[§41 The First and Second Isomorphism Theorems#^thm-41-1|First Isomorphism Theorem]] gives $S_4/K \cong S_3$. Restricted to $A_4$, $\alpha$ has kernel $K \cap A_4 = K$, so $A_4/K \cong \alpha(A_4)$, a subgroup of $S_3$ with $12/4 = 3$ elements. The only such subgroup is $A_3 = \langle (1\,2\,3) \rangle$ (Subgroups of $S_3$, [[§13 Subgroups of S₃#^prop-13-1|§13.1]]), and it is cyclic of order $3$.

^pf-41-3

*Uses:* [[§41 The First and Second Isomorphism Theorems#^cor-41-2|§41.2]]

*Uses:* [[§25 Actions#^def-25-1|Def. §25.1]], [[§25 Actions#^thm-25-3|§25.3]], [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-7|§21.7]], [[§41 The First and Second Isomorphism Theorems#^cor-41-2|§41.2]], [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]], [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]], [[§13 Subgroups of S₃#^prop-13-1|§13.1]]

## The Second Isomorphism Theorem

*Source: Lecture 14; Lecture 15 and Worksheet 8.*

> [!definition] Definition §41.1: The Product Set $HN$
> For [[§4 Subgroups#^def-4-1|subgroups]] $H, N$ of $G$, write $HN := \{hn : h \in H,\ n \in N\}$.
>
> *Source: Lecture 14 · WS 8 · PS 4.1*

^def-41-1

> [!theorem] Lemma §41.4: $HN$ Is a Subgroup When $N$ Is Normal
> If $H \leq G$ and $N \trianglelefteq G$ ([[§38 Normal Subgroups#^def-38-1|Def. §38.1]]), then $HN$ ([[§41 The First and Second Isomorphism Theorems#^def-41-1|Def. §41.1]]) is a subgroup of $G$, and it contains both $H$ and $N$.
>
> *Source: Lecture 14 · PS 4.1(2) · WS 8.1*
>
> *Pinter: Chapter 14, Exercise E5*

^lem-41-4

> [!proof]+ Proof
> *Idea:* Move elements of $N$ past elements of $H$: $nh = h\,(h^{-1}nh)$ with $h^{-1}nh \in N$.
>
> *Closure (lecture).* Let $h_1, h_2 \in H$ and $n_1, n_2 \in N$. Since $N$ is normal, $n_1h_2 = h_2n'$ for some $n' \in N$ ($n' = h_2^{-1}n_1h_2$). So $h_1n_1 \cdot h_2n_2 = h_1h_2 \cdot n'n_2 \in HN$. *Containment:* $h = he$ and $n = en$.
>
> *Identity (PS 4.1(2)).* $e = ee \in HN$, since $e \in H$ and $e \in N$.
>
> *Inverses (PS 4.1(2)).* For $hn \in HN$, $(hn)^{-1} = n^{-1}h^{-1} = h^{-1}\big(hn^{-1}h^{-1}\big)$ ([[§2 First Consequences of the Axioms#^prop-2-4|Inverse of a Product]]). Here $h^{-1} \in H$, and $hn^{-1}h^{-1} \in N$ by [[§38 Normal Subgroups#^def-38-1|normality]] applied to $n^{-1} \in N$; so $(hn)^{-1} \in HN$.
>
> By the symmetric argument, $HN$ is also a subgroup when $H$, rather than $N$, is normal (as [[493 Problem Set 4#^hw-4-1|PS 4.1(2)]] notes). Without either hypothesis it can fail: $AB$ Need Not Be a Subgroup ([[§41 The First and Second Isomorphism Theorems#^ex-41-3|Ex. §41.3]]), below.

^pf-41-4

*Uses:* [[§41 The First and Second Isomorphism Theorems#^def-41-1|Def. §41.1]], [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§4 Subgroups#^def-4-1|Def. §4.1]], [[§2 First Consequences of the Axioms#^prop-2-4|§2.4]]

> [!example] Example §41.3: $AB$ Need Not Be a Subgroup
> Without normality, the [[§41 The First and Second Isomorphism Theorems#^def-41-1|product set]] of two [[§4 Subgroups#^def-4-1|subgroups]] can fail to be a subgroup. In $S_3$ ([[§10 Cycle Notation and the Group S₃#^ex-10-1|Ex. §10.1]]) take $A = \{e, (1\,2)\}$ and $B = \{e, (1\,3)\}$. Then
>
> $$ AB = \{e,\ (1\,3),\ (1\,2),\ (1\,2)(1\,3)\} = \{e,\ (1\,2),\ (1\,3),\ (1\,3\,2)\}, $$
>
> since $(1\,2)(1\,3)$ sends $1 \mapsto 3 \mapsto 3$, $3 \mapsto 1 \mapsto 2$, $2 \mapsto 2 \mapsto 1$. But $(1\,3\,2)^{-1} = (1\,2\,3) \notin AB$, so $AB$ is not closed under inverses. (Neither $A$ nor $B$ is [[§38 Normal Subgroups#^def-38-1|normal]] in $S_3$ ([[§38 Normal Subgroups#^ex-38-1|Ex. §38.1]]); compare $HN$ Is a Subgroup When $N$ Is Normal ([[§41 The First and Second Isomorphism Theorems#^lem-41-4|§41.4]]), above. Alternatively: $|AB| = 4$ does not divide $6$.) This counting argument, with $|AB|$ computed from the product formula, is Example [[§30 Orbit–Stabilizer#^ex-30-3|§30.3]] ([[§30 Orbit–Stabilizer|§30]]), for the same two subgroups in the other order.
>
> *Source: PS 4.1(1)*

^ex-41-3

> [!theorem] Lemma §41.5: Restricting a Homomorphism
> Let $f: X \to Y$ be a [[§15 Homomorphisms#^def-15-1|homomorphism]] and $X' \leq X$ a subgroup. Then the restriction $f|_{X'}: X' \to Y$ is a homomorphism with $\operatorname{Ker}(f|_{X'}) = \operatorname{Ker}(f) \cap X'$.
>
> *Source: Lecture 15*
>
> *Pinter: Chapter 14, Exercise C5*

^lem-41-5

> [!proof]+ Proof
> The restriction preserves products because $f$ does. For $x \in X'$, $f|_{X'}(x) = e_Y$ iff $f(x) = e_Y$ iff $x \in \operatorname{Ker} f$; so the kernel is $\operatorname{Ker} f \cap X'$.

^pf-41-5

*Uses:* [[§15 Homomorphisms#^def-15-1|Def. §15.1]], [[§15 Homomorphisms#^def-15-3|Def. §15.3]]

> [!theorem] Theorem §41.6: Second Isomorphism Theorem
> Let $G$ be a group, $N \trianglelefteq G$, $H \leq G$, and $\pi: G \to G/N$ the [[§40 Quotient Groups#^def-40-1|projection]]. Then $H \cap N \trianglelefteq H$, $N \trianglelefteq HN$ ([[§41 The First and Second Isomorphism Theorems#^def-41-1|Def. §41.1]], [[§41 The First and Second Isomorphism Theorems#^lem-41-4|§41.4]]), $\pi(H) = \pi(HN)$, and
>
> $$ H/(H \cap N) \;\cong\; \pi(H) \;=\; \pi(HN) \;\cong\; HN/N. $$
>
> In particular $H/(H \cap N) \cong HN/N$.
>
> *Source: Lectures 14, 15 · WS 8.2*
>
> *Pinter: Chapter 16, Exercise F (there called the first isomorphism theorem)*

^thm-41-6

> [!proof]+ Proof
> *Idea:* Apply the First Isomorphism Theorem to $\pi$ restricted to $H$ and to $HN$.
>
> *$\pi(H) = \pi(HN)$.* For $h \in H$, $\pi(h) = \pi(he) \in \pi(HN)$. For $hn \in HN$, $\pi(hn) = \pi(h)\pi(n) = \pi(h) \in \pi(H)$, since $n \in N = \operatorname{Ker}\pi$.
>
> *Two applications of the First Isomorphism Theorem* (Theorem [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]]). Restrict $\pi$ to $H$: by Restricting a Homomorphism (Lemma [[§41 The First and Second Isomorphism Theorems#^lem-41-5|§41.5]]) the kernel is $\operatorname{Ker}\pi \cap H = H \cap N$, so $H \cap N$ is normal in $H$ (Kernels Are Normal) and $H/(H \cap N) \cong \pi(H)$. Restrict $\pi$ to $HN$: the kernel is $HN \cap N = N$, since $N \subseteq HN$, so $N \trianglelefteq HN$ and $HN/N \cong \pi(HN)$. Combining with $\pi(H) = \pi(HN)$ gives the chain.

^pf-41-6

*Uses:* [[§41 The First and Second Isomorphism Theorems#^def-41-1|Def. §41.1]], [[§41 The First and Second Isomorphism Theorems#^lem-41-4|§41.4]], [[§40 Quotient Groups#^prop-40-2|§40.2]], [[§15 Homomorphisms#^def-15-2|Def. §15.2]], [[§15 Homomorphisms#^def-15-3|Def. §15.3]], [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]], [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]], [[§41 The First and Second Isomorphism Theorems#^lem-41-5|§41.5]]

![[m493-38-3.svg]]
*The “diamond” picture of the Second Isomorphism Theorem: lines denote inclusion, and the quotients along the two parallel edges $N \subseteq HN$ and $H \cap N \subseteq H$ agree, $HN/N \cong H/(H \cap N)$.*

> [!remark] Remark: The Second Isomorphism Theorem Revisited
> The lemma ([[§41 The First and Second Isomorphism Theorems#^lem-41-5|Lemma §41.5]]) is exactly what the proof of the [[§41 The First and Second Isomorphism Theorems#^thm-41-6|Second Isomorphism Theorem]] uses: with $\pi: G \to G/N$ and a subgroup $S \leq G$ (WS 8.2's name for $H$), the restriction to $SN$ has kernel $N \cap SN = N$, the restriction to $S$ has kernel $N \cap S$, and both have the same image $\pi(SN) = \pi(S)$. So
>
> $$ SN/N \;\cong\; \pi(SN) \;=\; \pi(S) \;\cong\; S/(S \cap N), $$
>
> each $\cong$ by the [[§41 The First and Second Isomorphism Theorems#^thm-41-1|First Isomorphism Theorem]]. WS 8.2 phrases this as: $\alpha: S \to SN \to SN/N$ is surjective with $\operatorname{Ker}\alpha = S \cap N$.
>
> *Source: Lecture 15*

^rem-41-4

> [!remark] Remark: Linear Algebra Analogy
> For subspaces $L_1, L_2$ of a vector space $V$, $\dim(L_1 \cap L_2) = \dim L_1 + \dim L_2 - \dim(L_1 + L_2)$. This is the linear-algebra shadow of the Second Isomorphism Theorem: $(L_1 + L_2)/L_2 \cong L_1/(L_1 \cap L_2)$, and taking dimensions gives the formula. The group version replaces dimensions by orders and sums by products ([[§41 The First and Second Isomorphism Theorems#^cor-41-7|Corollary §41.7]]).
>
> *Source: Lecture 15*

^rem-41-5

> [!remark]- Connections
> - The dimension formula in LADR: [[§6 Dimension#^ladr-2-43|LADR 2.43]] (dimension of a sum); quotient spaces, [[§11 Products and Quotients of Vector Spaces#^ladr-3-99|LADR 3.99]].

> [!theorem] Corollary §41.7: The Order of $SN$
> Let $N \trianglelefteq G$ and $S \leq G$, with $S$ and $N$ finite. Then
>
> $$ |SN| = \frac{|S|\,|N|}{|S \cap N|}. $$
>
> *Source: WS 8.3*

^cor-41-7

> [!proof]+ Proof
> *Idea:* Take orders on both sides of $S/(S \cap N) \cong SN/N$.
>
> *(Not from lecture; filled in.)* By Lemma [[§41 The First and Second Isomorphism Theorems#^lem-41-4|§41.4]] (with $H = S$), $SN$ is a subgroup of $G$. It is finite: by Definition [[§41 The First and Second Isomorphism Theorems#^def-41-1|§41.1]] it is the image of the map $S \times N \to SN$, $(s, n) \mapsto sn$, so it has at most $|S|\,|N|$ elements. By the Second Isomorphism Theorem (Theorem [[§41 The First and Second Isomorphism Theorems#^thm-41-6|§41.6]], with $H = S$), $S \cap N \trianglelefteq S$, $N \trianglelefteq SN$, and
>
> $$
> S/(S \cap N) \cong SN/N.
> $$
>
> An isomorphism is a bijection (Definition [[§16 Isomorphisms#^def-16-1|§16.1]]), so these two quotient groups have the same number of elements. By Theorem [[§40 Quotient Groups#^thm-40-1|§40.1]] (the order of a quotient of a finite group), applied to $S \cap N \trianglelefteq S$ and to $N \trianglelefteq SN$,
>
> $$
> \frac{|S|}{|S \cap N|} = |S/(S \cap N)| = |SN/N| = \frac{|SN|}{|N|}.
> $$
>
> Multiplying by $|N|$ gives $|SN| = |S|\,|N|/|S \cap N|$.

^pf-41-7

*Uses:* [[§41 The First and Second Isomorphism Theorems#^lem-41-4|§41.4]], [[§41 The First and Second Isomorphism Theorems#^def-41-1|Def. §41.1]], [[§41 The First and Second Isomorphism Theorems#^thm-41-6|§41.6]], [[§16 Isomorphisms#^def-16-1|Def. §16.1]], [[§40 Quotient Groups#^thm-40-1|§40.1]]

> [!proof]+ Second proof of Representatives Forming a Subgroup (Proposition [[§40 Quotient Groups#^prop-40-5|§40.5]]), via the Second Isomorphism Theorem
> *Idea:* The Second Isomorphism Theorem with $H = S$, where $SN = G$ and $S \cap N = \{e\}$.
>
> *(Lecture 14.)* Let $S$ be a set of representatives for $G/N$ that is a subgroup, and take $H = S$ in the theorem. Every $g \in G$ lies in some coset $sN$ with $s \in S$, so $SN = G$. And $S \cap N = \{e\}$: $N = eN$ is a coset, $e \in S$ because $S$ is a subgroup, and $S$ contains only one element of each coset. The theorem gives $S \cong S/\{e\} = S/(S \cap N) \cong SN/N = G/N$, and the composite isomorphism is $s \mapsto \pi(s) = sN$.

^pf-41-7-2

Example [[§45 S₃, S₄, A₄ and A₅#^ex-45-3|§45.3]], in the $GL_n$ part of [[§45 S₃, S₄, A₄ and A₅|§45]], applies the theorem to $GL_2^+(\mathbb{R})$, $SL_2(\mathbb{R})$ and the scalar matrices.

> [!theorem] Corollary §41.8: Index of an Intersection, Normal Case
> Let $H \trianglelefteq G$ with $[G : H]$ finite, and let $A \leq G$. Then $[A : A \cap H]$ divides $[G : H]$.
>
> *Source: not from lecture*

^cor-41-8

> [!proof]+ Proof
> By the Second Isomorphism Theorem ([[§41 The First and Second Isomorphism Theorems#^thm-41-6|Theorem §41.6]]), $A/(A \cap H) \cong AH/H$, and $AH/H = \pi(A)$ is a subgroup of the finite group $G/H$. By Lagrange ([[§29 The Index and Lagrange's Theorem#^thm-29-2|Theorem §29.2]]) in $G/H$, $[A : A \cap H] = |AH/H|$ divides $|G/H| = [G : H]$. (Compare [[§29 The Index and Lagrange's Theorem#^prop-29-10|Proposition §29.10]] and [[§29 The Index and Lagrange's Theorem#^ex-29-6|Example §29.6]] (PS 5.1), where $H$ is not normal and divisibility fails.)

^pf-41-8

*Uses:* [[§41 The First and Second Isomorphism Theorems#^thm-41-6|§41.6]], [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]], [[§29 The Index and Lagrange's Theorem#^def-29-1|Def. §29.1]]
