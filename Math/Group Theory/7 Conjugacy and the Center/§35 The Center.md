---
type: section
subject: "[[Group Theory]]"
chapter: 7
section: 35
tags: [group-theory, math493]
---
← [[§34 Conjugation as an Action and the Class Equation]] · ↑ [[· 7 Conjugacy and the Center]] · [[§36 S₃, S₄ and GLₙ]] →

*Stage: actions — The center is a subgroup, and the class equation shows that a nontrivial group of prime-power order has nontrivial center.*

*Reference: Pinter Ch. 15, Exs. F–G.*

Central elements and the center $Z(G)$ are defined in [[§33 Conjugacy Classes|§33]] (Definitions [[§33 Conjugacy Classes#^def-33-4|§33.4]] and [[§33 Conjugacy Classes#^def-33-5|§33.5]]), together with WS 3.5 (Central iff Singleton Conjugacy Class, Proposition [[§33 Conjugacy Classes#^prop-33-5|§33.5]]).

> [!theorem] Proposition §35.1: The Center Is a Subgroup
> For any group $G$, the center $Z(G)$ is a subgroup of $G$. It is abelian, and $Z(G) = G$ if and only if $G$ is abelian.
>
> *Source: WS 3.6*
>
> *Pinter: Chapter 5, Exercise D3 (first statement)*

^prop-35-1

> [!proof]+ Proof
> *Idea:* [[§4 Subgroups#^prop-4-2|Subgroup test]]: a central element can be moved past any $g$.
>
> *Subgroup:* $eg = g = ge$ for all $g$, so $e \in Z(G)$. If $z_1, z_2 \in Z(G)$ and $g \in G$, then
>
> $$
> (z_1z_2)g = z_1(z_2g) = z_1(gz_2) = (z_1g)z_2 = (gz_1)z_2 = g(z_1z_2),
> $$
>
> so $z_1z_2 \in Z(G)$. If $z \in Z(G)$, then from $zg = gz$, multiplying on both sides by $z^{-1}$ gives $gz^{-1} = z^{-1}g$, so $z^{-1} \in Z(G)$.
>
> *Abelian:* elements of $Z(G)$ commute with every element of $G$, in particular with each other.
>
> *$Z(G) = G$ iff $G$ abelian:* $Z(G) = G$ says every $z \in G$ commutes with every $g \in G$, which is the definition of abelian.

^pf-35-1

*Uses:* [[§33 Conjugacy Classes#^def-33-4|Def. §33.4]], [[§33 Conjugacy Classes#^def-33-5|Def. §33.5]], [[§4 Subgroups#^def-4-1|Def. §4.1]], [[§1 The Definition of a Group#^def-1-2|Def. §1.2]], [[§4 Subgroups#^prop-4-2|§4.2]]

> [!proof]+ Second proof (that $Z(G)$ is a subgroup)
> *Idea:* $Z(G)$ is a kernel.
>
> $Z(G)$ is the kernel of the homomorphism $G \to S_G$ given by the conjugation action (The Conjugation Action, Proposition [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]]), and kernels are subgroups ([[§15 Homomorphisms|§15]]) — indeed normal subgroups ([[§39 Sources of Normal Subgroups|§39]]).

^pf-35-1-2

*Uses:* [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]]

> [!definition] Definition §35.1: $p$-Group
> For a prime $p$, a **$p$-group** is a group of order $p^k$ for some $k \geq 0$. [[§35 The Center#^thm-35-2|The theorem below]] is the starting point for their structure theory.
>
> *Source: WS 10*
>
> *Pinter: Chapter 16, Exercise L*

^def-35-1

> [!theorem] Theorem §35.2: Groups of Prime-Power Order Have Nontrivial Center
> Let $p$ be prime and $|G| = p^k$ with $k \geq 1$. Then there is $g \neq e$ with $\operatorname{Conj}(g) = \{g\}$; such a $g$ commutes with every element of $G$. Thus $Z(G) \neq \{e\}$.
>
> *Source: PS 3.5*
>
> *Pinter: Chapter 15, Exercise G4*

^thm-35-2

> [!proof]+ Proof
> *Idea:* Class sizes are powers of $p$; mod $p$ the class equation needs another singleton class.
>
> For each $g$, $|\operatorname{Conj}(g)| \cdot |C_G(g)| = p^k$, so $|\operatorname{Conj}(g)|$ is a divisor of $p^k$, hence ([[§9 Unique Factorization and the Chinese Remainder Theorem#^thm-9-1|unique factorization]]) a power $p^{a}$ with $a \geq 0$. Take class representatives $g_1 = e, g_2, \ldots, g_c$, with $|\operatorname{Conj}(g_i)| = p^{a_i}$. Since the classes partition $G$,
>
> $$
> 1 + \sum_{i=2}^{c} p^{a_i} = p^k.
> $$
>
> If every $a_i \geq 1$ ($i \geq 2$), the left side is $1 + pm$ for an integer $m$, while $p \mid p^k$; then $p$ would divide $(1 + pm) - pm = 1$, which is absurd. So some $i \geq 2$ has $a_i = 0$, i.e. $\operatorname{Conj}(g_i) = \{g_i\}$ with $g_i \neq e$. By [[§33 Conjugacy Classes#^prop-33-5|Central iff Singleton Conjugacy Class]], $g_i$ is central.

^pf-35-2

*Uses:* [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]], [[§9 Unique Factorization and the Chinese Remainder Theorem#^thm-9-1|§9.1]], [[§27 Orbits#^prop-27-1|§27.1]], [[§34 Conjugation as an Action and the Class Equation#^prop-34-1|§34.1]], [[§33 Conjugacy Classes#^prop-33-5|§33.5]]

> [!theorem] Corollary §35.3: $p$ Divides $|Z(G)|$
> If $|G| = p^k$ with $p$ prime and $k \geq 1$, then $p$ divides $|Z(G)|$; in particular $|Z(G)| \geq p$.
>
> *Source: not from lecture · attribution uncertain*
>
> *Pinter: Chapter 15, Exercise G4*

^cor-35-3

> [!proof]+ Proof
> In the class equation $|G| = |Z(G)| + \sum_i [G : C_G(g_i)]$ over representatives of the non-central classes ([[§34 Conjugation as an Action and the Class Equation#^thm-34-4|§34.4]]), each index $[G : C_G(g_i)] = |\operatorname{Conj}(g_i)|$ divides $p^k$ and exceeds $1$, so it is a positive power of $p$. As $p$ divides $|G|$, it divides $|Z(G)| = |G| - \sum_i [G : C_G(g_i)]$. Since $e \in Z(G)$, $|Z(G)| \geq 1$, hence $|Z(G)| \geq p$.

^pf-35-3

*Uses:* [[§34 Conjugation as an Action and the Class Equation#^thm-34-4|§34.4]], [[§34 Conjugation as an Action and the Class Equation#^cor-34-2|§34.2]], [[§9 Unique Factorization and the Chinese Remainder Theorem#^thm-9-1|§9.1]], [[§35 The Center#^prop-35-1|§35.1]]
