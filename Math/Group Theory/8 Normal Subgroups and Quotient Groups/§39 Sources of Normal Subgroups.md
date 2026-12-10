---
type: section
subject: "[[Group Theory]]"
chapter: 8
section: 39
tags: [group-theory, math493]
---
← [[§38 Normal Subgroups]] · ↑ [[· 8 Normal Subgroups and Quotient Groups]] · [[§40 Quotient Groups]] →

*Stage: quotients — Where normal subgroups come from: subgroups of index $2$, kernels, preimages of normal subgroups, the normal core inside a subgroup of finite index, and unions of conjugacy classes. Examples include the Klein four-group in $S_4$, and normality is not transitive.*

*Reference: Pinter Ch. 14.*

## Subgroups of Index Two

> [!theorem] Proposition §39.1: Subgroups of Index $2$ Are Normal
> If $H$ is a subgroup of $G$ with $[G : H] = 2$, then $H$ is normal in $G$.
>
> *Source: Lecture · second proof PS 8.2*
>
> *Pinter: Chapter 14, Exercise E1*

^prop-39-1

> [!proof]+ Proof
> *Idea:* With only two cosets on each side, both are $H$ and its complement $G \setminus H$.
>
> There are exactly two left cosets. One of them is $H = eH$, and since the left cosets partition $G$, the other is the complement $G \setminus H$. Likewise there are exactly two right cosets (the number of right cosets equals the number of left cosets, [[§28 Left and Right Cosets#^prop-28-4|§28.4]]), namely $H$ and $G \setminus H$. So the set of left cosets equals the set of right cosets, and $H$ is normal by Proposition [[§38 Normal Subgroups#^prop-38-2|§38.2]](4) ([[§38 Normal Subgroups#^prop-38-2|§38.2]]).

^pf-39-1

*Uses:* [[§29 The Index and Lagrange's Theorem#^def-29-1|Def. §29.1]], [[§28 Left and Right Cosets#^prop-28-3|§28.3]], [[§28 Left and Right Cosets#^prop-28-4|§28.4]], [[§38 Normal Subgroups#^prop-38-2|§38.2]]

*Uses:* [[§29 The Index and Lagrange's Theorem#^def-29-1|Def. §29.1]], [[§28 Left and Right Cosets#^prop-28-3|§28.3]], [[§28 Left and Right Cosets#^prop-28-4|§28.4]], [[§38 Normal Subgroups#^prop-38-2|§38.2]]

> [!proof]+ Second proof (conjugating by an element outside $H$)
> *Idea:* If a conjugate $g_0h_1g_0^{-1}$ of an element of $H$ fell outside $H$, it would lie in the other coset $g_0H$, and cancelling $g_0$ would put $g_0$ in $H$.
>
> *(As submitted.)* Since $[G : H] = 2$, $H$ has exactly two left cosets in $G$. One of them is $eH = H$; let the other be $g_0H$, where $g_0 \notin H$. Then $G = H \sqcup g_0H$, so every $g \in G$ either lies in $H$ or equals $g_0h$ for some $h \in H$.
>
> We show $gHg^{-1} \subseteq H$ for every $g \in G$.
>
> **Case $g \in H$.** Then $gHg^{-1} \subseteq H$, since $H$ is a subgroup.
>
> **Case $g \notin H$.** Then $g = g_0h$ for some $h \in H$, and since $hH = H$ and $Hh^{-1} = H$,
>
> $$
> gHg^{-1} = g_0\,hHh^{-1}\,g_0^{-1} = g_0Hg_0^{-1}.
> $$
>
> Suppose $g_0h_1g_0^{-1} \notin H$ for some $h_1 \in H$. Then $g_0h_1g_0^{-1} \in g_0H$, say $g_0h_1g_0^{-1} = g_0h'$ with $h' \in H$. Cancelling $g_0$ gives $h_1g_0^{-1} = h'$, so $g_0^{-1} = h_1^{-1}h' \in H$, and hence $g_0 \in H$, contradicting $g_0 \notin H$. Therefore $g_0Hg_0^{-1} \subseteq H$, that is, $gHg^{-1} \subseteq H$.
>
> So $gHg^{-1} \subseteq H$ for all $g \in G$. Applying this to $g^{-1}$ gives $g^{-1}Hg \subseteq H$, hence $H \subseteq gHg^{-1}$, and so $gHg^{-1} = H$ for all $g \in G$. Thus $H$ is normal in $G$.

^pf-39-1-2

> [!example] Example §39.1: Index-$2$ Examples
> 1. In $S_3$, the subgroup $\langle (1\,2\,3) \rangle$ has order $3$, hence index $6/3 = 2$ by [[§29 The Index and Lagrange's Theorem#^thm-29-2|Lagrange]], so it is normal. *(Not from lecture; from the student's worksheet solutions.)* Alternatively, $\langle (1\,2\,3) \rangle = \{e\} \cup \{(1\,2\,3), (1\,3\,2)\}$ is a union of conjugacy classes of $S_3$ ([[§34 Conjugation as an Action and the Class Equation#^ex-34-1|Ex. §34.1]]), hence normal by [[§38 Normal Subgroups#^thm-38-4|Theorem §38.4]], (1) $\Leftrightarrow$ (2).
> 2. For every $n \geq 2$, $[S_n : A_n] = 2$ ([[§21 The Sign Homomorphism and the Alternating Group#^prop-21-5|§21.5]]: $|A_n| = n!/2$), so $A_n$ is a normal subgroup of $S_n$.
>
> *Source: Lecture · WS 6.2(2)*

^ex-39-1

## Kernels, Images, and Preimages

> [!theorem] Proposition §39.2: Kernels Are Normal
> If $\varphi: G_1 \to G_2$ is a group homomorphism, then $\operatorname{Ker}(\varphi)$ is a normal subgroup of $G_1$.
>
> *Source: Lecture · WS 6.4*
>
> *Pinter: Chapter 14, Theorem 2(i)*

^prop-39-2

> [!proof]+ Proof
> *Idea:* $\varphi$ sends $ghg^{-1}$ to $\varphi(g)\,e\,\varphi(g)^{-1} = e$.
>
> $\operatorname{Ker}(\varphi)$ is a subgroup ([[§15 Homomorphisms#^prop-15-2|§15.2]]). For $g \in G_1$ and $h \in \operatorname{Ker}(\varphi)$,
>
> $$ \varphi(ghg^{-1}) = \varphi(g)\varphi(h)\varphi(g^{-1}) = \varphi(g)\,e\,\varphi(g)^{-1} = e, $$
>
> so $ghg^{-1} \in \operatorname{Ker}(\varphi)$.

^pf-39-2

*Uses:* [[§15 Homomorphisms#^prop-15-2|§15.2]], [[§15 Homomorphisms#^prop-15-1|§15.1]], [[§38 Normal Subgroups#^def-38-1|Def. §38.1]]

> [!remark]- Connections
> - 590 counterpart: [[§27 Free Groups and Presentations#^rem-27-17|Remark after Definition §27.7]] (kernels are normal).
> - Converse: [[§40 Quotient Groups#^prop-40-2|Every Normal Subgroup Is a Kernel]]; used in [[§43 Simple Groups#^prop-43-3|Homomorphisms out of a Simple Group]].

The converse also holds: every normal subgroup is the kernel of a homomorphism, namely of the projection onto the quotient group ([[§40 Quotient Groups#^prop-40-2|Every Normal Subgroup Is a Kernel]], §40).

> [!example] Example §39.2: Kernels
> 1. $A_n = \operatorname{Ker}(\operatorname{sgn})$ for the sign $\operatorname{sgn}: S_n \to \{\pm 1\}$, giving a second proof that $A_n \trianglelefteq S_n$ (lecture).
> 2. $SL_n(\mathbb{R}) = \operatorname{Ker}(\det) \trianglelefteq GL_n(\mathbb{R})$.
> 3. For $G$ acting on $X$, the kernel of $G \to S_X$ — the elements acting trivially on every point — is normal; for the conjugation action this kernel is the center, so $Z(G) \trianglelefteq G$ ([[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]]).
>
> *Source: Lecture 9 · WS 6.3(3) · item 3 not from lecture · attribution uncertain*

^ex-39-2

> [!theorem] Proposition §39.3: Images Need Not Be Normal
> The image of a homomorphism need not be a normal subgroup of the target. For example, the inclusion $\iota: \langle (1\,2) \rangle \to S_3$ is a homomorphism whose image $\{e, (1\,2)\}$ is not normal in $S_3$.
>
> *Source: WS 6.5 · Lecture 11*

^prop-39-3

> [!proof]+ Proof
> The inclusion is a homomorphism because the operation of $\langle (1\,2) \rangle$ is that of $S_3$. Its image $\{e, (1\,2)\}$ is not normal: $(1\,3)(1\,2)(1\,3)^{-1} = (2\,3) \notin \{e, (1\,2)\}$ (A Non-Normal Subgroup of $S_3$, [[§38 Normal Subgroups#^ex-38-1|Ex. §38.1]]). Lecture 11 used the same example in the form $\mathbb{Z}/2\mathbb{Z} \to S_3$, $a \mapsto (1\,2)^a$ ([[§41 The First and Second Isomorphism Theorems#^ex-41-1|Ex. §41.1]]).

^pf-39-3

*Uses:* [[§38 Normal Subgroups#^ex-38-1|Ex. §38.1]]

> [!theorem] Proposition §39.4: Preimages and Images of Normal Subgroups
> Let $N \trianglelefteq G$.
> 1. If $\varphi: F \to G$ is a homomorphism, then $\varphi^{-1}(N)$ is normal in $F$.
> 2. If $\psi: G \to H$ is a homomorphism, then $\psi(N)$ need not be normal in $H$.
> 3. If $\psi: G \to H$ is a *surjective* homomorphism, then $\psi(N)$ is normal in $H$.
>
> *Source: WS 6.6*

^prop-39-4

> [!proof]+ Proof
> *Idea:* Homomorphisms carry conjugates to conjugates; surjectivity writes every conjugator $h \in H$ as $\psi(g)$.
>
> *(Not from lecture; filled in.)*
>
> **(1) True.** Let $M := \varphi^{-1}(N) = \{x \in F : \varphi(x) \in N\}$. Since $N$ is a subgroup of $G$, $M$ is a subgroup of $F$ (Proposition [[§15 Homomorphisms#^prop-15-4|§15.4]](2)). To show $M \trianglelefteq F$ (Definition [[§38 Normal Subgroups#^def-38-1|§38.1]]), let $f \in F$ and $x \in M$; we must show $fxf^{-1} \in M$, i.e. $\varphi(fxf^{-1}) \in N$. Since $\varphi$ is a homomorphism and preserves inverses (Proposition [[§15 Homomorphisms#^prop-15-1|§15.1]]),
>
> $$ \varphi(fxf^{-1}) = \varphi(f)\,\varphi(x)\,\varphi(f^{-1}) = \varphi(f)\,\varphi(x)\,\varphi(f)^{-1}. $$
>
> Here $\varphi(x) \in N$ because $x \in M$, and $N \trianglelefteq G$, so the right side lies in $N$ (Definition [[§38 Normal Subgroups#^def-38-1|§38.1]] with $g = \varphi(f) \in G$). Hence $fxf^{-1} \in M$.
>
> **(2) False in general.** Take $G = \langle (1\,2) \rangle = \{e, (1\,2)\}$ and $N = G$, which is normal in $G$ (Proposition [[§38 Normal Subgroups#^prop-38-1|§38.1]](2)); take $H = S_3$ and $\psi: G \to S_3$ the inclusion. Then $\psi(N) = \{e, (1\,2)\}$, which is not normal in $S_3$ (Proposition [[§39 Sources of Normal Subgroups#^prop-39-3|§39.3]]).
>
> **(3) True when $\psi$ is surjective.** $\psi(N)$ is a subgroup of $H$ (Proposition [[§15 Homomorphisms#^prop-15-4|§15.4]](1)). Let $h \in H$ and $y \in \psi(N)$; we must show $hyh^{-1} \in \psi(N)$. Write $y = \psi(n)$ with $n \in N$, and, since $\psi$ is surjective, $h = \psi(g)$ with $g \in G$. Then (Proposition [[§15 Homomorphisms#^prop-15-1|§15.1]])
>
> $$ hyh^{-1} = \psi(g)\,\psi(n)\,\psi(g)^{-1} = \psi(g)\,\psi(n)\,\psi(g^{-1}) = \psi(gng^{-1}), $$
>
> and $gng^{-1} \in N$ because $N \trianglelefteq G$. So $hyh^{-1} \in \psi(N)$. Surjectivity is used only to write the conjugating element $h$ as $\psi(g)$; in the example of (2), $h = (1\,3)$ is not of this form.

^pf-39-4

*Uses:* [[§15 Homomorphisms#^prop-15-4|§15.4]], [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§15 Homomorphisms#^prop-15-1|§15.1]], [[§38 Normal Subgroups#^prop-38-1|§38.1]], [[§39 Sources of Normal Subgroups#^prop-39-3|§39.3]]

> [!theorem] Theorem §39.5: A Normal Subgroup Inside a Subgroup of Finite Index
> Let $H$ be a subgroup of $G$ with $[G : H] = n$ finite. Then there is a normal subgroup $N$ of $G$ with $N \subseteq H \subseteq G$ and $[G : N] \leq n!$.
>
> *Source: PS 3.2 · PS 4.3*

^thm-39-5

> [!proof]+ Proof
> *Idea:* Let $N$ be the kernel of $G \to S_{G/H}$; then $G/N$ injects into $S_{G/H}$.
>
> $G$ acts on the $n$-element set $G/H$ by $g \star (xH) = (gx)H$ (The Action of $G$ on $G/H$, Proposition [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]]), so there is a homomorphism $\varphi: G \to S_{G/H}$ (Actions Are Homomorphisms to $S_X$, Theorem [[§25 Actions#^thm-25-3|§25.3]], [[§25 Actions#^thm-25-3|§25.3]]). Let $N = \operatorname{Ker}\varphi$, which is normal ([[§39 Sources of Normal Subgroups#^prop-39-2|Kernels Are Normal]], Proposition [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]]).
>
> **$N \subseteq H$.** If $g \in N$, then $g$ fixes every coset, in particular $g \star (eH) = gH = H$, so $g = ge \in gH = H$.
>
> **$[G : N] \leq n!$.** Define $\bar\varphi: G/N \to S_{G/H}$ by $\bar\varphi(gN) = \varphi(g)$. It is well defined: if $gN = g'N$ then $g' = gk$ with $k \in N$, so $\varphi(g') = \varphi(g)\varphi(k) = \varphi(g)$. It is injective: if $\varphi(g) = \varphi(g')$, then $\varphi(g^{-1}g') = e$, so $g^{-1}g' \in N$ and $gN = g'N$. Hence $[G : N] = |G/N| \leq |S_{G/H}| = n!$, the last equality because relabelling the $n$ cosets gives $S_{G/H} \cong S_n$. The argument does not require $G$ to be finite.

^pf-39-5

*Uses:* [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]], [[§25 Actions#^thm-25-3|§25.3]], [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]], [[§28 Left and Right Cosets#^prop-28-3|§28.3]], [[§29 The Index and Lagrange's Theorem#^def-29-1|Def. §29.1]]

*Uses:* [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]], [[§25 Actions#^thm-25-3|§25.3]], [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]], [[§28 Left and Right Cosets#^prop-28-3|§28.3]], [[§29 The Index and Lagrange's Theorem#^def-29-1|Def. §29.1]]

![[m493-36-1.svg]]
*The proof of PS 3.2: $N = \operatorname{Ker}\varphi$, and $\bar\varphi(gN) = \varphi(g)$ is injective, so $[G : N] \leq n!$.*

> [!remark]- Connections
> - Re-read through the First Isomorphism Theorem: [[§41 The First and Second Isomorphism Theorems#^rem-41-3|PS 3.1 and PS 3.2 as Instances]]; $N$ is identified in [[§39 Sources of Normal Subgroups#^prop-39-6|The Normal Core]].

> [!theorem] Proposition §39.6: The Normal Core
> In Theorem [[§39 Sources of Normal Subgroups#^thm-39-5|§39.5]] ([[§39 Sources of Normal Subgroups#^thm-39-5|PS 3.2]]), let $N = \operatorname{Ker}(G \to S_{G/H})$. Then:
> 1. $N = \bigcap_{x \in G} xHx^{-1}$;
> 2. $N$ is the largest normal subgroup of $G$ contained in $H$: if $M \trianglelefteq G$ and $M \subseteq H$, then $M \subseteq N$. (So $N$ is the *normal core* of $H$.)
> 3. $[G : N]$ divides $n!$.
>
> *Source: not from lecture*
>
> *Pinter: Chapter 16, Exercise G3 (part 1)*

^prop-39-6

> [!proof]+ Proof
> **(1)** The kernel of an action is the intersection of all [[§26 Stabilizers and Fixed Points#^def-26-1|stabilizers]], and $\operatorname{Stab}(xH) = xHx^{-1}$ (Proposition [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]](3), [[§31 G Acting on Coset Spaces#^prop-31-1|WS 5.4]]). **(2)** If $M \trianglelefteq G$ and $M \subseteq H$, then $M = xMx^{-1} \subseteq xHx^{-1}$ for every $x$, so $M \subseteq N$ by (1). **(3)** The map $\bar\varphi$ of the proof of Theorem [[§39 Sources of Normal Subgroups#^thm-39-5|§39.5]] is injective with image $\varphi(G)$, a subgroup of $S_{G/H}$, so $[G : N] = |\varphi(G)|$ divides $|S_{G/H}| = n!$ by [[§29 The Index and Lagrange's Theorem#^thm-29-2|Lagrange]]. With the [[§41 The First and Second Isomorphism Theorems#^thm-41-1|First Isomorphism Theorem]] this is the statement $G/N \cong \varphi(G)$ ([[§41 The First and Second Isomorphism Theorems#^rem-41-3|PS 3.1 and PS 3.2 as Instances]], §41).

^pf-39-6

*Uses:* [[§25 Actions#^def-25-4|Def. §25.4]], [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]], [[§38 Normal Subgroups#^prop-38-2|§38.2]], [[§39 Sources of Normal Subgroups#^thm-39-5|§39.5]], [[§15 Homomorphisms#^prop-15-2|§15.2]], [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]], [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]], [[§26 Stabilizers and Fixed Points#^def-26-1|Def. §26.1]]

*Uses:* [[§25 Actions#^def-25-4|Def. §25.4]], [[§31 G Acting on Coset Spaces#^prop-31-1|§31.1]], [[§38 Normal Subgroups#^prop-38-2|§38.2]], [[§39 Sources of Normal Subgroups#^thm-39-5|§39.5]], [[§15 Homomorphisms#^prop-15-2|§15.2]], [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]], [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]], [[§26 Stabilizers and Fixed Points#^def-26-1|Def. §26.1]]

> [!remark]- Connections
> - Part (3) recorded again as item 4 of [[§41 The First and Second Isomorphism Theorems#^ex-41-2|The First Isomorphism Theorem in Action]].

## Unions of Conjugacy Classes

> [!theorem] Proposition §39.7: Normal Subgroups Are Unions of Conjugacy Classes
> A subgroup $H$ of $G$ is normal if and only if $H$ is a union of conjugacy classes of $G$, i.e. if and only if $h \in H$ implies $\operatorname{Conj}(h) \subseteq H$. This is (1) $\Leftrightarrow$ (2) of Five Characterizations of Normality (Theorem [[§38 Normal Subgroups#^thm-38-4|§38.4]]).
>
> *Pinter: Chapter 14*

^prop-39-7

> [!proof]+ Proof
> $H$ is normal iff $ghg^{-1} \in H$ for all $g \in G$, $h \in H$, iff for each $h \in H$ the whole orbit $\operatorname{Conj}(h) = \{ghg^{-1} : g \in G\}$ of $h$ under the [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|conjugation action]] lies in $H$. A subset containing, with each of its points, that point's entire orbit is exactly a union of orbits.

^pf-39-7

*Uses:* [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§33 Conjugacy Classes#^def-33-1|Def. §33.1]], [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]], [[§27 Orbits#^prop-27-1|§27.1]]

> [!remark]- Connections
> - This is condition (2) of [[§38 Normal Subgroups#^thm-38-4|Five Characterizations of Normality]]; used to prove [[§43 Simple Groups#^prop-43-6|A₅ Is Simple]].

> [!definition] Definition §39.1: The Klein Four-Group $K$
> The **Klein four-group** is the subset
>
> $$ K = \{e,\ (1\,2)(3\,4),\ (1\,3)(2\,4),\ (1\,4)(2\,3)\} \subseteq S_4, $$
>
> the identity together with the three products of two [[§11 Disjoint Cycle Decomposition#^def-11-1|disjoint]] [[§10 Cycle Notation and the Group S₃#^def-10-2|transpositions]]. The letter $K$ is for Klein; the group is also often written $V$, for the German *Vierergruppe* (four-group).
>
> *Source: Lecture 13*

^def-39-1

> [!theorem] Proposition §39.8: $K$ Is an Abelian Subgroup of $S_4$
> $K$ is an [[§1 The Definition of a Group#^def-1-2|abelian]] [[§4 Subgroups#^def-4-1|subgroup]] of $S_4$, isomorphic to $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$.
>
> *Source: not from lecture*

^prop-39-8

> [!proof]+ Proof
> Each non-identity element of $K$ is a product of two disjoint transpositions, which commute, so it squares to $e$ and is its own inverse. The product of two distinct non-identity elements, in either order, is the third: for example $(1\,2)(3\,4) \cdot (1\,3)(2\,4) = (1\,4)(2\,3)$, and the other products are the same computation with the points relabelled. So $K$ contains $e$ and is closed under products and inverses, hence is a subgroup ([[§4 Subgroups#^def-4-1|Definition §4.1]]), and it is abelian. The bijection $e \mapsto (0,0)$, $(1\,2)(3\,4) \mapsto (1,0)$, $(1\,3)(2\,4) \mapsto (0,1)$, $(1\,4)(2\,3) \mapsto (1,1)$ onto $\mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ ([[§3 Basic Examples of Groups#^def-3-2|Definition §3.2]]) is a homomorphism, since there too every element is its own inverse and the sum of two distinct nonzero elements is the third.

^pf-39-8

*Uses:* [[§39 Sources of Normal Subgroups#^def-39-1|Def. §39.1]], [[§4 Subgroups#^def-4-1|Def. §4.1]], [[§3 Basic Examples of Groups#^def-3-2|Def. §3.2]]

So $K \cong U_8$ ([[§16 Isomorphisms#^prop-16-8|Proposition §16.8]]): the Klein four-group met in [[· 4 Homomorphisms and Isomorphisms|Chapter 4]] as $U_8 \cong \mathbb{Z}/2\mathbb{Z} \times \mathbb{Z}/2\mathbb{Z}$ and the subgroup $K$ of $S_4$ are the same group up to isomorphism. Lecture named $K$ on 9/30, as the kernel of the pair-partition homomorphism $S_4 \to S_3$ ([[§41 The First and Second Isomorphism Theorems#^prop-41-3|Proposition §41.3]]); the notes use it from the next example on.

> [!example] Example §39.3: Normal Subgroups of $S_3$ and $S_4$
> (For $S_3$, compare the lattice in [[§13 Subgroups of S₃#^prop-13-1|the figure of §13]].) In the language of [[· 7 Conjugacy and the Center|Chapter 7]]: $G$ acts on itself by conjugation, the orbits are the conjugacy classes, and a subgroup is normal precisely when it is a union of orbits — stable under the action. This gives a quick normality test once the conjugacy classes are known. In $S_3$ the classes are $\{e\}$, the three transpositions, and the two $3$-cycles ([[§34 Conjugation as an Action and the Class Equation#^ex-34-1|Ex. §34.1]]), so a normal subgroup must be a union of these containing $e$ with order dividing $6$: the only options are $\{e\}$, $\{e, (1\,2\,3), (1\,3\,2)\}$, and $S_3$, confirming that $\{e, (1\,2)\}$ is not normal. In $S_4$, with class sizes $1, 6, 3, 8, 6$, a normal subgroup has order a sum of class sizes including the $1$ and dividing $24$; this singles out $\{e\}$, $1 + 3 = 4$ (the Klein four-group $K$ of [[§39 Sources of Normal Subgroups#^def-39-1|Definition §39.1]], $K = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}$), $1 + 3 + 8 = 12$ ($A_4$), and $S_4$, and each is indeed a normal subgroup.
>
> *Source: WS 6.2 · Lecture 13 · attribution uncertain*

^ex-39-3

![[m493-36-2.svg]]
*The normal subgroups of $S_4$ as unions of conjugacy classes (class sizes in parentheses): $K$ (red) is $\{e\}$ together with the class of type $2^2$, and $A_4$ (blue) adds the eight $3$-cycles. Apart from $\{e\}$ and $S_4$, no other union of classes containing $e$ has a size dividing $24$.*

> [!example] Example §39.4: Normality Is Not Transitive
> Let $G_1 = \{e, (1\,2)(3\,4)\}$. Then
>
> $$
> G_1 \trianglelefteq K \trianglelefteq S_4, \qquad \text{but } G_1 \text{ is not normal in } S_4 .
> $$
>
> So $A \trianglelefteq B \trianglelefteq C$ does not imply $A \trianglelefteq C$.
>
> *Source: PS 6.1*

^ex-39-4

> [!proof]+ Proof
> Products of permutations are composed from right to left.
>
> *$G_1$ is a subgroup of $K$.* $G_1 \subseteq K$ (Definition [[§39 Sources of Normal Subgroups#^def-39-1|§39.1]]), it contains $e$, and $\big((1\,2)(3\,4)\big)^2 = e$ because the disjoint transpositions $(1\,2)$ and $(3\,4)$ commute (Lemma [[§11 Disjoint Cycle Decomposition#^lem-11-2|§11.2]]) and each squares to $e$; so $G_1$ is closed under products and inverses.
>
> *$G_1 \trianglelefteq K$.* $K$ is abelian (Proposition [[§39 Sources of Normal Subgroups#^prop-39-8|§39.8]]), and every subgroup of an abelian group is normal (Proposition [[§38 Normal Subgroups#^prop-38-1|§38.1]](1)). Directly: conjugation relabels the entries of each cycle (Proposition [[§12 Multiplying and Conjugating Cycles#^prop-12-1|§12.1]]), so for $\sigma \in S_4$
>
> $$
> \sigma\,(1\,2)(3\,4)\,\sigma^{-1} = \sigma(1\,2)\sigma^{-1}\cdot\sigma(3\,4)\sigma^{-1} = \big(\sigma(1)\ \sigma(2)\big)\big(\sigma(3)\ \sigma(4)\big);
> $$
>
> for $\sigma = (1\,3)(2\,4)$ this is $(3\,4)(1\,2) = (1\,2)(3\,4)$, for $\sigma = (1\,4)(2\,3)$ it is $(4\,3)(2\,1) = (1\,2)(3\,4)$, and for $\sigma \in \{e, (1\,2)(3\,4)\}$ it is $(1\,2)(3\,4)$ because $\sigma$ commutes with it.
>
> *$K \trianglelefteq S_4$.* Example [[§39 Sources of Normal Subgroups#^ex-39-3|§39.3]].
>
> *$G_1$ is not normal in $S_4$.* For $\sigma = (1\,2\,3\,4)$, so $\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 4$, $\sigma(4) = 1$, the same relabelling gives
>
> $$
> \sigma\,(1\,2)(3\,4)\,\sigma^{-1} = (2\,3)(4\,1) = (1\,4)(2\,3) \notin G_1 .
> $$

^pf-ex-39-4

*Uses:* [[§39 Sources of Normal Subgroups#^def-39-1|Def. §39.1]], [[§11 Disjoint Cycle Decomposition#^lem-11-2|§11.2]], [[§39 Sources of Normal Subgroups#^prop-39-8|§39.8]], [[§38 Normal Subgroups#^prop-38-1|§38.1]], [[§12 Multiplying and Conjugating Cycles#^prop-12-1|§12.1]], [[§39 Sources of Normal Subgroups#^ex-39-3|Ex. §39.3]]

*(Not from the problem set.)* Any of the three subgroups of order $2$ of $K$ would do. The three products of two disjoint transpositions have the same cycle type, so they form a single conjugacy class of $S_4$ (Theorem [[§33 Conjugacy Classes#^thm-33-3|§33.3]]); a subgroup $\{e, \tau\}$ with $\tau$ one of them is not a union of conjugacy classes, hence not normal in $S_4$ (Proposition [[§39 Sources of Normal Subgroups#^prop-39-7|§39.7]]). $K$ itself is normal precisely because it is that whole class together with $e$.

> [!theorem] Proposition §39.9: Normal Subgroups of $GL_2(\mathbb{R})$
> In $GL_2(\mathbb{R})$:
> 1. the subgroup of invertible diagonal matrices is *not* normal;
> 2. the subgroup of invertible upper triangular matrices is *not* normal;
> 3. the subgroup $SL_2(\mathbb{R})$ of matrices of determinant $1$ is normal;
> 4. the subgroup $\{I_2, -I_2\}$ is normal.
>
> *Source: WS 6.3*

^prop-39-9

> [!proof]+ Proof
> *Idea:* Explicit conjugates leave $D$ and $T$; $SL_2(\mathbb{R})$ is a kernel, and $\pm I_2$ are central.
>
> *(Not from lecture; filled in.)* All four sets are subgroups of $GL_2(\mathbb{R})$: (1)–(3) by Example [[§5 A Zoo of Subgroups#^ex-5-5|§5.5]], and (4) because $(-I_2)^2 = I_2$, so $\{I_2, -I_2\}$ contains $I_2$ and is closed under products and inverses. By Definition [[§38 Normal Subgroups#^def-38-1|§38.1]], a subgroup $H$ is not normal as soon as there are $g \in GL_2(\mathbb{R})$ and $h \in H$ with $ghg^{-1} \notin H$.
>
> **(1) Not normal.** Let $D$ be the subgroup of invertible diagonal matrices, and take
>
> $$ h = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix} \in D, \qquad g = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}, \qquad g^{-1} = \begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix}. $$
>
> Then
>
> $$ ghg^{-1} = \begin{pmatrix} 1 & 2 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 1 & -1 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 1 \\ 0 & 2 \end{pmatrix} \notin D, $$
>
> since its $(1,2)$ entry is $1 \neq 0$. So $D$ is not normal.
>
> **(2) Not normal.** Let $T$ be the subgroup of invertible upper triangular matrices, and take
>
> $$ h = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \in T, \qquad g = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = g^{-1} \quad (\text{as } g^2 = I_2). $$
>
> Then
>
> $$ ghg^{-1} = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix} \notin T, $$
>
> since its $(2,1)$ entry is $1 \neq 0$. So $T$ is not normal.
>
> **(3) Normal.** $\det: GL_2(\mathbb{R}) \to \mathbb{R}^\times$ is a homomorphism with kernel $SL_2(\mathbb{R})$ (Example [[§15 Homomorphisms#^ex-15-1|§15.1]](1), Definition [[§3 Basic Examples of Groups#^def-3-7|§3.7]]), so $SL_2(\mathbb{R})$ is normal by Proposition [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]]. Directly: for $g \in GL_2(\mathbb{R})$ and $A \in SL_2(\mathbb{R})$,
>
> $$ \det(gAg^{-1}) = \det g \cdot \det A \cdot \det(g^{-1}) = \det g \cdot 1 \cdot (\det g)^{-1} = 1. $$
>
> **(4) Normal.** For every $g \in GL_2(\mathbb{R})$ we have $gI_2g^{-1} = gg^{-1} = I_2$, and, since the scalar $-1$ can be pulled out of a matrix product,
>
> $$ g(-I_2)g^{-1} = -\big(gI_2g^{-1}\big) = -I_2 . $$
>
> So $g\{I_2, -I_2\}g^{-1} \subseteq \{I_2, -I_2\}$ for every $g$, and $\{I_2, -I_2\}$ is normal.

^pf-39-9

*Uses:* [[§5 A Zoo of Subgroups#^ex-5-5|Ex. §5.5]], [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§15 Homomorphisms#^ex-15-1|Ex. §15.1]], [[§3 Basic Examples of Groups#^def-3-7|Def. §3.7]], [[§39 Sources of Normal Subgroups#^prop-39-2|§39.2]]
