---
type: section
subject: "[[Group Theory]]"
chapter: 10
section: 57
tags: [group-theory, math493]
---
← [[§56 Simple Groups of Small Order]] · ↑ [[· 10 Semidirect Products]] · [[§58 Semidirect Products]] →

*Stage: structure — When two normal subgroups intersect trivially and together give all of $G$, then $G$ is isomorphic to their direct product. The criterion is also given in counting form, $|N_1|\,|N_2| = |G|$.*

*Reference: Pinter Ch. 4, Ex. G (direct products).*

> [!remark] Remark: Two Meanings of “Direct Sum”
> Let $V$ be a vector space and $L_1, L_2$ subspaces with $V = L_1 + L_2$ and $L_1 \cap L_2 = \{0\}$; for instance, a plane and a line through the origin in $\mathbb{R}^3$, the line not lying in the plane. Then every $v \in V$ can be written uniquely as $v = v_1 + v_2$ with $v_1 \in L_1$, $v_2 \in L_2$, and one writes $V = L_1 \oplus L_2$. Mathematicians use “direct sum” in two ways:
> - the **external direct sum** $L_1 \oplus L_2 = \{(v_1, v_2) : v_1 \in L_1,\ v_2 \in L_2\}$, with $(v_1, v_2) + (v_1', v_2') = (v_1 + v_1', v_2 + v_2')$ and $c(v_1, v_2) = (cv_1, cv_2)$, built from $L_1$ and $L_2$ with no ambient space;
> - the **[[§62 Direct Sums and Maschke's Theorem#^def-62-1|internal direct sum]]**: $V$ is given in advance, and $L_1, L_2$ already sit inside it as above.
>
> Strictly, the elements of the external direct sum are ordered pairs and the elements of $V$ are not, so in the internal situation one should write $V \cong L_1 \oplus L_2$. The same distinction appears for groups, and it causes the most confusion for semidirect products. The distinction is kept for now, but most authors do not keep it, and the course will soon stop keeping it as well. (Compare embedded versus abstract manifolds.)
>
> *Source: Lecture 23*

^rem-57-1

![[m493-54-1.svg]]

*(Not from lecture; figure added, after the board sketch.)* An internal direct sum in $\mathbb{R}^3$: a plane $L_1$ and a line $L_2$ meeting only at $0$. Every $v$ splits uniquely as $v = v_1 + v_2$ with $v_1 \in L_1$, $v_2 \in L_2$, so $v \mapsto (v_1, v_2)$ identifies $\mathbb{R}^3$ with the external direct sum $L_1 \oplus L_2$.

> [!definition] Definition §57.1: Internal Direct Product
> Let $G$ be a group and $N_1, N_2$ [[§38 Normal Subgroups#^def-38-1|normal subgroups]] of $G$ with $N_1 \cap N_2 = \{e\}$ and $G = N_1N_2$. Then $G$ is the **internal direct product** of $N_1$ and $N_2$. By contrast, the **external direct product** $N_1 \times N_2$ is the group of pairs with componentwise multiplication (Definition [[§3 Basic Examples of Groups#^def-3-2|§3.2]]); it is built from $N_1$ and $N_2$ without any ambient group.
>
> *Source: Lecture 23 · WS 11*
>
> *Pinter: Chapter 14, Exercise H*

^def-57-1

> [!theorem] Theorem §57.1: Internal Direct Products Are Direct Products
> Let $N_1, N_2 \trianglelefteq G$ with $N_1 \cap N_2 = \{e\}$ and $G = N_1N_2$. Then $n_1n_2 = n_2n_1$ for all $n_1 \in N_1$, $n_2 \in N_2$, and
>
> $$
> \mu: N_1 \times N_2 \to G, \qquad (n_1, n_2) \mapsto n_1n_2
> $$
>
> is an isomorphism. In particular $G \cong N_1 \times N_2$.
>
> *Source: WS 11.1 · PS 4.2 · Lecture 23*
>
> *Pinter: Chapter 14, Exercises H2–H3*

^thm-57-1

> [!proof]+ Proof
> *Idea:* the two factors commute, so multiplying out is a homomorphism; trivial intersection makes it injective, and $G = N_1N_2$ makes it onto.
>
> *(Done on the boards in Lecture 23; written out here.)* The elements commute by Normal Subgroups with Trivial Intersection Commute (Proposition [[§47 Commutators#^prop-47-9|§47.9]], PS 4.2).
>
> *Homomorphism.* Using $n_2 n_1' = n_1' n_2$ and the componentwise product of $N_1 \times N_2$ (Definition [[§3 Basic Examples of Groups#^def-3-2|§3.2]]),
>
> $$
> \mu\big((n_1, n_2)(n_1', n_2')\big) = n_1n_1'\,n_2n_2' = n_1\,(n_1'n_2)\,n_2' = n_1\,(n_2n_1')\,n_2' = \mu(n_1, n_2)\,\mu(n_1', n_2').
> $$
>
> *Injective.* If $n_1n_2 = e$, then $n_1 = n_2^{-1} \in N_1 \cap N_2 = \{e\}$, so $(n_1, n_2) = (e, e)$: the kernel is trivial, and $\mu$ is injective (Proposition [[§15 Homomorphisms#^prop-15-3|§15.3]]).
>
> *Surjective.* Every element of $G = N_1N_2$ has the form $n_1n_2$.

^pf-57-1

*Uses:* [[§47 Commutators#^prop-47-9|§47.9]], [[§3 Basic Examples of Groups#^def-3-2|Def. §3.2]], [[§15 Homomorphisms#^prop-15-3|§15.3]]

For finite $G$ the theorem is also Internal Direct Products (Lemma [[§54 p-Groups and Sylow Subgroups#^lem-54-7|§54.7]]) with $H = N_1$ and $L = N_2$, whose condition (1) holds for normal subgroups with trivial intersection: since $N_1 \cap N_2 = \{e\}$, $|N_1N_2| = |N_1|\,|N_2|$ by The Product Formula (Proposition [[§30 Orbit–Stabilizer#^prop-30-6|§30.6]]), so $G = N_1N_2$ is equivalent to $|N_1|\,|N_2| = |G|$ (the remark Two Forms of the Criterion, below).

> [!theorem] Corollary §57.2: The Quotient by $N_1 \cap N_2$ Is a Direct Product
> Let $G$ be a finite group and $N_1 \neq N_2$ normal subgroups such that $G/N_1$ and $G/N_2$ are both simple, as in Two Normal Subgroups with Simple Quotients (Lemma [[§50 Composition Series#^lem-50-4|§50.4]]). Then
>
> $$
> G/(N_1 \cap N_2) \cong N_1/(N_1 \cap N_2) \times N_2/(N_1 \cap N_2).
> $$
>
> *Source: PS 7.4, closing remark (stated) · proof not from lecture*

^cor-57-2

> [!proof]+ Proof
> *Idea:* in $\bar G = G/(N_1 \cap N_2)$ the images of $N_1$ and $N_2$ are normal, meet trivially and generate.
>
> Let $M = N_1 \cap N_2$, normal in $G$ as an intersection of normal subgroups, and $\pi: G \to \bar G = G/M$ the projection. Since $M \subseteq N_i$, $\bar N_i = \pi(N_i) = N_i/M$, and it is normal in $\bar G$ because $\pi$ is surjective (Preimages and Images of Normal Subgroups, Proposition [[§39 Sources of Normal Subgroups#^prop-39-4|§39.4]](3)).
>
> *Trivial intersection.* If $xM \in \bar N_1 \cap \bar N_2$, then $xM = n_1M = n_2M$ with $n_i \in N_i$, so $x \in n_1M \subseteq N_1$ and $x \in n_2M \subseteq N_2$; hence $x \in M$ and $xM = M$. So $\bar N_1 \cap \bar N_2 = \{M\}$, which is $M/M$.
>
> *Generation.* By Lemma [[§50 Composition Series#^lem-50-4|§50.4]](1), $N_1N_2 = G$, so every $gM$ with $g = n_1n_2$ equals $(n_1M)(n_2M) \in \bar N_1 \bar N_2$. So $\bar N_1 \bar N_2 = \bar G$.
>
> By Internal Direct Products Are Direct Products (Theorem [[§57 Internal and External Direct Products#^thm-57-1|§57.1]]), $\bar G \cong \bar N_1 \times \bar N_2$.

^pf-57-2

*Uses:* [[§39 Sources of Normal Subgroups#^prop-39-4|§39.4]], [[§50 Composition Series#^lem-50-4|§50.4]], [[§57 Internal and External Direct Products#^thm-57-1|§57.1]]

> [!remark] Remark: Two Forms of the Criterion
> Internal Direct Products (Lemma [[§54 p-Groups and Sylow Subgroups#^lem-54-7|§54.7]], from PS 6.3(5)) is the finite version: commuting subgroups $H, L$ with $H \cap L = \{e\}$ and $|H|\,|L| = |G|$. For finite $G$ and normal $N_1, N_2$ with $N_1 \cap N_2 = \{e\}$, its counting condition is equivalent to $G = N_1N_2$ (Lemma [[§57 Internal and External Direct Products#^lem-57-3|§57.3]]). The theorem above needs no finiteness.
>
> *Source: not from lecture*

^rem-57-2

> [!theorem] Lemma §57.3: $G = N_1N_2$ Versus $|N_1|\,|N_2| = |G|$
> Let $G$ be finite and $N_1, N_2 \trianglelefteq G$ with $N_1 \cap N_2 = \{e\}$. Then $G = N_1N_2$ if and only if $|N_1|\,|N_2| = |G|$.
>
> *Source: not from lecture*

^lem-57-3

> [!proof]+ Proof
> *Idea:* $|N_1N_2| = |N_1|\,|N_2|$ when the intersection is trivial.
>
> By The Product Formula (Proposition [[§30 Orbit–Stabilizer#^prop-30-6|§30.6]]), $|N_1N_2| = |N_1|\,|N_2|/|N_1 \cap N_2| = |N_1|\,|N_2|$. If $G = N_1N_2$, then $|G| = |N_1|\,|N_2|$. Conversely, if $|N_1|\,|N_2| = |G|$, then $N_1N_2 \subseteq G$ has $|G|$ elements, so $N_1N_2 = G$, as $G$ is finite.

^pf-57-3

*Uses:* [[§30 Orbit–Stabilizer#^prop-30-6|§30.6]]

> [!example] Example §57.1: $\mathbb{Z}/15\mathbb{Z}$
> In $\mathbb{Z}/15\mathbb{Z}$ (written additively), $N_1 = 3\mathbb{Z}/15\mathbb{Z}$ has $5$ elements and $N_2 = 5\mathbb{Z}/15\mathbb{Z}$ has $3$ elements. Both are normal, as the group is abelian. $N_1 \cap N_2$ is a subgroup of both, so its order divides $\gcd(5, 3) = 1$ (Lagrange, Theorem [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]]). And $N_1 + N_2$ is a subgroup containing $N_1$ and $N_2$ (Lemma [[§41 The First and Second Isomorphism Theorems#^lem-41-4|§41.4]]), so its order is divisible by $5$ and $3$, hence is $15$. So $\mathbb{Z}/15\mathbb{Z}$ is the internal direct product of $3\mathbb{Z}/15\mathbb{Z} \cong \mathbb{Z}/5\mathbb{Z}$ and $5\mathbb{Z}/15\mathbb{Z} \cong \mathbb{Z}/3\mathbb{Z}$, and $\mathbb{Z}/15\mathbb{Z} \cong \mathbb{Z}/5\mathbb{Z} \times \mathbb{Z}/3\mathbb{Z}$ (Theorem [[§57 Internal and External Direct Products#^thm-57-1|§57.1]]).
>
> *Source: WS 11*

^ex-57-1
