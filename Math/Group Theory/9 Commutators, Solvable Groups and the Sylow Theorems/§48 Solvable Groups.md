---
type: section
subject: "[[Group Theory]]"
chapter: 9
section: 48
tags: [group-theory, math493]
---
← [[§47 Commutators]] · ↑ [[· 9 Commutators, Solvable Groups and the Sylow Theorems]] · [[§49 The Derived Series]] →

*Stage: structure — A group is solvable if a chain of subgroups, each normal in the next, joins $\{e\}$ to it with abelian quotients. Subgroups and quotients of solvable groups are solvable, $G$ is solvable when $N$ and $G/N$ are, and $S_3$, $S_4$ and $p$-groups are solvable.*

*Reference: not covered in the Pinter chapters used so far.*

> [!definition] Definition §48.1: Solvable Group
> A group $G$ is **solvable** if there is a chain of [[§4 Subgroups#^def-4-1|subgroups]]
>
> $$ \{e\} = G_0 \trianglelefteq G_1 \trianglelefteq G_2 \trianglelefteq \cdots \trianglelefteq G_N = G $$
>
> in which each $G_{j-1}$ is [[§38 Normal Subgroups#^def-38-1|normal]] in $G_j$ and each [[§40 Quotient Groups#^def-40-1|quotient]] $G_j/G_{j-1}$ is [[§1 The Definition of a Group#^def-1-2|abelian]].
>
> *Source: WS 9*

^def-48-1

> [!remark] Remark: Normal in the Next Term Only
> Each $G_{j-1}$ is required to be normal in $G_j$, not in $G$. For example, in the chain for $S_4$ [[§48 Solvable Groups#^prop-48-2|below]], $K$ is normal in $A_4$ (and happens to be normal in $S_4$ as well), but in general the terms of such a chain need not be normal in $G$. Normality is not transitive: $A \trianglelefteq B \trianglelefteq C$ does not imply $A \trianglelefteq C$ (Example [[§39 Sources of Normal Subgroups#^ex-39-4|§39.4]], PS 6.1).
>
> *Source: WS 9 · Lecture 17, board · PS 6.1*

^rem-48-1

> [!theorem] Proposition §48.1: Abelian Groups Are Solvable
> Every abelian group $G$ is [[§48 Solvable Groups#^def-48-1|solvable]], via the chain $\{e\} \trianglelefteq G$.
>
> *Source: not from lecture · attribution uncertain*

^prop-48-1

> [!proof]+ Proof
> *Idea:* the one-step chain has the single quotient $G/\{e\} \cong G$.
>
> In the chain $\{e\} = G_0 \trianglelefteq G_1 = G$, the subgroup $\{e\}$ is normal in $G$, since $g e g^{-1} = e$ for every $g$. The only quotient is $G/\{e\}$, which is isomorphic to $G$ via $g\{e\} \mapsto g$ (each coset $g\{e\} = \{g\}$ has one element), hence abelian. So the chain is as in Definition [[§48 Solvable Groups#^def-48-1|§48.1]].

^pf-48-1

*Uses:* [[§48 Solvable Groups#^def-48-1|Def. §48.1]]

> [!theorem] Proposition §48.2: $S_3$ and $S_4$ Are Solvable
> The chains
>
> $$ \{e\} \trianglelefteq A_3 \trianglelefteq S_3 \qquad\text{and}\qquad \{e\} \trianglelefteq K \trianglelefteq A_4 \trianglelefteq S_4 $$
>
> have the required properties, so $S_3$ and $S_4$ are [[§48 Solvable Groups#^def-48-1|solvable]].
>
> *Source: WS 9.1*

^prop-48-2

> [!proof]+ Proof
> *Idea:* Each step is normal, with quotient of order $2$, $3$ or $4$, hence abelian.
>
> *$S_3$.* $A_3$ is normal in $S_3$ (index $2$, [[§39 Sources of Normal Subgroups#^prop-39-1|Proposition §39.1]]), and $A_3/\{e\} \cong A_3 \cong \mathbb{Z}/3\mathbb{Z}$ and $S_3/A_3 \cong \{\pm 1\}$ are abelian (the sign, [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-3|Theorem §21.3]], and the First Isomorphism Theorem [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]]).
>
> *$S_4$.* $K \trianglelefteq A_4$ and $A_4/K \cong \mathbb{Z}/3\mathbb{Z}$ (The Pair-Partition Homomorphism, [[§41 The First and Second Isomorphism Theorems#^prop-41-3|Proposition §41.3]]); $A_4 \trianglelefteq S_4$ (index $2$) with $S_4/A_4 \cong \{\pm 1\}$; and $K/\{e\} \cong K$ is abelian, having order $4$ (Groups of Order $4$ Are Abelian, [[§34 Conjugation as an Action and the Class Equation#^prop-34-6|Proposition §34.6]]). All three quotients are abelian.

^pf-48-2

*Uses:* [[§48 Solvable Groups#^def-48-1|Def. §48.1]], [[§21 The Sign Homomorphism and the Alternating Group#^def-21-3|Def. §21.3]], [[§39 Sources of Normal Subgroups#^prop-39-1|§39.1]], [[§21 The Sign Homomorphism and the Alternating Group#^thm-21-3|§21.3]], [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]], [[§41 The First and Second Isomorphism Theorems#^prop-41-3|§41.3]], [[§34 Conjugation as an Action and the Class Equation#^prop-34-6|§34.6]], [[§1 The Definition of a Group#^def-1-2|Def. §1.2]]

> [!proof]+ Second proof (direct check of the chain for $S_4$)
> *(Not from lecture; from the student's worksheet solutions.)* The chain for $S_3$ is checked as in the first proof. For $S_4$, with $K = \{e,\ (1\,2)(3\,4),\ (1\,3)(2\,4),\ (1\,4)(2\,3)\}$ ([[§39 Sources of Normal Subgroups#^def-39-1|Definition §39.1]]):
> - *$K$ is abelian.* Each non-identity element of $K$ is its own inverse, and the product of two distinct non-identity elements, in either order, is the third, e.g. $(1\,2)(3\,4) \cdot (1\,3)(2\,4) = (1\,4)(2\,3) = (1\,3)(2\,4) \cdot (1\,2)(3\,4)$. So $K/\{e\} \cong K$ is abelian.
> - *$K \trianglelefteq S_4$, hence $K \trianglelefteq A_4$.* For $\sigma \in S_4$ and distinct $a, b, c, d \in \{1, 2, 3, 4\}$, $\sigma\,(a\,b)(c\,d)\,\sigma^{-1} = (\sigma(a)\,\sigma(b))(\sigma(c)\,\sigma(d))$ (Conjugation Relabels the Entries, [[§33 Conjugacy Classes#^lem-33-1|Lemma §33.1]]). So conjugation permutes the three products of two disjoint transpositions, and $\sigma K \sigma^{-1} \subseteq K$ for every $\sigma \in S_4$ ([[§38 Normal Subgroups#^def-38-1|Definition §38.1]]), in particular for every $\sigma \in A_4$. Also $K \subseteq A_4$, since its elements are even.
> - *$A_4/K$ is abelian.* $|A_4/K| = 12/4 = 3$ (Lagrange, [[§29 The Index and Lagrange's Theorem#^thm-29-2|Theorem §29.2]]) is prime, so $A_4/K$ is cyclic (Groups of Prime Order, [[§29 The Index and Lagrange's Theorem#^thm-29-7|Theorem §29.7]]), hence abelian.
> - *$S_4/A_4$ is abelian.* $A_4 \trianglelefteq S_4$ (index $2$, [[§39 Sources of Normal Subgroups#^prop-39-1|Proposition §39.1]]), and $|S_4/A_4| = 2$ is prime, so $S_4/A_4$ is cyclic, hence abelian.

^pf-48-2-2

*Uses:* [[§39 Sources of Normal Subgroups#^def-39-1|Def. §39.1]], [[§33 Conjugacy Classes#^lem-33-1|§33.1]], [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]], [[§29 The Index and Lagrange's Theorem#^thm-29-7|§29.7]], [[§39 Sources of Normal Subgroups#^prop-39-1|§39.1]]

> [!remark]- Connections
> - The same chains are the derived series of $S_3$ and $S_4$: [[§49 The Derived Series#^ex-49-1|Ex. §49.1]] (1) and (2).

> [!theorem] Proposition §48.3: Subgroups of Solvable Groups Are Solvable
> If $G$ is [[§48 Solvable Groups#^def-48-1|solvable]] and $S \leq G$, then $S$ is solvable.
>
> *Source: WS 9.2 · Lectures 16, 17*

^prop-48-3

> [!proof]+ Proof
> *Idea:* Intersect the chain with $S$; each new quotient embeds in $G_j/G_{j-1}$.
>
> Let $\{e\} = G_0 \trianglelefteq \cdots \trianglelefteq G_N = G$ be a chain as in [[§48 Solvable Groups#^def-48-1|the definition]]. We show that
>
> $$ \{e\} = S \cap G_0 \;\leq\; S \cap G_1 \;\leq\; \cdots \;\leq\; S \cap G_N = S $$
>
> is such a chain for $S$.
>
> *Normality.* Let $g \in S \cap G_{j-1}$ and $h \in S \cap G_j$. Then $hgh^{-1} \in G_{j-1}$, since $h \in G_j$, $g \in G_{j-1}$ and $G_{j-1} \trianglelefteq G_j$; and $hgh^{-1} \in S$, since $g, h \in S$. So $hgh^{-1} \in S \cap G_{j-1}$, and $S \cap G_{j-1} \trianglelefteq S \cap G_j$.
>
> *Abelian quotients.* The composite $\alpha: S \cap G_j \hookrightarrow G_j \twoheadrightarrow G_j/G_{j-1}$ is a homomorphism with kernel $(S \cap G_j) \cap G_{j-1} = S \cap G_{j-1}$ (Restricting a Homomorphism, [[§41 The First and Second Isomorphism Theorems#^lem-41-5|Lemma §41.5]]). By the First Isomorphism Theorem ([[§41 The First and Second Isomorphism Theorems#^thm-41-1|Theorem §41.1]]), $(S \cap G_j)/(S \cap G_{j-1}) \cong \operatorname{Im}\alpha$, a subgroup of the abelian group $G_j/G_{j-1}$, hence abelian.
>
> *Second proof of the abelian step (Lecture 17).* By Abelian Quotients and Commutators ([[§47 Commutators#^prop-47-13|Proposition §47.13]]), it suffices to show that every commutator of $S \cap G_j$ lies in $S \cap G_{j-1}$. Let $g, h \in S \cap G_j$. Then $ghg^{-1}h^{-1} \in G_{j-1}$, because $g, h \in G_j$ and $G_j/G_{j-1}$ is [[§1 The Definition of a Group#^def-1-2|abelian]]; and $ghg^{-1}h^{-1} \in S$, because $g, h \in S$. Hence $ghg^{-1}h^{-1} \in S \cap G_{j-1}$.
>
> *Third proof of the abelian step (Second Isomorphism Theorem).* *(Not from lecture; from the student's worksheet solutions.)* Apply the Second Isomorphism Theorem ([[§41 The First and Second Isomorphism Theorems#^thm-41-6|Theorem §41.6]]) in the group $G_j$, with the subgroup $S \cap G_j$ in the role of $H$ and the normal subgroup $G_{j-1}$ in the role of $N$. Since $(S \cap G_j) \cap G_{j-1} = S \cap G_{j-1}$,
>
> $$ (S \cap G_j)/(S \cap G_{j-1}) = (S \cap G_j)\big/\big((S \cap G_j) \cap G_{j-1}\big) \cong (S \cap G_j)G_{j-1}/G_{j-1} \;\leq\; G_j/G_{j-1}, $$
>
> a subgroup of an abelian group, hence abelian.

^pf-48-3

*Uses:* [[§48 Solvable Groups#^def-48-1|Def. §48.1]], [[§4 Subgroups#^prop-4-3|§4.3]], [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§40 Quotient Groups#^prop-40-2|§40.2]], [[§41 The First and Second Isomorphism Theorems#^lem-41-5|§41.5]], [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]], [[§15 Homomorphisms#^prop-15-2|§15.2]], [[§1 The Definition of a Group#^def-1-2|Def. §1.2]], [[§47 Commutators#^prop-47-13|§47.13]], [[§41 The First and Second Isomorphism Theorems#^thm-41-6|§41.6]]

> [!theorem] Proposition §48.4: Quotients of Solvable Groups Are Solvable
> If $G$ is [[§48 Solvable Groups#^def-48-1|solvable]] and $\pi: G \to Q$ is a surjective [[§15 Homomorphisms#^def-15-1|homomorphism]] (for instance, the [[§40 Quotient Groups#^prop-40-2|projection]] onto a [[§40 Quotient Groups#^def-40-1|quotient group]] $G/N$), then $Q$ is solvable. For a chain $\{e\} = G_0 \trianglelefteq \cdots \trianglelefteq G_N = G$ as in [[§48 Solvable Groups#^def-48-1|the definition]], the natural candidate chain is
>
> $$ \{e\} = \pi(G_0) \;\leq\; \pi(G_1) \;\leq\; \cdots \;\leq\; \pi(G_N) = Q. $$
>
> *Source: WS 9.3 · Lecture 17*

^prop-48-4

> [!proof]+ Proof
> *Idea:* Push the chain forward by $\pi$; images of commutators of $G_j$ lie in $\pi(G_{j-1})$.
>
> Let $\{e\} = G_0 \trianglelefteq \cdots \trianglelefteq G_N = G$ be a chain with abelian quotients. Each $\pi(G_j)$ is a subgroup of $Q$, being the image of a subgroup under a homomorphism (Images and Preimages of Subgroups, [[§15 Homomorphisms#^prop-15-4|Proposition §15.4]]). Also $G_{j-1} \subseteq G_j$ gives $\pi(G_{j-1}) \subseteq \pi(G_j)$; $\pi(G_0) = \{\pi(e)\} = \{e\}$; and $\pi(G_N) = \pi(G) = Q$, since $\pi$ is surjective.
>
> *Normality.* Let $\pi(h) \in \pi(G_{j-1})$ and $\pi(g) \in \pi(G_j)$, with $h \in G_{j-1}$ and $g \in G_j$. Then
>
> $$ \pi(g)\,\pi(h)\,\pi(g)^{-1} = \pi(ghg^{-1}) \in \pi(G_{j-1}), $$
>
> since $ghg^{-1} \in G_{j-1}$, as $G_{j-1} \trianglelefteq G_j$. So $\pi(G_{j-1}) \trianglelefteq \pi(G_j)$.
>
> *Abelian quotients.* By Abelian Quotients and Commutators ([[§47 Commutators#^prop-47-13|Proposition §47.13]]), it suffices to show that every commutator of $\pi(G_j)$ lies in $\pi(G_{j-1})$. Let $g, h \in G_j$. Since $G_j/G_{j-1}$ is abelian, the same proposition gives $ghg^{-1}h^{-1} \in G_{j-1}$. Hence
>
> $$ \pi(g)\,\pi(h)\,\pi(g)^{-1}\pi(h)^{-1} = \pi(ghg^{-1}h^{-1}) \in \pi(G_{j-1}). $$
>
> So $\pi(G_j)/\pi(G_{j-1})$ is abelian, and $Q$ is solvable.

^pf-48-4

*Uses:* [[§48 Solvable Groups#^def-48-1|Def. §48.1]], [[§15 Homomorphisms#^prop-15-4|§15.4]], [[§38 Normal Subgroups#^def-38-1|Def. §38.1]], [[§47 Commutators#^prop-47-13|§47.13]]

> [!theorem] Proposition §48.5: Subquotients: An Injection and a Surjection
> Let $\{e\} = G_0 \trianglelefteq \cdots \trianglelefteq G_N = G$ be a chain, let $S \leq G$, and let $\pi: G \to Q$ be a surjective [[§15 Homomorphisms#^def-15-1|homomorphism]].
> 1. $x(S \cap G_{j-1}) \mapsto xG_{j-1}$ is a well-defined injective homomorphism
>
>    $$ (S \cap G_j)/(S \cap G_{j-1}) \hookrightarrow G_j/G_{j-1}. $$
>
> 2. $xG_{j-1} \mapsto \pi(x)\pi(G_{j-1})$ is a well-defined surjective homomorphism
>
>    $$ G_j/G_{j-1} \twoheadrightarrow \pi(G_j)/\pi(G_{j-1}). $$
>
> So each quotient of the chain for $S$ is (isomorphic to) a *subgroup* of the corresponding quotient for $G$, and each quotient of the chain for $Q$ is a *quotient* (homomorphic image) of it. Since subgroups and homomorphic images of abelian groups are abelian, this proves the abelian steps of WS 9.2 and WS 9.3 once more ([[§48 Solvable Groups#^prop-48-3|Proposition §48.3]], [[§48 Solvable Groups#^prop-48-4|Proposition §48.4]]).
>
> *Source: Lecture 17*

^prop-48-5

> [!proof]+ Proof
> *Idea:* Both maps are induced by the obvious homomorphisms out of $S \cap G_j$ and $G_j$.
>
> **(1)** This is the map induced by $\alpha: S \cap G_j \to G_j/G_{j-1}$, $x \mapsto xG_{j-1}$, whose kernel is $S \cap G_{j-1}$ (proof of Subgroups of Solvable Groups Are Solvable, Proposition [[§48 Solvable Groups#^prop-48-3|§48.3]]). By the First Isomorphism Theorem (Theorem [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]]) it is a well-defined isomorphism onto $\operatorname{Im}\alpha$, hence injective into $G_j/G_{j-1}$.
>
> **(2)** The target is a group, since $\pi(G_{j-1}) \trianglelefteq \pi(G_j)$ (the normality step in the proof of Quotients of Solvable Groups Are Solvable, Proposition [[§48 Solvable Groups#^prop-48-4|§48.4]]). Let $\varphi: G_j \to \pi(G_j)/\pi(G_{j-1})$, $\varphi(x) = \pi(x)\pi(G_{j-1})$, the restriction of $\pi$ to $G_j$ followed by the projection; it is a surjective homomorphism, and $G_{j-1} \subseteq \operatorname{Ker}\varphi$ because $\pi(G_{j-1})$ is the identity of the target. *Well defined on cosets:* if $xG_{j-1} = yG_{j-1}$, then $y = xn$ with $n \in G_{j-1}$, so $\varphi(y) = \varphi(x)\varphi(n) = \varphi(x)$. The induced map is a homomorphism because $\varphi$ is, and surjective because $\varphi$ is.

^pf-48-5

*Uses:* [[§48 Solvable Groups#^prop-48-3|§48.3]], [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]], [[§40 Quotient Groups#^def-40-1|Def. §40.1]], [[§48 Solvable Groups#^prop-48-4|§48.4]]

> [!theorem] Proposition §48.6: The Quotients of the Image Chain in $G/N$
> Let $\{e\} = G_0 \trianglelefteq \cdots \trianglelefteq G_m = G$ be a chain, $N \trianglelefteq G$, $Q = G/N$, and $\pi: G \to Q$ the projection. Then for $1 \leq j \leq m$
> $$
> \pi(G_j) \cong G_j/(G_j \cap N) \cong G_jN/N \qquad\text{and}\qquad \pi(G_j)/\pi(G_{j-1}) \cong (G_jN/N)\big/(G_{j-1}N/N) \cong G_jN/G_{j-1}N.
> $$
>
> *Source: Lecture 17*

^prop-48-6

> [!proof]+ Proof
> *Idea:* First, then Second, then Third Isomorphism Theorem.
>
> *First formula.* The restriction of $\pi$ to $G_j$ is a homomorphism with image $\pi(G_j)$ and kernel $G_j \cap N$, so $\pi(G_j) \cong G_j/(G_j \cap N)$ by the First Isomorphism Theorem (Theorem [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]]); and $G_j/(G_j \cap N) \cong G_jN/N$ by the Second Isomorphism Theorem (Theorem [[§41 The First and Second Isomorphism Theorems#^thm-41-6|§41.6]]). In fact $\pi(G_j) = \{gN : g \in G_j\}$ equals $G_jN/N = \{xN : x \in G_jN\}$ as a set of cosets, since $(gn)N = gN$ for $n \in N$.
>
> *Second formula.* By the normality step in the proof of Quotients of Solvable Groups Are Solvable (Proposition [[§48 Solvable Groups#^prop-48-4|§48.4]]), which uses only $G_{j-1} \trianglelefteq G_j$, $\pi(G_{j-1})$ is [[§38 Normal Subgroups#^def-38-1|normal]] in $\pi(G_j)$. Its preimage under the surjection $G_jN \to \pi(G_j)$, $x \mapsto xN$, is $\{x \in G_jN : xN \in \pi(G_{j-1})\} = G_{j-1}N$, so $G_{j-1}N \trianglelefteq G_jN$ (Preimages and Images of Normal Subgroups, Proposition [[§39 Sources of Normal Subgroups#^prop-39-4|§39.4]](1)). Now $N \subseteq G_{j-1}N$ are normal subgroups of $G_jN$, and the Third Isomorphism Theorem (Theorem [[§42 The Correspondence and Third Isomorphism Theorems#^thm-42-6|§42.6]]) in the group $G_jN$ gives
>
> $$
> \pi(G_j)/\pi(G_{j-1}) = (G_jN/N)\big/(G_{j-1}N/N) \cong G_jN/G_{j-1}N.
> $$

^pf-48-6

*Uses:* [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]], [[§41 The First and Second Isomorphism Theorems#^thm-41-6|§41.6]], [[§48 Solvable Groups#^prop-48-4|§48.4]], [[§39 Sources of Normal Subgroups#^prop-39-4|§39.4]], [[§42 The Correspondence and Third Isomorphism Theorems#^thm-42-6|§42.6]], [[§38 Normal Subgroups#^def-38-1|Def. §38.1]]

> [!remark] Remark: The Trap: Do Not Cancel $N$
> For $Q = G/N$, Proposition [[§48 Solvable Groups#^prop-48-6|§48.6]] describes the pieces of the chain for $Q$: $\pi(G_j)/\pi(G_{j-1}) \cong G_jN/G_{j-1}N$. It is tempting to “cancel $N$” and conclude $\pi(G_j)/\pi(G_{j-1}) \cong G_j/G_{j-1}$. This is false in general (Example [[§48 Solvable Groups#^ex-48-1|§48.1]]). The correct relation is the surjection of part (2) of Subquotients: An Injection and a Surjection (Proposition [[§48 Solvable Groups#^prop-48-5|§48.5]]): $G_j/G_{j-1}$ maps *onto* $\pi(G_j)/\pi(G_{j-1})$, with a kernel that can be nontrivial. The lecture's advice: rather than chase isomorphism-theorem formulas, write down the obviously well-defined injection or surjection.
>
> *Source: Lecture 17*

^rem-48-2

> [!example] Example §48.1: Cancelling $N$ Fails for $N = G$
> Take $N = G$. Then $Q = G/G$ is the trivial group, so every $\pi(G_j)$ is trivial and every quotient $\pi(G_j)/\pi(G_{j-1})$ is trivial (consistently with Proposition [[§48 Solvable Groups#^prop-48-6|§48.6]]: $G_jN/G_{j-1}N = G/G$). But $G_j/G_{j-1}$ need not be trivial: for $G = S_3$ with the chain $\{e\} \trianglelefteq A_3 \trianglelefteq S_3$ (Proposition [[§48 Solvable Groups#^prop-48-2|§48.2]]), $G_1/G_0 \cong A_3 \cong \mathbb{Z}/3\mathbb{Z}$. So $\pi(G_1)/\pi(G_0) \not\cong G_1/G_0$. The surjection $G_j/G_{j-1} \twoheadrightarrow \pi(G_j)/\pi(G_{j-1})$ of Proposition [[§48 Solvable Groups#^prop-48-5|§48.5]](2) here has all of $G_j/G_{j-1}$ as its kernel.
>
> *Source: Lecture 17*

^ex-48-1

> [!theorem] Theorem §48.7: Extensions of Solvable Groups Are Solvable
> Let $N \trianglelefteq G$, and suppose that $N$ and $G/N$ are solvable, with chains
>
> $$
> \{e\} = N_0 \trianglelefteq N_1 \trianglelefteq \cdots \trianglelefteq N_a = N, \qquad \{e\} = H_0 \trianglelefteq H_1 \trianglelefteq \cdots \trianglelefteq H_b = G/N
> $$
>
> whose quotients $N_i/N_{i-1}$ and $H_j/H_{j-1}$ are abelian. Let $\pi: G \to G/N$ be the projection and $K_j = \pi^{-1}(H_j)$. Then
>
> $$
> \{e\} = N_0 \trianglelefteq \cdots \trianglelefteq N_a = N = K_0 \trianglelefteq K_1 \trianglelefteq \cdots \trianglelefteq K_b = G
> $$
>
> is a chain with abelian quotients, and $K_j/K_{j-1} \cong H_j/H_{j-1}$. In particular $G$ is solvable.
>
> *Source: PS 9.1*

^thm-48-7

> [!proof]+ Proof
> *Idea:* Pull the chain of $G/N$ back to $G$. It starts at $N$, where the chain of $N$ can be attached, and by the Third Isomorphism Theorem pulling back does not change the quotients.
>
> *(As submitted; $\{1\}$ is written $\{e\}$.)* For $j = 0, \ldots, b$ let $K_j = \pi^{-1}(H_j)$. By the proposition on preimages of subgroups of $G/N$ (Proposition [[§42 The Correspondence and Third Isomorphism Theorems#^prop-42-2|§42.2]]), each $K_j$ is a subgroup of $G$ containing $N$. Since $\pi(g) = gN = N$ if and only if $g \in N$, we have $K_0 = \pi^{-1}(\{e\}) = N$, and $K_b = \pi^{-1}(G/N) = G$. Since $H_{j-1} \subseteq H_j$, also $K_{j-1} \subseteq K_j$.
>
> **$K_{j-1} \trianglelefteq K_j$.** Fix $j \in \{1, \ldots, b\}$. Since $N \trianglelefteq G$ and $N \subseteq K_j$, $N \trianglelefteq K_j$. Since $\pi$ is surjective,
>
> $$
> K_j/N = \{kN : k \in K_j\} = \pi(K_j) = H_j,
> $$
>
> so the restriction $\pi|_{K_j}: K_j \to H_j$ is the quotient map $K_j \to K_j/N$. Since $H_{j-1} \trianglelefteq H_j$, the correspondence theorem for $N \trianglelefteq K_j$ (Theorem [[§42 The Correspondence and Third Isomorphism Theorems#^thm-42-3|§42.3]]) shows that
>
> $$
> (\pi|_{K_j})^{-1}(H_{j-1}) = \pi^{-1}(H_{j-1}) \cap K_j = K_{j-1}
> $$
>
> is normal in $K_j$.
>
> **The quotients $K_j/K_{j-1}$ are abelian.** As above, $K_{j-1}/N = \pi(K_{j-1}) = H_{j-1}$. By the third isomorphism theorem (Theorem [[§42 The Correspondence and Third Isomorphism Theorems#^thm-42-6|§42.6]], in the group $K_j$),
>
> $$
> K_j/K_{j-1} \cong (K_j/N)\big/(K_{j-1}/N) = H_j/H_{j-1},
> $$
>
> which is abelian.
>
> **The chain for $G$.** Concatenating the chain of $N$ with the chain $\{K_j\}$ at $N_a = N = K_0$ gives
>
> $$
> \{e\} = N_0 \trianglelefteq N_1 \trianglelefteq \cdots \trianglelefteq N_a = N = K_0 \trianglelefteq K_1 \trianglelefteq \cdots \trianglelefteq K_b = G.
> $$
>
> Its successive quotients are the $N_i/N_{i-1}$, abelian by hypothesis, and the $K_j/K_{j-1} \cong H_j/H_{j-1}$, abelian by the above. Setting $G_k = N_k$ for $0 \leq k \leq a$ and $G_{a+j} = K_j$ for $0 \leq j \leq b$, we obtain a chain $\{e\} = G_0 \trianglelefteq G_1 \trianglelefteq \cdots \trianglelefteq G_{a+b} = G$ with abelian quotients, so $G$ is solvable.

^pf-48-7

*Uses:* [[§42 The Correspondence and Third Isomorphism Theorems#^prop-42-2|§42.2]], [[§42 The Correspondence and Third Isomorphism Theorems#^thm-42-3|§42.3]], [[§42 The Correspondence and Third Isomorphism Theorems#^thm-42-6|§42.6]]

> [!remark]- Connections
> - A second route, through [[§50 Composition Series#^def-50-2|composition series]]: $G$ is solvable exactly when its composition factors have prime order ([[§52 The Jordan–Hölder Theorem#^prop-52-2|Prop. §52.2]]), and a composition series of $N$ followed by the preimage of one of $G/N$ is a composition series of $G$.

> [!theorem] Corollary §48.8: Solvability Is Decided by $N$ and $G/N$
> Let $N \trianglelefteq G$. Then $G$ is solvable if and only if $N$ and $G/N$ are solvable.
>
> *Source: PS 9.1 with WS 9.2–9.3 · not from lecture*

^cor-48-8

> [!proof]+ Proof
> If $G$ is solvable, then $N$ is solvable as a subgroup of $G$ (Subgroups of Solvable Groups Are Solvable, Proposition [[§48 Solvable Groups#^prop-48-3|§48.3]]), and $G/N$ is solvable as the image of $G$ under the surjective projection $G \to G/N$ (Quotients of Solvable Groups Are Solvable, Proposition [[§48 Solvable Groups#^prop-48-4|§48.4]]). Conversely, if $N$ and $G/N$ are solvable, then $G$ is solvable by Theorem [[§48 Solvable Groups#^thm-48-7|§48.7]].

^pf-48-8

*Uses:* [[§48 Solvable Groups#^prop-48-3|§48.3]], [[§48 Solvable Groups#^prop-48-4|§48.4]], [[§48 Solvable Groups#^thm-48-7|§48.7]]

> [!example] Example §48.2: $S_4$ from $K$ and $S_3$
> Theorem [[§48 Solvable Groups#^thm-48-7|§48.7]] rebuilds the chain of $S_4$ from two smaller pieces. The Pair-Partition Homomorphism $\alpha: S_4 \to S_3$ (Proposition [[§41 The First and Second Isomorphism Theorems#^prop-41-3|§41.3]]) is surjective with kernel $K = \{e, (1\,2)(3\,4), (1\,3)(2\,4), (1\,4)(2\,3)\}$, so $S_4/K \cong S_3$ by the First Isomorphism Theorem (Theorem [[§41 The First and Second Isomorphism Theorems#^thm-41-1|§41.1]]). $K$ is abelian, hence solvable via $\{e\} \trianglelefteq K$ (Proposition [[§48 Solvable Groups#^prop-48-1|§48.1]]), and $S_3$ is solvable via $\{e\} \trianglelefteq A_3 \trianglelefteq S_3$ (Proposition [[§48 Solvable Groups#^prop-48-2|§48.2]]). So $S_4$ is solvable. The chain the theorem produces consists of $\{e\} \trianglelefteq K$ followed by the preimages of $\{e\}$, $A_3$ and $S_3$ under $\alpha$. These are $K$, a subgroup $\alpha^{-1}(A_3)$ of index $[S_3 : A_3] = 2$ in $S_4$ (Indices Along the Correspondence, Corollary [[§42 The Correspondence and Third Isomorphism Theorems#^cor-42-5|§42.5]]), and $S_4$. The preimage $\alpha^{-1}(A_3)$ is $A_4$: $\alpha(A_4) = A_3$ (Example [[§47 Commutators#^ex-47-4|§47.4]]), so $A_4 \subseteq \alpha^{-1}(A_3)$, and both have $12$ elements. So the chain is
>
> $$
> \{e\} \trianglelefteq K \trianglelefteq A_4 \trianglelefteq S_4,
> $$
>
> the chain of Proposition [[§48 Solvable Groups#^prop-48-2|§48.2]], with quotients $K$, $A_4/K \cong A_3 \cong \mathbb{Z}/3\mathbb{Z}$ and $S_4/A_4 \cong S_3/A_3 \cong \mathbb{Z}/2\mathbb{Z}$.
>
> *Source: not from lecture*

^ex-48-2

> [!theorem] Corollary §48.9: $p$-Groups Are Solvable
> Let $p$ be prime and $|G| = p^k$ with $k \geq 0$. Then $G$ is solvable.
>
> *Source: not from lecture*

^cor-48-9

> [!proof]+ Proof
> *Idea:* The center is a nontrivial abelian normal subgroup, and $G/Z(G)$ is a smaller $p$-group.
>
> Induction on $k$. If $k = 0$, then $G = \{e\}$ is abelian, hence solvable (Proposition [[§48 Solvable Groups#^prop-48-1|§48.1]]). Let $k \geq 1$, and assume that every group of order $p^j$ with $j < k$ is solvable. The center $Z(G)$ (Definition [[§33 Conjugacy Classes#^def-33-5|§33.5]]) is a subgroup (Proposition [[§35 The Center#^prop-35-1|§35.1]]). It is normal, since $gzg^{-1} = zgg^{-1} = z$ for $z \in Z(G)$ and $g \in G$, and it is abelian, since its elements commute with every element of $G$. By Groups of Prime-Power Order Have Nontrivial Center (Theorem [[§35 The Center#^thm-35-2|§35.2]]), $Z(G) \neq \{e\}$. By Lagrange's theorem (Theorem [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]]), $|Z(G)|$ divides $p^k$, so $|Z(G)| = p^i$ with $1 \leq i \leq k$, and
>
> $$
>
> |G/Z(G)| = \frac{|G|}{|Z(G)|} = p^{k-i}, \qquad k - i < k.
> $$
>
> So $G/Z(G)$ is solvable by the induction hypothesis, and $Z(G)$ is solvable since it is abelian (Proposition [[§48 Solvable Groups#^prop-48-1|§48.1]]). By Theorem [[§48 Solvable Groups#^thm-48-7|§48.7]], $G$ is solvable.

^pf-48-9

*Uses:* [[§48 Solvable Groups#^prop-48-1|§48.1]], [[§33 Conjugacy Classes#^def-33-5|Def. §33.5]], [[§35 The Center#^prop-35-1|§35.1]], [[§35 The Center#^thm-35-2|§35.2]], [[§29 The Index and Lagrange's Theorem#^thm-29-2|§29.2]], [[§48 Solvable Groups#^thm-48-7|§48.7]]
